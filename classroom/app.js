(function(){

"use strict";
const {lessons,chapters,sources}=window.COURSE;
const $=id=>document.getElementById(id);
const roman=["I","II","III","IV"];
const clean=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase();
const key="machhoc.course.v1";
let state={};
try{state=JSON.parse(localStorage.getItem(key)||"{}")||{};}catch{}
state.done=Array.isArray(state.done)?state.done.filter(id=>lessons.some(l=>l.id===id)):[];
for(const field of ["notes","answers","slides"]){if(!state[field]||typeof state[field]!=="object")state[field]={};}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{return false;}};
const find=id=>lessons.find(l=>l.id===id);
const ref=(l,p=l.pages[0])=>`sources/${encodeURIComponent(sources[l.source])}#page=${p}`;
const sourceLink=l=>`<a class="ref" href="${ref(l)}" target="_blank" rel="noopener">${icon("link")} PDF · trang ${l.pages.join("–")}</a>`;
const fmt=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;
const videos=window.VIDEOS;
let cur,tab="summary",slide=0,showSlides=false;
const chapterIcons=["chip","layers","terminal","pulse"];
function navigate(id,scroll=true){
 const found=find(id);if(!found)return;
 if(location.hash!=="#"+id)history.pushState(null,"","#"+id);
 cur=found;showSlides=false;state.current=id;save();tab="summary";slide=Math.min(2,Math.max(0,Number(state.slides[id])||0));
 render();if(scroll)$("lesson").scrollIntoView({block:"start"});
}
function render(){
 $("chapter-label").textContent="CHƯƠNG "+roman[cur.ch];
 $("format-label").textContent=videos[cur.id]?"Video bài giảng · "+fmt(Math.round(videos[cur.id].duration)):"Bài giảng · "+cur.steps.length+" trang";
 $("lesson-title").textContent=cur.title;$("lesson-goal").textContent=cur.goal;
 drawStage();drawRoute();drawTabs();drawPanel();updateProgress();
}
function updateProgress(){
 const done=state.done.includes(cur.id);$("mark").setAttribute("aria-pressed",String(done));$("mark").setAttribute("aria-label",done?"Bỏ đánh dấu hoàn thành":"Đánh dấu hoàn thành");
 $("mark").innerHTML=icon(done?"check":"circle")+`<span>${done?"Đã học":"Đánh dấu đã học"}</span>`;
 $("progress").value=state.done.length;$("progress-count").textContent=`${state.done.length} / ${lessons.length} bài`;
}
function drawRoute(){
 $("chapters").innerHTML=chapters.map((name,i)=>`<details ${i===cur.ch?"open":""}><summary><span class="chapter-icon c${i+1}">${icon(chapterIcons[i])}</span><span class="chapter-text"><small>CHƯƠNG ${roman[i]}</small><b>${name}</b></span><span class="chev">${icon("down")}</span></summary><div class="lesson-list">${lessons.filter(l=>l.ch===i).map(l=>`<button class="lesson-btn ${l===cur?"active":""}" data-id="${l.id}" ${l===cur?'aria-current="step"':""}>${icon(state.done.includes(l.id)?"check":videos[l.id]?"play":"lesson")}<span>${l.title}</span><span class="mini">${videos[l.id]?fmt(Math.round(videos[l.id].duration)):""}</span></button>`).join("")}</div></details>`).join("");
}
function drawStage(){
 const film=videos[cur.id];
 if(film&&!showSlides){
  $("stage").innerHTML='<div class="player"><video playsinline preload="metadata"></video><button class="cover-button" id="playVideo" aria-label="Phát bài giảng"><span class="play-label">'+icon("play")+' Phát bài giảng</span><span class="cover-duration"></span></button></div>';
  const video=$("stage").querySelector("video");
  video.src="media/"+film.file;video.poster="media/"+film.poster;
  video.setAttribute("aria-label",film.title);
  $("stage").querySelector(".cover-duration").textContent=fmt(Math.round(film.duration));
  $("playVideo").onclick=()=>playVideo();
  formatSwitch(film);return;
 }
 const [head,body,formula]=cur.steps[slide];
 $("stage").innerHTML=`<div class="deck"><div class="deck-top"><span>MẠCH HỌC / BÀI GIẢNG</span><span>${slide+1} / 3</span></div><div class="deck-main"><h3>${head}</h3><p>${body}</p><div class="formula">${formula}</div></div><div class="deck-foot"><div class="ticks">${cur.steps.map((_,i)=>`<i class="${i===slide?"on":""}"></i>`).join("")}</div><div class="actions"><button class="small-button" id="prevSlide" aria-label="Trang trước" ${slide===0?"disabled":""}>${icon("back")}</button><button class="small-button" id="nextSlide">${slide===2?"Làm bài tập":"Trang sau"} ${icon("next")}</button></div></div></div>`;
 $("prevSlide").onclick=()=>turnSlide(slide-1);
 $("nextSlide").onclick=()=>{if(slide===2){selectTab("quiz");$("detail").scrollIntoView();}else turnSlide(slide+1);};
 if(film)formatSwitch(film);
}
function formatSwitch(film){
 const bar=document.createElement("div");bar.className="film-actions";
 const switcher=document.createElement("button");switcher.type="button";switcher.className="small-button";
 switcher.textContent=showSlides?"Xem video":"Xem trang bài học";
 switcher.onclick=()=>{showSlides=!showSlides;drawStage();};
 const download=document.createElement("a");download.className="ref";download.download=film.file;
 download.href="media/"+film.file;download.textContent="Tải MP4";
 bar.append(switcher,download);$("stage").append(bar);
}
function turnSlide(n){slide=n;state.slides[cur.id]=n;save();drawStage();}
async function playVideo(time){
 if(showSlides && videos[cur.id]){showSlides=false;drawStage();}
 const video=document.querySelector("#stage video");if(!video)return;
 if(time!==undefined)video.currentTime=time;
 video.controls=true;$("playVideo").hidden=true;
 try{await video.play();}catch{video.controls=true;$("playVideo").hidden=false;}
}


const tabNames={summary:["Nội dung","lesson"],lab:["Thực hành C","terminal"],practice:["Tự giải","terminal"],quiz:["Luyện tập","quiz"],ask:["Hỏi đáp","chat"],notes:["Ghi chú","notes"],transcript:["Lời giảng","text"]};
const cLabs={thermostat:"fan",arm:"elf","elf-objects":"elf"};
function drawTabs(){
 const names=Object.keys(tabNames).filter(k=>(k!=="transcript"||videos[cur.id])&&(k!=="practice"||window.PRACTICE[cur.id])&&(k!=="lab"||cLabs[cur.id]));
 $("tabs").innerHTML=names.map(k=>`<button role="tab" id="tab-${k}" aria-controls="panel" aria-selected="${k===tab}" data-tab="${k}">${icon(tabNames[k][1])}${tabNames[k][0]}</button>`).join("");
 $("panel").setAttribute("aria-labelledby","tab-"+tab);
}
function selectTab(id){tab=id;drawTabs();drawPanel();}
function drawPanel(){
 const root=$("panel");const after=lessons[lessons.indexOf(cur)+1];
 const foot=`<div class="foot-actions">${sourceLink(cur)}${after?`<button class="small-button" id="nextLesson">Bài tiếp theo ${icon("next")}</button>`:""}</div>`;
 switch(tab){
 case "lab":window.drawCLab(root,cLabs[cur.id]);break;
 case "practice":window.drawPractice(root,cur,ref(cur,window.PRACTICE[cur.id].page));break;
 case "summary":
  root.innerHTML=`<div class="steps">${cur.steps.map((s,i)=>`<div class="step"><span class="step-num">${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join("")}</div>${foot}`;
  if(videos[cur.id]?.sourceFile){
   const attachment=videos[cur.id].sourceFile;
   const code=document.createElement("a");code.className="ref";code.href="data:text/plain;charset=utf-8,"+encodeURIComponent(attachment.text);code.download=attachment.name;code.textContent="Tải mã nguồn "+attachment.name;
   root.querySelector(".foot-actions").prepend(code);
  }
  if(cur.reading){
   const reading=document.createElement("a");reading.className="ref";reading.href=cur.reading.url;reading.target="_blank";reading.rel="noopener";reading.textContent=cur.reading.label;
   root.querySelector(".foot-actions .ref").after(reading);
  }
  if(after)$("nextLesson").onclick=()=>navigate(after.id);break;
 case "quiz":drawQuiz();break;
 case "notes":
  root.innerHTML='<div class="notes"><label class="qhead" for="myNote">Ghi chú của bài này</label><textarea id="myNote" placeholder="Ghi lại công thức hoặc điều bạn muốn ôn lại…"></textarea><small class="status" id="noteStatus" role="status"></small></div>';
  $("myNote").value=state.notes[cur.id]||"";$("noteStatus").textContent="Lưu trong trình duyệt trên máy này.";
  $("myNote").oninput=e=>{state.notes[cur.id]=e.target.value;$("noteStatus").textContent=save()?"Đã lưu ghi chú.":"Trình duyệt đang chặn lưu ghi chú.";};break;
 case "transcript":
  root.innerHTML=`<div class="transcript">${videos[cur.id].cues.map(c=>`<button class="cue" data-time="${c.start}"><time>${fmt(c.start)}</time><span>${clean(c.text)}</span></button>`).join("")}</div>`;
  root.querySelectorAll(".cue").forEach(b=>b.onclick=()=>{playVideo(Number(b.dataset.time));$("stage").scrollIntoView({block:"center"});});break;
 case "ask":drawAsk();break;
 }
}
function drawQuiz(){
 const ans=state.answers[cur.id]||{};
 const answered=Object.keys(ans).length;
 const score=cur.quiz.filter((q,i)=>ans[i]===q[2]).length;
 $("panel").innerHTML=`<div class="quiz">${cur.quiz.map(([text,opts,correct,explain],i)=>`<fieldset class="quiz-block"><legend>Câu ${i+1} · ${text}</legend>${opts.map((o,k)=>`<button class="choice ${ans[i]===undefined?"":k===correct?"correct":k===ans[i]?"incorrect":""}" data-q="${i}" data-a="${k}" ${ans[i]===undefined?"":"disabled"}><b>${String.fromCharCode(65+k)}</b> ${clean(o)}</button>`).join("")}${ans[i]!==undefined?`<p class="feedback"><b>${ans[i]===correct?"Chính xác.":"Đáp án "+String.fromCharCode(65+correct)+"."}</b> ${explain}</p>`:""}</fieldset>`).join("")}</div><div class="foot-actions"><span class="status">${answered===cur.quiz.length?`Kết quả: ${score}/${cur.quiz.length} câu đúng`:`Đã trả lời ${answered}/${cur.quiz.length} câu`}</span>${answered?'<button id="retry" class="small-button">Làm lại</button>':""}</div>`;
 $("panel").querySelectorAll(".choice").forEach(b=>b.onclick=()=>{state.answers[cur.id]={...ans,[b.dataset.q]:Number(b.dataset.a)};save();drawQuiz();});
 if($("retry"))$("retry").onclick=()=>{delete state.answers[cur.id];save();drawQuiz();};
}
const stop=new Set("ai la cua va sao nhu the nao gi khi thi se trong duoc toi cho vi de nay co cac mot nhung dang nhieu muc hay giai thich ve khong he thong bai tac vu".split(" "));
function tokens(s){return new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w&&!stop.has(w)));}
const passages=lessons.flatMap(l=>[...l.steps.map(([title,body,form])=>({l,title,body,text:title+" "+body+" "+form})),...l.quiz.map(([title,opts,k,why])=>({l,title,body:opts[k]+". "+why,text:title+" "+opts[k]+" "+why}))]).map(p=>({...p,words:tokens(p.text+" "+p.l.title),head:tokens(p.title)}));
function drawAsk(){
 const hints=cur.id==="priority"?["Tại mốc 4 ms, tác vụ nào được cấp CPU?","Vì sao thời gian đáp ứng là 6 ms?"]:[cur.steps[0][0],cur.quiz[0][0]];
 $("panel").innerHTML=`<label class="qhead" for="askInput">Tra câu hỏi trong học liệu</label><p class="guide-text">Tìm lời giải đã biên soạn và trang PDF để đối chiếu.</p><form class="ask"><input id="askInput" required placeholder="Ví dụ: TBR là gì?" maxlength="350"><button class="primary">Tra cứu</button></form><div class="suggest">${hints.map(h=>`<button>${clean(h)}</button>`).join("")}</div><div id="reply" aria-live="polite"></div>`;
 $("panel").querySelector("form").onsubmit=e=>{e.preventDefault();answer($("askInput").value);};
 $("panel").querySelectorAll(".suggest button").forEach(b=>b.onclick=()=>{$("askInput").value=b.textContent;answer(b.textContent);});
}
function answer(q){
 const words=tokens(q);const ranked=passages.map(p=>{
  let score=0,matches=0;
  for(const w of words)if(p.words.has(w)){
   const count=passages.reduce((a,d)=>a+Number(d.words.has(w)),0);
   score+=(1+Math.log(passages.length/(1+count)))*(p.head.has(w)?2.5:1);matches++;
  }
  if(norm(p.title)===norm(q.trim()))score+=60;
  return {p,score:matches?score+(p.l===cur?1.5:0):0,matches};
 }).filter(x=>x.score>0&&(words.size<4||x.matches>=2)).sort((a,b)=>b.score-a.score);
 const reply=$("reply");
 if(!ranked.length){reply.innerHTML='<p class="empty">Chưa tìm được lời giải phù hợp. Hãy thử tên khái niệm như “system tick”, “biên dịch chéo” hoặc “deadline”.</p>';return;}
 reply.innerHTML=ranked.slice(0,2).map(({p})=>`<article class="answer"><h3>${clean(p.title)}</h3><p>${clean(p.body)}</p>${sourceLink(p.l)}</article>`).join("");
}


const pg=[55,38,67,56,46,28,47,64,7,284];
const titles=["Tổng quan hệ điều hành nhúng · Bản mở rộng","Tổng quan hệ điều hành nhúng","Dịch vụ và chế độ hoạt động của HĐH","Linux nhúng · Thiết kế và năng lượng","Linux nhúng · Ubuntu và khởi động","Linux nhúng · Toolchain, kernel và rootfs","Hệ điều hành nhúng thời gian thực","RTOS · Lập lịch và bài tập thực hành","Lab Mini2440 · Biên dịch chéo cho ARM","Scheduling in Real-Time Systems"];
function listSources(q=""){
 const rows=sources.map((f,i)=>({f,i})).filter(({f,i})=>norm(f+" "+titles[i]).includes(norm(q.trim())));
 $("sources").innerHTML=rows.length?rows.map(({f,i})=>`<a class="source-row" href="sources/${encodeURIComponent(f)}" target="_blank" rel="noopener"><span class="filemark">PDF</span><span>${titles[i]}<small>${pg[i]} trang</small></span>${icon("link")}</a>`).join(""):'<p class="empty">Không tìm thấy tài liệu phù hợp.</p>';
}
const openLibrary=()=>{listSources();$("searchSources").value="";$("libraryDialog").showModal();$("searchSources").focus();};
$("library").onclick=openLibrary;$("railLibrary").onclick=openLibrary;$("closeLibrary").onclick=()=>$("libraryDialog").close();
$("libraryDialog").onclick=e=>{if(e.target===e.currentTarget){const b=e.currentTarget.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.currentTarget.close();}};
$("searchSources").oninput=e=>listSources(e.target.value);
$("routeButton").onclick=()=>$("route").scrollIntoView();
$("mark").onclick=()=>{state.done=state.done.includes(cur.id)?state.done.filter(x=>x!==cur.id):[...state.done,cur.id];save();updateProgress();drawRoute();};
$("chapters").onclick=e=>{const b=e.target.closest("[data-id]");if(b)navigate(b.dataset.id);};
$("tabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(b)selectTab(b.dataset.tab);};
$("tabs").onkeydown=e=>{if(!["ArrowRight","ArrowLeft"].includes(e.key))return;const all=[...$("tabs").querySelectorAll("button")];const at=all.indexOf(document.activeElement);if(at<0)return;e.preventDefault();const next=all[(at+(e.key==="ArrowRight"?1:-1)+all.length)%all.length].dataset.tab;selectTab(next);$("tab-"+next).focus();};
window.addEventListener("popstate",()=>{const item=find(location.hash.slice(1));if(item)navigate(item.id,false);});
window.installDiagnostic(navigate);
window.installFilmLibrary(navigate);
document.querySelector('.meta [data-ico="lesson"]').lastChild.textContent=lessons.length+" bài học";
document.querySelector('.meta [data-ico="quiz"]').lastChild.textContent=lessons.reduce((n,l)=>n+l.quiz.length,0)+" câu luyện tập";
$("progress").max=lessons.length;
const initial=find(location.hash.slice(1))||find(state.current)||find("mach");
history.replaceState(null,"","#"+initial.id);
navigate(initial.id,false);

})();

