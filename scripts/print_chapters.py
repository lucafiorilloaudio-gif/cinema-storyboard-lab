import json

with open(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\all_video_details.json", "r", encoding="utf-8") as f:
    data = json.load(f)

for k, v in data.items():
    print(f"\n=== {k}: {v['title']} (Duration: {v['duration']}s) ===")
    for c in v.get('chapters', []):
        print(f"  {c['start_time']}s ({c['start_time']//60}:{c['start_time']%60:02d}) - {c['title']}")
