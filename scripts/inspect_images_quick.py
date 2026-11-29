import cv2
import numpy as np
from pathlib import Path

base = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts")

def check_img(p):
    img = cv2.imread(str(p))
    if img is None:
        return f"INVALID {p}"
    h, w, c = img.shape
    mean_val = img.mean()
    # Check bottom bar (letterbox)
    bot = img[int(h*0.88):, :]
    bot_mean = bot.mean()
    return f"{p.name} [{w}x{h}] mean={mean_val:.1f} bot_mean={bot_mean:.1f}"

print("CH_02 INQ:")
for f in (base / "broll_picks" / "inq" / "ch_02").glob("*.jpg"):
    print(" ", check_img(f))

print("\nVLN:")
for folder in sorted((base / "cinematic_candidates" / "vln").iterdir()):
    if folder.is_dir():
        imgs = list(folder.glob("*.jpg"))
        if imgs:
            print(" ", folder.name, check_img(imgs[0]))
