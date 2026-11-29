import cv2
import numpy as np
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\regole.mp4")
out = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\regole_picks"
os.makedirs(out, exist_ok=True)

# Scan each chapter in regole.mp4
# Find frames where the beige slide or letterbox movie scene is shown
chapters = [
    ("reg_01_aspect", 40, 51),
    ("reg_02_terzi", 51, 138),
    ("reg_03_equilibrio", 138, 223),
    ("reg_04_forme", 223, 284),
    ("reg_05_spaziovuoto", 284, 378),
    ("reg_06_spaziopieno", 378, 426),
    ("reg_07_profondita", 426, 528),
    ("reg_08_altezza", 528, 576),
    ("reg_09_colore", 576, 640),
    ("reg_10_luce", 640, 669)
]

for label, start_s, end_s in chapters:
    ch_dir = os.path.join(out, label)
    os.makedirs(ch_dir, exist_ok=True)
    count = 0
    # Check every 2 seconds
    for s in range(start_s, end_s, 2):
        cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap.read()
        if not ret:
            continue
        h, w = frame.shape[:2]
        
        # Check border
        border_bgr = np.mean(frame[:15, :15], axis=(0,1))
        center = frame[int(h*0.2):int(h*0.8), int(w*0.15):int(w*0.85)]
        c_var = np.var(center)
        
        is_slide = (border_bgr[0] > 180 and border_bgr[1] > 190 and border_bgr[2] > 190 and c_var > 600)
        
        top_bar = np.mean(frame[:int(h*0.05), :])
        bot_bar = np.mean(frame[int(h*0.95):, :])
        is_cinema = (top_bar < 15 and bot_bar < 15 and c_var > 800)
        
        # Check if NOT cyan studio talking head
        tr = frame[:int(h*0.35), int(w*0.65):]
        mean_tr = np.mean(tr, axis=(0,1))
        is_cyan = (mean_tr[0] > 110 and mean_tr[1] > 80 and mean_tr[0] > mean_tr[2] * 1.2)
        
        if (is_slide or is_cinema) and not is_cyan and count < 3:
            cv2.imwrite(os.path.join(ch_dir, f"sec_{s:03d}.jpg"), frame)
            count += 1
            print(f"[{label}] Found at {s}s (var={c_var:.0f})")

cap.release()
print("Done finding regole picks!")
