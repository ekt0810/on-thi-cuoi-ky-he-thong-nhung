"""Exercise the real classroom with disposable Chromium profiles, including file://."""
from pathlib import Path
import argparse
import json
import os
import shutil
import socket
import subprocess
import time
from urllib.parse import quote
from urllib.request import Request, urlopen
import zipfile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CHROME = Path(os.environ.get("PROGRAMFILES", "C:/Program Files")) / "Google/Chrome/Application/chrome.exe"
PRIOR_PROGRESS = {"current":"priority", "done":["mach"], "answers":{"mach":{"0":1}},
                  "notes":{"mach":"Ghi chú từ phiên bản trước."}, "slides":{"boot":1}}


def dataset(filename, name):
    raw = (ROOT / "classroom" / filename).read_text(encoding="utf8")
    return json.loads(raw.removeprefix("window."+name+" = ").strip().removesuffix(";"))


def component_urls(base, course):
    for fname in course["sources"]:
        request = Request(base+"sources/"+quote(fname),headers={"Range":"bytes=0-4"})
        with urlopen(request) as response:
            assert response.status==206 and response.read()==b"%PDF-"
    with zipfile.ZipFile(ROOT/"he-dieu-hanh-nhung.maic.zip") as archive:
        assert archive.testzip() is None
        manifest=json.loads(archive.read("manifest.json"))
        assert len(manifest["scenes"])>=len(course["lessons"])*4
        assert all(archive.getinfo(p).file_size==m["size"] for p,m in manifest["mediaIndex"].items())


def open_lesson(page, lesson_id):
    btn=page.locator(f'.lesson-btn[data-id="{lesson_id}"]')
    chapter=btn.locator("xpath=ancestor::details")
    if chapter.get_attribute("open") is None: chapter.locator("summary").click()
    btn.click()


def diagnostic(page):
    page.locator("#startDiagnostic").click()
    body=page.locator("#diagnosticBody")
    answers=[1,0,2,0,6,1,200,6]
    for i,correct in enumerate(answers):
        if i==0:
            body.get_by_role("button",name="Chưa biết",exact=True).click()
        elif body.locator("#diagnostic-number").count():
            box=body.locator("#diagnostic-number")
            if i==1:
                box.fill("abc")
                body.get_by_role("button",name="Kiểm tra",exact=True).click()
                assert not box.evaluate("e=>e.validity.valid")
            box.fill(str(correct)+(",0" if i==4 else ""))
            body.get_by_role("button",name="Kiểm tra",exact=True).click()
        else: body.locator(".review-options button").nth(correct).click()
        assert body.locator(".review-feedback").count()==1
        if i==3:
            page.locator("#exitDiagnostic").click()
            page.reload()
            page.locator("#startDiagnostic").click()
            assert body.locator(".review-feedback").count()==1
        body.get_by_role("button",name="Xem kết quả" if i==7 else "Câu tiếp theo").click()
    assert "7/8" in body.locator("h3").inner_text()
    assert body.locator(".review-item").count()==1
    body.get_by_role("button",name="Học phần này").click()
    assert page.url.endswith("#mach")


def workbook(page):
    values = {
      "energy":[(10+6)/2, (8+4)/2, round(1000/6,1)],
      "tick":[1000/250,250,3*250],
      "priority":[(2-0)+(6-4),6-0,5+2],
      "rm-edf":[24,6*1+4*2+3*2,round((1/4+2/6+2/8)*100,1)],
      "mach":[(1200+1500+1800)/3,0,1],
      "modes":[(3+4+11)/3,1,11-8],
      "deadline-3":[12,2-1,7+2],
      "power-sleep":[1000*9/(90-30),90*.2-(9+30*.2),7+5-9],
      "thermostat":[1,5,2],
      "virtual-machines":[20-9-5-2,(9+5+2)/20*100,768-96-2*256],
      "round-robin":[3,7,8-3],
      "cache-time":[3+60,(90*3+10*63)/100,63-12],
      "uart-8n1":[1+4+8+32,19200/10,96*11/19200*1000],
      "dma-transfer":[6+2,6+40*.3+2,8/(.8-.3)],
      "sensor-deadline":[5+24*10/12000*1000,42+10-(28-25),49-48],
      "admission-edf":[10-6,(10-6)+(18-12),9+3-10],
      "chip-volume":[(34000-4000)/(12-6),5000+1,(4000+12*6000)-(34000+6*6000)],
    }
    for lesson,correct in values.items():
        open_lesson(page,lesson)
        page.locator("#tab-practice").click()
        steps=page.locator(".practice-step")
        for i,value in enumerate(correct):
            step=steps.nth(i)
            if i==0:
                step.locator("input").fill("-99")
                step.locator("button").click()
                assert "Chưa khớp" in step.inner_text()
                step.locator("summary").click()
            step.locator("input").fill(format(value,"g").replace(".",","))
            step.locator("button").click()
            assert step.locator(".is-good").count()==1
        assert "3/3" in page.locator("#panel .status").inner_text()
        page.locator("#tab-summary").click();page.locator("#tab-practice").click()
        assert page.locator(".is-good").count()==3


