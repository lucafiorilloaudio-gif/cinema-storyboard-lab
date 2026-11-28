import React, { useState } from 'react';
import { Film, Eye, Maximize2, Camera, SlidersHorizontal, Sparkles, HelpCircle } from 'lucide-react';
import { STORYBOARD_ITEMS } from '../data/storyboards';

export default function StoryboardGallery({ onSelectStoryboard }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [aspectRatioPreview, setAspectRatioPreview] = useState('2.39:1'); // '2.39:1' | '2.00:1' | '16:9'

  const categories = [
    { id: 'all', label: 'Tutte le Reference' },
    { id: 'tensione', label: 'Suspense & Tensione (Reference)' },
    { id: 'intimo', label: 'Intimo & Ritratti' },
    { id: 'monumentale', label: 'Monumentale & Paesaggio' },
    { id: 'aereo', label: 'Aereo & Drone (Mini 5 Pro)' },
    { id: 'sound', label: 'Laoum Sound Studio' }
  ];

  const filteredItems = activeCategory === 'all'
    ? STORYBOARD_ITEMS
    : STORYBOARD_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="storyboard" className="py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 2 • REFERENCE VISIVE & INQUADRATURE REALI
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Lookbook & Guida Inquadrature
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            Immagini fotografiche reali con estetica cinematografica. Per ciascun fotogramma trovi l'impostazione esatta sulla tua Sony a6700 con obiettivo 18-135mm e come ottenerla sul set.
          </p>
        </div>

        {/* Filter and Aspect Ratio bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-carbon-800">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition ${
                  activeCategory === cat.id
                    ? 'bg-cinema-amber text-carbon-950 font-bold'
                    : 'bg-carbon-900 text-neutral-400 hover:text-neutral-100 hover:bg-carbon-850 border border-carbon-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Aspect Ratio Selector */}
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
            <span className="hidden sm:inline">Mascherino Cornice:</span>
            {['2.39:1', '2.00:1', '16:9'].map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspectRatioPreview(ratio)}
                className={`px-2.5 py-1 rounded text-[11px] border transition ${
                  aspectRatioPreview === ratio
                    ? 'bg-carbon-800 text-cinema-cyan border-cinema-cyan/50 font-semibold'
                    : 'bg-carbon-900 text-neutral-500 border-carbon-800 hover:text-neutral-300'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid of Real Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((sb) => {
            const ratioClass = aspectRatioPreview === '2.39:1'
              ? 'aspect-[2.39/1]'
              : aspectRatioPreview === '2.00:1'
              ? 'aspect-[2/1]'
              : 'aspect-[16/9]';

            return (
              <div
                key={sb.id}
                onClick={() => onSelectStoryboard(sb)}
                className="group relative rounded-xl bg-carbon-900 border border-carbon-800 overflow-hidden cursor-pointer hover:border-cinema-amber/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:glow-amber"
              >
                {/* Real Photographic Image */}
                <div className={`relative w-full ${ratioClass} bg-carbon-950 overflow-hidden transition-all duration-300`}>
                  <img
                    src={sb.image}
                    alt={sb.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Corner Vignette & Framing Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* ID Badge */}
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-carbon-950/85 backdrop-blur-md border border-carbon-700 text-[10px] font-mono text-cinema-amber font-semibold">
                    {sb.id}
                  </div>

                  {/* Lens focal indicator on top right */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-carbon-950/85 backdrop-blur-md border border-carbon-700 text-[10px] font-mono text-cinema-cyan">
                    {sb.focalLengthOn18135.split('(')[0].trim()}
                  </div>

                  {/* Open Lightbox Hover Indicator */}
                  <div className="absolute inset-0 bg-carbon-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="px-3.5 py-2 rounded-lg bg-carbon-900/95 border border-cinema-amber/60 text-cinema-amber text-xs font-mono font-medium flex items-center gap-2 shadow-xl">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Apri Scheda "Come si Ottiene"</span>
                    </div>
                  </div>
                </div>

                {/* Card Content & Metadata */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span className="text-cinema-cyan uppercase font-semibold">{sb.categoryLabel}</span>
                    <span className="text-neutral-500">{sb.aperture}</span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-100 font-sans group-hover:text-cinema-amber transition-colors line-clamp-1">
                    {sb.title}
                  </h3>

                  {/* How To Achieve Snippet */}
                  <div className="p-2.5 rounded-lg bg-carbon-950 border border-carbon-800 text-xs font-sans text-neutral-300">
                    <div className="text-[10px] font-mono text-cinema-amber uppercase font-semibold flex items-center gap-1 mb-1">
                      <HelpCircle className="w-3 h-3" />
                      <span>Come ottenerla con la Sony 18-135mm:</span>
                    </div>
                    <p className="line-clamp-2 text-[11px] leading-relaxed text-neutral-400">
                      {sb.howToAchieve}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-carbon-800 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Camera className="w-3.5 h-3.5 text-cinema-amber" />
                      <span className="truncate max-w-[170px]">{sb.isoSetting.split('(')[0]}</span>
                    </div>
                    <span className="text-neutral-500 hover:text-neutral-300 transition">Dettagli Tecnici →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
