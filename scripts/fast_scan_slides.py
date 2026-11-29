import cv2
import numpy as np
import os
import json

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
fps = int(cap.get(cv2.CAP_PROP_FPS) or 25)

frame_idx = 0
sec = 0

found_examples = []

while True:
    ret, frame = cap.read()
    if not ret:
        break
    if frame_idx % fps == 0:
        sec = frame_idx // fps
        h, w = frame.shape[:2]
        
        # Check border
        border_bgr = np.mean(frame[:15, :15], axis=(0,1))
        center = frame[int(h*0.25):int(h*0.75), int(w*0.2):int(w*0.8)]
        c_var = np.var(center)
        
        is_slide = (border_bgr[0] > 180 and border_bgr[1] > 190 and border_bgr[2] > 190 and c_var > 600)
        
        top_bar = np.mean(frame[:int(h*0.05), :])
        bot_bar = np.mean(frame[int(h*0.95):, :])
        is_cinema = (top_bar < 14 and bot_bar < 14 and c_var > 800)
        
        if is_slide or is_cinema:
            found_examples.append((sec, "SLIDE" if is_slide else "CINEMA", float(c_var)))
            
    frame_idx += 1

cap.release()

print(f"Total found: {len(found_examples)}")
with open(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\mov_examples_found.json", "w") as f:
    json.dump(found_examples, f, indent=2)

print("Saved mov_examples_found.json!")
