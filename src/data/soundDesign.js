export const LAOUM_STUDIO_GEAR = [
  {
    name: "Expressive E Osmose",
    category: "MPE Expressive Synthesizer & Controller",
    soundRole: "Texture di archi acustici/ibridi, pad organici flessibili, droni microtonali",
    cinematicUse: "Permette di piegare il pitch nota per nota (bendy pitch), creando glissandi strazianti alla Denis Villeneuve (Jóhann Jóhannsson / Hans Zimmer). Il vibrato e la pressione polifonica (MPE) danno vita a strumenti che sembrano respirare con le immagini montane.",
    keyPatches: [
      { name: "Cello Swarm MPE", desc: "Sciame di violoncelli sintetici con frizione dell'archetto controllata da pressione iniziale (Strike)" },
      { name: "Frozen Glass Pad", desc: "Texture cristallina con modulazione di risonanza per scene nella nebbia fredda del Passo San Marco" }
    ]
  },
  {
    name: "Moog Subsequent 37",
    category: "Paraphonic Analog Synthesizer",
    soundRole: "Sub-bass terremotanti, bassline cinematografiche, ring modulation",
    cinematicUse: "La spina dorsale di ogni colonna sonora epica alla Christopher Nolan. I doppi oscillatori sfasati con filtro a scala transistor a 24dB/oct creano un'energia sui 30-60Hz che vibra nello stomaco dello spettatore senza mai sporcare i medi.",
    keyPatches: [
      { name: "Nolan Dark Knight Sub", desc: "Onda quadra + dente di sega con filtro chiuso a 80Hz e saturazione analogica MultiDrive al 40%" },
      { name: "Alpine Wind Drone", desc: "Noise generator con risonanza al limite dell'auto-oscillazione modulata da LFO lento triangolare" }
    ]
  },
  {
    name: "Roland Juno-X",
    category: "Polyphonic Synthesizer",
    soundRole: "Pad analogici oceanici caldi, archi synth anni '80 morbidi, arpeggi nostalgici",
    cinematicUse: "Il leggendario circuito Chorus I + II allarga il campo stereofonico all'infinito. Perfetto per le scene crepuscolari sui laghi (Idro e Garda) e per dare un senso di malinconia poetica e atemporale.",
    keyPatches: [
      { name: "Juno Lush Strings", desc: "Onda impulsiva a larghezza modulata (PWM) con Chorus II per il tema principale al tramonto" },
      { name: "Dusk Memory Pad", desc: "Attacco lento e lungo rilascio con filtro passa-alto impostato a 120Hz per lasciare spazio al Moog" }
    ]
  },
  {
    name: "Korg Minilogue XD",
    category: "Hybrid Analog / Multi-Engine Synth",
    soundRole: "Arpeggi ipnotici, sequenze poliritmiche, riverberi particellari custom",
    cinematicUse: "Grazie al terzo oscillatore digitale User e al sequencer a 16 step con motion sequencing, genera quegli impulsi ritmici veloci che scandiscono la tensione temporale nei film di Nolan.",
    keyPatches: [
      { name: "Clockwork Arp 1/16", desc: "Arpeggio ascendente in Re minore a 114 BPM con modulazione di cutoff sincronizzata al tempo" },
      { name: "Sub-Zero Texture", desc: "Effetto delay a nastro integrato con feedback infinito che sfuma verso il fondo della scena" }
    ]
  },
  {
    name: "Teenage Engineering EP-133 K.O. II",
    category: "Pocket Sampler & Rhythm Composer",
    soundRole: "Impulsi ritmici industriali, percussioni secche future garage, foley organico",
    cinematicUse: "Campionamento sul campo (foley): passi sul ghiaione della Presolana, rintocchi dell'Orologio Fanzago di Clusone, sassi che cadono nelle gole del Taleggio. I fader fader-fx permettono di lanciare stutter, filter roll e distorsioni live.",
    keyPatches: [
      { name: "Granular Stone Click", desc: "Suono di sassi alpini accordati su scala cromatica e usati come metronomo invisibile" },
      { name: "Sub-Boom Drop", desc: "Impatto cinematografico secco per i cambi scena nelle transizioni aeree del drone" }
    ]
  },
  {
    name: "Ableton Live 12 + TouchDesigner",
    category: "DAW Master Host & Generative Visual Environment",
    soundRole: "Routing multitraccia a 32-bit, missaggio surround/stereo, sync tra suono e video",
    cinematicUse: "Ableton Live ospita le sessioni di mixaggio con catene di riverberi a convoluzione (registrati dentro le chiese medievali della Val Seriana). TouchDesigner riceve i flussi audio via OSC/MIDI e genera animazioni visive e geometrie reattive in tempo reale.",
    keyPatches: [
      { name: "Master Film Bus Chain", desc: "EQ correttiva → Bus Glue Compressor (2:1 ratio) → Tape Saturation 15 IPS → True Peak Limiter a -1.0 dB" },
      { name: "TouchDesigner OSC Bridge", desc: "Mappatura dello spettro di basse frequenze del Moog sul movimento della camera virtuale" }
    ]
  }
];
