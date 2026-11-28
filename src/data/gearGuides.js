export const SONY_A6700_GUIDE = {
  name: "Sony Alpha 6700",
  type: "Cinema Mirrorless Super35 / APS-C",
  sensor: "26.0 MP Exmor R BSI CMOS (6K oversampling to 4K)",
  colorProfile: "S-Log3 / S-Gamut3.Cine (14+ stops di gamma dinamica)",
  dualBaseISO: {
    base1: { iso: 800, use: "Luce diurna / esterni soleggiati con filtro ND4/ND8/ND16" },
    base2: { iso: 2500, use: "Notturna / interni a lume di candela / ora blu (stesso identico rapporto segnale/rumore del base 800)" }
  },
  bitDepth: "10-bit 4:2:2 All-Intra (XAVC S-I 4K) o Long GOP (XAVC HS 4K H.265)",
  shutterRule: "Regola dei 180°: tempo di scatto sempre doppio rispetto al frame rate (es. 24p → 1/50s, 60p → 1/125s, 120p → 1/250s)",
  recommendedLenses: [
    { name: "Sony E 11mm F1.8", type: "Ultra-Wide", eq: "16.5mm FF", role: "Panorami monumentali, valli, cieli immensi" },
    { name: "Sigma 18-50mm F2.8 DC DN", type: "Standard Zoom", eq: "27-75mm FF", role: "Flessibilità rapida, paesaggi e mezze figure" },
    { name: "Sigma 30mm F1.4 DC DN", type: "Standard Prime", eq: "45mm FF", role: "Prospettiva naturale dell'occhio umano, bokeh profondo" },
    { name: "Sigma 56mm F1.4 DC DN", type: "Portrait Tele", eq: "84mm FF", role: "Primi piani intimi, compressione prospettica dello sfondo" }
  ],
  ndGuide: [
    { name: "ND4 (2 Stop)", scenario: "Alba, crepuscolo, giornate invernali coperte" },
    { name: "ND8 / ND16 (3-4 Stop)", scenario: "Luce pomeridiana, boschi e gole montane" },
    { name: "ND32 / ND64 (5-6 Stop)", scenario: "Sole pieno estivo, neve in quota sulla Presolana" }
  ]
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
    "Usa sempre filtri ND (ND8, ND16, ND32) per bloccare l'otturatore a 1/120s a 60fps",
    "Evita movimenti di camera simultanei (es. evita yaw + roll insieme; muovi un solo asse alla volta per eleganza cinematografica)",
    "Vola vicino a elementi di primo piano (rocce, cime degli alberi) per generare parallasse visivo e velocità cinematografica",
    "Monitora sempre il vento di cresta sui passi alpini (Presolana, Vivione, San Marco)"
  ]
};

export const DAVINCI_CST_PRESETS = [
  {
    title: "Sony a6700 (S-Log3) ➔ DaVinci Wide Gamut (Working Space)",
    type: "Input Transform (Clip Level)",
    params: {
      "Input Color Space": "Sony S-Gamut3.Cine",
      "Input Gamma": "Sony S-Log3",
      "Output Color Space": "DaVinci Wide Gamut",
      "Output Gamma": "DaVinci Intermediate",
      "Tone Mapping": "None",
      "Gamut Mapping": "None"
    },
    codeSnippet: `// Node 01: CST Sony S-Log3 to DaVinci Intermediate
Input Color Space: Sony S-Gamut3.Cine
Input Gamma: Sony S-Log3
Output Color Space: DaVinci Wide Gamut
Output Gamma: DaVinci Intermediate
Tone Mapping: None`
  },
  {
    title: "DJI Mini 5 Pro (D-Log M) ➔ DaVinci Wide Gamut (Working Space)",
    type: "Input Transform (Clip Level)",
    params: {
      "Input Color Space": "Rec.709",
      "Input Gamma": "DJI D-Log M",
      "Output Color Space": "DaVinci Wide Gamut",
      "Output Gamma": "DaVinci Intermediate",
      "Tone Mapping": "None",
      "Gamut Mapping": "None"
    },
    codeSnippet: `// Node 01: CST DJI D-Log M to DaVinci Intermediate
Input Color Space: Rec.709
Input Gamma: DJI D-Log M
Output Color Space: DaVinci Wide Gamut
Output Gamma: DaVinci Intermediate
Tone Mapping: None`
  },
  {
    title: "Master Output: DaVinci Wide Gamut ➔ Rec.709 Gamma 2.4 / 2.2",
    type: "Timeline Output Transform (Timeline Node)",
    params: {
      "Input Color Space": "DaVinci Wide Gamut",
      "Input Gamma": "DaVinci Intermediate",
      "Output Color Space": "Rec.709",
      "Output Gamma": "Gamma 2.4 (Cinema/TV) oppure Gamma 2.2 (Web/Social)",
      "Tone Mapping Method": "DaVinci",
      "Gamut Mapping Method": "Saturation Compression"
    },
    codeSnippet: `// Timeline Node: Master Output
Input Color Space: DaVinci Wide Gamut
Input Gamma: DaVinci Intermediate
Output Color Space: Rec.709
Output Gamma: Gamma 2.4 (o Gamma 2.2 per Web)
Tone Mapping Method: DaVinci
Gamut Mapping Method: Saturation Compression`
  }
];
