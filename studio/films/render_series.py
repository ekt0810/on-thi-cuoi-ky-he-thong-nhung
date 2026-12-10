"""Render one or more film IDs and write the shared classroom video catalogue."""
import argparse
import bisect
import json
import math
from pathlib import Path
import subprocess
import tempfile

import imageio_ffmpeg
from narrate import ROOT, specs, workdir
from graphics import render
from workshop import render_board

FPS=25
MEDIA=ROOT/"media"
FFMPEG=imageio_ffmpeg.get_ffmpeg_exe()


def js_data(path,assignment):
    return json.loads(path.read_text(encoding="utf8").removeprefix(assignment).strip().removesuffix(";"))


def stamp(seconds):
    n=round(seconds*1000)
    return f"{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02}.{n%1000:03}"


def render_film(film,chapter):
    folder=workdir(film)
    timing=json.loads((folder/"timing.json").read_text(encoding="utf8"))
    phrases=timing["cues"]
    duration=timing["duration"]
    starts=[q["start"] for q in phrases]
    bounds={}
    for phrase in phrases:
        key=phrase["scene"],phrase["cue"]
        bounds.setdefault(key,[phrase["start"],0])[1]=phrase["end"]
    frames=math.ceil(FPS*duration)
    workshop = film.get("layout") == "workshop"
    painter = render_board if workshop else render
    poster_name=f"{film['id']}-cover.jpg"
    stem="bai-"+film["id"]
    with tempfile.TemporaryDirectory(prefix="frames-",dir=folder) as temp:
        tmp=Path(temp)
        cover_scene=film.get("cover_scene",next((i for i,s in enumerate(film["scenes"]) if s["kind"] in ("flow","bars","timeline")),0))
        cover_amount=film["scenes"][cover_scene]["cues"][-1]["show"]
        painter(film,chapter,cover_scene,cover_amount,"",0,True).save(tmp/poster_name,quality=94)
        vtt="WEBVTT\n\n"+"\n\n".join(f"{stamp(q['start'])} --> {stamp(q['end'])}\n{q['text']}" for q in phrases)+"\n"
        (tmp/"subs.vtt").write_text(vtt,encoding="utf8")
        # Encode a new still only for changes of narration, visual reveal or progress.
        last=None
        runs=[]
        for f in range(frames):
            t=f/FPS
            idx=max(0,bisect.bisect_right(starts,t)-1)
            phrase=phrases[idx]
            si,ci=phrase["scene"],phrase["cue"]
            scene=film["scenes"][si]
            a,b=bounds[(si,ci)]
            previous=scene["cues"][ci-1]["show"] if ci else 0
            target=scene["cues"][ci]["show"]
            progress=max(0,min(1,(t-a)/max(.2,(b-a)*.64)))
            amount=previous
            for k in range(max(0,target-previous)):
                begin=.79*k/max(1,target-previous)
                local=max(0,min(1,(progress-begin)*6))
                amount+=local*local*(3-2*local)
            amount=round(amount*12)/12
            caption=phrase["text"] if phrase["start"]<=t<phrase["end"] else ""
            pause=scene["cues"][ci].get("pause",0)
            left=math.ceil(b+pause-t) if workshop and scene.get("prompt") and b<=t<b+pause else 0
            if workshop and t >= phrase["start"] and not left:
                caption = phrase["text"]
            key=(si,ci,amount,caption,math.floor(t),left)
            if key==last:continue
            last=key
            name=f"still-{len(runs):05}.jpg"
            options={"remaining":left} if workshop else {}
            painter(film,chapter,si,amount,caption,t/duration,**options).save(tmp/name,quality=94,subsampling=0)
            runs.append((f,name))
        entries=["ffconcat version 1.0"]
        for i,(f,name) in enumerate(runs):
            end=runs[i+1][0] if i+1<len(runs) else frames
            entries += [f"file '{name}'",f"duration {(end-f)/FPS:.6f}"]
        entries.append("file '"+runs[-1][1]+"'")
        (tmp/"frames.txt").write_text("\n".join(entries)+"\n",encoding="ascii")
        exported=tmp/(stem+".mp4")
        chapter_starts=[round(bounds[(i,0)][0]*1000) for i in range(len(film["scenes"]))]
        chapter_starts[0]=0
        chapter_starts.append(round(duration*1000))
        meta=[";FFMETADATA1"]
        for i,scene in enumerate(film["scenes"]):
            title=scene["title"].replace("\\","\\\\")
            for char in ("=", ";", "#"):
                title=title.replace(char,"\\"+char)
            meta.extend(["[CHAPTER]","TIMEBASE=1/1000",f"START={chapter_starts[i]}",f"END={chapter_starts[i+1]}","title="+title])
        (tmp/"chapters.txt").write_text("\n".join(meta)+"\n",encoding="utf8")
        audio_filter=["-af","loudnorm=I=-16:TP=-1.5:LRA=7","-ar","48000"] if workshop else []
        vf = 'fps=25,scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setparams=range=limited:colorspace=bt709:color_primaries=bt709:color_trc=bt709' if workshop else 'fps=25,format=yuv420p'
        subprocess.run([FFMPEG,"-nostdin","-v","error","-y","-f","concat","-safe","0","-i",str(tmp/"frames.txt"),"-i",str(folder/"voice.wav"),"-i",str(tmp/"subs.vtt"),"-f","ffmetadata","-i",str(tmp/"chapters.txt"),"-map","0:v","-map","1:a","-map","2:0","-map_chapters","3","-vf",vf,"-t",f"{frames/FPS:.3f}","-c:v","libx264","-preset","veryfast","-threads","4","-crf","18",*audio_filter,"-c:a","aac","-b:a","112k","-c:s","mov_text","-metadata:s:s:0","language=vie","-metadata:s:a:0","language=vie","-movflags","+faststart",str(exported)],check=True)
        # The model cache and project may be on different drives. Stage on the destination drive.
        import shutil
        for local,target in [(exported,MEDIA/(stem+".mp4")),(tmp/poster_name,MEDIA/poster_name),(tmp/"subs.vtt",MEDIA/(stem+".vtt"))]:
            staged=target.with_suffix(target.suffix+".part")
            shutil.copyfile(local,staged);staged.replace(target)
    print(f"{film['id']}: MP4 {frames/FPS:.2f}s; {len(runs)} visual states",flush=True)


