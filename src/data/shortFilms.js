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
    gearUsed: ["Sony a6700 con 11mm F1.8 & 56mm F1.4", "DJI Mini 5 Pro con ND16", "Filtro Polarizzatore circolare"],
    storyboardSequence: [
      { step: "01", shotId: "SB-01", title: "Scale Contrast della Parete Nord", type: "Sony 11mm F/8 Extreme Wide", desc: "Sabrina minuscola sul crinale roccioso, la parete della Presolana incombe sopra di lei." },
      { step: "02", shotId: "SB-09", title: "Reveal Aereo sul Mare di Nubi", type: "Drone DJI Mini 5 Pro 4K 60p", desc: "Il drone supera la cresta a quota 1700m mostrando il tappeto di nubi dorate all'orizzonte." },
      { step: "03", shotId: "SB-11", title: "Primo Piano di Sabrina in Controluce", type: "Sony 56mm F/1.8 Medium Close", desc: "La luce dorata del primo raggio di sole accende il profilo e il respiro nell'aria fredda." },
      { step: "04", shotId: "SB-08", title: "Top-Down Zenitale sui Tornanti", type: "Drone 90° Nadir Yaw", desc: "La strada deserta del passo che serpeggia come una scultura geometrica tra i larici." }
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
    gearUsed: ["Sony a6700 con 18-50mm F2.8 & 30mm F1.4", "DJI Mini 5 Pro (ActiveTrack & Cine Mode)", "Treppiede in carbonio leggero"],
    storyboardSequence: [
      { step: "01", shotId: "SB-06", title: "OTS Teso sulla Strada Serbante", type: "Sony 30mm F/2.0 Over-the-Shoulder", desc: "Inquadratura da dietro la spalla mentre si osserva la curva cieca nella nebbia." },
      { step: "02", shotId: "SB-08", title: "Geometria Aerea dei Tornanti del Vivione", type: "Drone DJI 4K 60p Converted 24p", desc: "Movimento verticale lento a 90° che inquadra la serpentina tra gli abeti secolari." },
      { step: "03", shotId: "SB-07", title: "Insert Macro sulla Ghiera dell'Obiettivo", type: "Sony 18-50mm @ 50mm Close Focus", desc: "Le dita che ruotano la ghiera di messa a fuoco con precisione millimetrica." },
      { step: "04", shotId: "SB-04", title: "Vertigine delle Pareti Rocciose", type: "Sony 18mm Low Angle", desc: "Inquadratura dal basso verso l'alto con convergenza prospettica a un punto di fuga." }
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
    gearUsed: ["Sony a6700 con 11mm F1.8 & 18-50mm F2.8", "Filtro ND8 + Black Mist 1/8", "Custodia antipioggia per spruzzi d'acqua"],
    storyboardSequence: [
      { step: "01", shotId: "SB-03", title: "Parete Ciclopica e Raggio di Luce", type: "Sony 11mm F/4.0 Vertical Shaft", desc: "La gola che sale verticalmente con la luce che rimbalza sull'acqua smeraldo." },
      { step: "02", shotId: "SB-05", title: "Slow Creep dentro il Ponte di Pietra", type: "Sony 18mm Gimbal Tracking", desc: "Avanzamento a filo d'acqua attraverso l'arcata antica coperta di muschio." },
      { step: "03", shotId: "SB-10", title: "Riflesso Speculare della Corrente", type: "Sony 50mm 120fps Slow Motion", desc: "Super slow motion 20% delle gocce d'acqua che si infrangono sui sassi levigati." }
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
    gearUsed: ["Sony a6700 con 56mm F1.4 & 11mm F1.8", "DJI Mini 5 Pro (Tracking aereo 4K 60fps)", "Microfono direzionale con antivento deadcat"],
    storyboardSequence: [
      { step: "01", shotId: "SB-02", title: "Silhouette contro il Monolite di Roccia", type: "Sony 56mm F/2.8 Compressione", desc: "Compressione prospettica tra le figure e i massi ciclopici di granito dell'Adamello." },
      { step: "02", shotId: "SB-09", title: "Volo a pelo d'erba sulla Cresta", type: "Drone DJI Mini 5 Pro 4K 60p", desc: "Il drone segue i passi sulla cresta a 1 metro da terra per poi tuffarsi nel baratro." },
      { step: "03", shotId: "SB-12", title: "Sguardo verso la Valle Lontana", type: "Sony 56mm F/1.4 Bokeh", desc: "Primo piano di profilo con le montagne sfocate e la luce calda negli occhi." },
      { step: "04", shotId: "SB-06", title: "Allontanamento nella Nebbia", type: "Sony 11mm Statico", desc: "Le figure che svaniscono gradualmente nella foschia mentre scende la sera." }
    ],
    laoumMusic: {
      tempo: "76 BPM",
      key: "C Minore / Eb Maggiore",
      instruments: "Osmose (pad orchestrali dinamici che crescono d'intensità) + Korg Minilogue XD (arpeggi veloci brillanti) + Moog Subsequent 37 (basso potente cinematografico)"
    }
  },
  {
    id: "film-05",
    title: "La Quiete delle Acque Scure",
    duration: "2 min 00 sec",
    locations: ["Lago d'Idro (Anfo / Baitoni)", "Lago di Garda Nord (Riva / Ponale)"],
    cast: "Sabrina (Sola sul pontile o lungo la falesia)",
    mood: "Intimo, malinconico, contemplativo",
    visualStyle: "Estetica Blade Runner 2049 (Scene d'acqua) e The Batman. Palette fredda ciano-blu petrolio con lampi dorati sull'acqua.",
    synopsis: "All'alba sul lago d'Idro, quando le acque sono ancora ferme come uno specchio d'inchiostro. I riflessi delle montagne scure toccano la riva. Una riflessione sulla quiete che solo i grandi specchi d'acqua montani sanno donare.",
    idealTimeWeather: "Ora Blu mattutina (30 minuti prima dell'alba). Assenza totale di vento per specchio d'acqua piatto.",
    gearUsed: ["Sony a6700 con Sigma 30mm F1.4 & Sony 11mm", "DJI Mini 5 Pro per volo a fil d'acqua", "Filtro Black Mist 1/8 per luci morbide"],
    storyboardSequence: [
      { step: "01", shotId: "SB-10", title: "Drone Skimming a 1 Metro dal Lago", type: "Drone 4K 60p Velocità costante", desc: "Volo radente a pelo d'acqua che punta verso il pontile di legno isolato." },
      { step: "02", shotId: "SB-11", title: "Sabrina Seduta sul Bordo del Pontile", type: "Sony 30mm F/1.4 Luce Blu", desc: "La figura raccolta sul pontile, riflessa nell'acqua immobile." },
      { step: "03", shotId: "SB-05", title: "Dettaglio dell'Acqua che Infrange la Riva", type: "Sony 50mm 120fps Macro", desc: "Il cerchio concentrico dell'acqua in slow motion quando cade una goccia." },
      { step: "04", shotId: "SB-01", title: "Campi Lunghissimo del Lago tra i Monti", type: "Sony 11mm Extreme Wide", desc: "Il fiordo alpino dell'Idro che si estende a perdita d'occhio verso il Trentino." }
    ],
    laoumMusic: {
      tempo: "62 BPM (Lento e galleggiante)",
      key: "G Minore (Sol Minore)",
      instruments: "Roland Juno-X (pad arioso con riverbero a cattedrale) + Osmose (note di pianoforte sintetico con aftertouch polifonico) + Moog Subsequent 37 (drone ipnotico a 49Hz) + TouchDesigner (controllo visivo dello spettro audio)"
    }
  }
];
