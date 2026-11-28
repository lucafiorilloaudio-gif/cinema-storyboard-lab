import React, { useState } from 'react';
import { X, Grid, Crosshair, Download, Camera, Compass, MapPin, Sun, Sparkles, ChevronLeft, ChevronRight, HelpCircle, Lightbulb, Aperture, Eye } from 'lucide-react';

export default function LightboxModal({ storyboard, onClose, onPrev, onNext }) {
  const [showRuleOfThirds, setShowRuleOfThirds] = useState(true);
  const [showCenterCrosshair, setShowCenterCrosshair] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('2.39:1'); // '2.39:1' | '2.00:1' | '16:9'

  if (!storyboard) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-950/92 backdrop-blur-xl p-2 sm:p-6 overflow-y-auto">
      {/* Container Card */}
      <div className="relative w-full max-w-6xl rounded-2xl bg-carbon-900 border border-carbon-700 shadow-2xl overflow-hidden flex flex-col lg:flex-row my-auto max-h-[92vh]">
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-carbon-850/80 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 transition"
          title="Chiudi Lightbox (Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Real Photo Canvas & Overlays */}
        <div className="relative lg:w-7/12 bg-carbon-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-carbon-800 p-4 sm:p-6">
          {/* Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-carbon-800 text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="text-cinema-amber font-semibold">{storyboard.id}</span>
              <span>•</span>
              <span className="text-neutral-300 truncate max-w-[200px]">{storyboard.title}</span>
            </div>

            {/* Overlay Switches */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowRuleOfThirds(!showRuleOfThirds)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border flex items-center gap-1.5 transition ${
                  showRuleOfThirds
                    ? 'bg-cinema-cyan/20 border-cinema-cyan text-cinema-cyan'
                    : 'bg-carbon-900 border-carbon-700 text-neutral-400 hover:text-neutral-200'
                }`}
                title="Regola dei Terzi (3x3 Grid)"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Terzi</span>
              </button>

              <button
                onClick={() => setShowCenterCrosshair(!showCenterCrosshair)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border flex items-center gap-1.5 transition ${
                  showCenterCrosshair
                    ? 'bg-cinema-amber/20 border-cinema-amber text-cinema-amber'
                    : 'bg-carbon-900 border-carbon-700 text-neutral-400 hover:text-neutral-200'
                }`}
                title="Simmetria Centrale (Croce di Mirino)"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>Centro</span>
              </button>

              <div className="flex items-center ml-1 border border-carbon-700 rounded overflow-hidden">
                {['2.39:1', '2.00:1', '16:9'].map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-2 py-1 text-[10px] font-mono transition ${
                      aspectRatio === ratio
                        ? 'bg-carbon-800 text-white font-bold'
                        : 'bg-carbon-900 text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Photo Display Stage with Live Overlays */}
          <div className="relative my-auto py-4 flex items-center justify-center">
            <div
              className={`relative w-full overflow-hidden rounded-lg bg-black shadow-2xl transition-all duration-300 ${
                aspectRatio === '2.39:1'
                  ? 'aspect-[2.39/1]'
                  : aspectRatio === '2.00:1'
                  ? 'aspect-[2/1]'
                  : 'aspect-[16/9]'
              }`}
            >
              {/* Real Photographic Image */}
              <img
                src={storyboard.image}
                alt={storyboard.title}
                className="w-full h-full object-cover select-none"
              />

              {/* Rule of Thirds Grid Overlay */}
              {showRuleOfThirds && (
                <div className="absolute inset-0 pointer-events-none select-none">
                  <div className="absolute top-0 bottom-0 left-1/3 border-r border-cinema-cyan/50 border-dashed" />
                  <div className="absolute top-0 bottom-0 left-2/3 border-r border-cinema-cyan/50 border-dashed" />
                  <div className="absolute left-0 right-0 top-1/3 border-b border-cinema-cyan/50 border-dashed" />
                  <div className="absolute left-0 right-0 top-2/3 border-b border-cinema-cyan/50 border-dashed" />
                  {/* 4 Golden Intersection Points */}
                  <div className="absolute top-1/3 left-1/3 w-2 h-2 -ml-1 -mt-1 rounded-full bg-cinema-cyan shadow-[0_0_8px_#06b6d4]" />
                  <div className="absolute top-1/3 left-2/3 w-2 h-2 -ml-1 -mt-1 rounded-full bg-cinema-cyan shadow-[0_0_8px_#06b6d4]" />
                  <div className="absolute top-2/3 left-1/3 w-2 h-2 -ml-1 -mt-1 rounded-full bg-cinema-cyan shadow-[0_0_8px_#06b6d4]" />
                  <div className="absolute top-2/3 left-2/3 w-2 h-2 -ml-1 -mt-1 rounded-full bg-cinema-cyan shadow-[0_0_8px_#06b6d4]" />
                </div>
              )}

              {/* Center Crosshair Overlay */}
              {showCenterCrosshair && (
                <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center">
                  <div className="w-full border-b border-cinema-amber/60" />
                  <div className="h-full border-r border-cinema-amber/60 absolute" />
                  <div className="w-6 h-6 rounded-full border border-cinema-amber/90 absolute flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cinema-amber" />
                  </div>
                </div>
              )}

              {/* Anamorphic Scope Borders */}
              <div className="absolute inset-0 border border-carbon-700/30 pointer-events-none" />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between pt-3 border-t border-carbon-800 text-xs font-mono">
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                className="px-3 py-1.5 rounded bg-carbon-850 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 flex items-center gap-1 transition"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Precedente</span>
              </button>
              <button
                onClick={onNext}
                className="px-3 py-1.5 rounded bg-carbon-850 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 flex items-center gap-1 transition"
              >
                <span>Successiva</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href={storyboard.image}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-carbon-700 hover:border-cinema-amber/40 flex items-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Apri Foto Originale HD</span>
            </a>
          </div>
        </div>

        {/* Right Side: Detailed "Come si Ottiene" & Gear Guide */}
        <div className="lg:w-5/12 p-6 sm:p-8 space-y-5 overflow-y-auto max-h-[85vh] bg-carbon-900">
          <div>
            <div className="text-[11px] font-mono text-cinema-cyan uppercase tracking-wider mb-1 font-semibold">
              {storyboard.categoryLabel}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-sans leading-snug">
              {storyboard.title}
            </h3>
          </div>

          {/* Core Instruction: Come si ottiene sul set */}
          <div className="p-4 rounded-xl bg-carbon-950 border border-cinema-amber/40 space-y-2 glow-amber">
            <div className="text-xs font-mono text-cinema-amber flex items-center gap-1.5 font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>COME SI OTTIENE CON LA SONY A6700 + 18-135MM:</span>
            </div>
            <p className="text-xs text-neutral-200 leading-relaxed font-sans">
              {storyboard.howToAchieve}
            </p>
          </div>

          {/* Technical Specs Breakdown */}
          <div className="space-y-2.5 font-mono text-xs">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-carbon-850 border border-carbon-800">
              <Aperture className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">GHIERA ZOOM & DIAFRAMMA</div>
                <div className="text-neutral-100 font-semibold">{storyboard.focalLengthOn18135} • Diaframma {storyboard.aperture}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-carbon-850 border border-carbon-800">
              <Camera className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">ISO & SHUTTER (S-LOG3)</div>
                <div className="text-neutral-100 font-semibold">{storyboard.isoSetting} • Shutter {storyboard.shutter}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-carbon-850 border border-carbon-800">
              <Lightbulb className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">SCHEMA LUCI & ILLUMINAZIONE</div>
                <div className="text-neutral-300 text-[11px] leading-relaxed">{storyboard.lighting}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-carbon-850 border border-carbon-800">
              <Compass className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">MOVIMENTO CAMERA / DRONE</div>
                <div className="text-neutral-200 font-semibold">{storyboard.cameraMovement}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-carbon-850 border border-carbon-800">
              <MapPin className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">LOCATION CONSIGLIATA</div>
                <div className="text-neutral-200 text-[11px]">{storyboard.location}</div>
              </div>
            </div>
          </div>

          {/* Directorial Note */}
          <div className="p-3.5 rounded-lg bg-carbon-850 border border-carbon-800 space-y-1 font-sans text-xs">
            <div className="text-[10px] font-mono text-cinema-cyan uppercase font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Intenzione Registica:</span>
            </div>
            <p className="text-neutral-300 leading-relaxed text-[11px]">
              {storyboard.directorNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
