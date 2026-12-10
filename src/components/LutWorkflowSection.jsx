import React, { useState } from 'react';
import { Download, Sliders, Layers, Smartphone, Check, Copy, Sparkles, Film, ArrowRight, ShieldCheck, AlertCircle, Settings, HardDrive, Plane } from 'lucide-react';

export default function LutWorkflowSection() {
  const [activeTab, setActiveTab] = useState('luts'); // 'luts' | 'davinci' | 'iphone'
  const [copiedText, setCopiedText] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const luts = [
    {
      id: 'autumn_rust',
      filename: 'PLF_Autumn_Rust_Rec709.cube',
      title: 'PLF Autumn Rust (Rec.709 Creative)',
      badge: 'FOLIAGE & WARMTH',
      accentColor: 'from-amber-500/20 to-orange-600/20 border-amber-500/40 text-amber-400',
      tagColor: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      description: 'Motore filmico PLF calibrato per Rec.709: curva ad S profonda con ombre pulite (zero black crush), roll-off morbido sulle alte luci e viraggio organico di verdi e gialli verso rame/ruggine autunnale e ocra bruciata con densità sottrattiva, desaturazione dei ciano e protezione Vectorscope sugli incarnati.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Autumn_Rust_Rec709.cube',
        bestFor: 'Boschi e valli alpine (Val Seriana, Val di Scalve, Presolana), golden hour, contrasti caldi autunnali.'
      }
    },
    {
      id: 'nolan_cinematic',
      filename: 'PLF_Nolan_Cinematic_Rec709.cube',
      title: 'PLF Nolan Cinematic 70mm (Rec.709 Creative)',
      badge: 'IMAX 70MM CONTRAST',
      accentColor: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/40 text-cyan-400',
      tagColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      description: 'Ispirata a Kodak Vision3 70mm e alla regia di Christopher Nolan su input Rec.709. Neri puliti ad alta densità con sfumatura acciaio-teal nelle ombre, verdi attenuati naturali, alte luci controllate con roll-off setoso e incarnati fedeli.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Nolan_Cinematic_Rec709.cube',
        bestFor: 'Crinali e vette alpine, architettura, scene ad alto contrasto, notturne e sequenze ritmiche serrate.'
      }
    },
    {
      id: 'dark_knight_rises',
      filename: 'PLF_Dark_Knight_Rises_Rec709.cube',
      title: 'PLF Dark Knight Rises (Rec.709 Creative)',
      badge: 'GOTHAM IMAX 65MM',
      accentColor: 'from-blue-600/25 to-slate-700/25 border-blue-500/40 text-blue-300',
      tagColor: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
      description: 'Ispirata alla fotografia IMAX 65mm / Kodak Vision3 500T di Wally Pfister in "Il Cavaliere Oscuro — Il Ritorno": neri ossidiana profondi, ombre fredde Gotham acciaio-cobalto, cemento invernale desaturato con altissima densità sottrattiva, verdi soppressi e accenti caldi sodio/fuoco controllati.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Dark_Knight_Rises_Rec709.cube',
        bestFor: 'Notturne urbane, architettura monumentale, roccia/cemento invernale, ora blu e silhouette epiche.'
      }
    },
    {
      id: 'dark_netflix',
      filename: 'PLF_Dark_Netflix_Rec709.cube',
      title: 'Dark — Serie Netflix (Rec.709 Creative)',
      badge: 'RAINY NOIR & PINE',
      accentColor: 'from-emerald-500/20 to-slate-600/20 border-emerald-500/40 text-emerald-400',
      tagColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      description: 'Ispirata alla fotografia di Nikolaus Summerer in Dark (Netflix). Ombre profonde color ossidiana-ardesia, foreste di pini virate al verde muschio cupo e desaturato, cieli piovosi grigio-ciano e conservazione selettiva dei gialli/ocra con incarnati freddi ma naturali.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Dark_Netflix_Rec709.cube',
        bestFor: 'Boschi di conifere con pioggia o nebbia (Val di Scalve, Passo del Vivione, Val Taleggio), atmosfere misteriose.'
      }
    },
    {
      id: 'inception_tenet',
      filename: 'PLF_Inception_Tenet_Rec709.cube',
      title: 'Inception / Tenet (Rec.709 Creative)',
      badge: 'ARCHITECTURAL THRILLER',
      accentColor: 'from-sky-500/20 to-indigo-600/20 border-sky-500/40 text-sky-400',
      tagColor: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
      description: 'Estetica 65mm/70mm IMAX alla Wally Pfister / Hoyte van Hoytema: contrasto scolpito con neri pulitissimi, ombre acciaio-cobalto fredde e tese, verdi architettonici attenuati e accenti ottone/ambra controllati sulle alte luci.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Inception_Tenet_Rec709.cube',
        bestFor: 'Architettura urbana/alpina, dighe, tornanti di montagna, riprese aeree con DJI Mini 5 Pro o slow-motion 60p/120p.'
      }
    },
    {
      id: 'revenant',
      filename: 'PLF_Revenant_Rec709.cube',
      title: 'The Revenant (Rec.709 Creative)',
      badge: 'ARCTIC WILDERNESS',
      accentColor: 'from-slate-400/20 to-cyan-600/20 border-slate-400/40 text-slate-300',
      tagColor: 'bg-slate-400/10 text-slate-200 border-slate-400/30',
      description: 'Luce naturale cruda alla Emmanuel Lubezki: ombre blu ghiaccio/ardesia, alte luci bianco-argento senza finte dominanti calde, marroni di corteccia e roccia autentici, pini invernali cupi e incarnati realistici da freddo alpino.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Revenant_Rec709.cube',
        bestFor: 'Neve, passi alpini in inverno (Presolana, Crocedomini, San Marco), ora blu e cielo coperto.'
      }
    },
    {
      id: 'hill_house',
      filename: 'PLF_Hill_House_Rec709.cube',
      title: 'The Haunting of Hill House (Rec.709 Creative)',
      badge: 'VELVET NOCTURNE',
      accentColor: 'from-indigo-500/20 to-purple-700/20 border-indigo-500/40 text-indigo-300',
      tagColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
      description: 'Fotografia gotica alla Michael Fimognari: neri vellutati leggermente sollevati con sottotono indaco notturno, luci pratiche color mogano/candela calda sulle alte luci, verdi soppressi e volti luminosi che emergono dal buio.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Hill_House_Rec709.cube',
        bestFor: 'Interni con lampade pratiche, borghi storici di sera (Clusone, Rovetta), studio synth Laoum con iPhone 16 Pro 1x f/1.78.'
      }
    },
    {
      id: 'arrival',
      filename: 'PLF_Arrival_Rec709.cube',
      title: 'Arrival (Rec.709 Creative)',
      badge: 'MISTY CONTEMPLATIVE',
      accentColor: 'from-teal-500/20 to-neutral-600/20 border-teal-500/40 text-teal-300',
      tagColor: 'bg-teal-500/10 text-teal-300 border-teal-500/30',
      description: 'Estetica sospesa e nebbiosa alla Denis Villeneuve / Bradford Young: neri carbone morbidi e sollevati (milky film lift), contrasto contenuto, alte luci opalescenti da cielo nuvoloso e palette desaturata grigio-teal da cui affiorano delicati toni pelle.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Arrival_Rec709.cube',
        bestFor: 'Nebbia bassa in valle, campi lunghi monumentali alla Villeneuve, riprese meditative sui laghi.'
      }
    },
    {
      id: 'interstellar',
      filename: 'PLF_Interstellar_Rec709.cube',
      title: 'Interstellar (Rec.709 Creative)',
      badge: '70MM KODAK VISION3',
      accentColor: 'from-amber-400/20 to-blue-700/20 border-amber-400/40 text-amber-300',
      tagColor: 'bg-amber-400/10 text-amber-300 border-amber-400/30',
      description: 'Dualità cromatica 70mm di Interstellar: alte luci polverose color grano/ocra dorato in contrasto con ombre profonde blu notte/cosmo, curva ad S analogica ricca di densità sottrattiva e incarnati caldi naturali.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Interstellar_Rec709.cube',
        bestFor: 'Tramonti, luce radente pomeridiana sui prati alpini, campi larghi drammatici e ritratti controluce.'
      }
    },
    {
      id: 'odissea',
      filename: 'PLF_Odissea_Mythic_Rec709.cube',
      title: 'Odissea (Rec.709 Creative)',
      badge: 'EPIC MEDITERRANEAN',
      accentColor: 'from-orange-500/20 to-teal-600/20 border-orange-500/40 text-orange-300',
      tagColor: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
      description: 'Look epico 70mm da kolossal mitologico: ombre marine profonde blu-Egeo/ciano, alte luci terracotta, bronzo antico e pietra dorata dal sole, vegetazione vira verso l\'ulivo asciutto e incarnati abbronzati scolpiti.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Odissea_Mythic_Rec709.cube',
        bestFor: 'Lago di Garda, Lago d\'Idro, coste, rocce calcaree assolate, riprese epiche con drone DJI Mini 5 Pro.'
      }
    },
    {
      id: 'kodak2383_bonus',
      filename: 'PLF_Kodak2383_FilmPrint_Rec709.cube',
      title: 'Kodak 2383 Film Print D65 (Rec.709 Creative)',
      badge: 'BONUS • EVERYDAY FILM',
      accentColor: 'from-rose-500/20 to-amber-500/20 border-rose-500/40 text-rose-300',
      tagColor: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
      description: 'La scelta bonus per completare l\'arsenale: mentre le altre 10 LUT offrono firme stilistiche forti, questa è la tua pellicola di stampa universale quotidiana (Kodak 2383 D65) con colori veri, verdi naturali non digitali, alte luci cremose e pelle perfetta in ogni situazione.',
      specs: {
        input: 'Rec.709 Normal SDR (iPhone 16 Pro) / Post-CST DJI D-Log M',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        resolvePath: 'PLF Grading/PLF_Kodak2383_FilmPrint_Rec709.cube',
        bestFor: 'Uso universale diurno su iPhone 16 Pro SDR e Mini 5 Pro, ritratti con Sabrina, documentari e scene con resa naturale.'
      }
    }
  ];

  const davinciNodes = [
    {
      node: '01',
      name: 'NOISE',
      role: 'Pulizia Sensore & Bilanciamento Preliminare',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-400',
      badge: 'COLOR_CH_STRIP',
      details: [
        'Progetto RCM Custom: Input Rec.709 / Gamma 2.4 → Timeline DWG / DI (SDR 100)',
        'Clip DJI Mini 5 Pro: Input = Same as Timeline (MAI Bypass!) nel gruppo "DJI"',
        'Group Pre-Clip "DJI": CST (DJI D-Gamut / D-Log → DWG / DI) o LUT DJI 65pt',
        'Nodo 01 NOISE: riduzione rumore spaziale/temporale leggera sulle ombre D-Log M'
      ],
      tip: 'Usa lo script Setup_Progetto_iPhone_DJI_4K60.lua o Raggruppa_Clip_DJI.lua da Workspace > Scripts per creare gruppo, bin e 6 nodi in 1 click!'
    },
    {
      node: '02',
      name: 'ESP/CONTR',
      role: 'Esposizione, Lift, Gain & Pivot',
      color: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
      badge: 'Primary Tone',
      details: [
        'Allinea l\'esposizione delle clip DJI D-Log M al livello delle clip iPhone SDR',
        'Regola Offset, Lift, Gamma e Gain in spazio DaVinci Wide Gamut',
        'Usa Contrast e Pivot (0.435) senza chiudere troppo le ombre iPhone',
        'Monitora il Waveform 0–1023 su Monitoraggio 1080p 60'
      ],
      tip: 'Su iPhone 16 Pro Normal SDR basta un micro-aggiustamento di Offset (-0.02 / -0.05) e Lift per pareggiare la densità del drone.'
    },
    {
      node: '03',
      name: 'WB/TEMP',
      role: 'Bilanciamento Bianco & Match Camere',
      color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400',
      badge: 'Color Match',
      details: [
        'Pareggia Temperatura e Tint tra cielo/erba del Mini 5 Pro e l\'iPhone 16 Pro',
        'Usa le barre RGB Parade per allineare ombre e alte luci neutre',
        'Correggi eventuali dominanti verdi o magenta tipiche delle ore di transizione',
        'Mantieni il punto di bianco uniforme prima di applicare qualsiasi LUT'
      ],
      tip: 'Bilanciando WB/TEMP prima del Nodo LOOK, qualsiasi delle 11 LUT reagirà in modo identico passando da iPhone a Drone.'
    },
    {
      node: '04',
      name: 'SAT/COL',
      role: 'Saturazione, Hues & Protezione Pelle',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
      badge: 'Hue Curves',
      details: [
        'Hue vs Hue: armonizza i verdi del bosco tra sensore iPhone e DJI Mini 5 Pro',
        'Hue vs Sat: desatura ciano e verdi digitali eccessivi al sole',
        'Color Boost: ravviva i toni spenti preservando gli incarnati',
        'Verifica i volti sulla Skin Tone Line del Vectorscopio (57°)'
      ],
      tip: 'Usa questo nodo per rendere identici i verdi della vegetazione tra la lente 1x dell\'iPhone e l\'obiettivo f/1.7 del Mini 5 Pro.'
    },
    {
      node: '05',
      name: 'LOOK',
      role: '11 LUT Creative Rec.709 (PLF)',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
      badge: 'PLF 3D Engine',
      details: [
        'Applica una delle 11 LUT PLF_*_Rec709.cube (o il plugin PLF Color / PLF Grading)',
        'Regola Key Output Gain tra 0.55 e 0.85 su clip iPhone SDR già contrastate',
        'Usa il plugin PLF Color in questo slot per look Teal & Orange con neri puri',
        'Group Post-Clip lasciato vuoto: ogni look è dosabile clip per clip'
      ],
      tip: 'Su 4K 60fps in DWG / SDR 100 le 11 LUT PLF_*_Rec709.cube mantengono le luci morbide grazie all\'Output DRT DaVinci.'
    },
    {
      node: '06',
      name: 'DET/GRAIN',
      role: 'Glow, Grana 35mm & Dettaglio Finale',
      color: 'border-red-500/40 bg-red-500/10 text-red-400',
      badge: 'Master Polish',
      details: [
        'Film Grain: profilo 35mm fine (0.18–0.22) per fondere la grana tra iPhone e DJI',
        'Glow / Halation leggero (Opacity 0.14–0.20) per ammorbidire i contorni iPhone',
        'Micro-sharpening solo se necessario sulle clip morbide in D-Log M',
        'Vignettatura ellittica morbida (-0.05) e verifica Scopes 0–1023'
      ],
      tip: 'Tutti e 6 i nodi (NOISE → ESP/CONTR → WB/TEMP → SAT/COL → LOOK → DET/GRAIN) sono pre-caricati in automatico da COLOR_CH_STRIP.drx!'
    }
  ];

  return (
    <section id="lut-workflow" className="py-16 border-b border-carbon-800 bg-carbon-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              REC.709 WORKFLOW & DUAL-CAMERA COLOR SCIENCE
            </div>
            <h2 className="text-2xl sm:text-3xl font-mono font-bold text-neutral-100 tracking-tight">
              3D LUTs Creative, iPhone 16 Pro SDR & DJI Mini 5 Pro
            </h2>
            <p className="text-sm text-neutral-400 font-mono mt-1 max-w-3xl">
              File <span className="text-cinema-amber font-semibold">.cube 33x33x33 (Rec.709 → Rec.709)</span> calibrati per funzionare direttamente sulle clip <span className="text-neutral-200">iPhone 16 Pro Normal SDR</span> e in coda alle clip <span className="text-neutral-200">DJI Mini 5 Pro D-Log M</span> tramite RCM. Scarica le 11 LUT e applica la sequenza a 5 nodi in DaVinci Resolve.
            </p>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex bg-carbon-900 border border-carbon-800 p-1 rounded-lg mt-6 md:mt-0 font-mono text-xs">
            <button
              onClick={() => setActiveTab('luts')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'luts'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Download 11 LUTs
            </button>
            <button
              onClick={() => setActiveTab('davinci')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'davinci'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              6 Nodi &amp; 4K60 RCM
            </button>
            <button
              onClick={() => setActiveTab('iphone')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'iphone'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Setup iPhone & RCM
            </button>
          </div>
        </div>

        {/* TAB 1: DOWNLOAD LUTS & SPEC SHEETS */}
        {activeTab === 'luts' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {luts.map((lut) => {
                const downloadUrl = `${import.meta.env.BASE_URL}luts/${lut.filename}`;
                return (
                  <div
                    key={lut.id}
                    className="rounded-xl border border-carbon-800 bg-carbon-900/60 p-6 flex flex-col justify-between hover:border-carbon-700 transition relative overflow-hidden group shadow-xl"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-cinema-amber/5 via-transparent to-transparent pointer-events-none rounded-tr-xl" />

                    <div>
                      {/* Header Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${lut.tagColor}`}>
                          {lut.badge}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1">
                          <HardDrive className="w-3.5 h-3.5 text-neutral-400" />
                          33x33x33 REC.709
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-mono font-bold text-neutral-100 group-hover:text-cinema-amber transition">
                        {lut.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-neutral-300 font-mono mt-2 leading-relaxed">
                        {lut.description}
                      </p>

                      {/* Spec Sheet Table */}
                      <div className="mt-5 space-y-2.5 bg-carbon-950/80 p-4 rounded-lg border border-carbon-800/80 font-mono text-xs">
                        <div className="flex justify-between items-center gap-4 border-b border-carbon-850 pb-2">
                          <span className="text-neutral-400 shrink-0">Input Atteso:</span>
                          <span className="text-neutral-200 font-semibold text-right">{lut.specs.input}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-carbon-850 pb-2">
                          <span className="text-neutral-400">Target Output:</span>
                          <span className="text-neutral-200 font-semibold">{lut.specs.output}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-carbon-850 pb-2">
                          <span className="text-neutral-400">Coordinate Griglia:</span>
                          <span className="text-cinema-amber font-semibold">{lut.specs.dimensions}</span>
                        </div>
                        <div className="flex flex-col gap-1 border-b border-carbon-850 pb-2">
                          <span className="text-neutral-400">Percorso DaVinci Resolve LUT:</span>
                          <div className="flex items-center justify-between bg-carbon-900 px-2 py-1 rounded text-[11px] text-cinema-cyan font-mono border border-carbon-800">
                            <span className="truncate">{lut.specs.resolvePath}</span>
                            <button
                              onClick={() => copyToClipboard(lut.specs.resolvePath, `path_${lut.id}`)}
                              className="ml-2 text-neutral-400 hover:text-neutral-200 transition p-1"
                              title="Copia percorso Resolve"
                            >
                              {copiedText === `path_${lut.id}` ? (
                                <Check className="w-3.5 h-3.5 text-cinema-amber" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1 pt-1">
                          <span className="text-neutral-400">Scenari Consigliati:</span>
                          <span className="text-neutral-300 text-[11px] leading-relaxed">{lut.specs.bestFor}</span>
                        </div>
                      </div>
                    </div>

                    {/* Download Action Footer */}
                    <div className="mt-6 pt-4 border-t border-carbon-800/80 flex flex-col sm:flex-row gap-3 items-center justify-between">
                      <div className="text-[11px] font-mono text-neutral-400">
                        File pronto in Resolve & Download:
                        <span className="block text-neutral-300 font-semibold truncate max-w-xs">{lut.filename}</span>
                      </div>

                      <a
                        href={downloadUrl}
                        download={lut.filename}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cinema-amber to-amber-600 hover:from-amber-400 hover:to-amber-500 text-carbon-950 font-mono font-bold text-xs tracking-wider shadow-lg shadow-cinema-amber/15 transition active:scale-95"
                      >
                        <Download className="w-4 h-4" />
                        SCARICA .CUBE
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick summary banner */}
            <div className="bg-carbon-900/40 border border-carbon-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-300">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cinema-amber/10 border border-cinema-amber/30 flex items-center justify-center text-cinema-amber flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-neutral-100">Standard LUT 3D Creative Rec.709</div>
                  <div className="text-neutral-400 text-[11px]">
                    Tutti gli 11 file .cube sono generati a 35.937 righe RGB [0.000000, 1.000000] e calibrati per Rec.709 (iPhone 16 Pro Normal SDR + uscita RCM/CST di DJI Mini 5 Pro).
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('iphone')}
                className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-carbon-800 hover:bg-carbon-700 text-cinema-amber border border-cinema-amber/30 transition text-xs font-mono"
              >
                <span>Vedi Workflow iPhone + Drone RCM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DAVINCI RESOLVE 5-NODE SEQUENCE */}
        {activeTab === 'davinci' && (
          <div className="space-y-8">
            <div className="bg-carbon-900/40 border border-carbon-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-carbon-800">
                <div>
                  <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-1">
                    CHANNEL STRIP NEUTRA + PIPELINE 4K UHD 60FPS
                  </div>
                  <h3 className="text-xl font-mono font-bold text-neutral-100">
                    Channel Strip a 6 Nodi (<code className="text-cinema-cyan">COLOR_CH_STRIP.drx</code>) &amp; RCM 4K 60fps
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    Applicata automaticamente su tutte le clip iPhone 16 Pro (Normal SDR) e DJI Mini 5 Pro (D-Log M) insieme su timeline 3840×2160 60fps.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 bg-carbon-950 px-3 py-1.5 rounded-lg border border-carbon-800">
                  <Film className="w-4 h-4 text-cinema-cyan" />
                  Preset: 4K60_RCM_DWG_iPhone_DJI
                </div>
              </div>

              {/* Node Flow Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {davinciNodes.map((n) => (
                  <div
                    key={n.node}
                    className={`rounded-xl border p-4 bg-carbon-950 flex flex-col justify-between relative shadow-lg ${n.color}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-carbon-900 border border-current">
                          NODO {n.node}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-400 uppercase">
                          {n.badge}
                        </span>
                      </div>

                      <h4 className="text-sm font-mono font-bold text-neutral-100 mb-1">
                        {n.name}
                      </h4>
                      <div className="text-[11px] font-mono text-cinema-amber mb-3">
                        {n.role}
                      </div>

                      <ul className="space-y-1.5 text-[11px] font-mono text-neutral-300">
                        {n.details.map((d, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-1.5">
                            <span className="text-neutral-400 mt-0.5">•</span>
                            <span className="leading-snug">{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-3 border-t border-carbon-800 text-[10px] font-mono text-neutral-400 italic">
                      <span className="font-bold text-neutral-300 not-italic">Pro Tip: </span>
                      {n.tip}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical DaVinci Copy Block */}
            <div className="bg-carbon-900/60 border border-carbon-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="font-mono text-sm font-bold text-neutral-100 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cinema-amber" />
                  Riepilogo Impostazioni Progetto 4K 60fps (<code className="text-cinema-amber">4K60_RCM_DWG_iPhone_DJI</code>)
                </div>
                <button
                  onClick={() =>
                    copyToClipboard(
                      'Project Preset: 4K60_RCM_DWG_iPhone_DJI\nTimeline: 3840x2160 (4K UHD) | 60 fps | Mismatch: Scale full frame with crop (scaleToCrop) | Monitoring: 1080p 60\nColor Science: DaVinci YRGB Color Managed (Custom, Separate color space and gamma = ON, Color space aware tools = ON)\nInput: Rec.709 / Gamma 2.4 | Timeline: DaVinci WG / DaVinci Intermediate (SDR 100) | Output: Rec.709 / Gamma 2.4 (Input & Output DRT: DaVinci)\nDJI Mini 5 Pro: Input Color Space = Same as Timeline (MAI Bypass!) -> Group "DJI" Pre-Clip CST: DJI D-Gamut / DJI D-Log -> DWG / DI (Tone/Gamut Mapping: None)\nBins: 01_iPhone_16_Pro_SDR | 02_DJI_Mini_5_Pro_Log | 03_Audio_Musica | 6-Node Strip: COLOR_CH_STRIP.drx',
                      'rcm_block'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-carbon-800 hover:bg-carbon-700 text-neutral-300 text-xs font-mono transition border border-carbon-700"
                >
                  {copiedText === 'rcm_block' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cinema-amber" />
                      <span className="text-cinema-amber">Copiato!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copia Preset 4K60</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Timeline &amp; Monitoring</div>
                  <div className="text-cinema-amber font-semibold mt-0.5">3840×2160 • 60 fps</div>
                  <div className="text-neutral-300 text-[11px]">Scale full frame with crop · 1080p 60</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">RCM Custom (Separate CS/γ ON)</div>
                  <div className="text-cinema-cyan font-semibold mt-0.5">DaVinci WG / Intermediate</div>
                  <div className="text-neutral-300 text-[11px]">SDR 100 nits · In/Out Rec.709 γ2.4</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Gruppo DJI (No Doppia Conv.)</div>
                  <div className="text-neutral-100 font-semibold mt-0.5">Same as Timeline (MAI Bypass)</div>
                  <div className="text-neutral-300 text-[11px]">Pre-Clip CST D-Log → DWG · Post vuoto</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Bin &amp; Channel Strip 1-Click</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">COLOR_CH_STRIP.drx (6 Nodi)</div>
                  <div className="text-neutral-300 text-[11px]">Script: Setup_Progetto_iPhone_DJI_4K60.lua</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: IPHONE 16 PRO SDR & DJI MINI 5 PRO RCM SETUP */}
        {activeTab === 'iphone' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Card 1: iPhone 16 Pro Settings */}
              <div className="rounded-xl border border-carbon-800 bg-carbon-900/60 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cinema-amber uppercase mb-2">
                    <Smartphone className="w-4 h-4" />
                    Fase 1: Impostazioni iPhone 16 Pro
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-3">
                    Configurare l'iPhone in Video Normal SDR (Rec.709)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Non servono rig esterni né app complesse: registrando nella modalità video nativa <span className="text-cinema-amber font-semibold">Normal SDR</span> a 4K ottieni clip veloci da montare, zero artefatti HDR bruciati e match diretto con le 11 LUT Rec.709.
                  </p>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        1
                      </span>
                      <div className="text-neutral-300">
                        Apri <span className="text-neutral-100 font-semibold">Impostazioni → Fotocamera → Registra Video</span> e scegli <span className="text-cinema-amber font-bold">4K a 60 fps</span> per avere sincronia 1:1 nativa con il DJI Mini 5 Pro sulla timeline 4K 60fps.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        2
                      </span>
                      <div className="text-neutral-300">
                        Imposta <span className="text-red-300 font-bold">Video HDR: DISATTIVATO</span> e lascia <span className="text-red-300 font-bold">Apple Log / ProRes: DISATTIVATO</span> per restare in spazio Rec.709 SDR pulito.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        3
                      </span>
                      <div className="text-neutral-300">
                        Prima di registrare tocca il soggetto per mettere a fuoco e abbassa il cursore esposizione a <span className="text-cinema-amber font-semibold">-0.3 EV</span> in pieno sole per salvare nuvole e rocce chiare.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        4
                      </span>
                      <div className="text-neutral-300">
                        Usa sempre e solo le focali ottiche scatto-fisso (<span className="text-neutral-100 font-semibold">0.5x, 1x, 2x, 5x</span>) evitando lo zoom digitale pizzicato tra una lente e l'altra.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Con OIS di 2ª generazione attivo puoi girare a mano libera senza rig o stabilizzatori esterni!</span>
                </div>
              </div>

              {/* Card 2: DaVinci Resolve Dual-Camera RCM Setup */}
              <div className="rounded-xl border border-carbon-800 bg-carbon-900/60 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cinema-cyan uppercase mb-2">
                    <Plane className="w-4 h-4" />
                    Fase 2: DaVinci Resolve RCM + DJI D-Log M
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-3">
                    Unire iPhone SDR & Mini 5 Pro senza Lag né Clip Sovraesposte
                  </h3>

                  <div className="p-3.5 rounded-lg bg-red-500/15 border border-red-500/40 text-red-200 font-mono text-xs mb-4">
                    <div className="flex items-center gap-2 font-bold text-red-300 mb-1">
                      <AlertCircle className="w-4 h-4" />
                      REGOLA FONDAMENTALE: NIENTE HDR / LOG SU IPHONE · MAI BYPASS SU DJI
                    </div>
                    Tieni iPhone in <span className="text-white font-bold underline">Normal SDR Rec.709</span> e su DJI imposta <code className="text-cinema-cyan">Input Color Space → Same as Timeline</code> (MAI <code className="text-red-300">Bypass Color Management</code>, che salterebbe anche l'Output Transform!). La conversione avviene solo nel <code className="text-cinema-cyan">Group Pre-Clip "DJI"</code>.
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Progetto 4K 60fps &amp; Scaling</div>
                        <div className="text-neutral-400 text-[11px]">3840×2160 • 60fps • Monitoring 1080p 60</div>
                      </div>
                      <span className="text-cinema-amber font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Scale full frame with crop
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">RCM Custom (Separate CS &amp; γ ON)</div>
                        <div className="text-neutral-400 text-[11px]">In: Rec.709 γ2.4 • TL: DWG/DI SDR 100 • Out: γ2.4</div>
                      </div>
                      <span className="text-emerald-400 font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Input/Out DRT: DaVinci
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Clip DJI + Channel Strip</div>
                        <div className="text-neutral-400 text-[11px]">Group "DJI" Pre-Clip CST + COLOR_CH_STRIP.drx</div>
                      </div>
                      <span className="text-cinema-cyan font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Bin: 01_iPhone / 02_DJI / 03_Audio
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Automazione Lua 1-Click</div>
                        <div className="text-neutral-400 text-[11px]">Workspace → Scripts → Utility</div>
                      </div>
                      <span className="text-neutral-200 font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Setup_Progetto_iPhone_DJI_4K60
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-carbon-800">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-100 mb-2">
                    <Settings className="w-4 h-4 text-cinema-amber" />
                    Script 1-Click &amp; Playback Zero Lag (H.265 4K 60fps)
                  </div>
                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 text-xs font-mono text-neutral-300 leading-relaxed">
                    Lancia <code className="text-cinema-cyan">Setup_Progetto_iPhone_DJI_4K60.lua</code> (o <code className="text-cinema-cyan">Raggruppa_Clip_DJI.lua</code>) da <span className="text-neutral-100 font-semibold">Workspace → Scripts</span> per configurare tutto e salvare il preset <code className="text-cinema-amber">4K60_RCM_DWG_iPhone_DJI</code>. In editing usa <span className="text-cinema-amber font-bold">Proxy 1/4</span> + <span className="text-cinema-cyan font-bold">Render Cache: Smart</span>.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
