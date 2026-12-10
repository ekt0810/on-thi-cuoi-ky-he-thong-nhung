"use strict";

window.installDiagnostic = function installDiagnostic(openLesson) {
  const questions = window.DIAGNOSTIC;
  const course = window.COURSE;
  const lessons = new Map(course.lessons.map(lesson => [lesson.id, lesson]));
  const storeKey = "machhoc.diagnostic.v1";
  const dialog = document.getElementById("diagnostic");
  const content = document.getElementById("diagnosticBody");
  const trigger = document.getElementById("startDiagnostic");
  let answers = {};
  let position = 0;
  let persistent = true;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function button(text, className, handler) {
    const node = el("button", text, className);
    node.type = "button";
    node.addEventListener("click", handler);
    return node;
  }
  function valid(question, value) {
    if (value === null) return true;
    if (!Number.isFinite(value)) return false;
    return !question.choices || (Number.isInteger(value) && value >= 0 && value < question.choices.length);
  }
  function restore() {
    try {
      const raw = JSON.parse(localStorage.getItem(storeKey) || "{}") || {};
      const cleaned = {};
      for (const q of questions) {
        if (Object.hasOwn(raw.answers || {}, q.id) && valid(q, raw.answers[q.id])) cleaned[q.id] = raw.answers[q.id];
      }
      answers = cleaned;
      const firstUnanswered = questions.findIndex(q => !Object.hasOwn(answers, q.id));
      position = firstUnanswered < 0 ? questions.length : firstUnanswered;
      if (Number.isInteger(raw.position) && raw.position >= 0 && raw.position < position) position = raw.position;
    } catch { persistent = false; }
  }
  function save() {
    try { localStorage.setItem(storeKey, JSON.stringify({answers, position})); }
    catch { persistent = false; }
  }
  function source(q) {
    const l = lessons.get(q.lesson);
    const link = el("a", "Đối chiếu PDF · trang " + q.page, "ref");
    link.href = "sources/" + encodeURIComponent(course.sources[l.source]) + "#page=" + q.page;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  }
  function move(next) {
    position = next;
    save();
    render();
    content.querySelector("h3")?.focus();
  }
  function summary() {
    const correct = questions.filter(q => answers[q.id] === q.answer).length;
    const heading = el("h3", "Bạn đã trả lời đúng " + correct + "/" + questions.length + " câu");
    heading.tabIndex = -1;
    content.append(heading);
    const weak = questions.filter(q => answers[q.id] !== q.answer);
    content.append(el("p", weak.length ? "Mở bài tương ứng với câu còn lúng túng, rồi làm phần Luyện tập để thử lại." : "Bạn đã làm đúng cả bốn nhóm kiến thức trong bài kiểm tra đầu vào. Bước tiếp theo là tự dựng lịch RM và EDF trong bài nâng cao.", "guide-text"));
    const plan = el("div", undefined, "review-plan");
    for (const q of weak) {
      const l = lessons.get(q.lesson);
      const item = el("div", undefined, "review-item");
      item.append(el("strong", l.title), el("p", q.why), source(q));
      item.append(button("Học phần này", "small-button", () => { dialog.close(); openLesson(l.id); }));
      plan.append(item);
    }
    if (!weak.length) plan.append(button("Mở bài RM và EDF", "primary", () => { dialog.close(); openLesson("rm-edf"); }));
    content.append(plan, button("Làm lại bài đầu vào", "small-button", () => { answers = {}; move(0); }));
  }
  function record(q, value) {
    if (Object.hasOwn(answers, q.id)) return;
    answers[q.id] = value;
    save();
    render();
    content.querySelector(".review-feedback")?.focus();
  }
  function response(q, answered) {
    if (q.choices) {
      const group = el("div", undefined, "review-options");
      q.choices.forEach((s, index) => {
        const option = button(s, "choice", () => record(q, index));
        if (answered) {
          option.disabled = true;
          if (index === q.answer) option.classList.add("correct");
          else if (index === answers[q.id]) option.classList.add("incorrect");
        }
        group.append(option);
      });
      return group;
    }
    const form = el("form", undefined, "review-number");
    const label = el("label", "Kết quả (" + q.unit + ")");
    const input = el("input");
    input.id = "diagnostic-number";
    input.name = "result";
    input.inputMode = "decimal";
    input.autocomplete = "off";
    input.required = true;
    label.htmlFor = input.id;
    input.disabled = answered;
    if (answered && answers[q.id] !== null) input.value = String(answers[q.id]);
    const submit = el("button", "Kiểm tra", "primary");
    submit.type = "submit";
    submit.hidden = answered;
    input.addEventListener("input", () => input.setCustomValidity(""));
    form.append(label,input,submit);
    form.addEventListener("submit", e => {
      e.preventDefault();
      const raw = input.value.trim().replace(",", ".");
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw))) {
        input.setCustomValidity("Nhập một giá trị số. Đơn vị đã ghi bên cạnh ô.");
        input.reportValidity();return;
      }
      record(q, Number(raw));
    });
    return form;
  }
  function render() {
    content.replaceChildren();
    if (position >= questions.length) { summary(); return; }
    const q = questions[position];
    const lesson = lessons.get(q.lesson);
    const count = Object.keys(answers).length;
    content.append(el("p","Câu " + (position+1) + "/" + questions.length + " · " + course.chapters[lesson.ch], "review-meta"));
    const meter = el("progress");
    meter.max = questions.length;
    meter.value = count;
    meter.setAttribute("aria-label","Số câu đã trả lời");
    content.append(meter);
    if (position === 0 && count === 0) content.append(el("p","Làm thử 8 câu qua bốn chương. Chọn “Chưa biết” nếu cần học lại. Cuối bài bạn sẽ có danh sách phần cần ôn.", "guide-text"));
    const heading = el("h3",q.prompt);
    heading.tabIndex = -1;
    content.append(heading);
    const answered = Object.hasOwn(answers, q.id);
    content.append(response(q, answered));
    if (answered) {
      const feedback = el("div", undefined, "review-feedback");
      feedback.tabIndex = -1;
      const correct = answers[q.id] === q.answer;
      const target = q.choices ? q.choices[q.answer] : q.answer + " " + q.unit;
      feedback.append(el("strong",correct ? "Chính xác." : "Đáp án đúng · " + target), el("p",q.why), source(q));
      content.append(feedback,button(position+1===questions.length?"Xem kết quả":"Câu tiếp theo", "primary", () => move(position+1)));
    } else content.append(button("Chưa biết", "small-button", () => record(q,null)));
    if (!persistent) content.append(el("p","Trình duyệt đang chặn lưu trữ. Lượt làm bài này được giữ trong trang đang mở.", "status"));
  }
  trigger.onclick = () => {
    if (persistent) restore();
    const video = document.querySelector("#stage video");
    if (video) video.pause();
    render();
    dialog.showModal();
  };
  document.getElementById("exitDiagnostic").onclick = () => dialog.close();
};
