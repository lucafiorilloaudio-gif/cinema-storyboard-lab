import yt_dlp
import cv2
import os

video_configs = [
    {
        'id': 'VdOj0rIRt-w',
        'prefix': 'mov',
        'name': '12 Movimenti di Camera',
        'timestamps': [
            (50, 'static_shot', "1. Inquadratura Fissa (Static Shot)"),
            (120, 'pan_shot', "2. Panoramica Orizzontale (Pan)"),
            (180, 'tilt_shot', "3. Panoramica Verticale (Tilt)"),
            (225, 'push_in', "4. Il Push-In (Carrellata Avanti)"),
            (285, 'pull_out', "5. Il Pull-Out (Carrellata Indietro)"),
            (360, 'zoom_shot', "6. Lo Zoom Ottico"),
            (430, 'tracking_shot', "7. Tracking Shot (Inseguimento)"),
            (500, 'arc_shot', "8. Arc Shot (Rotazione Orbitale)"),
            (560, 'boom_jib_crane', "9. Boom, Jib & Crane (Elevazione)"),
            (630, 'handheld_organic', "10. Camera a Mano Organica"),
            (695, 'dolly_zoom', "11. Il Dolly Zoom (Effetto Vertigo)"),
            (750, 'roll_shot', "12. Il Rollio della Camera (Roll)")
        ]
    },
    {
        'id': '-LS07K5Yg2o',
        'prefix': 'inq',
        'name': '12 Inquadrature Fondamentali',
        'timestamps': [
            (85, 'campo_lungo', "Campo Lungo (Wide Shot)"),
            (125, 'figura_intera', "Figura Intera (Long Shot)"),
            (160, 'piano_americano', "Piano Americano (Cowboy Shot)"),
            (195, 'mezza_figura', "Mezza Figura (Medium Shot)"),
            (235, 'primo_piano', "Primo Piano (Close Up)"),
            (285, 'dettaglio_macro', "Dettaglio / Particolare (Extreme Close Up)"),
            (325, 'shot_dall_alto', "Inquadratura dall'Alto (High Angle)"),
            (350, 'shot_dal_basso', "Inquadratura dal Basso (Low Angle)"),
            (380, 'dutch_angle', "Dutch Angle (Camera Inclinata)"),
            (415, 'quinta_spalle_ots', "Quinta di Spalle (Over The Shoulder)"),
            (440, 'punto_di_vista_pov', "Punto di Vista (POV)"),
            (460, 'cut_away_insert', "Cut Away (Inserto Narrativo)"),
            (620, 'regola_180_gradi', "Regola dei 180° (Asse dell'Azione)"),
            (680, 'regola_45_gradi', "Regola dei 45° (Cambio di Asse)")
        ]
    },
    {
        'id': 'rp9WLc3vGns',
        'prefix': 'regole',
        'name': '10 Regole Cinema',
        'timestamps': [
            (48, 'aspect_ratio', "1. Aspect Ratio (2.39:1 Cinemascope)"),
            (95, 'regola_terzi_punti_forza', "2. Linee Guida e Regola dei Terzi"),
            (180, 'equilibrio_pesi', "3. Equilibrio Visivo e Pesi"),
            (250, 'forme_geometriche', "4. Forme Geometriche e Triangoli"),
            (330, 'negative_space', "5. Spazio Vuoto (Negative Space)"),
            (400, 'spazio_pieno_densita', "6. Spazio Pieno e Densità Visiva"),
            (470, 'profondita_3_livelli', "7. Profondità di Campo a 3 Livelli"),
            (550, 'altezza_camera_psicologia', "8. Altezza della Camera"),
            (610, 'teoria_colore_contrasto', "9. Contrasto di Colore Complementare"),
            (655, 'luce_direzionale_chiaroscuro', "10. Luce Direzionale e Ombre")
        ]
    },
    {
        'id': 'r33iwr0nrjU',
        'prefix': 'expo',
        'name': 'Esposizione Intuitiva',
        'timestamps': [
            (60, 'water_glass_analogy', "L'Analogia del Bicchiere d'Acqua"),
            (85, 'exposure_triangle', "Il Triangolo dell'Esposizione"),
            (160, 'aperture_depth_of_field', "Diaframma (Aperture) & Bokeh"),
            (290, 'shutter_motion_blur', "Otturatore (Shutter Speed) & 180°"),
            (340, 'iso_sensor_noise', "Sensibilità ISO & Base ISO a 2500"),
            (500, 'real_world_balance', "Combinazione dei Parametri sul Set")
        ]
    },
    {
        'id': 'zBWP7z1SbY0',
        'prefix': 'villeneuve',
        'name': 'Why Videos Look Like Movies',
        'timestamps': [
            (35, 'blade_runner_composition', "Composizione Epica: Blade Runner 2049"),
            (100, 'focal_point_anchor', "Focal Point & Ancoraggio Visivo"),
            (145, 'leading_lines_perspective', "Leading Lines (Linee di Fuga)"),
            (200, 'negative_space_scale', "Negative Space & Contrasto di Scala"),
            (250, 'symmetry_balance', "Simmetria & Bilanciamento"),
            (300, 'frame_within_frame', "Frame within a Frame (Cornice nella Cornice)"),
            (350, 'layering_depth', "Layering: Primo Piano, Mezzo e Sfondo"),
            (420, 'seven_tools_unified', "I 7 Strumenti Visivi Unificati")
        ]
    }
]

out_dir = r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\public\images\yt_frames'
os.makedirs(out_dir, exist_ok=True)
tmp_dir = r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\tmp_vids'
os.makedirs(tmp_dir, exist_ok=True)

manifest = []

for cfg in video_configs:
    vid = cfg['id']
    prefix = cfg['prefix']
    url = f'https://www.youtube.com/watch?v={vid}'
    tmp_file = os.path.join(tmp_dir, f'{prefix}.mp4')
    
    print(f"\nProcessing {cfg['name']} ({vid})...")
    
    # Download lowest reasonable resolution mp4 (e.g. 360p or 480p) for fast download
    ydl_opts = {
        'format': 'best[height<=480][ext=mp4]/bestvideo[height<=480]+bestaudio/best[height<=480]',
        'outtmpl': tmp_file,
        'quiet': True,
        'no_warnings': True,
        'overwrites': False
    }
    
    if not os.path.exists(tmp_file):
        print(f"  Downloading video to {tmp_file}...")
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([url])
    else:
        print(f"  Video already exists at {tmp_file}")
        
    # Open with OpenCV and extract frames
    if os.path.exists(tmp_file):
        cap = cv2.VideoCapture(tmp_file)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        print(f"  Video opened. FPS: {fps}")
        
        for sec, name, label in cfg['timestamps']:
            frame_num = int(sec * fps)
            cap.set(cv2.CAP_PROP_POS_FRAMES, frame_num)
            ret, frame = cap.read()
            if ret:
                fname = f'{prefix}_{name}.jpg'
                dest_path = os.path.join(out_dir, fname)
                cv2.imwrite(dest_path, frame, [cv2.IMWRITE_JPEG_QUALITY, 88])
                print(f"    Saved frame at {sec}s -> {fname}")
                manifest.append({
                    'file': f'/cinema-storyboard-lab/images/yt_frames/{fname}',
                    'video_id': vid,
                    'video_title': cfg['name'],
                    'label': label,
                    'timestamp_sec': sec,
                    'category': prefix
                })
            else:
                print(f"    Failed to grab frame at {sec}s")
        cap.release()

with open(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\yt_manifest.json', 'w', encoding='utf-8') as f:
    import json
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"\nExtracted {len(manifest)} frames successfully!")
