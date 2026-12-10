export const IPHONE_16_PRO_GUIDE = {
  name: "iPhone 16 Pro (Normal Video SDR)",
  type: "Cinema Setup Handheld Pure — Zero Accessori Esterni",
  lensModel: "Tri-Camera Pro Fusion: 0.5x (13mm), 1x (24/28/35mm), 2x (48mm), 5x (120mm)",
  colorProfile: "Modalità Video Standard SDR Rec.709 (NO Apple Log, NO HDR Video)",
  focalRanges: [
    {
      range: "0.5x (13mm)",
      aperture: "f/2.2 Ultra-Wide",
      role: "Campi Lunghi, Interni & Architettura Monumentale",
      technique: "Usalo per le inquadrature ampie di ambienti stretti, architetture storiche o la grandiosità della Presolana. Massima profondità di campo per tenere tutto a fuoco dal primo piano all'infinito."
    },
    {
      range: "1x (24mm - 35mm)",
      aperture: "f/1.78 Fusion 48MP",
      role: "Visione Naturale Cinematografica (Fincher / Nolan)",
      technique: "La focale principale e più nitida del sensore 48MP. Tocca '1x' per scorrere tra 24mm, 28mm e 35mm: prospettiva cinematografica naturale per camminate a mano libera nei vicoli e campi medi."
    },
    {
      range: "2x (48mm)",
      aperture: "f/1.78 Optical Crop",
      role: "Mezzi Primi Piani (MCU), Over-The-Shoulder & Ritratti",
      technique: "Usa il sensore centrale senza distorsioni grandangolari sul viso. Perfetto per ritratti di Sabrina, espressioni raccolte, inquadrature laterali alla porta o dialoghi intimi."
    },
    {
      range: "5x (120mm)",
      aperture: "f/2.8 Tetraprismo",
      role: "Compressione Spaziale & Bokeh Ottico Naturale",
      technique: "IL SEGRETO DEL BOKEH SU IPHONE: Seleziona 5x (120mm) tenendo il soggetto a 2–3 metri e lo sfondo lontano. La compressione del tetraprismo f/2.8 isola il soggetto con sfocato ottico reale e zero artefatti digitali."
    }
  ],
  stabilization: "Stabilizzazione Ottica OIS su sensore a spostamento di 2ª generazione: riprese fluide a mano libera senza rig o stabilizzatori esterni.",
};

export const DJI_MINI_5_PRO_GUIDE = {
  name: "DJI Mini 5 Pro",
  type: "Ultra-Lightweight Cinema Drone (<249g)",
  sensor: "1/1.3\" CMOS f/1.7 Dual Native ISO",
  videoSpecs: "4K 60fps / 4K 120fps (Slow Motion)",
  colorProfile: "10-bit D-Log M & HLG",
  flightModes: [
    { name: "Cine Mode (Smooth Flight)", speed: "Max 3-5 m/s", desc: "Smorzamento massimo su yaw e pitch per carrellate aeree fluide senza strappi" },
    { name: "Waypoint Mission Planning", desc: "Ripetibilità millimetrica delle traiettorie per transizioni temporali (timelapse aereo alba/tramonto)" },
    { name: "ActiveTrack 360° Parallel Tracking", desc: "Inseguimento laterale fluido della figura che cammina sui sentieri montani" }
  ],
  rulesAndTips: [
    "Usa sempre i filtri ND dedicati al drone (ND8, ND16, ND32, ND64) per bloccare l'otturatore a 1/120s a 60fps",
    "Evita movimenti di camera simultanei: muovi il drone su un solo asse (rettilineo puro o 90° Nadir) per monumentalità cinematografica",
    "Vola vicino a elementi di primo piano (rocce, cime degli alberi) per generare parallasse visivo e velocità cinematografica",
    "Monitora sempre il vento di cresta sui passi alpini (Presolana, Vivione, San Marco)"
  ]
};

export const DAVINCI_CST_PRESETS = [
  {
    title: "iPhone 16 Pro (Normal SDR) ➔ DaVinci Color Managed",
    type: "Project Input (Clip Rec.709)",
    params: {
      "Color Science": "DaVinci YRGB Color Managed (Custom)",
      "Input Color Space": "Rec.709 / Gamma 2.4 (Nativo)",
      "Timeline Working Space": "DaVinci Wide Gamut / Intermediate",
      "HDR / Apple Log": "Disattivati su iPhone (SDR puro)",
      "CST sul Nodo Clip": "NON necessario (gestito da RCM)"
    },
    codeSnippet: `// Project Settings -> Color Management (RCM Custom)
Color Science: DaVinci YRGB Color Managed
Input Color Space: Rec.709 Gamma 2.4 (Automatico su clip iPhone SDR)
Timeline Color Space: DaVinci Wide Gamut / DaVinci Intermediate
Output Color Space: Rec.709 Gamma 2.4 (DRT: DaVinci)`
  },
  {
    title: "DJI Mini 5 Pro (D-Log M) ➔ DaVinci Wide Gamut (Group Pre-Clip)",
    type: "Input Transform (Group Pre-Clip)",
    params: {
      "Clip Input Override": "Same as Timeline (Bypass auto)",
      "Input Color Space": "DJI D-Gamut (o Rec.709)",
      "Input Gamma": "DJI D-Log (o D-Log M)",
      "Output Color Space": "DaVinci Wide Gamut",
      "Output Gamma": "DaVinci Intermediate",
      "Tone Mapping": "None"
    },
    codeSnippet: `// Group Pre-Clip (DJI_Mini5Pro_Log): CST D-Log M -> DWG
Input Color Space: DJI D-Gamut (o Rec.709)
Input Gamma: DJI D-Log (o DJI D-Log M)
Output Color Space: DaVinci Wide Gamut
Output Gamma: DaVinci Intermediate
Tone Mapping: None`
  },
  {
    title: "Master Output: DaVinci Wide Gamut ➔ Rec.709 Gamma 2.4 / 2.2",
    type: "Output Transform (RCM o Timeline Node)",
    params: {
      "Input Color Space": "DaVinci Wide Gamut",
      "Input Gamma": "DaVinci Intermediate",
      "Output Color Space": "Rec.709",
      "Output Gamma": "Gamma 2.4 (Cinema/TV) oppure Gamma 2.2 (Web/Social)",
      "Tone Mapping Method": "DaVinci",
      "Gamut Mapping Method": "Saturation Compression"
    },
    codeSnippet: `// Timeline Output (RCM o Ultimo Nodo Timeline)
Input Color Space: DaVinci Wide Gamut
Input Gamma: DaVinci Intermediate
Output Color Space: Rec.709
Output Gamma: Gamma 2.4 (o Gamma 2.2 per Web)
Tone Mapping Method: DaVinci
Gamut Mapping Method: Saturation Compression`
  }
];
