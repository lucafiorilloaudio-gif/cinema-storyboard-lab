import React, { useState, useEffect } from 'react';
import {
  Sliders,
  Layers,
  Download,
  Terminal,
  Monitor,
  Laptop,
  Check,
  Copy,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  Zap,
  ShieldCheck,
  Sparkles,
  Grid,
  Cpu,
  RefreshCw,
} from 'lucide-react';

export default function Apc40ControllerSection() {
  const [activeTab, setActiveTab] = useState('schematics'); // 'schematics' | 'downloads' | 'setup' | 'mapping'
  const [activeLayer, setActiveLayer] = useState('EDIT'); // 'EDIT' | 'COLOR'
  const [setupOs, setSetupOs] = useState('win'); // 'win' | 'mac'
  const [lightboxLayer, setLightboxLayer] = useState(null); // null | 'EDIT' | 'COLOR'
  const [copiedId, setCopiedId] = useState(null);

  const base = `${import.meta.env.BASE_URL}apc40-controller/`;

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  useEffect(() => {
    if (!lightboxLayer) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxLayer(null);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        setLightboxLayer((prev) => (prev === 'EDIT' ? 'COLOR' : 'EDIT'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxLayer]);

  const editRows = [
    {
      row: 'Riga 1 (Rosso/Arancio)',
      focus: 'Tagli & Modifiche',
      items: 'Split (Ctrl/Cmd+B) • Ripple Delete • Trim Start • Trim End • Undo • Redo • Delete • Transizione',
    },
    {
      row: 'Riga 2 (Verde)',
      focus: 'Playback & Navigazione',
      items: 'Play/Stop (Space) • Reverse (J) • Pausa (K) • Forward (L) • Taglio Prec. (Up) • Taglio Succ. (Down) • Marker (M) • Loop',
    },
    {
      row: 'Riga 3 (Blu/Ciano)',
      focus: 'Workflow & Proxy',
      items: 'Toggle Proxy (API) • Snapping (N) • Linked Selection • Render Cache (API) • Fullscreen • Zoom Fit • Mark In (I) • Mark Out (O)',
    },
    {
      row: 'Riga 4 (Viola)',
      focus: 'Pagine DaVinci + Switch',
      items: 'Media • Cut • Edit • Fusion • Color • Fairlight • Deliver (pagina attiva in Bianco) • Pad 8: Vai a Layer COLOR',
    },
    {
      row: 'Riga 5 (Ciano Tenue)',
      focus: 'Utility Rapide',
      items: 'Blade (B) • Select (A) • Reset Vol 0dB (API) • Reset Speed 100% (API) • Enable Clip • Copy • Paste Attributes • Auto-Follow',
    },
  ];

  const colorRows = [
    {
      row: 'Riga 1 (Ambra/Arancio)',
      focus: 'Nodi & Auto Color',
      items: '+Serial (Alt+S) • +Serial Before (Shift+S) • +Parallel • +Outside • +Layer • Undo • Redo • Auto Color (API)',
    },
    {
      row: 'Riga 2 (Bianco/Viola)',
      focus: 'Bypass, Still & Wipe',
      items: 'Bypass Node • Bypass All • Reset Node (CDL + Ctrl+Home) • Copy Prev Grade (=) • Grab Still (API) • Wipe (Ctrl+W) • Loop • Play',
    },
    {
      row: 'Riga 3 (Ambra/Bianco)',
      focus: 'Clip Nav & Sync CDL',
      items: 'Clip Prec. • Clip Succ. • Highlight (Shift+H) • Toggle Proxy • Fullscreen • Sync CDL (GetCDL) • Reset All Nodes • Marker',
    },
    {
      row: 'Riga 4 (Viola)',
      focus: 'Pagine DaVinci + Switch',
      items: 'Media • Cut • Edit • Fusion • Color • Fairlight • Deliver (pagina attiva in Bianco) • Pad 8: Torna a Layer EDIT',
    },
    {
      row: 'Riga 5 (Ambra/Bianco)',
      focus: 'Selettore Nodo CDL 1–8',
      items: 'Seleziona direttamente il NodeIndex (1..8) controllato in tempo reale dai 16 encoder SetCDL()',
    },
  ];

  const colorFaders = [
    { hw: 'Fader 1 (Ch 1)', target: 'Exposure (Stop EV via Slope)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 2 (Ch 2)', target: 'Contrast (attorno al Pivot)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 3 (Ch 3)', target: 'Pivot (Fulcro Tonale)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 4 (Ch 4)', target: 'Saturation', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 5 (Ch 5)', target: 'Color Temp (Caldo / Freddo)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 6 (Ch 6)', target: 'Tint (Verde / Magenta)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 7 (Ch 7)', target: 'Shadows / Lift (Offset RGB)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Fader 8 (Ch 8)', target: 'Highlights / Gain (Slope RGB)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Master Fader', target: 'Midtones / Gamma (Power RGB)', mode: 'API SetCDL() Zero-Mouse (0.5× SHIFT)' },
    { hw: 'Crossfader A/B', target: 'Before / After Grade Mix (0% ↔ 100%)', mode: 'API SetCDL() Zero-Mouse' },
  ];

  const encoderSummary = [
    { hw: 'Bank Select (◀ ▶ ▲ ▼)', target: '◀ ▶ Clip/Taglio Prec/Succ • ▲ ▼ Marker (EDIT) / Nodo CDL (COLOR)', extra: 'Navigazione rapida dedicata' },
    { hw: 'Cue Level (Entrambi Layer)', target: 'Timeline Scrubbing (1f lento / 10f veloce)', extra: 'Con SHIFT: salta tra i tagli' },
    { hw: 'Fader 1–8 + Master (EDIT)', target: 'Vol dB, Opacity, Zoom, Pan, Tilt, Rotate, Crop TB/LR', extra: '100% API SetProperties() (Zero Mouse)' },
    { hw: 'Device Knob 1–8 (EDIT)', target: '1: Zoom TL • 2: Volume dB • 3: Speed % • 4–8: Opacity, Pan, Tilt, Zoom Clip, Rotate', extra: 'API SetProperties / SetSpeed (0.5× SHIFT)' },
    { hw: 'Track Control 1–8 (COLOR)', target: '1–4: Lift Luma / R / G / B (Offset) • 5–8: Gamma Luma / R / G / B (Power)', extra: 'API SetCDL() + Ring LED live (0.5× SHIFT)' },
    { hw: 'Device Control 1–8 (COLOR)', target: '1–4: Gain Luma / R / G / B (Slope) • 5: CDL Sat • 6: Nodo • 7: Contrast • 8: Exposure', extra: 'API SetCDL() + GetCDL() bidirezionale' },
  ];

  return (
    <section id="apc40-controller" className="py-20 border-b border-carbon-800 bg-carbon-950 relative overflow-hidden">
      <div className="absolute top-12 left-10 w-96 h-96 bg-cinema-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-96 h-96 bg-cinema-amber/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-cyan/10 border border-cinema-cyan/30 text-xs font-mono text-cinema-cyan mb-3">
              <Grid className="w-3.5 h-3.5" />
              <span>AKAI APC40 mkII • HARDWARE CONTROLLER BRIDGE (PC &amp; MAC)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-neutral-100 tracking-tight">
              APC40 mkII &harr; DaVinci Resolve Studio 21
            </h2>
            <p className="text-sm text-neutral-400 font-mono mt-2 max-w-3xl leading-relaxed">
              Trasforma l&apos;<strong className="text-neutral-200">Akai APC40 mkII</strong> in una console di montaggio e color grading bidirezionale con feedback LED RGB completo (SysEx Mode 1, throttling 60 Hz, Fader e Crossfader <strong className="text-emerald-400">100% API Nativa Zero-Mouse</strong> via <code className="text-cinema-amber">SetCDL()</code>/<code className="text-cinema-amber">GetCDL()</code>/<code className="text-cinema-cyan">SetProperties()</code>, navigazione clip su <code className="text-neutral-200">Bank Select</code> e cambio pagina automatico). Funziona su <strong className="text-cinema-cyan">Windows 10/11 (PC)</strong> e <strong className="text-cinema-amber">macOS (Apple Silicon &amp; Intel)</strong>.
            </p>
          </div>

          {/* Section Tabs */}
          <div className="flex flex-wrap bg-carbon-900 border border-carbon-800 p-1 rounded-lg mt-6 lg:mt-0 font-mono text-xs gap-1">
            {[
              { id: 'schematics', label: 'Layout & Schemi', icon: Eye },
              { id: 'downloads', label: 'Download PC & Mac', icon: Download },
              { id: 'setup', label: 'Setup PC / Mac', icon: Terminal },
              { id: 'mapping', label: 'Mappa Controlli', icon: Sliders },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-cinema-cyan text-carbon-950 font-bold'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: LAYOUT & SCHEMI */}
        {activeTab === 'schematics' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-carbon-900 border border-carbon-800 rounded-xl p-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setActiveLayer('EDIT')}
                  className={`px-4 py-2 rounded-lg font-bold transition border ${
                    activeLayer === 'EDIT'
                      ? 'bg-cinema-cyan text-carbon-950 border-cinema-cyan'
                      : 'bg-carbon-950 text-neutral-300 border-carbon-700 hover:border-cinema-cyan/50'
                  }`}
                >
                  LAYER 1: EDIT (PAN / SC1)
                </button>
                <button
                  onClick={() => setActiveLayer('COLOR')}
                  className={`px-4 py-2 rounded-lg font-bold transition border ${
                    activeLayer === 'COLOR'
                      ? 'bg-cinema-amber text-carbon-950 border-cinema-amber'
                      : 'bg-carbon-950 text-neutral-300 border-carbon-700 hover:border-cinema-amber/50'
                  }`}
                >
                  LAYER 2: COLOR (SENDS / SC2)
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setLightboxLayer(activeLayer)}
                  className="px-3 py-2 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-neutral-200 border border-carbon-700 flex items-center gap-1.5 transition"
                >
                  <Eye className="w-3.5 h-3.5 text-cinema-cyan" />
                  Ingrandisci Schema
                </button>
                <a
                  href={`${base}${activeLayer === 'EDIT' ? 'apc40_layer1_edit.png' : 'apc40_layer2_color.png'}`}
                  download
                  className="px-3 py-2 rounded-lg bg-cinema-amber/15 hover:bg-cinema-amber/25 text-cinema-amber border border-cinema-amber/40 flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Scarica PNG ({activeLayer})
                </a>
              </div>
            </div>

            {/* High-Res Schematic Image */}
            <div
              onClick={() => setLightboxLayer(activeLayer)}
              className="group relative bg-carbon-900 border border-carbon-800 hover:border-cinema-cyan/50 rounded-2xl overflow-hidden cursor-pointer transition shadow-2xl"
            >
              <img
                src={`${base}${activeLayer === 'EDIT' ? 'apc40_layer1_edit.png' : 'apc40_layer2_color.png'}`}
                alt={`Schema illustrato Akai APC40 mkII - Layer ${activeLayer}`}
                className="w-full h-auto block"
              />
              <div className="px-4 py-3 bg-carbon-950/90 border-t border-carbon-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-400">
                <span>
                  {activeLayer === 'EDIT'
                    ? 'LAYER 1: EDIT — Montaggio rapido, Fader Zero-Mouse (Vol/Opacity/Zoom/Pan/Tilt/Rot/Crop), Bank Select ◀ ▶ e cambio pagina.'
                    : 'LAYER 2: COLOR — Fader Zero-Mouse SetCDL(), Crossfader Mix Prima/Dopo 0–100%, 16 encoder Lift/Gamma/Gain/Contrast/Exposure e Bank Select ◀ ▶.'}
                </span>
                <span className="text-cinema-cyan group-hover:underline">Clicca sull&apos;immagine per aprire a schermo intero &rarr;</span>
              </div>
            </div>

            {/* Quick Switching & Shift Guide Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cinema-cyan text-xs font-bold mb-1.5">
                  <Layers className="w-4 h-4" />
                  COME CAMBIARE LAYER
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Premi <strong className="text-neutral-200">PAN</strong> o <strong className="text-neutral-200">SC1</strong> per <strong className="text-cinema-cyan">EDIT</strong> (apre pagina Edit), oppure <strong className="text-neutral-200">SENDS</strong> o <strong className="text-neutral-200">SC2</strong> per <strong className="text-cinema-amber">COLOR</strong> (apre pagina Color).
                </p>
              </div>
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cinema-amber text-xs font-bold mb-1.5">
                  <Zap className="w-4 h-4" />
                  TASTO SHIFT (FINE-TUNE 0.5&times;)
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Tieni premuto <strong className="text-neutral-200">SHIFT</strong> mentre muovi i fader o le manopole CDL per correzioni millimetriche a metà velocità. Su <strong className="text-neutral-200">Cue Level</strong>, salta tra i tagli.
                </p>
              </div>
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-1.5">
                  <RefreshCw className="w-4 h-4" />
                  ZERO-MOUSE &amp; BANK SELECT ◀ ▶
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Tutti i fader lavorano via API DaVinci (<strong className="text-neutral-200">il mouse non si muove mai</strong>). Le frecce <strong className="text-neutral-200">Bank Select ◀ ▶</strong> scorrono tra le clip e <strong className="text-neutral-200">▲ ▼</strong> cambiano Nodo/Marker.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOWNLOADS PC & MAC */}
        {activeTab === 'downloads' && (
          <div className="space-y-6 font-mono">
            {/* Universal Highlight Card */}
            <div className="bg-gradient-to-br from-carbon-900 via-carbon-900 to-cinema-cyan/10 border border-cinema-cyan/40 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cinema-cyan/15 text-cinema-cyan text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  PACCHETTO COMPLETO CONSIGLIATO
                </div>
                <h3 className="text-xl font-bold text-neutral-100">
                  APC40 DaVinci Controller — Kit Universale (PC + Mac)
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Contiene tutto il codice sorgente Python, configurazione cross-platform <code className="text-cinema-amber">config.json</code>, schemi PNG ad alta risoluzione, installer automatico Windows (<code className="text-cinema-cyan">Install_and_Run_Windows.bat</code>), installer macOS (<code className="text-cinema-amber">Install_and_Run_Mac.command</code> con permessi eseguibili già pronti) e tool di calibrazione slider.
                </p>
              </div>
              <a
                href={`${base}APC40_DaVinci_Controller_Universal_PC_Mac.zip`}
                download
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cinema-cyan hover:bg-cyan-300 text-carbon-950 font-bold text-xs transition shadow-lg"
              >
                <Download className="w-4 h-4" />
                Scarica Kit Universale (.zip)
              </a>
            </div>

            {/* Dedicated OS Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Windows Card */}
              <div className="bg-carbon-900 border border-carbon-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cinema-cyan font-bold text-sm">
                      <Monitor className="w-5 h-5" />
                      Windows 10 / 11 (PC)
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-carbon-850 text-neutral-300 border border-carbon-700">64-bit • Tray &amp; Desktop</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Include <code className="text-neutral-200">Install_and_Run_Windows.bat</code> (crea <code className="text-neutral-200">.venv</code>, installa <code className="text-neutral-200">mido</code>/<code className="text-neutral-200">rtmidi</code>/<code className="text-neutral-200">pynput</code>, aggiunge icona Desktop e avvia in background con Tray Icon), <code className="text-neutral-200">calibra_slider.bat</code> e layout tastiera italiana/internazionale con Virtual-Key Windows.
                  </p>
                </div>
                <a
                  href={`${base}APC40_DaVinci_Controller_Windows.zip`}
                  download
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-cyan border border-cinema-cyan/40 text-xs font-bold transition"
                >
                  <Download className="w-4 h-4" />
                  Scarica per Windows (.zip)
                </a>
              </div>

              {/* macOS Card */}
              <div className="bg-carbon-900 border border-carbon-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cinema-amber font-bold text-sm">
                      <Laptop className="w-5 h-5" />
                      macOS (Apple Silicon M1–M4 &amp; Intel)
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-carbon-850 text-neutral-300 border border-carbon-700">Cmd Support • .command</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Include <code className="text-neutral-200">Install_and_Run_Mac.command</code>, <code className="text-neutral-200">Calibrate_Sliders_Mac.command</code> e <code className="text-neutral-200">Install_AutoStart_Mac.command</code> (LaunchAgent). Mappa automaticamente <code className="text-cinema-amber">Cmd</code> su macOS, usa i percorsi SDK Apple di DaVinci Resolve e focus finestra via <code className="text-neutral-200">osascript</code>.
                  </p>
                </div>
                <a
                  href={`${base}APC40_DaVinci_Controller_macOS.zip`}
                  download
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-cinema-amber/40 text-xs font-bold transition"
                >
                  <Download className="w-4 h-4" />
                  Scarica per macOS (.zip)
                </a>
              </div>
            </div>

            {/* Direct PNG Downloads */}
            <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-neutral-300">
                <strong className="text-neutral-100">Tavole Illustrate Stampabili (2400&times;1480 PNG):</strong> utili da tenere su un secondo schermo o iPad vicino alla console.
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`${base}apc40_layer1_edit.png`}
                  download
                  className="px-3 py-1.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-cyan border border-carbon-700 text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Schema EDIT (.png)
                </a>
                <a
                  href={`${base}apc40_layer2_color.png`}
                  download
                  className="px-3 py-1.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-carbon-700 text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Schema COLOR (.png)
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SETUP PC / MAC */}
        {activeTab === 'setup' && (
          <div className="space-y-6 font-mono">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-carbon-900 border border-carbon-800 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs text-cinema-amber">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  <strong className="text-neutral-100">Prerequisito comune PC &amp; Mac:</strong> in DaVinci Resolve Studio apri <strong className="text-neutral-100">Preferences &rarr; System &rarr; General</strong> e imposta <strong className="text-cinema-cyan">External scripting using: Local</strong>.
                </span>
              </div>
              <div className="flex bg-carbon-950 p-1 rounded-lg border border-carbon-800 text-xs">
                <button
                  onClick={() => setSetupOs('win')}
                  className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                    setupOs === 'win' ? 'bg-cinema-cyan text-carbon-950 font-bold' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Windows 10/11
                </button>
                <button
                  onClick={() => setSetupOs('mac')}
                  className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                    setupOs === 'mac' ? 'bg-cinema-amber text-carbon-950 font-bold' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  macOS
                </button>
              </div>
            </div>

            {setupOs === 'win' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-cyan">STEP 1 — Installazione 1-Click su qualsiasi PC</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Assicurati di avere Python 3.11 o 3.12 (o <code className="text-neutral-200">uv</code>). Estrai lo ZIP e fai doppio clic su <code className="text-cinema-cyan">Install_and_Run_Windows.bat</code>: crea <code className="text-neutral-200">.venv</code>, installa le librerie, genera l&apos;icona sul Desktop e avvia il controller.
                  </p>
                </div>
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-amber">STEP 2 — Calibrazione Slider Pagina Color</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Apri la pagina Color di Resolve sul monitor che usi di solito ed esegui <code className="text-cinema-amber">calibra_slider.bat</code> (oppure clicca <em>Calibra Slider UI</em> nella finestra del controller). Posiziona il mouse su ogni slider e premi Invio per salvarlo in <code className="text-neutral-200">config.json</code>.
                  </p>
                </div>
                <div className="md:col-span-2 bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-200">Installazione manuale da PowerShell (opzionale)</span>
                    <button
                      onClick={() => copyToClipboard('py -3.12 -m venv .venv; .\\.venv\\Scripts\\python.exe -m pip install -r requirements.txt; .\\.venv\\Scripts\\pythonw.exe main.py', 'win-ps')}
                      className="text-xs px-2.5 py-1 rounded bg-carbon-850 hover:bg-carbon-800 text-neutral-300 border border-carbon-700 flex items-center gap-1"
                    >
                      {copiedId === 'win-ps' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === 'win-ps' ? 'Copiato' : 'Copia'}
                    </button>
                  </div>
                  <pre className="text-xs bg-carbon-950 border border-carbon-800 rounded-lg p-3 text-cinema-cyan overflow-x-auto">
                    py -3.12 -m venv .venv; .\.venv\Scripts\python.exe -m pip install -r requirements.txt; .\.venv\Scripts\pythonw.exe main.py
                  </pre>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-amber">STEP 1 — Python + Tkinter &amp; Avvio Mac</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Su macOS installa Python 3.11+ con Tkinter (<code className="text-neutral-200">brew install python python-tk</code> o da python.org). Estrai lo ZIP e fai doppio clic su <code className="text-cinema-amber">Install_and_Run_Mac.command</code> (al primo avvio: tasto destro &rarr; <em>Apri</em>).
                  </p>
                </div>
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-cyan">STEP 2 — Permessi Accessibilità &amp; Calibrazione</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Abilita <strong className="text-neutral-200">Terminale / Python</strong> in <em>Impostazioni di Sistema &rarr; Privacy e sicurezza &rarr; Accessibilità</em> (e <em>Automazione &rarr; DaVinci Resolve</em>). Poi esegui <code className="text-cinema-cyan">Calibrate_Sliders_Mac.command</code> per i fader Color.
                  </p>
                </div>
                <div className="md:col-span-2 bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-200">Comandi Terminale macOS (incluso avvio automatico opzionale)</span>
                    <button
                      onClick={() => copyToClipboard('chmod +x *.command && ./Install_and_Run_Mac.command', 'mac-sh')}
                      className="text-xs px-2.5 py-1 rounded bg-carbon-850 hover:bg-carbon-800 text-neutral-300 border border-carbon-700 flex items-center gap-1"
                    >
                      {copiedId === 'mac-sh' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === 'mac-sh' ? 'Copiato' : 'Copia'}
                    </button>
                  </div>
                  <pre className="text-xs bg-carbon-950 border border-carbon-800 rounded-lg p-3 text-cinema-amber overflow-x-auto">
                    chmod +x *.command &amp;&amp; ./Install_and_Run_Mac.command
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: MAPPA CONTROLLI */}
        {activeTab === 'mapping' && (
          <div className="space-y-6 font-mono">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Layer 1 EDIT */}
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-carbon-800 pb-2">
                  <span className="text-sm font-bold text-cinema-cyan">LAYER 1: EDIT (Griglia 5&times;8)</span>
                  <span className="text-[11px] text-neutral-400">PAN / SC1</span>
                </div>
                <div className="space-y-2.5">
                  {editRows.map((r) => (
                    <div key={r.row} className="bg-carbon-950 border border-carbon-800/80 rounded-lg p-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-neutral-100">{r.row}</span>
                        <span className="text-cinema-cyan">{r.focus}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed">{r.items}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Layer 2 COLOR */}
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-carbon-800 pb-2">
                  <span className="text-sm font-bold text-cinema-amber">LAYER 2: COLOR (Griglia 5&times;8)</span>
                  <span className="text-[11px] text-neutral-400">SENDS / SC2</span>
                </div>
                <div className="space-y-2.5">
                  {colorRows.map((r) => (
                    <div key={r.row} className="bg-carbon-950 border border-carbon-800/80 rounded-lg p-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-neutral-100">{r.row}</span>
                        <span className="text-cinema-amber">{r.focus}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed">{r.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Faders & Encoders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-cinema-amber border-b border-carbon-800 pb-2 mb-3">
                  <Sliders className="w-4 h-4" />
                  FADER &amp; CROSSFADER (Layer 2: COLOR)
                </div>
                <div className="divide-y divide-carbon-800 text-xs">
                  {colorFaders.map((f) => (
                    <div key={f.hw} className="py-2 flex items-center justify-between gap-3">
                      <span className="text-neutral-200 font-semibold">{f.hw}</span>
                      <span className="text-cinema-amber text-right">{f.target}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-cinema-cyan border-b border-carbon-800 pb-2 mb-3">
                  <Cpu className="w-4 h-4" />
                  ENCODER &amp; MANOPOLE (60 Hz + Ring LED)
                </div>
                <div className="space-y-3 text-xs">
                  {encoderSummary.map((e) => (
                    <div key={e.hw} className="bg-carbon-950 border border-carbon-800/80 rounded-lg p-3">
                      <div className="font-bold text-neutral-100">{e.hw}</div>
                      <div className="text-cinema-cyan mt-0.5">{e.target}</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{e.extra}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxLayer && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxLayer(null)}
        >
          <div
            className="w-full max-w-7xl flex items-center justify-between mb-3 font-mono text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded font-bold ${lightboxLayer === 'EDIT' ? 'bg-cinema-cyan text-carbon-950' : 'bg-cinema-amber text-carbon-950'}`}>
                LAYER {lightboxLayer === 'EDIT' ? '1: EDIT' : '2: COLOR'}
              </span>
              <button
                onClick={() => setLightboxLayer(lightboxLayer === 'EDIT' ? 'COLOR' : 'EDIT')}
                className="px-3 py-1 rounded bg-carbon-850 hover:bg-carbon-800 text-neutral-200 border border-carbon-700 flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Cambia Layer
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={() => setLightboxLayer(null)}
              className="p-2 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-neutral-200 border border-carbon-700"
              aria-label="Chiudi anteprima"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <img
            src={`${base}${lightboxLayer === 'EDIT' ? 'apc40_layer1_edit.png' : 'apc40_layer2_color.png'}`}
            alt={`Schema APC40 mkII ${lightboxLayer}`}
            className="max-h-[85vh] w-auto rounded-xl border border-carbon-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
