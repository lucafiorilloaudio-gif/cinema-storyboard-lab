import React from 'react';
import { Film, Camera, Clapperboard, Music, Sliders, Sparkles, Cpu, Grid, ExternalLink } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const navItems = [
    { id: 'setup', label: 'Camera & Drone', icon: Camera },
    { id: 'plf-grading', label: 'PLF Grading OFX', icon: Cpu },
    { id: 'apc40-controller', label: 'APC40 MIDI', icon: Grid },
    { id: 'lut-workflow', label: 'LUTs & DaVinci', icon: Sparkles },
    { id: 'calculator', label: 'Calcolatore', icon: Sliders },
    { id: 'storyboard', label: 'Inquadrature', icon: Film },
    { id: 'films', label: '5 Corti', icon: Clapperboard },
    { id: 'sound', label: 'Sound Studio', icon: Music },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-carbon-800 bg-carbon-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveSection('setup')}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cinema-amber/20 to-cinema-cyan/20 border border-cinema-amber/40 flex items-center justify-center glow-amber">
            <Film className="w-5 h-5 text-cinema-amber" />
          </div>
          <div>
            <div className="font-mono text-sm font-semibold tracking-wider text-neutral-100 flex items-center gap-2">
              CINEMA STORYBOARD LAB
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cinema-amber/10 text-cinema-amber border border-cinema-amber/30">
                PRO RIG
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 font-mono">
              Sony a6700 • DJI Mini 5 Pro • Denis Villeneuve & Christopher Nolan
            </div>
          </div>
        </div>

        {/* Navigation Pills */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-carbon-800 text-cinema-amber border border-cinema-amber/40 shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-carbon-850 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cinema-amber' : 'text-neutral-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* GitHub / Action */}
        <div className="flex items-center space-x-3">
          <a
            href="https://github.com/lucafiorilloaudio-gif/cinema-storyboard-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-carbon-850 hover:bg-carbon-800 text-neutral-300 hover:text-neutral-100 text-xs font-mono border border-carbon-700 transition"
          >
            <span>GitHub Repo</span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
          </a>
        </div>
      </div>
    </header>
  );
}
