"""Narrate original Vietnamese lesson scripts with a local Piper model."""
import argparse
import hashlib
import json
import os
import re
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig
from huggingface_hub import hf_hub_download

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
CACHE = Path(os.environ.get("LOCALAPPDATA", str(Path.home()/".cache"))) / "MachHoc"
MODEL_DIR = CACHE / "voices"
MODEL = "vi/vi_VN/vais1000/medium/vi_VN-vais1000-medium.onnx"
RATE = 22050
CONFIG = SynthesisConfig(length_scale=1.04,volume=0.84,noise_scale=0.5,noise_w_scale=0.333)


def specs():
    return [item for f in sorted(HERE.glob("*.json")) for item in json.loads(f.read_text(encoding="utf8"))]


def workdir(film):
    return CACHE / "render" / film["id"]


def load_voice():
    f=MODEL_DIR / MODEL
    for suffix in ("", ".json"):
        if not Path(str(f)+suffix).exists():
            hf_hub_download("rhasspy/piper-voices", MODEL+suffix, local_dir=MODEL_DIR)
    return PiperVoice.load(f)


def phrases(text):
    # Split on actual sentence/clause boundaries; every subtitle is timed by its own recording.
    sentences=[]
    fragments=re.split(r"(?<=[.!?])\s+",text.strip())
    for fragment in fragments:
        if sentences and len(sentences[-1])<12:
            sentences[-1]+=" "+fragment
        else: sentences.append(fragment)
    for sentence in sentences:
        if len(sentence) <= 153:
            yield sentence
            continue
        parts=re.split(r"(?<=,)\s+",sentence)
        buf=""
        for part in parts:
            if buf and len(buf)+len(part)>133:
                yield buf;buf=""
            buf=(buf+" "+part).strip()
        if buf:yield buf


def narrate(film, voice):
    folder=workdir(film)
    folder.mkdir(parents=True,exist_ok=True)
    digest=hashlib.sha256((json.dumps(film,ensure_ascii=False)+"|vais1000|1.04|0.84|v1").encode()).hexdigest()
    metadata=folder/"timing.json"
    target=folder/"voice.wav"
    if target.exists() and metadata.exists() and json.loads(metadata.read_text(encoding="utf8"))["digest"]==digest:
        return
    pace = film.get("pace", CONFIG.length_scale)
    settings = SynthesisConfig(length_scale=pace, volume=CONFIG.volume, noise_scale=CONFIG.noise_scale, noise_w_scale=CONFIG.noise_w_scale)
    timeline=[];pos=0
    tmp=folder/"voice.tmp.wav"
    with wave.open(str(tmp),"wb") as w:
        w.setparams((1,2,RATE,0,"NONE","not compressed"))
        def silence(seconds):
            nonlocal pos
            frames=round(seconds*RATE);w.writeframesraw(bytes(frames*2));pos+=frames
        silence(.24)
        for si,scene in enumerate(film["scenes"]):
            for ci,cue in enumerate(scene["cues"]):
                parts = [(cue["text"], cue["caption"])] if "caption" in cue else [(text, text) for text in phrases(cue["text"])]
                for part, caption in parts:
                    start=pos/RATE
                    for chunk in voice.synthesize(part,syn_config=settings):
                        if chunk.sample_rate != RATE:raise ValueError("Unexpected voice sample rate")
                        audio=chunk.audio_int16_bytes
                        w.writeframesraw(audio);pos+=len(audio)//2
                    if pos/RATE-start<.25:raise ValueError("Empty narration: "+part)
                    timeline.append({"scene":si,"cue":ci,"start":round(start,3),"end":round(pos/RATE,3),"text":caption})
                    silence(.13 if part.endswith(",") else .22)
                pause = cue.get("pause", .55 if "?" in cue["text"] else 0)
                if pause:
                    silence(pause)
            silence(.25)
        silence(.28)
    tmp.replace(target)
    result={"digest":digest,"duration":pos/RATE,"voice":"Piper vi_VN-vais1000-medium","cues":timeline}
    metadata.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf8")
    print(f"{film['id']}: {pos/RATE:.1f}s narration, {len(timeline)} timed phrases",flush=True)


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("ids",nargs="*")
    options=parser.parse_args()
    voice=load_voice()
    for film in specs():
        if not options.ids or film["id"] in options.ids:narrate(film,voice)

