import cv2
import numpy as np

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\regole.mp4")

# Check seconds in regole.mp4 from 40 to 660 every 1 second
slides = []
for s in range(40, 665):
    cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
    ret, frame = cap.read()
    if not ret:
        continue
    h, w = frame.shape[:2]
    top_left = np.mean(frame[:15, :15], axis=(0,1))
    c_var = np.var(frame[int(h*0.2):int(h*0.8), int(w*0.15):int(w*0.85)])
    if top_left[0] > 180 and top_left[1] > 190 and top_left[2] > 190 and c_var > 600:
        slides.append((s, c_var))

cap.release()
print(f"Total movie slides found in regole.mp4: {len(slides)}")
for s, v in slides:
    print(f"  {s}s (var={v:.0f})")
