import json
import yt_dlp
from youtube_transcript_api import YouTubeTranscriptApi

video_ids = [
    'VdOj0rIRt-w',
    'r33iwr0nrjU',
    '-LS07K5Yg2o',
    'rp9WLc3vGns',
    'zBWP7z1SbY0'
]

results = []

ydl_opts = {
    'quiet': True,
    'no_warnings': True,
    'skip_download': True,
}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    for vid in video_ids:
        url = f'https://www.youtube.com/watch?v={vid}'
        print(f'Fetching metadata for {vid}...')
        try:
            info = ydl.extract_info(url, download=False)
            title = info.get('title')
            channel = info.get('uploader')
            duration = info.get('duration')
            desc = info.get('description', '')[:500]
            print(f'  Title: {title}')
            print(f'  Channel: {channel} ({duration}s)')
            
            # Transcript
            transcript_text = ""
            try:
                transcript_list = YouTubeTranscriptApi.get_transcript(vid, languages=['it', 'en'])
                transcript_text = " ".join([t['text'] for t in transcript_list])
                print(f'  Transcript length: {len(transcript_text)} chars')
            except Exception as te:
                print(f'  Transcript error: {te}')
                
            results.append({
                'id': vid,
                'title': title,
                'channel': channel,
                'duration': duration,
                'description': desc,
                'transcript': transcript_text[:4000] # store summary
            })
        except Exception as e:
            print(f'  Error: {e}')

with open(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\video_info.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print('Saved video_info.json')
