import React, { useState } from 'react';
import { Clapperboard, MapPin, Clock, Users, Sun, Camera, Music, CheckCircle2, ArrowRight } from 'lucide-react';
import { SHORT_FILMS } from '../data/shortFilms';

export default function ShortFilmsSection({ onSelectStoryboardById }) {
  const [selectedFilmIndex, setSelectedFilmIndex] = useState(0);
  const film = SHORT_FILMS[selectedFilmIndex];

  return (
    <section id="films" className="py-16 border-b border-carbon-800 bg-carbon-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 3 • PRODUZIONE SUL CAMPO
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              5 Mini Cortometraggi nei Miei Luoghi
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            Concept completi (durata 1-3 min) girabili in solitaria o in coppia con Sabrina tra le valli orobiche e i laghi lombardi.
          </p>
        </div>

        {/* Film Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {SHORT_FILMS.map((f, idx) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilmIndex(idx)}
              className={`p-3.5 rounded-xl text-left border transition flex flex-col justify-between ${
                selectedFilmIndex === idx
                  ? 'bg-carbon-850 border-cinema-amber/70 shadow-lg glow-amber'
                  : 'bg-carbon-900/80 border-carbon-800 hover:border-carbon-700 text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <div className="text-[10px] font-mono text-neutral-500 uppercase">FILM 0{idx + 1}</div>
              <div className="text-xs font-bold font-sans mt-1 text-neutral-100 line-clamp-1">{f.title}</div>
              <div className="text-[10px] font-mono text-cinema-cyan mt-1">{f.duration}</div>
            </button>
          ))}
        </div>

        {/* Selected Film Detail View */}
        <div className="p-6 sm:p-8 rounded-2xl bg-carbon-900 border border-carbon-800 space-y-8">
          {/* Main Info Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-carbon-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cinema-amber mb-2">
                <span>CONCEPT N. {selectedFilmIndex + 1}</span>
                <span>•</span>
                <span>DURATA: {film.duration}</span>
                <span>•</span>
                <span className="text-cinema-cyan font-semibold">{film.mood}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-neutral-100 font-sans">
                {film.title}
              </h3>
              <p className="mt-3 text-sm text-neutral-300 font-sans leading-relaxed max-w-3xl">
                {film.synopsis}
              </p>
            </div>

            {/* Quick Location Pills */}
            <div className="flex flex-col gap-2 shrink-0">
              <div className="text-[11px] font-mono text-neutral-400 uppercase">LOCATION AMBIENTAZIONE</div>
              <div className="flex flex-wrap gap-1.5">
                {film.locations.map((loc, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-carbon-850 border border-carbon-700 text-xs font-mono text-neutral-200 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cinema-amber" />
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Pillars Grid: Style, Timing, Gear */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-carbon-950 border border-carbon-800 space-y-2">
              <div className="text-xs font-mono text-cinema-amber font-semibold uppercase flex items-center gap-1.5">
                <Clapperboard className="w-4 h-4" />
                <span>ESTETICA VISIVA</span>
              </div>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                {film.visualStyle}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-carbon-950 border border-carbon-800 space-y-2">
              <div className="text-xs font-mono text-cinema-cyan font-semibold uppercase flex items-center gap-1.5">
                <Sun className="w-4 h-4" />
                <span>ORARIO & METEO IDEALE</span>
              </div>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                {film.idealTimeWeather}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-carbon-950 border border-carbon-800 space-y-2">
              <div className="text-xs font-mono text-cinema-teal font-semibold uppercase flex items-center gap-1.5">
                <Camera className="w-4 h-4" />
                <span>GEAR CHECKLIST</span>
              </div>
              <ul className="text-xs text-neutral-300 font-mono space-y-1">
                {film.gearUsed.map((g, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cinema-teal shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Shot List Sequence */}
          <div className="space-y-4 pt-4 border-t border-carbon-800">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-neutral-100 font-sans">Shot List della Sequenza Principale</h4>
                <p className="text-xs text-neutral-400 font-mono">Inquadrature collegate direttamente alle tavole di Storyboard</p>
              </div>
              <span className="text-xs font-mono text-cinema-amber">4 SHOT CHIAVE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {film.storyboardSequence.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectStoryboardById(step.shotId)}
                  className="p-4 rounded-xl bg-carbon-950 hover:bg-carbon-850 border border-carbon-800 hover:border-cinema-amber/50 cursor-pointer transition flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded bg-carbon-800 text-cinema-amber font-mono font-bold text-xs flex items-center justify-center border border-carbon-700">
                        {step.step}
                      </span>
                      <span className="text-xs font-mono text-cinema-cyan">{step.shotId}</span>
                    </div>
                    <span className="text-xs font-mono text-neutral-500 group-hover:text-cinema-amber transition flex items-center gap-1">
                      Vedi Tavola <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-neutral-100 font-sans group-hover:text-cinema-amber transition">
                    {step.title}
                  </h5>

                  <div className="text-xs font-mono text-neutral-400 my-1">{step.type}</div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Laoum Music & Sound Direction Card */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-carbon-950 via-carbon-900 to-carbon-950 border border-cinema-amber/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-cinema-amber font-semibold">
                <Music className="w-4 h-4" />
                <span>DIREZIONE MUSICALE LAOUM STUDIO</span>
              </div>
              <span className="text-neutral-400">{film.laoumMusic.tempo} • {film.laoumMusic.key}</span>
            </div>
            <p className="text-xs text-neutral-300 font-sans leading-relaxed">
              <strong className="text-neutral-100">Strumentazione e Patch:</strong> {film.laoumMusic.instruments}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
