import os
from pathlib import Path

base = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates")
tests = sorted(list(base.glob("*test*.jpg")))
for t in tests:
    print(t.name, os.path.getsize(t))
