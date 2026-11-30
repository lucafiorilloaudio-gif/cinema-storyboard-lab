import urllib.request
import json

url = "https://api.github.com/repos/lucafiorilloaudio-gif/cinema-storyboard-lab/actions/runs?per_page=3"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
try:
    with urllib.request.urlopen(req) as resp:
        data = json.load(resp)
        runs = data.get("workflow_runs", [])
        for r in runs:
            msg = r["head_commit"]["message"].split("\n")[0]
            print(f"Run #{r['run_number']} - {r['name']}: status={r['status']}, conclusion={r.get('conclusion')} ({msg})")
except Exception as e:
    print("Error:", e)
