from pathlib import Path
import json, subprocess, tempfile, sys
root=Path(__file__).resolve().parents[1]
cases=json.loads((root/'tests/cases.json').read_text())
with tempfile.TemporaryDirectory() as tmp:
    for case in cases:
        src=root/'exercises'/case['file']
        exe=Path(tmp)/src.stem
        subprocess.run(['gcc','-std=c17','-Wall','-Wextra','-Werror','-pedantic',str(src),'-o',str(exe)],check=True,timeout=20)
        result=subprocess.run([str(exe)],input=case['input'],capture_output=True,text=True,timeout=5)
        if result.returncode or result.stdout!=case['expected']:
            sys.exit(f"FAIL {src.name}: {result.returncode=} {result.stdout!r} {result.stderr!r}")
        print('PASS',src.name)
print(f"{len(cases)} C17 examples compiled and passed.")
