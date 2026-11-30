import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio, Sparkles, Sliders, Headphones, Play, Square, Activity } from 'lucide-react';
import { LAOUM_STUDIO_GEAR } from '../data/soundDesign';
import { cinematicAudio } from '../utils/cinematicAudioEngine';

export default function SoundDesignSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeMood, setActiveMood] = useState('dune'); // 'dune' | 'nolan' | 'blade'
  const [volume, setVolume] = useState(75);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Audio spectrum visualizer linked directly to Web Audio API Analyser
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const barCount = 48;
    const freqData = new Uint8Array(128);
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = width / barCount - 2;

      // Get real audio frequency bytes if playing
      if (isPlaying) {
        cinematicAudio.getFrequencyData(freqData);
      }

      for (let i = 0; i < barCount; i++) {
        let h = 4;
        if (isPlaying) {
          // Map frequency bins to 48 bars with log-like distribution (more bass on left)
          const binIndex = Math.min(freqData.length - 1, Math.floor(Math.pow(i / barCount, 1.35) * 64) + 1);
          const rawVal = freqData[binIndex] || 0;
          const normalized = rawVal / 255;
          h = Math.max(4, normalized * (height - 18));
        } else {
          // Idle resting subtle wave
          const wave = Math.sin(phase + i * 0.15) * 0.5 + 0.5;
          h = Math.max(3, wave * 10);
        }

        const x = i * (barWidth + 2);
        const y = height - h;

        // Gradient coloring based on active mood
        const grad = ctx.createLinearGradient(0, y, 0, height);
        if (activeMood === 'dune') {
          grad.addColorStop(0, '#f59e0b'); // Amber
          grad.addColorStop(0.5, '#d97706');
          grad.addColorStop(1, '#11141a');
        } else if (activeMood === 'nolan') {
          grad.addColorStop(0, '#06b6d4'); // Cyan
          grad.addColorStop(0.5, '#0284c7');
          grad.addColorStop(1, '#11141a');
        } else {
          grad.addColorStop(0, '#14b8a6'); // Teal / CS-80 Emerald
          grad.addColorStop(0.5, '#0f766e');
          grad.addColorStop(1, '#11141a');
        }

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, h);
      }

      phase += 0.03;
      animationRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, activeMood]);

  // Clean stop audio on component unmount
  useEffect(() => {
    return () => {
      cinematicAudio.stop();
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      cinematicAudio.stop();
      setIsPlaying(false);
    } else {
      cinematicAudio.start(activeMood);
      setIsPlaying(true);
    }
  };

  const handleMoodSelect = (mood) => {
    setActiveMood(mood);
    if (isPlaying) {
      cinematicAudio.start(mood);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    cinematicAudio.setVolume(val / 100);
  };

  // Telemetry per mood
  const moodTelemetry = {
    dune: {
      title: 'DUNE (OSMOSE MPE)',
      freq: '34.6 Hz (C1 Sub)',
      mod: 'Osmose MPE Pressure + Pitch Bend',
      texture: 'Desert Wind Pink Noise (420Hz Bandpass)',
      lufs: '-14.2 Integrated LUFS',
      color: 'text-cinema-amber',
      bgTag: 'bg-cinema-amber/10 border-cinema-amber/30 text-cinema-amber',
      accentColor: 'border-cinema-amber',
    },
    nolan: {
      title: 'NOLAN (MOOG SUB 37)',
      freq: '55.0 Hz (A1 Moog Sub)',
      mod: '24dB Ladder Cascaded Filter + MultiDrive',
      texture: 'Ticking Clock Pulse (120 BPM Mechanical)',
      lufs: '-13.8 Integrated LUFS',
      color: 'text-cinema-cyan',
      bgTag: 'bg-cinema-cyan/10 border-cinema-cyan/30 text-cinema-cyan',
      accentColor: 'border-cinema-cyan',
    },
    blade: {
      title: 'BLADE RUNNER (JUNO-X)',
      freq: '110.0 Hz (A2 Dual Saw)',
      mod: 'PWM + Detune ±7 cents + Vangelis 5th',
      texture: 'Tape Echo Feedback Delay (380ms) + Space',
      lufs: '-14.5 Integrated LUFS',
      color: 'text-cinema-teal',
      bgTag: 'bg-cinema-teal/10 border-cinema-teal/30 text-cinema-teal',
      accentColor: 'border-cinema-teal',
    },
  }[activeMood];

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
            L'architettura acustica delle colonne sonore: espressività polifonica MPE, sub-droni analogici a 30-50Hz e impulsi ritmici generati in tempo reale.
          </p>
        </div>

        {/* Master Studio Visualizer Console */}
        <div className={`p-6 sm:p-8 rounded-2xl bg-carbon-900 border ${isPlaying ? moodTelemetry.accentColor : 'border-carbon-800'} mb-12 transition-all duration-300 shadow-2xl`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-carbon-800">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition ${
                isPlaying
                  ? 'bg-cinema-cyan/20 border-cinema-cyan text-cinema-cyan'
                  : 'bg-carbon-800/60 border-carbon-700 text-neutral-400'
              }`}>
                <Radio className={`w-6 h-6 ${isPlaying ? 'animate-pulse' : ''}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-neutral-100 font-sans">
                    Sintetizzatore Generativo Live & Analizzatore FFT
                  </h3>
                  {isPlaying && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse">
                      ● LIVE AUDIO ON
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono text-neutral-400">
                  Motore Web Audio API a 32-bit • FFT 256 Bande • Emulazione Hardware Laoum Studio
                </p>
              </div>
            </div>

            {/* Mood selector, Volume & Play Button */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Mood Selector Tabs */}
              <div className="flex items-center bg-carbon-950 border border-carbon-800 rounded-lg p-1 text-xs font-mono">
                <button
                  onClick={() => handleMoodSelect('dune')}
                  className={`px-3 py-1.5 rounded transition ${
                    activeMood === 'dune'
                      ? 'bg-cinema-amber text-carbon-950 font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Dune (Osmose)
                </button>
                <button
                  onClick={() => handleMoodSelect('nolan')}
                  className={`px-3 py-1.5 rounded transition ${
                    activeMood === 'nolan'
                      ? 'bg-cinema-cyan text-carbon-950 font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Nolan (Moog)
                </button>
                <button
                  onClick={() => handleMoodSelect('blade')}
                  className={`px-3 py-1.5 rounded transition ${
                    activeMood === 'blade'
                      ? 'bg-cinema-teal text-carbon-950 font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Blade Runner (Juno)
                </button>
              </div>

              {/* Master Volume Slider */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-carbon-950 border border-carbon-800">
                <button
                  onClick={() => {
                    const newVol = volume > 0 ? 0 : 75;
                    setVolume(newVol);
                    cinematicAudio.setVolume(newVol / 100);
                  }}
                  className="text-neutral-400 hover:text-cinema-amber transition"
                  title={volume === 0 ? "Riattiva Audio" : "Disattiva Audio"}
                >
                  {volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cinema-cyan" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-20 accent-cinema-cyan h-1.5 bg-carbon-800 rounded cursor-pointer"
                  title={`Volume Master: ${volume}%`}
                />
                <span className="text-[10px] font-mono text-neutral-400 w-7 text-right">{volume}%</span>
              </div>

              {/* Primary Play / Stop Button */}
              <button
                onClick={handleTogglePlay}
                className={`px-5 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition transform active:scale-95 ${
                  isPlaying
                    ? 'bg-cinema-cyan text-carbon-950 font-bold shadow-lg shadow-cinema-cyan/20 ring-2 ring-cinema-cyan/50'
                    : 'bg-cinema-amber text-carbon-950 hover:bg-amber-400 font-bold shadow-lg shadow-cinema-amber/10'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-4 h-4 fill-carbon-950" />
                    <span>Ferma Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-carbon-950" />
                    <span>Riproduci Suono Live</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Real Audio FFT Spectrum Visualizer */}
          <div className="py-6">
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={720}
                height={140}
                className="w-full h-36 rounded-xl bg-carbon-950 border border-carbon-800 shadow-inner"
              />
              {!isPlaying && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-carbon-950/40 backdrop-blur-[1px] rounded-xl pointer-events-none">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-carbon-900/90 border border-carbon-700 text-xs font-mono text-neutral-300">
                    <Headphones className="w-4 h-4 text-cinema-amber" />
                    <span>Clicca <strong>"Riproduci Suono Live"</strong> per ascoltare la sintesi audio in tempo reale</span>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>20 Hz (Sub Bass)</span>
              <span>250 Hz (Low-Mids)</span>
              <span>1 kHz (Formanti)</span>
              <span>4 kHz (Presenza)</span>
              <span>16 kHz (Aria)</span>
            </div>
          </div>

          {/* Live Audio Telemetry Footer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-carbon-800 font-mono text-xs">
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">MOOD ATTIVO</div>
              <div className={`${moodTelemetry.color} font-semibold mt-0.5 truncate`}>
                {moodTelemetry.title}
              </div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">SUB-DRONE FREQUENCY</div>
              <div className="text-neutral-200 font-semibold mt-0.5">{moodTelemetry.freq}</div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">MODULAZIONE SINTESI</div>
              <div className="text-cinema-cyan font-semibold mt-0.5 truncate" title={moodTelemetry.mod}>
                {moodTelemetry.mod}
              </div>
            </div>
            <div>
              <div className="text-neutral-500 text-[10px] uppercase">TEXTURE & RITMO</div>
              <div className="text-neutral-200 font-semibold mt-0.5 truncate" title={moodTelemetry.texture}>
                {moodTelemetry.texture}
              </div>
            </div>
          </div>

          {/* Audio Advice Banner */}
          <div className="mt-4 p-3 rounded-lg bg-carbon-950 border border-carbon-800 flex items-center justify-between text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-cinema-amber flex-shrink-0" />
              <span>
                <strong>Suggerimento Acustico:</strong> Per percepire il sub-drone da 34 Hz (stile Denis Villeneuve) e i transienti del Moog Subsequent 37, si consiglia l'uso di cuffie o monitor da studio con risposta sotto i 40 Hz.
              </span>
            </div>
            <div className="hidden md:flex items-center gap-1 text-[11px] text-neutral-500">
              <Activity className="w-3.5 h-3.5 text-cinema-cyan" />
              <span>Web Audio API Stereo Bus</span>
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