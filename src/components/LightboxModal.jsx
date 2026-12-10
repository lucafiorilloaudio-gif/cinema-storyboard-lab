import React, { useState } from 'react';
import { X, Grid, Crosshair, Download, Camera, Compass, MapPin, Sun, Sparkles, ChevronLeft, ChevronRight, HelpCircle, Lightbulb, Aperture, Eye, Video, Send } from 'lucide-react';

export default function LightboxModal({ storyboard, onClose, onPrev, onNext }) {
  const [showRuleOfThirds, setShowRuleOfThirds] = useState(true);
  const [showCenterCrosshair, setShowCenterCrosshair] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('2.39:1'); // '2.39:1' | '2.00:1' | '16:9'

  if (!storyboard) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-950/95 backdrop-blur-2xl p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Container Card */}
      <div className="relative w-full max-w-6xl rounded-2xl bg-carbon-900 border border-carbon-700 shadow-2xl overflow-hidden flex flex-col lg:flex-row my-auto max-h-[96vh] sm:max-h-[92vh]">
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 p-2 sm:p-2.5 rounded-full bg-carbon-950/80 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 shadow-lg transition"
          title="Chiudi Lightbox (Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Real Photo Canvas & Overlays */}
        <div className="relative lg:w-7/12 bg-carbon-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-carbon-800 p-3 sm:p-6">
          {/* Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-carbon-800 text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="text-cinema-amber font-semibold px-2 py-0.5 rounded bg-cinema-amber/10 border border-cinema-amber/30 text-[11px]">
                {storyboard.id}
              </span>
              <span className="text-neutral-300 font-sans font-medium truncate max-w-[150px] sm:max-w-[220px]">
                {storyboard.title}
              </span>
            </div>

            {/* Overlay Switches */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowRuleOfThirds(!showRuleOfThirds)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border flex items-center gap-1 transition ${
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
                className={`px-2.5 py-1 rounded text-[11px] font-mono border flex items-center gap-1 transition ${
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
          <div className="relative my-auto py-3 sm:py-6 flex items-center justify-center">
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
                  <div className="absolute top-0 bottom-0 left-1/3 border-r border-cinema-cyan/60 border-dashed" />
                  <div className="absolute top-0 bottom-0 left-2/3 border-r border-cinema-cyan/60 border-dashed" />
                  <div className="absolute left-0 right-0 top-1/3 border-b border-cinema-cyan/60 border-dashed" />
                  <div className="absolute left-0 right-0 top-2/3 border-b border-cinema-cyan/60 border-dashed" />
                  {/* 4 Golden Intersection Points */}
                  <div className="absolute top-1/3 left-1/3 w-2.5 h-2.5 -ml-1.25 -mt-1.25 rounded-full bg-cinema-cyan shadow-[0_0_10px_#06b6d4]" />
                  <div className="absolute top-1/3 left-2/3 w-2.5 h-2.5 -ml-1.25 -mt-1.25 rounded-full bg-cinema-cyan shadow-[0_0_10px_#06b6d4]" />
                  <div className="absolute top-2/3 left-1/3 w-2.5 h-2.5 -ml-1.25 -mt-1.25 rounded-full bg-cinema-cyan shadow-[0_0_10px_#06b6d4]" />
                  <div className="absolute top-2/3 left-2/3 w-2.5 h-2.5 -ml-1.25 -mt-1.25 rounded-full bg-cinema-cyan shadow-[0_0_10px_#06b6d4]" />
                </div>
              )}

              {/* Center Crosshair Overlay */}
              {showCenterCrosshair && (
                <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center">
                  <div className="w-full border-b border-cinema-amber/60" />
                  <div className="h-full border-r border-cinema-amber/60 absolute" />
                  <div className="w-8 h-8 rounded-full border border-cinema-amber/90 absolute flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cinema-amber" />
                  </div>
                </div>
              )}

              {/* Anamorphic Scope Borders */}
              <div className="absolute inset-0 border border-carbon-700/40 pointer-events-none" />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between pt-3 border-t border-carbon-800 text-xs font-mono">
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                className="px-3.5 py-2 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 flex items-center gap-1.5 transition active:scale-95"
              >
                <ChevronLeft className="w-4 h-4 text-cinema-amber" />
                <span>Precedente</span>
              </button>
              <button
                onClick={onNext}
                className="px-3.5 py-2 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-neutral-300 hover:text-white border border-carbon-700 flex items-center gap-1.5 transition active:scale-95"
              >
                <span>Successiva</span>
                <ChevronRight className="w-4 h-4 text-cinema-amber" />
              </button>
            </div>

            <a
              href={storyboard.image}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-cinema-amber border border-carbon-700 hover:border-cinema-amber/40 flex items-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Apri Originale HD</span>
              <span className="sm:hidden">HD</span>
            </a>
          </div>
        </div>

        {/* Right Side: Detailed "Come si Ottiene" & Gear Guide */}
        <div className="lg:w-5/12 p-5 sm:p-7 space-y-4 sm:space-y-5 overflow-y-auto max-h-[50vh] lg:max-h-[88vh] bg-carbon-900 scrollbar-none">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-mono text-cinema-cyan uppercase tracking-wider font-semibold">
                {storyboard.categoryLabel}
              </span>
              {storyboard.videoAuthor && (
                <span className="text-[10px] font-mono text-neutral-400 bg-carbon-800 px-2 py-0.5 rounded border border-carbon-700">
                  {storyboard.videoAuthor}
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-neutral-100 font-sans leading-snug">
              {storyboard.title}
            </h3>
            {storyboard.videoTitle && (
              <p className="mt-1 text-xs text-neutral-400 font-mono">
                Fonte: <span className="text-neutral-300 italic">{storyboard.videoTitle}</span> {storyboard.timestamp && `(@ ${storyboard.timestamp})`}
              </p>
            )}
          </div>

          {/* Theory / Meaning */}
          {storyboard.theory && (
            <div className="p-3.5 rounded-xl bg-carbon-950/80 border border-carbon-800 space-y-1">
              <div className="text-[11px] font-mono text-cinema-amber uppercase font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SIGNIFICATO VISIVO & NARRATIVO:</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {storyboard.theory}
              </p>
            </div>
          )}

          {/* Core Instruction: Come si ottiene con iPhone 16 Pro + DJI Mini 5 Pro */}
          <div className="p-4 rounded-xl bg-carbon-950 border border-cinema-amber/50 space-y-2 glow-amber">
            <div className="text-xs font-mono text-cinema-amber flex items-center gap-1.5 font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>GUIDA IPHONE 16 PRO (NORMAL SDR):</span>
            </div>
            <p className="text-xs text-neutral-200 leading-relaxed font-sans">
              {storyboard.howToAchieve}
            </p>
          </div>

          {/* Drone Guide if applicable */}
          {storyboard.droneTechnique && (
            <div className="p-3.5 rounded-xl bg-carbon-950/80 border border-cinema-cyan/30 space-y-1.5">
              <div className="text-xs font-mono text-cinema-cyan flex items-center gap-1.5 font-semibold">
                <Compass className="w-4 h-4" />
                <span>TECNICA CON DRONE DJI MINI 5 PRO:</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {storyboard.droneTechnique}
              </p>
            </div>
          )}

          {/* Technical Specs Breakdown */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-carbon-850 border border-carbon-800">
              <Aperture className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">GHIERA ZOOM & DIAFRAMMA</div>
                <div className="text-neutral-100 font-semibold">{storyboard.focalLength} • {storyboard.aperture}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-carbon-850 border border-carbon-800">
              <Camera className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">PROFILO &amp; SHUTTER (REC.709 / D-LOG M)</div>
                <div className="text-neutral-100 font-semibold">{storyboard.isoSetting} • Shutter {storyboard.shutter}</div>
              </div>
            </div>

            {storyboard.lighting && (
              <div className="flex items-start gap-3 p-2.5 rounded-lg bg-carbon-850 border border-carbon-800">
                <Lightbulb className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-400 text-[10px] uppercase">SCHEMA LUCI & ILLUMINAZIONE</div>
                  <div className="text-neutral-300 text-[11px] leading-relaxed">{storyboard.lighting}</div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 p-2.5 rounded-lg bg-carbon-850 border border-carbon-800">
              <Compass className="w-4 h-4 text-cinema-cyan shrink-0 mt-0.5" />
              <div>
                <div className="text-neutral-400 text-[10px] uppercase">MOVIMENTO CAMERA</div>
                <div className="text-neutral-200 font-semibold">{storyboard.cameraMovement}</div>
              </div>
            </div>

            {storyboard.location && (
              <div className="flex items-start gap-3 p-2.5 rounded-lg bg-carbon-850 border border-carbon-800">
                <MapPin className="w-4 h-4 text-cinema-amber shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-400 text-[10px] uppercase">LOCATION CONSIGLIATA</div>
                  <div className="text-neutral-200 text-[11px]">{storyboard.location}</div>
                </div>
              </div>
            )}
          </div>

          {/* Directorial Note */}
          <div className="p-3.5 rounded-lg bg-carbon-850 border border-carbon-800 space-y-1 font-sans text-xs">
            <div className="text-[10px] font-mono text-cinema-cyan uppercase font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Intenzione Registica (Nolan / Villeneuve / Deakins):</span>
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
