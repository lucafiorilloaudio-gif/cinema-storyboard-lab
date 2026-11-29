import os
from pathlib import Path

base = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\regole_picks")
for root, dirs, files in os.walk(base):
    print(os.path.basename(root), files)
