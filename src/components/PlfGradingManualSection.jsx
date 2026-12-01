import React, { useState } from 'react';
import { 
  Sparkles, Download, Layers, Camera, Sliders, Check, Copy, Film, 
  Terminal, ShieldCheck, Zap, Eye, Play, FileCode, CheckCircle2, 
  HelpCircle, ChevronRight, Laptop, Cpu, BookOpen, HardDrive, ArrowRight
} from 'lucide-react';

export default function PlfGradingManualSection() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'workflow' | 'install' | 'downloads'
  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const steps = [
    {
      num: '01',
      title: 'Aggiungi il Nodo in DaVinci Resolve',
      badge: 'Color Page',
      desc: 'Sulla timeline della pagina Color, seleziona la clip registrata in S-Log3 (Sony a6700) o D-Log M (DJI Mini 5 Pro) e premi Alt + S per creare un nuovo nodo seriale. Dal pannello Effects in alto a destra, trascina "PLF Grading" (sotto la libreria OpenFX > PLF Film Lab) sul nodo appena creato.'
    },
    {
      num: '02',
      title: 'Configura il Color Space Transform (CST Completo)',
      badge: 'Full DaVinci CST',
      desc: 'Nell\'Inspector di PLF Grading, la sezione "1. Color Space Transform" replica tutte le voci del CST nativo di DaVinci Resolve: Input/Output Color Space (22 gamut tra cui Sony S-Gamut3.Cine, DaVinci Wide Gamut, DJI D-Gamut, Rec.709/2020), Input/Output Gamma (25 curve: S-Log3, D-Log M, DaVinci Intermediate, Gamma 2.4/2.2, HLG, PQ), pulsante Swap, Camera Quick Preset, Tone Mapping (DaVinci, Adaptation 9.00, Max Input/Output nits), Gamut Mapping (Saturation / ACES) e Advanced (Forward/Inverse OOTF, White Point Adaptation).'
    },
    {
      num: '03',
      title: 'Applica il Look Cinematografico (Film Look)',
      badge: 'Creative Engine',
      desc: 'Nella sezione "2. Creative Look", scegli la resa artistica: seleziona "Autumn Rust" per esaltare i boschi e le rocce con viraggio ruggine/arancio e protezione incarnati, oppure "Nolan Cinematic" per neri densi e ombre fredde acciaio/ciano. Puoi anche selezionare "User LUT Library" per caricare istantaneamente qualsiasi file .cube salvato in Documents\\PLF Grading LUTs.'
    },
    {
      num: '04',
      title: 'Bilanciamento Primario & Densità Sottrattiva',
      badge: 'Subtractive Color',
      desc: 'Regola "Exposure (EV)" per compensare in stop ottici reali senza alterare i rapporti cromatici. Usa lo slider "Color Punch" per aggiungere densità filmica sottrattiva (scurendo i colori saturi come nella vera pellicola chimica) e rifinisci "Skin Hue / Skin Richness" per dare presenza radiosa ai volti.'
    },
    {
      num: '05',
      title: 'Alazione Ottica Rossa & Grana 35mm',
      badge: 'Resolve FX Analog',
      desc: 'Attiva "5. Film Halation" con Strength al 35% e Radius al 30% per generare il celebre alone rosso/ambra attorno alle luci direzionali o al profilo delle montagne. Attiva "6. Film Grain" con Size 1.10 per applicare una micro-grana argento/dye organica calcolata in GPU a oltre 299 FPS.'
    }
  ];

  const features = [
    {
      icon: Cpu,
      title: 'NVIDIA CUDA GPU Runtime',
      desc: 'Compilazione JIT a runtime tramite i moduli nvrtc di DaVinci Resolve. Renderizza a oltre 299 FPS in 4K UHD su GPU RTX (senza necessità di installare il CUDA Toolkit!).'
    },
    {
      icon: Camera,
      title: 'CST Completo (Tutte le Voci DaVinci)',
      desc: '22 Color Space e 25 Gamma (Sony S-Log3, DJI D-Log M, DaVinci Wide Gamut/DI, ARRI, RED, ACES), Swap, Tone Mapping (DaVinci Adaptation 9.00, Max nits), Gamut Mapping e Advanced OOTF/White Point.'
    },
    {
      icon: Sparkles,
      title: 'Alazione Ottica Multi-Pass & Grana 35mm',
      desc: 'Simulazione fisica della rifrazione luminosa negli strati chimici della pellicola (alone caldo rosso/ambra) unita a grana dinamica animata fotogramma per fotogramma.'
    },
    {
      icon: Layers,
      title: 'Libreria LUT Dinamica & Auto-Detect',
      desc: 'Integra un file picker nativo Windows e monitora la cartella Documents\\PLF Grading LUTs con riconoscimento automatico dello spazio colore (S-Log3, Rec.709, Apple Log).'
    }
  ];

  return (
    <section id="plf-grading" className="py-20 border-b border-carbon-800 bg-carbon-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-cinema-amber/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cinema-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-amber/10 border border-cinema-amber/30 text-xs font-mono text-cinema-amber mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OPENFX CINEMA SUITE PER DAVINCI RESOLVE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-neutral-100 tracking-tight">
              PLF Film Lab — PLF Grading &amp; PLF Color (OpenFX)
            </h2>
            <p className="text-sm text-neutral-400 font-mono mt-2 max-w-3xl leading-relaxed">
              Due plugin nativi OpenFX CUDA a 64-bit creati su misura per il tuo rig (<strong className="text-neutral-200">Sony a6700</strong> + <strong className="text-neutral-200">DJI Mini 5 Pro</strong>): <strong className="text-cinema-amber">PLF Grading v1.1</strong> (CST completo DaVinci + 16 Film Looks + Halation + Grana 35mm + Libreria LUT) e il nuovo <strong className="text-cinema-cyan">PLF Color v1.0</strong> (workflow pro in 6 step: Color Management Rec.709-A, RGB Parade Color Bars, Waveform Safe Contrast, Color Boost/Chroma Warp, Complementary Teal &amp; Orange con Pure Black Cleanup e Power Window circolare morbida).
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-carbon-900 border border-carbon-800 p-1 rounded-lg mt-6 lg:mt-0 font-mono text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              Panoramica
            </button>
            <button
              onClick={() => setActiveTab('workflow')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'workflow'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Guida al Grading
            </button>
            <button
              onClick={() => setActiveTab('install')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'install'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              Installazione DaVinci
            </button>
            <button
              onClick={() => setActiveTab('downloads')}
              className={`px-3 py-1.5 rounded-md transition flex items-center gap-1.5 ${
                activeTab === 'downloads'
                  ? 'bg-cinema-amber text-carbon-950 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Download Kit
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW & ARCHITECTURE */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-carbon-900/60 border border-carbon-800 hover:border-cinema-amber/40 transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-cinema-amber/10 border border-cinema-amber/30 flex items-center justify-center text-cinema-amber mb-4 group-hover:scale-105 transition">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-mono text-sm font-bold text-neutral-100 mb-2">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-neutral-400 font-mono leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Performance Benchmark Banner */}
            <div className="p-6 rounded-xl bg-gradient-to-r from-carbon-900 to-carbon-850 border border-carbon-800 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="text-xs font-mono text-cinema-cyan flex items-center gap-1.5 uppercase font-semibold">
                  <Zap className="w-4 h-4 text-cinema-cyan" />
                  BENCHMARK ULTRA HD SU NVIDIA GEFORCE RTX
                </div>
                <div className="text-lg font-mono font-bold text-neutral-100">
                  3.35 ms / frame in 4K UHD — 299 FPS in Tempo Reale
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  Test eseguito con pipeline completa: CST Log, curve tonali, Film Look, densità sottrattiva, grana 35mm e alazione ottica.
                </div>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                <div className="px-3 py-2 rounded-lg bg-carbon-950 border border-carbon-800 text-center">
                  <div className="text-[10px] text-neutral-500 uppercase">PLF Grading</div>
                  <div className="text-cinema-amber font-bold text-sm">299 FPS</div>
                </div>
                <div className="px-3 py-2 rounded-lg bg-carbon-950 border border-carbon-800 text-center">
                  <div className="text-[10px] text-neutral-500 uppercase">PLF Color</div>
                  <div className="text-cinema-cyan font-bold text-sm">258 FPS</div>
                </div>
              </div>
            </div>

            {/* PLF Color 6-Stage Pro Pipeline Showcase */}
            <div className="p-6 rounded-xl bg-carbon-900/70 border border-cinema-cyan/30 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cinema-cyan/15 text-cinema-cyan border border-cinema-cyan/30 uppercase font-bold">
                    NUOVO PLUGIN OPENFX • PLF COLOR v1.0
                  </span>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mt-2">
                    PLF Color — Pipeline Pro a 6 Step (Sony a6700 &amp; DJI Mini 5 Pro)
                  </h3>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  Effects &gt; OpenFX &gt; PLF Film Lab &gt; <strong className="text-cinema-cyan">PLF Color</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">1. Color Management</div>
                  <div className="text-neutral-400 text-[11px]">Sony S-Log3 / DJI D-Log M → Working Space → Output Rec.709-A (Web/Social/Mac) o Gamma 2.4.</div>
                </div>
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">2. Balance (RGB Parade)</div>
                  <div className="text-neutral-400 text-[11px]">Temp/Tint + 9 Color Bars RGB di precisione (Shadows, Midtones, Highlights) per allineare l'RGB Parade.</div>
                </div>
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">3. Contrast (Waveform Safe)</div>
                  <div className="text-neutral-400 text-[11px]">Lift, Gamma (pelle ~70%), Gain soft-cinema, S-Curve e Soft-Clip automatico 0–1023.</div>
                </div>
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">4. Color Boost &amp; Chroma Warp</div>
                  <div className="text-neutral-400 text-[11px]">Smart Vibrance + Hue/Sat mirato su Foliage, Cielo/Laghi e Ori + Vectorscope Safe Limiter.</div>
                </div>
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">5. Look + Log Pure Blacks</div>
                  <div className="text-neutral-400 text-[11px]">Teal &amp; Orange complementare con pulizia selettiva dei neri puri (Log Shadows) e Skin Line Protection.</div>
                </div>
                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800">
                  <div className="text-cinema-cyan font-bold mb-1">6. Soft Power Window</div>
                  <div className="text-neutral-400 text-[11px]">Vignetta morbida esterna (Outside Gamma) + Contrast Pop sul soggetto centrale + overlay maschera.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STEP-BY-STEP WORKFLOW IN DAVINCI RESOLVE */}
        {activeTab === 'workflow' && (
          <div className="space-y-8">
            <div className="bg-carbon-900/50 border border-carbon-800 rounded-xl p-6">
              <div className="text-xs font-mono text-cinema-amber uppercase tracking-wider mb-1">
                GUIDA OPERATIVA PASSO-PASSO
              </div>
              <h3 className="text-xl font-mono font-bold text-neutral-100 mb-6">
                Come Usare PLF Grading nella Pagina Color di DaVinci Resolve
              </h3>

              <div className="space-y-6">
                {steps.map((st) => (
                  <div
                    key={st.num}
                    className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-lg bg-carbon-950 border border-carbon-850 hover:border-carbon-700 transition"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cinema-amber/15 text-cinema-amber border border-cinema-amber/30 flex items-center justify-center font-mono font-bold text-sm">
                      {st.num}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-mono text-sm font-bold text-neutral-100">
                          {st.title}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-900 text-neutral-400 border border-carbon-800">
                          {st.badge}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-neutral-300 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Split Compare Tip */}
            <div className="p-4 rounded-xl bg-carbon-900/60 border border-carbon-800 flex items-center gap-4 text-xs font-mono text-neutral-300">
              <div className="w-10 h-10 rounded-lg bg-cinema-cyan/15 text-cinema-cyan border border-cinema-cyan/30 flex items-center justify-center flex-shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-neutral-100">Confronto Immediato A/B:</span> In fondo all'Inspector del plugin c'è il toggle <span className="text-cinema-cyan font-bold">Split Compare (A/B)</span>. Attivalo in qualunque momento per vedere il video diviso a metà schermo: a sinistra il Log grezzo non elaborato e a destra la color cinematografica finita!
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INSTALLATION GUIDE */}
        {activeTab === 'install' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Method A: User OFX (Already Installed!) */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-carbon-800 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[11px] font-mono mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    CONFIGURATO AUTOMATICAMENTE SUL TUO PC
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-2">
                    1. Posizione Bundle Utente (OFX_PLUGIN_PATH)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Il file <code className="text-cinema-amber">PLF_Grading.ofx.bundle</code> è stato compilato e copiato direttamente nella cartella OpenFX utente, con la variabile d'ambiente registrata in Windows:
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs mb-4">
                    <div className="text-neutral-400 text-[10px] uppercase mb-1">Percorso File Installato:</div>
                    <div className="text-cinema-cyan font-semibold text-[11px] break-all">
                      C:\Users\laoum\AppData\Local\OFX\Plugins\PLF_Grading.ofx.bundle
                    </div>
                  </div>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs mb-4">
                    <div className="text-neutral-400 text-[10px] uppercase mb-1">Cartella LUT Utente:</div>
                    <div className="text-cinema-amber font-semibold text-[11px] break-all">
                      C:\Users\laoum\Documents\PLF Grading LUTs
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-carbon-950 border border-carbon-800 font-mono text-xs text-neutral-400">
                  💡 All'avvio di DaVinci Resolve, il plugin viene caricato automaticamente senza bisogno di permessi di amministratore!
                </div>
              </div>

              {/* Method B: 1-Click Desktop Installer */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-carbon-800 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cinema-cyan/10 text-cinema-cyan border border-cinema-cyan/30 text-[11px] font-mono mb-3">
                    <Terminal className="w-3.5 h-3.5" />
                    INSTALLATORE GLOBALE 1-CLICK
                  </div>
                  <h3 className="text-lg font-mono font-bold text-neutral-100 mb-2">
                    2. Script di Installazione sul Desktop
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Se desideri installare il plugin nella cartella standard di sistema di Program Files (<code className="text-neutral-200">C:\Program Files\Common Files\OFX\Plugins</code>), abbiamo posizionato sul tuo Desktop lo script con richiesta UAC:
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs mb-4">
                    <div className="text-neutral-400 text-[10px] uppercase mb-1">File sul Desktop:</div>
                    <div className="text-cinema-amber font-semibold text-xs flex items-center justify-between">
                      <span>Installa_PLF_Grading_in_DaVinci.bat</span>
                      <button
                        onClick={() => copyToClipboard('C:\\Users\\laoum\\Desktop\\Installa_PLF_Grading_in_DaVinci.bat', 'desk_bat')}
                        className="text-neutral-400 hover:text-neutral-200 p-1"
                        title="Copia percorso"
                      >
                        {copiedId === 'desk_bat' ? <Check className="w-3.5 h-3.5 text-cinema-amber" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 font-mono text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-cinema-amber/20 text-cinema-amber flex items-center justify-center text-[10px] font-bold">1</span>
                      <span>Fai doppio click su <strong className="text-neutral-100">Installa_PLF_Grading_in_DaVinci.bat</strong> sul Desktop.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-cinema-amber/20 text-cinema-amber flex items-center justify-center text-[10px] font-bold">2</span>
                      <span>Accetta la richiesta UAC di Windows ("Consenti a questa app...").</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-cinema-amber/20 text-cinema-amber flex items-center justify-center text-[10px] font-bold">3</span>
                      <span>Riavvia DaVinci Resolve: il plugin sarà visibile in Effects &gt; OpenFX.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 rounded-lg bg-carbon-950 border border-carbon-800 font-mono text-xs text-neutral-400">
                  📁 <strong className="text-neutral-200">Supporto LUT DaVinci:</strong> I file .cube sono già stati copiati anche in <code className="text-cinema-cyan">C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\LUT\PLF Grading</code>.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DOWNLOADS */}
        {activeTab === 'downloads' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Card 1: Precompiled Plugin Zip */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-carbon-800 flex flex-col justify-between hover:border-carbon-700 transition relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-cinema-amber/10 via-transparent to-transparent pointer-events-none rounded-tr-xl" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cinema-amber/15 text-cinema-amber border border-cinema-amber/30">
                      WINDOWS 64-BIT BINARY
                    </span>
                    <span className="text-xs font-mono text-neutral-400">806 KB</span>
                  </div>

                  <h3 className="text-lg font-mono font-bold text-neutral-100 group-hover:text-cinema-amber transition mb-2">
                    PLF Grading — Plugin OFX Bundle (.zip)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Include il bundle compilato <code className="text-neutral-100">PLF_Grading.ofx.bundle</code> pronto per DaVinci Resolve, lo script di installazione rapida e le due LUT cinematografiche incorporate.
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs space-y-1 text-neutral-400 mb-6">
                    <div>• PLF_Grading.ofx.bundle (OpenFX 1.4 Windows 64-bit)</div>
                    <div>• install_to_resolve.bat (Auto-Installer con UAC)</div>
                    <div>• Autumn_Rust_SLog3_to_Rec709.cube & Nolan_Cinematic_SLog3_to_Rec709.cube</div>
                  </div>
                </div>

                <a
                  href={`${import.meta.env.BASE_URL}plf-grading/PLF_Grading_Plugin_Win64.zip`}
                  download="PLF_Grading_Plugin_Win64.zip"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-cinema-amber to-amber-600 hover:from-amber-400 hover:to-amber-500 text-carbon-950 font-mono font-bold text-xs tracking-wider uppercase transition shadow-lg shadow-cinema-amber/15 active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  SCARICA PLUGIN OFX (.ZIP)
                </a>
              </div>

              {/* Card 2: Complete Source DevKit */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-carbon-800 flex flex-col justify-between hover:border-carbon-700 transition relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-cinema-cyan/10 via-transparent to-transparent pointer-events-none rounded-tr-xl" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cinema-cyan/15 text-cinema-cyan border border-cinema-cyan/30">
                      SORGENTI C++ / CUDA DEV KIT
                    </span>
                    <span className="text-xs font-mono text-neutral-400">643 KB</span>
                  </div>

                  <h3 className="text-lg font-mono font-bold text-neutral-100 group-hover:text-cinema-cyan transition mb-2">
                    PLF Grading — Source Code & DevKit (.zip)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Codice sorgente completo in C++17 e CUDA JIT kernel. Include CMakeLists.txt per compilare con Visual Studio 2022, suite di test GPU con benchmark 4K UHD e documentazione per estendere il plugin.
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs space-y-1 text-neutral-400 mb-6">
                    <div>• src/ (ColorScience, CudaKernelSource, CudaEngine, Plugin)</div>
                    <div>• tests/ (test_gpu_pipeline.cpp con benchmark)</div>
                    <div>• CMakeLists.txt & install_to_resolve.bat</div>
                  </div>
                </div>

                <a
                  href={`${import.meta.env.BASE_URL}plf-grading/PLF_Grading_Complete_Source_Kit.zip`}
                  download="PLF_Grading_Complete_Source_Kit.zip"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-carbon-800 hover:bg-carbon-750 text-cinema-cyan font-mono font-bold text-xs tracking-wider uppercase border border-cinema-cyan/40 hover:border-cinema-cyan transition active:scale-95"
                >
                  <FileCode className="w-4 h-4" />
                  SCARICA SORGENTI DEV KIT (.ZIP)
                </a>
              </div>

              {/* Card 3: NEW PLF Color Binary */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-cinema-cyan/40 flex flex-col justify-between hover:border-cinema-cyan transition relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-cinema-cyan/15 via-transparent to-transparent pointer-events-none rounded-tr-xl" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cinema-cyan/15 text-cinema-cyan border border-cinema-cyan/30">
                      NUOVO • 6-STAGE PRO PIPELINE (258 FPS 4K)
                    </span>
                    <span className="text-xs font-mono text-neutral-400">WIN64 OFX</span>
                  </div>

                  <h3 className="text-lg font-mono font-bold text-neutral-100 group-hover:text-cinema-cyan transition mb-2">
                    PLF Color v1.0 — Plugin OFX Bundle (.zip)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Il nuovo plugin ispirato al workflow pro in 6 step: <code className="text-neutral-100">Color Management Rec.709-A</code> → <code className="text-neutral-100">RGB Parade Color Bars</code> → <code className="text-neutral-100">Waveform Contrast</code> → <code className="text-neutral-100">Color Boost &amp; Chroma Warp</code> → <code className="text-neutral-100">Teal &amp; Orange + Log Pure Blacks + Skin Lock</code> → <code className="text-neutral-100">Soft Power Window</code>.
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs space-y-1 text-neutral-400 mb-6">
                    <div>• PLF_Color.ofx.bundle (OpenFX 1.4 CUDA GPU 64-bit)</div>
                    <div>• install_plf_color.bat (Auto-Installer con UAC)</div>
                    <div>• Manuale_PLF_Color_DaVinci.md</div>
                  </div>
                </div>

                <a
                  href={`${import.meta.env.BASE_URL}plf-grading/PLF_Color_Plugin_Win64.zip`}
                  download="PLF_Color_Plugin_Win64.zip"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-cinema-cyan to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-carbon-950 font-mono font-bold text-xs tracking-wider uppercase transition shadow-lg shadow-cinema-cyan/15 active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  SCARICA PLF COLOR OFX (.ZIP)
                </a>
              </div>

              {/* Card 4: NEW PLF Color Source Kit */}
              <div className="p-6 rounded-xl bg-carbon-900/60 border border-carbon-800 flex flex-col justify-between hover:border-carbon-700 transition relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-emerald-500/10 via-transparent to-transparent pointer-events-none rounded-tr-xl" />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      PLF COLOR C++ / CUDA DEV KIT
                    </span>
                    <span className="text-xs font-mono text-neutral-400">SOURCE</span>
                  </div>

                  <h3 className="text-lg font-mono font-bold text-neutral-100 group-hover:text-emerald-400 transition mb-2">
                    PLF Color v1.0 — Source Code &amp; GPU Tests (.zip)
                  </h3>
                  <p className="text-xs text-neutral-300 font-mono leading-relaxed mb-4">
                    Sorgenti completi C++17 / CUDA JIT di PLF Color con suite di test GPU (verifica 18% grey Sony S-Log3 / DJI D-Log M, Pure Black Cleanup e benchmark 4K UHD).
                  </p>

                  <div className="bg-carbon-950 p-3 rounded-lg border border-carbon-800 font-mono text-xs space-y-1 text-neutral-400 mb-6">
                    <div>• src/ (PLFColorParams, Science, CudaSource, Engine, Plugin)</div>
                    <div>• tests/test_plf_color_gpu.cpp</div>
                    <div>• CMakeLists.txt &amp; install_plf_color.bat</div>
                  </div>
                </div>

                <a
                  href={`${import.meta.env.BASE_URL}plf-grading/PLF_Color_Complete_Source_Kit.zip`}
                  download="PLF_Color_Complete_Source_Kit.zip"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-carbon-800 hover:bg-carbon-750 text-emerald-400 font-mono font-bold text-xs tracking-wider uppercase border border-emerald-500/40 hover:border-emerald-400 transition active:scale-95"
                >
                  <FileCode className="w-4 h-4" />
                  SCARICA SORGENTI PLF COLOR (.ZIP)
                </a>
              </div>
            </div>

            {/* Local desktop confirmation banner */}
            <div className="p-4 rounded-xl bg-carbon-900/60 border border-carbon-800 flex items-center justify-between font-mono text-xs text-neutral-300">
              <div className="flex items-center gap-3">
                <Laptop className="w-5 h-5 text-cinema-amber flex-shrink-0" />
                <div>
                  Il DevKit sorgente completo è salvato e compilato anche sul tuo Desktop in:
                  <span className="block text-neutral-100 font-bold">C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
