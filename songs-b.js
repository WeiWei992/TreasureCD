// Themes for the songs of 2023 to 2026. Uses the helpers in songs-a.js.

/* Here I Stand: a summit at sunrise, framed by rolling cinema film */
const ridge = (n, seed, base, rough) => spread(n + 1, k => [k / n * 2 - 1, base - noise(k, seed) * rough - (1 - Math.abs(k / n * 2 - 1)) * rough * .5]);
const peaks = [ridge(9, 3, .95, .55), ridge(12, 8, 1.3, .5), ridge(15, 5, 1.75, .45)];
const gusts = swarm(16);
theme('summit', (X, Y, sun) => {
  sheet(X, Y, [[0, '#0b3a5200'], [.3, '#17607a'], [.55, '#f0a860'], [.68, '#ffe2a0'], [1, '#ffe2a000']], .85);
  for (let k = 0; k < 20; k++) shape('#fff0c0', .1 + pulse * .28, () => { const a = k * TAU / 20 + stageTime * .05; poly([0, 0], polar(a, 4), polar(a + .13, 4)); });
  glow(0, 0, 2.1, '#fff0c0', .8 + pulse * .2);
  peaks.forEach((p, k) => shape(['#3f6f80', '#1d4a5c', '#0a2733'][k], 1, () => poly([-X, Y], ...p.map(([x, y]) => [x * X, y]), [X, Y])));
  for (const g of gusts) { const [x, y] = flow(g, 1.6 + power * 2 + pulse * 3, 0, X, Y); lines('#ffffff', .012, .45, () => { pen.moveTo(x, y); pen.lineTo(x - .5 * g.s, y); }); }
  const roll = (stageTime * (.25 + power * .3) + stride * .12) % .3;
  for (const s of [-1, 1]) place(s * 1.72, 0, s * .06, 1, () => {
    shape('#0b0d10', .95, () => pen.rect(-.3, -Y * 1.1, .6, Y * 2.2));
    for (let y = -Y * 1.1; y < Y * 1.1; y += .15) for (const e of [-.25, .19]) shape('#f7f1dc', .9, () => pen.rect(e, y + (roll % .15) * s, .06, .08));
    for (let k = -7; k < 8; k++) shape(sun, .16 + level[Math.abs(k) % 6] * .6, () => pen.rect(-.15, k * .6 + roll * 2 * s, .3, .5));
  });
  ring(1.08 + pulse * .13, .05, '#ffffff'); ring(1.18 + pulse * .2, .025, sun);
  each('rise', (b, p) => ring(1.1 + p * (.6 + b.f), .06 * (1 - p), '#fff0c0', 1 - p));
}, f => add({ kind: 'rise', life: .9, f }));

/* MOVE: five panels of light and long motion blur, black and white only */
let slide = 0;
theme('blur', (X, Y) => {
  slide += (side() - slide) * Math.min(1, tick * 9);
  for (let k = 0; k < 5; k++) {
    const x = (k - 2) * 1.02 + slide * .14, on = beatCount % 5 === k || (beatCount * 3) % 5 === k, g = pen.createLinearGradient(x - .46, 0, x + .46, 0);
    [['#ffffff00', 0], ['#ffffff', .5], ['#ffffff00', 1]].forEach(([c, s]) => g.addColorStop(s, c));
    pen.globalAlpha = on ? .22 + pulse * .6 : .07; pen.fillStyle = g; pen.beginPath(); poly([x - .46 + .25, -Y], [x + .46 + .25, -Y], [x + .46 - .25, Y], [x - .46 - .25, Y]); pen.fill();
  }
  for (let k = 14; k > 0; k--) { const d = k * (.06 + pulse * .1 + power * .03); for (const s of [-1, 1]) ring2(s * d, 0, 1.01, (s === Math.sign(slide) ? .3 : .16) * (1 - k / 15)); }
  for (let k = 0; k < 13; k++) { const y = (k - 6) * .155, w = 1.1 + level[k % 6] * 1.5; lines('#ffffff', .012, .55, () => { pen.moveTo(-w, y); pen.lineTo(w, y); }, 'butt'); }
  each('cut', (b, p) => shape('#ffffff', (1 - p) * .9, () => pen.rect(b.x, b.y, b.w * (1 + p), .03)));
}, f => throwOut('cut', 2 + f * 5, () => ({ x: rand(-2.4, 1.2), y: rand(-1.7, 1.7), w: rand(.4, 1.6), life: rand(.12, .3) })));
function ring2(x, y, r, a) { pen.globalAlpha = clamp(a); pen.strokeStyle = '#ffffff'; pen.lineWidth = .03; circle(x, y, r); pen.stroke(); }

/* I WANT YOUR LOVE: hearts pulled into the sights */
const chase = spread(26, () => ({ a: rand(0, TAU), r: rand(1, 3.2), v: rand(.25, .6), s: rand(.7, 1.3) }));
theme('target', (X, Y, red) => {
  for (let k = 7; k > 0; k--) dot(0, 0, 1 + k * .27 + pulse * (.1 + k * .03), k % 2 ? '#ff2e55' : '#4a0a1e', clamp(1.15 - k * .13));
  dot(0, 0, 1.1 + pulse * .13, '#ffe3e8');
  const a = stageTime * 1.2 + stride * .3;
  pen.globalAlpha = .4; pen.fillStyle = '#ffffff'; pen.beginPath(); pen.moveTo(0, 0); pen.arc(0, 0, 2.6, a - .5, a); pen.fill();
  for (let k = 0; k < 4; k++) lines('#ffffff', .035, .9, () => { const t = k * TAU / 4 + stride * TAU / 16; pen.moveTo(...polar(t, 1.35 - pulse * .12)); pen.lineTo(...polar(t, 1.95 - pulse * .12)); }, 'butt');
  for (const h of chase) { h.r -= tick * h.v * (.4 + power * .6 + pulse * 2); h.a += tick * .25; if (h.r < 1) { h.r = 3.2; h.a = rand(0, TAU); } const [x, y] = polar(h.a, h.r); put(HEART, x, y, .13 * h.s * (1 + pulse * .4), wave(2, h.a) * .2, '#ff86a0', clamp((3.2 - h.r) * 2), '#ffffff', .35); }
  each('lock', (b, p) => ring(1.9 - p * .8, .05, '#ffffff', p));
}, f => { if (f > .35) add({ kind: 'lock', life: .3 }); });

