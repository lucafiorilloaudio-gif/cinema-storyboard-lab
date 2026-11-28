export const SONY_A6700_GUIDE = {
  name: "Sony Alpha 6700 + Sony E 18-135mm F3.5-5.6 OSS",
  type: "Cinema Setup APS-C All-In-One (Unica Ottica Tuttofare)",
  lensModel: "Sony E 18-135mm F3.5-5.6 OSS (Focale FF Equivalente: 27mm - 202.5mm)",
  filterDiameter: "Filettatura Filtri: 55mm",
  colorProfile: "S-Log3 / S-Gamut3.Cine (14+ stops di gamma dinamica a 10-bit 4:2:2)",
  dualBaseISO: {
    base1: { 
      iso: 800, 
      use: "Luce diurna piena in esterno. Usalo a 18mm F/3.5 per panorami e campi larghi con filtro ND4 o ND8." 
    },
    base2: { 
      iso: 2500, 
      use: "Notturna, interni al buio e riprese teleobiettivo (70-135mm F/5.6). Passando a ISO 2500 compensi l'apertura F/5.6 ottenendo un'immagine pulita a zero rumore!" 
    }
  },
  focalRanges: [
    {
      range: "18mm (Equiv. 27mm)",
      aperture: "F/3.5 (Massima apertura dell'ottica)",
      role: "Campi Lunghi, Scale Contrast, Architettura e Interni",
      technique: "Usalo per le inquadrature ampie di stanze buie (come la reference REF-01) o per la grandiosità della Presolana. A 18mm hai la massima luminosità (F/3.5) e una profondità di campo estesa."
    },
    {
      range: "35mm (Equiv. 52.5mm)",
      aperture: "F/4.0",
      role: "Visione Naturale dell'Occhio Umano (David Fincher / Nolan)",
      technique: "La focale perfetta per camminate, vicoli storici e inquadrature medie a figura intera. Prospettiva neutra senza distorsioni grandangolari."
    },
    {
      range: "50mm - 70mm (Equiv. 75-105mm)",
      aperture: "F/4.5 - F/5.0",
      role: "Mezzi Primi Piani (MCU), Over-The-Shoulder e Ritratti di Sabrina",
      technique: "Elimina ogni distorsione del viso rendendo i lineamenti armoniosi ed eleganti. Ottimo per inquadrature laterali alla porta (come la reference REF-03)."
    },
    {
      range: "100mm - 135mm (Equiv. 150-202.5mm)",
      aperture: "F/5.6",
      role: "Compressione Spaziale Estrema & Bokeh Cinematografico",
      technique: "IL SEGRETO DEL BOKEH CON IL 18-135mm: Anche se il diaframma è F/5.6, impostando la focale a 135mm e posizionando il soggetto a 2-3 metri con lo sfondo lontano a 15-20 metri, la compressione ottica del teleobiettivo produce uno sfondo completamente sfuocato e vellutato! Di notte attiva ISO 2500."
    }
  ],
  stabilization: "Doppia Stabilizzazione Attiva: Optical SteadyShot (OSS) integrato nella lente + IBIS del sensore a 5 assi della a6700 per riprese a mano libera fluide senza gimbal.",
  ndGuide: [
    { name: "Filtro ND4 / ND8 (Filetto 55mm)", scenario: "Alba, tramonto, giornate invernali coperte o boschi montani a 1/50s" },
    { name: "Filtro ND16 / ND32 (Filetto 55mm)", scenario: "Luce solare diurna sui laghi (Idro/Garda) e valli aperte a ISO 800" },
    { name: "Filtro ND64 (Filetto 55mm)", scenario: "Sole a picco in quota sui passi alpini (Presolana, Vivione, San Marco)" }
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
    "Evita movimenti di camera simultanei: muovi il drone su un solo asse (rettilineo puro o 90° Nadir) per monumentalità cinematografica",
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
