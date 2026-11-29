import urllib.request
import json
import time

url = "https://api.github.com/repos/lucafiorilloaudio-gif/cinema-storyboard-lab/actions/runs?per_page=3"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})

for i in range(12):
    try:
        with urllib.request.urlopen(req) as resp:
            data = json.load(resp)
            runs = data.get("workflow_runs", [])
            if runs:
                latest = runs[0]
                status = latest["status"]
                conclusion = latest.get("conclusion")
                msg = latest["head_commit"]["message"].split("\n")[0]
                print(f"[{i+1}/12] Run #{latest['run_number']} ({msg[:30]}): status={status}, conclusion={conclusion}")
                if status == "completed":
                    print(f"Workflow Finished! Result: {conclusion}")
                    break
    except Exception as err:
        print(f"Request error: {err}")
    time.sleep(10)
