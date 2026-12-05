import React from 'react';
import { Camera, Video, Compass, Sun, Clapperboard, Sliders, Film, Sparkles, Cpu, Grid } from 'lucide-react';

export default function MobileBottomDock({ activeSection, onNavigate }) {
  const dockItems = [
    {
      id: 'setup',
      label: 'Rig Setup',
      icon: Camera,
      action: () => {
        const el = document.getElementById('setup');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'plf-grading',
      label: 'PLF OFX',
      icon: Cpu,
      action: () => {
        const el = document.getElementById('plf-grading');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'apc40-controller',
      label: 'APC40',
      icon: Grid,
      action: () => {
        const el = document.getElementById('apc40-controller');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'calculator',
      label: 'Calcolatore',
      icon: Sliders,
      action: () => {
        const el = document.getElementById('calculator');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'storyboard',
      label: 'Inquadrature',
      icon: Film,
      action: () => {
        const el = document.getElementById('storyboard');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'films',
      label: '5 Corti',
      icon: Clapperboard,
      action: () => {
        const el = document.getElementById('films');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  ];

  return (
    <aside aria-label="Navigazione rapida mobile" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-carbon-950/95 backdrop-blur-xl border-t border-carbon-800/90 px-3 py-2 flex justify-around items-center safe-area-bottom shadow-2xl">
      {dockItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              if (onNavigate) onNavigate(item.id);
              item.action();
            }}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition active:scale-90 ${
              isActive
                ? 'text-cinema-amber font-bold'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <div className={`p-1 rounded-md mb-0.5 ${
              isActive ? 'bg-cinema-amber/15 text-cinema-amber' : ''
            }`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
