import cv2
import os

def sample_chapter(video_path, start_t, end_t, prefix):
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    os.makedirs(f"scripts/preview/{prefix}", exist_ok=True)
    
    # Sample every 4 seconds between start_t and end_t
    t = start_t + 2
    while t < end_t:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
        ret, frame = cap.read()
        if ret:
            # Resize for quick inspection
            h, w = frame.shape[:2]
            small = cv2.resize(frame, (480, int(480 * h / w)))
            cv2.imwrite(f"scripts/preview/{prefix}/t_{int(t)}s.jpg", small)
        t += 4
    cap.release()

# Let's test on chapter 1 of inq: Campo lungo (68s to 110s)
sample_chapter("scripts/tmp_vids/inq.mp4", 68, 110, "inq_campo_lungo")
print("Sampled inq_campo_lungo")
