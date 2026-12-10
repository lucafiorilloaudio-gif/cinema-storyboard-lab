import React from 'react';
import { Film, Heart, Camera, Music, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-carbon-800 bg-carbon-950 py-12 text-xs font-mono text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Branding */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-carbon-850 border border-carbon-700 flex items-center justify-center text-cinema-amber">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <div className="text-neutral-200 font-semibold text-xs tracking-wider">
              CINEMA STORYBOARD LAB • 2026
            </div>
            <div className="text-[11px] text-neutral-500">
              Progettato per Luca Fiorillo & Sabrina • Produzioni Audiovisive Alpine
            </div>
          </div>
        </div>

        {/* Center Credits */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-neutral-400">
          <span>iPhone 16 Pro (SDR Rec.709)</span>
          <span>•</span>
          <span>DJI Mini 5 Pro (D-Log M)</span>
          <span>•</span>
          <span>DaVinci Resolve Studio (DWG)</span>
          <span>•</span>
          <span>Laoum Sound Studio (MPE & Analog)</span>
        </div>

        {/* Right GitHub */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/lucafiorilloaudio-gif/cinema-storyboard-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-carbon-900 hover:bg-carbon-850 text-neutral-300 hover:text-white border border-carbon-800 transition"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>lucafiorilloaudio-gif</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

