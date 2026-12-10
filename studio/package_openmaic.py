"""Bundle the Vietnamese course in OpenMAIC classroom ZIP format v1."""
import html
import json
import time
import zipfile
from urllib.parse import quote
from datetime import datetime, timezone
from pathlib import Path

root=Path(__file__).resolve().parents[1]
def read_dataset(filename, assignment):
    raw=(root/"classroom"/filename).read_text(encoding="utf8")
    return json.loads(raw.removeprefix(assignment).strip().removesuffix(";"))

course=read_dataset("course.js","window.COURSE = ")
diagnostic=read_dataset("diagnostic-data.js","window.DIAGNOSTIC = ")
practice=read_dataset("practice-data.js","window.PRACTICE = ")
videos=json.loads((root/"media/videos.js").read_text(encoding="utf8").removeprefix("window.VIDEOS = ").strip().removesuffix(";"))
lesson_count=len(course["lessons"])
quiz_count=sum(len(lesson["quiz"]) for lesson in course["lessons"])
theme={"backgroundColor":"#151c36","themeColors":["#60e5c5","#b5a4ff","#ffb983"],"fontColor":"#f8f8ff","fontName":"Arial"}
stage={"name":"Mạch Học · Hệ điều hành nhúng","description":f"Lớp ôn cuối kỳ gồm {lesson_count} bài, {quiz_count} câu luyện tập, video và {len(diagnostic)} câu đầu vào.","language":"Tiếng Việt","createdAt":int(time.time()*1000),"updatedAt":int(time.time()*1000)}
agents=[{"name":"Giảng viên","role":"teacher","persona":"Giảng bằng tiếng Việt. Dựa vào nội dung trên slide, giải thích cơ chế và đơn vị. Khi sinh viên hỏi ngoài tài liệu, nêu rõ giả thiết.","avatar":"/avatars/teacher.svg","color":"#6043cb","priority":10},{"name":"Bạn học","role":"student","persona":"Học cùng người dùng. Hỏi một câu ngắn để kiểm tra giả thiết hoặc bước tính, sau đó chờ người học thử trả lời.","avatar":"/avatars/curious.svg","color":"#32826c","priority":5}]
scenes=[]
def scene(title,content,actions=None,discussion=False):
    s={"title":title,"type":content["type"],"order":len(scenes),"content":content}
    if actions:s["actions"]=actions
    if discussion:s["multiAgent"]={"enabled":True,"agentIndices":[0,1],"directorPrompt":"Dùng tiếng Việt, chờ sinh viên trả lời rồi giải thích bằng dữ liệu trong bài."}
    scenes.append(s)
def text_element(identifier,x,y,w,h,message,size,color,bold=False):
    value=html.escape(message)
    return {"id":identifier,"type":"text","left":x,"top":y,"width":w,"height":h,"rotate":0,"defaultFontName":"Arial","defaultColor":color,"content":f'<p><span style="font-family:Arial;font-size:{size}px;color:{color};font-weight:{700 if bold else 400}">{value}</span></p>'}
def slide(identifier,elements,notes):
    return {"type":"slide","canvas":{"id":identifier,"viewportSize":1000,"viewportRatio":0.5625,"theme":theme,"background":{"type":"solid","color":theme["backgroundColor"]},"elements":elements,"script":notes}}

def code_lab(mode):
    css=(root/"classroom/review.css").read_text(encoding="utf8")
    head='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Thực hành C</title>'
    base=":root{--violet:#6043cb;--line:#dddce8}body{max-width:850px;margin:1rem auto;padding:0 16px;font:16px/1.5 system-ui;color:#1c2034}button{font:inherit;cursor:pointer;border:1px solid #ccc;border-radius:6px;padding:5px 10px;background:white}a{color:#5135af}"
    if mode=="argv":
        source=(root/"media/Args.c").read_text(encoding="utf8")
        link="data:text/plain;charset=utf-8,"+quote(source,safe="")
        document=head+"<style>"+base+css+'</style><main class="c-lab"><h2>Hàm main nhận gì?</h2><p>Trên Linux có bộ biên dịch C, tải mã nguồn rồi chạy hai lệnh dưới đây. Hãy dự đoán kết quả trước khi thực hiện.</p><pre>cc -o Args Args.c\n./Args "phong hoc" 29</pre><a download="Args.c" href="'+link+'">Tải mã nguồn Args.c</a><pre>'+html.escape(source)+'</pre></main></html>'
        return {"type":"interactive","html":document,"widgetType":"code"}
    data=(root/"classroom/fan-data.js").read_text(encoding="utf8")
    controller=(root/"classroom/c-lab.js").read_text(encoding="utf8")
    document=head+"<style>"+base+css+'</style><main id="lab"></main><script>'+data+'\n'+controller+'\nwindow.drawCLab(document.getElementById("lab"),'+json.dumps(mode)+');</script></html>'
    return {"type":"interactive","html":document,"widgetType":"code"}

