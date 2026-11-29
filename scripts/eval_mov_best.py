import cv2
import numpy as np
import os

base_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\mov_best"

for f in sorted(os.listdir(base_dir)):
    p = os.path.join(base_dir, f)
    img = cv2.imread(p)
    if img is None:
        continue
    h, w = img.shape[:2]
    
    # Check top right cyan (talking head)
    tr = img[:int(h*0.35), int(w*0.65):]
    mean_tr = np.mean(tr, axis=(0,1))
    is_cyan = (mean_tr[0] > 110 and mean_tr[1] > 80 and mean_tr[0] > mean_tr[2] * 1.2)
    
    # Check if border is beige (movie slide)
    border_bgr = np.mean(img[:15, :15], axis=(0,1))
    is_slide = (border_bgr[0] > 180 and border_bgr[1] > 190 and border_bgr[2] > 190)
    
    # Check letterbox bars
    top_bar = np.mean(img[:int(h*0.05), :])
    bot_bar = np.mean(img[int(h*0.95):, :])
    has_letterbox = (top_bar < 15 and bot_bar < 15)
    
    # Center variance
    c_var = np.var(img[int(h*0.2):int(h*0.8), int(w*0.2):int(w*0.8)])
    
    if is_slide:
        print(f"{f}: MOVIE_SLIDE (var={c_var:.0f})")
    elif has_letterbox:
        print(f"{f}: CINEMA_LETTERBOX (var={c_var:.0f})")
    elif not is_cyan and c_var > 1000:
        print(f"{f}: FULLSCREEN_BROLL (var={c_var:.0f})")
    else:
        print(f"{f}: TALKING_HEAD (or intro)")
