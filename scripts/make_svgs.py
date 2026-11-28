# Helper script to generate storyboards.jsx with rich cinematic SVGs

svg_sb01 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  <defs>
    <linearGradient id="sky01" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#080c14"/>
      <stop offset="60%" stopColor="#1a2232"/>
      <stop offset="100%" stopColor="#323b4c"/>
    </linearGradient>
    <radialGradient id="sun01" cx="0.4" cy="0.35" r="0.6">
      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45"/>
      <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.15"/>
      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
    </radialGradient>
    <linearGradient id="mountain01" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0d1117"/>
      <stop offset="100%" stopColor="#05070a"/>
    </linearGradient>
    <linearGradient id="mist01" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#94a3b8" stopOpacity="0"/>
      <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.35"/>
      <stop offset="100%" stopColor="#94a3b8" stopOpacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#sky01)"/>
  <rect width="800" height="450" fill="url(#sun01)"/>
  
  <polygon points="120,450 280,110 390,180 540,70 680,240 800,450" fill="#131922"/>
  <polygon points="280,110 340,450 200,450" fill="#0d1219" opacity="0.6"/>
  <polygon points="540,70 590,450 480,450" fill="#0b0e14" opacity="0.8"/>
  
  <polygon points="0,450 180,260 380,310 600,240 800,340 800,450" fill="url(#mountain01)"/>
  
  <rect x="0" y="220" width="800" height="110" fill="url(#mist01)"/>
  
  <polygon points="280,450 360,370 470,390 530,450" fill="#070a0e"/>
  
  <circle cx="410" cy="362" r="3" fill="#f8fafc"/>
  <line x1="410" y1="365" x2="410" y2="385" stroke="#f8fafc" stroke-width="2.5"/>
  <line x1="405" y1="372" x2="415" y2="372" stroke="#f8fafc" stroke-width="2"/>
  
  <line x1="0" y1="160" x2="800" y2="160" stroke="#06b6d4" stroke-width="1" stroke-opacity="0.35"/>
</svg>"""

svg_sb02 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  <defs>
    <linearGradient id="dustSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#1e1810"/>
      <stop offset="50%" stopColor="#3d2c18"/>
      <stop offset="100%" stopColor="#684a28"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#dustSky)"/>
  
  <polygon points="340,450 360,40 440,40 460,450" fill="#0f0c08"/>
  <polygon points="360,40 375,450 340,450" fill="#080604" opacity="0.8"/>
  
  <rect x="0" y="240" width="800" height="210" fill="#78350f" opacity="0.35"/>
  
  <polygon points="0,450 800,450 800,410 0,390" fill="#140f09"/>
  
  <circle cx="280" cy="385" r="2.5" fill="#fef3c7"/>
  <line x1="280" y1="388" x2="280" y2="405" stroke="#fef3c7" stroke-width="2"/>
  <line x1="280" y1="392" x2="274" y2="400" stroke="#fef3c7" stroke-width="1.5"/>
  
  <line x1="0" y1="370" x2="800" y2="370" stroke="#06b6d4" stroke-width="0.8" stroke-opacity="0.4"/>
</svg>"""

svg_sb03 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  <defs>
    <linearGradient id="canyon" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#05070a"/>
      <stop offset="30%" stopColor="#0f1520"/>
      <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.4"/>
      <stop offset="70%" stopColor="#0f1520"/>
      <stop offset="100%" stopColor="#05070a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="#05070a"/>
  
  <polygon points="0,0 260,0 290,260 210,450 0,450" fill="#0a0e14"/>
  <polygon points="800,0 540,0 510,230 580,450 800,450" fill="#080c12"/>
  
  <polygon points="380,0 420,0 480,450 320,450" fill="#38bdf8" opacity="0.25"/>
  
  <polygon points="360,370 440,370 460,450 340,450" fill="#0284c7" opacity="0.4"/>
  
  <rect x="350" y="320" width="100" height="6" fill="#1e293b"/>
  <circle cx="390" cy="314" r="2" fill="#e2e8f0"/>
  <line x1="390" y1="316" x2="390" y2="320" stroke="#e2e8f0" stroke-width="1.5"/>
