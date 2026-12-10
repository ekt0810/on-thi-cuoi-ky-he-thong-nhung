"""Draw the lecture board, task timelines and FIFO events for the worked examples."""
import math
from PIL import Image, ImageDraw
from graphics import fit, font, paint, wrap

PAPER = "#f4f3eb"
INK = "#152d36"
DIM = "#44626a"
RULE = "#c4d2cd"
HEADER = "#153642"
COLORS = ["#8ad8bc", "#a9c9f1", "#f5c38d", "#c4b4e9", "#d6deda"]
CHAPTER = ["I", "II", "III", "IV"]


def reveal(step, progress):
    return min(1, max(0, progress-step+1))


def timeline(d, scene, progress):
    left, right = 223, 1178
    low, high = scene["range"]
    rows = scene["lanes"]
    lane_height = 150 if scene.get("readout") else 213
    spacing = min(72, lane_height / len(rows))
    top = 271
    end_y = top + spacing*len(rows)
    def at(t):
        return left+(right-left)*(t-low)/(high-low)
    for t in scene["ticks"]:
        x = at(t)
        d.line((x,top-10,x,end_y),fill=RULE,width=2)
        align=scene.get("tick_align",{}).get(str(t),"mm")
        paint(d,(x,end_y+20),str(t),20,DIM,True,True,align)
    for row,name in enumerate(rows):
        y=top+spacing*row
        paint(d,(left-20,y+spacing*.42),name,23,INK,True,anchor="rm",width=150)
        d.rounded_rectangle((left,y+5,right,y+spacing-10),radius=5,fill="#e5eae5")
    bar_labels=[]
    def bar(row,start,end,tag,color):
        x1 = at(start)+1
        x2 = max(x1+1,at(end)-1)
        y = top+row*spacing
        d.rounded_rectangle((x1,y+5,x2,y+spacing-10),radius=5,fill=COLORS[color],outline="#6b868a",width=1)
        if x2-x1>=max(28, min(73, font(19,True).getlength(tag)+12)):
            bar_labels.append(((x1+x2)/2,y+spacing*.45,tag,x2-x1-7))
    for step,row,start,end,tag,color in scene["segments"]:
        part=reveal(step,progress)
        if part:
            bar(row,start,start+(end-start)*part,tag,color)
    for row,start,ends,tag,color in scene.get("holds",[]):
        boundaries=[start,*ends]
        end=start+sum((b-a)*reveal(step,progress) for step,(a,b) in enumerate(zip(boundaries,boundaries[1:]),1))
        if end>start:
            bar(row,start,end,tag,color)
    if "deadline" in scene:
        due=at(scene["deadline"])
        for y in range(top-8, math.ceil(end_y), 12):
            d.line((due,y,due,min(y+7,end_y)),fill="#a94747",width=3)
        paint(d,(due,top-14),"Hạn",19,"#873636",True,anchor="ms")
        paint(d,(left,225),scene["axis"],19,DIM,True,anchor="la")
    else:
        paint(d,(right,225),scene["axis"],19,DIM,True,anchor="ra")
    for px,py,tag,width in bar_labels:
        if "deadline" in scene and abs(px-due)<font(21,True).getlength(tag)/2+4:
            # Keep the glyph clear when a deadline cuts through the middle of this bar.
            px-=min(19,width/4)
        paint(d,(px,py),tag,21,INK,True,anchor="mm",width=width)
    if scene.get("readout") and progress > 0:
        index=min(math.ceil(progress),len(scene["readout"]))-1
        heading,value=scene["readout"][index]
        d.rounded_rectangle((74,470,1205,537),radius=7,fill="#e1ebe4")
        paint(d,(96,504),heading,21,DIM,True,anchor="lm",width=258)
        paint(d,(377,504),value,27,INK,True,anchor="lm",width=798)
    if scene.get("note") and progress >= scene.get("note_from",0):
        paint(d,(78,507),scene["note"],22,DIM,width=1130)


def ledger(d, scene, progress):
    xs=[89, 421, 814]
    widths=[308, 370, 360]
    d.line((74,272,1206,272),fill=RULE,width=2)
    for x,w,head in zip(xs,widths,scene["headers"]):
        paint(d,(x,232),head,21,DIM,True,width=w)
    rows=scene["rows"]
    height=min(78,234/len(rows))
    for i,(step,values) in enumerate(rows):
        y=277+i*height
        d.line((74,y+height-3,1206,y+height-3),fill=RULE,width=1)
        if progress<=step-1:
            continue
        if i==len(rows)-1:
            d.rounded_rectangle((74,y+3,1206,y+height-6),radius=4,fill="#dbece3")
        for x,w,value in zip(xs,widths,values):
            paint(d,(x,y+height*.46),value,27,INK,True,anchor="lm",width=w)


