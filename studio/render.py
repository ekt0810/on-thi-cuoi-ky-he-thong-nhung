"""Render the classroom film. Run python studio/render.py from the project root."""
import bisect
import json
import math
import subprocess
import wave
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "media"
VOICE = Path(__file__).with_name("voice.json")
data = json.loads(VOICE.read_text(encoding="utf8"))
script = data["text"]
chars = data["characters"]
FPS = 24
SCALE = 1.5
FONTDIR = Path("C:/Windows/Fonts")
BG, WHITE, MUTE = "#121b36", "#fbf9ff", "#aebbd3"
TEAL, AMBER, LILAC = "#60e5c5", "#ffb983", "#b5a4ff"
from re import finditer

@lru_cache(maxsize=None)
def font(size, bold=False, mono=False):
    face = ("consolab.ttf" if bold else "consola.ttf") if mono else ("segoeuib.ttf" if bold else "segoeui.ttf")
    return ImageFont.truetype(str(FONTDIR / face), round(size*SCALE))

def xy(values):
    return tuple(round(x*SCALE) for x in values)

def label(d,x,y,value,size,color=WHITE,bold=False,mono=False,anchor="la"):
    d.text(xy((x,y)),value,font=font(size,bold,mono),fill=color,anchor=anchor)

def line(d,coords,color,width=1):
    d.line(xy(coords),fill=color,width=max(1,round(width*SCALE)))

def box(d,coords,color,r=10):
    d.rounded_rectangle(xy(coords),round(r*SCALE),fill=color)

def at(text):
    return chars[script.index(text)][1]

