import cv2
import numpy as np
import os
import json

base_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab"
vids_dir = os.path.join(base_dir, "scripts", "tmp_vids")
preview_dir = os.path.join(base_dir, "scripts", "cinematic_candidates")
os.makedirs(preview_dir, exist_ok=True)

def is_gianmarco_talking(frame):
    h, w = frame.shape[:2]
    # Check for letterbox (cinematic B-roll always has black bars on top and bottom)
    top_bar = np.mean(frame[:int(h*0.05), :])
    bot_bar = np.mean(frame[int(h*0.95):, :])
    has_letterbox = (top_bar < 14 and bot_bar < 14)
    if has_letterbox:
        # If it has black bars, check if the middle is just talking head cropped
        # In studio, top right or background has cyan
        pass
    
    # Check top right quadrant for studio cyan
    top_right = frame[:int(h*0.35), int(w*0.65):]
    mean_bgr = np.mean(top_right, axis=(0,1))
    is_cyan = (mean_bgr[0] > 105 and mean_bgr[1] > 75 and mean_bgr[0] > mean_bgr[2] * 1.25)
    
    # Check top left for studio warm shelf
    top_left = frame[:int(h*0.35), :int(w*0.35)]
    mean_tl = np.mean(top_left, axis=(0,1))
    is_warm_shelf = (mean_tl[2] > 60 and mean_tl[0] < 50)
    
    if not has_letterbox and (is_cyan or is_warm_shelf):
        return True
    return False

def scan_for_broll(vid_file, start_sec, end_sec, max_candidates=5):
    path = os.path.join(vids_dir, vid_file)
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    
    candidates = []
    
    # Scan every 1 second
    for s in range(int(start_sec), int(end_sec)):
        cap.set(cv2.CAP_PROP_POS_MSEC, s * 1000)
        ret, frame = cap.read()
        if not ret:
            continue
        
        # Check if talking head
        if is_gianmarco_talking(frame):
            continue
            
        # Also check variance - black screen or pure graphic transitions have very low variance
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        var = np.var(gray)
        if var < 250: # skip near-black or blank slides
            continue
            
        # Check letterbox score (cinematic shots have higher letterbox or rich contrast)
        h, w = frame.shape[:2]
        top_bar = np.mean(frame[:int(h*0.05), :])
        bot_bar = np.mean(frame[int(h*0.95):, :])
        is_cinema_ratio = (top_bar < 15 and bot_bar < 15)
        
        candidates.append({
            "sec": s,
            "cinema_ratio": is_cinema_ratio,
            "variance": float(var)
        })
        
    cap.release()
    return candidates

# Let's test on mov.mp4 chapters
with open(os.path.join(base_dir, "scripts", "all_video_details.json"), "r", encoding="utf-8") as f:
    all_vids = json.load(f)

print("Starting scan for mov.mp4 (12 Movimenti)...")
mov_chapters = all_vids["VdOj0rIRt-w"]["chapters"]
for i, ch in enumerate(mov_chapters[1:-1]): # skip intro and outro
    start_s = ch["start_time"]
    next_s = mov_chapters[i+2]["start_time"] if i+2 < len(mov_chapters) else start_s + 45
    cands = scan_for_broll("mov.mp4", start_s, next_s)
    cinema_cands = [c["sec"] for c in cands if c["cinema_ratio"]]
    other_cands = [c["sec"] for c in cands if not c["cinema_ratio"]]
    print(f"Chapter '{ch['title']}' ({start_s}s - {next_s}s):")
    print(f"  Cinema ratio B-roll seconds: {cinema_cands[:8]}")
    if not cinema_cands:
        print(f"  Other B-roll seconds: {other_cands[:8]}")
