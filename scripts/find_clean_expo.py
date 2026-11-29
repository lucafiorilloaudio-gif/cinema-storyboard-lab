import cv2
import numpy as np
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\expo.mp4")
out = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\expo_clean"
os.makedirs(out, exist_ok=True)

# Scan every 5 seconds from 40 to 600
# The presenter wears a brown hoodie against a pure black background
# When he is on screen, the left half is black or text, right half is him
# Let's find real scene shots or diagrams (where background is NOT black presenter)

for s in range(45, 600, 3):
    cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
    ret, frame = cap.read()
    if not ret:
        continue
    h, w = frame.shape[:2]
    
    # Check if pure black background with guy in brown hoodie
    left_side = np.mean(frame[:, :int(w*0.3)])
    right_side = np.mean(frame[:, int(w*0.7):])
    
    # If it's a real scene, left and right have rich colors and textures
    var = np.var(frame)
    if var > 1200 and (left_side > 25 or right_side > 25):
        cv2.imwrite(os.path.join(out, f"sec_{s:03d}.jpg"), frame)

cap.release()
print("Saved clean expo candidates!")