def trial(browser,url,width,course,old=False):
    ctx=browser.new_context(viewport={"width":width,"height":850},accept_downloads=True)
    page=ctx.new_page()
    errors=[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    page.set_default_timeout(8000)
    page.goto(url)
    if old:
        page.evaluate("(s)=>localStorage.setItem('machhoc.course.v1', JSON.stringify(s))",PRIOR_PROGRESS)
        page.goto(url.split("#")[0]);page.reload()
        assert page.url.endswith("#priority")
    else: assert page.url.endswith("#mach")
    diagnostic(page)
    if old:
        page.locator("#tab-notes").click()
        assert page.locator("#myNote").input_value()==PRIOR_PROGRESS["notes"]["mach"]
        page.locator("#tab-quiz").click()
        assert page.locator("[data-q='0'].correct").count()==1
        assert page.locator("#progress-count").inner_text().startswith("1 / ")
    workbook(page)
    page.locator("#openFilms").click()
    assert page.locator(".film-row").count()==len(course["lessons"])
    page.locator("#filmSearch").fill("moc 3")
    assert page.locator(".film-row").count()==1
    page.locator(".film-row").click()
    assert page.url.endswith("#deadline-3")
    for lesson in course["lessons"]:
        open_lesson(page,lesson["id"])
        assert page.locator("#lesson-title").inner_text()==lesson["title"]
        if lesson["id"] in ("thermostat","elf-objects"):
            page.locator("#tab-lab").click()
            if lesson["id"] == "thermostat":
                page.locator("#samples").fill("28 30 29 28 30")
                page.get_by_role("button",name="Chạy dãy mẫu").click()
                assert page.locator(".clab-output strong").inner_text().endswith("3")
                assert page.locator(".clab-output tbody tr").count()==5
            else:
                page.get_by_role("button",name="fan-arm.o",exact=True).click()
                assert "40 · ARM" in page.locator(".clab-output").inner_text()
                with page.expect_download() as artifact:
                    page.get_by_role("link",name="Tải tệp đối tượng đang xem").click()
                assert Path(artifact.value.path()).read_bytes()==(ROOT/"labs/thermostat/fan-arm.o").read_bytes()
        if page.locator("#playVideo").count():
            page.locator("#playVideo").click()
            page.wait_for_function("document.querySelector('video').currentTime > 0.1")
            page.locator("#tab-transcript").click()
            page.locator(".cue").last.click()
            page.wait_for_function("document.querySelector('video').currentTime > document.querySelector('video').duration * .75")
            page.locator("video").evaluate("v=>v.pause()")
            page.get_by_role("button",name="Xem trang bài học").click()
        while page.locator("#prevSlide").is_enabled():page.locator("#prevSlide").click()
        for step in lesson["steps"]:
            assert step[0] in page.locator(".deck").inner_text()
            page.locator("#nextSlide").click()
        page.locator("#tab-quiz").click()
        for i,(_,_,correct,_) in enumerate(lesson["quiz"]):
            option=page.locator(f'[data-q="{i}"][data-a="{correct}"]')
            if option.is_enabled():option.click()
            assert "correct" in option.get_attribute("class")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator("#library").click()
    assert page.locator(".source-row").count()==len(course["sources"])
    page.locator("#searchSources").fill("mini2440");assert page.locator(".source-row").count()==1
    with page.expect_download() as dl: page.locator(".package").click()
    assert dl.value.suggested_filename.endswith(".maic.zip")
    assert not errors,errors
    ctx.close()
    print(f"PASS {width}px {url.split(':')[0]} | diagnostics, recovery, {len(dataset('practice-data.js','PRACTICE'))} workbooks, {len(course['lessons'])} lessons, PDFs, film and package",flush=True)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--chrome",type=Path,default=CHROME)
    args=parser.parse_args()
    course=dataset("course.js","COURSE")
    with socket.socket() as sock:
        sock.bind(("127.0.0.1",0))
        port=sock.getsockname()[1]
    base=f"http://127.0.0.1:{port}/"
    process=subprocess.Popen([shutil.which("node") or "node","server.cjs"],cwd=ROOT,
                             env={**os.environ,"MACHHOC_PORT":str(port)},stdout=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try:
                with urlopen(base,timeout=1):break
            except OSError:time.sleep(.1)
        component_urls(base,course)
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=str(args.chrome) if args.chrome.exists() else None)
            try:
                trial(browser,base,1366,course,True)
                trial(browser,(ROOT/"index.html").as_uri(),390,course)
            finally:browser.close()
    finally:
        process.terminate()
        process.wait(timeout=5)

if __name__=="__main__":
    main()

