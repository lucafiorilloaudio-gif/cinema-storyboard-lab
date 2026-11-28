import React, { useState } from 'react';
import { Camera, Plane, Sliders, Copy, Check, Info, Sparkles, Layers, ShieldAlert } from 'lucide-react';
import { SONY_A6700_GUIDE, DJI_MINI_5_PRO_GUIDE, DAVINCI_CST_PRESETS } from '../data/gearGuides';

export default function CameraCalculator() {
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' | 'drone'
  const [recordFps, setRecordFps] = useState(60);
  const [timelineFps, setTimelineFps] = useState(24);
  const [lighting, setLighting] = useState('sunny'); // 'bright', 'sunny', 'overcast', 'sunset', 'night'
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

  // Slow motion percentage
  const slowMoRatio = ((timelineFps / recordFps) * 100).toFixed(0);
  const isSlowMo = recordFps > timelineFps;

  // DaVinci Retime recommendation
  const getRetimeAdvice = () => {
    if (recordFps === 60 && (timelineFps === 30 || timelineFps === 24 || timelineFps === 29.97)) {
      return {
        process: 'Nearest (o Clip Attributes 24/30p)',
        desc: 'Tutti i fotogrammi reali esistono già nel file! Zero rendering, zero lag, fluidità 100% in tempo reale.'
      };
    }
    if (recordFps === 120) {
      return {
        process: 'Nearest (Clip Attributes)',
        desc: 'Super slow motion al 20%. Non usare Optical Flow per evitare calcoli inutili della GPU.'
      };
    }
    return {
      process: 'Optical Flow (solo se rallenti sotto il frame rate nativo)',
      desc: 'Usalo con Enhanced Better solo per clip a 24p forzate a 12p.'
    };
  };

  // ND filter advice
  const getNdAdvice = () => {
    switch (lighting) {
      case 'bright':
        return { filter: 'ND64 (6 Stop)', use: 'Sole splendente in quota (Presolana, neve, rocce bianche) per mantenere F/2.8 a 1/50s ISO 800' };
      case 'sunny':
        return { filter: 'ND16 / ND32 (4-5 Stop)', use: 'Luce diurna piena in esterno, boschi aperti e laghi (Idro e Garda)' };
      case 'overcast':
        return { filter: 'ND4 / ND8 (2-3 Stop)', use: 'Cielo nuvoloso soft, gole chiuse (Val Taleggio) o primi minuti dopo l\'alba' };
      case 'sunset':
        return { filter: 'Nessun ND o ND4 leggero', use: 'Golden hour e tramonto avanzato. Tieni F/1.8 - F/2.8 su Sony a6700' };
      case 'night':
        return { filter: 'Nessun filtro ND', use: 'Usa il Secondo ISO Base Nativo a 2500 per pulizia assoluta del nero!' };
      default:
        return { filter: 'ND16', use: 'Standard multifunzione' };
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const retimeInfo = getRetimeAdvice();
  const ndInfo = getNdAdvice();

  return (
    <section id="setup" className="py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 1 • HARDWARE & COLOR PIPELINE
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Guida Camera, Drone & Calcolatore Shutter
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            Configurazione ottimale per Sony a6700 (S-Log3) e DJI Mini 5 Pro (D-Log M) sincronizzati su DaVinci Resolve.
          </p>
        </div>

        {/* Tab switch between Sony and DJI */}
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
            <span>Sony Alpha 6700 Rig (S-Log3)</span>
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
            <span>DJI Mini 5 Pro Rig (D-Log M)</span>
          </button>
        </div>

        {/* Rig Cards */}
        {activeTab === 'camera' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Spec 1: Dual Native ISO */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-amber font-semibold">DUAL BASE ISO</span>
                <span>CIRCUITO BSI</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">ISO 800 & ISO 2500</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Il sensore della Sony a6700 in S-Log3 cambia circuito a ISO 2500: ha <strong className="text-neutral-200">lo stesso identico rumore di fondo di ISO 800</strong>. Di giorno blocca la camera a ISO 800; di notte o al crepuscolo passa direttamente a 2500 senza toccare i valori intermedi (es. 1250 o 1600 hanno più rumore di 2500!).
              </p>
            </div>

            {/* Spec 2: 10-bit 4:2:2 & Shutter */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-amber font-semibold">CODEC & REGOLA 180°</span>
                <span>XAVC HS 4K</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">4K 10-bit 4:2:2 All-Intra</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Profondità colore a 10-bit con oltre 1 miliardo di colori. Per il motion blur naturale del cinema, l'otturatore (shutter) deve essere sempre il doppio del frame rate: <strong className="text-neutral-200">24fps → 1/50s</strong>, <strong className="text-neutral-200">60fps → 1/125s</strong>.
              </p>
            </div>

            {/* Spec 3: Lenti Consigliate */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-amber font-semibold">PARCO OTTICHE</span>
                <span>E-MOUNT APS-C</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Ottiche Prime & Zoom</h3>
              <ul className="text-xs text-neutral-400 space-y-1.5 font-mono">
                <li>• <span className="text-neutral-200 font-semibold">Sony 11mm F1.8:</span> Panoramiche immense e scale contrast</li>
                <li>• <span className="text-neutral-200 font-semibold">Sigma 18-50mm F2.8:</span> Tuttofare da camminata</li>
                <li>• <span className="text-neutral-200 font-semibold">Sigma 56mm F1.4:</span> Ritratti intimi con Sabrina e bokeh</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Drone Spec 1 */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-cyan font-semibold">PROFILO COLORE</span>
                <span>10-BIT D-LOG M</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">D-Log M 4K 60fps</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Registra sempre in 4K 60fps D-Log M. Con la timeline di DaVinci a 24fps o 30fps otterrai uno slow motion al 40-50% ultra-fluido, eliminando qualunque vibrazione o folata di vento ad alta quota.
              </p>
            </div>

            {/* Drone Spec 2 */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-cyan font-semibold">MODALITÀ CINE</span>
                <span>VELOCITÀ RIDOTTA</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Movimenti a un Solo Asse</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Imposta la modalità di volo su <strong className="text-neutral-200">Cine</strong>. Evita di combinare rotazione (yaw) e traslazione insieme: muovi il drone in linea retta pura oppure solo in discesa verticale (90° zenitale) per un'estetica solenne da grande produzione.
              </p>
            </div>

            {/* Drone Spec 3 */}
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="text-cinema-cyan font-semibold">GESTIONE ND</span>
                <span>OTTURATORE BLOCCATO</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100 font-sans">Filtri ND8, ND16, ND32</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Il Mini 5 Pro ha un diaframma fisso F/1.7. Senza filtri ND la camera salirebbe a 1/2000s rendendo il video a scatti. Monta un filtro ND per forzare l'otturatore a 1/120s a 60fps.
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
              <h3 className="text-xl font-bold text-neutral-100 font-sans">Calcolatore Interattivo Cinema & Shutter</h3>
              <p className="text-xs text-neutral-400 font-mono">Calcola istantaneamente Shutter Speed, Slow-Mo % e Retime per DaVinci Resolve</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Input 1: Recording FPS */}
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

            {/* Input 2: Timeline FPS */}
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

            {/* Input 3: Condizione di Luce */}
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
              <p className="text-[11px] text-neutral-500 font-mono mt-1.5">Calcola il filtro ND e il profilo ISO ottimale</p>
            </div>
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-xl bg-carbon-950 border border-carbon-800 font-mono">
            <div>
              <div className="text-[10px] text-neutral-400 uppercase">SHUTTER SPEED (180°)</div>
              <div className="text-lg font-bold text-cinema-amber mt-1">{calculateShutter(recordFps)}</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Angolo di otturatore filmico</div>
            </div>

            <div>
              <div className="text-[10px] text-neutral-400 uppercase">PERCENTUALE SLOW-MO</div>
              <div className={`text-lg font-bold mt-1 ${isSlowMo ? 'text-cinema-cyan' : 'text-neutral-300'}`}>
                {slowMoRatio}% {isSlowMo ? '(Rallentatore attivo)' : '(Velocità reale 1x)'}
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Tempo su timeline {timelineFps}p</div>
            </div>

            <div>
              <div className="text-[10px] text-neutral-400 uppercase">FILTRO ND CONSIGLIATO</div>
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
              <p className="text-xs text-neutral-400 font-mono">Parametri esatti per DaVinci Wide Gamut / Intermediate verso Rec.709 Gamma 2.2 / 2.4</p>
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