def read_cues(path):
    def seconds(text):
        h,m,s=text.split(":")
        return int(h)*3600+int(m)*60+float(s)
    cues=[]
    for block in path.read_text(encoding="utf8").strip().split("\n\n")[1:]:
        stamp_line,*words=block.splitlines()
        a,b=stamp_line.split(" --> ")
        cues.append({"start":seconds(a),"end":seconds(b),"text":" ".join(words)})
    return cues


def catalogue():
    old=js_data(MEDIA/"transcript.js","window.CAPTIONS = ")
    videos={"priority":{"title":"Lập lịch ưu tiên có ngắt","file":"lap-lich.mp4","poster":"poster.jpg","subtitles":"lap-lich.vtt","duration":69.792,"cues":old}}
    for film in specs():
        lid=film["id"];stem="bai-"+lid
        required=[MEDIA/(stem+".mp4"),MEDIA/(lid+"-cover.jpg"),MEDIA/(stem+".vtt")]
        if not all(p.is_file() for p in required): continue
        import av
        with av.open(str(required[0])) as container:
            duration=container.duration/av.time_base
        cues=read_cues(required[2])
        if film.get("layout") == "workshop":
            speech=[cue for scene in film["scenes"] for cue in scene["cues"]]
            if len(cues) != len(speech):
                raise ValueError("Subtitle and narration count differ in "+lid)
            for timed,line in zip(cues,speech):
                timed["text"]=line["text"]
        videos[lid]={"title":film["title"],"file":required[0].name,"poster":required[1].name,"subtitles":required[2].name,"duration":duration,"cues":cues}
        if "source_file" in film:
            attachment=MEDIA/film["source_file"]
            videos[lid]["sourceFile"]={"name":attachment.name,"text":attachment.read_text(encoding="utf8")}
    target=MEDIA/"videos.js"
    writing=target.with_suffix(".tmp")
    writing.write_text("window.VIDEOS = "+json.dumps(videos,ensure_ascii=False,indent=2)+";\n",encoding="utf8")
    writing.replace(target)
    return videos


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("ids",nargs="*")
    parser.add_argument("--catalogue-only",action="store_true")
    args=parser.parse_args()
    if not args.catalogue_only:
        course=js_data(ROOT/"classroom/course.js","window.COURSE = ")
        chapters={l["id"]:l["ch"] for l in course["lessons"]}
        for film in specs():
            if not args.ids or film["id"] in args.ids:render_film(film,chapters[film["id"]])
    print(f"{len(catalogue())} classroom videos",flush=True)