/* RUN: a night road racing towards the first light */
let road = 0;
const town = spread(26, k => ({ x: (k - 13) * .32 + rand(-.08, .08), w: rand(.2, .34), h: rand(.25, .95), k }));
theme('run', (X, Y, dawn) => {
  road += tick * (.8 + power * 1.8 + pulse * 2.6);
  const edge = .45, at = d => edge + 2.9 / d, part = road % 1;
  sheet(X, Y, [[0, '#0d143000'], [.35, '#2b2c6e'], [.54, '#c4507a'], [.6, dawn], [.601, '#0a0e22'], [1, '#0a0e2200']]);
  glow(0, edge, 2.4, dawn, .6 + pulse * .4);
  for (const t of town) { shape('#171a45', 1, () => pen.rect(t.x, edge - t.h, t.w, t.h + .02)); for (let y = 0; y < 4; y++) if (noise(t.k, y) > .45) dot(t.x + t.w * .5, edge - t.h + .1 + y * .14, .022, '#ffd98a', .4 + level[y] * .6); }
  shape('#1b1f3f', 1, () => poly([-.12, edge], [.12, edge], [3.3, Y], [-3.3, Y]));
  for (const s of [-1, 1]) lines('#ffffff', .03, .9, () => { pen.moveTo(s * .11, edge); pen.lineTo(s * 3, Y); });
  for (let n = 1; n < 10; n++) { const d0 = n - part + .5, d1 = d0 + .45; shape('#ffd23f', 1, () => poly([-.1 / d0, at(d0)], [.1 / d0, at(d0)], [.1 / d1, at(d1)], [-.1 / d1, at(d1)])); }
  for (let n = 6; n > 0; n--) for (const s of [-1, 1]) {
    const d = n - part + .35, x = s * 3.4 / d, y = at(d), h = 3.6 / d;
    lines('#8088c8', .06 / d, 1, () => { pen.moveTo(x, y); pen.lineTo(x, y - h); pen.lineTo(x - s * .7 / d, y - h); }); glow(x - s * .7 / d, y - h, 1 / d, '#ffe2a0', .7 + pulse * .3);
  }
  each('wind', (b, p) => { const r = 1.05 + p * 2.4; lines('#ffffff', .022, 1 - p, () => { pen.moveTo(...polar(b.a, r)); pen.lineTo(...polar(b.a, r + .5)); }); });
}, f => throwOut('wind', 5 + f * 12, () => ({ life: rand(.25, .5) })));

/* G.O.A.T: great horns, laurels and a crown in gold */
const goldFill = () => { const g = pen.createLinearGradient(-.6, -1, .6, 1); [['#fff4c2', 0], ['#e2b33c', .35], ['#8a5a10', .6], ['#ffe28a', .8], ['#a87418', 1]].forEach(([c, s]) => g.addColorStop(s, c)); return g; };
theme('goat', (X, Y, gold) => {
  glow(0, 0, 3, gold, .22 + pulse * .4);
  for (let k = 0; k < 12; k++) shape(gold, .06 + pulse * .16, () => { const a = k * TAU / 12 + stageTime * .08; poly([0, 0], polar(a, 4), polar(a + .16, 4)); });
  for (const s of [-1, 1]) { // horns: rings shrinking along a curl
    for (let k = 0; k < 30; k++) {
      const u = k / 29, a = -2.15 + u * 4.3, r = .78 - u * .3, x = s * (1.2 + Math.cos(a) * r * .75), y = -.88 + Math.sin(a) * r + u * .12, w = .3 * (1 - u * .8) * (1 + pulse * .16);
      dot(x, y, w + .025, '#2a1a04'); pen.globalAlpha = 1; pen.fillStyle = k % 3 ? gold : '#fff0b4'; circle(x, y, w); pen.fill(); dot(x + w * .25 * s, y + w * .3, w * .6, '#a87418', .5);
    }
    for (let k = 0; k < 9; k++) { const a = Math.PI / 2 - s * (.22 + k * .17), [x, y] = polar(a, 1.3 + pulse * .13); for (const t of [-.6, .6]) place(x, y, a + t + s * Math.PI / 2 * -1, .2, () => { pen.globalAlpha = 1; pen.fillStyle = goldFill(); pen.beginPath(); pen.ellipse(.6, 0, .75, .27, 0, 0, 7); pen.fill(); }); }
  }
  place(0, -1.3 - pulse * .2, 0, .42, () => { pen.globalAlpha = 1; pen.strokeStyle = '#2a1a04'; pen.lineWidth = .2; pen.stroke(CROWN); pen.fillStyle = goldFill(); pen.fill(CROWN); });
  ring(1.05 + pulse * .13, .06, '#fff0b4');
  each('dust', (b, p) => { const [x, y] = flung(b, p, 1.4); put(GLINT, x, y + p * p * .6, .09 * b.s, b.turn * p * 5, '#ffe28a', fadeOut(b)); });
}, f => throwOut('dust', 4 + f * 12));

/* STUPID: a notebook page full of cross scribbles about oneself */
const jot = (x, y, r, seed) => { for (let k = 0; k <= 40; k++) pen.lineTo(x + Math.cos(k * .9) * r * (.7 + .5 * noise(k, seed)), y + Math.sin(k * .9) * r * (.7 + .5 * noise(seed, k))); };
theme('scribble', (X, Y, red) => {
  sheet(X, Y, [[0, '#fffdf400'], [.15, '#fffdf4'], [.8, '#fffdf4'], [1, '#fffdf400']]);
  for (let y = -Y; y < Y; y += .27) lines('#9fb9e6', .012, .75, () => { pen.moveTo(-X, y); pen.lineTo(X, y); });
  lines('#f08a8a', .02, .8, () => { pen.moveTo(-1.68, -Y); pen.lineTo(-1.68, Y); });
  const seed = beatCount % 6;                       // every beat redraws the pen lines
  for (let n = 0; n < 4; n++) lines(n === 3 ? red : '#23305f', .025, .85, () => { for (let d = 0; d <= 64; d++) { const a = d / 64 * TAU * 1.04 + n; pen.lineTo(...polar(a, 1.08 + n * .05 + pulse * (.1 + n * .06) + noise(d >> 1, n, seed) * .09)); } });
  lines('#23305f', .03, .9, () => jot(-1.42, 1.02, .28 + pulse * .1, seed + 2)); lines('#23305f', .03, .9, () => jot(1.5, -.2, .2 + pulse * .1, seed + 9));
  place(1.32, -1.3, .12 + pulse * .2 * side(), .32, () => { // the sad face
    lines('#23305f', .1, 1, () => { pen.arc(0, 0, 1, 0, 6.4); pen.moveTo(-.55, -.4); pen.lineTo(-.2, -.1); pen.moveTo(-.2, -.4); pen.lineTo(-.55, -.1); pen.moveTo(.2, -.4); pen.lineTo(.55, -.1); pen.moveTo(.55, -.4); pen.lineTo(.2, -.1); pen.moveTo(-.45, .6); pen.quadraticCurveTo(0, .1, .45, .6); });
    lines('#4a90e2', .12, 1, () => { pen.moveTo(.38, .05); pen.lineTo(.38, .3 + (stageTime * .7 % 1) * .5); });
  });
  word('F', -1.36, -1.22, .7 + pulse * .15, red, -.15); lines(red, .035, .9, () => pen.ellipse(-1.36, -1.22, .42, .36, -.2, 0, 6.6));
  each('oops', b => word(b.text, b.x, b.y, .38 * popIn(b), b.c, b.turn * .4, fadeOut(b, 4), '#fffdf4', 18));
}, f => { if (f > .3) add({ kind: 'oops', life: .9, turn: rand(-1, 1), text: pick(['?!', 'X', '멍청이', 'WHY', '...', '바보']), c: pick([red2, '#23305f']), ...nearDisc(1.4, 1.75) }); });
const red2 = '#e23b3b';

