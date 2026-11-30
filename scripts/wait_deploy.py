import urllib.request
import json
import time

url = "https://api.github.com/repos/lucafiorilloaudio-gif/cinema-storyboard-lab/actions/runs?per_page=3"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})

for i in range(15):
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.load(resp)
            runs = data.get("workflow_runs", [])
            if runs:
                latest = runs[0]
                status = latest["status"]
                conclusion = latest.get("conclusion")
                print(f"[{i+1}/15] Run #{latest['run_number']}: status={status}, conclusion={conclusion}")
                if status == "completed":
                    print(f"Done! Conclusion: {conclusion}")
                    break
    except Exception as e:
        print("Error:", e)
    time.sleep(8)
