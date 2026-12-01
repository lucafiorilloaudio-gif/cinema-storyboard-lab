import React, { useState } from 'react';
import { Download, Sliders, Layers, Camera, Check, Copy, Sparkles, Film, ArrowRight, ShieldCheck, AlertCircle, Eye, Settings, HelpCircle, HardDrive } from 'lucide-react';

export default function LutWorkflowSection() {
  const [activeTab, setActiveTab] = useState('luts'); // 'luts' | 'davinci' | 'sony'
  const [copiedText, setCopiedText] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const luts = [
    {
      id: 'autumn_rust',
      filename: 'PLF_Autumn_Rust_SLog3_to_Rec709.cube',
      title: 'PLF Autumn Rust (S-Log3 to Rec.709)',
      badge: 'FOLIAGE & WARMTH',
      accentColor: 'from-amber-500/20 to-orange-600/20 border-amber-500/40 text-amber-400',
      tagColor: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      description: 'Ricostruita sul motore filmico ACES PLF: curva ad S profonda con ombre pulite (zero black crush), roll-off morbido sulle alte luci e viraggio organico di verdi e gialli verso rame/ruggine autunnale e ocra bruciata con densità sottrattiva, desaturazione dei ciano e protezione Vectorscope sugli incarnati.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Autumn_Rust_SLog3_to_Rec709.cube',
        bestFor: 'Boschi e valli alpine (Val Seriana, Val di Scalve, Presolana), golden hour, contrasti caldi autunnali.'
      }
    },
    {
      id: 'nolan_cinematic',
      filename: 'PLF_Nolan_Cinematic_SLog3_to_Rec709.cube',
      title: 'PLF Nolan Cinematic 70mm (S-Log3 to Rec.709)',
      badge: 'IMAX 70MM CONTRAST',
      accentColor: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/40 text-cyan-400',
      tagColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      description: 'Ricostruita sul motore filmico ACES PLF ispirato a Kodak Vision3 70mm e alla regia di Christopher Nolan. Neri puliti ad alta densità con sfumatura acciaio-teal nelle ombre, verdi attenuati naturali, alte luci controllate con roll-off setoso e incarnati fedeli.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Nolan_Cinematic_SLog3_to_Rec709.cube',
        bestFor: 'Crinali e vette alpine, architettura, scene ad alto contrasto, notturne e scene di forte tensione ritmica.'
      }
    },
    {
      id: 'dark_knight_rises',
      filename: 'PLF_Dark_Knight_Rises_SLog3_to_Rec709.cube',
      title: 'PLF Dark Knight Rises (Il Cavaliere Oscuro — Il Ritorno)',
      badge: 'GOTHAM IMAX 65MM',
      accentColor: 'from-blue-600/25 to-slate-700/25 border-blue-500/40 text-blue-300',
      tagColor: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
      description: 'Ispirata alla fotografia IMAX 65mm / Kodak Vision3 500T di Wally Pfister in "Il Cavaliere Oscuro — Il Ritorno": neri ossidiana profondi e densi, ombre fredde Gotham acciaio-cobalto, cemento invernale desaturato con altissima densità sottrattiva, verdi fortemente soppressi e accenti caldi sodio/fuoco controllati sulle alte luci.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Dark_Knight_Rises_SLog3_to_Rec709.cube',
        bestFor: 'Notturne urbane, architettura monumentale, roccia/cemento invernale, riprese drammatiche in ora blu e silhouette epiche.'
      }
    },
    {
      id: 'dark_netflix',
      filename: 'PLF_Dark_Netflix_SLog3_to_Rec709.cube',
      title: 'Dark — Serie Netflix (Winden Forest)',
      badge: 'RAINY NOIR & PINE',
      accentColor: 'from-emerald-500/20 to-slate-600/20 border-emerald-500/40 text-emerald-400',
      tagColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      description: 'Ispirata alla fotografia di Nikolaus Summerer in Dark (Netflix). Ombre profonde color ossidiana-ardesia, foreste di pini virate al verde muschio cupo e desaturato, cieli piovosi grigio-ciano e conservazione selettiva dei gialli/ocra (stile impermeabile giallo di Jonas) con incarnati freddi ma naturali.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Dark_Netflix_SLog3_to_Rec709.cube',
        bestFor: 'Boschi di conifere con pioggia o nebbia (Val di Scalve, Passo del Vivione, Val Taleggio), atmosfere misteriose.'
      }
    },
    {
      id: 'inception_tenet',
      filename: 'PLF_Inception_Tenet_SLog3_to_Rec709.cube',
      title: 'Inception / Tenet (IMAX Steel)',
      badge: 'ARCHITECTURAL THRILLER',
      accentColor: 'from-sky-500/20 to-indigo-600/20 border-sky-500/40 text-sky-400',
      tagColor: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
      description: 'Estetica 65mm/70mm IMAX alla Wally Pfister / Hoyte van Hoytema: contrasto scolpito con neri pulitissimi, ombre acciaio-cobalto fredde e tese, verdi architettonici fortemente attenuati e accenti ottone/ambra controllati sulle alte luci.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Inception_Tenet_SLog3_to_Rec709.cube',
        bestFor: 'Architettura urbana/alpina, dighe, tornanti di montagna, scene di azione con DJI Mini 5 Pro o slow-motion 60p/120p.'
      }
    },
    {
      id: 'revenant',
      filename: 'PLF_Revenant_SLog3_to_Rec709.cube',
      title: 'The Revenant (Winter Twilight)',
      badge: 'ARCTIC WILDERNESS',
      accentColor: 'from-slate-400/20 to-cyan-600/20 border-slate-400/40 text-slate-300',
      tagColor: 'bg-slate-400/10 text-slate-200 border-slate-400/30',
      description: 'Luce naturale cruda alla Emmanuel Lubezki: ombre blu ghiaccio/ardesia, alte luci bianco-argento senza finte dominanti calde, marroni di corteccia e roccia autentici, pini invernali cupi e incarnati realistici da freddo alpino.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Revenant_SLog3_to_Rec709.cube',
        bestFor: 'Neve, passi alpini in inverno (Presolana, Crocedomini, San Marco), ora blu e cielo coperto.'
      }
    },
    {
      id: 'hill_house',
      filename: 'PLF_Hill_House_SLog3_to_Rec709.cube',
      title: 'The Haunting of Hill House (Gothic)',
      badge: 'VELVET NOCTURNE',
      accentColor: 'from-indigo-500/20 to-purple-700/20 border-indigo-500/40 text-indigo-300',
      tagColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
      description: 'Fotografia gotica alla Michael Fimognari: neri vellutati leggermente sollevati con sottotono indaco notturno, luci pratiche color mogano/candela calda sulle alte luci, verdi soppressi e volti luminosi che emergono dal buio.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Hill_House_SLog3_to_Rec709.cube',
        bestFor: 'Interni con lampade pratiche, borghi storici di sera (Clusone, Rovetta), studio synth Laoum in low-key (ISO 2500).'
      }
    },
    {
      id: 'arrival',
      filename: 'PLF_Arrival_SLog3_to_Rec709.cube',
      title: 'Arrival (Villeneuve / Bradford Young)',
      badge: 'MISTY CONTEMPLATIVE',
      accentColor: 'from-teal-500/20 to-neutral-600/20 border-teal-500/40 text-teal-300',
      tagColor: 'bg-teal-500/10 text-teal-300 border-teal-500/30',
      description: 'Estetica sospesa e nebbiosa: neri carbone morbidi e sollevati (milky film lift), contrasto contenuto, alte luci opalescenti da cielo nuvoloso e palette desaturata grigio-teal da cui affiorano delicati toni caldi della pelle.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Arrival_SLog3_to_Rec709.cube',
        bestFor: 'Nebbia bassa in valle, campi lunghi monumentali alla Villeneuve, riprese meditative sui laghi.'
      }
    },
    {
      id: 'interstellar',
      filename: 'PLF_Interstellar_SLog3_to_Rec709.cube',
      title: 'Interstellar (Vision3 Dust & Cosmos)',
      badge: '70MM KODAK VISION3',
      accentColor: 'from-amber-400/20 to-blue-700/20 border-amber-400/40 text-amber-300',
      tagColor: 'bg-amber-400/10 text-amber-300 border-amber-400/30',
      description: 'Dualità cromatica 70mm di Interstellar: alte luci polverose color grano/ocra dorato in contrasto con ombre profonde blu notte/cosmo, curva ad S analogica ricca di densità sottrattiva e incarnati caldi naturali.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Interstellar_SLog3_to_Rec709.cube',
        bestFor: 'Tramonti, luce radente pomeridiana sui prati alpini, campi larghi drammatici e ritratti controluce.'
      }
    },
    {
      id: 'odissea',
      filename: 'PLF_Odissea_Mythic_SLog3_to_Rec709.cube',
      title: 'Odissea (Mythic Bronze & Aegean 70mm)',
      badge: 'EPIC MEDITERRANEAN',
      accentColor: 'from-orange-500/20 to-teal-600/20 border-orange-500/40 text-orange-300',
      tagColor: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
      description: 'Look epico 70mm da kolossal mitologico: ombre marine profonde blu-Egeo/ciano, alte luci terracotta, bronzo antico e pietra dorata dal sole, vegetazione vira verso l\'ulivo asciutto e incarnati abbronzati scolpiti.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Odissea_Mythic_SLog3_to_Rec709.cube',
        bestFor: 'Lago di Garda, Lago d\'Idro, coste, rocce calcaree assolate, riprese epiche con drone DJI Mini 5 Pro.'
      }
    },
    {
      id: 'kodak2383_bonus',
      filename: 'PLF_Kodak2383_FilmPrint_SLog3_to_Rec709.cube',
      title: 'Kodak 2383 Film Print D65 (Bonus Workhorse)',
      badge: 'BONUS • EVERYDAY FILM',
      accentColor: 'from-rose-500/20 to-amber-500/20 border-rose-500/40 text-rose-300',
      tagColor: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
      description: 'La nostra scelta bonus per completare il tuo arsenale: mentre le altre 9 LUT offrono firme stilistiche forti, questa è la tua pellicola di stampa universale quotidiana (Kodak 2383 D65) con colori veri, verdi naturali non digitali, alte luci cremose e pelle perfetta in ogni situazione.',
      specs: {
        input: 'Sony S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)',
        output: 'ITU-R BT.709 Rec.709',
        dimensions: '33x33x33 3D Cube (35.937 coordinate)',
        sdPath: 'PRIVATE/SONY/PRO/LUT/PLF_Kodak2383_FilmPrint_SLog3_to_Rec709.cube',
        bestFor: 'Uso universale diurno, ritratti con Sabrina, documentari, panorami luminosi e riprese in studio dove serve resa naturale da pellicola.'
      }
    }
  ];

  const davinciNodes = [
    {
      node: '01',
      name: 'CST (REC.709)',
      role: 'Color Management Iniziale',
      color: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
      badge: 'Input Transform',
      details: [
        'Input Color Space: Sony S-Gamut3.Cine',
        'Input Gamma: Sony S-Log3',
        'Output Color Space: Rec.709',
        'Output Gamma: Gamma 2.4 (o DaVinci Wide Gamut/Intermediate se operi in DWG)',
        'Tone Mapping: DaVinci (Adaptation 9.0)'
      ],
      tip: 'Se applichi direttamente la LUT 3D sul Nodo 02 con input nativo S-Log3, la LUT esegue internamente sia il CST che la curva filmica!'
    },
    {
      node: '02',
      name: 'LUT & CONTRASTO',
      role: 'Curva S-Curve & Look Base',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
      badge: 'Look Creative Engine',
      details: [
        'Applica la LUT 3D (Autumn Rust o Nolan Cinematic)',
        'Controlla l\'intensità con Key Output Gain (range consigliato: 0.80 - 1.00)',
        'Regola Lift e Gain primari per bilanciare l\'esposizione della clip senza toccare le curve estreme',
        'Bilanciamento del punto di bianco (Temp/Tint)'
      ],
      tip: 'Per un look più delicato, imposta il Key Output Gain a 0.85 per mantenere il contrasto filmico lasciando le ombre leggermente più aperte.'
    },
    {
      node: '03',
      name: 'HUES & SKINTONES',
      role: 'Viraggio Ruggine & Protezione Volti',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
      badge: 'Hue Curves',
      details: [
        'Hue vs Hue: sposta i verdi residui verso il ruggine/ocra (38°-45°)',
        'Hue vs Sat: desatura selettivamente ciano e blu freddi per eliminare il clipping digitale',
        'Hue vs Lum: abbassa leggermente la luminanza dei gialli/verdi per dare spessore materico al fogliame',
        'Protezione Incarnati: verifica che i volti cadano esattamente sulla Skin Tone Line del Vectorscopio (57°)'
      ],
      tip: 'Usa la pipetta di DaVinci Resolve sulla curva Hue vs Hue cliccando sulle foglie di sfondo per isolare solo il target botanico senza toccare il viso.'
    },
    {
      node: '04',
      name: 'GLOW & DIFFUSIONE',
      role: 'Morbidezza Ottica sulle Alte Luci',
      color: 'border-purple-500/40 bg-purple-500/10 text-purple-400',
      badge: 'Resolve FX',
      details: [
        'Resolve FX: Glow (o Halation / Cineglow)',
        'Shine Threshold: 0.68 - 0.75 (isola solo le sorgenti luminose reali)',
        'Spread: 0.35 - 0.45 (alone morbido organico)',
        'Composite Type: Screen o Add con Opacity a 0.15 - 0.22',
        'Color Tint: leggero tocco ambra per l\'autunno o neutro per Nolan'
      ],
      tip: 'Simula l\'effetto di un filtro ottico Black Pro-Mist o lenti anamorfiche vintage, togliendo la tipica nitidezza chirurgica dei sensori moderni.'
    },
    {
      node: '05',
      name: 'FINAL POLISH',
      role: 'Grana Filmica, Vignetta & Safe Clamping',
      color: 'border-red-500/40 bg-red-500/10 text-red-400',
      badge: 'Master Output',
      details: [
        'Film Grain: risoluzione 35mm o 65mm, grana fine con intensità 0.20',
        'Vignettatura: Power Window ellittica morbida con esposizione a -0.05 per concentrare il fuoco visivo al centro',
        'Color Boost: +3 per saturare solo le tinte desaturate senza bruciare i primari',
        'Verifica Scopes: nessun black crushing sotto 0 IRE e nessun highlight clipping sopra 1023'
      ],
      tip: 'Colloca sempre questo nodo alla fine della catena di grading in modo che la grana agisca uniformemente sia sulle luci che sulle ombre graduate.'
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
              S-LOG3 WORKFLOW & COLOR SCIENCE
            </div>
            <h2 className="text-2xl sm:text-3xl font-mono font-bold text-neutral-100 tracking-tight">
              3D LUTs, Sony a6700 On-Set & DaVinci Resolve
            </h2>
            <p className="text-sm text-neutral-400 font-mono mt-1 max-w-3xl">
              File <span className="text-cinema-amber font-semibold">.cube 33x33x33</span> calcolati per convertire il profilo nativo <span className="text-neutral-200">S-Log3 / S-Gamut3.Cine</span> in <span className="text-neutral-200">Rec.709</span> con look cinematografico. Scarica le LUT, copiale sulla scheda SD per il monitoraggio in camera e segui la sequenza dei 5 nodi in post-produzione.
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
              Download LUTs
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
              5 Nodi DaVinci
            </button>
            <button
              onClick={() => setActiveTab('sony')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'sony'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              Setup Sony a6700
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
                    {/* Top ambient glow */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-cinema-amber/5 via-transparent to-transparent pointer-events-none rounded-tr-xl" />

                    <div>
                      {/* Header Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${lut.tagColor}`}>
                          {lut.badge}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1">
                          <HardDrive className="w-3.5 h-3.5 text-neutral-400" />
                          33x33x33 .CUBE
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
                        <div className="flex justify-between items-center border-b border-carbon-850 pb-2">
                          <span className="text-neutral-400">Input Gamma/Gamut:</span>
                          <span className="text-neutral-200 font-semibold">{lut.specs.input}</span>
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
                          <span className="text-neutral-400">Percorso Scheda SD:</span>
                          <div className="flex items-center justify-between bg-carbon-900 px-2 py-1 rounded text-[11px] text-cinema-cyan font-mono border border-carbon-800">
                            <span className="truncate">{lut.specs.sdPath}</span>
                            <button
                              onClick={() => copyToClipboard(lut.specs.sdPath, `path_${lut.id}`)}
                              className="ml-2 text-neutral-400 hover:text-neutral-200 transition p-1"
                              title="Copia percorso SD"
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
                        File salvato anche sul tuo Desktop:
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
                  <div className="font-bold text-neutral-100">Standard LUT 3D di Livello Broadcast</div>
                  <div className="text-neutral-400 text-[11px]">
                    I file sono generati con 35.937 righe RGB formattate a 6 decimali con clamp [0.000000, 1.000000]. Pienamente compatibili con DaVinci Resolve Studio, Premiere Pro, Final Cut Pro e monitor Sony FX30/a6700/FX3.
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('sony')}
                className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-carbon-800 hover:bg-carbon-700 text-cinema-amber border border-cinema-amber/30 transition text-xs font-mono"
              >
                <span>Vedi come caricarle su Sony a6700</span>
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
                    PIPELINE DI POST-PRODUZIONE ORDINATA
                  </div>
                  <h3 className="text-xl font-mono font-bold text-neutral-100">
                    Sequenza Professionale a 5 Nodi dopo il Log
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 mt-1">
                    Questa struttura nodale non distruttiva garantisce la massima separazione tra spazio colore, intenzione artistica, rifinitura cromatica, diffusione ottica e finitura.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 bg-carbon-950 px-3 py-1.5 rounded-lg border border-carbon-800">
                  <Film className="w-4 h-4 text-cinema-cyan" />
                  DaVinci Resolve Studio 18 / 19
                </div>
              </div>

              {/* Node Flow Horizontal / Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {davinciNodes.map((n, idx) => (
                  <div
                    key={n.node}
                    className={`rounded-xl border p-4 bg-carbon-950 flex flex-col justify-between relative shadow-lg ${n.color}`}
                  >
                    <div>
                      {/* Node Header */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-carbon-900 border border-current">
                          NODO {n.node}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-400 uppercase">
                          {n.badge}
                        </span>
                      </div>

                      {/* Node Name & Role */}
                      <h4 className="text-sm font-mono font-bold text-neutral-100 mb-1">
                        {n.name}
                      </h4>
                      <div className="text-[11px] font-mono text-cinema-amber mb-3">
                        {n.role}
                      </div>

                      {/* Details */}
                      <ul className="space-y-1.5 text-[11px] font-mono text-neutral-300">
                        {n.details.map((d, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-1.5">
                            <span className="text-neutral-400 mt-0.5">•</span>
                            <span className="leading-snug">{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tip Footer */}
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
                  Riepilogo Parametri Chiave CST per Sony S-Log3
                </div>
                <button
                  onClick={() =>
                    copyToClipboard(
                      'Input Color Space: Sony S-Gamut3.Cine\nInput Gamma: Sony S-Log3\nOutput Color Space: Rec.709\nOutput Gamma: Gamma 2.4\nTone Mapping: DaVinci\nAdaptation: 9.00\nApply Forward OOTF: ON\nUse White Point Adaptation: ON',
                      'cst_block'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-carbon-800 hover:bg-carbon-700 text-neutral-300 text-xs font-mono transition border border-carbon-700"
                >
                  {copiedText === 'cst_block' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cinema-amber" />
                      <span className="text-cinema-amber">Copiato!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copia Parametri CST</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Input CST</div>
                  <div className="text-cinema-amber font-semibold mt-0.5">Sony S-Gamut3.Cine</div>
                  <div className="text-neutral-300 text-[11px]">Gamma: Sony S-Log3</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Output CST</div>
                  <div className="text-cinema-cyan font-semibold mt-0.5">Rec.709 Standard</div>
                  <div className="text-neutral-300 text-[11px]">Gamma: Gamma 2.4</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Tone Mapping</div>
                  <div className="text-neutral-100 font-semibold mt-0.5">Metodo DaVinci</div>
                  <div className="text-neutral-300 text-[11px]">Adaptation: 9.00</div>
                </div>
                <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850">
                  <div className="text-neutral-400 text-[10px] uppercase">Advanced OOTF</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">Apply Forward OOTF</div>
                  <div className="text-neutral-300 text-[11px]">White Point Adaptation: ON</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SONY A6700 ON-SET CONFIGURATION & HOTKEY */}
        {activeTab === 'sony' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Card 1: SD Card & User LUT Import */}
              <div className="rounded-xl border border-carbon-800 bg-carbon-900/60 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cinema-amber uppercase mb-2">
                    <HardDrive className="w-4 h-4" />
                    Fase 1: Preparazione Scheda SD & Importazione
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-3">
                    Caricare le LUT dentro la Sony a6700
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    La Sony a6700 accetta file 3D LUT in formato <span className="text-cinema-amber font-semibold">.cube a 33 punti</span>. Il percorso sulla scheda SD deve rispettare rigorosamente la cartella ufficiale creata dal firmware Sony:
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs mb-4">
                    <div className="text-neutral-400 text-[10px] uppercase mb-1">Percorso Esatto su Scheda SD:</div>
                    <div className="flex items-center justify-between text-cinema-cyan font-bold bg-carbon-900 p-2 rounded border border-carbon-800">
                      <span>SD_ROOT/PRIVATE/SONY/PRO/LUT/</span>
                      <button
                        onClick={() => copyToClipboard('PRIVATE/SONY/PRO/LUT/', 'sd_dir')}
                        className="text-neutral-400 hover:text-neutral-200 p-1"
                        title="Copia percorso"
                      >
                        {copiedText === 'sd_dir' ? <Check className="w-3.5 h-3.5 text-cinema-amber" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        1
                      </span>
                      <div className="text-neutral-300">
                        Copia <code className="text-neutral-100 bg-carbon-950 px-1 py-0.5 rounded">Autumn_Rust_SLog3_to_Rec709.cube</code> e <code className="text-neutral-100 bg-carbon-950 px-1 py-0.5 rounded">Nolan_Cinematic_SLog3_to_Rec709.cube</code> nella cartella <code className="text-cinema-cyan">PRIVATE/SONY/PRO/LUT/</code>.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        2
                      </span>
                      <div className="text-neutral-300">
                        Inserisci la scheda nella a6700 e accendila in modalità <span className="text-neutral-100 font-semibold">Video</span>.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        3
                      </span>
                      <div className="text-neutral-300">
                        Apri <span className="text-neutral-100 font-semibold">MENU</span> → <span className="text-neutral-100 font-semibold">(Esposizione/Colore)</span> → <span className="text-neutral-100 font-semibold">Colore/Tono</span> → <span className="text-cinema-amber font-semibold">Gestisci LUT utente</span> → seleziona <span className="text-neutral-100">Importa/Modifica</span>.
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-cinema-amber/15 text-cinema-amber flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                        4
                      </span>
                      <div className="text-neutral-300">
                        Assegna la prima LUT allo slot <span className="text-cinema-amber font-bold">User1</span> e la seconda a <span className="text-cinema-cyan font-bold">User2</span>.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Le LUT rimarranno memorizzate nella memoria interna della fotocamera anche cambiando scheda SD!</span>
                </div>
              </div>

              {/* Card 2: Camera Shooting Settings & The Critical "Unbaked" Rule */}
              <div className="rounded-xl border border-carbon-800 bg-carbon-900/60 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cinema-cyan uppercase mb-2">
                    <Settings className="w-4 h-4" />
                    Fase 2: Impostazioni Ripresa & Regola Aurea
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-3">
                    Configurazione Ripresa Log & Monitoraggio
                  </h3>

                  {/* CRITICAL WARNING ALERT */}
                  <div className="p-3.5 rounded-lg bg-red-500/15 border border-red-500/40 text-red-200 font-mono text-xs mb-4">
                    <div className="flex items-center gap-2 font-bold text-red-300 mb-1">
                      <AlertCircle className="w-4 h-4" />
                      REGOLA FONDAMENTALE: NON BRUCIARE LA LUT
                    </div>
                    Nel menu Sony imposta <span className="text-white font-bold underline">Incorpora file LUT → DISATTIVATO</span>. Se lo attivi, la fotocamera applicherà la LUT in modo permanente e distruttivo sul video registrato, azzerando i 14 stop di gamma dinamica dell'S-Log3. Con "Disattivato" registri il Log puro e vedi il look finito sul display!
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Ripresa Log</div>
                        <div className="text-neutral-400 text-[11px]">Menu Esposizione/Colore → Colore/Tono</div>
                      </div>
                      <span className="text-cinema-amber font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        S-Log3 (Attivata)
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Seleziona LUT</div>
                        <div className="text-neutral-400 text-[11px]">Look attivo al monitor/EVF</div>
                      </div>
                      <span className="text-cinema-cyan font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        User1 / User2
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Visualizz. LUT</div>
                        <div className="text-neutral-400 text-[11px]">Anteprima colore a schermo</div>
                      </div>
                      <span className="text-emerald-400 font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Attivata
                      </span>
                    </div>

                    <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-850 flex justify-between items-center">
                      <div>
                        <div className="text-neutral-100 font-semibold">Incorpora file LUT</div>
                        <div className="text-neutral-400 text-[11px]">Registrazione su scheda</div>
                      </div>
                      <span className="text-red-400 font-bold bg-carbon-900 px-2 py-1 rounded border border-carbon-800">
                        Disattivata (Obbligatorio)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hotkey Mapping Section */}
                <div className="mt-6 pt-4 border-t border-carbon-800">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-100 mb-2">
                    <Eye className="w-4 h-4 text-cinema-amber" />
                    Mappatura Tasto Rapido On-Set (Tasto C3)
                  </div>
                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 text-xs font-mono text-neutral-300 leading-relaxed">
                    Vai in <span className="text-neutral-100 font-semibold">Menu (Impostazione) → Personalizz. funz. → Imp. tasto pers. (Video)</span> e assegna al tasto <span className="text-cinema-amber font-bold">C3</span> la funzione <span className="text-cinema-cyan font-bold">"Seleziona LUT"</span> (o "Visualizz. LUT Attiv./Disatt.").
                    <div className="text-neutral-400 text-[11px] mt-1.5">
                      💡 <span className="text-neutral-200">Vantaggio istantaneo sul campo:</span> premi C3 per alternare in 1 secondo tra la tua LUT personalizzata, la s709 standard o il Log puro per verificare zebra e rumore!
                    </div>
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