/* THE WAY TO: a quiet path of lanterns that light up one by one */
const way = spread(17, k => { const u = k / 16; return { x: Math.sin(u * 5.2 + .4) * (1.75 - u * .9), y: 2.1 - u * 3.9, s: 1 - u * .72, k }; });
const flies = swarm(26);
theme('lanterns', (X, Y, warm) => {
  sheet(X, Y, [[0, '#0e173400'], [.4, '#22336a'], [.8, '#3a3a6a'], [1, '#0e173400']]); starry(X, Y * .7);
  glow(0, 0, 2.2, warm, .3 + soft * .45);
  const lit = (stageTime * .9) % 22;
  for (let k = 0; k < 16; k++) { const a = way[k], b = way[k + 1]; lines('#ffe9c0', .012 + a.s * .02, .3, () => { pen.setLineDash([.05, .08]); pen.moveTo(a.x, a.y + .22 * a.s); pen.lineTo(b.x, b.y + .22 * b.s); }); } pen.setLineDash([]);
  for (const l of way) {
    const on = clamp(1.15 - Math.abs(lit - l.k) * .16) * .6 + .3 + soft * .4, s = l.s * .2, y = l.y + wave(1.1, l.k) * .02;
    glow(l.x, y, s * 3.6, warm, on * .75);
    place(l.x, y, wave(1, l.k) * .08, s, () => { pen.globalAlpha = 1; pen.fillStyle = '#5a3a2a'; pen.fillRect(-.45, -1.15, .9, .2); pen.fillRect(-.45, .85, .9, .2); pen.globalAlpha = clamp(.45 + on * .55); pen.fillStyle = '#ffdf9a'; pen.beginPath(); pen.moveTo(-.4, -.95); pen.quadraticCurveTo(-1, 0, -.4, .85); pen.lineTo(.4, .85); pen.quadraticCurveTo(1, 0, .4, -.95); pen.fill(); dot(0, .1, .3, '#fffbe8', on); });
  }
  for (const f of flies) { const [x, y, a] = flow(f, Math.sin(f.t) * .12, -.05, X, Y); dot(x, y, .018 * f.s, '#ffe9a8', a * (.4 + .6 * Math.max(0, Math.sin(f.t * 2)))); }
}, null, true);

/* WONDERLAND: falling down the rabbit hole among cards and mushrooms */
let hole = 0;
const deck = spread(11, k => ({ a: k * TAU / 11, r: rand(1.35, 2.3), s: rand(.17, .27), t: rand(0, TAU), suit: k % 4 }));
const SUITS = [HEART, new Path2D('M0-1L.7 0 0 1-.7 0Z'), new Path2D('M0-1C.4-.4 1 .05 .8 .5 .65 .85 .2 .75 .1 .45L.3 1H-.3L-.1 .45C-.2 .75-.65 .85-.8 .5-1 .05-.4-.4 0-1Z'), new Path2D('M-.42-.55A.42 .42 0 1 1 .42-.55A.42 .42 0 0 1 .25-.2A.42 .42 0 1 1 .15 .4L.3 1H-.3L-.15 .4A.42 .42 0 1 1-.25-.2A.42 .42 0 0 1-.42-.55Z')];
theme('cards', (X, Y, mint) => {
  hole += tick * (.35 + power * .5 + pulse * 1.6);
  const n = 16, part = hole % 1, row = Math.floor(hole), at = k => .72 * 1.3 ** k;
  for (let k = 7; k >= 0; k--) for (let i = 0; i < n; i++) if ((i + k - row) & 1) {
    const r0 = at(k + part), r1 = at(k + 1 + part), t = r => i * TAU / n + r * .35 + wave(.5) * .3;
    shape(['#ff5cc0', mint, '#8b4dff'][((k - row) % 3 + 3) % 3], .6, () => { pen.moveTo(...polar(t(r0), r0)); pen.lineTo(...polar(t(r1), r1)); pen.lineTo(...polar(t(r1) + TAU / n, r1)); pen.lineTo(...polar(t(r0) + TAU / n, r0)); });
  }
  glow(0, 0, 1.7, '#fff0ff', .5 + pulse * .5);
  for (const s of [-1, 1]) for (const [x, h, w, c] of [[1.62, 1.05, .42, '#ff3f6f'], [1.12, 1.42, .28, '#ffb02e']]) {
    const y = h - pulse * .14; pen.globalAlpha = 1; pen.fillStyle = '#fff3e0'; pen.fillRect(s * x - w * .22, y, w * .44, .75);
    shape(c, 1, () => { pen.ellipse(s * x, y + .04, w * (1 + pulse * .2), w * .78, 0, Math.PI, 0); }); for (const [u, v] of [[-.45, -.25], [.1, -.5], [.5, -.2]]) dot(s * x + u * w, y + v * w, w * .13, '#ffffff');
  }
  for (const c of deck) {
    const a = c.a + stageTime * .16, [x, y] = polar(a, c.r + pulse * .2), flip = Math.cos(c.t + stageTime * 1.1);
    place(x, y, a + c.t, c.s, () => { pen.scale(Math.max(.08, Math.abs(flip)), 1); pen.globalAlpha = 1; pen.fillStyle = flip > 0 ? '#ffffff' : '#6a24b8'; pen.strokeStyle = '#2b0b45'; pen.lineWidth = .09; pen.beginPath(); pen.rect(-.7, -1, 1.4, 2); pen.fill(); pen.stroke(); if (flip > 0) put(SUITS[c.suit], 0, 0, .42, 0, c.suit < 2 ? '#ff2f63' : '#1a1030'); else ringAt(0, 0, .4, mint); });
  }
  each('poof', (b, p) => { const [x, y] = flung(b, p, 1.3); put(SHAPES.star[0], x, y, .1 * b.s, b.turn * 4 * p, pick2(b, ['#fff04a', '#ffffff', mint]), fadeOut(b)); });
}, f => throwOut('poof', 3 + f * 8));
const ringAt = (x, y, r, c) => { pen.strokeStyle = c; pen.lineWidth = .1; circle(x, y, r); pen.stroke(); }, pick2 = (b, list) => list[Math.floor(b.a * 7) % list.length];