</svg>"""

svg_sb04 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#06080d"/>
  <polygon points="0,450 320,0 480,0 800,450" fill="#111827"/>
  <line x1="400" y1="0" x2="400" y2="450" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="8 6"/>
  
  <polygon points="120,450 340,0 370,0 180,450" fill="#1f2937" opacity="0.7"/>
  <polygon points="680,450 460,0 430,0 620,450" fill="#1f2937" opacity="0.7"/>
  
  <polygon points="370,0 430,0 450,180 350,180" fill="#0284c7" opacity="0.3"/>
  <text x="400" y="420" fill="#94a3b8" fontSize="11" fontFamily="monospace" textAnchor="middle" letterSpacing="4">ONE-POINT PERSPECTIVE CONVERGENCE</text>
</svg>"""

svg_sb05 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#030407"/>
  <path d="M 240,450 L 240,190 Q 400,60 560,190 L 560,450 Z" fill="#2d1b09" opacity="0.6"/>
  
  <radialGradient id="lantern" cx="0.5" cy="0.45" r="0.5">
    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8"/>
    <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.35"/>
    <stop offset="100%" stopColor="#78350f" stopOpacity="0"/>
  </radialGradient>
  <circle cx="400" cy="220" r="140" fill="url(#lantern)"/>
  
  <path d="M 230,450 L 230,185 Q 400,50 570,185 L 570,450" stroke="#334155" stroke-width="12" fill="none"/>
  
  <circle cx="400" cy="265" r="7" fill="#0c0e12"/>
  <path d="M 390,275 L 410,275 L 406,340 L 394,340 Z" fill="#0c0e12"/>
</svg>"""

svg_sb06 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#090d16"/>
  
  <path d="M 520,450 C 520,320 580,240 680,220 C 740,210 800,240 800,450 Z" fill="#030407"/>
  <circle cx="700" cy="180" r="45" fill="#030407"/>
  
  <path d="M 100,420 Q 250,380 200,320 T 360,250 T 260,190 T 420,130" stroke="#f59e0b" stroke-width="4" fill="none" opacity="0.7" stroke-dasharray="6 4"/>
  <polygon points="50,450 180,220 320,310 500,160 520,450" fill="#0f172a" opacity="0.8"/>
</svg>"""

svg_sb07 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#050608"/>
  <circle cx="400" cy="225" r="160" stroke="#1e293b" stroke-width="24" fill="#0a0d14"/>
  <circle cx="400" cy="225" r="130" stroke="#334155" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
  
  <polygon points="400,105 480,185 450,225" fill="#1e293b" stroke="#06b6d4" stroke-width="1"/>
  <polygon points="520,225 440,305 400,275" fill="#151e2e" stroke="#06b6d4" stroke-width="1"/>
  <polygon points="400,345 320,265 350,225" fill="#1e293b" stroke="#06b6d4" stroke-width="1"/>
  <polygon points="280,225 360,145 400,175" fill="#151e2e" stroke="#06b6d4" stroke-width="1"/>
  
  <circle cx="400" cy="225" r="40" fill="#f59e0b" opacity="0.3"/>
  <circle cx="400" cy="225" r="15" fill="#fbbf24" opacity="0.7"/>
</svg>"""

svg_sb08 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#0f1715"/>
  
  <g fill="#061c14" opacity="0.8">
    <circle cx="100" cy="80" r="25"/><circle cx="160" cy="120" r="30"/><circle cx="240" cy="70" r="22"/>
    <circle cx="680" cy="140" r="35"/><circle cx="720" cy="220" r="28"/><circle cx="630" cy="300" r="32"/>
    <circle cx="120" cy="340" r="30"/><circle cx="210" cy="380" r="26"/><circle cx="580" cy="390" r="28"/>
  </g>
  
  <path d="M 280,-10 C 290,140 180,160 190,240 C 200,320 480,260 490,340 C 500,420 340,410 350,460" stroke="#475569" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M 280,-10 C 290,140 180,160 190,240 C 200,320 480,260 490,340 C 500,420 340,410 350,460" stroke="#f8fafc" stroke-width="1.5" stroke-dasharray="10 8" fill="none"/>
  
  <rect x="475" y="278" width="16" height="8" rx="2" fill="#ef4444" transform="rotate(45 483 282)"/>
  <polygon points="492,274 540,245 530,295" fill="#fef08a" opacity="0.45"/>
</svg>"""

