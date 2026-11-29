import cv2
import numpy as np
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
out_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\pan_inspect"
os.makedirs(out_dir, exist_ok=True)

for t in range(95, 155, 3):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(os.path.join(out_dir, f"t_{t:03d}s.jpg"), frame)

cap.release()
print("Saved pan inspection frames!")
