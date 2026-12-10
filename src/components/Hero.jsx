import React from 'react';
import { Play, Sparkles, Compass, Eye, ShieldCheck, Layers } from 'lucide-react';

export default function Hero({ onExploreStoryboards, onOpenCalculator }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 border-b border-carbon-800 bg-gradient-to-b from-carbon-900 via-carbon-950 to-carbon-950">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cinema-amber/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cinema-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-carbon-850 border border-carbon-700 text-xs font-mono text-neutral-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-cinema-amber animate-pulse" />
          <span>PRODUCTION WORKBENCH & CINEMATOGRAPHY LAB</span>
        </div>

        {/* Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 font-sans leading-tight">
              Architettura Visiva, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cinema-amber via-cinema-amberGlow to-cinema-cyan">
                Luce e Tempo Sospeso.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-neutral-400 font-normal leading-relaxed max-w-3xl">
              Piattaforma registica completa per la creazione cinematografica tra le valli orobiche e i laghi lombardi. 
              Setup calibrato su timeline <strong className="text-cinema-amber">4K UHD 60fps (RCM DWG / SDR 100)</strong> per <strong className="text-neutral-200">iPhone 16 Pro</strong> (4K 60p Normal SDR), <strong className="text-neutral-200">DJI Mini 5 Pro</strong> (4K 60p D-Log M), 
              linguaggio visivo ispirato a <span className="text-cinema-amber font-mono">Denis Villeneuve</span> e <span className="text-cinema-cyan font-mono">Christopher Nolan</span>, 
              e direzione sonora organica firmata <strong className="text-neutral-200">Laoum Studio</strong>.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreStoryboards}
                className="px-5 py-3 rounded-lg bg-cinema-amber hover:bg-cinema-amberGlow text-carbon-950 font-mono font-semibold text-xs tracking-wider uppercase transition flex items-center gap-2 shadow-lg glow-amber"
              >
                <Eye className="w-4 h-4" />
                <span>Esplora Inquadrature & Lezioni (62 Tavole)</span>
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('plf-grading');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber font-mono text-xs tracking-wider uppercase border border-cinema-amber/40 hover:border-cinema-amber transition flex items-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-cinema-amber" />
                <span>PLF Grading OFX & LUTs</span>
              </button>

              <button
                onClick={onOpenCalculator}
                className="px-5 py-3 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-neutral-200 font-mono text-xs tracking-wider uppercase border border-carbon-700 hover:border-cinema-cyan/50 transition flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-cinema-cyan" />
                <span>Calcolatore Shutter</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Panel */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-carbon-800 text-xs font-mono text-neutral-400">
                <span>MASTER PIPELINE SPEC</span>
                <span className="text-cinema-amber">32-BIT FLOAT</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-carbon-850 border border-carbon-800">
                  <span className="text-neutral-400">Timeline Master:</span>
                  <span className="text-neutral-100 font-semibold">3840×2160 • 60 fps (RCM)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-carbon-850 border border-carbon-800">
                  <span className="text-neutral-400">Working Space:</span>
                  <span className="text-cinema-amber font-semibold">DWG / Intermediate (SDR 100)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-carbon-850 border border-carbon-800">
                  <span className="text-neutral-400">iPhone 16 Pro:</span>
                  <span className="text-cinema-cyan font-semibold">4K 60p Normal SDR (Rec.709)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-carbon-850 border border-carbon-800">
                  <span className="text-neutral-400">DJI Mini 5 Pro:</span>
                  <span className="text-neutral-100 font-semibold">4K 60p D-Log M (Gruppo DJI)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-carbon-850 border border-carbon-800">
                  <span className="text-neutral-400">Sound Engine:</span>
                  <span className="text-cinema-amber font-semibold">Osmose MPE + Moog Sub 37</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
