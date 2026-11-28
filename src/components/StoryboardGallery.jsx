import React, { useState } from 'react';
import { Film, Eye, Maximize2, Compass, Layers, Camera, SlidersHorizontal } from 'lucide-react';
import { STORYBOARD_ITEMS } from '../data/storyboards';

export default function StoryboardGallery({ onSelectStoryboard }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [aspectRatioPreview, setAspectRatioPreview] = useState('2.39:1'); // '2.39:1' | '2.00:1' | '16:9'

  const categories = [
    { id: 'all', label: 'Tutte le Tavole (12)' },
    { id: 'monumentale', label: 'Monumentale & Isolamento' },
    { id: 'tensione', label: 'Tensione & Ritmo' },
    { id: 'aereo', label: 'Aereo & Transizione' },
    { id: 'intimo', label: 'Intimo & Emotivo' }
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
              SEZIONE 2 • GALLERIA STORYBOARD & INQUADRATURE
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Laboratorio Visuale: Villeneuve & Nolan
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            12 composizioni cinematografiche ricche di atmosfera, contrasto e proporzioni auree. Clicca su ciascuna tavola per aprire la Lightbox Ispettiva con griglie e mascherini.
          </p>
        </div>

        {/* Filters and Aspect Ratio preview bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-carbon-800">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition ${
                  activeCategory === cat.id
                    ? 'bg-cinema-amber text-carbon-950 font-semibold'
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((sb) => {
            // Compute aspect ratio CSS class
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
                {/* SVG Visual Canvas Area */}
                <div className={`relative w-full ${ratioClass} bg-carbon-950 overflow-hidden transition-all duration-300`}>
                  {sb.svg}

                  {/* Corner Vignette & Framing Overlay */}
                  <div className="absolute inset-0 border border-carbon-800/40 pointer-events-none group-hover:border-cinema-amber/30 transition" />

                  {/* ID Badge */}
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-carbon-950/80 backdrop-blur-md border border-carbon-700 text-[10px] font-mono text-cinema-amber">
                    {sb.id}
                  </div>

                  {/* Open Lightbox Hover Indicator */}
                  <div className="absolute inset-0 bg-carbon-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="px-3.5 py-2 rounded-lg bg-carbon-900/95 border border-cinema-amber/60 text-cinema-amber text-xs font-mono font-medium flex items-center gap-2 shadow-xl">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Apri Lightbox Ispettiva</span>
                    </div>
                  </div>
                </div>

                {/* Card Content & Metadata */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span className="text-cinema-cyan uppercase">{sb.categoryLabel}</span>
                    <span className="text-neutral-500">{sb.aspectRatio}</span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-100 font-sans group-hover:text-cinema-amber transition-colors line-clamp-1">
                    {sb.title}
                  </h3>

                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {sb.directorNote}
                  </p>

                  <div className="pt-3 border-t border-carbon-800 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      <Camera className="w-3.5 h-3.5 text-cinema-amber" />
                      <span className="truncate max-w-[170px]">{sb.focalLength}</span>
                    </div>
                    <span className="text-neutral-500 hover:text-neutral-300 transition">Dettagli →</span>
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