/* LOVESICK: a heartbeat on the monitor and a heart that will not mend */
const trace = new Float32Array(150);
let tracing = 0;
const HALF = [new Path2D('M0 .9C-1.5-.15-.85-1.05-.38-.95-.12-.9 0-.68 0-.5L-.2-.2 .12 .1-.14 .4Z'), new Path2D('M0 .9C1.5-.15 .85-1.05 .38-.95 .12-.9 0-.68 0-.5L-.2-.2 .12 .1-.14 .4Z')];
theme('ecg', (X, Y, red) => {
  for (tracing += tick * 60; tracing >= 1; tracing--) { trace.copyWithin(1, 0); const b = bits.find(k => k.kind === 'throb'), t = b ? b.age : 9; trace[0] = b ? b.f * (t < .05 ? -.25 : t < .1 ? 1 : t < .16 ? -.55 : t < .3 ? .18 : 0) : 0; }
  const g = .36; for (let x = -Math.ceil(X / g) * g; x <= X; x += g) lines(red, .008, .22, () => { pen.moveTo(x, -Y); pen.lineTo(x, Y); }); for (let y = -Math.ceil(Y / g) * g; y <= Y; y += g) lines(red, .008, .22, () => { pen.moveTo(-X, y); pen.lineTo(X, y); });
  glow(0, 0, 2.7, red, .2 + pulse * .5);
  const gap = .1 + pulse * .28, s = 1.72 + pulse * .22;
  place(0, .1, 0, s, () => HALF.forEach((h, k) => { const d = k ? 1 : -1; pen.save(); pen.translate(d * gap * .5, 0); pen.rotate(d * (.03 + pulse * .07)); pen.globalAlpha = .95; pen.fillStyle = k ? '#c4102e' : '#ef2d49'; pen.fill(h); pen.strokeStyle = '#ffb3bf'; pen.lineWidth = .025; pen.stroke(h); pen.restore(); }));
  for (const [w, c, a] of [[.13, red, .3], [.035, '#ffffff', 1]]) lines(c, w, a, () => { for (let k = 0; k < 150; k++) pen.lineTo(X - k * X * 2 / 150, -trace[k] * 1.3); });
  each('shard', (b, p) => { const [x, y] = flung(b, p, 1.3); put(SUITS[1], x, y + p * p * .5, .09 * b.s, b.turn * 5 * p, '#ff6a80', fadeOut(b)); });
}, f => { add({ kind: 'throb', life: .5, f: .5 + f * .6 }); if (f > .4) throwOut('shard', f * 6); });

/* LET IT BURN: blue fire all around the disc */
const tongues = spread(3, () => new Float32Array(72));
theme('burn', (X, Y, blue) => {
  glow(0, 0, 3, blue, .3 + pulse * .5);
  const c = ['#0a6fd8', '#22d6f0', '#f2ffff'];
  tongues.forEach((t, n) => {
    for (let k = 0; k < 72; k++) { const up = .5 - .5 * Math.sin(k * TAU / 72), goal = (.1 + level[(k * 5) % 6] * .5 + pulse * .55) * (.35 + noise(k, n, Math.floor(stageTime * 11)) * .95) * (.55 + up * 1.15); t[k] += (goal - t[k]) * Math.min(1, tick * 15); }
    shape(c[n], [.75, .85, .95][n], () => { for (let k = 0; k < 72; k++) { const a = k * TAU / 72, m = (k + .5) * TAU / 72, h = t[k] * [1.35, .85, .4][n], [x, y] = polar(m, 1.04 + h), bend = h * h * .28; pen.quadraticCurveTo(...polar(a, 1.0 + n * .01), ...polar(a, 1.03)); pen.quadraticCurveTo(...polar(a + .01, 1.03 + h * .6), x, y - bend); } });
  });
  each('spark', (b, p) => dot(b.x + Math.sin(b.age * 5 + b.turn * 3) * .12, b.y - b.age * b.v * 1.3, .032 * b.s, p < .4 ? '#ffffff' : '#ff8a3d', 1 - p));
}, f => throwOut('spark', 4 + f * 12, () => nearDisc(1.05, 1.5)));

/* KING KONG: a stomping jungle inside a funfair of light bulbs */
const LEAF = new Path2D('M0 0C.35-.25 .5-.9 0-2C-.5-.9-.35-.25 0 0Z');
const jungle = spread(26, k => ({ s: k % 2 ? 1 : -1, y: -1.9 + (k >> 1) * .3, l: rand(.45, .8), t: rand(-.5, .5), c: ['#0f5a34', '#1b7d45', '#0a3f28', '#2fa35a'][k % 4] }));
theme('kong', (X, Y, red) => {
  const quake = pulse * .07 * side(); pen.translate(quake, -quake * .6);
  glow(0, 0, 3, '#38d27a', .22 + pulse * .3);
  for (let k = 0; k < 11; k++) { const x = (k - 5.5) * .5, h = .7 + noise(k, 4) * 1.1; shape('#0b2a24', 1, () => pen.rect(x, 1.5 - h - .5, .44, h + 2)); for (let i = 0; i < 10; i++) if (noise(k, i) > .5) shape('#ffd23f', .25 + pulse * .6, () => pen.rect(x + .07 + (i % 3) * .12, 1.12 - h + (i / 3 | 0) * .2, .06, .1)); }
  each('stomp', (b, p) => { for (let k = 0; k < 9; k++) lines('#eaffd8', .05 * (1 - p), 1 - p, () => { let a = b.a + k * TAU / 9; for (let i = 0; i < 6; i++) pen.lineTo(...polar(a + (noise(k, i, b.f * 9) - .5) * .28, 1.3 + i * .22 * (.4 + p))); }); });
  const edge = Math.max(2.1, X * .98);
  for (const l of jungle) put(LEAF, l.s * edge, l.y, l.l * Math.min(1.35, edge - 1.1), -l.s * (Math.PI / 2 - .15) + l.t * .7 + wave(1.2, l.y * 3) * .06 + l.s * pulse * .14, l.c, 1, '#062316', .06);
  dot(0, 0, 1.44 + pulse * .15, '#1a0d08'); dot(0, 0, 1.38 + pulse * .15, red); dot(0, 0, 1.13 + pulse * .13, '#1a0d08');
  strip(22, 1.26 + pulse * .14, 0, k => { const on = (k + beatCount) % 2; if (on) glow(0, 0, .22, '#ffe28a', .8); dot(0, 0, .062, on ? '#fffbe0' : '#8a4a20'); });
  each('roar', b => word('KONG!', b.x, b.y, .5 * popIn(b), '#ffd23f', b.turn, fadeOut(b, 4), '#1a0d08', 34));
}, f => { add({ kind: 'stomp', life: .55, a: rand(0, 1), f }); if (beatCount % 8 === 1) add({ kind: 'roar', life: 1, x: 0, y: -1.62, turn: rand(-.1, .1) }); });

