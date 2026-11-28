import os

with open(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\make_svgs.py', 'r', encoding='utf-8') as f:
    code = f.read()

exec(code)

storyboards_jsx = f"""import React from 'react';

export const STORYBOARD_ITEMS = [
  {{
    id: 'SB-01',
    title: "L'Occhio della Presolana (Extreme Scale Contrast)",
    category: 'monumentale',
    categoryLabel: 'Monumentale & Isolamento',
    aspectRatio: '2.39:1',
    focalLength: '11mm Ultra-Wide (Sony a6700)',
    lensChoice: 'Sony E 11mm F1.8 (Equiv. 16.5mm Full Frame)',
    aperture: 'F/5.6 - F/8 (Iperfocale totale)',
    cameraMovement: 'Statico o Micro Slow-Creep avanti su slider (0.5 mm/sec)',
    directorNote: 'Ispirazione Denis Villeneuve (Dune). Figura umana microscopica al centro, contrastata contro la parete ciclopica calcarea della Presolana. Il senso di insignificanza e solitudine sublime.',
    location: 'Passo della Presolana / Baita Cassinelli',
    idealLight: 'Alba, nebbia bassa a quota 1600m con sole radente freddo.',
    svg: (
      {svg_sb01}
    )
  }},
  {{
    id: 'SB-02',
    title: 'Il Monolite di Cemento e Nebbia (Brutalist Silhouette)',
    category: 'monumentale',
    categoryLabel: 'Monumentale & Isolamento',
    aspectRatio: '2.39:1',
    focalLength: '35mm Prime (Sony a6700)',
    lensChoice: 'Sigma 30mm F1.4 / Sony 35mm F1.8',
    aperture: 'F/4.0',
    cameraMovement: 'Inclinazione verticale lentissima (Slow Tilt-Up)',
    directorNote: 'Blade Runner 2049 aesthetic. Contrasto cromatico tra pulviscolo ambrato e architettura monolitica brutale. Geometrie imponenti e assenza di dettagli inutili.',
    location: 'Diga del Gleno / Rovetta strutture rurali storiche',
    idealLight: 'Tardo pomeriggio invernale con pulviscolo e luce dorata laterale.',
    svg: (
      {svg_sb02}
    )
  }},
  {{
    id: 'SB-03',
    title: 'La Crepa nel Mondo (Vertical Gorge Shaft)',
    category: 'monumentale',
    categoryLabel: 'Monumentale & Isolamento',
    aspectRatio: '2.00:1',
    focalLength: '18mm (Sony a6700)',
    lensChoice: 'Sigma 18-50mm F2.8 DC DN @ 18mm',
    aperture: 'F/2.8 - F/4.0',
    cameraMovement: 'Gimbal tracking in avanti a filo acqua o carrellata bassa',
    directorNote: 'Luce che penetra a fessura tra pareti verticali di 80 metri. L\\'acqua riflette il ciano freddo, mentre la roccia resta in ombra profonda.',
    location: 'Orrido della Val Taleggio / Fiume Enna',
    idealLight: 'Mezzogiorno con sole a picco zenitale che entra nella gola.',
    svg: (
      {svg_sb03}
    )
  }},
  {{
    id: 'SB-04',
    title: 'Il Pendolo Inverso (Nolan Architectural Vertigo)',
    category: 'tensione',
    categoryLabel: 'Tensione & Ritmo',
    aspectRatio: '2.39:1',
    focalLength: '15mm Ultra-Wide (Sony a6700)',
    lensChoice: 'Sony 11mm crop o 18-50mm @ 18mm angolato',
    aperture: 'F/5.6',
    cameraMovement: 'Dutch angle (roll 15°) combinato con salita su gru/jib',
    directorNote: 'Inception style. Linee prospettiche a un punto di fuga centrale che creano un senso di instabilità gravitazionale e tensione claustrofobica.',
    location: 'Portici di Clusone / Strutture industriali Val Seriana',
    idealLight: 'Crepuscolo con lampioni caldi e cielo blu cobalto.',
    svg: (
      {svg_sb04}
    )
  }},
  {{
    id: 'SB-05',
    title: 'Slow Push-In nel Buio (Il Varco Medievale)',
    category: 'tensione',
    categoryLabel: 'Tensione & Ritmo',
    aspectRatio: '2.39:1',
    focalLength: '35mm Prime (Sony a6700)',
    lensChoice: 'Sony E 35mm F1.8 OSS',
    aperture: 'F/1.8 (Sfondo vellutato)',
    cameraMovement: 'Dolly lento continuo verso l\\'arco di pietra (10 secondi)',
    directorNote: 'Tensione psicologica. Il soggetto cammina verso una luce calda rassicurante, lasciandosi alle spalle l\\'oscurità totale della notte.',
    location: 'Vicolo dell\\'Orologio Fanzago, Clusone / Rovetta centro storico',
    idealLight: 'Notturna pura con singola luce a filamento tungsteno (2700K).',
    svg: (
      {svg_sb05}
    )
  }},
  {{
    id: 'SB-06',
    title: 'Over-the-Shoulder Teso (Il Radar della Strada)',
    category: 'tensione',
    categoryLabel: 'Tensione & Ritmo',
    aspectRatio: '2.39:1',
    focalLength: '50mm Medium (Sony a6700)',
    lensChoice: 'Sigma 56mm F1.4 DC DN (Equiv. 84mm Full Frame)',
    aperture: 'F/2.0',
    cameraMovement: 'Spalla a mano libera controllata (Handheld organic breathing)',
    directorNote: 'Sicario / Nolan rhythm. La spalla della figura guida lo sguardo verso la curva cieca e i tornanti nella nebbia. Attesa di un evento imminente.',
    location: 'Passo del Vivione / Salita di Schilpario',
    idealLight: 'Ora blu (20 minuti dopo il tramonto), asfalto bagnato.',
    svg: (
      {svg_sb06}
    )
  }},
  {{
    id: 'SB-07',
    title: \"L'Ingranaggio del Tempo (Macro Insert Meccanico)\",
    category: 'tensione',
    categoryLabel: 'Tensione & Ritmo',
    aspectRatio: '2.39:1',
    focalLength: '70mm Macro / 50mm con tubi di prolunga',
    lensChoice: 'Sony 90mm Macro o Sigma 56mm @ close focus',
    aperture: 'F/2.8',
    cameraMovement: 'Rotazione micrometrica del fuoco (Rack Focus lento)',
    directorNote: 'Oppenheimer insert. Dettaglio meccanico di ingranaggi, ghiere ottiche o orologio. Il ticchettio visivo del tempo che scorre inesorabile.',
    location: 'Laoum Studio banco di lavoro / Orologio Planetario Fanzago',
    idealLight: 'Luce radente LED bi-color con mini-fresnel e bandiere per tagliare la luce.',
    svg: (
      {svg_sb07}
    )
  }},
  {{
    id: 'SB-08',
    title: \"God's Eye View (La Spirale dei Tornanti)\",
    category: 'aereo',
    categoryLabel: 'Aereo & Transizione',
    aspectRatio: '2.00:1',
    focalLength: '24mm Equiv. (DJI Mini 5 Pro)',
    lensChoice: 'Ottica fissa 24mm F/1.7 DJI Mini 5 Pro (4K 60p D-Log M)',
    aperture: 'F/1.7 (Fisso)',
    cameraMovement: 'Discesa verticale pura 90° con rotazione yaw lenta a 1.2 deg/sec',
    directorNote: 'Geometria astratta. La strada alpina diventa un serpente grafico che squarcia il verde cupo dei pini secolari. La natura che domina sull\\'opera umana.',
    location: 'Passo del Vivione / Val di Scalve',
    idealLight: 'Cielo coperto con luce diffusa (softbox naturale) senza ombre nette.',
    svg: (
      {svg_sb08}
    )
  }},
  {{
    id: 'SB-09',
    title: 'Cresta di Confine (Reveal Aereo all\\'Alba)',
    category: 'aereo',
    categoryLabel: 'Aereo & Transizione',
    aspectRatio: '2.39:1',
    focalLength: '24mm Equiv. (DJI Mini 5 Pro)',
    lensChoice: 'DJI Mini 5 Pro con filtro ND16 polarizzato',
    aperture: 'F/1.7',
    cameraMovement: 'Volo rettilineo a pelo d\\'erba che supera la cresta rivelando il vuoto',
    directorNote: 'Momento catartico della narrazione. Il drone sfiora il crinale roccioso e all\\'improvviso si affaccia su un mare infinito di nuvole illuminate d\\'oro.',
    location: 'Passo San Marco / Passo di Crocedomini',
    idealLight: 'Primi 10 minuti di sole all\\'orizzonte alpino.',
    svg: (
      {svg_sb09}
    )
  }},
  {{
    id: 'SB-10',
    title: \"Tracking Parallelo a Fil d'Acqua Scura\",
    category: 'aereo',
    categoryLabel: 'Aereo & Transizione',
    aspectRatio: '2.39:1',
    focalLength: '24mm Equiv. (DJI Mini 5 Pro)',
    lensChoice: 'DJI Mini 5 Pro con filtro ND32 per 1/120s @ 60fps',
    aperture: 'F/1.7',
    cameraMovement: 'Volo orizzontale a 1.5 metri sopra l\\'acqua alla velocità di 40 km/h',
    directorNote: 'Dunkirk marine tracking. La superficie del lago riflette il cielo blu petrolio creando un piano di fuga speculare infinito.',
    location: 'Lago d\\'Idro (sponda bresciana rocciosa) / Riva del Garda',
    idealLight: 'Crepuscolo nautico con lago liscio come una lastra di vetro.',
    svg: (
      {svg_sb10}
    )
  }},
  {{
    id: 'SB-11',
    title: 'Profile Shot in Controluce Caldo (Sabrina)',
    category: 'intimo',
    categoryLabel: 'Intimo & Emotivo',
    aspectRatio: '2.39:1',
    focalLength: '50mm (Sony a6700)',
    lensChoice: 'Sony 50mm F/1.4 o Sigma 56mm F/1.4 @ F/1.8',
    aperture: 'F/1.8',
    cameraMovement: 'Camera fissa su treppiede con leggero respiro organico',
    directorNote: 'Interstellar emotional core. Silhouette scura della protagonista illuminata soltanto dal filo d\\'oro del sole che cala dietro il profilo delle Alpi Orobiche.',
    location: 'Prati di Monte Pora / Collina di Rovetta',
    idealLight: 'Golden hour estrema (ultimi 5 minuti prima del tramonto).',
    svg: (
      {svg_sb11}
    )
  }},
  {{
    id: 'SB-12',
    title: 'Medium Close-Up Sospeso (Bokeh Anamorfico)',
    category: 'intimo',
    categoryLabel: 'Intimo & Emotivo',
    aspectRatio: '2.39:1',
    focalLength: '85mm Equiv. (Sony a6700)',
    lensChoice: 'Sigma 56mm F1.4 DC DN (84mm eq.) con filtro Black Mist 1/8',
    aperture: 'F/1.4',
    cameraMovement: 'Parallasse orizzontale impercettibile da sinistra a destra',
    directorNote: 'Primo piano cinematografico profondo. Lo sfondo si scioglie in bolle di luce morbide. La recitazione degli occhi guida la scena senza bisogno di parole.',
    location: 'Boschi di Clusone / Riva del torrente Serio',
    idealLight: 'Luce filtrata tra le foglie dei faggi con leggero raggio di luce sulla pupilla.',
    svg: (
      {svg_sb12}
    )
  }}
];
"""

with open(r'C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\storyboards.jsx', 'w', encoding='utf-8') as f:
    f.write(storyboards_jsx)

print('storyboards.jsx created successfully!')
