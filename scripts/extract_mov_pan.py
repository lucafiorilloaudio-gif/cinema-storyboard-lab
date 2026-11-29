import cv2
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
out_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\mov_pan"
os.makedirs(out_dir, exist_ok=True)

for t in range(92, 160, 5):
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ret, frame = cap.read()
    if ret:
        small = cv2.resize(frame, (640, int(640 * frame.shape[0] / frame.shape[1])))
        cv2.imwrite(os.path.join(out_dir, f"t_{t}s.jpg"), small)

cap.release()
print("Saved frames for mov_pan!")
