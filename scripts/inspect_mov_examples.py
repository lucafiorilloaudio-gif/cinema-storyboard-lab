import cv2
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
out_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\mov_examples"
os.makedirs(out_dir, exist_ok=True)

# Chapters:
# 1. Inquadratura fissa: 12 - 91 -> check 30, 40, 50, 60, 70, 80
# 2. Pan: 91 - 161 -> 116s (Wes Anderson), 125s (room), 137s (Whiplash)
# 3. Tilt: 161 - 211 -> check 175, 180, 185, 190, 195, 200
# 4. Push in: 211 - 247 -> check 220, 225, 230, 235, 240
# 5. Pull out: 247 - 324 -> check 265, 275, 285, 295, 305, 315
# 6. Zoom: 324 - 399 -> check 340, 350, 360, 370, 380, 390
# 7. Tracking shot: 399 - 476 -> check 420, 430, 440, 450, 460
# 8. Arc shot: 476 - 530 -> check 490, 495, 500, 505, 510, 515, 520
# 9. Crane: 530 - 592 -> check 545, 555, 565, 575, 580
# 10. Handheld: 592 - 674 -> check 610, 620, 630, 640, 650, 660
# 11. Dolly zoom: 674 - 724 -> check 685, 690, 695, 700, 705, 710
# 12. Roll: 724 - 776 -> check 735, 740, 745, 750, 755, 760

times_to_check = {
    "mov_01_fissa": [35, 45, 55, 65, 75, 82],
    "mov_02_pan": [116, 125, 137],
    "mov_03_tilt": [175, 185, 192, 198, 205],
    "mov_04_pushin": [220, 226, 232, 238, 242],
    "mov_05_pullout": [265, 275, 285, 298, 310],
    "mov_06_zoom": [345, 355, 365, 375, 385],
    "mov_07_tracking": [415, 425, 435, 445, 455, 465],
    "mov_08_arc": [490, 498, 505, 512, 520],
    "mov_09_crane": [545, 555, 565, 575, 582],
    "mov_10_handheld": [610, 622, 635, 648, 658],
    "mov_11_dollyzoom": [685, 692, 698, 705, 712],
    "mov_12_roll": [735, 742, 748, 755, 762]
}

for ch_name, sec_list in times_to_check.items():
    ch_dir = os.path.join(out_dir, ch_name)
    os.makedirs(ch_dir, exist_ok=True)
    for s in sec_list:
        cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap.read()
        if ret:
            cv2.imwrite(os.path.join(ch_dir, f"sec_{s:03d}.jpg"), frame)

cap.release()
print("Saved all mov candidate frames!")
