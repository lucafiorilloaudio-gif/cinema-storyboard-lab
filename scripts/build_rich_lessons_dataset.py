import json
import os

manifest_path = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\yt_manifest.json"
output_path = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\cinemaLessons.js"

with open(manifest_path, 'r', encoding='utf-8') as f:
    raw_manifest = json.load(f)

# Tailored educational data for each item
DETAILED_META = {
    # 12 MOVIMENTI (Gianmarco Capri)
    "MOV-01_static_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "18mm o 35mm (Equiv. 27mm / 52mm)",
        "aperture": "F/3.5 - F/4.0",
        "iso": "ISO 800 (giorno) / ISO 2500 (notte)",
        "shutter": "1/50 sec (a 24fps)",
        "movement": "Statico assoluto su treppiede o appoggio stabile",
        "sony18135Guide": "Blocca la ghiera del 18-135mm su 18mm per ambienti maestosi o 35mm per prospettiva naturale. Disattiva la SteadyShot Attiva se sei su treppiede per evitare micro-assestamenti del sensore.",
        "droneGuide": "DJI Mini 5 Pro in hovering fisso (Position Hold) controvento. Lascia che siano le nuvole o i veicoli a muoversi.",
        "directorNote": "Nolan ed Ozu: la staticità trasmette sicurezza, autorità o fredda osservazione. Più il soggetto è caotico o emotivo, più la camera fissa amplifica la potenza drammatica.",
        "theory": "Nessun movimento di camera. L'attenzione dello spettatore è al 100% sull'azione interna al quadro (blocking degli attori, luce, elementi naturali)."
    },
    "MOV-02_pan_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "24mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800",
        "shutter": "1/50 sec (obbligatorio per motion blur fluido)",
        "movement": "Panoramica Orizzontale (Pan da Sinistra a Destra o viceversa)",
        "sony18135Guide": "Usa una testa fluida o impugna la a6700 con entrambe le mani tenendo i gomiti stretti al busto. Ruota solo il tronco a velocità costante. Con la stabilizzazione OSS della lente + IBIS, il pan risulterà setoso.",
        "droneGuide": "Yaw lentissimo impostato in modalità CINE (EXP yaw ridotto al minimo nelle impostazioni guadagni del radiocomando DJI).",
        "directorNote": "Usa la panoramica per 'rivelare' qualcosa: parti da un dettaglio e finisci su un elemento narrativo inaspettato (Relevation Pan), oppure segui un personaggio che cammina.",
        "theory": "La camera ruota sul proprio asse orizzontale. Se accelerata a fine inquadratura crea il celebre 'Whip Pan' per transizioni di montaggio invisibili."
    },
    "MOV-03_tilt_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "18mm (Massima ampiezza)",
        "aperture": "F/3.5",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Panoramica Verticale (Tilt Up o Tilt Down)",
        "sony18135Guide": "A 18mm l'escursione verticale cattura sia il terreno che la vetta alpina o la volta di una cattedrale. Inizia dal basso (scarpe o terra) e sali lentamente verso il cielo.",
        "droneGuide": "Inclinazione gimbal da 0° (orizzontale) a -90° (Top-Down nadirale) mentre il drone sale di quota verticalmente.",
        "directorNote": "Tilt-Up: conferisce monumentalità, potere, timore reverenziale (la Presolana, una torre antica). Tilt-Down: rivela debolezza, sottomissione o scopre un oggetto nascosto a terra.",
        "theory": "Rotazione sull'asse verticale. Guida l'occhio dello spettatore dall'immediato all'infinito."
    },
    "MOV-04_push_in": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "35mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800 o 2500",
        "shutter": "1/50 sec",
        "movement": "Carrellata ottica/fisica in avanti (Slow Push-In)",
        "sony18135Guide": "Focale consigliata 35mm. Fai il 'passo ninja' camminando in avanti tallone-punta. Attiva SteadyShot 'Attivo' nella a6700: il leggero crop 1.1x compensa totalmente i passi.",
        "droneGuide": "DJI Mini 5 Pro in volo rettilineo frontale a bassa velocità (2 m/s) verso il soggetto fermo sul crinale.",
        "directorNote": "Denis Villeneuve (Arrival, Dune): il Push-In lento segnala che il personaggio sta prendendo una decisione cruciale o che un pericolo imminente si avvicina.",
        "theory": "La camera si avvicina fisicamente al soggetto, aumentando il legame empatico e la claustrofobia emotiva."
    },
    "MOV-05_pull_out": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "24mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Carrellata indietro (Pull-Out / Reveal)",
        "sony18135Guide": "Inizia vicino al soggetto e indietreggia lentamente con passi controllati, allargando gradualmente lo sfondo visibile.",
        "droneGuide": "Retromarcia in salita (Dronie manuale): parte dal mezzo busto del soggetto e si allontana svelando l'intero lago o la valle seriana.",
        "directorNote": "Isolamento, abbandono, solitudine o conclusione di un capitolo. Nolan usa spesso il pull-out a fine scena per lasciare il protagonista solo col suo destino.",
        "theory": "Allontanamento fisico dal soggetto per contestualizzarlo nel mondo che lo circonda o mostrare la sua vulnerabilità."
    },
    "MOV-06_zoom_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "Escursione completa da 18mm a 135mm",
        "aperture": "F/3.5 che scala gradualmente a F/5.6",
        "iso": "ISO 800 (con ND) o ISO 2500",
        "shutter": "1/50 sec",
        "movement": "Zoom Ottico Continuo (senza muovere il corpo camera)",
        "sony18135Guide": "Sfrutta l'ampia escursione del tuo Sony 18-135mm! Ruota la ghiera dello zoom con una pressione lenta e costante. NOTA: l'apertura varia da F/3.5 a F/5.6, quindi imposta l'esposizione calcolando F/5.6 a fine zoom.",
        "droneGuide": "Sul Mini 5 Pro usa lo zoom digitale 2x senza perdita a 4K per ricalibrare l'inquadratura senza volare più vicino alle pareti rocciose.",
        "directorNote": "Usalo per effetto documentaristico o thriller vintage anni '70 (alla Tarantino o Kubrick in Barry Lyndon) per attirare lo sguardo su un dettaglio.",
        "theory": "Modifica ottica della lunghezza focale senza spostamento del punto di vista. Cambia l'angolo di campo e la compressione prospettica."
    },
    "MOV-07_tracking_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "28mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Inseguimento Parallelo / Laterale o alle spalle",
        "sony18135Guide": "Cammina di lato o dietro al soggetto mantenendo costante la distanza di 2-3 metri. Grazie all'AF con riconoscimento IA dei soggetti umani della a6700, la messa a fuoco sugli occhi è infallibile.",
        "droneGuide": "ActiveTrack 360° Parallelo: imposta il drone a 3-4 metri d'altezza e fagli seguire Sabrina mentre cammina lungo la riva del Lago d'Idro.",
        "directorNote": "Il tracking shot sincronizza il ritmo dello spettatore con quello del protagonista. Dà sensazione di viaggio, missione o dinamismo instancabile.",
        "theory": "La camera si muove parallelamente al soggetto in movimento, mantenendo la stessa distanza e creando parallasse sullo sfondo."
    },
    "MOV-08_arc_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "35mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800 o 2500",
        "shutter": "1/50 sec",
        "movement": "Orbita ad arco / Movimento circolare attorno al soggetto",
        "sony18135Guide": "Cammina a compasso attorno al soggetto mantenendo l'asse al centro del mirino. A 50mm lo sfondo ruoterà rapidamente creando una sensazione di vertigine e dinamismo spettacolare.",
        "droneGuide": "Modalità QuickShot / MasterShot Orbita (Point of Interest) attorno alla croce del crinale o al soggetto in vetta.",
        "directorNote": "Michael Bay e Christopher Nolan: il momento dell'epifania, della rivelazione o del climax emotivo in cui il tempo sembra fermarsi mentre il mondo ruota attorno a noi.",
        "theory": "La camera descrive una traiettoria semicircolare o circolare a 360° attorno al soggetto, massimizzando l'effetto parallasse tra primo piano e sfondo."
    },
    "MOV-09_boom_crane": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "18mm (Grandangolo)",
        "aperture": "F/3.5",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Elevazione verticale (Boom Up / Crane Shot)",
        "sony18135Guide": "Parti con la Sony a6700 a filo pavimento o su un monopiede basso e sollevala con le braccia distese sopra la testa fino a 2.5 metri di altezza.",
        "droneGuide": "Decollo verticale controllato del Mini 5 Pro da 1 metro da terra fino a 30 metri per svelare l'orizzonte dietro le creste montane.",
        "directorNote": "Reveal maestoso. Fa percepire le dimensioni reali della location passando da un dettaglio a terra all'immensità del paesaggio.",
        "theory": "Movimento fisico verticale di salita o discesa dell'intero asse della camera nello spazio tridimensionale."
    },
    "MOV-10_handheld": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "35mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Camera a Spalla / A mano libera organica (Handheld)",
        "sony18135Guide": "Regola l'impugnatura con cinghia tesa al collo per creare un terzo punto di contatto. Imposta SteadyShot su 'Standard' (non 'Attivo') per conservare un leggero respiro umano naturale senza scatti.",
        "droneGuide": "Non applicabile al drone (il gimbal stabilizza tutto); per simulare l'impatto 'cinema verité' muovi la camera a mano a terra.",
        "directorNote": "Paul Greengrass (Bourne) e Christopher Nolan (Dunkirk): trasmette urgenza, tensione, verosimiglianza documentaristica e pericolo imminente.",
        "theory": "La camera è retta direttamente dall'operatore. Il micro-movimento organico comunica che la scena è reale, non artificiale."
    },
    "MOV-11_dolly_zoom": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "Transizione da 18mm a 70mm mentre ci si allontana",
        "aperture": "F/4.5 (intermedia)",
        "iso": "ISO 800 o 2500",
        "shutter": "1/50 sec",
        "movement": "Effetto Vertigo (Dolly Zoom: Carrello avanti + Zoom indietro o viceversa)",
        "sony18135Guide": "IL SEGRETO COL TUO 18-135mm: Cammina fisicamente in avanti verso il soggetto mentre ruoti contemporaneamente la ghiera dello zoom all'indietro (da 70mm verso 18mm), mantenendo le dimensioni del viso identiche!",
        "droneGuide": "Retrocessione in volo rettilineo mentre si applica uno zoom digitale in post-produzione (oppure volo in avanti con zoom digitale inverso).",
        "directorNote": "Hitchcock (La donna che visse due volte), Spielberg (Lo Squalo): sensazione di shock psicologico devastante, quando crolla una certezza.",
        "theory": "L'illusione ottica fa rimanere il soggetto delle stesse dimensioni mentre lo sfondo si dilata o si comprime a vista d'occhio."
    },
    "MOV-12_roll_shot": {
        "category": "movimenti",
        "categoryLabel": "12 Movimenti di Camera",
        "focal": "18mm",
        "aperture": "F/3.5",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Rotazione completa o inclinazione sull'asse dell'ottica (Roll)",
        "sony18135Guide": "Ruota fisicamente il corpo della a6700 di 90° o 180° lungo l'asse dell'obiettivo mentre miri a un corridoio o a una strada.",
        "droneGuide": "Mini 5 Pro: rotazione rapida o transizione verticale/orizzontale gimbal per capovolgere il punto di vista.",
        "directorNote": "Disorientamento spaziale, perdita di gravità o follia (Inception di Nolan nel corridoio rotante).",
        "theory": "Rotazione della camera attorno al proprio asse Z (direzione di ripresa). Fa perdere i riferimenti dell'orizzonte allo spettatore."
    },

    # 14 INQUADRATURE FONDAMENTALI (Gianmarco Capri)
    "INQ-01_campo_lungo": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "18mm (Equiv. 27mm FF)",
        "aperture": "F/5.6 - F/8.0 (Massima nitidezza da bordo a bordo)",
        "iso": "ISO 800 con filtro ND8/ND16",
        "shutter": "1/50 sec",
        "movement": "Statico su treppiede o aereo con Mini 5 Pro",
        "sony18135Guide": "Gira la ghiera al minimo (18mm). Chiudi a F/5.6 o F/8 per avere tutto a fuoco dal primo piano all'infinito. Il soggetto è minuscolo nell'ambiente.",
        "droneGuide": "Volo a quota 50-80 metri sopra il crinale della Presolana per mostrare la figura umana inghiottita dalla roccia dolomitica.",
        "directorNote": "Denis Villeneuve (Dune): l'uomo è solo un punto nell'universo. Stabilisce la geografia e trasmette solitudine cosmica.",
        "theory": "Extreme Wide Shot / Campo Lunghissimo. L'ambiente domina completamente sul soggetto."
    },
    "INQ-02_figura_intera": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "28mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Statico o tracking lento",
        "sony18135Guide": "Imposta 35mm per non allungare le gambe con distorsioni grandangolari. Inquadra dalla testa ai piedi lasciando un filo di aria sopra la testa (headroom corretto).",
        "droneGuide": "Distanza 8-10 metri a mezza altezza per mostrare la figura intera che cammina lungo il sentiero.",
        "directorNote": "Mostra la postura, il modo di muoversi del personaggio e il suo rapporto immediato col terreno su cui poggia.",
        "theory": "Long Shot / Figura Intera. Il soggetto riempie l'altezza del quadro dalla testa ai piedi."
    },
    "INQ-03_piano_americano": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "35mm - 50mm",
        "aperture": "F/4.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o carrellata laterale",
        "sony18135Guide": "Focale 45-50mm. Taglia la figura appena sopra o appena sotto il ginocchio (MAI esattamente a metà dell'articolazione!).",
        "droneGuide": "Quota 3 metri con camera leggermente inclinata verso l'alto a figura parziale.",
        "directorNote": "Nato nei film western per mostrare la fondina della pistola. Perfetto per momenti di stallo, attesa o confronto tra due personaggi.",
        "theory": "Cowboy Shot / Piano Americano. Inquadra dalle ginocchia in su, bilanciando azione corporea e mimica facciale."
    },
    "INQ-04_mezza_figura": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "50mm (Equiv. 75mm)",
        "aperture": "F/4.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o leggero push-in",
        "sony18135Guide": "A 50mm sul 18-135mm hai la proporzione aurea per interviste o dialoghi. Taglio esatto alla vita o alla cintura.",
        "droneGuide": "Hovering a bassa quota a distanza ravvicinata durante un tramonto.",
        "directorNote": "L'inquadratura più usata nel cinema narrativo: equilibrio perfetto tra linguaggio del corpo (mani, spalle) ed espressione del volto.",
        "theory": "Medium Shot / Mezza Figura. Dalla vita in su. Rende naturale l'interazione umana."
    },
    "INQ-05_primo_piano": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "70mm - 100mm",
        "aperture": "F/5.0 - F/5.6",
        "iso": "ISO 2500 (per compensare F/5.6 in interni o luce crepuscolare)",
        "shutter": "1/50 sec",
        "movement": "Statico o micro handheld organico",
        "sony18135Guide": "ZOOM A 85mm: comprime lo sfondo e rende il viso naturale e snello. Per sfocare lo sfondo con F/5.6, allontana il soggetto dalla parete di almeno 3-4 metri!",
        "droneGuide": "Non raccomandato con drone per motivi di sicurezza e turbolenza d'aria sul viso.",
        "directorNote": "Ingresso nel mondo interiore del personaggio. L'iride, il battere delle ciglia e le labbra raccontano quello che le parole nascondono.",
        "theory": "Close-Up / Primo Piano. Dalle spalle in su. Massima intensità emotiva."
    },
    "INQ-06_dettaglio_macro": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "100mm - 135mm",
        "aperture": "F/5.6",
        "iso": "ISO 2500",
        "shutter": "1/50 sec",
        "movement": "Statico assoluto (anche il respiro dell'operatore sposta il fuoco)",
        "sony18135Guide": "Gira la ghiera al massimo (135mm) e avvicinati alla distanza minima di messa a fuoco (45cm). Inquadra un occhio, un tasto del Moog Subsequent 37 o una goccia d'acqua.",
        "droneGuide": "Non applicabile con drone.",
        "directorNote": "Sergio Leone e Nolan: crea tensione spasmodica prima dello sparo o della scoperta di un indizio determinante.",
        "theory": "Extreme Close-Up / Particolare / Macro. Isola una parte specifica del corpo o di un oggetto."
    },
    "INQ-07_shot_alto": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "18mm - 24mm",
        "aperture": "F/3.5 - F/4.0",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Camera più alta del soggetto, inclinata verso il basso",
        "sony18135Guide": "Posiziona la a6700 al di sopra della linea degli occhi del soggetto, inclinando l'obiettivo verso il basso.",
        "droneGuide": "Top-Down a 90° (God's Eye View) o angolo a 45° dall'alto verso il basso con il Mini 5 Pro.",
        "directorNote": "Sottomette psicologicamente il soggetto: lo fa apparire indifeso, piccolo, schiacciato dagli eventi o sotto giudizio divino.",
        "theory": "High Angle / Inquadratura dall'Alto. Riduce la statura del personaggio nella gerarchia dell'inquadratura."
    },
    "INQ-08_shot_basso": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "18mm",
        "aperture": "F/3.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Camera rasoterra, inclinata verso l'alto",
        "sony18135Guide": "Appoggia la a6700 a terra o all'altezza delle caviglie, inclina lo schermo LCD snodabile verso l'alto e guarda dentro il quadro. A 18mm la prospettiva slancia la figura.",
        "droneGuide": "Volo a pelo d'erba (1 metro da terra) che si avvicina e inclina il gimbal verso l'alto.",
        "directorNote": "Autorità, potere, minaccia o trionfo eroico (Oppenheimer, Batman di Nolan). Il personaggio domina l'inquadratura e lo spettatore.",
        "theory": "Low Angle / Inquadratura dal Basso. Amplifica l'altezza e l'impatto psicologico del soggetto."
    },
    "INQ-09_dutch_angle": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "24mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Camera ruotata di 15°-30° rispetto all'orizzonte",
        "sony18135Guide": "Inclina intenzionalmente il treppiede o la presa a mano libera disallineando la livella elettronica incorporata della a6700.",
        "droneGuide": "Manovra di scivolamento laterale con rollio controllato.",
        "directorNote": "Instabilità mentale, allucinazione, pericolo o mondo alla rovescia (Espressionismo tedesco, Nolan in Batman Begins).",
        "theory": "Dutch Angle / Angolo Olandese. La linea dell'orizzonte inclinata provoca disagio visivo subconscio nello spettatore."
    },
    "INQ-10_quinta_spalle": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "50mm - 70mm",
        "aperture": "F/4.5 - F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o leggero respiro handheld",
        "sony18135Guide": "Imposta 60mm. Posizionati dietro la spalla di una persona (che occuperà il primo piano sfocato a sinistra o destra) e metti a fuoco sul viso dell'interlocutore.",
        "droneGuide": "Tracking aereo dietro le spalle del camminatore che guarda verso il tramonto sul lago.",
        "directorNote": "Crea profondità spaziale tridimensionale (layering) e fa sentire lo spettatore testimone intimo della conversazione.",
        "theory": "Over-The-Shoulder (OTS) / Quinta di Spalle. Collega visivamente due soggetti nello stesso spazio geometrico."
    },
    "INQ-11_pov": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "24mm (Angolo di visuale più simile alla percezione umana)",
        "aperture": "F/3.5 - F/4.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Camera ad altezza occhi con movimenti realistici dello sguardo",
        "sony18135Guide": "Gira a 24mm all'altezza esatta degli occhi. Fai micro-pan e oscillazioni come se stessi guardando tu stesso attraverso gli occhi del protagonista.",
        "droneGuide": "Volo FPV-style morbido in avanti tra gli alberi a simulare il volo di un'aquila o lo sguardo di uno spirito montano.",
        "directorNote": "Identificazione totale con il personaggio. Lo spettatore scopre la scena nello stesso identico momento in cui la scopre il protagonista.",
        "theory": "Point of View (POV) / Soggettiva. La lente della camera diventa la retina del personaggio."
    },
    "INQ-12_cut_away": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "70mm - 135mm",
        "aperture": "F/5.0 - F/5.6",
        "iso": "ISO 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o micro dolly",
        "sony18135Guide": "Usa la parte tele del 18-135mm (85-135mm) per isolare un dettaglio dell'ambiente: un orologio che batte, una tazza fumante, una mappa piegata, le mani sul sintetizzatore Osmose.",
        "droneGuide": "Dettaglio aereo ravvicinato su una cascata o un campanile storico.",
        "directorNote": "Salva-vita in fase di montaggio per coprire tagli di battuta, e strumento narrativo per scandire il tempo o dare indizi simbolici.",
        "theory": "Cut-Away / Inserto. Stacco momentaneo dall'azione principale verso un elemento correlato nella scena."
    },
    "INQ-13_regola_180": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "35mm e 70mm a confronto",
        "aperture": "F/4.0 e F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Posizionamento delle telecamere sullo stesso lato dell'asse immaginario",
        "sony18135Guide": "Traccia una linea retta immaginaria tra i due soggetti. Posiziona la Sony a6700 sempre sullo stesso semicerchio (lato A). MAI scavalcare l'asse a meno che non mostri il movimento di scavalco in camera!",
        "droneGuide": "Se riprendi un'auto o una persona che cammina da sinistra a destra, mantieni il drone sullo stesso lato della strada per non invertire il senso di marcia.",
        "directorNote": "La regola d'oro del montaggio continuo: violarla fa sembrare che i due personaggi guardino nella stessa direzione invece di guardarsi negli occhi.",
        "theory": "Regola dei 180° / Asse dell'Azione. Garantisce la coerenza spaziale e direzionale degli sguardi."
    },
    "INQ-14_regola_45": {
        "category": "inquadrature",
        "categoryLabel": "12 Inquadrature Fondamentali",
        "focal": "35mm (Campo medio) -> 85mm (Primo piano)",
        "aperture": "F/4.0 -> F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Riposizionamento dell'angolazione di almeno 45 gradi tra un taglio e l'altro",
        "sony18135Guide": "Quando stacchi da un'inquadratura all'altra sullo stesso soggetto, non limitarti a zoomare da 35mm a 85mm stando fermo nello stesso punto: sposta il treppiede lateralmente di almeno 45° per evitare un brutto Jump Cut!",
        "droneGuide": "Non concatenare due clip aeree con la stessa identica traiettoria; varia l'angolo di almeno 45-90°.",
        "directorNote": "Dona dinamismo ed evita che l'occhio dello spettatore percepisca un fastidioso scatto temporale involontario.",
        "theory": "Regola dei 45°. Se l'angolazione cambia di meno di 45°, il cervello percepisce un errore di montaggio."
    },

    # 10 REGOLE DEL CINEMA (Gianmarco Capri)
    "REGOLE-01_aspect_ratio": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "18mm - 135mm",
        "aperture": "Qualsiasi apertura",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Tutti i movimenti",
        "sony18135Guide": "Nel menu della Sony a6700 attiva le linee guida con aspect ratio 2.39:1 (Mascherino Anamorfico). Componi tenendo conto che la parte superiore e inferiore del sensore 16:9 verranno tagliate in post-produzione!",
        "droneGuide": "In DaVinci Resolve imposta la timeline su 3840x1608 (2.39:1 reale) o aggiungi l'effetto CinemaScope Matte.",
        "directorNote": "Il formato 2.39:1 regala subito monumentalità orizzontale epica (Blade Runner, Oppenheimer, Interstellar).",
        "theory": "Rapporto d'aspetto cinematografico. Definisce la tela su cui dipingere la composizione."
    },
    "REGOLE-02_regola_terzi": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Composizione statica o fluida",
        "sony18135Guide": "Attiva la Griglia 3x3 nel display della a6700. Posiziona gli occhi del soggetto o la linea dell'orizzonte (creste della Presolana) esattamente su uno dei 4 punti di intersezione o sulle due linee orizzontali.",
        "droneGuide": "Allinea l'orizzonte sul terzo superiore per dare enfasi al suolo alpino, o sul terzo inferiore per dare enfasi al cielo nuvoloso drammatico.",
        "directorNote": "Crea una tensione asimmetrica naturale molto più cinematografica del banale soggetto piazzato morto al centro per pigrizia.",
        "theory": "Regola dei Terzi. Suddivisione armonica dell'inquadratura in nove rettangoli uguali."
    },
    "REGOLE-03_equilibrio": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "28mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Se metti il soggetto a sinistra, bilancia la parte destra del quadro con un elemento visivo secondario (una lampada, un albero, una finestra luminosa, un picco montano).",
        "droneGuide": "Bilancia la barca a sinistra nel lago con il riflesso delle montagne o un pontile a destra.",
        "directorNote": "Un quadro sbilanciato senza motivo distrae lo spettatore; un quadro bilanciato regala armonia ed eleganza classica.",
        "theory": "Equilibrio Visivo e Peso degli Oggetti. Ogni elemento ha una gravità visiva data da luminosità, colore e dimensione."
    },
    "REGOLE-04_forme_geometriche": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "18mm - 35mm",
        "aperture": "F/3.5 - F/4.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Sfrutta le forme piramidali naturali della Presolana o i tetti storici di Clusone per creare triangoli compositivi che guidano l'occhio verso l'apice.",
        "droneGuide": "Incrocio di strade alpine o sentieri che formano triangoli e diagonali convergenti.",
        "directorNote": "Il triangolo è la forma geometrica più stabile e potente nel cinema: convoglia l'energia visiva verso il vertice.",
        "theory": "Geometria della Composizione. L'occhio umano cerca istintivamente triangoli, cerchi e rettangoli."
    },
    "REGOLE-05_spazio_vuoto": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "18mm (Grandangolo spinto)",
        "aperture": "F/3.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Posiziona Sabrina all'angolo basso destro e lascia il restante 80% del quadro al cielo nebbioso o al buio profondo della stanza (come nella reference REF-01).",
        "droneGuide": "Mini 5 Pro: il soggetto è fermo in mezzo all'immensa distesa d'acqua del Lago d'Idro o del Garda.",
        "directorNote": "Denis Villeneuve e David Fincher: il silenzio visivo. Lo spazio vuoto amplifica l'emozione, la solitudine o il terrore dell'ignoto.",
        "theory": "Negative Space / Spazio Negativo. La parte non occupata dal soggetto diventa protagonista emotiva."
    },
    "REGOLE-06_spazio_pieno": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "100mm - 135mm (Teleobiettivo spinto)",
        "aperture": "F/5.6",
        "iso": "ISO 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o tracking compresso",
        "sony18135Guide": "PORTA IL 18-135mm A 135mm: la compressione teleobbiettiva comprime la folla, gli alberi della foresta o gli edifici storici l'uno sull'altro eliminando ogni spazio vuoto.",
        "droneGuide": "Non applicabile da vicino; da quota alta inquadra una trama densa di tetti in un borgo antico.",
        "directorNote": "Claustrofobia, caos, soffocamento o ricchezza di dettagli (Blade Runner di Ridley Scott / Villeneuve).",
        "theory": "Positive Space / Densità Visiva. Il quadro trabocca di elementi visivi senza tregua per lo sguardo."
    },
    "REGOLE-07_profondita_layering": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "50mm - 85mm",
        "aperture": "F/4.5 - F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Carrellata laterale lenta (massimizza la parallasse)",
        "sony18135Guide": "Costruisci sempre la scena su 3 LIVELLI: 1) Primo piano sfocato (foglie, stipite, lampada), 2) Soggetto a fuoco a metà strada, 3) Sfondo lontano illuminato o con nebbia.",
        "droneGuide": "Fai volare il drone sfiorando la cima di una conifera in primo piano mentre svela la valle sullo sfondo.",
        "directorNote": "Il cinema trasforma uno schermo piatto bidimensionale in un mondo profondo tridimensionale.",
        "theory": "Layering a 3 Piani (Foreground, Midground, Background). Crea una tangibile illusione di tridimensionalità."
    },
    "REGOLE-08_altezza_camera": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "35mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Variazione di altezza su stativo",
        "sony18135Guide": "Non posizionare mai la camera sempre all'altezza dei tuoi occhi per comodità! Abbassati al petto del soggetto per renderlo maestoso, o all'altezza vita per uno stile David Fincher.",
        "droneGuide": "Vola ad altezza occhi d'uomo (1.70m) prima di salire in quota: il contrasto d'altezza stupirà lo spettatore.",
        "directorNote": "L'altezza della camera riflette lo status psicologico del narratore e il rispetto nei confronti del personaggio.",
        "theory": "Psicologia dell'Altezza Camera. Cambia radicalmente il giudizio morale sul soggetto ripreso."
    },
    "REGOLE-09_colore_contrasto": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "35mm - 70mm",
        "aperture": "F/4.0 - F/5.0",
        "iso": "ISO 800 / 2500 in S-Log3",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Sfrutta il contrasto complementare Teal & Orange (Ciano & Ambra). Con il profilo S-Log3 a 10-bit della a6700 puoi separare tonalità calde (pelle, torce a 2700K) e sfondo freddo (crepuscolo a 6500K).",
        "droneGuide": "Rocce dorate all'alba contro il blu cobalto profondo delle acque del Lago di Garda.",
        "directorNote": "Il colore non è decorazione, è informazione biologica immediata: caldo = vita/pericolo, freddo = distanza/morte.",
        "theory": "Contrasto Cromatico Armonico. Separazione tra toni caldi del soggetto e toni freddi dello sfondo."
    },
    "REGOLE-10_luce_ombre": {
        "category": "composizione",
        "categoryLabel": "10 Regole per Inquadrature da Cinema",
        "focal": "50mm (Equiv. 75mm)",
        "aperture": "F/4.5",
        "iso": "ISO 2500 (per ombre pulite e vellutate)",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Illumina sempre 'dal lato opposto' alla camera (Shot into the Shadow / Upstage Lighting). La camera deve vedere il lato in ombra del viso, mentre la luce colpisce il lato posteriore.",
        "droneGuide": "Vola con il sole a 90° o in controluce per far risaltare il rilievo plastico delle creste rocciose.",
        "directorNote": "Gordon Willis (Il Padrino): il cinema si fa con le ombre, non con la luce. Non avere paura di affondare i neri.",
        "theory": "Chiaroscuro & Upstage Lighting. Dà volume e mistero scultoreo al volto umano."
    },

    # ESPOSIZIONE INTUITIVA (Never fStop)
    "EXPO-01_water_glass": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm - 135mm",
        "aperture": "Tutte le aperture",
        "iso": "Comprensione del sensore",
        "shutter": "Regola base del flusso",
        "movement": "Teorico e pratico",
        "sony18135Guide": "L'analogia: la luce è acqua che scorre da un rubinetto. Il bicchiere è il sensore della a6700. L'apertura F è il diametro del rubinetto, lo Shutter è il tempo in cui resta aperto, l'ISO è la dimensione del bicchiere.",
        "droneGuide": "Stesso principio sul sensore del Mini 5 Pro: evita sia il bicchiere traboccante (alte luci bruciate) che il bicchiere vuoto (rumore nel nero).",
        "directorNote": "In S-Log3 sovraesponi leggermente di +1.0 / +1.7 EV rispetto alla misurazione standard: le ombre saranno prive di grana in post!",
        "theory": "L'Analogia del Bicchiere d'Acqua. Spiega l'esposizione come quantità cumulativa di fotoni catturati."
    },
    "EXPO-02_triangolo_expo": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 o 2500",
        "shutter": "Fissato a 1/50s (24p) o 1/125s (60p)",
        "movement": "Controllo dei 3 parametri",
        "sony18135Guide": "NEL VIDEO NON PUOI CAMBIARE LO SHUTTER A PIACIMENTO! Deve rimanere fisso a 1/50s per la regola dei 180°. Se c'è troppa luce, NON chiudere l'otturatore a 1/1000s, ma monta un filtro ND 55mm!",
        "droneGuide": "Monta sempre filtri ND magnetici sul Mini 5 Pro (ND16/ND64) per volare a 1/120s a 60fps sotto il sole.",
        "directorNote": "Nel cinema l'otturatore è una scelta estetica di movimento (motion blur), non una manopola per regolare la luce.",
        "theory": "Il Triangolo dell'Esposizione nel Cinema: Diaframma, Otturatore e ISO con vincolo fisso di Shutter Speed."
    },
    "EXPO-03_diaframma_bokeh": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm vs 135mm",
        "aperture": "F/3.5 a 18mm | F/5.6 a 135mm",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Confronto profondità di campo",
        "sony18135Guide": "COME OTTENERE SFONDO SFOCATO CON IL 18-135mm (che è F/3.5-5.6): 1) Zooma a 100-135mm, 2) Posiziona il soggetto vicino (1.5 - 2 metri), 3) Fai sì che lo sfondo sia distante almeno 10 metri. La compressione ottica creerà un bokeh cremoso!",
        "droneGuide": "Sul Mini 5 Pro il diaframma è fisso a F/1.7; tutto oltre i 2 metri è sempre nitido e a fuoco.",
        "directorNote": "Usa la profondità di campo per guidare lo sguardo: il fuoco selettivo dice allo spettatore 'Guarda solo qui'.",
        "theory": "Apertura del Diaframma & Lunghezza Focale. La profondità di campo dipende dall'apertura F e dalla focale in millimetri."
    },
    "EXPO-04_shutter_180": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 / 2500",
        "shutter": "24fps -> 1/50s | 60fps -> 1/125s | 120fps -> 1/250s",
        "movement": "Motion Blur Naturale",
        "sony18135Guide": "REGOLA DEI 180°: Il tempo di scatto deve essere il DOPPIO del framerate. Se scatti a 1/2000s l'immagine diventa scattosa stile 'Salvate il soldato Ryan'. Se scatti a 1/50s ottieni il motion blur naturale dell'occhio umano.",
        "droneGuide": "Voli a 4K 60fps? Otturatore bloccato a 1/120s o 1/125s. Voli a 4K 24fps? Otturatore a 1/50s.",
        "directorNote": "Il motion blur a 180° è il marchio di fabbrica che distingue un video amatoriale da una pellicola cinematografica.",
        "theory": "La Regola dei 180° dell'Otturatore Cinematografico. Deriva dalle cineprese analogiche con otturatore rotante a disco."
    },
    "EXPO-05_iso_dual_base": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "I due punti magici: ISO 800 e ISO 2500",
        "shutter": "1/50 sec",
        "movement": "Gestione del rumore digitale",
        "sony18135Guide": "LA SONY a6700 HA IL DUAL BASE ISO IN S-LOG3: 1) A ISO 800 il circuito a basso guadagno è pulitissimo. 2) Se c'è poca luce, NON usare ISO 1600 o 2000! SALTA DIRETTAMENTE A ISO 2500: si attiva il secondo circuito nativo e il rumore sparisce!",
        "droneGuide": "Anche il Mini 5 Pro ha Dual Native ISO automatico per mantenere pulite le riprese aeree notturne.",
        "directorNote": "Non aver paura di ISO 2500 sulla a6700: è pulito quanto ISO 800. Ti permette di girare a F/5.6 a 135mm anche di sera!",
        "theory": "Dual Base ISO Nativo. Due distinti circuiti analogici di conversione prima dell'amplificatore digitale."
    },
    "EXPO-06_combinazione_set": {
        "category": "esposizione",
        "categoryLabel": "Esposizione Intuitiva per S-Log3",
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 (Base nativo)",
        "shutter": "1/50 sec fisso",
        "movement": "Uso dei filtri ND 55mm",
        "sony18135Guide": "CHECKLIST SUL SET: 1) Fissa a 24fps e 1/50s. 2) Imposta ISO 800 in S-Log3. 3) Scegli il diaframma (es. F/4.0). 4) SE L'IMMAGINE È BRUCIATA DAL SOLE, avvita il filtro ND 55mm (ND16 o ND64) finché l'indicatore MM segna +1.0 / +1.3 EV!",
        "droneGuide": "Monta il filtro ND prima di accendere il gimbal del Mini 5 Pro per non sforzare i motori.",
        "directorNote": "Questa è la formula usata dai direttori della fotografia su set Hollywoodiani da milioni di dollari.",
        "theory": "Bilanciamento Finale sul Set con Filtri ND. Controllo completo della luce senza sacrificare la profondità di campo."
    },

    # 8 STRUMENTI DI DENIS VILLENEUVE (genery - Blade Runner 2049)
    "VLN-01_blade_runner_master": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "18mm (Grandangolo puro)",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o carrellata millimetrica orizzontale",
        "sony18135Guide": "A 18mm sfrutta l'intera ampiezza scenica. Componi la scena come un quadro rinascimentale con Roger Deakins: palette arancio/polvere o blu/nebbia.",
        "droneGuide": "Volo lento a mezza costa sulle creste del Vivione o del Passo San Marco avvolte nella foschia mattutina.",
        "directorNote": "Denis Villeneuve: ogni fotogramma deve poter essere stampato ed esposto in una galleria d'arte.",
        "theory": "Mastershot Cinematografico: la perfetta fusione di architettura, luce atmosferica e figura umana."
    },
    "VLN-02_focal_point": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "35mm - 50mm",
        "aperture": "F/4.0 - F/4.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Posiziona l'unico punto di contrasto luminoso o cromatico (la giacca di Sabrina o una lampada) esattamente su un punto d'intersezione dei terzi.",
        "droneGuide": "Unica auto che percorre la strada solitaria del Passo di Crocedomini vista dall'alto.",
        "directorNote": "In un mondo visivamente denso, lo spettatore deve sapere istantaneamente dove posare gli occhi senza esitazione.",
        "theory": "Focal Point & Regola dei Terzi. Il centro nevralgico dell'attenzione visiva."
    },
    "VLN-03_leading_lines": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "18mm (Equiv. 27mm FF)",
        "aperture": "F/4.0 - F/5.6",
        "iso": "ISO 800",
        "shutter": "1/50 sec",
        "movement": "Carrellata in avanti che segue le linee",
        "sony18135Guide": "A 18mm le linee di fuga prospettiche (i guard-rail, le pareti di roccia, i cavi elettrici o le linee della pavimentazione di Clusone) convergono con violenza verso il soggetto.",
        "droneGuide": "Volo parallelo lungo la linea di cresta montuosa della Presolana che punta verso il sole nascente.",
        "directorNote": "Le linee guidano fisicamente lo sguardo dello spettatore dal bordo dello schermo direttamente al cuore della storia.",
        "theory": "Leading Lines (Linee Guida di Fuga). Prospettiva geometrica applicata alla narrazione visiva."
    },
    "VLN-04_negative_space": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "18mm",
        "aperture": "F/3.5",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico",
        "sony18135Guide": "Lascia un immenso Headroom (spazio vuoto sopra la testa del personaggio): tre quarti dell'inquadratura sono aria, nebbia o parete cieca.",
        "droneGuide": "Il drone a 100 metri d'altezza con la figura umana ridotta a un granello in un mare di rocce alpine.",
        "directorNote": "Arrival e Dune: il vuoto non è assenza di elementi, è presenza opprimente di scala cosmica.",
        "theory": "Negative Space & Headroom Estremo. L'isolamento visivo come metafora della condizione umana."
    },
    "VLN-05_symmetry_balance": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "28mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico con bolla perfetta",
        "sony18135Guide": "Attiva il mirino centrale a croce. Allinea il soggetto o la porta esattamente al millimetro al centro esatto dell'asse orizzontale e verticale (stile Kubrick / Wes Anderson).",
        "droneGuide": "Allineamento perfettamente simmetrico tra due file di alberi o lungo l'asse centrale di un viadotto.",
        "directorNote": "La simmetria centrale comunica ordine divino, oppressione dittatoriale o perfezione aliena.",
        "theory": "Simmetria Assiale e Bilanciamento Centrale. Impatto visivo ipnotico e monumentale."
    },
    "VLN-06_frame_in_frame": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "50mm - 70mm",
        "aperture": "F/4.5 - F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Statico o slow push-in",
        "sony18135Guide": "Inquadra il soggetto attraverso una porta socchiusa, il finestrino dell'auto, un arco di pietra del centro storico di Clusone o tra due alberi scuri.",
        "droneGuide": "Passaggio attraverso una gola rocciosa naturale che incornicia la valle soleggiata sottostante.",
        "directorNote": "Inquadrare dentro un'altra cornice crea un senso voyeuristico: stiamo spiando un momento segreto e intimo.",
        "theory": "Frame within a Frame (Cornice nella Cornice). Aggiunge strati narrativi e concentra l'attenzione."
    },
    "VLN-07_layering_depth": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "50mm - 85mm",
        "aperture": "F/4.5 - F/5.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Carrellata lenta con parallasse",
        "sony18135Guide": "Sfrutta elementi atmosferici reali: la nebbia mattutina della Val Seriana o il vapore. Crea un piano frontale scuro, il soggetto a metà e le vette montane velate sullo sfondo.",
        "droneGuide": "Volo attraverso uno strato di nuvole basse (inversione termica) all'alba al Passo della Presolana.",
        "directorNote": "La nebbia e la foschia non nascondono il paesaggio, creano 'prospettiva aerea' separando i piani tonali dal più scuro al più chiaro.",
        "theory": "Layering Atmosferico & Parallasse Profonda. L'atmosfera diventa il terzo elemento volumetrico."
    },
    "VLN-08_seven_tools_unified": {
        "category": "villeneuve",
        "categoryLabel": "Gli Strumenti Visivi di Denis Villeneuve",
        "focal": "18mm - 35mm",
        "aperture": "F/4.0",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Master Move cinematografico",
        "sony18135Guide": "UNIFICAZIONE: Combina 18mm con terzi + leading lines che convergono sul soggetto + cornice naturale della roccia + luce radente calda a 2700K contro cielo ciano.",
        "droneGuide": "Manovra aerea combinata: salita in quota + reveal oltre cresta + inclinazione tilt gimbal.",
        "directorNote": "Quando tutti e 7 gli strumenti visivi lavorano all'unisono, il fotogramma cessa di essere un semplice video e diventa CINEMA puro.",
        "theory": "I 7 Strumenti Unificati nello Shot. La sintesi estetica che distingue i veri maestri della cinematografia contemporanea."
    }
}

