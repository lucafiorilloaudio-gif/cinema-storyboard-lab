import urllib.request

urls = [
    ("Homepage", "https://lucafiorilloaudio-gif.github.io/cinema-storyboard-lab/"),
    ("Autumn Rust LUT", "https://lucafiorilloaudio-gif.github.io/cinema-storyboard-lab/luts/Autumn_Rust_SLog3_to_Rec709.cube"),
    ("Nolan Cinematic LUT", "https://lucafiorilloaudio-gif.github.io/cinema-storyboard-lab/luts/Nolan_Cinematic_SLog3_to_Rec709.cube")
]

for label, u in urls:
    try:
        req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as resp:
            data = resp.read()
            first_line = data[:80].decode("utf-8", errors="ignore").split("\n")[0]
            print(f"[{label}] Status: {resp.status} | Size: {len(data)} bytes | Header: {first_line}")
    except Exception as e:
        print(f"[{label}] Error: {e}")
