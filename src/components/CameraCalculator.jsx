import React, { useState } from 'react';
import { Smartphone, Plane, Sliders, Copy, Check, Info, Sparkles } from 'lucide-react';
import { IPHONE_16_PRO_GUIDE, DAVINCI_CST_PRESETS } from '../data/gearGuides';

export default function CameraCalculator() {
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' | 'drone'
  const [selectedFocal, setSelectedFocal] = useState(1); // default 1x (24-35mm)
  const [recordFps, setRecordFps] = useState(60);
  const [timelineFps, setTimelineFps] = useState(60);
  const [lighting, setLighting] = useState('sunny');
  const [copiedIndex, setCopiedIndex] = useState(null);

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
    if (recordFps === 60 && timelineFps === 60) {
      return {
        process: 'Native 1:1 (Nessun Retime)',
        desc: 'Massima fluidità 4K 60p nativa per iPhone 16 Pro e DJI Mini 5 Pro insieme su timeline 60fps!'
      };
    }
    if (recordFps === 120 && timelineFps === 60) {
      return {
        process: 'Nearest (50% Slow-Mo 2x su 60p)',
        desc: 'Rallentatore DJI 120fps perfettamente fluido al 50% sulla timeline 4K 60fps senza Optical Flow.'
      };
    }
    if (recordFps === 60 && (timelineFps === 29.97 || timelineFps === 24)) {
      return {
        process: 'Nearest (o Clip Attributes 24/30p)',
        desc: 'Slow-motion naturale: tutti i fotogrammi reali a 60fps esistono già nel file con zero lag.'
      };
    }
    if (recordFps === 120) {
      return {
        process: 'Nearest (Clip Attributes)',
        desc: 'Super slow motion su DJI Mini 5 Pro. Evita Optical Flow per non sovraccaricare la GPU.'
      };
    }
    if (recordFps === 24 && timelineFps === 60) {
      return {
        process: 'Sconsigliato (24p su 60p)',
        desc: 'Evita 24p su timeline 60p: gira sempre a 60fps su iPhone e Drone per sincronia 1:1 senza scatti.'
      };
    }
    return {
      process: 'Nearest (Native)',
      desc: 'Velocità reale 1:1 fluida e cinematografica senza interpolazione.'
    };
  };

  const getNdAdvice = () => {
    switch (lighting) {
      case 'bright':
        return { filter: 'ND64 (DJI Mini 5 Pro)', use: 'Sole splendente in quota (Presolana, neve, creste) a diaframma fisso f/1.7' };
      case 'sunny':
        return { filter: 'ND16 / ND32 (DJI Mini 5 Pro)', use: 'Luce diurna piena in esterno su laghi (Idro/Garda) e valli a 1/120s' };
      case 'overcast':
        return { filter: 'ND4 / ND8 (DJI Mini 5 Pro)', use: 'Cielo coperto morbido, gole o primi minuti dopo l\'alba' };
      case 'sunset':
        return { filter: 'Nessun ND o ND4 (DJI)', use: 'Golden hour e tramonto avanzato con diaframma f/1.7' };
      case 'night':
        return { filter: 'Nessun filtro ND', use: 'Notturna e blue hour a mano libera con iPhone 16 Pro (1x f/1.78)' };
      default:
        return { filter: 'ND16 (DJI Mini 5 Pro)', use: 'Standard diurno per Mini 5 Pro' };
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const retimeInfo = getRetimeAdvice();
  const ndInfo = getNdAdvice();
  const currentFocalInfo = IPHONE_16_PRO_GUIDE.focalRanges[selectedFocal];

  return (
    <section id="setup" className="py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 1 • SETUP DUAL-CAMERA IPHONE 16 PRO & DRONE
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Setup iPhone 16 Pro (Normal SDR) + DJI Mini 5 Pro
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            Setup leggero e senza accessori esterni: ottiche integrate 0.5x–5x su iPhone in Rec.709 nativo e riprese aeree 10-bit D-Log M con Mini 5 Pro.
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
            <Smartphone className="w-4 h-4" />
            <span>iPhone 16 Pro (Normal SDR Rec.709)</span>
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

        {/* iPhone 16 Pro Masterclass Box */}
        {activeTab === 'camera' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-carbon-900 border border-cinema-amber/40 mb-12 shadow-xl glow-amber">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Optical Spec Card Column */}
              <div className="lg:col-span-4 flex flex-col">
                <div className="rounded-xl border border-carbon-700 bg-carbon-950 p-5 shadow-2xl space-y-4 font-mono">
                  <div className="flex items-center justify-between border-b border-carbon-800 pb-3">
                    <span className="text-xs font-bold text-cinema-amber">IPHONE 16 PRO</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cinema-amber/10 text-cinema-amber border border-cinema-amber/30">
                      REC.709 SDR
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Modalità Video:</span>
                      <span className="text-neutral-200 font-semibold">Normal (NO Log / NO HDR)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Frame Rate:</span>
                      <span className="text-neutral-200">4K 60fps (1:1 con Drone)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Ottiche Native:</span>
                      <span className="text-neutral-200">0.5x • 1x • 2x • 5x</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Stabilizzazione:</span>
                      <span className="text-cinema-cyan">OIS Sensore (Mano Libera)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Rig Esterni:</span>
                      <span className="text-neutral-200">Nessun Accessorio</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-carbon-800 text-[10px] text-neutral-400 leading-relaxed">
                    Pronto al 100% appena estratto dalla tasca: colori fedeli, incarnati naturali e zero colli di bottiglia in post.
                  </div>
                </div>
              </div>

              {/* Lens Masterclass Guide */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-cinema-amber">
                  <Sparkles className="w-4 h-4" />
                  <span>MASTERCLASS: LE 4 FOCALI INTEGRATE DI IPHONE 16 PRO</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-sans">
                  Dalla Parete della Presolana al Bokeh Ottico 5x Tetraprismo
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                  Con le lenti integrate hai un'escursione dal grandangolo <strong>13mm (0.5x)</strong> fino al teleobiettivo ottico <strong>120mm (5x)</strong>. Nessun cambio lente, nessun filtro avvitato, nessun ingombro.
                </p>

                {/* Interactive Focal Range Selector */}
                <div className="pt-2">
                  <div className="text-xs font-mono text-neutral-400 mb-2">SELEZIONA LA FOCALE SU CAMERA IPHONE:</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    {IPHONE_16_PRO_GUIDE.focalRanges.map((focal, idx) => (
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

                  {/* Dynamic Technical Advice */}
                  <div className="p-4 rounded-xl bg-carbon-950 border border-carbon-800 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-cinema-amber">
                      <span className="font-semibold uppercase">{currentFocalInfo.role}</span>
                      <span className="text-neutral-400">{currentFocalInfo.aperture}</span>
                    </div>
                    <p className="text-neutral-300 font-sans text-xs leading-relaxed">
                      {currentFocalInfo.technique}
                    </p>
                  </div>
                </div>

                {/* Golden Rule for Normal SDR */}
                <div className="p-3.5 rounded-lg bg-carbon-850 border border-cinema-cyan/40 text-xs font-mono text-neutral-300 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-cinema-cyan">Regola d'Oro iPhone 16 Pro (Normal SDR):</strong> Disattiva <em>Video HDR</em> e <em>Apple Log</em> in Impostazioni → Fotocamera → Registra Video e seleziona <strong>4K a 60 fps</strong>. Il profilo standard Rec.709 si aggancia nativamente alla timeline 4K 60fps in RCM insieme al DJI Mini 5 Pro senza sbiancamenti!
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
              <h3 className="text-lg font-bold text-neutral-100 font-sans">4K 60fps nativo in timeline 4K 60p</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Registra a 60fps in D-Log M per volare in sincronia 1:1 con l'iPhone sulla timeline 4K 60fps (oppure usa 4K 120fps per un slow-motion al 50% fluido).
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
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Diaframma Fisso f/1.7</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Il Mini 5 Pro ha diaframma fisso f/1.7: senza filtri ND la camera salirebbe a 1/2000s rendendo il video scattoso. Monta gli ND dedicati al drone (ND16/ND32) per mantenere 1/120s.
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
              <h3 className="text-xl font-bold text-neutral-100 font-sans">Calcolatore Cinema: Shutter, Slow-Mo & ND Drone (Mini 5 Pro)</h3>
              <p className="text-xs text-neutral-400 font-mono">Calcola istantaneamente Shutter Speed, Slow-Mo % e filtro ND per il drone in DaVinci Resolve</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-2 uppercase">1. FPS DI RIPRESA (IPHONE / DRONE)</label>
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
                {recordFps === 24 ? 'Evita 24p su timeline 60p' : recordFps === 60 ? 'Standard attivo 1:1 (iPhone & Drone)' : 'Slow-mo 50% su 60p (DJI Mini 5 Pro)'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-2 uppercase">2. TIMELINE PROGETTO (DAVINCI)</label>
              <div className="grid grid-cols-3 gap-2">
                {[60, 29.97, 24].map((fps) => (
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
                {timelineFps === 60 ? 'Progetto 4K60 attivo (iPhone + DJI insieme)' : timelineFps === 29.97 ? 'Conform web / social 30p' : 'Cinema 24p classico'}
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
              <p className="text-[11px] text-neutral-500 font-mono mt-1.5">Solo filtri ND dedicati al DJI Mini 5 Pro</p>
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
              <div className="text-[10px] text-neutral-400 uppercase">FILTRO ND CONSIGLIATO (DRONE)</div>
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
              <h3 className="text-xl font-bold text-neutral-100 font-sans">DaVinci Resolve 4K 60fps — RCM &amp; Preset Progetto</h3>
              <p className="text-xs text-neutral-400 font-mono">Preset esatto <code className="text-cinema-amber">4K60_RCM_DWG_iPhone_DJI</code> per fondere iPhone 16 Pro (Normal SDR) e DJI Mini 5 Pro (D-Log M) su timeline 3840×2160 60fps</p>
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
