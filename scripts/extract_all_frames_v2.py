import yt_dlp
import cv2
import os
import json

video_configs = [
    {
        'id': 'VdOj0rIRt-w',
        'prefix': 'mov',
        'name': '12 Movimenti di Camera da Vero Filmmaker',
        'author': 'Gianmarco Capri',
        'timestamps': [
            (50, '01_static_shot', "Inquadratura Fissa (Static Shot)", "Camera immobile su treppiede. Lascia che sia il soggetto o l'azione a muoversi. Dà stabilità, eleganza e controllo."),
            (120, '02_pan_shot', "Panoramica Orizzontale (Pan)", "Rotazione della camera sul proprio asse da sinistra a destra o viceversa. Segue un movimento o rivela un ambiente."),
            (185, '03_tilt_shot', "Panoramica Verticale (Tilt)", "Inclinazione della camera dal basso verso l'alto (Tilt-Up per imponenza) o dall'alto al basso (Tilt-Down per scoprire dettagli)."),
            (230, '04_push_in', "Il Push-In (Carrellata Avanti)", "La camera avanza fisicamente verso il soggetto. Aumenta l'intimità, la tensione psicologica o focalizza l'attenzione su un'emozione."),
            (285, '05_pull_out', "Il Pull-Out (Carrellata Indietro)", "La camera si allontana dal soggetto. Rivela il contesto circostante, crea distacco, isolamento o sorpresa."),
            (355, '06_zoom_shot', "Lo Zoom Ottico (18-135mm)", "Modifica della lunghezza focale senza muovere la camera. Cambia la compressione dello sfondo; usato con parsimonia o per effetto vintage/tensione."),
            (435, '07_tracking_shot', "Tracking Shot (Inseguimento)", "La camera segue il soggetto in movimento (di lato, davanti o dietro), mantenendo la stessa velocità e distanza."),
            (500, '08_arc_shot', "Arc Shot (Orbita Parziale o 360°)", "La camera ruota attorno al soggetto creando un forte effetto di parallasse tra primo piano e sfondo. Esprime rivelazione ed epicità."),
            (560, '09_boom_crane', "Boom / Jib / Crane (Elevazione)", "Movimento verticale della camera nello spazio (su/giù). Ottimo con gimbal o drone per reveal monumentali."),
            (635, '10_handheld', "Camera a Mano (Organic Handheld)", "Camera impugnata a mano per un senso di realismo, documentario, urgenza o presenza fisica nella scena (verité)."),
            (700, '11_dolly_zoom', "Dolly Zoom (Effetto Vertigo)", "Carrellata in avanti combinata con zoom indietro simultaneo (o viceversa). Lo sfondo cambia scala mentre il soggetto rimane uguale."),
            (750, '12_roll_shot', "Il Roll (Rotazione sull'Asse)", "Rotazione della camera attorno all'asse orizzontale. Crea disorientamento, vertigine e ribaltamento psicologico.")
        ]
    },
    {
        'id': '-LS07K5Yg2o',
        'prefix': 'inq',
        'name': '12 Inquadrature Fondamentali da Pro',
        'author': 'Gianmarco Capri',
        'timestamps': [
            (85, '01_campo_lungo', "Campo Lungo (Wide Shot / EWS)", "Mostra l'intero ambiente e stabilisce la scena (establishing shot). Il soggetto è piccolo rispetto al paesaggio."),
            (125, '02_figura_intera', "Figura Intera (Long Shot)", "Il soggetto è inquadrato dalla testa ai piedi. Mostra postura, abbigliamento e relazione con lo spazio circostante."),
            (160, '03_piano_americano', "Piano Americano (Cowboy Shot)", "Inquadratura dal ginocchio in su. Nata nei film western per mostrare la fondina, ottima per conversazioni dinamiche."),
            (195, '04_mezza_figura', "Mezza Figura (Medium Shot)", "Inquadratura dalla vita in su. È il taglio più comune nei dialoghi: unisce l'espressività del volto ai gesti delle mani."),
            (235, '05_primo_piano', "Primo Piano (Close-Up)", "Dalle spalle alla sommità del capo. Focalizza l'attenzione sull'emotività, sullo sguardo e sulle micro-espressioni."),
            (285, '06_dettaglio_macro', "Dettaglio / Particolare (Extreme Close-Up)", "Isola un elemento minuscolo: gli occhi, la bocca, un dito che sfiora un oggetto. Aumenta la tensione drammatica."),
            (325, '07_shot_alto', "Inquadratura dall'Alto (High Angle)", "La camera guarda il soggetto dall'alto. Rende il personaggio vulnerabile, debole, schiacciato o isolato."),
            (350, '08_shot_basso', "Inquadratura dal Basso (Low Angle)", "La camera guarda il soggetto dal basso. Rende la figura imponente, minacciosa, eroica o dominante."),
            (380, '09_dutch_angle', "Dutch Angle (Camera Inclinata)", "L'orizzonte è inclinato rispetto alla linea della camera. Comunica instabilità, paranoia, follia o pericolo imminente."),
            (415, '10_quinta_spalle', "Quinta di Spalle / Over-The-Shoulder", "La spalla di un personaggio fa da cornice in primo piano sfocato mentre guarda l'interlocutore o la scena."),
            (440, '11_pov', "Punto di Vista Soggettivo (POV)", "La camera diventa gli occhi del personaggio: vediamo esattamente ciò che lui vede, aumentando l'immedesimazione."),
            (460, '12_cut_away', "Cut Away (Inserto)", "Inquadratura di un elemento esterno alla scena principale. Serve per dare ritmo, ritmo narrativo o mascherare tagli di montaggio."),
            (620, '13_regola_180', "La Regola dei 180° (Asse dell'Azione)", "Linea immaginaria tra due personaggi: la camera deve rimanere sempre sullo stesso lato per non disorientare lo sguardo."),
            (680, '14_regola_45', "La Regola dei 45°", "Nel cambio di inquadratura su uno stesso soggetto, varia l'angolo di almeno 45° o la focale per evitare il jump cut.")
        ]
    },
    {
        'id': 'rp9WLc3vGns',
        'prefix': 'regole',
        'name': '10 Regole per Inquadrature da Cinema',
        'author': 'Gianmarco Capri',
        'timestamps': [
            (48, '01_aspect_ratio', "1. Aspect Ratio Cinematografico", "Il formato panoramico (2.39:1 Cinemascope o 2.00:1) allarga la visione orizzontale e conferisce subito il look filmico."),
            (95, '02_regola_terzi', "2. Linee Guida e Regola dei Terzi", "Posiziona i soggetti sui punti di intersezione o usa le linee dell'architettura (leading lines) per guidare l'occhio."),
            (180, '03_equilibrio', "3. Equilibrio Visivo e Pesi", "Bilancia le masse visive nel quadro: un elemento grande a sinistra può essere bilanciato da un punto luce a destra."),
            (250, '04_forme_geometriche', "4. Forme Geometriche (Triangoli)", "I triangoli creano solidità e dinamismo visivo; gli archi creano cornici naturali che concentrano l'attenzione."),
            (330, '05_spazio_vuoto', "5. Negative Space (Spazio Vuoto)", "Lascia ampie porzioni di cielo, parete o buio intorno al soggetto per comunicare solitudine, attesa o immensità."),
            (400, '06_spazio_pieno', "6. Spazio Pieno e Densità", "Riempi il quadro con elementi in sovrapposizione per generare claustrofobia, intensità emotiva o caos urbano."),
            (470, '07_profondita_layering', "7. Profondità di Campo a 3 Livelli", "Componi sempre su tre piani distinti: Primo Piano (sfocato), Mezzo Piano (soggetto) e Sfondo. Trasforma il video 2D in 3D!"),
            (550, '08_altezza_camera', "8. Altezza della Camera e Psicologia", "All'altezza degli occhi è neutrale; all'altezza del petto o del bacino dà un senso più monumentale alla camminata."),
            (610, '09_colore_contrasto', "9. Contrasto Cromatico", "Usa colori complementari (arancione caldo della pelle vs ciano/blu petrolio dello sfondo - il celebre Teal & Orange)."),
            (655, '10_luce_ombre', "10. Luce Direzionale e Ombre", "Non illuminare mai frontalmente in modo piatto: usa la luce laterale a 45° per scolpire volumi, rughe e ombre cinematografiche.")
        ]
    },
    {
        'id': 'r33iwr0nrjU',
        'prefix': 'expo',
        'name': 'Esposizione Intuitiva per Filmmaker',
        'author': 'Never fStop',
        'timestamps': [
            (60, '01_water_glass', "L'Analogia del Bicchiere d'Acqua", "L'esposizione è come riempire un bicchiere: serve la giusta quantità di luce (acqua). Troppa = bruciato; troppo poca = scuro."),
            (85, '02_triangolo_expo', "Il Triangolo dell'Esposizione", "L'interazione perfetta tra Diaframma (f-stop), Tempo di scatto (Shutter) e Sensibilità (ISO)."),
            (160, '03_diaframma_bokeh', "Diaframma (Aperture) & Profondità", "F/3.5-5.6 sul 18-135mm: regola quanta luce entra e controlla lo sfocato (bokeh) isolando il soggetto dallo sfondo."),
            (290, '04_shutter_180', "Otturatore & Regola dei 180°", "Shutter speed impostato sempre al doppio del frame rate (1/50s a 24fps) per ottenere il motion blur fluido del cinema."),
            (340, '05_iso_dual_base', "ISO & Rumore del Sensore", "Sulla Sony a6700 in S-Log3: usa ISO 800 per esterni giorno e ISO 2500 per la notte per avere il nero più pulito possibile."),
            (500, '06_combinazione_set', "Bilanciamento sul Set con Filtri ND", "Come usare i filtri ND (filetto 55mm) per mantenere diaframma e shutter cinematografici sotto la luce del sole.")
        ]
    },
    {
        'id': 'zBWP7z1SbY0',
        'prefix': 'vln',
        'name': 'I 7 Strumenti Visivi dei Grandi Registi (Blade Runner 2049)',
        'author': 'genery',
        'timestamps': [
            (35, '01_blade_runner_master', "Composizione Epica: Blade Runner 2049", "Analisi del celebre fotogramma monumentale di Denis Villeneuve e Roger Deakins nel deserto arancione."),
            (95, '02_focal_point', "1. Focal Point & Terzi", "Il punto focale attrae l'occhio umano nel primo secondo di visione. Posizionalo sempre con intenzione registica."),
            (145, '03_leading_lines', "2. Leading Lines (Linee di Fuga)", "Linee diagonali o prospettiche che partono dagli angoli del quadro e convergono direttamente verso il soggetto."),
            (200, '04_negative_space', "3. Negative Space & Headroom", "Spazio negativo controllato che enfatizza la scala monumentale del paesaggio rispetto alla fragilità umana."),
            (250, '05_symmetry_balance', "4. Simmetria & Bilanciamento", "Composizione centrale che dona solennità, ordine e tensione geometrica alla Christopher Nolan."),
            (300, '06_frame_in_frame', "5. Frame within a Frame", "Incorniciare il soggetto attraverso porte, finestre, archi o fessure di roccia per guidare lo sguardo."),
            (350, '07_layering_depth', "6. Layering e Profondità (3 Piani)", "Disporre elementi in Foreground, Midground e Background per eliminare la bidimensionalità del sensore."),
            (430, '08_seven_tools_unified', "7. I 7 Strumenti Unificati nello Shot", "La combinazione di tutti i principi in un unico fotogramma cinematografico potente ed eterno.")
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
    
    print(f"\n==========================================")
    print(f"Processing: {cfg['name']} ({vid})")
    
    ydl_opts = {
        'format': 'bestvideo[height<=720][ext=mp4]/bestvideo[height<=480][ext=mp4]/bestvideo',
        'outtmpl': tmp_file,
        'quiet': True,
        'no_warnings': True,
        'overwrites': False
    }
    
    if not os.path.exists(tmp_file):
        print(f"Downloading stream to {tmp_file}...")
        try:
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                ydl.download([url])
        except Exception as e:
            print(f"Download error: {e}")
            continue
    else:
        print(f"Using cached video: {tmp_file}")
        
    if os.path.exists(tmp_file):
        cap = cv2.VideoCapture(tmp_file)
        fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
        total_frames = cap.get(cv2.CAP_PROP_FRAME_COUNT)
        duration = total_frames / fps
        print(f"Video ready. FPS: {fps:.2f}, Duration: {duration:.1f}s")
        
        for sec, name, title, desc in cfg['timestamps']:
            frame_num = int(sec * fps)
            if frame_num >= total_frames:
                frame_num = int(total_frames - 5)
            cap.set(cv2.CAP_PROP_POS_FRAMES, frame_num)
            ret, frame = cap.read()
            if ret:
                fname = f'{prefix}_{name}.jpg'
                dest_path = os.path.join(out_dir, fname)
                cv2.imwrite(dest_path, frame, [cv2.IMWRITE_JPEG_QUALITY, 88])
                print(f"  [OK] Frame at {sec}s -> {fname}")
                manifest.append({
                    'id': f'{prefix.upper()}-{name}',
                    'title': title,
                    'desc': desc,
                    'file': f'/cinema-storyboard-lab/images/yt_frames/{fname}',
                    'video_id': vid,
                    'video_title': cfg['name'],
                    'video_author': cfg['author'],
                    'timestamp_sec': sec,
                    'category': prefix
                })
            else:
                print(f"  [FAIL] Could not read frame at {sec}s")
        cap.release()

manifest_path = r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\yt_manifest.json'
with open(manifest_path, 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(f"\nSUCCESS! Total screenshots extracted and indexed: {len(manifest)}")