def calculation(d, scene, progress):
    rows=scene["rows"]
    height=92
    for i,(label,value) in enumerate(rows):
        y=236+height*i
        active=reveal(i+1,progress)
        d.line((79,y+height-5,1194,y+height-5),fill=RULE,width=1)
        if active:
            paint(d,(84,y+height*.43),label,23,DIM,True,anchor="lm",width=250)
            paint(d,(360,y+height*.43),value,38,INK,True,anchor="lm",width=832)


def fifo(d, scene, progress):
    states=scene["states"]
    idx=max(0,min(len(states)-1,math.ceil(progress)-1))
    label,slots,result=states[idx]
    paint(d,(79,230),label,27,INK,True,width=1100)
    for j,value in enumerate(slots):
        x=99+j*300
        d.rounded_rectangle((x,302,x+269,419),radius=12,fill=COLORS[j] if value is not None else "#e4e9e4",outline="#9baead",width=2)
        paint(d,(x+134,361),str(value) if value is not None else "Trống",46,INK if value is not None else DIM,True,anchor="mm")
        paint(d,(x+134,452),["Đọc trước","Đọc sau"][j],21,DIM,anchor="mm")
    d.line((713,292,713,460),fill=RULE,width=2)
    paint(d,(763,315),"Kết quả thao tác",22,DIM,True)
    paint(d,(763,361),result,33,INK,True,width=410)


def terminal(d,scene,progress):
    d.rounded_rectangle((66,216,1210,530),radius=11,fill="#172d38")
    step,command=scene["command"]
    if reveal(step,progress):
        paint(d,(91,239),command,29,"#9ae5c2",True,True,width=1080)
    d.line((92,289,1177,289),fill="#455f69",width=1)
    for i,(step,line) in enumerate(scene["output"]):
        if reveal(step,progress):
            paint(d,(96,304+42*i),line,25,"#faf9f5",mono=True,width=1068)


def waveform(d,scene,progress):
    left,right=225,1175
    ticks=scene["ticks"]
    limit=ticks[-1]
    def x(t):
        return left+(right-left)*t/limit
    for t in ticks:
        px=x(t)
        d.line((px,236,px,446),fill=RULE,width=1)
        paint(d,(px,458),str(t).replace(".",","),19,DIM,mono=True,anchor="ma")
    for i,(name,period,high) in enumerate(scene["waves"]):
        low_y=310+101*i
        high_y=low_y-47
        paint(d,(left-22,high_y+23),name,23,INK,True,anchor="rm",width=145)
        d.line((left,low_y,right,low_y),fill=RULE,width=2)
        end=limit*reveal(i+1,progress)
        start=0
        while start < end-.000001:
            fall=min(start+high,end)
            cycle_end=min(start+period,end)
            d.rectangle((x(start),high_y,x(fall),low_y),fill=COLORS[i])
            d.line((x(start),low_y,x(start),high_y,x(fall),high_y),fill=INK,width=3)
            if fall<cycle_end:
                d.line((x(fall),high_y,x(fall),low_y,x(cycle_end),low_y),fill=INK,width=3)
            start+=period
    paint(d,(78,508),scene["axis"],22,DIM,width=1110)


