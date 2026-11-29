import cv2
import numpy as np
import os
import json

base_dir = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab"
vids_dir = os.path.join(base_dir, "scripts", "tmp_vids")
out_dir = os.path.join(base_dir, "scripts", "broll_picks")
os.makedirs(out_dir, exist_ok=True)

with open(os.path.join(base_dir, "scripts", "all_video_details.json"), "r", encoding="utf-8") as f:
    all_vids = json.load(f)

def is_talking_head(frame):
    h, w = frame.shape[:2]
    # Check letterbox
    top_bar = np.mean(frame[:int(h*0.05), :])
    bot_bar = np.mean(frame[int(h*0.95):, :])
    has_letterbox = (top_bar < 15 and bot_bar < 15)
    
    # Check cyan studio wall (top right)
    top_right = frame[:int(h*0.35), int(w*0.65):]
    mean_bgr = np.mean(top_right, axis=(0,1))
    is_cyan = (mean_bgr[0] > 105 and mean_bgr[1] > 75 and mean_bgr[0] > mean_bgr[2] * 1.2)
    
    # Check studio warm light shelf (top left)
    top_left = frame[:int(h*0.35), :int(w*0.35)]
    mean_tl = np.mean(top_left, axis=(0,1))
    is_warm = (mean_tl[2] > 65 and mean_tl[0] < 50)
    
    if not has_letterbox and (is_cyan or is_warm):
        return True
    return False

def process_video(vid_name, vid_id):
    path = os.path.join(vids_dir, f"{vid_name}.mp4")
    if not os.path.exists(path):
        print(f"File not found: {path}")
        return
        
    print(f"\nProcessing {vid_name} ({path})...")
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 25.0
    
    chapters = all_vids.get(vid_id, {}).get("chapters", [])
    
    current_sec = 0
    frame_idx = 0
    
    saved_per_ch = {}
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
            
        if frame_idx % int(fps) == 0:
            sec = int(frame_idx / fps)
            
            # Find which chapter this second belongs to
            active_ch = None
            for idx, ch in enumerate(chapters):
                start = ch["start_time"]
                end = chapters[idx+1]["start_time"] if idx+1 < len(chapters) else 99999
                if start <= sec < end:
                    active_ch = (idx, ch["title"])
                    break
                    
            if active_ch:
                ch_idx, ch_title = active_ch
                
                # Check if it is talking head
                talking = is_talking_head(frame)
                
                # Check variance to skip black transitions
                gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                var = np.var(gray)
                
                if not talking and var > 350:
                    ch_dir = os.path.join(out_dir, vid_name, f"ch_{ch_idx:02d}")
                    os.makedirs(ch_dir, exist_ok=True)
                    
                    count = saved_per_ch.get(ch_idx, 0)
                    if count < 4: # save up to 4 candidates per chapter
                        h, w = frame.shape[:2]
                        # Save full resolution or clean frame
                        cv2.imwrite(os.path.join(ch_dir, f"sec_{sec:03d}.jpg"), frame)
                        saved_per_ch[ch_idx] = count + 1
                        print(f"  [Ch {ch_idx}: {ch_title[:20]}] Found B-roll at {sec}s (var={var:.0f})")
                        
        frame_idx += 1
        
    cap.release()

# Run on all 3 Capri videos
process_video("inq", "-LS07K5Yg2o")
process_video("mov", "VdOj0rIRt-w")
process_video("regole", "rp9WLc3vGns")

print("\nDone processing Capri videos!")
