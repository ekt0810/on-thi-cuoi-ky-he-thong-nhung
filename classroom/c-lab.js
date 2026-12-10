"use strict";

(() => {
  const bytes = value => Uint8Array.from(atob(value), ch => ch.charCodeAt(0));
  let modulePromise;

  function sourceListing() {
    const panel = document.createElement("details");
    const heading = document.createElement("summary");
    heading.textContent = "Xem hàm C dùng cho cả ba bản biên dịch";
    const code = document.createElement("pre");
    code.textContent = window.FAN_LAB.source;
    panel.append(heading, code);
    return panel;
  }

  function download(name, label) {
    const link = document.createElement("a");
    link.className = "ref";
    if (name === "fan.c") {
      link.href = "data:text/plain;charset=utf-8," + encodeURIComponent(window.FAN_LAB.source);
    } else {
      const key = name === "fan-arm.o" ? "arm" : "x64";
      link.href = "data:application/octet-stream;base64," + window.FAN_LAB.objects[key];
    }
    link.download = name;
    link.textContent = label;
    return link;
  }

  function table(headings, rows) {
    const element = document.createElement("table");
    const head = element.createTHead().insertRow();
    for (const label of headings) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = label;
      head.append(th);
    }
    const body = element.createTBody();
    for (const row of rows) {
      const tr = body.insertRow();
      for (const value of row) tr.insertCell().textContent = value;
    }
    return element;
  }

  function showELF(root) {
    root.innerHTML = '<h3>Đọc hai tệp đối tượng thật</h3><p>Cùng một hàm C được biên dịch cho hai kiến trúc. Chọn một tệp để đọc số bit và mã máy ngay trong tiêu đề ELF.</p><div class="clab-choices"></div><div class="clab-output" aria-live="polite"></div>';
    const results = root.querySelector(".clab-output");
    const choices = root.querySelector(".clab-choices");
    for (const key of ["x64","arm"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "small-button";
      button.textContent = "fan-" + key + ".o";
      button.onclick = () => {
        for (const item of choices.children) item.setAttribute("aria-pressed",String(item === button));
        const data = bytes(window.FAN_LAB.objects[key]);
        const header = new DataView(data.buffer);
        const little = data[5] === 1;
        const machine = header.getUint16(18,little);
        const type = header.getUint16(16,little);
        const signature = Array.from(data.slice(0,4),x => x.toString(16).padStart(2,"0").toUpperCase()).join(" ");
        results.replaceChildren(table(["Trường","Giá trị đọc từ tệp"], [
          ["Dấu đầu ELF",signature], ["Lớp ELF",({1:"32 bit",2:"64 bit"})[data[4]]],
          ["e_machine",machine + " · " + ({40:"ARM",62:"x86-64"})[machine]],
          ["e_type",type + (type === 1 ? " · ET_REL (tệp đối tượng)" : "")]
        ]),download("fan-"+key+".o","Tải tệp đối tượng đang xem"));
      };
      choices.append(button);
    }
    choices.firstElementChild.click();
    root.append(sourceListing(),download("fan.c","Tải mã nguồn C"));
  }

  async function showFan(root) {
    root.innerHTML = '<h3>Chạy hàm điều khiển quạt</h3><p>Nhập nhiệt độ nguyên theo °C, ngăn bằng khoảng trắng. Hàm C chạy bản WebAssembly trên máy bạn. Quạt ban đầu tắt, bật từ 30 °C và tắt khi xuống 28 °C.</p><form><label for="samples">Các mẫu nhiệt độ</label><input id="samples" value="29 30 29 30 29 28 29 30" required maxlength="220"><button type="submit" class="small-button">Chạy dãy mẫu</button></form><div class="clab-output" aria-live="polite"></div>';
    root.append(sourceListing(),download("fan.c","Tải mã nguồn C"));
    const form = root.querySelector("form");
    const output = root.querySelector(".clab-output");
    try {
      modulePromise ??= WebAssembly.instantiate(bytes(window.FAN_LAB.module));
      const compiled = await modulePromise;
      function run() {
        const words = form.elements.samples.value.trim().split(/[\s,;]+/);
        if (words.length > 30 || !words.every(w => /^[+-]?\d+$/.test(w) && Math.abs(Number(w)) <= 10000)) {
          output.textContent = "Hãy nhập từ 1 đến 30 nhiệt độ nguyên trong khoảng −10000 đến 10000.";
          return;
        }
        let state = 0;
        let changes = 0;
        const rows = words.map((word,i) => {
          const previous = state;
          state = compiled.instance.exports.fan_step(Number(word),previous);
          if (state !== previous) changes++;
          return [i+1,word,previous ? "Bật" : "Tắt",state ? "Bật" : "Tắt"];
        });
        const status = document.createElement("strong");
        status.textContent = "Số lần đổi trạng thái: " + changes;
        output.replaceChildren(status,table(["Mẫu","°C","Trước","Sau"],rows));
      }
      form.onsubmit = event => {event.preventDefault();run();};
      run();
    } catch {
      output.textContent = "Trình duyệt này chưa chạy được WebAssembly. Bạn có thể tải hàm C ở dưới.";
    }
  }

  window.drawCLab = (root,kind) => {
    const workspace = document.createElement("section");
    workspace.className = "c-lab";
    root.replaceChildren(workspace);
    if (kind === "elf") showELF(workspace);
    else showFan(workspace);
  };
})();