full_lessons = []

# Process all 50 items
for item in raw_manifest:
    m_id = item["id"]
    meta = DETAILED_META.get(m_id, {
        "category": item["category"],
        "categoryLabel": item["category"].upper(),
        "focal": "18mm - 135mm",
        "aperture": "F/3.5 - F/5.6",
        "iso": "ISO 800 / 2500",
        "shutter": "1/50 sec",
        "movement": "Standard Cinema",
        "sony18135Guide": "Configura la focale sul 18-135mm in base all'ampiezza desiderata.",
        "droneGuide": "Volo fluido e stabile con Mini 5 Pro.",
        "directorNote": "Composizione attenta e bilanciata.",
        "theory": item["desc"]
    })
    
    lesson_obj = {
        "id": m_id,
        "title": item["title"],
        "category": meta["category"],
        "categoryLabel": meta["categoryLabel"],
        "image": item["file"],
        "videoTitle": item["video_title"],
        "videoAuthor": item["video_author"],
        "timestamp": f"{item['timestamp_sec']}s",
        "aspectRatio": "2.39:1",
        "focalLengthOn18135": meta["focal"],
        "aperture": meta["aperture"],
        "isoSetting": meta["iso"],
        "shutter": meta["shutter"],
        "cameraMovement": meta["movement"],
        "howToAchieve": meta["sony18135Guide"],
        "droneTechnique": meta["droneGuide"],
        "directorNote": meta["directorNote"],
        "theory": meta["theory"]
    }
    full_lessons.append(lesson_obj)

print(f"Generated {len(full_lessons)} enriched cinema lessons.")

# Write to cinemaLessons.js
content = "// Autogenerated comprehensive Cinema Lessons & Video Frame References\n"
content += "// Tailored strictly for Sony a6700 + Sony E 18-135mm F3.5-5.6 OSS + DJI Mini 5 Pro\n\n"
content += "export const CINEMA_LESSONS = " + json.dumps(full_lessons, indent=2, ensure_ascii=False) + ";\n"

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"Saved to {output_path}")