def timecode(s,sep="."):
    ms=round(s*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{sep}{ms%1000:03}"

def read_cues():
    cues=[]
    active=[]
    for word in finditer(r"\S+",script):
        if active and len(script[active[0].start():word.end()])>64:
            cues.append((active[0].start(),active[-1].end()))
            active=[]
        active.append(word)
        if word.group()[-1] in ".?!" or (word.group()[-1]=="," and len(script[active[0].start():word.end()])>=27):
            cues.append((active[0].start(),active[-1].end()))
            active=[]
    if active:
        cues.append((active[0].start(),active[-1].end()))
    return [(chars[a][1],chars[b-1][2],script[a:b]) for a,b in cues]

CUES=read_cues()
MEDIA.mkdir(exist_ok=True)
with wave.open(str(VOICE.with_suffix(".wav"))) as w:
    duration=w.getnframes()/w.getframerate()
cuelist=[{"start":a,"end":b,"text":c} for a,b,c in CUES]
(MEDIA/"transcript.js").write_text("window.CAPTIONS = "+json.dumps(cuelist,ensure_ascii=False)+";\n",encoding="utf8")
(MEDIA/"lap-lich.vtt").write_text("WEBVTT\n\n"+"\n\n".join(f"{timecode(a)} --> {timecode(b)}\n{v}" for a,b,v in CUES)+"\n",encoding="utf8")
(MEDIA/"lap-lich.srt").write_text("\n\n".join(f"{i}\n{timecode(a,',')} --> {timecode(b,',')}\n{v}" for i,(a,b,v) in enumerate(CUES,1))+"\n",encoding="utf8")
starts=[c[0] for c in CUES]

def backdrop():
    im=Image.new("RGB",xy((1280,720)),BG)
    d=ImageDraw.Draw(im)
    for x in range(32,1280,22):
        for y in range(23,720,22):
            d.ellipse(xy((x,y,x+1,y+1)),fill="#293450")
    for i,h in enumerate([12,23,17,30]):
        box(d,(58+i*7,53-h/2,62+i*7,53+h/2),TEAL,1)
    label(d,97,38,"MẠCH HỌC",20,bold=True)
    label(d,1220,40,"RTOS   /   CHƯƠNG IV",17,MUTE,True,True,"ra")
    line(d,(58,85,1222,85),"#39435f")
    return im

BASE=backdrop()
stages=[
    (0,"Một lần đọc hay hai?", "Quan sát tác vụ cảm biến"),
    (at("Ta có một"),"Bắt đầu đọc cảm biến", "Tại mốc 0 ms"),
    (at("Đúng mốc hai"),"Cảnh báo chiếm CPU", "Tại mốc 2 ms"),
    (at("Đến đây"),"Tiếp tục phần còn lại", "Tại mốc 4 ms"),
    (at("Sau đó màn hình"),"Đến lượt màn hình", "Tại mốc 6 ms"),
    (at("Vậy đây"),"Chạy 4 ms, đáp ứng 6 ms", "Kết quả"),
]
changes=[(at("Vì vậy"),at("Lúc này"),0,2),(at("Bộ lập lịch"),at("Cảnh báo chạy")+1.4,2,4),(at("Cảm biến vẫn"),at("Sau đó màn hình")-.1,4,6),(at("Sau đó màn hình"),at("Vậy đây")-.1,6,11)]
segments=[(0,2,"T2",TEAL),(2,4,"T1",AMBER),(4,6,"T2",TEAL),(6,11,"T3",LILAC)]

def walk(t):
    out=0
    for a,b,lo,hi in changes:
        if t>=a:out=lo+(hi-lo)*min(1,(t-a)/(b-a))
    return out

def timeline(d,y,clock,preview=False,focus=False):
    x0=92; unit=99
    for n in range(12):
        x=x0+n*unit
        line(d,(x,y-8,x,y+74),"#3d4765")
        label(d,x,y+79,str(n),19,MUTE,mono=True,anchor="ma")
    for a,b,name,color in segments:
        visible=min(b,clock)-a
        if visible<=0:continue
        x=x0+a*unit
        width=visible*unit
        box(d,(x+1,y,x+max(2,width-1),y+56),color if not focus or name=="T2" else "#57617d",6)
        if width>63:label(d,x+min(width,(b-a)*unit)/2,y+12,name,23,BG,True,True,"ma")
    if not preview and 0<clock<11:
        x=x0+clock*unit
        line(d,(x,y-9,x,y+62),WHITE,2)
    label(d,1176,y+108,"t (ms)",16,MUTE,mono=True,anchor="ra")

def legend(d,y):
    for x,c,t in [(92,TEAL,"T2   Đọc cảm biến"),(443,AMBER,"T1   Cảnh báo cháy"),(846,LILAC,"T3   Hiển thị LCD")]:
        box(d,(x,y+8,x+13,y+21),c,3)
        label(d,x+23,y,t,19,WHITE,True)

def draw(t,cover=False):
    im=BASE.copy()
    d=ImageDraw.Draw(im)
    stage=next(i for i in range(len(stages)-1,-1,-1) if stages[i][0]<=t)
    _,title,sub=stages[stage]
    label(d,61,113,sub.upper(),17,TEAL,True,True)
    label(d,58,153,"Lập lịch ưu tiên có ngắt" if cover else title,49,bold=True)
    if stage==0 or cover:
        label(d,61,230,"Một tác vụ cảm biến trên dòng thời gian CPU",23,MUTE)
        legend(d,314)
        timeline(d,379,11,True,True)
    else:
        details=["","Công việc của cảm biến cần tổng cộng 4 ms.","Hệ điều hành giữ lại ngữ cảnh của cảm biến.","Cảm biến vẫn cần 2 ms trên CPU.","Ba tác vụ đã lần lượt được cấp CPU.","Hai đoạn CPU cùng thuộc một lần đọc."]
        label(d,61,231,details[stage],23,MUTE)
        legend(d,290)
        timeline(d,351,walk(t),focus=(stage==5))
        if stage==5:
            label(d,92,499,"CPU   2 + 2 = 4 ms",24,TEAL,True,True)
            label(d,655,499,"ĐÁP ỨNG   6 − 0 = 6 ms",24,WHITE,True,True)
        else:
            label(d,92,508,"CPU",17,MUTE,True,True)
            label(d,155,499,f"{walk(t):04.1f} ms".replace(".",","),27,WHITE,True,True)
    if cover:
        return im
    idx=bisect.bisect_right(starts,t)-1
    if idx>=0 and t<=CUES[idx][1]:
        cap=CUES[idx][2]
        box(d,(54,603,1226,674),"#202b48",8)
        label(d,640,637,cap,25,WHITE,anchor="mm")
    line(d,(0,715,1280*(t/duration),715),TEAL,4)
    return im

def poster():
    import numpy as np
    w,h=xy((1280,720))
    yy,xx=np.mgrid[0:h,0:w]
    glow=np.exp(-((xx/w-.85)**2/.12+(yy/h-.40)**2/.8))
    pixels=np.stack([19+43*glow,27+28*glow,55+71*glow],axis=-1).astype("uint8")
    im=Image.fromarray(pixels)
    d=ImageDraw.Draw(im)
    for x in range(0,1280,26):
        for y in range(0,720,26):
            d.ellipse(xy((x,y,x+1.2,y+1.2)),fill="#45436d")
    label(d,68,65,"HỆ ĐIỀU HÀNH THỜI GIAN THỰC",17,TEAL,True,True)
    label(d,65,185,"Lập lịch ưu tiên",62,WHITE,True)
    label(d,65,270,"có ngắt",67,"#c1bcff",True)
    label(d,69,407,"Đọc biểu đồ thời gian CPU",25,"#cdd3e6")
    for i,(name,col,intervals) in enumerate([("T1",AMBER,[(2,4)]),("T2",TEAL,[(0,2),(4,6)]),("T3",LILAC,[(6,11)])]):
        y=236+i*100; x0=714; grid=43
        label(d,x0-48,y-18,name,19,col,True,True)
        line(d,(x0,y,x0+11*grid,y),"#59587e")
        prev=0
        for a,b in intervals:
            line(d,(x0+prev*grid,y,x0+a*grid,y),col,3)
            box(d,(x0+a*grid,y-44,x0+b*grid,y),{"T1":"#654e57","T2":"#2b5966","T3":"#53497f"}[name],1)
            for coords in [(x0+a*grid,y,x0+a*grid,y-44),(x0+a*grid,y-44,x0+b*grid,y-44),(x0+b*grid,y-44,x0+b*grid,y)]:
                line(d,coords,col,4)
            prev=b
        line(d,(x0+prev*grid,y,x0+11*grid,y),col,3)
    for n in [0,2,4,6,11]:
        label(d,x0+n*grid,469,str(n),18,MUTE,mono=True,anchor="ma")
    label(d,1189,503,"t (ms)",15,MUTE,mono=True,anchor="ra")
    return im

if __name__=="__main__":
    import sys
    poster().save(MEDIA/"poster.jpg",quality=93)
    if "--proof" in sys.argv:
        proof=Image.new("RGB",(960,540))
        for i,t in enumerate([0.4,21,35,61]):
            proof.paste(draw(t).resize((480,270)),(480*(i%2),270*(i//2)))
        proof.save(Path(__file__).with_name("proof.jpg"))
    else:
        args=[imageio_ffmpeg.get_ffmpeg_exe(),"-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","1920x1080","-r",str(FPS),"-i","pipe:0","-i",str(VOICE.with_suffix(".wav")),"-i",str(MEDIA/"lap-lich.vtt"),"-map","0:v","-map","1:a","-map","2:0","-c:v","libx264","-threads","5","-preset","veryfast","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-c:s","mov_text","-metadata:s:s:0","language=vie","-movflags","+faststart",str(MEDIA/"lap-lich.mp4")]
        proc=subprocess.Popen(args,stdin=subprocess.PIPE)
        for n in range(math.ceil(duration*FPS)):
            proc.stdin.write(draw(n/FPS).tobytes())
        proc.stdin.close()
        if proc.wait():raise SystemExit("Encoding failed")

