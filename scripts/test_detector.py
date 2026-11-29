import cv2
import numpy as np

def is_studio_talking_head(frame):
    h, w = frame.shape[:2]
    # Check top-right region for the studio cyan light wall
    # Studio has bright cyan light in the upper right quadrant
    top_right = frame[:int(h*0.3), int(w*0.7):]
    mean_bgr = np.mean(top_right, axis=(0,1)) # B, G, R
    
    # If top and bottom have letterbox bars (pure black, mean < 10), it's definitely cinematic 2.39:1 B-roll!
    top_bar = np.mean(frame[:int(h*0.06), :])
    bot_bar = np.mean(frame[int(h*0.94):, :])
    has_letterbox = (top_bar < 12 and bot_bar < 12)
    
    # In studio: B is very high (>120), G is high (>90), R is lower (<80), and NO letterbox
    is_cyan_wall = (mean_bgr[0] > 110 and mean_bgr[1] > 80 and mean_bgr[0] > mean_bgr[2] * 1.3)
    
    # Also check if presenter's face/bald head is right in the center with studio lighting
    # If has_letterbox is True, it's 100% cinematic B-roll!
    return (not has_letterbox) and is_cyan_wall

for t in [70, 74, 78, 82, 86, 90, 94, 98, 102, 106]:
    img = cv2.imread(f"scripts/preview/inq_campo_lungo/t_{t}s.jpg")
    talking = is_studio_talking_head(img)
    print(f"t={t}s: is_talking_head={talking}")
