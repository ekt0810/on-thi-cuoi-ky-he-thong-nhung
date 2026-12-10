"""Build the no-runtime C exercise for offline use in the classroom."""
import argparse
import base64
import json
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
LAB = ROOT / "labs" / "thermostat"


def build(compiler):
    source = LAB / "fan.c"
    with tempfile.TemporaryDirectory(dir=LAB) as temporary:
        work = Path(temporary)
        for label, target, flags in [
            ("arm", "arm-linux-gnueabi", ["-mcpu=arm920t"]),
            ("x64", "x86_64-linux-gnu", []),
        ]:
            subprocess.run([compiler, "cc", "-target", target, *flags, "-Oz", "-ffreestanding",
                            "-c", str(source), "-o", str(work / f"fan-{label}.o")], check=True)
        wasm = work / "fan.wasm"
        subprocess.run([compiler, "cc", "-target", "wasm32-freestanding", "-Oz", "-nostdlib",
                        "-Wl,--no-entry", "-Wl,--export=fan_step", str(source), "-o", str(wasm)], check=True)
        payload = {"source": source.read_text(encoding="utf8"), "module": base64.b64encode(wasm.read_bytes()).decode("ascii")}
        payload["objects"] = {
            label: base64.b64encode((work / f"fan-{label}.o").read_bytes()).decode("ascii")
            for label in ("x64", "arm")
        }
        (work/"fan.js").write_text("window.FAN_LAB = "+json.dumps(payload,ensure_ascii=False)+";\n",encoding="utf8")
        for name in ("fan-arm.o","fan-x64.o"):
            (work/name).replace(LAB/name)
        (work/"fan.js").replace(ROOT/"classroom/fan-data.js")


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("compiler", help="Path to the Zig executable")
    build(args.parse_args().compiler)
