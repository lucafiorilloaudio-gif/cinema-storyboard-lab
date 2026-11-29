import cv2
import numpy as np

# Load talking head baseline at 20s
cap = cv2.VideoCapture("scripts/tmp_vids/inq.mp4")
cap.set(cv2.CAP_PROP_POS_MSEC, 20 * 1000)
_, base_frame = cap.read()
base_gray = cv2.cvtColor(base_frame, cv2.COLOR_BGR2GRAY)

for t in [70, 74, 78, 82, 86, 90, 94, 98, 102, 106]:
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    _, f = cap.read()
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    diff = np.mean(cv2.absdiff(base_gray, g))
    # Check if there are letterbox bars (top/bottom rows are pure black)
    top_black = np.mean(g[:int(g.shape[0]*0.1), :])
    bot_black = np.mean(g[int(g.shape[0]*0.9):, :])
    print(f"t={t}s: diff_from_studio={diff:.1f}, top_brightness={top_black:.1f}, bot_brightness={bot_black:.1f}")

cap.release()
