import os
import zipfile
from pathlib import Path

BASE_SRC = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity")
BUILD_DIR = BASE_SRC / "build"
WEB_PLF_DIR = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\public\plf-grading")
WEB_PLF_DIR.mkdir(parents=True, exist_ok=True)

# 1. Package PLF_Grading_Plugin_Win64.zip
plugin_zip_path = WEB_PLF_DIR / "PLF_Grading_Plugin_Win64.zip"
bundle_dir = BUILD_DIR / "PLF_Grading.ofx.bundle"
bat_path = BASE_SRC / "install_to_resolve.bat"

with zipfile.ZipFile(plugin_zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    # Add bundle files
    for root, dirs, files in os.walk(bundle_dir):
        for f in files:
            full_p = Path(root) / f
            arc_p = Path("PLF_Grading.ofx.bundle") / full_p.relative_to(bundle_dir)
            zf.write(full_p, str(arc_p))
    if bat_path.exists():
        zf.write(bat_path, "install_to_resolve.bat")
    # Add LUTs
    luts_dir = BASE_SRC / "luts"
    for f in luts_dir.glob("*.cube"):
        zf.write(f, Path("luts") / f.name)

print("Created:", plugin_zip_path, "size:", plugin_zip_path.stat().st_size)

# 2. Package PLF_Grading_Complete_Source_Kit.zip (exclude build directory)
source_zip_path = WEB_PLF_DIR / "PLF_Grading_Complete_Source_Kit.zip"
with zipfile.ZipFile(source_zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(BASE_SRC):
        # Skip build directory
        if "build" in Path(root).parts or ".git" in Path(root).parts:
            continue
        for f in files:
            full_p = Path(root) / f
            arc_p = full_p.relative_to(BASE_SRC)
            zf.write(full_p, str(arc_p))

print("Created:", source_zip_path, "size:", source_zip_path.stat().st_size)
