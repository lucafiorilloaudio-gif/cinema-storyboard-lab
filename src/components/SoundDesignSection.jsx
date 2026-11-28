import React, { useState, useEffect, useRef } from 'react';
import { Music, Activity, Volume2, Sliders, Radio, Sparkles, Layers, Cpu } from 'lucide-react';
import { LAOUM_STUDIO_GEAR } from '../data/soundDesign';

export default function SoundDesignSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedGear, setSelectedGear] = useState(0);
  const [activeMood, setActiveMood] = useState('dune'); // 'dune' | 'nolan' | 'blade'
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Audio spectrum visualizer animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const barCount = 48;
      const barWidth = width / barCount - 2;

      for (let i = 0; i < barCount; i++) {
        const factor = isPlaying ? 1.0 : 0.25;
        const wave = Math.sin(phase + i * 0.18) * 0.5 + 0.5;
        const wave2 = Math.cos(phase * 1.5 + i * 0.1) * 0.3 + 0.3;
        const h = Math.max(4, (wave * 0.6 + wave2 * 0.4) * (height - 20) * factor);

        const x = i * (barWidth + 2);
        const y = height - h;

        // Gradient coloring
        const grad = ctx.createLinearGradient(0, y, 0, height);
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(0.5, '#06b6d4');
        grad.addColorStop(1, '#11141a');

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, h);
      }

      phase += isPlaying ? 0.08 : 0.02;
      animationRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying]);

  return (
    <section id="sound" className="py-16 border-b border-carbon-800 bg-carbon-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono text-cinema-amber tracking-wider uppercase mb-2">
              SEZIONE 4 • SOUND DIRECTION & STUDIO RIG
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-100 font-sans">
              Laoum Studio: Sound Design & Sintesi Sonora
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-sm text-neutral-400 font-mono max-w-md">
            L'architettura acustica delle colonne sonore: espressività polifonica MPE, sub-droni analogici a 30Hz e percussioni concrete.
          </p>
        </div>

        {/* Master Studio Visualizer Console */}
        <div className="p-6 sm:p-8 rounded-2xl bg-carbon-900 border border-carbon-800 mb-12 glow-cyan">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-carbon-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cinema-cyan/10 border border-cinema-cyan/30 flex items-center justify-center text-cinema-cyan">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 font-sans">
                  Spettro Acustico & Generative Audio Console
                </h3>
                <p className="text-xs font-mono text-neutral-400">
                  Ableton Live 12 Master Bus • TouchDesigner OSC Realtime Sync • 48 Frequenze
                </p>
              </div>
            </div>

            {/* Mood selector & Play/Simulate Button */}
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-carbon-850 border border-carbon-700 rounded-lg p-1 text-xs font-mono">
                <button
                  onClick={() => setActiveMood('dune')}
                  className={`px-3 py-1 rounded transition ${activeMood === 'dune' ? 'bg-cinema-amber text-carbon-950 font-bold' : 'text-neutral-400 hover:text-white'}`}
                >
                  Dune (Osmose)
                </button>
                <button
                  onClick={() => setActiveMood('nolan')}
                  className={`px-3 py-1 rounded transition ${activeMood === 'nolan' ? 'bg-cinema-cyan text-carbon-950 font-bold' : 'text-neutral-400 hover:text-white'}`}
                >
                  Nolan (Moog)
                </button>
                <button
                  onClick={() => setActiveMood('blade')}
                  className={`px-3 py-1 rounded transition ${activeMood === 'blade' ? 'bg-cinema-teal text-carbon-950 font-bold' : 'text-neutral-400 hover:text-white'}`}
                >
                  Blade Runner (Juno)
                </button>
              </div>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition ${
                  isPlaying
                    ? 'bg-cinema-cyan text-carbon-950 font-bold shadow-lg'
                    : 'bg-carbon-850 hover:bg-carbon-800 text-neutral-200 border border-carbon-700'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>{isPlaying ? 'Audio Attivo (Live)' : 'Avvia Simulazione'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Spectrum Canvas */}
          <div className="py-6">
            <canvas
              ref={canvasRef}
              width={720}
              height={140}
              className="w-full h-32 rounded-lg bg-carbon-950 border border-carbon-800"
            />
          </div>

          {/* Live Audio Telemetry Footer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-carbon-800 font-mono text-xs">
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">MOOD ATTIVO</div>
              <div className="text-cinema-amber font-semibold mt-0.5 uppercase">{activeMood} Atmospheric</div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">SUB-DRONE FREQUENCY</div>
              <div className="text-neutral-200 font-semibold mt-0.5">34.6 Hz (C1)</div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">MPE MODULATION</div>
              <div className="text-cinema-cyan font-semibold mt-0.5">Pressure + Pitch Bend</div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">MASTER BUS LUFS</div>
              <div className="text-neutral-200 font-semibold mt-0.5">-14.2 Integrated LUFS</div>
            </div>
          </div>
        </div>

        {/* 6 Hardware Synths Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LAOUM_STUDIO_GEAR.map((synth, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-carbon-900 border border-carbon-800 flex flex-col justify-between space-y-4 hover:border-carbon-700 transition"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-1">
                  <span className="text-cinema-amber font-semibold">SYNTH 0{idx + 1}</span>
                  <span className="truncate max-w-[150px]">{synth.category}</span>
                </div>
                <h4 className="text-lg font-bold text-neutral-100 font-sans">{synth.name}</h4>
                <div className="text-xs font-mono text-cinema-cyan my-1.5">{synth.soundRole}</div>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed">{synth.cinematicUse}</p>
              </div>

              {/* Patches breakdown */}
              <div className="pt-3 border-t border-carbon-800 space-y-2">
                <div className="text-[10px] font-mono text-neutral-500 uppercase">PATCH CHIAVE REGISTRATE</div>
                {synth.keyPatches.map((patch, i) => (
                  <div key={i} className="p-2 rounded bg-carbon-950 border border-carbon-850 text-xs font-mono">
                    <div className="text-cinema-amber font-semibold text-[11px]">{patch.name}</div>
                    <div className="text-neutral-400 text-[10px] mt-0.5 leading-snug">{patch.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