/* REVERSE: arrows and a clock running backwards on an old tape */
let back = 0;
theme('rewind', (X, Y, yellow) => {
  back -= tick * (.5 + power * .5 + pulse * 3.2);
  for (let k = 0; k < 13; k++) { const y = -Y + ((k * .47 - stageTime * .5) % (Y * 2) + Y * 2) % (Y * 2); shape(k % 4 ? '#ffffff' : yellow, .05 + pulse * .16, () => pen.rect(-X, y, X * 2, k % 3 ? .02 : .07)); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = s * 1.62 + (k - 1) * .27, on = (2 - k) === ((beatCount % 3) + 3) % 3; shape(yellow, on ? 1 : .25, () => poly([x - .15, -1.36 * s], [x + .13, -1.36 * s - .2], [x + .13, -1.36 * s + .2])); }
  for (let k = 0; k < 60; k++) lines(k % 5 ? '#ffffff' : yellow, k % 5 ? .014 : .035, k % 5 ? .5 : 1, () => { const a = k * TAU / 60 + back * .25; pen.moveTo(...polar(a, 1.1 + pulse * .13)); pen.lineTo(...polar(a, (k % 5 ? 1.17 : 1.23) + pulse * .13)); });
  for (let k = 0; k < 2; k++) place(0, 0, back + k * Math.PI, 1 + pulse * .12, () => { // two arrows chasing each other backwards
    shape(yellow, 1, () => { pen.arc(0, 0, 1.68, .55, 2.75); pen.arc(0, 0, 1.36, 2.75, .55, true); }); shape(yellow, 1, () => poly(polar(.6, 1.98), polar(.6, 1.06), polar(.14, 1.55)));
    lines('#0e0d08', .03, .8, () => pen.arc(0, 0, 1.52, .75, 2.6));
  });
  each('glitch', (b, p) => { shape('#ffffff', .8 * (1 - p), () => pen.rect(b.x, b.y, b.w, .05)); shape(yellow, .9 * (1 - p), () => pen.rect(b.x + .12, b.y + .06, b.w * .7, .035)); });
}, f => throwOut('glitch', 1 + f * 6, () => ({ x: rand(-2.4, 1.4), y: rand(-1.7, 1.7), w: rand(.3, 1.2), life: rand(.1, .3) })));

