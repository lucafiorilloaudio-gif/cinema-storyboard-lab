import cv2
import numpy as np
import os

base_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\mov_examples"

def classify_frame(path):
    f = cv2.imread(path)
    if f is None:
        return "ERROR"
    h, w = f.shape[:2]
    
    # 1. Check title card (beige background: R~230, G~225, B~215)
    mean_all = np.mean(f, axis=(0,1))
    if mean_all[2] > 200 and mean_all[1] > 200 and mean_all[0] > 180 and np.var(f) < 800:
        return "TITLE_CARD"
        
    # 2. Check studio talking head
    top_right = f[:int(h*0.35), int(w*0.65):]
    mean_tr = np.mean(top_right, axis=(0,1))
    is_cyan = (mean_tr[0] > 110 and mean_tr[1] > 80 and mean_tr[0] > mean_tr[2] * 1.2)
    top_bar = np.mean(f[:int(h*0.05), :])
    bot_bar = np.mean(f[int(h*0.95):, :])
    has_letterbox = (top_bar < 14 and bot_bar < 14)
    if not has_letterbox and is_cyan:
        return "TALKING_HEAD"
        
    # Check if there is a film frame inside the white slide
    # Gianmarco often puts the movie scene in a rectangle with title below
    # Let's check variance of center
    center = f[int(h*0.2):int(h*0.8), int(w*0.1):int(w*0.9)]
    var_center = np.var(center)
    
    return f"SCENE_EXAMPLE (var={var_center:.0f})"

results = {}
for ch in sorted(os.listdir(base_dir)):
    ch_path = os.path.join(base_dir, ch)
    if not os.path.isdir(ch_path):
        continue
    results[ch] = []
    for f in sorted(os.listdir(ch_path)):
        full_p = os.path.join(ch_path, f)
        cat = classify_frame(full_p)
        results[ch].append((f, cat))

for ch, items in results.items():
    print(f"\n=== {ch} ===")
    for fname, cat in items:
        print(f"  {fname}: {cat}")