code_labs={"thermostat":"fan","elf-objects":"elf","argv-lab":"argv"}
entry_questions=[]
for q in diagnostic:
    item={"id":"entry-"+q["id"],"question":q["prompt"],"analysis":q["why"],"points":1,"hasAnswer":True}
    if "choices" in q:
        item.update(type="single",options=[{"label":option,"value":chr(65+i)} for i,option in enumerate(q["choices"])],answer=[chr(65+q["answer"])])
    else:
        item.update(type="short_answer",answer=[str(q["answer"])],commentPrompt=f'Chấp nhận giá trị {q["answer"]}, có thể kèm đơn vị {q["unit"]}.')
    entry_questions.append(item)
scene("Kiểm tra đầu vào",{"type":"quiz","questions":entry_questions})
for l in course["lessons"]:
    if l["id"] in videos:
        token="video-"+l["id"]
        video={"id":token+"-element","type":"video","left":0,"top":0,"width":1000,"height":562.5,"rotate":0,"src":token,"mediaRef":token,"poster":token+"-poster","autoplay":False,"ext":"mp4"}
        scene("Video · "+videos[l["id"]]["title"],slide(token+"-slide",[video],l["goal"]),[{"id":token+"-play","type":"play_video","elementId":video["id"]}])
    for idx,(head,body,formula) in enumerate(l["steps"],1):
        sid=f'{l["id"]}-{idx}'
        tag=f'CHƯƠNG {["I","II","III","IV"][l["ch"]]}  /  {l["title"]}'
        pages="–".join(map(str,l["pages"]))
        source=f'{course["sources"][l["source"]]} · PDF {pages}'
        elements=[text_element(sid+"-tag",45,35,910,45,tag,18,"#60e5c5",True),
                  text_element(sid+"-head",45,100,910,90,head,36,"#ffffff",True),
                  text_element(sid+"-body",45,204,900,165,body,24,"#e6e8f7"),
                  text_element(sid+"-formula",45,380,910,100,formula,22,"#b5a4ff",True),
                  text_element(sid+"-ref",45,510,910,44,source,13,"#adb9d1")]
        actions=[{"id":sid+"-speech","type":"speech","text":body}]
        if idx==len(l["steps"]):
            actions.append({"id":sid+"-discussion","type":"discussion","topic":l["goal"],"prompt":"Gợi ý từng bước để người học tự trả lời câu hỏi của bài.","agentIndex":1})
        scene(l["title"]+" · "+head,slide(sid,elements,body),actions,idx==len(l["steps"]))
    questions=[]
    for idx,(question,opts,correct,why) in enumerate(l["quiz"],1):
        questions.append({"id":f'{l["id"]}-q{idx}',"type":"single","question":question,"options":[{"label":opt,"value":chr(65+i)} for i,opt in enumerate(opts)],"answer":[chr(65+correct)],"analysis":why,"hasAnswer":True,"points":1})
    scene("Luyện tập · "+l["title"],{"type":"quiz","questions":questions})
    if l["id"] in code_labs:
        scene("Thực hành C · "+l["title"],code_lab(code_labs[l["id"]]))
    if l["id"] in practice:
        lab=practice[l["id"]]
        steps=[]
        for i,(ask,unit,correct,tolerance,hint,why) in enumerate(lab["rows"],1):
            steps.append({"id":f'{l["id"]}-step{i}',"type":"short_answer",
                          "question":f'{lab["question"]}\n\n{i}. {ask} ({unit})',
                          "answer":[str(correct)],"analysis":why,"points":1,"hasAnswer":True,
                          "commentPrompt":f"Đáp số {correct} {unit}. Sai số cho phép {tolerance}. Chấp nhận dấu phẩy thập phân. {hint}"})
        scene("Tự giải · "+lab["title"],{"type":"quiz","questions":steps})
media={}
assets={}
for lid,film in videos.items():
    token="video-"+lid
    for ext,field,kind,mime,ref in [(".mp4","file","generated","video/mp4",token),(".poster.jpg","poster","image","image/jpeg",token+"-poster")]:
        asset=root/"media"/film[field]
        path="media/"+token+ext
        assets[path]=asset
        media[path]={"type":kind,"sourceRef":ref,"mimeType":mime,"size":asset.stat().st_size}
manifest={"formatVersion":1,"exportedAt":datetime.now(timezone.utc).isoformat(),"appVersion":"1.5.0","stage":stage,"agents":agents,"scenes":scenes,"mediaIndex":media}
outfile=root/"he-dieu-hanh-nhung.maic.zip"
temporary=outfile.with_suffix(".zip.part")
with zipfile.ZipFile(temporary,"w") as z:
    z.writestr("manifest.json",json.dumps(manifest,ensure_ascii=False),compress_type=zipfile.ZIP_DEFLATED)
    for path,asset in assets.items(): z.write(asset,path)
with zipfile.ZipFile(temporary) as z:
    assert z.testzip() is None
    meta=json.loads(z.read("manifest.json"))
    for path,h in meta["mediaIndex"].items():assert len(z.read(path))==h["size"]
    assert len(meta["scenes"])==1+len(videos)+len(practice)+len(code_labs)+sum(len(l["steps"])+1 for l in course["lessons"])
    assert sum(len(s["content"].get("questions",[])) for s in meta["scenes"])==quiz_count+len(diagnostic)+sum(len(lab["rows"]) for lab in practice.values())
temporary.replace(outfile)
print(f"{len(scenes)} scenes, {len(videos)} films, {len(agents)} agents, {outfile.stat().st_size} bytes")

