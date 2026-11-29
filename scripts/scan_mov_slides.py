import cv2
import numpy as np
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
fps = cap.get(cv2.CAP_PROP_FPS)

# Scan every 1 second in mov.mp4
# A movie slide has beige border (f[10, 10] > 200) AND center is dark/rich movie footage (center variance > 1000)
# OR it's full-screen 2.39:1 movie footage

movie_slides = []

for s in range(10, 770):
    cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
    ret, frame = cap.read()
    if not ret:
        continue
    h, w = frame.shape[:2]
    
    # Check if border is beige (slide) and center is movie
    border_bgr = np.mean(frame[:20, :20], axis=(0,1))
    center = frame[int(h*0.2):int(h*0.8), int(w*0.15):int(w*0.85)]
    center_var = np.var(center)
    
    is_slide_example = (border_bgr[0] > 180 and border_bgr[1] > 200 and border_bgr[2] > 200 and center_var > 800)
    
    # Also check full-screen b-roll
    top_bar = np.mean(frame[:int(h*0.05), :])
    bot_bar = np.mean(frame[int(h*0.95):, :])
    is_cinema_bars = (top_bar < 15 and bot_bar < 15 and center_var > 800)
    
    if is_slide_example or is_cinema_bars:
        movie_slides.append((s, "SLIDE" if is_slide_example else "FULLSCREEN", center_var))

cap.release()

print(f"Total movie/b-roll seconds found in mov.mp4: {len(movie_slides)}")
for s, kind, var in movie_slides:
    print(f"  {s}s: {kind} (var={var:.0f})")
