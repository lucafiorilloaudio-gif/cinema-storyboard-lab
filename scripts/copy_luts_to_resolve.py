import shutil
from pathlib import Path

lut_dir = Path(r"C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\LUT\PLF Grading")
lut_dir.mkdir(parents=True, exist_ok=True)

src_dir = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity\luts")
for f in src_dir.glob("*.cube"):
    shutil.copy2(f, lut_dir / f.name)
    print("Copied to DaVinci Resolve LUT dir:", lut_dir / f.name)
