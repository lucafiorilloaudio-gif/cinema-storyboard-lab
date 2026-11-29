import cv2
import os

cap = cv2.VideoCapture(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids\mov.mp4")
out = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\cinematic_candidates\mov_best"
os.makedirs(out, exist_ok=True)

# Let's inspect candidate seconds for the other movements:
# 1. Fissa: 75s (Switch gamer), what about a movie example in chapter 1? let's check 30 to 85 every 2s
# 3. Tilt: 175s - 200s
# 5. Pull out: 260s - 310s
# 6. Zoom: 340s - 380s
# 7. Tracking: 410s - 460s
# 8. Arc: 485s - 520s
# 9. Crane: 540s - 580s
# 10. Handheld: 605s - 660s
# 11. Dolly zoom: 680s - 720s
# 12. Roll: 730s - 765s

test_secs = [
    # 01 Fissa
    30, 48, 62, 75,
    # 03 Tilt
    170, 180, 185, 192, 198,
    # 05 Pull Out
    258, 268, 275, 285, 298,
    # 06 Zoom
    335, 345, 355, 365, 375,
    # 07 Tracking
    410, 420, 430, 440, 450,
    # 08 Arc
    485, 492, 500, 508, 516,
    # 09 Crane
    540, 550, 560, 570, 580,
    # 10 Handheld
    605, 615, 625, 635, 645,
    # 11 Dolly Zoom
    680, 688, 695, 702, 712,
    # 12 Roll
    732, 740, 748, 755, 762
]

for s in test_secs:
    cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(os.path.join(out, f"sec_{s:03d}.jpg"), frame)

cap.release()
print("Saved candidate seconds for mov!")
