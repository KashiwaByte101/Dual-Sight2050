
type TrackType = 'NORMAL' | 'BOSS' | 'CHASE' | 'INTRO';

export class AudioController {
  private ctx: AudioContext | null = null;
  private bgmNodes: AudioNode[] = [];
  private isBgmPlaying: boolean = false;
  private currentTrack: TrackType = 'NORMAL';
  
  // Sequencer State
  private nextNoteTime: number = 0;
  private current16thNote: number = 0;
  private tempo: number = 128;
  private lookahead: number = 25.0; // ms
  private scheduleAheadTime: number = 0.1; // s
  private timerID: number | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    
    if (!this.ctx) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.ctx = new AudioContextClass();
      } catch (e) {
        console.warn('Web Audio API not supported');
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(e => console.warn(e));
    }
    return this.ctx;
  }

  // ==========================================
  // SEQUENCER LOGIC
  // ==========================================
  
  startIntroBGM() {
    if (this.currentTrack === 'INTRO' && this.isBgmPlaying) return;
    this.currentTrack = 'INTRO';
    this.tempo = 100; // Slower, more atmospheric
    this.startSequencer();
  }

  startBGM() {
    if (this.currentTrack === 'NORMAL' && this.isBgmPlaying) return;
    this.currentTrack = 'NORMAL';
    this.tempo = 128;
    this.startSequencer();
  }

  startBossBGM() {
    if (this.currentTrack === 'BOSS' && this.isBgmPlaying) return;
    this.currentTrack = 'BOSS';
    this.tempo = 150; // Faster for boss battle
    this.startSequencer();
  }

  startChaseBGM() {
    if (this.currentTrack === 'CHASE' && this.isBgmPlaying) return;
    this.currentTrack = 'CHASE';
    this.tempo = 142; // Urgent driving tempo
    this.startSequencer();
  }

  private startSequencer() {
    const ctx = this.getContext();
    if (!ctx) return;

    if (!this.isBgmPlaying) {
      this.isBgmPlaying = true;
      this.nextNoteTime = ctx.currentTime;
      this.current16thNote = 0;
      this.scheduler();
    }
  }

  stopBGM() {
    this.isBgmPlaying = false;
    if (this.timerID !== null) {
      window.clearTimeout(this.timerID);
      this.timerID = null;
    }
  }

  private scheduler() {
    if (!this.isBgmPlaying || !this.ctx) return;

    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.scheduleNote(this.current16thNote, this.nextNoteTime);
      this.nextNote();
    }

    this.timerID = window.setTimeout(() => this.scheduler(), this.lookahead);
  }

  private nextNote() {
    const secondsPerBeat = 60.0 / this.tempo;
    this.nextNoteTime += 0.25 * secondsPerBeat;
    this.current16thNote++;
    if (this.current16thNote === 16) {
      this.current16thNote = 0;
    }
  }

  private scheduleNote(beatNumber: number, time: number) {
    if (this.currentTrack === 'BOSS') {
      this.scheduleBossNote(beatNumber, time);
    } else if (this.currentTrack === 'CHASE') {
      this.scheduleChaseNote(beatNumber, time);
    } else if (this.currentTrack === 'INTRO') {
      this.scheduleIntroNote(beatNumber, time);
    } else {
      this.scheduleNormalNote(beatNumber, time);
    }
  }

  // --- INTRO TRACK (Atmospheric) ---
  private scheduleIntroNote(beatNumber: number, time: number) {
    // Slow, pulsing bass
    if (beatNumber % 8 === 0) {
      this.playBass(time, 30.87, 'sine', 0.2);
    }

    // Ethereal pads
    if (beatNumber === 0) {
        this.playArp(time, 220, 'triangle');
    }
    if (beatNumber === 4) {
        this.playArp(time, 277, 'triangle');
    }
  }

  // --- NORMAL TRACK (Cyberpunk House) ---
  private scheduleNormalNote(beatNumber: number, time: number) {
    // Driving Kick (4-on-the-floor)
    if (beatNumber % 4 === 0) {
      this.playKick(time, 0.7);
    }

    // Urgent Hi-Hats (16ths, accented off-beats)
    if (beatNumber % 2 !== 0) {
      this.playHiHat(time, true); // Open/Accent on offbeats
    } else {
      this.playHiHat(time, false);
    }

    // Rolling Bass (E2 - Continuous 16ths)
    // Creates a sense of running
    this.playBass(time, 41.20, 'sawtooth', 0.4);

    // Panic Stabs (High pitch dissonant hits)
    // Hit on beat 1, then syncopated
    const stabPattern = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0];
    if (stabPattern[beatNumber]) {
       // High E flat / E natural trill effect or just dissonance
       const freq = beatNumber < 8 ? 1244.51 : 1318.51; // D#6 / E6
       this.playArp(time, freq, 'sawtooth'); 
    }
  }

  // --- CHASE TRACK (Thriller / Escape) ---
  private scheduleChaseNote(beatNumber: number, time: number) {
    // Driving Kick (4-on-the-floor)
    if (beatNumber % 4 === 0) {
      this.playKick(time, 0.7);
    }

    // Urgent Hi-Hats (16ths, accented off-beats)
    if (beatNumber % 2 !== 0) {
      this.playHiHat(time, true); // Open/Accent on offbeats
    } else {
      this.playHiHat(time, false);
    }

    // Rolling Bass (E2 - Continuous 16ths)
    // Creates a sense of running
    this.playBass(time, 41.20, 'sawtooth', 0.4);

    // Panic Stabs (High pitch dissonant hits)
    // Hit on beat 1, then syncopated
    const stabPattern = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0];
    if (stabPattern[beatNumber]) {
       // High E flat / E natural trill effect or just dissonance
       const freq = beatNumber < 8 ? 1244.51 : 1318.51; // D#6 / E6
       this.playArp(time, freq, 'sawtooth'); 
    }
  }

  // --- BOSS TRACK (Aggressive Industrial) ---
  private scheduleBossNote(beatNumber: number, time: number) {
    // Heavy Distorted Kick (Every beat + syncopation)
    if (beatNumber % 4 === 0 || beatNumber === 14) {
      this.playKick(time, 0.9); // Louder
    }

    // Snare / Industrial Clang (On 5 and 13)
    if (beatNumber === 4 || beatNumber === 12) {
      this.playSnare(time);
    }

    // Fast Driving Bass (Octaves)
    // 16th note run: Low D, High D, Low D, High D...
    const bassFreq = beatNumber % 2 === 0 ? 36.71 : 73.42; // D1, D2
    this.playBass(time, bassFreq, 'sawtooth', 0.5);

    // Dissonant Arp (Diminished run)
    // D, F, G#, B
    const arpNotes = [
      587.33, 698.46, 830.61, 987.77,
      587.33, 698.46, 830.61, 987.77,
      1174.66, 0, 0, 0,
      0, 0, 987.77, 0
    ];
    
    if (arpNotes[beatNumber] > 0) {
       // Use sawtooth for harsher lead
       this.playArp(time, arpNotes[beatNumber], 'sawtooth');
    }
  }

  // --- INSTRUMENTS ---

  private playKick(time: number, vol: number = 0.8) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.frequency.setValueAtTime(150, time); // Lowered for less punch, more body
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.15);
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.15);
  }

  private playSnare(time: number) {
    const ctx = this.ctx!;
    const bufferSize = ctx.sampleRate * 0.1; 
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1000;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(time);
  }

  private playHiHat(time: number, open: boolean) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'square';
    osc.frequency.value = 800 + Math.random() * 200;
    filter.type = 'highpass';
    filter.frequency.value = 8000;

    const length = open ? 0.1 : 0.03;
    gain.gain.setValueAtTime(open ? 0.15 : 0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + length);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + length);
  }

  private playBass(time: number, freq: number, type: OscillatorType = 'sawtooth', vol: number = 0.3) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, time);
    filter.frequency.exponentialRampToValueAtTime(800, time + 0.05);
    filter.frequency.exponentialRampToValueAtTime(300, time + 0.2);

    gain.gain.setValueAtTime(vol * 0.8, time);
    gain.gain.linearRampToValueAtTime(0, time + 0.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.2);
  }

  private playArp(time: number, freq: number, type: OscillatorType = 'square') {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.1);
  }

  // ==========================================
  // MALE SFX (Organic, Visceral)
  // ==========================================

  playMutation() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const carrier = ctx.createOscillator();
    const modulator = ctx.createOscillator();
    const modGain = ctx.createGain();
    const mainGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    modulator.frequency.value = 40;
    modGain.gain.value = 100;

    carrier.type = 'triangle';
    carrier.frequency.setValueAtTime(150, t);
    carrier.frequency.linearRampToValueAtTime(400, t + 0.4);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.linearRampToValueAtTime(2000, t + 0.4);

    mainGain.gain.setValueAtTime(0.2, t);
    mainGain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);

    modulator.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(filter);
    filter.connect(mainGain);
    mainGain.connect(ctx.destination);

    modulator.start(t);
    carrier.start(t);
    modulator.stop(t + 0.4);
    carrier.stop(t + 0.4);
  }

  playAdaptation() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    
    const bufferSize = ctx.sampleRate * 0.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 5;
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(1200, t + 0.3);
    filter.frequency.exponentialRampToValueAtTime(400, t + 0.5);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.linearRampToValueAtTime(0, t + 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(t);
  }

  playCompensation() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'square';
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.exponentialRampToValueAtTime(10, t + 0.3);

    filter.type = 'lowpass';
    filter.frequency.value = 300;

    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.3);
  }

  // ==========================================
  // FEMALE SFX (Digital, Precise)
  // ==========================================

  playTargetLock() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const createBeep = (time: number, freq: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.08);
    };

    createBeep(t, 1200);
    createBeep(t + 0.1, 1200);
    createBeep(t + 0.2, 2000); 
  }

  playAnalysis() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    
    for (let i = 0; i < 10; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = 800 + Math.random() * 2000;
      
      const start = t + (i * 0.03);
      const dur = 0.02;

      gain.gain.setValueAtTime(0.03, start);
      gain.gain.linearRampToValueAtTime(0, start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    }
  }

  playOptimization() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const playTone = (freq: number, delay: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + delay);
      
      gain.gain.setValueAtTime(0, t + delay);
      gain.gain.linearRampToValueAtTime(0.1, t + delay + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + delay);
      osc.stop(t + delay + 0.6);
    };

    playTone(440, 0);
    playTone(554.37, 0.1);
    playTone(659.25, 0.2);
  }
  
  playClick() {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.05);
    
    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  }
}

export const audioController = new AudioController();
