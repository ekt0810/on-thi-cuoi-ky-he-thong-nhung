"use strict";

window.installFilmLibrary = function installFilmLibrary(openLesson) {
  const dialog = document.getElementById("filmLibrary");
  const list = document.getElementById("filmList");
  const search = document.getElementById("filmSearch");
  const trigger = document.getElementById("openFilms");
  const filmLessons = window.COURSE.lessons.filter(l => window.VIDEOS[l.id]);
  const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase();
  const time = n => Math.floor(n/60) + ":" + String(Math.floor(n%60)).padStart(2,"0");
  trigger.querySelector("span").textContent=filmLessons.length+" video";
  function draw() {
    list.replaceChildren();
    const filter = normalize(search.value.trim());
    const matches = filmLessons.filter(l=> normalize(l.title+" "+window.VIDEOS[l.id].title+" "+window.COURSE.chapters[l.ch]).includes(filter));
    for (const l of matches) {
      const film = window.VIDEOS[l.id];
      const row = document.createElement("button");
      row.type="button";
      row.className="film-row";
      const img = document.createElement("img");
      img.src="media/"+film.poster;img.alt="";img.loading="lazy";
      const copy = document.createElement("span");
      const chapter = document.createElement("small");
      chapter.textContent="CHƯƠNG "+["I","II","III","IV"][l.ch]+"   ·   "+time(Math.round(film.duration));
      const title = document.createElement("strong");
      title.textContent=film.title;
      copy.append(chapter,title);
      row.append(img,copy);
      row.addEventListener("click",()=>{dialog.close();openLesson(l.id);});
      list.append(row);
    }
    if (!matches.length) list.textContent="Chưa có video khớp từ khóa.";
  }
  trigger.onclick = () => {
    document.querySelector("#stage video")?.pause();
    search.value="";draw();dialog.showModal();search.focus();
  };
  search.oninput=draw;
  document.getElementById("closeFilms").onclick=()=>dialog.close();
};

