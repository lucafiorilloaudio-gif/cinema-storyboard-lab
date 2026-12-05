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
  Film,
  Camera,
} from 'lucide-react';

export default function Apc40ControllerSection() {
  const [targetApp, setTargetApp] = useState('resolve'); // 'resolve' | 'lightroom'
  const [activeTab, setActiveTab] = useState('schematics'); // 'schematics' | 'downloads' | 'setup' | 'mapping'
  const [activeLayer, setActiveLayer] = useState('L1'); // 'L1' | 'L2'
  const [setupOs, setSetupOs] = useState('win'); // 'win' | 'mac'
  const [lightboxLayer, setLightboxLayer] = useState(null); // null | 'L1' | 'L2'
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
        setLightboxLayer((prev) => (prev === 'L1' ? 'L2' : 'L1'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxLayer]);

  const APPS = {
    resolve: {
      name: 'DaVinci Resolve Studio 21',
      badge: 'AKAI APC40 mkII • DAVINCI RESOLVE STUDIO 21 (PC & MAC)',
      subtitle:
        'Console di montaggio e color grading bidirezionale con feedback LED RGB completo (SysEx Mode 1, throttling 60 Hz, Fader e Crossfader 100% API Nativa Zero-Mouse via SetCDL()/GetCDL()/SetProperties(), navigazione clip su Bank Select e cambio pagina automatico).',
      l1Name: 'LAYER 1: EDIT (PAN / SC1)',
      l2Name: 'LAYER 2: COLOR (SENDS / SC2)',
      l1Short: 'EDIT',
      l2Short: 'COLOR',
      l1Img: 'apc40_layer1_edit.png',
      l2Img: 'apc40_layer2_color.png',
      l1Caption:
        'LAYER 1: EDIT — Montaggio rapido, Fader Zero-Mouse (Vol/Opacity/Zoom/Pan/Tilt/Rot/Crop), Bank Select ◀ ▶ e cambio pagina.',
      l2Caption:
        'LAYER 2: COLOR — Fader Zero-Mouse SetCDL(), Crossfader Mix Prima/Dopo 0–100%, 16 encoder Lift/Gamma/Gain/Contrast/Exposure e Bank Select ◀ ▶.',
      zipUniversal: 'APC40_DaVinci_Controller_Universal_PC_Mac.zip',
      zipWin: 'APC40_DaVinci_Controller_Windows.zip',
      zipMac: 'APC40_DaVinci_Controller_macOS.zip',
      universalDesc:
        'Contiene tutto il codice sorgente Python, config.json cross-platform, schemi PNG 2400×1480, installer Windows (Install_and_Run_Windows.bat) e installer macOS (Install_and_Run_Mac.command eseguibile).',
      winDesc:
        'Include Install_and_Run_Windows.bat (crea .venv, installa mido/rtmidi/pynput, crea icona Desktop e avvia in background con Tray Icon) e layout tastiera internazionale/italiana con Virtual-Key Windows.',
      macDesc:
        'Include Install_and_Run_Mac.command e Install_AutoStart_Mac.command (LaunchAgent). Mappa automaticamente Cmd su macOS, usa i percorsi SDK Apple di DaVinci Resolve e focus finestra via osascript.',
      prereq: 'in DaVinci Resolve Studio apri Preferences → System → General e imposta External scripting using: Local.',
      winStep1:
        'Assicurati di avere Python 3.11 o 3.12 (o uv). Estrai lo ZIP e fai doppio clic su Install_and_Run_Windows.bat: crea .venv, installa le librerie, genera l’icona sul Desktop e avvia il controller.',
      winStep2:
        'Tutto funziona subito senza muovere il mouse grazie ai Fader 100% API Nativa! (Opzionale: calibra_slider.bat resta disponibile se vuoi attivare la modalita drag UI in config.json).',
      macStep1:
        'Su macOS installa Python 3.11+ con Tkinter (brew install python python-tk). Estrai lo ZIP e fai doppio clic su Install_and_Run_Mac.command (al primo avvio: tasto destro → Apri).',
      macStep2:
        'Abilita Terminale / Python in Impostazioni di Sistema → Privacy e sicurezza → Accessibilità (e Automazione → DaVinci Resolve). Tutti i fader lavorano via API nativa senza spostare il mouse.',
      rows1: [
        { row: 'Riga 1 (Rosso/Arancio)', focus: 'Tagli & Modifiche', items: 'Split (Ctrl/Cmd+B) • Ripple Delete • Trim Start • Trim End • Undo • Redo • Delete • Transizione' },
        { row: 'Riga 2 (Verde)', focus: 'Playback & Navigazione', items: 'Play/Stop (Space) • Reverse (J) • Pausa (K) • Forward (L) • Taglio Prec. (Up) • Taglio Succ. (Down) • Marker (M) • Loop' },
        { row: 'Riga 3 (Blu/Ciano)', focus: 'Workflow & Proxy', items: 'Toggle Proxy (API) • Snapping (N) • Linked Selection • Render Cache (API) • Fullscreen • Zoom Fit • Mark In (I) • Mark Out (O)' },
        { row: 'Riga 4 (Viola)', focus: 'Pagine DaVinci + Switch', items: 'Media • Cut • Edit • Fusion • Color • Fairlight • Deliver (pagina attiva in Bianco) • Pad 8: Vai a Layer COLOR' },
        { row: 'Riga 5 (Ciano Tenue)', focus: 'Utility Rapide', items: 'Blade (B) • Select (A) • Reset Vol 0dB (API) • Reset Speed 100% (API) • Enable Clip • Copy • Paste Attributes • Auto-Follow' },
      ],
      rows2: [
        { row: 'Riga 1 (Ambra/Arancio)', focus: 'Nodi & Auto Color', items: '+Serial (Alt+S) • +Serial Before (Shift+S) • +Parallel • +Outside • +Layer • Undo • Redo • Auto Color (API)' },
        { row: 'Riga 2 (Bianco/Viola)', focus: 'Bypass, Still & Wipe', items: 'Bypass Node • Bypass All • Reset Node (CDL + Ctrl+Home) • Copy Prev Grade (=) • Grab Still (API) • Wipe (Ctrl+W) • Loop • Play' },
        { row: 'Riga 3 (Ambra/Bianco)', focus: 'Clip Nav & Sync CDL', items: 'Clip Prec. • Clip Succ. • Highlight (Shift+H) • Toggle Proxy • Fullscreen • Sync CDL (GetCDL) • Reset All Nodes • Marker' },
        { row: 'Riga 4 (Viola)', focus: 'Pagine DaVinci + Switch', items: 'Media • Cut • Edit • Fusion • Color • Fairlight • Deliver (pagina attiva in Bianco) • Pad 8: Torna a Layer EDIT' },
        { row: 'Riga 5 (Ambra/Bianco)', focus: 'Selettore Nodo CDL 1–8', items: 'Seleziona direttamente il NodeIndex (1..8) controllato in tempo reale dai 16 encoder SetCDL()' },
      ],
      faders: [
        { hw: 'Fader 1 (Ch 1)', target: 'Exposure (Stop EV via Slope)' },
        { hw: 'Fader 2 (Ch 2)', target: 'Contrast (attorno al Pivot)' },
        { hw: 'Fader 3 (Ch 3)', target: 'Pivot (Fulcro Tonale)' },
        { hw: 'Fader 4 (Ch 4)', target: 'Saturation' },
        { hw: 'Fader 5 (Ch 5)', target: 'Color Temp (Caldo / Freddo)' },
        { hw: 'Fader 6 (Ch 6)', target: 'Tint (Verde / Magenta)' },
        { hw: 'Fader 7 (Ch 7)', target: 'Shadows / Lift (Offset RGB)' },
        { hw: 'Fader 8 (Ch 8)', target: 'Highlights / Gain (Slope RGB)' },
        { hw: 'Master Fader', target: 'Midtones / Gamma (Power RGB)' },
        { hw: 'Crossfader A/B', target: 'Before / After Grade Mix (0% ↔ 100%)' },
      ],
      encoders: [
        { hw: 'Bank Select (◀ ▶ ▲ ▼)', target: '◀ ▶ Clip/Taglio Prec/Succ • ▲ ▼ Marker (EDIT) / Nodo CDL (COLOR)', extra: 'Navigazione rapida dedicata' },
        { hw: 'Cue Level (Entrambi Layer)', target: 'Timeline Scrubbing (1f lento / 10f veloce)', extra: 'Con SHIFT: salta tra i tagli' },
        { hw: 'Fader 1–8 + Master (EDIT)', target: 'Vol dB, Opacity, Zoom, Pan, Tilt, Rotate, Crop TB/LR', extra: '100% API SetProperties() (Zero Mouse)' },
        { hw: 'Device Knob 1–8 (EDIT)', target: '1: Zoom TL • 2: Volume dB • 3: Speed % • 4–8: Opacity, Pan, Tilt, Zoom Clip, Rotate', extra: 'API SetProperties / SetSpeed (0.5× SHIFT)' },
        { hw: 'Track Control 1–8 (COLOR)', target: '1–4: Lift Luma / R / G / B (Offset) • 5–8: Gamma Luma / R / G / B (Power)', extra: 'API SetCDL() + Ring LED live (0.5× SHIFT)' },
        { hw: 'Device Control 1–8 (COLOR)', target: '1–4: Gain Luma / R / G / B (Slope) • 5: CDL Sat • 6: Nodo • 7: Contrast • 8: Exposure', extra: 'API SetCDL() + GetCDL() bidirezionale' },
      ],
    },
    lightroom: {
      name: 'Adobe Lightroom Classic',
      badge: 'AKAI APC40 mkII • ADOBE LIGHTROOM CLASSIC (LUA SDK • PC & MAC)',
      subtitle:
        'Controller hardware Zero-Mouse per Adobe Lightroom Classic tramite il plugin nativo Lua SDK APC40LightroomBridge.lrplugin (socket TCP localhost, supporto automatico RAW Kelvin / JPEG, 16 ring LED sincronizzati ad ogni cambio foto, Culling stelle/flag/colori, Curve, 8 canali HSL e 3-Way Color Grading).',
      l1Name: 'LAYER 1: CULL & BASIC (PAN / SC1)',
      l2Name: 'LAYER 2: COLOR & HSL (SENDS / SC2)',
      l1Short: 'BASIC',
      l2Short: 'COLOR',
      l1Img: 'apc40_lr_layer1_basic.png',
      l2Img: 'apc40_lr_layer2_color.png',
      l1Caption:
        'LAYER 1: CULL & BASIC — Pick/Reject, 0–5 Stelle, Color Labels, Auto Tone/WB, Moduli, Fader Tono/WB e Track Knobs Curve/Presence.',
      l2Caption:
        'LAYER 2: COLOR & HSL — Reset per gruppo, Before/After/Split/Clipping, 8 Canali HSL (Hue/Sat/Lum) sui Track Knobs e 3-Way Color Grading sui Device Knobs.',
      zipUniversal: 'APC40_Lightroom_Controller_Universal_PC_Mac.zip',
      zipWin: 'APC40_Lightroom_Controller_Windows.zip',
      zipMac: 'APC40_Lightroom_Controller_macOS.zip',
      universalDesc:
        'Contiene il controller Python, il plugin Lua nativo APC40LightroomBridge.lrplugin, schemi PNG 2400×1480, installer Windows (Install_and_Run_Windows.bat) e installer macOS (Install_and_Run_Mac.command) con installazione automatica del plugin.',
      winDesc:
        'Include Install_and_Run_Windows.bat: installa le dipendenze, copia APC40LightroomBridge.lrplugin in %APPDATA%\\Adobe\\Lightroom\\Modules\\, crea il collegamento sul Desktop e avvia con Tray Icon.',
      macDesc:
        'Include Install_and_Run_Mac.command e Install_AutoStart_Mac.command: copia APC40LightroomBridge.lrplugin in ~/Library/Application Support/Adobe/Lightroom/Modules/, mappa Cmd e usa focus osascript.',
      prereq: 'esegui Install_and_Run_Windows.bat (o Install_and_Run_Mac.command) per copiare APC40LightroomBridge.lrplugin nella cartella Modules di Lightroom, poi riavvia Lightroom Classic.',
      winStep1:
        'Estrai lo ZIP e fai doppio clic su Install_and_Run_Windows.bat: installa .venv, copia automaticamente APC40LightroomBridge.lrplugin nei moduli di Lightroom, crea l’icona sul Desktop e avvia il bridge.',
      winStep2:
        'Apri (o riavvia) Adobe Lightroom Classic: il plugin si connette su 127.0.0.1:58763/58764 e aggiorna subito tutti i ring LED. Nessun movimento del mouse e nessuna calibrazione necessaria!',
      macStep1:
        'Su macOS installa Python 3.11+ (brew install python python-tk). Estrai lo ZIP ed esegui Install_and_Run_Mac.command: installa il plugin in ~/Library/Application Support/Adobe/Lightroom/Modules/.',
      macStep2:
        'Concedi i permessi Accessibilità + Automazione in Impostazioni di Sistema → Privacy e sicurezza. Apri Lightroom Classic e inizia a editare foto in tempo reale con i 9 fader e i 16 encoder.',
      rows1: [
        { row: 'Riga 1 (Verde/Rosso/Stelle)', focus: 'Culling & Stelle', items: 'Pick (P) • Reject (X) • Unflag • 0★ • 1★ • 3★ • 4★ • 5★ (LrSelection nativo)' },
        { row: 'Riga 2 (Colori & Undo)', focus: 'Color Labels & Storico', items: 'Red • Yellow • Green • Blue • Purple • No Label • Undo • Redo' },
        { row: 'Riga 3 (Ciano/Blu)', focus: 'Auto & Strumenti', items: 'Auto Tone • Auto WB • Crop (R) • Masking • Heal (Q) • Before/After • Zoom 1:1 • Lights Out' },
        { row: 'Riga 4 (Viola)', focus: 'Moduli Lightroom + Switch', items: 'Library • Develop • Map • Book • Slideshow • Print • Web (attivo in Bianco) • Pad 8: Vai a COLOR & HSL' },
        { row: 'Riga 5 (Ciano/Arancio)', focus: 'Copy / Sync & Reset', items: 'Copy Settings • Paste • Sync • Previous • Virtual Copy • Reset Exposure • Reset WB • Reset All' },
      ],
      rows2: [
        { row: 'Riga 1 (Ambra/Rosso)', focus: 'Reset Selettivi per Gruppo', items: 'Reset Exp • Reset Tone • Reset WB • Reset Presence • Reset HSL • Reset Grading • Reset Curve • Reset All' },
        { row: 'Riga 2 (Bianco/Viola)', focus: 'Confronto & Overlay', items: 'Before/After • Split H • Split V • Reference View • Clipping Warning (J) • Mask Overlay (O) • Undo • Redo' },
        { row: 'Riga 3 (Ambra/Bianco)', focus: 'Strumenti Rapidi & Pick', items: 'Auto Tone • Auto WB • B&W Mix (V) • Crop (R) • Masking • Zoom 1:1 • Pick • 5★' },
        { row: 'Riga 4 (Viola)', focus: 'Moduli Lightroom + Switch', items: 'Library • Develop • Map • Book • Slideshow • Print • Web • Pad 8: Torna a CULL & BASIC' },
        { row: 'Riga 5 (Bianco/Ambra)', focus: 'Target HSL per Track Knobs', items: 'HSL: HUE • HSL: SAT • HSL: LUM (seleziona cosa controllano gli 8 Track Knobs) • Reset HSL • Copy • Paste • Virt Copy • Sync LED' },
      ],
      faders: [
        { hw: 'Fader 1 (L1 / L2)', target: 'BASIC: Exposure  |  COLOR: Texture' },
        { hw: 'Fader 2 (L1 / L2)', target: 'BASIC: Contrast  |  COLOR: Clarity' },
        { hw: 'Fader 3 (L1 / L2)', target: 'BASIC: Highlights  |  COLOR: Dehaze' },
        { hw: 'Fader 4 (L1 / L2)', target: 'BASIC: Shadows  |  COLOR: Vibrance' },
        { hw: 'Fader 5 (L1 / L2)', target: 'BASIC: Whites  |  COLOR: Saturation' },
        { hw: 'Fader 6 (L1 / L2)', target: 'BASIC: Blacks  |  COLOR: Sharpness' },
        { hw: 'Fader 7 (L1 / L2)', target: 'BASIC: Temp (WB)  |  COLOR: Denoise' },
        { hw: 'Fader 8 (L1 / L2)', target: 'BASIC: Tint (WB)  |  COLOR: Vignette' },
        { hw: 'Master Fader', target: 'BASIC: Vibrance  |  COLOR: Film Grain' },
        { hw: 'Crossfader A/B', target: 'BASIC: Saturation (0–100%)  |  COLOR: Color Grade Balance' },
      ],
      encoders: [
        { hw: 'Bank Select (< > ^ v)', target: '< > Foto Prec/Succ • ^ v Zoom In / Zoom Out', extra: 'Navigazione diretta LrSelection / LrApplicationView' },
        { hw: 'Cue Level', target: 'Scorrimento rapido foto (Shift = Zoom)', extra: 'Con SHIFT: fine-tune 0.5× su tutti i parametri' },
        { hw: 'Track Control 1–8 (BASIC)', target: '1–4: Curve Highlights/Lights/Darks/Shadows • 5–8: Texture, Clarity, Dehaze, Sat', extra: 'Ring LED sincronizzati in tempo reale' },
        { hw: 'Device Control 1–8 (BASIC)', target: 'Exposure, Contrast, Highlights, Shadows, Temp, Tint, Vignette, Grain', extra: 'Supporto automatico RAW Kelvin & JPEG' },
        { hw: 'Track Control 1–8 (COLOR)', target: '8 Canali HSL (Red, Orange, Yellow, Green, Aqua, Blue, Purple, Magenta)', extra: 'Riga 5 seleziona Hue / Saturation / Luminance' },
        { hw: 'Device Control 1–8 (COLOR)', target: '3-Way Color Grading (Shadow/Midtone/Highlight Hue & Sat + Shadow/Highlight Lum)', extra: 'Ring LED live dal plugin Lua SDK' },
      ],
    },
  };

  const current = APPS[targetApp];
  const currentImg = activeLayer === 'L1' ? current.l1Img : current.l2Img;
  const lightboxImg = lightboxLayer === 'L1' ? current.l1Img : current.l2Img;

  return (
    <section id="apc40-controller" className="py-20 border-b border-carbon-800 bg-carbon-950 relative overflow-hidden">
      <div className="absolute top-12 left-10 w-96 h-96 bg-cinema-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-96 h-96 bg-cinema-amber/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Software Switcher Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6 font-mono">
          <span className="text-xs text-neutral-400 uppercase tracking-wider">Scegli Software:</span>
          <button
            onClick={() => { setTargetApp('resolve'); setActiveLayer('L1'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
              targetApp === 'resolve'
                ? 'bg-cinema-amber text-carbon-950 border-cinema-amber shadow-lg'
                : 'bg-carbon-900 text-neutral-300 border-carbon-800 hover:border-cinema-amber/40'
            }`}
          >
            <Film className="w-4 h-4" />
            DaVinci Resolve Studio 21
          </button>
          <button
            onClick={() => { setTargetApp('lightroom'); setActiveLayer('L1'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
              targetApp === 'lightroom'
                ? 'bg-sky-400 text-carbon-950 border-sky-300 shadow-lg'
                : 'bg-carbon-900 text-neutral-300 border-carbon-800 hover:border-sky-400/40'
            }`}
          >
            <Camera className="w-4 h-4" />
            Adobe Lightroom Classic
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-cyan/10 border border-cinema-cyan/30 text-xs font-mono text-cinema-cyan mb-3">
              <Grid className="w-3.5 h-3.5" />
              <span>{current.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-neutral-100 tracking-tight">
              APC40 mkII &harr; {current.name}
            </h2>
            <p className="text-sm text-neutral-400 font-mono mt-2 max-w-3xl leading-relaxed">
              {current.subtitle} Compatibile con <strong className="text-cinema-cyan">Windows 10/11 (PC)</strong> e <strong className="text-cinema-amber">macOS (Apple Silicon &amp; Intel)</strong>.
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
                  onClick={() => setActiveLayer('L1')}
                  className={`px-4 py-2 rounded-lg font-bold transition border ${
                    activeLayer === 'L1'
                      ? 'bg-cinema-cyan text-carbon-950 border-cinema-cyan'
                      : 'bg-carbon-950 text-neutral-300 border-carbon-700 hover:border-cinema-cyan/50'
                  }`}
                >
                  {current.l1Name}
                </button>
                <button
                  onClick={() => setActiveLayer('L2')}
                  className={`px-4 py-2 rounded-lg font-bold transition border ${
                    activeLayer === 'L2'
                      ? 'bg-cinema-amber text-carbon-950 border-cinema-amber'
                      : 'bg-carbon-950 text-neutral-300 border-carbon-700 hover:border-cinema-amber/50'
                  }`}
                >
                  {current.l2Name}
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
                  href={`${base}${currentImg}`}
                  download
                  className="px-3 py-2 rounded-lg bg-cinema-amber/15 hover:bg-cinema-amber/25 text-cinema-amber border border-cinema-amber/40 flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Scarica PNG ({activeLayer === 'L1' ? current.l1Short : current.l2Short})
                </a>
              </div>
            </div>

            <div
              onClick={() => setLightboxLayer(activeLayer)}
              className="group relative bg-carbon-900 border border-carbon-800 hover:border-cinema-cyan/50 rounded-2xl overflow-hidden cursor-pointer transition shadow-2xl"
            >
              <img
                src={`${base}${currentImg}`}
                alt={`Schema illustrato Akai APC40 mkII per ${current.name}`}
                className="w-full h-auto block"
              />
              <div className="px-4 py-3 bg-carbon-950/90 border-t border-carbon-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-400">
                <span>{activeLayer === 'L1' ? current.l1Caption : current.l2Caption}</span>
                <span className="text-cinema-cyan group-hover:underline">Clicca sull&apos;immagine per aprire a schermo intero &rarr;</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cinema-cyan text-xs font-bold mb-1.5">
                  <Layers className="w-4 h-4" />
                  COME CAMBIARE LAYER
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Premi <strong className="text-neutral-200">PAN</strong> o <strong className="text-neutral-200">SC1</strong> per <strong className="text-cinema-cyan">{current.l1Short}</strong>, oppure <strong className="text-neutral-200">SENDS</strong> o <strong className="text-neutral-200">SC2</strong> per <strong className="text-cinema-amber">{current.l2Short}</strong>.
                </p>
              </div>
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cinema-amber text-xs font-bold mb-1.5">
                  <Zap className="w-4 h-4" />
                  TASTO SHIFT (FINE-TUNE 0.5&times;)
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Tieni premuto <strong className="text-neutral-200">SHIFT</strong> mentre muovi fader o manopole per regolazioni millimetriche a metà velocità.
                </p>
              </div>
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-1.5">
                  <RefreshCw className="w-4 h-4" />
                  ZERO-MOUSE &amp; BANK SELECT
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Tutti i fader lavorano via API nativa (<strong className="text-neutral-200">il mouse non si muove mai</strong>). Le frecce <strong className="text-neutral-200">Bank Select</strong> navigano clip/foto e zoom/nodi.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOWNLOADS PC & MAC */}
        {activeTab === 'downloads' && (
          <div className="space-y-6 font-mono">
            <div className="bg-gradient-to-br from-carbon-900 via-carbon-900 to-cinema-cyan/10 border border-cinema-cyan/40 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cinema-cyan/15 text-cinema-cyan text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  PACCHETTO COMPLETO CONSIGLIATO — {current.name.toUpperCase()}
                </div>
                <h3 className="text-xl font-bold text-neutral-100">
                  APC40 {current.name} — Kit Universale (PC + Mac)
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{current.universalDesc}</p>
              </div>
              <a
                href={`${base}${current.zipUniversal}`}
                download
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cinema-cyan hover:bg-cyan-300 text-carbon-950 font-bold text-xs transition shadow-lg"
              >
                <Download className="w-4 h-4" />
                Scarica Kit Universale (.zip)
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-carbon-900 border border-carbon-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cinema-cyan font-bold text-sm">
                      <Monitor className="w-5 h-5" />
                      Windows 10 / 11 (PC)
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-carbon-850 text-neutral-300 border border-carbon-700">64-bit • Tray &amp; Desktop</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.winDesc}</p>
                </div>
                <a
                  href={`${base}${current.zipWin}`}
                  download
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-cyan border border-cinema-cyan/40 text-xs font-bold transition"
                >
                  <Download className="w-4 h-4" />
                  Scarica per Windows (.zip)
                </a>
              </div>

              <div className="bg-carbon-900 border border-carbon-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cinema-amber font-bold text-sm">
                      <Laptop className="w-5 h-5" />
                      macOS (Apple Silicon M1–M4 &amp; Intel)
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-carbon-850 text-neutral-300 border border-carbon-700">Cmd Support • .command</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.macDesc}</p>
                </div>
                <a
                  href={`${base}${current.zipMac}`}
                  download
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-cinema-amber/40 text-xs font-bold transition"
                >
                  <Download className="w-4 h-4" />
                  Scarica per macOS (.zip)
                </a>
              </div>
            </div>

            <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-neutral-300">
                <strong className="text-neutral-100">Tavole Illustrate Stampabili (2400&times;1480 PNG):</strong>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`${base}${current.l1Img}`}
                  download
                  className="px-3 py-1.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-cyan border border-carbon-700 text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Schema {current.l1Short} (.png)
                </a>
                <a
                  href={`${base}${current.l2Img}`}
                  download
                  className="px-3 py-1.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-carbon-700 text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Schema {current.l2Short} (.png)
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
                  <strong className="text-neutral-100">Prerequisito {current.name}:</strong> {current.prereq}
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
                  <div className="text-xs font-bold text-cinema-cyan">STEP 1 — Installazione 1-Click su Windows</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.winStep1}</p>
                </div>
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-amber">STEP 2 — Collegamento &amp; Utilizzo</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.winStep2}</p>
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
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.macStep1}</p>
                </div>
                <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="text-xs font-bold text-cinema-cyan">STEP 2 — Permessi Accessibilità &amp; Bridge</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{current.macStep2}</p>
                </div>
                <div className="md:col-span-2 bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-200">Comandi Terminale macOS</span>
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
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-carbon-800 pb-2">
                  <span className="text-sm font-bold text-cinema-cyan">{current.l1Name}</span>
                  <span className="text-[11px] text-neutral-400">PAN / SC1</span>
                </div>
                <div className="space-y-2.5">
                  {current.rows1.map((r) => (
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

              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-carbon-800 pb-2">
                  <span className="text-sm font-bold text-cinema-amber">{current.l2Name}</span>
                  <span className="text-[11px] text-neutral-400">SENDS / SC2</span>
                </div>
                <div className="space-y-2.5">
                  {current.rows2.map((r) => (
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-carbon-900 border border-carbon-800 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-cinema-amber border-b border-carbon-800 pb-2 mb-3">
                  <Sliders className="w-4 h-4" />
                  FADER &amp; CROSSFADER (Zero Mouse)
                </div>
                <div className="divide-y divide-carbon-800 text-xs">
                  {current.faders.map((f) => (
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
                  {current.encoders.map((e) => (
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
              <span className={`px-3 py-1 rounded font-bold ${lightboxLayer === 'L1' ? 'bg-cinema-cyan text-carbon-950' : 'bg-cinema-amber text-carbon-950'}`}>
                {current.name} • {lightboxLayer === 'L1' ? current.l1Short : current.l2Short}
              </span>
              <button
                onClick={() => setLightboxLayer(lightboxLayer === 'L1' ? 'L2' : 'L1')}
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
            src={`${base}${lightboxImg}`}
            alt={`Schema APC40 mkII ${current.name} ${lightboxLayer}`}
            className="max-h-[85vh] w-auto rounded-xl border border-carbon-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
