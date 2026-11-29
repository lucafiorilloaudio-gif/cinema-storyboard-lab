import yt_dlp
import json

video_ids = [
    ('VdOj0rIRt-w', '12_movimenti_camera'),
    ('r33iwr0nrjU', 'esposizione_intuitiva'),
    ('-LS07K5Yg2o', '12_inquadrature_fondamentali'),
    ('rp9WLc3vGns', '10_regole_cinema'),
    ('zBWP7z1SbY0', 'why_videos_dont_look_like_movies')
]

ydl_opts = {
    'quiet': True,
    'no_warnings': True,
}

all_details = {}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    for vid, slug in video_ids:
        url = f'https://www.youtube.com/watch?v={vid}'
        print(f'Fetching {slug} ({vid})...')
        info = ydl.extract_info(url, download=False)
        chapters = info.get('chapters') or []
        print(f'  Title: {info.get("title")}')
        print(f'  Chapters ({len(chapters)}):')
        for c in chapters:
            print(f'    [{int(c["start_time"])}s - {int(c["end_time"])}s] {c["title"]}')
        all_details[vid] = {
            'slug': slug,
            'title': info.get('title'),
            'uploader': info.get('uploader'),
            'duration': info.get('duration'),
            'description': info.get('description'),
            'chapters': chapters
        }

with open(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\all_video_details.json', 'w', encoding='utf-8') as f:
    json.dump(all_details, f, ensure_ascii=False, indent=2)

print('Done!')
