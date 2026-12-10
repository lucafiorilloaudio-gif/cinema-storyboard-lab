export const IPHONE_16_PRO_GUIDE = {
  name: "iPhone 16 Pro (Normal Video SDR)",
  type: "Cinema Setup Handheld Pure — Zero Accessori Esterni",
  lensModel: "Tri-Camera Pro Fusion: 0.5x (13mm), 1x (24/28/35mm), 2x (48mm), 5x (120mm)",
  colorProfile: "Normal SDR Rec.709 — 4K 60fps (NO Apple Log, NO HDR)",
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
  videoSpecs: "4K 60fps nativo in timeline 4K 60p / 4K 120fps (50% Slow Motion)",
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
    title: "Master Project Settings — 4K 60fps (4K60_RCM_DWG_iPhone_DJI)",
    type: "Project Preset & Media Pool",
    params: {
      "Timeline Resolution": "3840 × 2160 (4K UHD)",
      "Timeline Frame Rate": "60 fps (iPhone + DJI 1:1)",
      "Mismatch Resolution": "Scale full frame with crop (scaleToCrop)",
      "Video Monitoring": "1080p 60",
      "Color Science": "DaVinci YRGB Color Managed (Custom + Separate CS & Gamma)",
      "Bin Media Pool": "01_iPhone_16_Pro_SDR / 02_DJI_Mini_5_Pro_Log / 03_Audio_Musica"
    },
    codeSnippet: `// DaVinci Project Preset: 4K60_RCM_DWG_iPhone_DJI
Timeline Resolution: 3840x2160 (4K UHD)
Timeline Frame Rate: 60 fps
Mismatch Resolution: Scale full frame with crop (scaleToCrop)
Video Monitoring: 1080p 60
Bins: 01_iPhone_16_Pro_SDR | 02_DJI_Mini_5_Pro_Log | 03_Audio_Musica
Lua Script: Setup_Progetto_iPhone_DJI_4K60.lua`
  },
  {
    title: "RCM Color Management & iPhone 16 Pro (Normal SDR)",
    type: "Working Space (DWG / SDR 100)",
    params: {
      "Input Color Space": "Rec.709 / Gamma 2.4 (iPhone SDR auto)",
      "Timeline Color Space": "DaVinci WG / DaVinci Intermediate",
      "Working Luminance": "SDR 100 (100 nits)",
      "Output Color Space": "Rec.709 / Gamma 2.4",
      "Input & Output DRT": "DaVinci (Tone/Gamut coerente)",
      "Color Space Aware Tools": "ON (Separate CS & Gamma ON)"
    },
    codeSnippet: `// Color Management -> DaVinci YRGB Color Managed (Custom)
Separate Color Space & Gamma: ON
Input Color Space: Rec.709 / Gamma 2.4 (Clip iPhone SDR lasciate intatte)
Timeline Color Space: DaVinci WG / DaVinci Intermediate
Working Luminance: SDR 100 (100 nits)
Output Color Space: Rec.709 / Gamma 2.4
Input DRT: DaVinci | Output DRT: DaVinci
Use color space aware grading tools: ON`
  },
  {
    title: "DJI Mini 5 Pro (D-Log M) ➔ Group Pre-Clip \"DJI\"",
    type: "Anti-Doppia Trasformazione + 6 Nodi Strip",
    params: {
      "Clip Input (MAI Bypass!)": "Same as Timeline (Pass-through RCM)",
      "Color Group": "DJI (o DJI_Mini5Pro_Log) — Post-Clip vuoto",
      "Group Pre-Clip CST": "DJI D-Gamut / D-Log -> DWG / DaVinci Intermediate",
      "Tone / Gamut Mapping": "None (gestito dall'Output DRT)",
      "Clip Nodes (Tutte le clip)": "6 nodi neutri COLOR_CH_STRIP.drx",
      "Script Auto-Gruppo": "Raggruppa_Clip_DJI.lua"
    },
    codeSnippet: `// Clip DJI Mini 5 Pro -> Tasto destro Input Color Space: Same as Timeline (MAI Bypass!)
// Group "DJI" -> Group Pre-Clip: CST (oppure LUT DJI/DJI_DLog_to_DWG_CST.cube)
Input Color Space: DJI D-Gamut
Input Gamma: DJI D-Log (D-Log M)
Output Color Space: DaVinci Wide Gamut
Output Gamma: DaVinci Intermediate
Tone Mapping: None | Gamut Mapping: None
Clip Nodes (iPhone + DJI): COLOR_CH_STRIP.drx (6 nodi: 01 NOISE -> 06 DET/GRAIN)`
  }
];
