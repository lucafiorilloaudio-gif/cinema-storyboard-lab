import os
from pathlib import Path

base = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts")

print("--- CINEMATIC CANDIDATES ---")
for root, dirs, files in os.walk(base / "cinematic_candidates"):
    if files:
        rel = os.path.relpath(root, base)
        print(f"{rel}: {files}")

print("\n--- BROLL PICKS ---")
for root, dirs, files in os.walk(base / "broll_picks"):
    if files:
        rel = os.path.relpath(root, base)
        print(f"{rel}: {files}")
