import os
import shutil
from pathlib import Path

BASE = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity")
SRC = BASE / "src"
TESTS = BASE / "tests"

# 1. Rename plugin files if needed
old_h = SRC / "DaMAChromaPlugin.h"
new_h = SRC / "PLFGradingPlugin.h"
if old_h.exists():
    if new_h.exists(): new_h.unlink()
    old_h.rename(new_h)

old_cpp = SRC / "DaMAChromaPlugin.cpp"
new_cpp = SRC / "PLFGradingPlugin.cpp"
if old_cpp.exists():
    if new_cpp.exists(): new_cpp.unlink()
    old_cpp.rename(new_cpp)

print("Renamed plugin cpp/h files.")
