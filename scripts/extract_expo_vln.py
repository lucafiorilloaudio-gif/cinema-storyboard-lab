import cv2
import os

base_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab"
out_dir = os.path.join(base_dir, "scripts", "cinematic_candidates")
os.makedirs(out_dir, exist_ok=True)

# 1. EXPO
cap_expo = cv2.VideoCapture(os.path.join(base_dir, "scripts", "tmp_vids", "expo.mp4"))
expo_picks = {
    "expo_01_water": [55, 60, 65],
    "expo_02_triangle": [75, 80, 85],
    "expo_03_aperture": [135, 150, 205],
    "expo_04_shutter": [285, 290, 295],
    "expo_05_iso": [320, 335, 345],
    "expo_06_realworld": [470, 485, 510]
}

for name, secs in expo_picks.items():
    d = os.path.join(out_dir, "expo", name)
    os.makedirs(d, exist_ok=True)
    for s in secs:
        cap_expo.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap_expo.read()
        if ret:
            cv2.imwrite(os.path.join(d, f"sec_{s:03d}.jpg"), frame)
cap_expo.release()

# 2. VLN
cap_vln = cv2.VideoCapture(os.path.join(base_dir, "scripts", "tmp_vids", "vln.mp4"))
vln_picks = {
    "vln_01_master": [35, 42],
    "vln_02_focal": [92, 105],
    "vln_03_leading": [140, 152],
    "vln_04_negative": [190, 202],
    "vln_05_symmetry": [245, 258],
    "vln_06_frame": [295, 308],
    "vln_07_layering": [345, 358],
    "vln_08_unified": [425, 438]
}

for name, secs in vln_picks.items():
    d = os.path.join(out_dir, "vln", name)
    os.makedirs(d, exist_ok=True)
    for s in secs:
        cap_vln.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap_vln.read()
        if ret:
            cv2.imwrite(os.path.join(d, f"sec_{s:03d}.jpg"), frame)
cap_vln.release()

print("Extracted all expo and vln candidates!")
