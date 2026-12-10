"use strict";

window.drawPractice = function drawPractice(root, lesson, pdfURL) {
  const lab = window.PRACTICE[lesson.id];
  const key = "machhoc.practice.v1." + lesson.id;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch {}
  const drafts = Array.isArray(saved.drafts) ? saved.drafts : [];
  const checks = Array.isArray(saved.checks) ? saved.checks : [];
  const hints = Array.isArray(saved.hints) ? saved.hints : [];
  const feedbacks = [];
  const status = document.createElement("p");
  status.className = "status";
  status.setAttribute("aria-live", "polite");
  function within(text, expected, tolerance) {
    const value = String(text ?? "").trim().replace(",", ".");
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) && Math.abs(Number(value) - expected) <= tolerance + Number.EPSILON;
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify({drafts, checks, hints})); }
    catch { status.textContent += " Trình duyệt chặn lưu tiến độ ở lần mở sau."; }
  }
  function refresh() {
    let solved = 0;
    lab.rows.forEach((row, i) => {
      const correct = checks[i] && within(drafts[i],row[2],row[3]);
      if (correct) solved++;
      feedbacks[i].textContent = !checks[i] ? "" : correct ? "Đúng. " + row[5] : "Chưa khớp. Kiểm tra đơn vị hoặc mở gợi ý rồi thử lại.";
      feedbacks[i].className = "practice-result " + (correct ? "is-good" : "");
    });
    status.textContent = "Đã tự giải đúng " + solved + "/" + lab.rows.length + " bước.";
  }
  root.replaceChildren();
  const heading = document.createElement("h3");
  heading.textContent = lab.title;
  const prompt = document.createElement("p");
  prompt.className = "guide-text";
  prompt.textContent = lab.question;
  root.append(heading,prompt);
  lab.rows.forEach(([ask,unit,,,hint], i) => {
    const block = document.createElement("div");
    block.className = "practice-step";
    const form = document.createElement("form");
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.id = "lab-answer-" + i;
    input.inputMode = "decimal";
    input.required = true;
    input.autocomplete = "off";
    input.value = typeof drafts[i] === "string" ? drafts[i] : "";
    label.htmlFor = input.id;
    label.textContent = (i+1) + ". " + ask + " (" + unit + ")";
    const controls = document.createElement("div");
    controls.className = "review-number";
    const submit = document.createElement("button");
    submit.className = "small-button";
    submit.type = "submit";
    submit.textContent = "Chấm bước " + (i+1);
    controls.append(input,submit);
    form.append(label,controls);
    const details = document.createElement("details");
    details.open = Boolean(hints[i]);
    const summary = document.createElement("summary");
    summary.textContent = "Gợi ý bước " + (i+1);
    const hintText = document.createElement("p");
    hintText.textContent = hint;
    details.append(summary,hintText);
    details.addEventListener("toggle", () => { hints[i] = details.open; persist(); });
    const feedback = document.createElement("p");
    feedback.setAttribute("aria-live","polite");
    feedbacks.push(feedback);
    input.oninput = () => { drafts[i] = input.value; checks[i] = false; refresh(); persist(); };
    form.onsubmit = event => {
      event.preventDefault();
      drafts[i] = input.value;
      checks[i] = true;
      refresh(); persist();
    };
    block.append(form,details,feedback);
    root.append(block);
  });
  const foot = document.createElement("div");
  foot.className = "foot-actions";
  const link = document.createElement("a");
  link.className = "ref";
  link.href = pdfURL;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Đối chiếu học liệu · PDF trang " + lab.page;
  foot.append(status, link);
  root.append(foot);
  refresh();
};

