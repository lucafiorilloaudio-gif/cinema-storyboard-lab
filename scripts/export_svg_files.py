import os
import sys

# import make_svgs
sys.path.append(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts')
import make_svgs

svgs = [
    make_svgs.svg_sb01, make_svgs.svg_sb02, make_svgs.svg_sb03, make_svgs.svg_sb04,
    make_svgs.svg_sb05, make_svgs.svg_sb06, make_svgs.svg_sb07, make_svgs.svg_sb08,
    make_svgs.svg_sb09, make_svgs.svg_sb10, make_svgs.svg_sb11, make_svgs.svg_sb12
]

out_dir = r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\public\storyboards'
os.makedirs(out_dir, exist_ok=True)

for i, raw in enumerate(svgs, 1):
    clean = raw.replace('className="w-full h-full object-cover select-none"', 'xmlns="http://www.w3.org/2000/svg" width="800" height="450"')
    fname = f'SB-{i:02d}.svg'
    with open(os.path.join(out_dir, fname), 'w', encoding='utf-8') as f:
        f.write(clean)
    print(f'Wrote {fname}')

print("All standalone SVGs written!")
