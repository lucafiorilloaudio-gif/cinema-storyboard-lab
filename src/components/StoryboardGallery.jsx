import React, { useState, useMemo } from 'react';
import { Film, Eye, Maximize2, Camera, SlidersHorizontal, Sparkles, Search, Layers, Compass, Video, Sun, X, LayoutGrid, List } from 'lucide-react';
import { STORYBOARD_ITEMS } from '../data/storyboards';

export default function StoryboardGallery({ onSelectStoryboard }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [aspectRatioPreview, setAspectRatioPreview] = useState('2.39:1'); // '2.39:1' | '2.00:1' | '16:9'
  const [compactView, setCompactView] = useState(false);

  const categories = [
    { id: 'all', label: 'Tutto il Catalogo', icon: Film, count: STORYBOARD_ITEMS.length },
    { id: 'inquadrature', label: '12 Inquadrature & Regole', icon: Camera, count: 14 },
    { id: 'movimenti', label: '12 Movimenti di Camera', icon: Video, count: 12 },
    { id: 'composizione', label: '10 Regole Cinema', icon: Compass, count: 10 },
    { id: 'esposizione', label: 'Esposizione Intuitiva', icon: Sun, count: 6 },
    { id: 'villeneuve', label: 'Denis Villeneuve (Blade Runner)', icon: Sparkles, count: 8 },
    { id: 'tensione', label: 'Lookbook Suspense & Buio', icon: Eye, count: 4 },
    { id: 'intimo', label: 'Lookbook Ritratti & Luce', icon: Layers, count: 3 },
    { id: 'monumentale', label: 'Lookbook Alpi & Drone', icon: Compass, count: 3 },
    { id: 'sound', label: 'Laoum Sound Studio', icon: SlidersHorizontal, count: 3 }
  ];

  const filteredItems = useMemo(() => {
    return STORYBOARD_ITEMS.filter((item) => {
      // Category filter
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;

      // Search filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.title?.toLowerCase().includes(q) ||
        item.focalLengthOn18135?.toLowerCase().includes(q) ||
        item.howToAchieve?.toLowerCase().includes(q) ||
        item.directorNote?.toLowerCase().includes(q) ||
        item.cameraMovement?.toLowerCase().includes(q) ||
        item.theory?.toLowerCase().includes(q) ||
        item.videoAuthor?.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="storyboard" className="py-12 sm:py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2 bg-cinema-amber/10 px-2.5 py-1 rounded border border-cinema-amber/30">
              <Camera className="w-3.5 h-3.5" />
              <span>REFERENCE VISIVE & SCREENSHOT DAI VIDEO</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans tracking-tight">
              Inquadrature, Movimenti & Regole Cinema
            </h2>
            <p className="mt-2 text-sm text-neutral-400 font-mono max-w-2xl">
              Tutte le inquadrature e tecniche cinematografiche estratte dai video di regia, spiegate per la tua <strong className="text-neutral-200">Sony a6700</strong> con <strong className="text-cinema-amber">Sony E 18-135mm F3.5-5.6 OSS</strong> e il drone <strong className="text-cinema-cyan">DJI Mini 5 Pro</strong>.
            </p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs font-mono">
            <span className="text-neutral-500">Risultati:</span>
            <span className="px-2.5 py-1 rounded bg-carbon-900 border border-carbon-700 text-cinema-amber font-bold">
              {filteredItems.length} di {STORYBOARD_ITEMS.length}
            </span>
          </div>
        </div>

        {/* Search Bar & Mobile Optimized Quick Search */}
        <div className="mb-6">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca per inquadratura, focale 18-135mm (es. 18mm, 50mm, 135mm), movimento, regola, bokeh, o parola chiave..."
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-carbon-900/90 border border-carbon-800 text-neutral-100 placeholder-neutral-500 text-sm font-mono focus:outline-none focus:border-cinema-amber focus:ring-1 focus:ring-cinema-amber transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills (Horizontal Scroll for Mobile Thumb Navigation) */}
        <div className="mb-6 overflow-x-auto pb-2 scrollbar-none flex items-center gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3.5 py-2 rounded-lg text-xs font-mono transition flex items-center gap-2 border ${
                  isActive
                    ? 'bg-cinema-amber text-carbon-950 font-bold border-cinema-amber shadow-lg shadow-cinema-amber/10'
                    : 'bg-carbon-900 text-neutral-400 hover:text-neutral-200 hover:bg-carbon-850 border-carbon-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-carbon-950' : 'text-neutral-500'}`} />
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-carbon-950/20 text-carbon-950' : 'bg-carbon-800 text-neutral-500'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* View Layout & Aspect Ratio Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-carbon-800/80">
          {/* Aspect Ratio Selector */}
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
            <span className="hidden sm:inline">Mascherino Inquadratura:</span>
            {['2.39:1', '2.00:1', '16:9'].map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspectRatioPreview(ratio)}
                className={`px-2.5 py-1 rounded text-[11px] border transition ${
                  aspectRatioPreview === ratio
                    ? 'bg-carbon-800 text-cinema-cyan border-cinema-cyan/50 font-semibold shadow-sm'
                    : 'bg-carbon-900 text-neutral-500 border-carbon-800 hover:text-neutral-300'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>

          {/* Grid View Mode Toggle */}
          <div className="flex items-center gap-1.5 bg-carbon-900 p-1 rounded-lg border border-carbon-800">
            <button
              onClick={() => setCompactView(false)}
              className={`p-1.5 rounded text-xs font-mono flex items-center gap-1 transition ${
                !compactView ? 'bg-carbon-800 text-cinema-amber' : 'text-neutral-500 hover:text-neutral-300'
              }`}
              title="Vista Dettagliata"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Dettagliata</span>
            </button>
            <button
              onClick={() => setCompactView(true)}
              className={`p-1.5 rounded text-xs font-mono flex items-center gap-1 transition ${
                compactView ? 'bg-carbon-800 text-cinema-amber' : 'text-neutral-500 hover:text-neutral-300'
              }`}
              title="Vista Compatta (Perfetta su iPhone)"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Compatta</span>
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-carbon-900/40 border border-carbon-800">
            <Search className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
            <p className="text-neutral-300 font-mono text-sm">Nessuna inquadratura corrisponde alla ricerca "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 px-4 py-2 rounded-lg bg-carbon-800 hover:bg-carbon-750 text-cinema-amber text-xs font-mono border border-cinema-amber/30 transition"
            >
              Mostra tutte le inquadrature
            </button>
          </div>
        ) : (
          <div className={`grid gap-6 ${
            compactView
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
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
                  {/* Real Photographic Screenshot Frame */}
                  <div className={`relative w-full ${ratioClass} bg-carbon-950 overflow-hidden transition-all duration-300`}>
                    <img
                      src={sb.image}
                      alt={sb.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-carbon-950/30 opacity-60 group-hover:opacity-30 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-950/80 backdrop-blur-md text-cinema-amber border border-cinema-amber/30 font-semibold">
                        {sb.id}
                      </span>
                      {sb.videoAuthor && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-carbon-950/80 backdrop-blur-md text-neutral-300 border border-carbon-700 truncate max-w-[120px]">
                          {sb.videoAuthor}
                        </span>
                      )}
                    </div>

                    {/* Bottom overlay for tap hint */}
                    <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-cinema-amber text-carbon-950 text-[10px] font-mono font-bold px-2 py-1 rounded flex items-center gap-1 shadow-lg">
                      <Maximize2 className="w-3 h-3" />
                      <span>Griglie & Dettagli</span>
                    </div>
                  </div>

                  {/* Card Content & Sony 18-135mm Setup Info */}
                  <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Category Label */}
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 mb-1">
                        <span className="text-cinema-cyan font-semibold">{sb.categoryLabel}</span>
                        {sb.timestamp && (
                          <>
                            <span>•</span>
                            <span className="text-neutral-500">Video @ {sb.timestamp}</span>
                          </>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-neutral-100 group-hover:text-cinema-amber transition line-clamp-2">
                        {sb.title}
                      </h3>

                      {/* Brief Explanation */}
                      {!compactView && (
                        <p className="mt-2 text-xs text-neutral-300 font-sans line-clamp-2 leading-relaxed">
                          {sb.theory || sb.directorNote}
                        </p>
                      )}
                    </div>

                    {/* Practical Guide on Sony E 18-135mm OSS */}
                    <div className="mt-4 pt-3 border-t border-carbon-800/80 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-neutral-500 flex items-center gap-1">
                          <Camera className="w-3 h-3 text-cinema-amber" />
                          <span>Focale 18-135:</span>
                        </span>
                        <span className="text-cinema-amber font-semibold truncate max-w-[160px] text-right">
                          {sb.focalLengthOn18135 || '18-135mm'}
                        </span>
                      </div>

                      {!compactView && (
                        <div className="bg-carbon-950/70 p-2.5 rounded-lg border border-carbon-800/80">
                          <div className="text-[10px] font-mono text-cinema-cyan mb-1 font-semibold flex items-center gap-1">
                            <span>COME FARLO SUL SET:</span>
                          </div>
                          <p className="text-[11px] text-neutral-300 font-mono leading-normal line-clamp-2">
                            {sb.howToAchieve}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
