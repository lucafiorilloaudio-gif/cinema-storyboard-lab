import os
import shutil
from pathlib import Path

SRC_DIR = Path(r"C:\Users\laoum\Desktop\DaMA_Chroma_Source_for_Antigravity\DaMA_Chroma_Source_for_Antigravity")
DST_DIR = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity")

if DST_DIR.exists():
    shutil.rmtree(DST_DIR)
DST_DIR.mkdir(parents=True, exist_ok=True)

# Copy luts, src, tests, .gitignore
shutil.copytree(SRC_DIR / "luts", DST_DIR / "luts")
shutil.copytree(SRC_DIR / "src", DST_DIR / "src")
shutil.copytree(SRC_DIR / "tests", DST_DIR / "tests")
shutil.copy2(SRC_DIR / ".gitignore", DST_DIR / ".gitignore")

print("Files copied to:", DST_DIR)
