import cv2
import numpy as np

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")

# Check seconds in chapters 8, 9, 10, 11, 12:
# Ch 8 Arc: 476 - 530
# Ch 9 Crane: 530 - 592
# Ch 10 Handheld: 592 - 674
# Ch 11 Dolly Zoom: 674 - 724
# Ch 12 Roll: 724 - 776

def find_movie_in_range(start_s, end_s, label):
    found = []
    for s in range(start_s, end_s):
        cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap.read()
        if not ret:
            continue
        h, w = frame.shape[:2]
        
        # Check beige border
        border_bgr = np.mean(frame[:15, :15], axis=(0,1))
        center = frame[int(h*0.25):int(h*0.75), int(w*0.2):int(w*0.8)]
        c_var = np.var(center)
        
        is_slide = (border_bgr[0] > 180 and border_bgr[1] > 190 and border_bgr[2] > 190 and c_var > 600)
        
        # Check letterbox
        top_bar = np.mean(frame[:int(h*0.05), :])
        bot_bar = np.mean(frame[int(h*0.95):, :])
        is_cinema = (top_bar < 14 and bot_bar < 14 and c_var > 800)
        
        if is_slide or is_cinema:
            found.append((s, "SLIDE" if is_slide else "CINEMA", c_var))
    print(f"=== {label} ({start_s}s - {end_s}s) ===")
    for s, kind, var in found[:5]:
        print(f"  {s}s: {kind} (var={var:.0f})")

find_movie_in_range(476, 530, "08 Arc Shot")
find_movie_in_range(530, 592, "09 Crane")
find_movie_in_range(592, 674, "10 Handheld")
find_movie_in_range(674, 724, "11 Dolly Zoom")
find_movie_in_range(724, 776, "12 Roll")

cap.release()
