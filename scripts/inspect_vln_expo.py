import cv2
import os

cap_vln = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\vln.mp4")
out_vln = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\vln_inspect"
os.makedirs(out_vln, exist_ok=True)

# Test key chapters in vln:
# 0s: Find person (Blade Runner 2049) -> 35s
# 50s: 01 Focal point -> 95s
# 125s: 02 Leading lines -> 145s
# 165s: 03 Negative space -> 195s
# 227s: 04 Balance & symmetry -> 255s
# 274s: 05 Frame in frame -> 305s
# 331s: 06 Depth (3 levels) -> 355s
# 405s: All seven tools in one shot -> 435s
vln_times = [35, 75, 95, 140, 150, 190, 205, 245, 260, 295, 310, 345, 360, 420, 440]
for t in vln_times:
    cap_vln.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ret, frame = cap_vln.read()
    if ret:
        cv2.imwrite(os.path.join(out_vln, f"t_{t:03d}s.jpg"), frame)
cap_vln.release()

# Now test expo.mp4:
# 48s: Water Glass Analogy -> 60s
# 71s: Exposure Triangle -> 85s
# 197s: Depth of Field -> 210s
# 280s: Motion & Shutter -> 295s
# 308s: Understanding ISO -> 340s
# 463s: Real World Examples / ND -> 500s
cap_expo = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\expo.mp4")
out_expo = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\expo_inspect"
os.makedirs(out_expo, exist_ok=True)

for t in range(50, 520, 25):
    cap_expo.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ret, frame = cap_expo.read()
    if ret:
        cv2.imwrite(os.path.join(out_expo, f"t_{t:03d}s.jpg"), frame)
cap_expo.release()

print("Extracted vln and expo inspection frames!")
