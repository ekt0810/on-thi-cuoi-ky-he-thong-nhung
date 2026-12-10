"""Graphics for the Vietnamese video series, rendered at 1280x720."""
from functools import lru_cache
from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W,H=1280,720
WHITE="#f2f5fb";MUTED="#b6c6d9";DARK="#101b2d";GRID="#314056";ACCENTS=["#63e7be","#ffbd81","#b9affe","#8bcfff"]
FONT_DIR=Path("C:/Windows/Fonts")


@lru_cache(maxsize=None)
def font(size,bold=False,mono=False):
    name=("consolab" if bold else "consola") if mono else ("segoeuib" if bold else "segoeui")
    return ImageFont.truetype(str(FONT_DIR/(name+".ttf")),size)


def fit(text,width,size,bold=False,mono=False):
    while size>15 and font(size,bold,mono).getlength(text)>width:size-=1
    return font(size,bold,mono)


def wrap(text,face,width):
    words=text.split();lines=[];current=""
    for word in words:
        candidate=(current+" "+word).strip()
        if current and face.getlength(candidate)>width:lines.append(current);current=word
        else:current=candidate
    if current:lines.append(current)
    return lines


@lru_cache(maxsize=8)
def backdrop(ch):
    yy,xx=np.mgrid[0:H,0:W]
    glow=np.exp(-((xx/W-.83)**2/.16+(yy/H-.19)**2/.48))
    tones=[(17,39,43),(32,32,58),(21,39,59),(38,32,54)]
    tint=tones[ch]
    img=Image.fromarray(np.stack([v+glow*(t-v)*1.6 for v,t in zip((12,22,39),tint)],-1).astype("uint8"))
    d=ImageDraw.Draw(img)
    for x in range(25,W,25):
        for y in range(16,H,25): d.point((x,y),fill="#35455a")
    return img


def paint(d,xy,text,size=24,color=WHITE,bold=False,mono=False,anchor="la",width=None):
    d.text(xy,text,font=fit(text,width,size,bold,mono) if width else font(size,bold,mono),fill=color,anchor=anchor)


