import React, { useState } from 'react';
import { Camera, Plane, Sliders, Copy, Check, Info, Sparkles, Layers, ShieldAlert, ZoomIn } from 'lucide-react';
import { SONY_A6700_GUIDE, DJI_MINI_5_PRO_GUIDE, DAVINCI_CST_PRESETS } from '../data/gearGuides';

export default function CameraCalculator() {
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' | 'drone'
  const [selectedFocal, setSelectedFocal] = useState(0); // index in focalRanges
  const [recordFps, setRecordFps] = useState(60);
  const [timelineFps, setTimelineFps] = useState(24);
  const [lighting, setLighting] = useState('sunny');
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Shutter calculation based on 180-degree rule
  const calculateShutter = (fps) => {
    switch (fps) {
      case 24: return '1/50 sec';
      case 25: return '1/50 sec';
      case 30: return '1/60 sec';
      case 60: return '1/125 sec (oppure 1/120)';
      case 120: return '1/250 sec (oppure 1/240)';
      default: return `1/${fps * 2} sec`;
    }
  };

  const slowMoRatio = ((timelineFps / recordFps) * 100).toFixed(0);
  const isSlowMo = recordFps > timelineFps;

  const getRetimeAdvice = () => {
    if (recordFps === 60 && (timelineFps === 30 || timelineFps === 24 || timelineFps === 29.97)) {
      return {
        process: 'Nearest (o Clip Attributes 24/30p)',
        desc: 'Tutti i fotogrammi reali a 60fps esistono già nel file! Zero rendering, zero lag, fluidità 100% in tempo reale.'
      };
    }
    if (recordFps === 120) {
      return {
        process: 'Nearest (Clip Attributes)',
        desc: 'Super slow motion al 20%. Non usare Optical Flow per evitare calcoli inutili della GPU.'
      };
    }
    return {
      process: 'Optical Flow (solo per interpolazione)',
      desc: 'Usalo solo se forzi clip 24p sotto il frame rate nativo.'
    };
  };

  const getNdAdvice = () => {
    switch (lighting) {
      case 'bright':
        return { filter: 'ND64 (55mm)', use: 'Sole splendente in quota (Presolana, neve, rocce bianche) a 18mm F/3.5 ISO 800' };
      case 'sunny':
        return { filter: 'ND16 / ND32 (55mm)', use: 'Luce diurna piena in esterno, boschi e laghi (Idro e Garda)' };
      case 'overcast':
        return { filter: 'ND4 / ND8 (55mm)', use: 'Cielo coperto morbido o primi minuti dopo l\'alba sui passi' };
      case 'sunset':
        return { filter: 'Nessun ND o ND4 leggero', use: 'Golden hour e tramonto avanzato. Tieni 18mm a F/3.5' };
      case 'night':
        return { filter: 'Nessun filtro ND', use: 'Attiva il Secondo Base ISO a 2500: neri pulitissimi anche a 135mm F/5.6!' };
      default:
        return { filter: 'ND16 (55mm)', use: 'Standard multifunzione' };
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const retimeInfo = getRetimeAdvice();
  const ndInfo = getNdAdvice();
  const currentFocalInfo = SONY_A6700_GUIDE.focalRanges[selectedFocal];

  return (
    <section id="setup" className="py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 1 • RIG UNICA OTTICA SONY 18-135MM & DRONE
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Setup Sony a6700 + 18-135mm F3.5-5.6 OSS
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            Guida definitiva per ottenere ogni inquadratura cinematografica (dal grandangolo al bokeh teleobiettivo) usando esclusivamente la tua ottica zoom Sony 18-135mm.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-carbon-800 mb-8 space-x-4">
          <button
            onClick={() => setActiveTab('camera')}
            className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition ${
              activeTab === 'camera'
                ? 'border-cinema-amber text-cinema-amber font-semibold'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Sony a6700 + Obiettivo 18-135mm OSS</span>
          </button>

          <button
            onClick={() => setActiveTab('drone')}
            className={`pb-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b-2 transition ${
              activeTab === 'drone'
                ? 'border-cinema-cyan text-cinema-cyan font-semibold'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Plane className="w-4 h-4" />
            <span>DJI Mini 5 Pro (4K 60p D-Log M)</span>
          </button>
        </div>

        {/* Sony 18-135mm Lens Masterclass Box */}
        {activeTab === 'camera' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-carbon-900 border border-cinema-amber/40 mb-12 shadow-xl glow-amber">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Lens Image Column */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="relative rounded-xl overflow-hidden border border-carbon-700 bg-carbon-950 p-2 shadow-2xl">
                  <img
                    src="/cinema-storyboard-lab/images/lens_sony_18_135.jpg"
                    alt="Sony E 18-135mm F3.5-5.6 OSS su a6700"
                    className="w-full h-auto max-h-64 object-contain rounded-lg"
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-2 rounded bg-carbon-950/90 backdrop-blur-md border border-carbon-700 text-center">
                    <span className="text-xs font-mono text-cinema-amber font-semibold">
                      SONY E 18-135mm F3.5-5.6 OSS
                    </span>
                    <div className="text-[10px] font-mono text-neutral-400">Filetto filtri: 55mm • Equiv. 27-202.5mm</div>
                  </div>
                </div>
              </div>

              {/* Lens Masterclass Guide */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-cinema-amber">
                  <Sparkles className="w-4 h-4" />
                  <span>MASTERCLASS: COME OTTENERE QUALSIASI INQUADRATURA CON QUESTA LENTE</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-sans">
                  Dalla Parete della Presolana al Bokeh nei Primi Piani
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                  Non hai bisogno di cambiare obiettivo: con la gamma focale da 18mm a 135mm hai un'escursione ottica da <strong>27mm (grandangolo)</strong> fino a <strong>202.5mm (super-teleobiettivo)</strong>.
                </p>

                {/* Interactive Focal Range Selector */}
                <div className="pt-2">
                  <div className="text-xs font-mono text-neutral-400 mb-2">SELEZIONA LA FOCALE SULLA GHIERA DELLO ZOOM:</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    {SONY_A6700_GUIDE.focalRanges.map((focal, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedFocal(idx)}
                        className={`p-2.5 rounded-lg text-left border transition font-mono ${
                          selectedFocal === idx
                            ? 'bg-cinema-amber text-carbon-950 border-cinema-amber font-bold shadow'
                            : 'bg-carbon-850 text-neutral-300 border-carbon-700 hover:border-neutral-500'
                        }`}
                      >
                        <div className="text-xs">{focal.range}</div>
                        <div className="text-[10px] opacity-80">{focal.aperture}</div>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Technical Advice for Selected Focal */}
                  <div className="p-4 rounded-xl bg-carbon-950 border border-carbon-800 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-cinema-amber">
                      <span className="font-semibold uppercase">{currentFocalInfo.role}</span>
                      <span className="text-neutral-400">Apertura: {currentFocalInfo.aperture}</span>
                    </div>
                    <p className="text-neutral-300 font-sans text-xs leading-relaxed">
                      {currentFocalInfo.technique}
                    </p>
                  </div>
                </div>

                {/* Golden Rule for Low Light & Bokeh */}
                <div className="p-3.5 rounded-lg bg-carbon-850 border border-cinema-cyan/40 text-xs font-mono text-neutral-300 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-cinema-cyan">La Regola dei 2500 ISO:</strong> Quando zummi a 135mm il diaframma chiude a F/5.6. Di sera o al tramonto, <strong>attiva istantaneamente il 2° Base ISO a 2500</strong> sulla Sony a6700: il sensore scatterà a zero rumore, permettendoti riprese nitide e bokeh cinematografico anche con F/5.6!
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Drone Specs if Drone tab selected */}
        {activeTab === 'drone' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="text-xs font-mono text-cinema-cyan font-semibold">PROFILO 10-BIT D-LOG M</div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">4K 60fps con Shutter a 1/120s</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Registra sempre a 60fps in D-Log M. Rallentato sulla timeline di DaVinci a 24fps o 30fps otterrai movimenti d'aria fluttuanti e fluidi, senza scatti e senza vento.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="text-xs font-mono text-cinema-cyan font-semibold">MOVIMENTO MONUMENTALE</div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Volo Lineare o 90° Nadir</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Evita di combinare rotazione e traslazione insieme: per lo stile epico di Villeneuve o Nolan, vola dritto lungo la cresta oppure scendi verticalmente a 90° sui tornanti del Vivione.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="text-xs font-mono text-cinema-cyan font-semibold">FILTRI ND DRONE</div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Diaframma Fisso F/1.7</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Il drone ha diaframma fisso F/1.7: senza filtri ND la camera salirebbe a 1/2000s rendendo il video scattoso. Monta ND16 o ND32 per mantenere 1/120s.
              </p>
            </div>
          </div>
        )}

        {/* Interactive Cinema Calculator */}
        <div id="calculator" className="p-6 sm:p-8 rounded-2xl bg-carbon-900 border border-carbon-800 mb-16 glow-amber">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cinema-amber/10 border border-cinema-amber/30 flex items-center justify-center text-cinema-amber">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-neutral-100 font-sans">Calcolatore Cinema: Shutter, Slow-Mo & Filtro ND (55mm)</h3>
              <p className="text-xs text-neutral-400 font-mono">Calcola istantaneamente Shutter Speed, Slow-Mo % e Retime per DaVinci Resolve</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-2 uppercase">1. FPS DI RIPRESA (CAMERA/DRONE)</label>
              <div className="grid grid-cols-3 gap-2">
                {[24, 60, 120].map((fps) => (
                  <button
                    key={fps}
                    onClick={() => setRecordFps(fps)}
                    className={`py-2 px-3 rounded-md text-xs font-mono border transition ${
                      recordFps === fps
                        ? 'bg-cinema-amber text-carbon-950 font-bold border-cinema-amber'
                        : 'bg-carbon-850 text-neutral-300 border-carbon-700 hover:border-neutral-500'
                    }`}
                  >
                    {fps} FPS
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 font-mono mt-1.5">
                {recordFps === 24 ? 'Standard cinema 24p reale' : recordFps === 60 ? 'Slow motion naturale 2.5x' : 'Super slow motion 5x'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-2 uppercase">2. TIMELINE PROGETTO (DAVINCI)</label>
              <div className="grid grid-cols-2 gap-2">
                {[24, 29.97].map((fps) => (
                  <button
                    key={fps}
                    onClick={() => setTimelineFps(fps)}
                    className={`py-2 px-3 rounded-md text-xs font-mono border transition ${
                      timelineFps === fps
                        ? 'bg-cinema-cyan text-carbon-950 font-bold border-cinema-cyan'
                        : 'bg-carbon-850 text-neutral-300 border-carbon-700 hover:border-neutral-500'
                    }`}
                  >
                    {fps} FPS
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 font-mono mt-1.5">
                {timelineFps === 24 ? 'Cinema puro standard' : 'Perfetto per web, social & 60p conform'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-2 uppercase">3. CONDIZIONE DI LUCE ESTERNA</label>
              <select
                value={lighting}
                onChange={(e) => setLighting(e.target.value)}
                className="w-full py-2 px-3 rounded-md text-xs font-mono bg-carbon-850 text-neutral-200 border border-carbon-700 focus:outline-none focus:border-cinema-amber"
              >
                <option value="bright">Sole abbagliante in quota (Presolana)</option>
                <option value="sunny">Diurna soleggiata normale (Laghi / Valli)</option>
                <option value="overcast">Cielo coperto / Gole chiuse (Taleggio)</option>
                <option value="sunset">Golden Hour / Tramonto (Vivione)</option>
                <option value="night">Notturna / Vicoli storici (Clusone)</option>
              </select>
              <p className="text-[11px] text-neutral-500 font-mono mt-1.5">Filtro ND diametro 55mm raccomandato</p>
            </div>
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-xl bg-carbon-950 border border-carbon-800 font-mono">
            <div>
              <div className="text-[10px] text-neutral-400 uppercase">SHUTTER SPEED (180°)</div>
              <div className="text-lg font-bold text-cinema-amber mt-1">{calculateShutter(recordFps)}</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Motion blur naturale del cinema</div>
            </div>

            <div>
              <div className="text-[10px] text-neutral-400 uppercase">PERCENTUALE SLOW-MO</div>
              <div className={`text-lg font-bold mt-1 ${isSlowMo ? 'text-cinema-cyan' : 'text-neutral-300'}`}>
                {slowMoRatio}% {isSlowMo ? '(Rallentatore attivo)' : '(Velocità reale 1x)'}
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Tempo su timeline {timelineFps}p</div>
            </div>

            <div>
              <div className="text-[10px] text-neutral-400 uppercase">FILTRO ND CONSIGLIATO (55MM)</div>
              <div className="text-sm font-bold text-neutral-200 mt-1">{ndInfo.filter}</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">{ndInfo.use}</div>
            </div>

            <div>
              <div className="text-[10px] text-neutral-400 uppercase">RETIME PROCESS DAVINCI</div>
              <div className="text-sm font-bold text-cinema-teal mt-1">{retimeInfo.process}</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">{retimeInfo.desc}</div>
            </div>
          </div>
        </div>

        {/* DaVinci Resolve CST Cheat Sheet */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-neutral-100 font-sans">DaVinci Resolve CST Cheat-Sheet</h3>
              <p className="text-xs text-neutral-400 font-mono">Parametri esatti per DaVinci Wide Gamut / Intermediate verso Rec.709 Gamma 2.4 (Cinema) o Gamma 2.2 (Web)</p>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-carbon-800 text-neutral-400 border border-carbon-700">
              1-CLICK COPY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DAVINCI_CST_PRESETS.map((preset, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-cinema-amber mb-2">
                    <span>{preset.type}</span>
                    <button
                      onClick={() => copyToClipboard(preset.codeSnippet, idx)}
                      className="p-1.5 rounded hover:bg-carbon-800 text-neutral-400 hover:text-neutral-100 transition"
                      title="Copia impostazioni"
                    >
                      {copiedIndex === idx ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <h4 className="text-sm font-bold text-neutral-100 font-sans mb-3">{preset.title}</h4>

                  <div className="space-y-1.5 text-xs font-mono text-neutral-300 p-3 rounded bg-carbon-950 border border-carbon-800">
                    {Object.entries(preset.params).map(([key, val]) => (
                      <div key={key} className="flex justify-between border-b border-carbon-900 pb-1">
                        <span className="text-neutral-500">{key}:</span>
                        <span className="text-neutral-200 text-right">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-carbon-800 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>Pipeline Hollywood DWG</span>
                  <span className="text-cinema-amber">32-Bit Float</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
