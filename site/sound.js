// Most sounds are synthesised here: mandar and jhanjh, bells, tanpura, footsteps, evening air. The quiet background music (music/bgm.mp3) is a recording that loops.
// To use your own recordings, put bgm.mp3 and panthi.mp3 in a music folder and list them here: ['bgm', 'panthi'].
// Songs made for the dham by Shashikant. Each has its place, is fetched when you come near and let go a while after you leave.
// loop: the file repeats on the beat between these two seconds and runs a little past both ends. No loop means it plays once.
const RECORDINGS = ['bgm'], LOOP = { bgm: [0.4, 49.23279] }, CHANT = .26;
const SONGS = { panthi: { v: .6, loop: [0.4, 115.33292] }, palo: { v: .55 }, gaddi: { v: .32, loop: [0.4, 61.299] }, jaitkham: { v: .36, loop: [0.4, 72.41146] }, dhyan: { v: .3, loop: [0.4, 103.65663] } };
// The singers' tempo drifts a little, so this is where every 8th beat of the Panthi song falls, in seconds from the start of its loop (248 beats).
const BEATS = [0.0, 3.709, 7.415, 11.118, 14.828, 18.55, 22.251, 25.961, 29.664, 33.381, 37.093, 40.831, 44.549, 48.268, 51.985, 55.709, 59.426, 63.141, 66.849, 70.559, 74.274, 77.982, 81.708, 85.404, 89.103, 92.796, 96.487, 100.183, 103.873, 107.559, 111.244, 114.933];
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
  // the voice of one day's reading: only that small file is fetched, and only when it is needed
  async day(id) {
    for (let i = 0; i < 30 && this.c && !this.vg; i++) await new Promise(f => setTimeout(f, 100)); if (!this.vg || this.V[id]) return;
    try { const q = await fetch(`voices/day/${id}.mp3`); if (!q.ok) return; const buf = await this.c.decodeAudioData(await q.arrayBuffer()); this.V[id] = { buf, cues: { [id]: [0, buf.duration] }, g: 1 }; } catch { /* read it silently */ }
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
  /* ---------- the songs ---------- */
  async song(n) {                                                               // fetch one song, once
    this.S ??= {}; let x = this.S[n]; if (!this.c) return; if (x) { x.used = this.c.currentTime; return; } x = this.S[n] = { used: this.c.currentTime, w: 0 };
    try { const q = await fetch(`music/${n}.mp3`); if (!q.ok) throw 0; x.buf = await this.c.decodeAudioData(await q.arrayBuffer()); x.g = this.c.createGain(); x.g.gain.value = 0; x.g.connect(this.out); if (SONGS[n].loop) this.play(n); } catch { x.bad = true; }
  }
  play(n) {
    const x = this.S[n], c = this.c, L = SONGS[n].loop, s = x.s = c.createBufferSource(); s.buffer = x.buf; if (L) { s.loop = true; [s.loopStart, s.loopEnd] = L; } s.connect(x.g); s.start(0, L ? L[0] : 0); x.at = c.currentTime; x.pos = 0; x.rate = 1; x.on = true;
    if (!L) s.onended = () => { x.on = false; };
  }
  drop(n) { const x = this.S[n]; if (!x) return; try { x.s?.stop(); } catch { /* not started */ } x.g?.disconnect(); delete this.S[n]; }
  // the palo song plays once, when the palo flies
  paloSong(wait = 0) { const go = () => { const x = this.S?.palo; if (!x?.buf) return; if (x.on) { x.s.onended = null; try { x.s.stop(); } catch { /* already over */ } } this.play('palo'); x.quit = false; }; clearTimeout(this.pt); this.pt = setTimeout(go, wait * 1000); }
  paloStop() { clearTimeout(this.pt); const x = this.S?.palo; if (x?.on) x.quit = true; }
  // how many beats of the Panthi song have gone by, for the dancers' feet; null when it is not playing
  get beat() {
    const x = this.S?.panthi, c = this.c; if (!x?.on || c.state !== 'running') return null; const L = SONGS.panthi.loop, len = L[1] - L[0], lag = c.outputLatency || c.baseLatency || 0;
    const p = Math.max(0, x.pos + (c.currentTime - lag - x.at) * x.rate), k = p % len; let i = 0; while (i < BEATS.length - 2 && BEATS[i + 1] <= k) i++; return Math.floor(p / len) * 248 + 8 * (i + (k - BEATS[i]) / (BEATS[i + 1] - BEATS[i]));
  }
  // the drummers push on: r is the speed of the song
  pace(r) { const x = this.S?.panthi; if (!x?.on || x.rate === r) return; const t = this.c.currentTime; x.pos += (t - x.at) * x.rate; x.at = t; x.rate = r; x.s.playbackRate.setValueAtTime(r, t); }
  // called every frame. near: how close the Panthi circle is (0 to 1); rite: the palo is going up; place: 'gaddi', 'jaitkham', 'dhyan' or ''
  music(near, rite, place, gaddi, beat) {
    const c = this.c; if (!c) return; const t = c.currentTime, S = this.S ??= {}, low = this.duckTill > t;
    if (near > .12) this.song('panthi'); if (rite) this.song('palo'); if (place) this.song(place); else if (gaddi > 0) this.song('gaddi');
    const has = n => S[n]?.on && !S[n].quit, sung = has('palo'), w = { palo: sung ? 1 : 0, dhyan: 0, jaitkham: 0, gaddi: 0, panthi: 0 };
    if (place === 'dhyan') w.dhyan = 1; else if (place === 'jaitkham') w.jaitkham = 1; else if (!sung) { w.gaddi = gaddi; w.panthi = near * near * (rite ? .1 : 1) * (1 - gaddi); }
    if (place) w.palo = 0;
    for (const n in S) { const x = S[n], v = SONGS[n].v * w[n] * (low ? (n === 'panthi' ? .4 : .35) : 1); if (w[n] > .001) x.used = t; else if (t - x.used > 45 && (x.buf || x.bad)) { this.drop(n); continue; } if (x.g && Math.abs(v - x.w) > .003) { x.g.gain.setTargetAtTime(v, t, v < x.w ? .5 : n === 'panthi' || n === 'palo' ? .3 : 1.1); x.w = v; } }
    if (place && S.palo?.on) S.palo.quit = true;
    if (!has('panthi')) this.panthi(w.panthi ? Math.sqrt(w.panthi) : 0, beat);   // the simple drums, until the song is here
    const other = (has('gaddi') ? w.gaddi : 0) + (place === 'jaitkham' && has('jaitkham') ? 1 : 0) + (sung ? 1 : 0), g = this.M?.bgm; if (!g) return;
    const k = place === 'dhyan' ? 0 : (rite ? 1 : 1 - Math.min(1, Math.max(0, (near - .3) / .35))) * Math.max(0, 1 - other), v = CHANT * k * (low ? .35 : 1);
    if (Math.abs(v - (this.cv ?? -1)) > .004) { g.gain.setTargetAtTime(v, t, v < (this.cv ?? 0) ? .5 : 1.2); this.cv = v; }
  }
  // Panthi without the recording: mandar strokes, jhanjh and a reed line, tied to the dancers' steps
  panthi(v, beat) {
    if (!this.c) return; if (this.duckTill > this.c.currentTime) v *= .45;       // softer while someone is speaking
    const k = Math.floor(beat * 4); if (k === this.pk) return; this.pk = k; if (v < .04 || document.hidden) return; const i = k % 16, q = v * v;
    if ([0, 6, 8, 11, 14].includes(i)) this.drum(i === 0 || i === 8 ? 72 : 96, .46 * q); if ([3, 4, 7, 12, 13, 15].includes(i)) this.drum(188, .17 * q); if (i % 4 === 0) { this.hiss(7200, 6, .1 * q, .24); this.hiss(1500, .9, .1 * q, .07); } else if (i % 2 === 0) this.hiss(7800, 7, .045 * q, .07);
    if (i % 4 === 0) { const n = [0, 2, 4, 2, 0, -3, 0, 0, 4, 5, 7, 5, 4, 2, 0, 0][(k >> 2) % 16]; this.reed(233 * Math.pow(2, n / 12), .05 * q, .46); }
  }
  reed(f, v, d) { const c = this.c, t = c.currentTime, l = c.createBiquadFilter(), g = c.createGain(); l.type = 'lowpass'; l.frequency.value = 1500; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .07); g.gain.setValueAtTime(v, t + d - .1); g.gain.linearRampToValueAtTime(.0001, t + d + .08); for (const k of [1, 1.004, 2]) { const o = c.createOscillator(); o.type = k === 2 ? 'square' : 'sawtooth'; o.frequency.value = f * k; const a = c.createGain(); a.gain.value = k === 2 ? .15 : .5; o.connect(a).connect(l); o.start(t); o.stop(t + d + .1); } l.connect(g); g.connect(this.out); g.connect(this.rev); }
  drum(f, v) { const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + .09); this.env(g, .004, v, .42, t); o.connect(g).connect(this.out); g.connect(this.rev); o.start(t); o.stop(t + .5); }
}