def surfaces(d,scene,amount,accent):
    labels=scene["labels"];n=len(labels);kind=scene["kind"]
    if kind=="flow":
        gap=27;cw=(1150-(n-1)*gap)/n;cy=352
        for j,title in enumerate(labels):
            x=65+j*(cw+gap);p=min(1,max(0,amount-j))
            if j+1<n:
                x1=x+cw+2;x2=x+cw+gap-5
                d.line((x1,cy,x2,cy),fill=accent if amount>j+1 else GRID,width=3)
                d.polygon([(x2,cy),(x2-6,cy-4),(x2-6,cy+4)],fill=accent if amount>j+1 else GRID)
            d.rounded_rectangle((x,cy-62,x+cw,cy+62),radius=13,fill="#1c2a41",outline=accent if p>.03 else GRID,width=2)
            if p:
                d.rounded_rectangle((x+9,cy+50,x+max(10,(cw-18)*p+9),cy+54),radius=2,fill=accent)
                paint(d,(x+cw/2,cy),title,29,WHITE,True,anchor="mm",width=cw-24)
            else:paint(d,(x+cw/2,cy),"···",24,MUTED,anchor="mm")
    elif kind=="bars":
        values=scene["values"];top=247;base=477;left=100;right=1150;span=(right-left)/n;limit=scene["max"]
        paint(d,(68,199),scene["unit"],18,MUTED,True,True)
        for ratio in [0,.5,1]:
            y=base-(base-top)*ratio
            d.line((left,y,right,y),fill=GRID,width=1)
            paint(d,(left-9,y),str(int(ratio*limit)),15,MUTED,mono=True,anchor="rm")
        for j,(title,v) in enumerate(zip(labels,values)):
            center=left+(j+.5)*span;p=min(1,max(0,amount-j));bh=(base-top)*v/limit*p
            if p:
                d.rounded_rectangle((center-span*.25,base-bh,center+span*.25,base),radius=min(7,int(bh/2)),fill=ACCENTS[j%4])
                paint(d,(center,base-bh-7),str(v),25,WHITE,True,True,"ms")
            paint(d,(center,base+14),title,20,MUTED,True,anchor="ma",width=span-10)
        if "threshold" in scene:
            v=scene["threshold"];y=base-(base-top)*v/limit
            for x in range(left,right,19):d.line((x,y,x+11,y),fill="#f6bb81",width=2)
            paint(d,(right,y-4),"Ngưỡng "+f"{v:,}".replace(",","."),16,"#ffcea4",True,anchor="rs")
    elif kind=="timeline":
        vals=scene["values"];total=sum(vals);left,right,y=78,1194,327
        d.line((left,y+76,right,y+76),fill=GRID,width=2)
        start=0
        paint(d,(left,y-39),"TRỤC THỜI GIAN",17,MUTED,True,True)
        for j,(val,label) in enumerate(zip(vals,labels)):
            x=left+(right-left)*start/total;w=(right-left)*val/total; part=min(1,max(0,amount-j))
            if part:
                col=ACCENTS[scene.get("palette",list(range(n)))[j]%4]
                d.rounded_rectangle((x+1,y,x+max(2,w*part-2),y+62),radius=5,fill=col)
                if w*part>55:paint(d,(x+w*part/2,y+32),label,21,DARK,True,anchor="mm",width=w*part-10)
            paint(d,(x,y+91),str(start),18,MUTED,mono=True,anchor="ma")
            start+=val
        paint(d,(right,y+91),str(total),18,MUTED,mono=True,anchor="ma")
        for t, label in scene.get("deadlines", []):
            marker_x = left + (right-left)*t/total
            for marker_y in range(y-29, y+75, 11):
                d.line((marker_x, marker_y, marker_x, marker_y+6), fill="#ff959c", width=3)
            align = "ra" if marker_x > (right+left)/2 else "la"
            paint(d,(marker_x, y-68),label,17,"#ffbdc1",True,anchor=align)
        paint(d,(right,481),scene["unit"],16,MUTED,mono=True,anchor="ra")
    elif kind == "signal":
        samples = scene["samples"]
        states = scene["states"]
        left, right = 165, 1150
        spacing = (right-left)/(len(samples)-1)
        def level(value):
            return 406-(value-27)*49
        d.rounded_rectangle((66,222,1213,523),radius=10,fill="#1a293e",outline=GRID,width=2)
        paint(d,(86,234),"°C",18,MUTED,True)
        for value in [28,29,30]:
            y=level(value)
            paint(d,(141,y),str(value),19,MUTED,mono=True,anchor="rm")
            color = "#a77c62" if value in scene["thresholds"] else GRID
            for x in range(left,right,18):
                d.line((x,y,min(right,x+11),y),fill=color,width=2)
        paint(d,(142,451),"Quạt",19,MUTED,True,anchor="rm")
        for j,(value,on) in enumerate(zip(samples,states)):
            x=left+spacing*j
            shown=amount >= j+.05
            paint(d,(x,492),str(j+1),17,MUTED,mono=True,anchor="mm")
            if not shown:
                continue
            y=level(value)
            if j:
                d.line((x-spacing,level(samples[j-1]),x,y),fill="#83c9ff",width=4)
            d.ellipse((x-7,y-7,x+7,y+7),fill=WHITE,outline="#83c9ff",width=2)
            col=ACCENTS[0] if on else "#3c4b61"
            d.rounded_rectangle((x-34,433,x+34,468),radius=6,fill=col)
            paint(d,(x,450),"BẬT" if on else "TẮT",16,DARK if on else WHITE,True,anchor="mm")
    elif kind == "virtual":
        blocks = [["Phần cứng · 1 lõi vật lý và RAM"]]
        if scene["guests"] == 1:
            blocks += [["Nhân dùng chung"], ["Ứng dụng A","Ứng dụng B"]]
        else:
            blocks += [["Hypervisor"],["Nhân khách A","Nhân khách B"],["Ứng dụng A","Ứng dụng B"]]
        for row,items in enumerate(blocks):
            y=468-70*row
            for i,label in enumerate(items):
                x=85+i*568
                w=1116 if len(items)==1 else 548
                shown=amount > row+.05
                d.rounded_rectangle((x,y,x+w,y+50),radius=8,fill="#214242" if shown else "#1b2a40",outline=ACCENTS[row%4] if shown else GRID,width=2)
                if shown:
                    paint(d,(x+w/2,y+25),label,24,WHITE,True,anchor="mm")
    elif kind=="table":
        rows=scene["rows"]
        x0,y0=72,221
        widths=[270,485,380]
        xs=[x0,x0+widths[0],x0+widths[0]+widths[1]]
        for x,w,heading in zip(xs,widths,labels):
            paint(d,(x+14,y0),heading,20,accent,True,width=w-28)
        for j,row in enumerate(rows):
            y=y0+46+j*61
            revealed=amount>j+.05
            d.rounded_rectangle((x0,y,1210,y+52),radius=6,fill="#21354b" if revealed else "#19283c")
            for x,w,value in zip(xs,widths,row):
                paint(d,(x+14,y+11),value if revealed else "·",23,WHITE if revealed else MUTED,True,width=w-28)
    elif kind=="math" or kind=="code":
        terminal=kind=="code";x,y=70,220;row=84;last=scene["labels"][-1]
        d.rounded_rectangle((x,y,1210,y+57+n*row),radius=16,fill="#15253a" if terminal else "#1a293e",outline=GRID,width=2)
        if terminal:
            for j,col in enumerate(["#f59d88","#f3c679","#69d3b2"]):d.ellipse((96+23*j,238,107+23*j,249),fill=col)
        else:paint(d,(96,231),"BẢNG TÍNH" if any(ch.isdigit() for ch in last) else "GHI BẢNG",16,accent,True,True)
        for j,title in enumerate(labels):
            p=min(1,max(0,amount-j));yy=y+68+j*row
            if j:d.line((98,yy-12,1178,yy-12),fill=GRID)
            if p:
                d.rounded_rectangle((99,yy+2,104,yy+39),radius=3,fill=accent)
                paint(d,(124+int(9*(1-p)),yy-2),title,32,accent if j==n-1 else WHITE,not terminal or j==n-1,terminal,width=1045)
    else: raise ValueError("Unknown visual kind "+kind)