/* LAST NIGHT: stargazing from a field, stars wheeling round the pole */
const pole = spread(90, k => ({ a: rand(0, TAU), r: 1.12 + k * .032, l: rand(.12, .5), w: rand(.008, .022), c: ['#ffffff', '#ffe9b8', '#b8d4ff'][k % 3] }));
const blades = spread(110, k => ({ x: k / 109 * 2 - 1, h: rand(.18, .5), t: rand(-.12, .12) }));
theme('stargaze', (X, Y, moon) => {
  sheet(X, Y, [[0, '#0a103000'], [.35, '#16235c'], [.62, '#4a4a8c'], [.76, '#c98a86'], [.9, '#0a103000']]);
  pen.save(); pen.rotate(-.7); for (let k = 0; k < 7; k++) { pen.save(); pen.translate((k - 3) * .75, wave(.2, k) * .12); pen.scale(1.25, .42); glow(0, 0, 1, k % 2 ? '#a89cff' : '#ffd9c0', .16 + soft * .16); pen.restore(); } pen.restore();
  for (const s of pole) lines(s.c, s.w * (1 + soft * .7), .4 + soft * .6, () => { const a = s.a + stageTime * .035; pen.arc(0, 0, s.r, a, a + s.l); });
  glow(0, 0, 1.75, moon, .4 + soft * .5);
  each('meteor', (b, p) => { const x = b.x + b.d * p * 1.7, y = b.y + p * .85, g = pen.createLinearGradient(x, y, x - b.d * .75, y - .38); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffffff00'); lines(g, .035, Math.sin(p * Math.PI), () => { pen.moveTo(x, y); pen.lineTo(x - b.d * .75, y - .38); }); });
  shape('#080c22', 1, () => { pen.moveTo(-X, Y); pen.lineTo(-X, 1.45); pen.quadraticCurveTo(0, 1.08, X, 1.5); pen.lineTo(X, Y); });
  for (const b of blades) { const x = b.x * X, y = 1.5 - .2 * (1 - b.x * b.x), t = b.t + wave(.9, b.x * 4) * .07 * (1 + soft); lines('#080c22', .022, 1, () => { pen.moveTo(x, y); pen.quadraticCurveTo(x, y - b.h * .5, x + t, y - b.h); }); }
}, () => { if (bits.length < 2 && !bits.some(b => b.age < .7)) { const d = pick([-1, 1]); add({ kind: 'meteor', life: 1.1, d, x: d * -rand(.2, 2.1), y: rand(-1.95, -1.2) }); } }, true);

/* SARURU: ice melting softly, snowflakes turning into spring flowers */
const flakes = swarm(30);
const PETALS5 = new Path2D(spread(5, k => { const a = k * TAU / 5, [x, y] = polar(a, .55); return `M${x + .42} ${y}A.42 .42 0 1 1 ${x - .42} ${y}A.42 .42 0 1 1 ${x + .42} ${y}Z`; }).join(''));
const FLAKE = new Path2D(spread(6, k => { const p = (r, o = 0) => polar(k * TAU / 6 + o, r).map(n => n.toFixed(2)).join(' '); return `M0 0L${p(1)}M${p(.55)}L${p(.85, .35)}M${p(.55)}L${p(.85, -.35)}`; }).join(''));
theme('melt', (X, Y, coral) => {
  sheet(X, Y, [[0, '#9fd6f2'], [.42, '#e4f5fb'], [.62, '#fff2e6'], [.85, '#ffd9dc'], [1, '#ffd9dc00']]);
  glow(0, 0, 2.6, '#ffffff', .6 + soft * .4);
  for (const f of flakes) {
    const [x, y, a] = flow(f, Math.sin(f.t) * .1, .16 * f.s + soft * .16, X, Y), spring = clamp((y + .35) * 1.1), s = .15 * f.s;
    if (spring < 1) put(FLAKE, x, y, s, f.t * .3, null, a * (1 - spring), '#5fa8d6', .13);
    if (spring > 0) { put(PETALS5, x, y, s * spring, f.t * .3, f.k % 3 ? '#ff9fb4' : '#ffc36a', a * spring); dot(x, y, s * .28 * spring, '#fff6c8', a * spring); }
  }
  shape('#ffffff', .9, () => { for (let d = 0; d <= 120; d++) { const a = d / 120 * TAU, down = Math.max(0, Math.sin(a)), run = down * (.12 + .3 * noise(Math.round(d / 5)) * (.6 + soft)) * (.5 + .5 * Math.cos(d * TAU / 10)); pen.lineTo(...polar(a, 1.12 + soft * .06 + run)); } });
  lines('#8fd0ee', .03, .9, () => pen.arc(0, 0, 1.07 + soft * .06, 0, 7));
  for (let k = 0; k < 7; k++) { const p = (stageTime * (.28 + noise(k) * .2) + noise(k, 3)) % 1, x = (k - 3) * .29; put(DROP, x, Math.sqrt(1.5 - x * x) + .1 + p * p * 1.1, .06, 0, '#7cc6ea', 1 - p); }
}, null, true);

/* WHATEVER, WHENEVER: an acoustic guitar whose six strings really play */
const pluck = new Float32Array(6);
theme('strings', (X, Y, honey) => {
  sheet(X, Y, [[0, '#a8683600'], [.2, '#b87840'], [.8, '#a05f30'], [1, '#a05f3000']]);
  for (let k = 0; k < 15; k++) lines(k % 2 ? '#8a5028' : '#d09758', .025, .35, () => { const y = (k - 7) * .34; pen.moveTo(-X, y); pen.bezierCurveTo(-X * .3, y + .2 * noise(k), X * .3, y - .25 * noise(k, 2), X, y + .08); });
  glow(0, 0, 2.5, '#ffe2ac', .3 + soft * .5);
  dot(0, 0, 1.5, '#4a2512'); ring(1.46, .02, honey); ring(1.17, .03, '#fff0d9');
  strip(40, 1.32, 0, k => { put(SUITS[1], 0, 0, .1, 0, k % 2 ? honey : '#e0563a'); }); ring(1.18, .02, honey); dot(0, 0, 1.12, '#2a130a');
  for (let k = 0; k < 6; k++) {
    pluck[k] = Math.max(pluck[k] * Math.exp(-tick * 3), level[k]);
    const x = (k - 2.5) * .62, w = .034 - k * .0035, amp = pluck[k] * .075;
    lines('#3a1c0c', w, .4, () => { pen.moveTo(x + .05, -Y); pen.lineTo(x + .05, Y); });
    for (const s of [-1, 1]) lines(k < 3 ? '#e8b878' : '#fff6e6', w, .55 + pluck[k] * .4, () => { for (let i = 0; i <= 40; i++) { const u = i / 40; pen.lineTo(x + s * amp * Math.sin(u * Math.PI) * Math.sin(u * Math.PI * (3 + k) + stageTime * 30), -Y + u * Y * 2); } });
  }
  each('note', (b, p) => word(b.text, b.x + Math.sin(b.age * 2) * .12, b.y - p * .8, .4 * b.s, '#fff3dc', b.turn * .3, Math.sin(p * Math.PI)));
}, () => { if (!bits.some(b => b.age < .6)) add({ kind: 'note', life: 2.2, s: rand(.8, 1.2), turn: rand(-1, 1), text: pick(['♪', '♫', '♩']), ...nearDisc(1.55, 1.8) }); }, true);

/* EVERYTHING: a red rose opening around the disc */
const petalsRed = swarm(16);
const PETALR = new Path2D('M0 .1C-.75 .1-.95-.75-.42-1.02C-.2-1.12-.1-.98 0-1.02C.1-.98 .2-1.12 .42-1.02C.95-.75 .75 .1 0 .1Z');
theme('rose', (X, Y, red) => {
  glow(0, 0, 3, '#ff4a48', .3 + power * .25 + pulse * .3);
  for (const f of petalsRed) { const [x, y, a] = flow(f, Math.sin(f.t) * .25, .22 * f.s + power * .2, X, Y); place(x, y, f.t * .7, .2 * f.s, () => { pen.scale(.45 + .55 * Math.abs(Math.cos(f.t)), 1); put(PETALR, 0, 0, 1, 0, '#d81f2c', a); }); }
  for (let layer = 4; layer >= 0; layer--) {
    const n = 7 + layer, open = 1.0 + layer * (.1 + power * .1) + pulse * (.09 + layer * .035);
    for (let k = 0; k < n; k++) place(0, 0, k * TAU / n + layer * .45 + Math.sin(stageTime * .3) * .05, open, () => { pen.translate(0, -.42); pen.scale(.62, .78); pen.globalAlpha = 1; pen.fillStyle = ['#ff5a55', '#ee3540', '#d11c2c', '#a80f20', '#7d0918'][layer]; pen.strokeStyle = '#4a060b'; pen.lineWidth = .035; pen.fill(PETALR); pen.stroke(PETALR); pen.globalAlpha = .35; pen.strokeStyle = '#ffb0a0'; pen.lineWidth = .04; pen.beginPath(); pen.moveTo(-.5, -.86); pen.quadraticCurveTo(0, -1.02, .5, -.86); pen.stroke(); });
  }
  each('beatring', (b, p) => { pen.globalAlpha = (1 - p) * .8; place(0, .1, 0, 1.4 + p * 1.3, () => { pen.globalAlpha = (1 - p) * .8; pen.strokeStyle = '#ffd9d0'; pen.lineWidth = .03 * (1 - p); pen.stroke(HEART); }); });
}, f => add({ kind: 'beatring', life: .9, f }));

/* PARADISE: rainbows, pink clouds, palms and sun */
const puffs = swarm(9);
const palm = (x, y, s, d) => place(x, y, 0, s, () => {
  lines('#a8623c', .14, 1, () => { pen.moveTo(0, 1.7); pen.quadraticCurveTo(d * -.1, .7, d * .35, 0); });
  for (let k = 0; k < 7; k++) { const a = -2.9 + k * .46 + wave(1.4, k + x) * .06 + pulse * .1 * d; place(d * .35, 0, a + Math.PI / 2, .5, () => { pen.scale(.75, 1); put(LEAF, 0, 0, 1, 0, k % 2 ? '#17a673' : '#0d8a63'); }); }
});
theme('rainbow', (X, Y, pink) => {
  sheet(X, Y, [[0, '#46c8e6'], [.45, '#a6ecf0'], [.7, '#ffe0ec'], [1, '#ffe0ec00']]);
  for (let k = 0; k < 14; k++) shape('#ffffff', .22 + pulse * .25, () => { const a = k * TAU / 14 + stride * TAU / 28; poly([0, 0], polar(a, 4), polar(a + TAU / 28, 4)); });
  ['#ff4f6d', '#ff9a3d', '#ffe14a', '#4fd68a', '#3fb4ff', '#a56bff'].forEach((c, k) => lines(c, .15 + pulse * .02, 1, () => { const r = 2.02 - k * .15 + pulse * (.24 - k * .025); pen.arc(0, .35, r, Math.PI, 0); pen.moveTo(r, .35); pen.lineTo(r, .75); pen.moveTo(-r, .35); pen.lineTo(-r, .75); }, 'butt'));
  dot(0, 0, 1.1 + pulse * .13, '#fff6cf');
  palm(-1.72, .55, .66, 1); palm(1.72, .55, .66, -1);
  for (const c of puffs) { const [x, y] = flow(c, .1 + c.s * .08, 0, X * 1.3, Y); put(CLOUD, x, y * .55 - .9, .33 * c.s, 0, c.k % 2 ? '#ffc2d8' : '#ffffff', .85); }
  for (let k = 0; k < 6; k++) put(CLOUD, (k - 2.5) * .95 + wave(.5, k) * .06, 1.35 + (k % 2) * .16 - pulse * .1, .66, 0, k % 2 ? '#ffb3d0' : '#ffffff', 1);
  each('fruit', (b, p) => { const [x, y] = flung(b, p, 1.1, 1.1); put(b.star ? SHAPES.star[0] : HEART, x, y, .13 * b.s * popIn(b), b.turn, b.star ? '#ffe14a' : pink, fadeOut(b, 3), '#ffffff', .4); });
}, f => throwOut('fruit', 1 + f * 5, k => ({ star: k % 2 })));

/* NOW FOREVER: one unbroken ribbon of light looping without end */
let lap = 0;
theme('infinity', (X, Y, blue) => {
  lap += tick * (.9 + power * 1.1 + pulse * 2.6);
  const loop = (t, o = 0) => { const d = 1 + Math.sin(t) ** 2, s = 1.95 + o + pulse * .14; return [s * Math.cos(t) / d, s * 2.15 * Math.sin(t) * Math.cos(t) / d]; };
  glow(-1.2, 0, 1.6, blue, .3 + pulse * .4); glow(1.2, 0, 1.6, '#b04dff', .3 + pulse * .4);
  for (let r = 0; r < 7; r++) { const o = (r - 3) * (.055 + pulse * .05); lines(['#3f6bff', '#5b8cff', '#8fd0ff', '#ffffff', '#d3a8ff', '#b04dff', '#7a3dff'][r], .018, .55, () => { for (let k = 0; k <= 120; k++) pen.lineTo(...loop(k * TAU / 120, o + Math.sin(k * TAU / 40 + stageTime * 2 + r) * .05 * power)); }); }
  for (let c = 0; c < 3; c++) for (let k = 0; k < 46; k++) { const p = loop(lap + c * TAU / 3 - k * .022); dot(...p, .075 * (1 - k / 46), k < 5 ? '#ffffff' : c === 1 ? '#ff7ad9' : '#9fd4ff', 1 - k / 46); }
  ring(1.07 + pulse * .13, .035, '#ffffff', .9);
  each('tick', (b, p) => { const [x, y] = flung(b, p, 1.6); put(GLINT, x, y, .1 * b.s, 0, '#ffffff', fadeOut(b)); });
}, f => throwOut('tick', 3 + f * 8));

/* BETTER THAN ME: snapshots of the two of us drifting off with the blossom */
const photos = spread(9, k => ({ x: [-1.45, 1.4, -1.7, 1.68, -1.05, 1.02, -1.55, 1.55, 0][k], y: [-1.3, -1.25, -.1, .05, 1.42, 1.45, .95, .9, -1.72][k], t: rand(-.35, .35), k }));
const blossom = swarm(28);
theme('photos', (X, Y, pale) => {
  sheet(X, Y, [[0, '#7fa0bc00'], [.4, '#8fb0c8'], [.62, '#7d98b0'], [1, '#3f5c7500']], .8);
  glow(0, 0, 2.6, '#fff4e4', .4 + soft * .45);
  for (const p of photos) place(p.x + wave(.35, p.k) * .06, p.y + wave(.5, p.k * 2) * .06, p.t + wave(.4, p.k) * .05, .3 * (1 + soft * .12), () => {
    pen.globalAlpha = 1; pen.fillStyle = '#1d2c3a33'; pen.fillRect(-.95, -1.05, 2.05, 2.45); pen.fillStyle = '#fbfaf5'; pen.fillRect(-1, -1.1, 2, 2.4);
    const g = pen.createLinearGradient(0, -1, 0, .75); [['#a9d3ea', '#ffe6c4'], ['#ffc9b0', '#8c9fc4'], ['#c4e0b8', '#fff0c8']][p.k % 3].forEach((c, i) => g.addColorStop(i, c)); pen.fillStyle = g; pen.fillRect(-.85, -.95, 1.7, 1.65);
    const apart = .16 + (p.k % 3) * .14 + soft * .1; pen.fillStyle = '#3a4a5c'; for (const s of [-1, 1]) { if (s > 0) pen.globalAlpha = .28 + .3 * ((p.k + 1) % 3); circle(s * apart, .08, .17); pen.fill(); pen.beginPath(); pen.ellipse(s * apart, .7, .27, .42, 0, Math.PI, 0); pen.fill(); }
  });
  for (const f of blossom) { const [x, y, a] = flow(f, .16 + Math.sin(f.t) * .2, .2 * f.s + soft * .12, X, Y); place(x, y, f.t, .075 * f.s, () => { pen.scale(.5 + .5 * Math.abs(Math.cos(f.t * 1.3)), 1); put(PETAL, 0, 0, 1, 0, f.k % 2 ? '#ffffff' : pale, a); }); }
}, null, true);

/* ZOOM ZOOM: little cars speeding round the disc because they have fallen for you */
let track = 0;
const CAR = ['#ffd21f', '#23c4ff', '#ffffff', '#ff5fb0', '#7dff5c'];
theme('zoom', (X, Y, sun) => {
  track += tick * (.5 + power * .7 + pulse * 2.2);
  for (let k = 0; k < 22; k++) shape(k % 2 ? '#e2401a' : '#ff6a2a', .85, () => { const a = k * TAU / 22 + side() * pulse * .06; poly([0, 0], polar(a, 4.4), polar(a + TAU / 22, 4.4)); });
  dot(0, 0, 1.86 + pulse * .08, '#fff7e0'); dot(0, 0, 1.8 + pulse * .08, '#26272e');
  for (let k = 0; k < 22; k++) lines('#fff7e0', .035, .95, () => { const a = k * TAU / 22; pen.arc(0, 0, 1.5 + pulse * .06, a, a + .15); }, 'butt');
  strip(44, 1.13 + pulse * .1, 0, k => shape(k % 2 ? '#ff2f2f' : '#ffffff', 1, () => pen.rect(-.05, -.085, .1, .17)));
  for (let c = 0; c < 5; c++) {
    const a = track * (c % 2 ? 1 : .86) + c * TAU / 5, r = (c % 2 ? 1.36 : 1.66) + pulse * .06;
    for (let k = 1; k < 5; k++) put(HEART, ...polar(a - .12 - k * .1, r), .085 * (1 - k * .16), 0, '#ff8fae', .9 - k * .18);
    place(...polar(a, r), a + Math.PI / 2, .2 * (1 + pulse * .25), () => {
      pen.globalAlpha = 1; pen.fillStyle = '#0d0e12'; for (const [x, y] of [[-.62, -.62], [.55, -.62], [-.62, .46], [.55, .46]]) pen.fillRect(x - .18, y, .42, .17);
      pen.fillStyle = CAR[c]; pen.strokeStyle = '#0d0e12'; pen.lineWidth = .09; pen.beginPath(); pen.ellipse(0, 0, 1.12, .54, 0, 0, 7); pen.fill(); pen.stroke();
      pen.fillStyle = '#1c2a44'; pen.beginPath(); pen.ellipse(.12, 0, .5, .38, 0, 0, 7); pen.fill(); pen.fillStyle = CAR[c]; pen.beginPath(); pen.ellipse(-.02, 0, .3, .33, 0, 0, 7); pen.fill(); dot(1, -.25, .1, '#fffbd0'); dot(1, .25, .1, '#fffbd0');
    });
  }
  each('zoomword', (b, p) => word('ZOOM', b.x, b.y, (.3 + p * .45) * popIn(b), sun, b.turn, fadeOut(b, 3), '#26272e', 30));
}, () => { if (beatCount % 2) add({ kind: 'zoomword', life: .75, x: pick([-1, 1]) * rand(.7, 1.1), y: pick([-1.62, 1.55]), turn: rand(-.25, .25) }); });

/* DANGER: a cartoon haunted house under a sickly moon */
const BAT = new Path2D('M0-.15L.12-.36 .18-.12C.4-.5 .8-.55 1.3-.5 1.05-.3 1-.1 1.02 .12 .8-.02 .62 0 .5 .22 .38 .05 .2 .08 0 .4-.2 .08-.38 .05-.5 .22-.62 0-.8-.02-1.02 .12-1-.1-1.05-.3-1.3-.5-.8-.55-.4-.5-.18-.12L-.12-.36Z');
const GHOST = new Path2D('M-.7 .9V-.2A.7 .7 0 0 1 .7-.2V.9L.45 .65 .22 .9 0 .65-.22 .9-.45 .65Z');
const bats = swarm(9);
theme('haunted', (X, Y, slime) => {
  sheet(X, Y, [[0, '#160a2600'], [.35, '#3a1766'], [.7, '#6b2a8a'], [1, '#160a2600']]);
  glow(0, 0, 2.5, slime, .4 + pulse * .5); dot(0, 0, 1.12 + pulse * .13, '#eaffb0');
  each('fork', (b, p) => { for (const [w, c, a] of [[.12, slime, .3], [.035, '#ffffff', 1]]) lines(c, w, a * (1 - p), () => { for (let i = 0; i < 9; i++) pen.lineTo(b.x + (noise(i, b.x) - .5) * .5, -Y + i * .32); }); });
  const house = (x, s, seed) => place(x, 1.25, 0, s, () => {
    pen.globalAlpha = 1; pen.fillStyle = '#0d0518';
    pen.beginPath(); poly([-.7, 1.6], [-.7, -.3], [-.85, -.3], [-.35, -1], [.0, -.45], [.0, -1.05], [-.1, -1.05], [.3, -1.95], [.7, -1.05], [.6, -1.05], [.64, 1.6]); pen.fill();
    for (const [u, v, i] of [[-.45, .05, 0], [-.05, .1, 1], [.3, -.65, 2], [.3, .05, 3]]) shape(noise(i, beatCount, seed) > .35 ? '#ffe14a' : '#4a2b12', .95, () => { pen.moveTo(u - .11, v + .22); pen.lineTo(u - .11, v); pen.arc(u, v, .11, Math.PI, 0); pen.lineTo(u + .11, v + .22); });
  });
  house(-1.62, .82, 1); house(1.6, .95, 2);
  shape('#0d0518', 1, () => { pen.moveTo(-X, Y); pen.lineTo(-X, 1.75); pen.quadraticCurveTo(0, 1.3, X, 1.75); pen.lineTo(X, Y); });
  for (const b of bats) { const [x, y, a] = flow(b, .35 + b.s * .3 + pulse, Math.sin(b.t * 2) * .12, X, Y * .8); place(x, y - .5, Math.sin(b.t * 2) * .2, .2 * b.s, () => { pen.scale(1, .55 + .6 * Math.abs(wave(9, b.k))); put(BAT, 0, 0, 1, 0, '#0d0518', a); }); }
  each('boo', (b, p) => place(b.x + Math.sin(b.age * 4) * .08, b.y + .25 - p * .5, b.turn * .15, .34 * popIn(b), () => { put(GHOST, 0, 0, 1, 0, '#ffffff', Math.min(.95, fadeOut(b, 3))); for (const e of [-.25, .25]) { pen.fillStyle = '#160a26'; pen.beginPath(); pen.ellipse(e, -.25, .11, .17, 0, 0, 7); pen.fill(); } pen.beginPath(); pen.ellipse(0, .12, .13, .1 + pulse * .15, 0, 0, 7); pen.fill(); }));
  for (let k = 0; k < 7; k++) { pen.save(); pen.translate((k - 3) * .8 + wave(.3, k) * .3, 1.75); pen.scale(1, .35); glow(0, 0, .95, '#b58cff', .35 + soft * .2); pen.restore(); }
}, f => { if (bits.filter(b => b.kind === 'boo').length < 3) add({ kind: 'boo', life: 1.5, turn: rand(-1, 1), ...pick([{ x: -1.5, y: -.9 }, { x: 1.5, y: -.9 }, { x: -1.1, y: 1.2 }, { x: 1.1, y: 1.2 }, { x: 0, y: -1.5 }]) }); if (f > .5) add({ kind: 'fork', life: .3, x: pick([-1, 1]) * rand(1.1, 2) }); });
