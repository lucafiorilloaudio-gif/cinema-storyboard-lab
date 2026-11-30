// Cinematic Web Audio API Generative Synthesizer Engine
// Emulates Laoum Studio hardware: Osmose (MPE), Moog Subsequent 37, Roland Juno-X

class CinematicAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.analyser = null;
    this.isPlaying = false;
    this.activeMood = 'dune';
    this.activeNodes = [];
    this.clockInterval = null;
    this.volume = 0.75;
  }

  // Ensure AudioContext is initialized on user click/interaction
  initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Master Limiter / Compressor to avoid any clipping and give warm glue
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(10, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.2, this.ctx.currentTime);

      // Realtime Analyser for visualizer
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.82;

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

      // Routing: Synth Voice -> Master Gain -> Compressor -> Analyser -> Speakers
      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  // Helper to create saturation curve
  makeDistortionCurve(amount = 20) {
    const k = amount;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  // Helper to generate filtered noise buffer (wind / textures)
  createNoiseBuffer() {
    if (!this.ctx) return null;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02; // Pink noise approximation
      lastOut = output[i];
      output[i] *= 3.5;
    }
    return buffer;
  }

  // Stop active synth nodes smoothly
  stopActiveVoice() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }

    if (this.activeNodes.length > 0 && this.ctx) {
      const now = this.ctx.currentTime;
      this.activeNodes.forEach(item => {
        try {
          if (item.gainNode) {
            item.gainNode.gain.cancelScheduledValues(now);
            item.gainNode.gain.setValueAtTime(item.gainNode.gain.value, now);
            item.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
          }
          if (item.source) {
            item.source.stop(now + 0.15);
          }
        } catch {
          // Ignore already stopped nodes
        }
      });
      this.activeNodes = [];
    }
  }

  // --- MOOD 1: DUNE (Expressive E Osmose MPE + Desert Wind) ---
  buildDuneVoice() {
    const now = this.ctx.currentTime;
    const voiceGain = this.ctx.createGain();
    voiceGain.gain.setValueAtTime(0.001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.7, now + 0.4);
    voiceGain.connect(this.masterGain);

    // 1. Deep Sub-drone (C1 = 32.7Hz, tuned to 34.6Hz for Denis Villeneuve microtone)
    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(34.6, now);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.85, now);
    subOsc.connect(subGain);
    subGain.connect(voiceGain);
    subOsc.start(now);
    this.activeNodes.push({ source: subOsc, gainNode: subGain });

    // 2. Osmose MPE expressive chord: C2 (65.4Hz), G2 (98Hz), Eb3 (155.6Hz), Bb3 (233Hz)
    const frequencies = [65.4, 98.0, 155.6, 233.0];
    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      // MPE pitch bend subtle micro-drift
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.18 + idx * 0.05, now);
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(1.8 + idx * 0.7, now); // subtle Hz drift
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);

      // Filter per note
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380 + idx * 120, now);
      filter.Q.setValueAtTime(2.5, now);

      const noteGain = this.ctx.createGain();
      noteGain.gain.setValueAtTime(0.18 / frequencies.length, now);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(voiceGain);

      osc.start(now);
      this.activeNodes.push({ source: osc, gainNode: noteGain }, { source: lfo });
    });

    // 3. Desert Wind (Filtered Pink Noise)
    const noiseBuffer = this.createNoiseBuffer();
    if (noiseBuffer) {
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(420, now);
      bandpass.Q.setValueAtTime(1.8, now);

      // LFO sweeping the wind frequency
      const windLfo = this.ctx.createOscillator();
      windLfo.frequency.setValueAtTime(0.08, now);
      const windLfoGain = this.ctx.createGain();
      windLfoGain.gain.setValueAtTime(180, now);
      windLfo.connect(windLfoGain);
      windLfoGain.connect(bandpass.frequency);
      windLfo.start(now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12, now);

      noiseSource.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(voiceGain);

      noiseSource.start(now);
      this.activeNodes.push({ source: noiseSource, gainNode: noiseGain }, { source: windLfo });
    }
  }

  // --- MOOD 2: NOLAN (Moog Subsequent 37 24dB Ladder + Ticking Clock) ---
  buildNolanVoice() {
    const now = this.ctx.currentTime;
    const voiceGain = this.ctx.createGain();
    voiceGain.gain.setValueAtTime(0.001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.75, now + 0.3);
    voiceGain.connect(this.masterGain);

    // 1. Moog Subsequent 37 Raw Dual Oscillators
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55.0, now); // A1

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(55.3, now); // Detuned for fat phasing

    // Moog Ladder Filter Emulation (Cascaded 12dB filters for steep 24dB roll-off)
    const ladderFilter1 = this.ctx.createBiquadFilter();
    ladderFilter1.type = 'lowpass';
    ladderFilter1.frequency.setValueAtTime(180, now);
    ladderFilter1.Q.setValueAtTime(4.0, now);

    const ladderFilter2 = this.ctx.createBiquadFilter();
    ladderFilter2.type = 'lowpass';
    ladderFilter2.frequency.setValueAtTime(220, now);
    ladderFilter2.Q.setValueAtTime(2.0, now);

    // Slow Filter Drive Modulation (swelling tension)
    const filterLfo = this.ctx.createOscillator();
    filterLfo.frequency.setValueAtTime(0.15, now);
    const filterLfoGain = this.ctx.createGain();
    filterLfoGain.gain.setValueAtTime(90, now);
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(ladderFilter1.frequency);
    filterLfo.start(now);

    // Shaper Distortion (Moog MultiDrive)
    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.makeDistortionCurve(18);
    shaper.oversample = '4x';

    const moogGain = this.ctx.createGain();
    moogGain.gain.setValueAtTime(0.55, now);

    osc1.connect(ladderFilter1);
    osc2.connect(ladderFilter1);
    ladderFilter1.connect(ladderFilter2);
    ladderFilter2.connect(shaper);
    shaper.connect(moogGain);
    moogGain.connect(voiceGain);

    osc1.start(now);
    osc2.start(now);
    this.activeNodes.push(
      { source: osc1, gainNode: moogGain },
      { source: osc2 },
      { source: filterLfo }
    );

    // 2. High Overtone Drone (E2 - 82.4Hz)
    const brassOsc = this.ctx.createOscillator();
    brassOsc.type = 'sawtooth';
    brassOsc.frequency.setValueAtTime(82.4, now);
    const brassFilter = this.ctx.createBiquadFilter();
    brassFilter.type = 'lowpass';
    brassFilter.frequency.setValueAtTime(320, now);
    const brassGain = this.ctx.createGain();
    brassGain.gain.setValueAtTime(0.2, now);
    brassOsc.connect(brassFilter);
    brassFilter.connect(brassGain);
    brassGain.connect(voiceGain);
    brassOsc.start(now);
    this.activeNodes.push({ source: brassOsc, gainNode: brassGain });

    // 3. Nolan Ticking Clock Engine (Hans Zimmer Dunkirk / Interstellar style)
    const playTick = () => {
      if (!this.ctx || !this.isPlaying) return;
      const t = this.ctx.currentTime;

      // High crisp mechanical tick
      const tickOsc = this.ctx.createOscillator();
      tickOsc.type = 'triangle';
      tickOsc.frequency.setValueAtTime(1400, t);
      tickOsc.frequency.exponentialRampToValueAtTime(300, t + 0.03);

      const tickGain = this.ctx.createGain();
      tickGain.gain.setValueAtTime(0.25, t);
      tickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

      tickOsc.connect(tickGain);
      tickGain.connect(voiceGain);

      tickOsc.start(t);
      tickOsc.stop(t + 0.04);
    };

    // Trigger tick every 500ms (120 BPM)
    playTick();
    this.clockInterval = setInterval(playTick, 500);
  }

  // --- MOOD 3: BLADE RUNNER (Roland Juno-X Stereo Chorus + CS-80 Brass) ---
  buildBladeRunnerVoice() {
    const now = this.ctx.currentTime;
    const voiceGain = this.ctx.createGain();
    voiceGain.gain.setValueAtTime(0.001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.65, now + 0.5);
    voiceGain.connect(this.masterGain);

    // 1. Juno-X Triple Detuned Saw (A2=110Hz, E3=164.8Hz, A3=220Hz)
    const chordFreqs = [
      { freq: 110.0, detune: -7, type: 'sawtooth' },
      { freq: 110.0, detune: +7, type: 'sawtooth' },
      { freq: 164.81, detune: 0, type: 'sawtooth' }, // Perfect 5th
      { freq: 220.0, detune: -4, type: 'sawtooth' },
      { freq: 277.18, detune: +5, type: 'triangle' }, // C# major 3rd for majestic Vangelis glow
    ];

    chordFreqs.forEach((item) => {
      const osc = this.ctx.createOscillator();
      osc.type = item.type;
      osc.frequency.setValueAtTime(item.freq, now);
      osc.detune.setValueAtTime(item.detune, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, now);
      filter.Q.setValueAtTime(1.5, now);

      // Slow resonant filter sweep
      const sweep = this.ctx.createOscillator();
      sweep.frequency.setValueAtTime(0.12, now);
      const sweepGain = this.ctx.createGain();
      sweepGain.gain.setValueAtTime(220, now);
      sweep.connect(sweepGain);
      sweepGain.connect(filter.frequency);
      sweep.start(now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.14, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(voiceGain);

      osc.start(now);
      this.activeNodes.push({ source: osc, gainNode: gain }, { source: sweep });
    });

    // 2. Warm Feedback Delay (Space & Reverb illusion)
    const delay = this.ctx.createDelay();
    delay.delayTime.setValueAtTime(0.38, now);

    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.35, now);

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1200, now);

    voiceGain.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(this.masterGain);

    // 3. Sub-foundation
    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55.0, now);
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.4, now);
    subOsc.connect(subGain);
    subGain.connect(voiceGain);
    subOsc.start(now);
    this.activeNodes.push({ source: subOsc, gainNode: subGain });
  }

  // Public Play / Start method
  start(mood = 'dune') {
    this.initContext();
    this.isPlaying = true;
    this.activeMood = mood;
    this.stopActiveVoice();

    if (mood === 'dune') {
      this.buildDuneVoice();
    } else if (mood === 'nolan') {
      this.buildNolanVoice();
    } else if (mood === 'blade') {
      this.buildBladeRunnerVoice();
    }
  }

  // Switch mood seamlessly on the fly
  setMood(mood) {
    if (this.activeMood === mood) return;
    this.activeMood = mood;
    if (this.isPlaying) {
      this.start(mood);
    }
  }

  // Public Stop method
  stop() {
    this.isPlaying = false;
    this.stopActiveVoice();
  }

  // Get real frequency data for the UI canvas spectrum
  getFrequencyData(array) {
    if (this.analyser && this.isPlaying) {
      this.analyser.getByteFrequencyData(array);
    } else {
      array.fill(0);
    }
  }
}

// Singleton export
export const cinematicAudio = new CinematicAudioEngine();