svg_sb09 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#030712"/>
  
  <path d="M 0,260 Q 180,220 360,250 T 720,230 L 800,240 L 800,450 L 0,450 Z" fill="#94a3b8" opacity="0.4"/>
  <path d="M 0,310 Q 220,280 440,310 T 800,290 L 800,450 L 0,450 Z" fill="#cbd5e1" opacity="0.3"/>
  
  <polygon points="0,450 140,280 290,340 430,210 590,300 740,160 800,230 800,450" fill="#090d16"/>
  
  <line x1="0" y1="210" x2="800" y2="210" stroke="#f59e0b" stroke-width="3" stroke-opacity="0.8"/>
  <line x1="0" y1="210" x2="800" y2="210" stroke="#fde68a" stroke-width="1" stroke-opacity="0.9"/>
</svg>"""

svg_sb10 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#040914"/>
  
  <path d="M 0,210 L 800,210 L 800,450 L 0,450 Z" fill="#030712"/>
  <line x1="40" y1="260" x2="180" y2="260" stroke="#0284c7" stroke-width="1.5" opacity="0.4"/>
  <line x1="320" y1="290" x2="520" y2="290" stroke="#0284c7" stroke-width="1.8" opacity="0.5"/>
  <line x1="180" y1="360" x2="640" y2="360" stroke="#0ea5e9" stroke-width="2" opacity="0.6"/>
  <line x1="260" y1="410" x2="540" y2="410" stroke="#38bdf8" stroke-width="2.5" opacity="0.7"/>
  
  <polygon points="0,0 350,210 0,210" fill="#070c18"/>
  <polygon points="800,0 450,210 800,210" fill="#060a14"/>
  
  <circle cx="400" cy="208" r="3" fill="#f59e0b"/>
  <line x1="395" y1="214" x2="405" y2="214" stroke="#f59e0b" stroke-width="1.5" opacity="0.8"/>
</svg>"""

svg_sb11 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#0a0705"/>
  
  <linearGradient id="duskGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#451a03"/>
    <stop offset="60%" stopColor="#9a3412"/>
    <stop offset="100%" stopColor="#d97706"/>
  </linearGradient>
  <rect x="0" y="80" width="800" height="370" fill="url(#duskGrad)" opacity="0.4"/>
  
  <path d="M 280,450 C 280,390 320,350 350,330 C 370,315 375,290 370,270 C 365,245 350,235 345,210 C 340,185 360,150 400,150 C 450,150 470,180 470,220 C 470,240 460,250 465,260 C 475,265 490,265 480,285 C 465,300 460,310 475,340 C 495,380 520,410 540,450 Z" fill="#050302"/>
  
  <path d="M 400,150 C 445,150 468,180 468,220 C 468,238 458,248 463,258 C 473,263 487,263 478,283 C 464,298 458,308 473,338" stroke="#fbbf24" stroke-width="3" fill="none" opacity="0.85"/>
</svg>"""

svg_sb12 = """<svg viewBox="0 0 800 450" className="w-full h-full object-cover select-none">
  
  <rect width="800" height="450" fill="#070a10"/>
  
  <ellipse cx="180" cy="140" rx="22" ry="48" fill="#f59e0b" opacity="0.25"/>
  <ellipse cx="260" cy="210" rx="35" ry="75" fill="#06b6d4" opacity="0.18"/>
  <ellipse cx="640" cy="160" rx="30" ry="65" fill="#f59e0b" opacity="0.22"/>
  <ellipse cx="710" cy="240" rx="20" ry="45" fill="#3b82f6" opacity="0.28"/>
  
  <path d="M 310,450 C 310,360 350,310 400,290 C 420,280 430,260 430,230 C 430,180 390,160 360,170 C 330,180 320,210 320,240 C 320,265 330,285 320,310 C 290,345 250,380 230,450 Z" fill="#0d131f"/>
  <ellipse cx="375" cy="225" rx="35" ry="45" fill="#1e293b"/>
  
  <path d="M 390,205 Q 405,225 395,245" stroke="#fde68a" stroke-width="2" fill="none" opacity="0.75"/>
</svg>"""

print("SVGs prepared successfully")