def cost_lines(d,scene,progress):
    left,right,top,bottom=164,1125,269,468
    limit_n,limit_cost=scene["limits"]
    def x(n):
        return left+n*(right-left)/limit_n
    def y(cost):
        return bottom-cost*(bottom-top)/limit_cost
    paint(d,(75,220),"Tổng chi phí (nghìn đơn vị)",20,DIM,True)
    for value in range(0,limit_cost+1,50000):
        py=y(value)
        d.line((left,py,right,py),fill=RULE)
        paint(d,(left-13,py),str(value//1000),20,DIM,mono=True,anchor="rm")
    for n in [0,limit_n//2,limit_n]:
        px=x(n)
        d.line((px,top,px,bottom),fill=RULE)
        paint(d,(px,bottom+16),f"{n:,}".replace(",","."),20,DIM,mono=True,anchor="ma")
    paint(d,(right,516),"Sản lượng (chiếc)",19,DIM,anchor="ra")
    series=scene["series"]
    for i,(name,fixed,unit) in enumerate(series):
        extent=reveal(i+1,progress)
        if not extent:
            continue
        pen=["#277454","#57499b"][i]
        end=extent*limit_n
        d.line((x(0),y(fixed),x(end),y(fixed+unit*end)),fill=pen,width=5)
        px=775+i*200
        d.line((px,234,px+36,234),fill=pen,width=5)
        paint(d,(px+47,234),name,21,INK,True,anchor="lm")
    if progress>2:
        (_,a,p),(_,b,q)=series
        n=(b-a)/(p-q)
        cx,cy=x(n),y(a+p*n)
        for py in range(round(cy),bottom,11):
            d.line((cx,py,cx,min(py+6,bottom)),fill=INK,width=2)
        d.ellipse((cx-7,cy-7,cx+7,cy+7),fill=INK)
        label=f"{n:,.0f} chiếc".replace(",",".")
        d.line((cx,cy-8,cx,cy-32,cx-13,cy-32),fill=INK,width=2)
        label_right=cx-18
        label_width=font(21,True).getlength(label)
        d.rounded_rectangle((label_right-label_width-8,cy-50,label_right+5,cy-16),radius=5,fill=PAPER)
        paint(d,(label_right,cy-33),label,21,INK,True,anchor="rm")


def render_board(film, chapter, si, amount, caption, ratio, poster=False, remaining=0):
    scene=film["scenes"][si]
    image=Image.new("RGB",(1280,720),PAPER)
    d=ImageDraw.Draw(image)
    d.rectangle((0,0,1280,71),fill=HEADER)
    paint(d,(60,35),"MẠCH HỌC",24,"#ecfff7",True,anchor="lm")
    paint(d,(1220,35),film["source"],20,"#daebe5",anchor="rm",width=900)
    paint(d,(65,98),"CHƯƠNG "+CHAPTER[chapter]+"   /   "+film["series"],20,DIM,True)
    paint(d,(62,140),film["title"] if poster else scene["title"],49,INK,True,width=1153)
    if scene["kind"]=="lanes":
        timeline(d,scene,amount)
    elif scene["kind"]=="ledger":
        ledger(d,scene,amount)
    elif scene["kind"]=="calc":
        calculation(d,scene,amount)
    elif scene["kind"]=="fifo":
        fifo(d,scene,amount)
    elif scene["kind"]=="terminal":
        terminal(d,scene,amount)
    elif scene["kind"]=="wave":
        waveform(d,scene,amount)
    elif scene["kind"]=="uart":
        uart_frame(d,scene,amount)
    elif scene["kind"]=="cost-lines":
        cost_lines(d,scene,amount)
    else:
        raise ValueError(scene["kind"])
    d.rectangle((0,551,1280,720),fill=HEADER)
    if poster:
        paint(d,(67,625),film["question"],32,"#f2fcf6",True,anchor="lm",width=1140)
    elif remaining:
        paint(d,(66,583),"TỰ TÍNH   ·   "+str(remaining)+" s",20,"#8de1bb",True,True)
        paint(d,(66,632),scene["prompt"],31,"#f7fbf5",True,width=1140)
    elif caption:
        face=font(29)
        lines=wrap(caption,face,1115)
        if len(lines)>2:
            face=font(25)
            lines=wrap(caption,face,1115)
        d.multiline_text((640,629),"\n".join(lines),font=face,fill="#f7fbf5",anchor="mm",align="center",spacing=6)
    else:
        paint(d,(69,630),scene["title"],25,"#c3d9d6",anchor="lm",width=1110)
    d.rectangle((0,712,round(1280*ratio),719),fill="#79d5af")
    return image


def uart_frame(d,scene,progress):
    """Plot each UART bit for one equal interval, including runs without edges."""
    fields=["Start",*[f"D{n}" for n in range(8)],"Stop"]
    data=[0,*[(scene["byte"] >> n) & 1 for n in range(8)],1]
    left,cell=168,98
    high,low=305,383
    for y,value in [(high,"1"),(low,"0")]:
        paint(d,(77,y),value,23,INK,True,True,"mm")
        d.line((99,y,1190,y),fill=RULE,width=1)
    d.line((100,high,left,high),fill=INK,width=4)
    paint(d,(127,249),"Rỗi",19,DIM,anchor="mm")
    last=1
    for i,(field,bit,step) in enumerate(zip(fields,data,scene["reveal"])):
        x=left+cell*i
        d.line((x,280,x,442),fill=RULE,width=1)
        paint(d,(x+cell/2,249),field,21,DIM,True,True,"mm")
        group=scene["reveal"]
        visible=min(1,max(0,reveal(step,progress)*group.count(step)-(i-group.index(step))))
        if visible:
            y=high if bit else low
            if bit!=last:
                d.line((x,high,x,low),fill=INK,width=4)
            d.line((x,y,x+cell*visible,y),fill=INK,width=4)
            if visible>=.5:
                cx=x+cell/2
                d.ellipse((cx-5,y-5,cx+5,y+5),fill="#13765d")
                paint(d,(cx,422),str(bit),26,INK,True,True,"mm")
        last=bit
    d.line((left+10*cell,280,left+10*cell,442),fill=RULE,width=1)
    paint(d,(78,500),"Thời gian tăng từ trái sang phải. Mỗi cột rộng đúng một chu kỳ bit.",22,DIM,width=1110)