def render(film,chapter,scene_index,amount,caption,ratio,poster=False):
    im=backdrop(chapter).copy()
    d=ImageDraw.Draw(im)
    accent=ACCENTS[[0,2,3,1][chapter]]
    for j,h in enumerate((12,24,16,29)):
        d.rounded_rectangle((60+j*7,54-h/2,64+j*7,54+h/2),2,fill=accent)
    paint(d,(101,39),"MẠCH HỌC",21,WHITE,True)
    paint(d,(1218,42),film["source"],17,MUTED,True,anchor="ra",width=740)
    d.line((60,83,1220,83),fill=GRID)
    scene=film["scenes"][scene_index]
    paint(d,(66,104),"CHƯƠNG "+["I","II","III","IV"][chapter]+"   /   "+("BÀI GIẢNG" if poster else f"{scene_index+1:02}  ·  {len(film['scenes']):02}"),18,accent,True,True)
    paint(d,(63,142),film["title"] if poster else scene["title"],47,WHITE,True,width=1145)
    if scene["kind"] == "evidence":
        bitmap = evidence_bitmap(scene["asset"])
        x = (W-bitmap.width)//2
        top = 290
        paint(d,(x,245),scene["label"],23,accent,True,True)
        im.paste(bitmap,(x,top))
        row_height = bitmap.height / 5
        row = min(4,max(1,math.ceil(amount)))
        y0 = round(top+row*row_height)
        d.rectangle((x,y0,x+5,round(y0+row_height)),fill=accent)
    else:
        surfaces(d,scene,amount,accent)
    if not poster:
        if caption:
            f=font(25);lines=wrap(caption,f,1104)
            if len(lines)>2:f=font(23);lines=wrap(caption,f,1104)
            d.rounded_rectangle((54,574,1226,690),radius=11,fill="#1b2b40")
            d.multiline_text((640,632),"\n".join(lines),font=f,fill=WHITE,align="center",spacing=5,anchor="mm")
        d.line((0,716,W*ratio,716),fill=accent,width=5)
    else:
        paint(d,(69,633),"VIDEO BÀI GIẢNG   /   HỆ ĐIỀU HÀNH NHÚNG",16,MUTED,True,True)
    return im


@lru_cache(maxsize=6)
def evidence_bitmap(name):
    with Image.open(Path(__file__).parent/"screens"/name) as source:
        scale = min(1090/source.width,246/source.height)
        return source.convert("RGB").resize((round(source.width*scale),round(source.height*scale)),Image.Resampling.LANCZOS)

