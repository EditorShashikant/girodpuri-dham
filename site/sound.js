// Most sounds are synthesised here: mandar and jhanjh, bells, tanpura, footsteps, evening air. The Satnam chant (music/bgm.mp3) is a recording that loops.
// To use your own recordings, put bgm.mp3 and panthi.mp3 in a music folder and list them here: ['bgm', 'panthi'].
const RECORDINGS = ['bgm'];
// The chant repeats on the beat between these two seconds; the file runs a little past both ends. Use null for a recording that should loop whole.
const LOOP = { bgm: [.25, 26.943923] }, CHANT = .36;
export class Sound {
  constructor() { this.on = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.c = new C(), o = this.out = c.createGain(); o.gain.value = this.on ? .8 : 0;
    const lim = c.createDynamicsCompressor(); o.connect(lim).connect(c.destination);
    const n = c.sampleRate * 3.6, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .4; this.rev.connect(rg).connect(o);
    this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = this.nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const w = c.createBufferSource(); w.buffer = this.nb; w.loop = true; const wf = c.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 300; this.air = c.createGain(); this.air.gain.value = .05; w.connect(wf).connect(this.air).connect(o); w.start();
    this.dr = c.createGain(); this.dr.gain.value = .12; this.dr.connect(o); this.dr.connect(this.rev);
    let i = 0; const notes = [98, 130.8, 130.8, 65.4]; const pl = () => { if (c.state === 'running') this.pluck(notes[i++ % 4]); this.t1 = setTimeout(pl, 1150); }; pl();
    const bird = () => { if (c.state === 'running' && !this.inside) this.night ? this.cricket() : this.chirp(); setTimeout(bird, 2200 + Math.random() * 6000); }; setTimeout(bird, 1500);
  }
  // recorded voices: one mp3 per speaker, voices.json says where every line sits. Silent until "ready" is true there
  async loadVoices() {
    if (this.V || !this.c) return; this.V = {}; let j; try { j = await (await fetch('voices.json')).json(); } catch { return; } if (!j.ready) return;
    this.vg = this.c.createGain(); this.vg.gain.value = 1.15; this.vg.connect(this.out); const r = this.c.createGain(); r.gain.value = .12; this.vg.connect(r).connect(this.rev);
    const one = async n => { try { const q = await fetch(`voices/${n}.mp3`); if (q.ok) this.V[n] = { buf: await this.c.decodeAudioData(await q.arrayBuffer()), cues: j.voices[n].cues, g: j.voices[n].g || 1 }; } catch { /* that speaker stays silent */ } }; const all = Object.keys(j.voices), first = all.filter(n => !n.startsWith('story')); await Promise.all(first.map(one)); for (const n of all) if (!this.V[n]) await one(n);
  }
  // say one line; who is a list of speakers to choose from. Returns its length in seconds, or 0
  line(cue, who, v = 1, at = 0, main = false) {
    const c = this.c, ok = who.filter(n => this.V?.[n]?.cues[cue]); if (!c || !ok.length) return 0; const x = this.V[ok[Math.random() * ok.length | 0]]; v *= x.g; const [a, b] = x.cues[cue], t = c.currentTime + at, s = c.createBufferSource(), g = c.createGain(); if (main) this.hushVoice(); s.buffer = x.buf; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03); g.gain.setValueAtTime(v, t + b - a - .05); g.gain.linearRampToValueAtTime(0, t + b - a); s.connect(g).connect(this.vg); s.start(t, a, b - a + .02); if (main) { this.now = { s, g }; this.duckTill = t + b - a; } return b - a;
  }
  hushVoice() { const n = this.now; this.now = null; this.duckTill = 0; if (n) { const t = this.c.currentTime; n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, .05); try { n.s.stop(t + .3); } catch { /* already ended */ } } }
  crowd() { ['bhandari', 'woman1', 'man1', 'man2', 'boy'].forEach((n, i) => this.line('jai', [n], n === 'bhandari' ? 1.1 : .75, n === 'bhandari' ? 0 : 2.2 + i * .04)); }
  hum(on) { if (!this.c) return; if (!this.hg) { const c = this.c, o = c.createOscillator(), l = c.createBiquadFilter(); this.hg = c.createGain(); this.hg.gain.value = 0; o.type = 'sawtooth'; o.frequency.value = 58; l.type = 'lowpass'; l.frequency.value = 190; o.connect(l).connect(this.hg).connect(this.out); o.start(); } this.hg.gain.setTargetAtTime(on ? .09 : 0, this.c.currentTime, .3); }
  mute(v) { this.on = !v; if (this.c) this.out.gain.setTargetAtTime(v ? 0 : .8, this.c.currentTime, .1); }
  place(inside) { if (this.c && this.inside !== inside) { this.inside = inside; const t = this.c.currentTime; this.air.gain.setTargetAtTime(inside ? .02 : .055, t, 1); this.dr.gain.setTargetAtTime(this.M?.bgm ? 0 : inside ? .34 : .1, t, 1.5); } }
  env(g, a, peak, d, at) { g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(peak, at + a); g.gain.exponentialRampToValueAtTime(.0001, at + a + d); }
  pluck(f) {
    const c = this.c, t = c.currentTime, o = c.createOscillator(), l = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = f; l.type = 'bandpass'; l.Q.value = 2.5; l.frequency.setValueAtTime(f * 9, t); l.frequency.exponentialRampToValueAtTime(f * 3, t + 3); this.env(g, .03, .9, 4, t); o.connect(l).connect(g).connect(this.dr); o.start(t); o.stop(t + 4.2);
  }
  bell(f = 415, v = .3, d = 5, at = 0) {
    if (!this.c) return; const c = this.c, t = c.currentTime + at; [[.5, .5, 1.2], [1, 1, 1], [1.19, .55, .8], [1.56, .4, .6], [2, .55, .55], [2.66, .35, .35], [3.01, .3, .3], [4.17, .22, .18], [5.43, .14, .1]].forEach(([r, a, k]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * r * (1 + (Math.random() - .5) * .002); this.env(g, .003, v * a * .4, d * k, t); o.connect(g); g.connect(this.out); g.connect(this.rev); o.start(t); o.stop(t + d * k + .1); });
  }
  hiss(f, q, v, d, at = 0, type = 'bandpass', rev = true) { if (!this.c) return; const c = this.c, t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; b.type = type; b.frequency.value = f; b.Q.value = q; this.env(g, .004, v, d, t); s.connect(b).connect(g).connect(this.out); if (rev) g.connect(this.rev); s.start(t, Math.random()); s.stop(t + d + .1); }
  // one footstep: heel then toe. k is how hard the foot comes down
  step(on = 'earth', k = 1) {
    const v = 2.1 * k * (.85 + Math.random() * .3), p = .92 + Math.random() * .16;
    if (on === 'stone') { this.hiss(1500 * p, 1.1, .2 * v, .05); this.hiss(170 * p, .9, .3 * v, .09, 0, 'lowpass', false); this.hiss(2300 * p, 1, .08 * v, .04, .07); }
    else if (on === 'brick') { this.hiss(950 * p, .9, .2 * v, .06, 0, 'bandpass', false); this.hiss(190 * p, .9, .3 * v, .09, 0, 'lowpass', false); this.hiss(1500 * p, .9, .08 * v, .05, .07, 'bandpass', false); }
    else { this.hiss(330 * p, .7, .34 * v, .11, 0, 'lowpass', false); this.hiss(2600 * p, .5, .06 * v, .1, .015, 'bandpass', false); this.hiss(3200 * p, .5, .035 * v, .08, .08, 'bandpass', false); }
  }
  leap() { this.hiss(420, .7, .4, .16, 0, 'lowpass', false); this.hiss(1500, .6, .2, .3, .03, 'bandpass', false); }                  // push off, and cloth in the air
  land(on) { this.step(on, 1.25); this.hiss(110, .7, .5, .16, 0, 'lowpass', false); this.hiss(2200, .6, .05, .16, .03, 'bandpass', false); }
  blip(f, v, d, at = 0) { if (!this.c) return; const c = this.c, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 1.25, t); o.frequency.exponentialRampToValueAtTime(f, t + .03); this.env(g, .003, v, d, t); o.connect(g).connect(this.out); o.start(t); o.stop(t + d + .05); }
  tap() { this.blip(620, .16, .07); }                                             // any button
  pick() { this.blip(784, .16, .16); this.blip(1175, .13, .3, .08); }             // doing something in the dham
  tick() { this.blip(659, .14, .16); this.blip(988, .14, .35, .1); }              // a practice step done
  cricket() { const c = this.c, t = c.currentTime; for (let i = 0; i < 9; i++) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 4300; this.env(g, .006, .011, .03, t + i * .062); o.connect(g).connect(this.out); o.start(t + i * .062); o.stop(t + i * .062 + .05); } }
  match() { this.hiss(3800, .6, .16, .5); this.hiss(900, .5, .1, .8, .15); }
  rustle() { this.hiss(5200, .7, .07, .35); this.hiss(2600, .7, .05, .3, .5); }
  boom() { if (this.c) { this.hiss(130, .7, .16, .9, .2, 'lowpass'); this.hiss(3200, .5, .025, .8, .45); } }
  splash() { this.hiss(1300, 1.4, .1, .22, .3); }
  water(v) { if (!this.c || Math.abs(v - (this.wv ?? 0)) < .02) return; this.wv = v; if (!this.wg) { const c = this.c, s = c.createBufferSource(), f = c.createBiquadFilter(), l = c.createOscillator(), lg = c.createGain(); this.wg = c.createGain(); this.wg.gain.value = 0; s.buffer = this.nb; s.loop = true; f.type = 'bandpass'; f.frequency.value = 520; f.Q.value = .6; l.frequency.value = .23; lg.gain.value = 210; l.connect(lg).connect(f.frequency); s.connect(f).connect(this.wg).connect(this.out); s.start(); l.start(); } this.wg.gain.setTargetAtTime(v * .16, this.c.currentTime, .6); }
  moo(p = 1) { if (!this.c) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(112 * p, t); o.frequency.linearRampToValueAtTime(158 * p, t + .5); o.frequency.linearRampToValueAtTime(104 * p, t + 1.5); f.type = 'lowpass'; f.frequency.setValueAtTime(260 * p, t); f.frequency.linearRampToValueAtTime(760 * p, t + .55); f.frequency.linearRampToValueAtTime(300 * p, t + 1.5); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.2, t + .25); g.gain.setValueAtTime(.2, t + 1); g.gain.exponentialRampToValueAtTime(.0001, t + 1.6); o.connect(f).connect(g).connect(this.out); o.start(t); o.stop(t + 1.7); }
  chirp() { const c = this.c, n = 2 + Math.random() * 4 | 0, f = 2600 + Math.random() * 1600, p = c.createStereoPanner?.(); if (p) { p.pan.value = Math.random() * 1.6 - .8; p.connect(this.out); } for (let i = 0; i < n; i++) { const t = c.currentTime + i * .13, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.35, t + .07); this.env(g, .01, .018, .07, t); o.connect(g).connect(p || this.out); o.start(t); o.stop(t + .12); } }
  shankh() {
    if (!this.c) return; const c = this.c, t = c.currentTime, g = c.createGain(), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(400, t); l.frequency.linearRampToValueAtTime(1500, t + 1.2); l.frequency.linearRampToValueAtTime(700, t + 4.4); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.2, t + .6); g.gain.setValueAtTime(.2, t + 3.3); g.gain.exponentialRampToValueAtTime(.0001, t + 4.7);
    const lf = c.createOscillator(), lg = c.createGain(); lf.frequency.value = 5.2; lg.gain.value = 3; lf.connect(lg); lf.start(t); lf.stop(t + 5);
    for (const [r, a, y] of [[1, 1, 'sawtooth'], [2.003, .3, 'sine'], [1.004, .5, 'triangle']]) { const o = c.createOscillator(), k = c.createGain(); o.type = y; k.gain.value = a; o.frequency.setValueAtTime(205 * r, t); o.frequency.exponentialRampToValueAtTime(311 * r, t + .7); o.frequency.setValueAtTime(311 * r, t + 3.2); o.frequency.exponentialRampToValueAtTime(262 * r, t + 4.6); lg.connect(o.frequency); o.connect(k).connect(l); o.start(t); o.stop(t + 4.9); }
    l.connect(g); g.connect(this.out); g.connect(this.rev);
  }
  thump() { if (!this.c) return; this.drum(80, .5); this.hiss(900, .8, .16, .09); this.bell(784, .12, 2.500, .12); }
  clap() { this.hiss(1500, .9, .3, .07); this.hiss(2400, .8, .16, .05, .012); }
  async loadMusic() { if (this.M || !this.c) return; this.M = {}; for (const n of RECORDINGS) try { const q = await fetch(`music/${n}.mp3`); if (!q.ok) continue; const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = await this.c.decodeAudioData(await q.arrayBuffer()); s.loop = true; const L = LOOP[n]; if (L) { s.loopStart = L[0]; s.loopEnd = L[1]; } g.gain.value = 0; s.connect(g).connect(this.out); s.start(0, L ? L[0] : 0); this.M[n] = g; if (n === 'bgm') this.dr.gain.setTargetAtTime(0, this.c.currentTime, 1); } catch { /* the simple instruments keep playing */ } }
  // The chant: silent while you meditate, full in the dham, silent beside the Panthi drums (near = 0 to 1), low while someone speaks
  chant(near, rite, still) {
    const g = this.M?.bgm; if (!g) return; const t = this.c.currentTime, k = still ? 0 : rite ? 1 : 1 - Math.min(1, Math.max(0, (near - .3) / .35)), v = CHANT * k * (this.duckTill > t ? .35 : 1);
    if (Math.abs(v - (this.cv ?? -1)) > .004) { this.cv = v; g.gain.setTargetAtTime(v, t, v < (this.cl ?? 0) ? .25 : 1.2); this.cl = v; }
  }
  // Panthi: mandar strokes, jhanjh and a reed line, tied to the dancers' steps
  panthi(v, beat) {
    if (this.c && this.duckTill > this.c.currentTime) v *= .45;                 // softer while someone is speaking
    if (!this.c) return; if (this.M?.panthi) { this.M.panthi.gain.setTargetAtTime(v * v, this.c.currentTime, .3); return; }
    const k = Math.floor(beat * 4); if (k === this.pk) return; this.pk = k; if (v < .04 || document.hidden) return; const i = k % 16, q = v * v;
    if ([0, 6, 8, 11, 14].includes(i)) this.drum(i === 0 || i === 8 ? 72 : 96, .46 * q); if ([3, 4, 7, 12, 13, 15].includes(i)) this.drum(188, .17 * q); if (i % 4 === 0) { this.hiss(7200, 6, .1 * q, .24); this.hiss(1500, .9, .1 * q, .07); } else if (i % 2 === 0) this.hiss(7800, 7, .045 * q, .07);
    if (i % 4 === 0) { const n = [0, 2, 4, 2, 0, -3, 0, 0, 4, 5, 7, 5, 4, 2, 0, 0][(k >> 2) % 16]; this.reed(233 * Math.pow(2, n / 12), .05 * q, .46); }
  }
  reed(f, v, d) { const c = this.c, t = c.currentTime, l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.frequency.value = 1500; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .07); g.gain.setValueAtTime(v, t + d - .1); g.gain.linearRampToValueAtTime(.0001, t + d + .08); for (const k of [1, 1.004, 2]) { const o = c.createOscillator(); o.type = k === 2 ? 'square' : 'sawtooth'; o.frequency.value = f * k; const a = c.createGain(); a.gain.value = k === 2 ? .15 : .5; o.connect(a).connect(l); o.start(t); o.stop(t + d + .1); } l.connect(g); g.connect(this.out); g.connect(this.rev); }
  drum(f, v) { const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + .09); this.env(g, .004, v, .42, t); o.connect(g).connect(this.out); g.connect(this.rev); o.start(t); o.stop(t + .5); }
}
