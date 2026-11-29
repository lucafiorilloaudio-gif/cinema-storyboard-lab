import cv2
from pathlib import Path

video_path = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\inq.mp4")
out_dir = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\broll_picks\inq\ch_02")
out_dir.mkdir(parents=True, exist_ok=True)

cap = cv2.VideoCapture(str(video_path))
fps = cap.get(cv2.CAP_PROP_FPS)

# extract seconds 75 to 85
for sec in range(75, 86):
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(sec * fps))
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(str(out_dir / f"sec_{sec:03d}.jpg"), frame)
        print(f"Extracted sec_{sec:03d}.jpg")
cap.release()
