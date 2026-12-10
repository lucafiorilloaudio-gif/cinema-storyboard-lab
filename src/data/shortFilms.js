export const SHORT_FILMS = [
  {
    id: "film-01",
    title: "I Giganti Silenziosi della Presolana",
    duration: "2 min 15 sec",
    locations: ["Passo della Presolana", "Baita Cassinelli", "Rovetta"],
    cast: "Sabrina + Camminatore Solitario",
    mood: "Monumentale, meditativo, solenne",
    visualStyle: "Estetica Denis Villeneuve (Dune). Geometrie monumentali di roccia calcarea, nebbia bassa e contrasto di scala.",
    synopsis: "All'alba sul Passo della Presolana, un mare di nubi riempie la valle. Una figura solitaria si muove lungo il sentiero ghiaioso, mentre la Regina delle Orobie si erge come un titano immutabile attraverso il tempo. Il rumore del vento si intreccia con un respiro profondo.",
    idealTimeWeather: "Alba (06:15 - 07:30). Inversione termica con nebbia fitta sul fondovalle e cielo limpido sopra quota 1400m.",
    gearUsed: ["iPhone 16 Pro (Normal SDR 4K 24/60fps — ottiche 1x/5x)", "DJI Mini 5 Pro con ND16/ND32 (D-Log M)"],
    storyboardSequence: [
      { step: "01", shotId: "SHOT-01", title: "Low Angle Push-In sulla Presolana", type: "18mm F/3.5 Low Angle", desc: "La fotocamera ad altezza ginocchio avanza verso Sabrina con la parete calcarea che incombe maestosa." },
      { step: "02", shotId: "SHOT-02", title: "Telephoto Compression sul Crinale", type: "5x (120mm) f/2.8 Telephoto Pull-Out", desc: "Con la lente 5x le creste rocciose dell'Adamello si schiacciano alle spalle della figura creando una scala epica." },
      { step: "03", shotId: "REF-03", title: "Ritratto di Sabrina in Luce Radente", type: "2x (48mm) f/1.78 Medium Close", desc: "La luce dorata del primo sole colpisce il profilo laterale con Rembrandt morbido e sfondo sfocato." },
      { step: "04", shotId: "SHOT-05", title: "Top-Down Nadir 90° sui Tornanti", type: "Drone DJI Mini 5 Pro 4K 60p", desc: "Discesa verticale lenta del drone che inquadra la strada del passo come una scultura geometrica tra i pini." }
    ],
    laoumMusic: {
      tempo: "68 BPM",
      key: "D Minore Dorico (Re Dorico)",
      instruments: "Moog Subsequent 37 (sub drone continuo 36Hz) + Osmose (archi sintetici in polifonia MPE con vibrato organico) + K.O. II (impulsi di cassa sub-bass morbida ogni 4 battute)"
    }
  },
  {
    id: "film-02",
    title: "L'Ombra del Ferro e del Vento",
    duration: "2 min 45 sec",
    locations: ["Passo del Vivione", "Val di Scalve", "Miniera di Schilpario"],
    cast: "Luca (Autocinepresa) o Sabrina",
    mood: "Tensione architettonica, mistero, ritmo incalzante",
    visualStyle: "Estetica Christopher Nolan (Tenet / Oppenheimer). Tagli ritmici, contrasto elevato, inserti macro e tracking teso.",
    synopsis: "La strada strettissima del Vivione intagliata nella roccia viva. Il tempo sembra scorrere al contrario mentre la nebbia fredda avvolge i boschi di conifere. Un viaggio introspettivo lungo il confine tra materia e memoria.",
    idealTimeWeather: "Tardo pomeriggio autunnale con asfalto bagnato dopo la pioggia. Nebbia a banchi che sale dal fondovalle di Schilpario.",
    gearUsed: ["iPhone 16 Pro (Normal SDR — 1x 24mm / 2x 48mm / 5x 120mm)", "DJI Mini 5 Pro (ActiveTrack & Cine Mode)"],
    storyboardSequence: [
      { step: "01", shotId: "SHOT-03", title: "Over-The-Shoulder Teso sulla Strada", type: "2x (48mm) f/1.78 Over-the-Shoulder", desc: "Inquadratura da dietro la spalla mentre si osserva la curva cieca nella nebbia." },
      { step: "02", shotId: "SHOT-05", title: "Geometria Aerea dei Tornanti del Vivione", type: "Drone DJI 4K 60p Converted 24p", desc: "Movimento verticale lento a 90° che inquadra la serpentina tra gli abeti secolari." },
      { step: "03", shotId: "REF-02", title: "Macro Insert di Tensione: Il Gesto Rapido", type: "5x (120mm) / 1x Macro Focus", desc: "Dettaglio ravvicinato delle dita che azionano un comando meccanico in rim-light fredda." },
      { step: "04", shotId: "SHOT-04", title: "Slow Creep-In nel Vicolo Nebbioso", type: "35mm F/4.0 Avanzamento continuo", desc: "Avanzamento impercettibile a passo d'uomo con la camera che pedina il soggetto nell'oscurità." }
    ],
    laoumMusic: {
      tempo: "114 BPM (Mezzo tempo a 57 BPM)",
      key: "F# Minore Naturale (Fa# Minore)",
      instruments: "Korg Minilogue XD (arpeggiatore ipnotico filtrato con delay analogico BBD) + Moog Subsequent 37 (basso secco punchy) + EP-133 K.O. II (texture percussive metalliche e click ritmici)"
    }
  },
  {
    id: "film-03",
    title: "L'Eco delle Gole Perdute",
    duration: "1 min 45 sec",
    locations: ["Val Taleggio", "Orrido dei Serii", "Fiume Enna"],
    cast: "Solo Camera / Ambienti Puri",
    mood: "Atmosferico, claustrofobico, acqua primordiale",
    visualStyle: "Estetica Sicario / Arrival. Luce filtrata in fessure verticali, contrasto estremo tra zone buie e spruzzi d'acqua luminosi.",
    synopsis: "Nelle profondità dell'Orrido della Val Taleggio il cielo è ridotto a una striscia sottile. Il fragore del torrente è ipnotico. La luce del mezzogiorno penetra come una lama affilata attraverso il vapore acqueo sospeso nell'aria.",
    idealTimeWeather: "Ore centrali (12:00 - 13:30) per catturare i raggi di luce solare che colpiscono il fondo della gola.",
    gearUsed: ["iPhone 16 Pro (Normal SDR 4K 60fps — 0.5x Ultra-Wide & 2x)", "DJI Mini 5 Pro con filtri ND8/ND16 (gola in ombra)"],
    storyboardSequence: [
      { step: "01", shotId: "SHOT-01", title: "Parete Ciclopica e Raggio di Luce", type: "18mm F/3.5 Vertical Shaft", desc: "La gola che sale verticalmente con la luce che rimbalza sull'acqua smeraldo." },
      { step: "02", shotId: "SHOT-06", title: "Foreground Framing dietro la Roccia Bagnata", type: "2x (48mm) f/1.78 Parallasse", desc: "Parallasse laterale da dietro uno sperone di roccia scura per rivelare il ponte antico." },
      { step: "03", shotId: "REF-01", title: "Luce Sospesa nella Penombra della Gola", type: "0.5x (13mm) f/2.2 Normal SDR", desc: "Campo largo claustrofobico dove la fessura di luce illumina l'abisso." }
    ],
    laoumMusic: {
      tempo: "Ambient / Libero senza BPM fisso",
      key: "A Minore Eoliano (La Minore)",
      instruments: "Roland Juno-X (pad oceanico ultra-wide con chorus analogico) + Osmose (modulazioni acustiche risonanti MPE) + Moog Subsequent 37 (sub bass a 28Hz)"
    }
  },
  {
    id: "film-04",
    title: "Il Confine di Roccia e Nebbia",
    duration: "3 min 10 sec",
    locations: ["Passo di Crocedomini", "Passo San Marco", "Altopiano delle Orobie"],
    cast: "Luca & Sabrina",
    mood: "Epico, desolato, orizzonte sconfinato",
    visualStyle: "Estetica Interstellar (Pianeta Mann). Paesaggi spogli battuti dal vento, suolo minerale e luce radente che scolpisce il terreno.",
    synopsis: "Due figure attraversano un altopiano desolato oltre il limite della vegetazione arborea. I cippi confinari storici testimoniano il passaggio di antichi popoli. La luce del tramonto tinge di rosso la linea dell'orizzonte.",
    idealTimeWeather: "Tramonto e Ora d'Oro (18:30 - 19:45). Vento moderato che muove le nubi radenti sui pascoli alpini.",
    gearUsed: ["iPhone 16 Pro (Normal SDR a mano libera)", "DJI Mini 5 Pro (Tracking aereo 4K 60fps D-Log M)"],
    storyboardSequence: [
      { step: "01", shotId: "SHOT-02", title: "Compressione Teleobiettivo sul Crinale", type: "135mm F/5.6 Tele Compressione", desc: "Compressione prospettica tra le figure e i massi ciclopici di granito dell'Adamello." },
      { step: "02", shotId: "SHOT-05", title: "Volo a pelo d'erba sulla Cresta", type: "Drone DJI Mini 5 Pro 4K 60p", desc: "Il drone segue i passi sulla cresta a 1 metro da terra per poi tuffarsi nel baratro." },
      { step: "03", shotId: "REF-04", title: "Occhi nel Vento: Dettaglio Psicologico", type: "135mm F/5.6 Extreme Close-Up", desc: "Dettaglio ravvicinato dello sguardo mentre il vento muove i capelli di Sabrina." },
      { step: "04", shotId: "SHOT-03", title: "Allontanamento nella Nebbia", type: "2x (48mm) f/1.78 OTS", desc: "Le figure che svaniscono gradualmente nella foschia mentre scende la sera." }
    ],
    laoumMusic: {
      tempo: "76 BPM",
      key: "C Minore / Eb Maggiore",
      instruments: "Osmose (pad orchestrali dinamici che crescono d'intensità) + Korg Minilogue XD (arpeggi veloci brillanti) + Moog Subsequent 37 (basso potente cinematografico)"
    }
  },
  {
    id: "film-05",
    title: "La Notte di Clusone: Il Silenzio del Fanzago",
    duration: "2 min 00 sec",
    locations: ["Clusone centro storico", "Rovetta", "Piazza dell'Orologio"],
    cast: "Sabrina (in giacca chiara nella notte)",
    mood: "Neo-Noir, mistero, thriller psicologico",
    visualStyle: "Estetica The Batman / Fincher / Nolan. Neri densi, ciottoli bagnati riflettenti e lanterne calde al sodio.",
    synopsis: "Nella notte silenziosa di Clusone, Sabrina cammina da sola tra i vicoli storici e sotto le arcate in pietra. L'orologio astronomico batte i rintocchi della mezzanotte. Qualcuno la sta osservando dalle finestre oscurate.",
    idealTimeWeather: "Notturna piena dopo una pioggia leggera (asfalto bagnato per riflessi speculari).",
    gearUsed: ["iPhone 16 Pro (Normal SDR 4K 24fps a mano libera OIS)", "Solo ottiche integrate 0.5x / 1x / 2x"],
    storyboardSequence: [
      { step: "01", shotId: "CLUSONE-01", title: "L'Arco di Pietra e la Fuga Notturna", type: "0.5x (13mm) f/2.2 Normal SDR", desc: "Sabrina entra nell'inquadratura attraverso l'arcata medievale in silhouette." },
      { step: "02", shotId: "CLUSONE-02", title: "Riflesso sui Ciottoli Bagnati", type: "28mm F/4.0 Camera a 20cm da terra", desc: "Inquadratura rasoterra che segue i passi mentre i lampioni si riflettono nell'acqua." },
      { step: "03", shotId: "REF-03", title: "Sosta alla Porta Scura: Il Sospetto", type: "2x (48mm) f/1.78 Rembrandt Sidelight", desc: "Sabrina si ferma vicino al portone, la luce laterale illumina solo metà del suo volto." },
      { step: "04", shotId: "REF-02", title: "La Mano sul Portone o sull'Interruttore", type: "100mm F/5.6 Macro Insert", desc: "Dettaglio delle dita che cercano l'interruttore nella penombra prima del nero finale." }
    ],
    laoumMusic: {
      tempo: "62 BPM (Lento e galleggiante)",
      key: "G Minore (Sol Minore)",
      instruments: "Roland Juno-X (pad arioso con riverbero a cattedrale) + Osmose (note di pianoforte sintetico con aftertouch polifonico) + Moog Subsequent 37 (drone ipnotico a 49Hz) + rintocchi campionati con EP-133 K.O. II"
    }
  }
];
