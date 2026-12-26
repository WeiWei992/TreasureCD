// Themes for the songs of 2020 to 2022, one drawing each. Loaded after scenes.js.
// Here one unit is the disc's radius: the disc covers everything closer than 1 to the middle (0, 0).
// X and Y are how far the canvas reaches; a phone shows about 1.9 to each side, a computer about 2.7.
let stride = 0;                                             // follows beatCount smoothly
const theme = (name, draw, beat, gentle) => {
  SCENES[name] = (R, W, H, accent) => {
    stride = Math.abs(beatCount - stride) > 3 ? beatCount : stride + (beatCount - stride) * Math.min(1, tick * 12);
    pen.save(); pen.scale(R, R); pen.lineJoin = 'round'; draw(W / 2 / R, H / 2 / R, accent); pen.restore();
  };
  if (beat) ON_BEAT[name] = beat;
  if (gentle) GENTLE.add(name);
};
const TAU = Math.PI * 2, clamp = v => Math.max(0, Math.min(1, v)), wave = (speed, shift = 0) => Math.sin(stageTime * speed + shift);
const dot = (x, y, r, c, a = 1) => { pen.globalAlpha = clamp(a); pen.fillStyle = c; circle(x, y, r); pen.fill(); };
const ring = (r, w, c, a = 1) => { pen.globalAlpha = clamp(a); pen.strokeStyle = c; pen.lineWidth = w; circle(0, 0, r); pen.stroke(); };
const glow = (x, y, r, c, a = 1) => {
  const g = pen.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(.4, tint(c, .45)); g.addColorStop(1, tint(c, 0));
  pen.globalAlpha = clamp(a); pen.fillStyle = g; circle(x, y, r); pen.fill();
};
const lines = (c, w, a, path, cap = 'round') => { pen.globalAlpha = clamp(a); pen.strokeStyle = c; pen.lineWidth = w; pen.lineCap = cap; pen.beginPath(); path(); pen.stroke(); };
const shape = (c, a, path) => { pen.globalAlpha = clamp(a); pen.fillStyle = c; pen.beginPath(); path(); pen.fill(); };
const poly = (...p) => { p.forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)); pen.closePath(); };
const sheet = (X, Y, stops, a = 1) => { const g = pen.createLinearGradient(0, -Y, 0, Y); stops.forEach(([s, c]) => g.addColorStop(s, c)); pen.globalAlpha = a; pen.fillStyle = g; pen.fillRect(-X, -Y, X * 2, Y * 2); };
const place = (x, y, turn, size, draw) => { pen.save(); pen.translate(x, y); pen.rotate(turn); pen.scale(size, size); draw(); pen.restore(); };
const put = (path, x, y, size, turn, fill, a = 1, edge, w = .15) => place(x, y, turn, Math.max(.001, size), () => {
  pen.globalAlpha = clamp(a);
  if (edge) { pen.strokeStyle = edge; pen.lineWidth = w; pen.stroke(path); }
  if (fill) { pen.fillStyle = fill; pen.fill(path); }
});
const word = (text, x, y, size, c, turn = 0, a = 1, edge, w = 22) => place(x, y, turn, Math.max(.0001, size / 100), () => {
  pen.globalAlpha = clamp(a); pen.font = '900 100px Anybody, sans-serif'; pen.textAlign = 'center'; pen.textBaseline = 'middle';
  if (edge) { pen.strokeStyle = edge; pen.lineWidth = w; pen.strokeText(text, 0, 0); }
  if (c) { pen.fillStyle = c; pen.fillText(text, 0, 0); }
});
// Pieces that drift across the whole picture and come back on the other side.
const swarm = (n, extra = () => ({})) => spread(n, k => ({ x: rand(-.5, .5), y: ((k * 7) % n + Math.random()) / n - .5, s: rand(.6, 1.3), t: rand(0, TAU), k, ...extra(k) }));
const flow = (f, vx, vy, X, Y) => {
  f.t += tick; f.x += vx * tick / X / 2; f.y += vy * tick / Y / 2;
  if (f.x > .5) f.x -= 1; if (f.x < -.5) f.x += 1;
  if (f.y > .5) { f.y -= 1; f.x = rand(-.5, .5); } if (f.y < -.5) { f.y += 1; f.x = rand(-.5, .5); }
  return [f.x * 2 * X, f.y * 2 * Y, clamp((.5 - Math.abs(f.y)) * 8)];
};
const each = (kind, draw) => { for (const b of bits) if (b.kind === kind) draw(b, b.age / b.life); };
const throwOut = (kind, n, make) => { for (let k = 0; k < n; k++) add({ kind, life: rand(.8, 1.5), a: rand(0, TAU), v: rand(.6, 1.6), turn: rand(-1, 1), s: rand(.7, 1.3), ...(make ? make(k) : {}) }); };
const flung = (b, p, far = 1.3, from = 1) => polar(b.a, from + (1 - (1 - p) ** 2) * b.v * far);
const popIn = b => Math.min(1, b.age * 8) * (1 + .35 * Math.sin(Math.min(1, b.age * 4) * Math.PI));
const side = () => (beatCount % 2 ? 1 : -1);
const nearDisc = (min = 1.3, max = 1.8) => { const [x, y] = polar(rand(0, TAU), rand(min, max)); return { x, y }; };
const strip = (n, r, turn, draw) => { for (let k = 0; k < n; k++) { const a = k * TAU / n + turn; place(...polar(a, r), a, 1, () => draw(k)); } };

/* COME TO ME: doors opening one after another, light pouring out */
const arch = (w, h) => { pen.moveTo(-w, h); pen.lineTo(-w, -h + w); pen.arc(0, -h + w, w, Math.PI, 0); pen.lineTo(w, h); };
theme('doors', (X, Y, blue) => {
  glow(0, 0, 3.1, '#ffd98a', .35 + power * .3 + pulse * .35);
  shape('#ffd98a', .2 + pulse * .3, () => poly([-1.1, 1.3], [1.1, 1.3], [2.7, 3], [-2.7, 3]));
  const part = stride - Math.floor(stride);
  for (let k = 5; k >= 0; k--) {
    const s = 1.12 + (k + part) * .36, warm = (k - Math.floor(stride)) & 1, a = clamp(1.25 - (k + part) * .2);
    lines(warm ? '#ffd98a' : blue, .13, a * .22, () => arch(s, s * 1.22), 'butt');
    lines(warm ? '#fff3cf' : blue, .04, a, () => arch(s, s * 1.22), 'butt');
  }
  each('mote', (b, p) => dot(...flung(b, p, 1.4), .035 * b.s, '#fff3cf', 1 - p));
}, f => throwOut('mote', 4 + f * 10));

/* I LOVE YOU: a tunnel of hearts that keeps bursting outwards */
theme('hearts', (X, Y) => {
  const c = ['#ff2f63', '#ff85a8', '#ffe08a', '#ff5f8c', '#fff4f6', '#ff9f6b'], part = stride - Math.floor(stride), n = Math.floor(stride);
  for (let k = 6; k >= 0; k--) { const s = 1.24 + (k + part) * .42 + pulse * .16; put(HEART, 0, .1, s * 1.12, side() * pulse * .05, c[(((k - n) % 6) + 6) % 6], k === 6 ? 1 - part : 1); }
  each('love', (b, p) => { const [x, y] = flung(b, p, 1.5, 1.05); put(HEART, x, y, .15 * b.s * popIn(b), b.turn * .5, b.c, fadeOut(b, 3), '#ffffff', .4); });
}, f => throwOut('love', 2 + f * 6, () => ({ c: pick(['#ff2f63', '#ffe08a', '#ff5f8c']) })));

/* B.L.T: diamonds, a gold chain and camera-bright sparkle */
const GEM = new Path2D('M-.62-.62H.62L1-.18 0 .95-1-.18Z'), FACETS = new Path2D('M-1-.18H1M-.62-.62L-.36-.18 0 .95 .36-.18 .62-.62M-.36-.18L0-.62 .36-.18');
const bling = spread(26, k => ({ a: k * 2.4, r: 1.3 + (k % 9) * .19, p: rand(0, TAU), s: rand(.08, .26) }));
const gem = (x, y, s, turn, a = 1, c = '#dff6ff') => { put(GEM, x, y, s, turn, c, a, '#7ed4ff', .1); put(FACETS, x, y, s, turn, null, a, '#4aa7e0', .05); };
theme('bling', (X, Y, gold) => {
  glow(0, 0, 2.6, gold, .3 + pulse * .4);
  for (const g of bling) { const t = Math.max(0, wave(2.4, g.p)) ** 3 + pulse * .5; put(GLINT, ...polar(g.a, g.r), g.s * (.35 + t), 0, g.p > 3 ? '#ffffff' : gold, .25 + t); }
  strip(28, 1.17 + pulse * .13, stride * TAU / 56, k => { pen.rotate(Math.PI / 2); pen.globalAlpha = 1; pen.lineWidth = .055; pen.strokeStyle = k % 2 ? '#fff0b0' : gold; pen.beginPath(); pen.ellipse(0, 0, k % 2 ? .15 : .15, k % 2 ? .035 : .085, 0, 0, 7); pen.stroke(); });
  strip(6, 1.62 + pulse * .22, stride * .12 + .5, k => gem(0, 0, (k % 2 ? .2 : .3) * (1 + pulse * .4), Math.PI / 2 * 0 + wave(1.5, k) * .2 - (k * TAU / 6 + stride * .12 + .5)));
  each('flash', (b, p) => put(GLINT, b.x, b.y, .75 * b.s * Math.sin(p * Math.PI), .2, '#ffffff', 1));
  each('ice', (b, p) => { const [x, y] = flung(b, p, 1.5); gem(x, y + p * p * .5, .1 * b.s, b.turn * 4 * p, fadeOut(b)); });
}, f => { throwOut('ice', 2 + f * 6); if (f > .4) add({ kind: 'flash', life: .45, s: f, ...nearDisc(1.15, 1.8) }); });

/* MMM: a black corridor of strip lights with the hook printed across it */
let hall = 0;
theme('mmm', (X, Y, red) => {
  hall += tick * (.5 + power * .8 + pulse * 2.4);
  const part = hall % 1, n = Math.floor(hall);
  for (const s of [-1, 1]) for (const t of [-1, 1]) lines('#8d98a5', .012, .3, () => { pen.moveTo(s * .5, t * .4); pen.lineTo(s * 3.6, t * 2.9); });
  for (let k = 0; k < 8; k++) {
    const z = k + part, s = .5 * 1.42 ** z, hot = (k - n) % 3 === 0, a = clamp(z * .4) * clamp((8 - z) * .5);
    for (const [w, al] of [[.16, .16], [.035, 1]]) lines(hot ? red : '#f4f8ff', w * s * .7, al * a * (.35 + pulse * .65 + (hot ? .2 : 0)), () => { pen.moveTo(-s, -s * .8); pen.lineTo(s, -s * .8); if (hot) { pen.lineTo(s, s * .8); pen.lineTo(-s, s * .8); pen.closePath(); } }, 'butt');
  }
  [-1.42, 1.42].forEach((y, r) => { for (let k = -4; k <= 4; k++) word('MMM', k * 1.75 + (r ? -1 : 1) * ((stride * .35) % 3.5), y, .44 + pulse * .1, (k + r) % 2 ? null : red, 0, .9, (k + r) % 2 ? '#f4f8ff' : null, 2.5); });
  each('slam', (b, p) => ring(1.05 + p * b.v, .1 * (1 - p), red, 1 - p));
}, f => add({ kind: 'slam', life: .5, v: .5 + f }));

/* MY TREASURE: funky sunburst, coins and jewels for everyone */
const JEWELS = ['#ff4f9a', '#2fd6ff', '#5dff9e', '#ff8a2a', '#fff3c4', '#b06bff'];
theme('gold', (X, Y, gold) => {
  for (let k = 0; k < 16; k++) shape(k % 2 ? '#ff5fae' : gold, k % 2 ? .3 : .55 + pulse * .3, () => { const a = k * TAU / 16 + stride * TAU / 32; poly([0, 0], polar(a, 3.8), polar(a + TAU / 32, 3.8)); });
  [[1.62, '#ff5fae'], [1.45, '#ff9d3d'], [1.28, gold], [1.12, '#fff3c4']].forEach(([r, c], k) => dot(0, 0, r + pulse * (.24 - k * .04), c));
  strip(12, 1.54 + pulse * .2, -stride * TAU / 24, k => gem(0, 0, .13 * (1 + (k % 2 ? pulse : .2)), .3, 1, JEWELS[k % 6]));
  each('coin', b => {
    const x = b.x + b.vx * b.age, y = b.y - b.up * b.age + 2.4 * b.age * b.age, w = Math.cos(b.age * 9 + b.turn * 3);
    place(x, y, b.turn * .4, .15 * b.s, () => { pen.globalAlpha = fadeOut(b, 4); pen.fillStyle = '#c97f0a'; pen.beginPath(); pen.ellipse(.12, .06, Math.abs(w) + .12, 1, 0, 0, 7); pen.fill(); pen.fillStyle = '#ffd23a'; pen.beginPath(); pen.ellipse(0, 0, Math.abs(w) + .06, 1, 0, 0, 7); pen.fill(); pen.scale(Math.abs(w) + .02, 1); put(SHAPES.star[0], 0, 0, .55, 0, '#fff3c4', fadeOut(b, 4)); });
  });
}, f => throwOut('coin', 2 + f * 6, () => ({ x: rand(-1.3, 1.3), y: .9, vx: rand(-1, 1), up: rand(1.6, 3.4), life: 1.6 })));

/* BE WITH ME: two small planets that keep each other company */
const night = spread(80, k => ({ x: rand(-1, 1), y: rand(-1, 1), s: rand(.006, .02), p: rand(0, TAU) }));
const starry = (X, Y, c = '#ffffff', a = 1) => { for (const s of night) dot(s.x * X, s.y * Y, s.s, c, a * (.35 + .5 * Math.max(0, wave(1.3, s.p))) * clamp((1 - s.y) * 3)); };
theme('orbit', (X, Y, blue) => {
  glow(0, 0, 2.4, '#2b7fb8', .45 + soft * .4); starry(X, Y);
  pen.save(); pen.rotate(-.32);
  const spin = stageTime * .45, rx = 1.85, ry = 1.32, pos = o => [Math.cos(spin + o) * rx, Math.sin(spin + o) * ry];
  lines(blue, .012, .5, () => pen.ellipse(0, 0, rx, ry, 0, 0, 7));
  for (let k = 0; k < 40; k++) for (const [o, c] of [[0, '#ffc27a'], [.62, '#ff9fb8']]) dot(...pos(o - k * .03), .1 * (1 - k / 40), c, .22 * (1 - k / 40));
  const a = pos(0), b = pos(.62), mid = pos(.31);
  lines('#fff3d6', .018, .5 + soft * .5, () => { pen.moveTo(...a); pen.quadraticCurveTo(mid[0] * 1.12, mid[1] * 1.12, ...b); });
  put(HEART, mid[0] * 1.13, mid[1] * 1.13, .07 + soft * .07, .32, '#fff3d6');
  glow(...a, .5, '#ffc27a', .6 + soft * .4); dot(...a, .19 + soft * .03, '#ffc27a'); glow(...b, .4, '#ff9fb8', .6 + soft * .4); dot(...b, .14 + soft * .03, '#ff9fb8');
  lines('#ffe6c2', .03, .9, () => pen.ellipse(a[0], a[1], .32, .08, -.3, 0, 7));
  pen.restore();
  each('halo', (h, p) => ring(1.05 + p * .9, .02, blue, (1 - p) * .5));
}, () => { if (!bits.some(b => b.age < .9)) add({ kind: 'halo', life: 2.4 }); }, true);

/* SLOWMOTION: water drops hanging in the air, everything leaving a trail */
const drops = swarm(30);
const DROP = new Path2D('M0-1.25C.2-.6 .72-.2 .72 .3A.72 .72 0 0 1-.72 .3C-.72-.2-.2-.6 0-1.25Z');
theme('slow', (X, Y, pale) => {
  sheet(X, Y, [[0, '#6f7fd000'], [.45, '#6f7fd066'], [.75, '#c79ad655'], [1, '#c79ad600']]);
  for (let k = 7; k > 0; k--) for (const s of [-1, 1]) { pen.globalAlpha = .34 * (1 - k / 8); pen.strokeStyle = s < 0 ? pale : '#ffc4e1'; pen.lineWidth = .02; circle(s * k * (.1 + soft * .1) * (1 + .3 * wave(.4)), 0, 1.02); pen.stroke(); }
  for (let k = 0; k < 4; k++) { const p = (stageTime * .11 + k / 4) % 1; lines('#ffffff', .016, (1 - p) * .5, () => pen.ellipse(0, 1.55, .3 + p * 2.6, (.3 + p * 2.6) * .16, 0, 0, 7)); }
  for (const d of drops) {
    const [x, y, a] = flow(d, 0, .035 + soft * .05, X, Y), s = .085 * d.s * (1 + soft * .4);
    put(DROP, x, y, s, 0, tint(d.k % 3 ? pale : '#ffc4e1', .45), a, '#ffffff', .1); dot(x - s * .25, y + s * .2, s * .16, '#ffffff', a);
  }
}, null, true);

/* BEAUTIFUL: open sky, drifting clouds and soap bubbles */
const CLOUD = new Path2D('M-1 .4A.4 .4 0 0 1-.85-.36A.55 .55 0 0 1 .12-.62A.46 .46 0 0 1 .78-.2A.32 .32 0 0 1 1 .4Z');
const clouds = swarm(9), soap = swarm(20);
theme('sky', (X, Y) => {
  sheet(X, Y, [[0, '#4aa8ff'], [.55, '#a9dcff'], [.8, '#ffe3f1'], [1, '#ffe3f100']]);
  glow(0, 0, 2.5, '#ffffff', .65 + soft * .35);
  for (const c of clouds) { const [x, y] = flow(c, .05 + c.s * .06, 0, X * 1.35, Y); put(CLOUD, x, y * .8, .62 * c.s * (1 + soft * .12), 0, '#ffffff', .82); }
  ['#ff9fc8', '#ffd98f', '#a9f0c9', '#9fd4ff', '#c9b3ff'].forEach((c, k) => ring(1.09 + k * .05 + soft * .1, .05, c, .8));
  for (const b of soap) {
    const [x, y, a] = flow(b, Math.sin(b.t) * .1, -.12 - soft * .22, X, Y), r = .12 * b.s * (1 + soft * .3), g = pen.createLinearGradient(x - r, y - r, x + r, y + r);
    [['#ff9fe0', 0], ['#ffffff', .3], ['#8fe8ff', .6], ['#c6a4ff', 1]].forEach(([c, s]) => g.addColorStop(s, c));
    pen.globalAlpha = a; pen.strokeStyle = g; pen.lineWidth = .022; pen.fillStyle = '#ffffff40'; circle(x, y, r); pen.fill(); pen.stroke(); dot(x - r * .35, y - r * .4, r * .17, '#ffffff', a);
  }
}, null, true);

/* U: a neon magnet pulling everything towards you */
const filings = spread(90, () => ({ a: rand(0, TAU), r: rand(1, 3.4), v: rand(.3, .8) }));
theme('magnet', (X, Y, teal) => {
  glow(0, 0, 2.6, teal, .22 + pulse * .4);
  lines('#ffffff', .02, .8, () => { pen.moveTo(-X, 0); pen.lineTo(X, 0); }); lines(teal, .12, .3 + pulse * .5, () => { pen.moveTo(-X, 0); pen.lineTo(X, 0); });
  for (const f of filings) {
    f.r -= tick * f.v * (.35 + power * .6 + pulse * 2.2); if (f.r < 1) { f.r = rand(2.6, 3.4); f.a = rand(0, TAU); }
    lines(f.v > .65 ? '#ffffff' : teal, .018, clamp((3.4 - f.r) * 1.2) * .8, () => { pen.moveTo(...polar(f.a, f.r)); pen.lineTo(...polar(f.a, f.r + .06 + pulse * .28)); });
  }
  for (let k = 0; k < 4; k++) {
    const r = 1.16 + k * .22 + pulse * (.08 + k * .05), c = k % 2 ? '#8affe9' : teal;
    for (const [w, a] of [[.15, .16], [.075, .5], [.024, 1]]) lines(w < .03 ? '#ffffff' : c, w, a * (1 - k * .16) * (.55 + level[k] * .6), () => { pen.moveTo(r, -1.25 + k * .12); pen.lineTo(r, 0); pen.arc(0, 0, r, 0, Math.PI); pen.lineTo(-r, -1.25 + k * .12); });
  }
  for (const s of [-1, 1]) shape('#ffffff', 1, () => pen.rect(s * 1.16 - .1 + s * pulse * .08, -1.5, .2, .24));
});

/* IT'S OKAY: rain that eases off as the song opens up, under a warm umbrella */
const rain = swarm(110);
let calmSky = .3;
theme('umbrella', (X, Y, warm) => {
  calmSky += (power - calmSky) * Math.min(1, tick * .5);
  sheet(X, Y, [[0, tint('#ffb36b', .05 + calmSky * .25)], [.5, tint('#ff9d7a', calmSky * .5)], [.75, tint('#ffd9a0', calmSky * .55)], [1, '#ffd9a000']]);
  glow(0, 0, 2.7, warm, .25 + calmSky * .5 + soft * .2);
  for (const d of rain) {
    const [x, y, a] = flow(d, -.3, 2.6 * d.s, X, Y); if (Math.abs(x) < 1.6 && y > -1.15 && y < 1.7) continue;
    lines('#cfe4ff', .012, a * clamp(.85 - calmSky * .7), () => { pen.moveTo(x, y); pen.lineTo(x + .03, y - .26 * d.s); });
  }
  place(0, -.1, wave(.8) * .03, 1 + soft * .04, () => {
    const w = 1.72, ribs = 6;
    pen.lineCap = 'round'; pen.globalAlpha = 1; pen.strokeStyle = '#fff2dc'; pen.lineWidth = .04; pen.beginPath(); pen.moveTo(0, -1.72); pen.lineTo(0, -1.56); pen.stroke();
    for (let k = 0; k < ribs; k++) {
      const x0 = -w + k * 2 * w / ribs, x1 = x0 + 2 * w / ribs;
      pen.fillStyle = k % 2 ? '#ffe9c9' : '#ff8f5a'; pen.beginPath(); pen.moveTo(0, -1.6); pen.quadraticCurveTo(x0 * .95, -1.5, x0, -.62); pen.quadraticCurveTo((x0 + x1) / 2, -.92, x1, -.62); pen.quadraticCurveTo(x1 * .95, -1.5, 0, -1.6); pen.fill();
    }
  });
  each('splash', (b, p) => lines('#cfe4ff', .016, (1 - p) * .8, () => pen.ellipse(b.x, 1.62, .04 + p * .3, .01 + p * .05, 0, 0, 7)));
}, () => throwOut('splash', 3, () => ({ x: rand(-2.4, 2.4) })), true);

/* HELLO: bright stripes and speech bubbles greeting from everywhere */
const HI = ['HELLO', 'HI!', '안녕', 'HEY!', 'HOLA', 'こんにちは', 'HAI!'], CANDY = ['#ffdd33', '#ff5ca8', '#36e0a0', '#ffffff', '#ff8a34'];
const bubble = (text, x, y, s, turn, c, a) => place(x, y, turn, Math.max(.001, s), () => {
  const w = .62 + text.length * .27 * (/[^\x00-\xff]/.test(text) ? 1.45 : 1), h = .62;
  pen.globalAlpha = clamp(a); pen.beginPath(); pen.moveTo(-w + .3, -h); pen.arcTo(w, -h, w, h, .45); pen.arcTo(w, h, -w, h, .45); pen.lineTo(-w * .1, h); pen.lineTo(-w * .45, h + .5); pen.lineTo(-w * .5, h); pen.arcTo(-w, h, -w, -h, .45); pen.arcTo(-w, -h, w, -h, .45); pen.closePath();
  pen.strokeStyle = '#141b4d'; pen.lineWidth = .16; pen.stroke(); pen.fillStyle = c; pen.fill(); word(text, 0, .05, .8, '#141b4d', 0, a);
});
theme('hello', (X, Y, sun) => {
  pen.save(); pen.rotate(-.42);
  for (let k = -8; k < 8; k++) shape(k & 1 ? '#4f78ff' : '#2448de', .9, () => pen.rect(-5, k * .62 + (stride % 2) * .62, 10, .62));
  pen.restore();
  [['#141b4d', 1.4], ['#ff5ca8', 1.34], ['#ffffff', 1.23], [sun, 1.12]].forEach(([c, r], k) => dot(0, 0, r + pulse * (.2 - k * .03), c));
  for (let k = 0; k < 16; k++) put(SHAPES.star[0], ...polar(k * TAU / 16 + stride * .1, 1.285 + pulse * .15), .05, 0, k % 2 ? '#ff5ca8' : '#2448de');
  bubble('HELLO', -1.3, -1.32, .27 * (1 + pulse * .35), -.14, '#ffffff', 1); bubble('안녕', 1.36, .98, .27 * (1 + pulse * .35), .12, sun, 1);
  each('hi', b => bubble(b.text, b.x, b.y, .23 * popIn(b), b.turn * .3, b.c, fadeOut(b, 5)));
}, f => { if (f > .3) add({ kind: 'hi', life: 1.1, turn: rand(-1, 1), text: pick(HI), c: pick(CANDY), ...pick([{ x: 1.3, y: -1.3 }, { x: -1.4, y: 1 }, { x: 1.62, y: -.3 }, { x: -1.65, y: -.2 }, { x: 0, y: -1.62 }]) }); });

/* VolKno: the disc is the heart of an erupting volcano */
const veins = spread(9, k => { let x = (k - 4) * .28, y = .75; return spread(9, i => { const p = [x, y]; x += (k - 4) * .06 + rand(-.13, .13); y += .22; return p; }); });
theme('volcano', (X, Y, lava) => {
  glow(0, -.4, 3.2, '#ff3b0a', .45 + pulse * .55);
  for (let k = 0; k < 9; k++) dot((k - 4) * .5 + wave(.3, k) * .15, -2 + Math.abs(k - 4) * .12 + wave(.5, k * 2) * .08, .55, '#3a1410', .55);
  each('rock', b => {
    const at = t => [b.x + b.vx * t, -.7 - b.up * t + 2.6 * t * t], [x, y] = at(b.age), [u, v] = at(Math.max(0, b.age - .12));
    lines('#ff5a1f', .1 * b.s, fadeOut(b) * .5, () => { pen.moveTo(u, v); pen.lineTo(x, y); }); dot(x, y, .065 * b.s, b.age < .4 ? '#fff0b0' : '#ffb02e', fadeOut(b));
  });
  shape('#2a0d09', 1, () => poly([-.95, .3], [-1.35, .75], [-1.9, 1.1], [-3.9, 3.2], [3.9, 3.2], [1.9, 1.15], [1.4, .7], [.95, .3]));
  for (const v of veins) for (const [w, c, a] of [[.13, '#ff3b0a', .35], [.05, lava, .9], [.018, '#fff0b0', .4 + pulse * .6]]) lines(c, w * (1 + pulse), a, () => v.forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
  for (let k = 0; k < 40; k++) { const a = k * TAU / 40, r = .08 + level[k % 6] * .22 * noise(k, lastFrame); put(DROP, ...polar(a, 1.05 + pulse * .13), r, a + Math.PI / 2, k % 3 ? lava : '#ffd34a', .95); }
}, f => throwOut('rock', 4 + f * 14, () => ({ x: rand(-.5, .5), vx: rand(-1.7, 1.7), up: rand(1.8, 4), life: 1.5 })));

/* CLAP!: two big hands meeting on every beat */
const hand = (c, edge) => {
  for (const [w, col] of [[.44, edge], [.3, c]]) {
    pen.strokeStyle = col; pen.fillStyle = col; pen.lineCap = pen.lineJoin = 'round'; pen.lineWidth = w; pen.globalAlpha = 1;
    pen.beginPath(); for (let k = 0; k < 4; k++) { pen.moveTo((k - 1.5) * .34, 0); pen.lineTo((k - 1.5) * .4, -[.85, 1.05, 1, .78][k]); } pen.moveTo(.5, .45); pen.lineTo(.98, -.1); pen.stroke();
    pen.beginPath(); pen.rect(-.52, -.05, 1.04, .8); pen.fill(); pen.stroke();
  }
};
theme('clap', (X, Y, orange) => {
  for (let k = 0; k < 24; k++) shape(k % 2 ? '#2f62e8' : '#1a3aa6', .9, () => { const a = k * TAU / 24 + (beatCount % 2) * TAU / 48; poly([0, 0], polar(a, 4.4), polar(a + TAU / 24, 4.4)); });
  dot(0, 0, 1.3 + pulse * .24, orange); dot(0, 0, 1.14 + pulse * .17, '#fff3e0');
  each('snap', (b, p) => { for (let k = 0; k < 14; k++) { const a = k * TAU / 14 + b.turn; lines(k % 2 ? '#ffffff' : '#ffd23f', .06 * (1 - p), 1, () => { pen.moveTo(...polar(a, 1.35 + p * .5)); pen.lineTo(...polar(a, 1.45 + p * (.6 + b.f * .5))); }); } });
  const gap = 1.62 - pulse * .42;
  for (const s of [-1, 1]) place(s * gap, .62 - pulse * .1, s * (.5 - pulse * .42), .6, () => { pen.scale(-s, 1); hand(s < 0 ? '#ffd9b0' : '#ffb27a', '#0f1f66'); });
  each('word', b => word('CLAP!', b.x, b.y, .42 * popIn(b), '#ffd23f', b.turn * .25, fadeOut(b, 4), '#0f1f66', 30));
}, f => { add({ kind: 'snap', life: .4, f, turn: rand(0, 1) }); if (beatCount % 4 === 0) add({ kind: 'word', life: .9, turn: side(), x: side() * .95, y: -1.42 }); });

/* THANK YOU: letters and paper planes sent with thanks */
const post = swarm(15);
const PLANE = new Path2D('M-1 .05L1-.62 .32 .72 .02 .22Z'), FOLD = new Path2D('M1-.62L.02 .22-.05 .72 .2 .5');
const envelope = (x, y, s, turn, a, c = '#fffaf0') => place(x, y, turn, s, () => {
  pen.globalAlpha = clamp(a); pen.fillStyle = c; pen.strokeStyle = '#b5673a'; pen.lineWidth = .06; pen.beginPath(); pen.rect(-1, -.65, 2, 1.3); pen.fill(); pen.stroke();
  pen.beginPath(); pen.moveTo(-1, -.65); pen.lineTo(0, .18); pen.lineTo(1, -.65); pen.stroke(); put(HEART, 0, .12, .24, 0, '#e2483d', a);
});
theme('letters', (X, Y, red) => {
  glow(0, 0, 3, '#ffffff', .6 + soft * .4);
  for (const f of post) {
    const [x, y, a] = flow(f, .16 + f.s * .16 + soft * .2, -.07, X * 1.2, Y), t = Math.sin(f.t * .9) * .22, by = y + Math.sin(f.t) * .1;
    if (f.k % 3) envelope(x, by, .19 * f.s, t, a); else {
      lines('#c98a5a', .014, a * .6, () => { pen.setLineDash([.06, .06]); pen.moveTo(x - 1.1, by + .32); pen.quadraticCurveTo(x - .6, by + .4, x - .2, by + .08); }); pen.setLineDash([]);
      put(PLANE, x, by, .26 * f.s, t, '#ffffff', a, '#b5673a', .08); put(FOLD, x, by, .26 * f.s, t, null, a, '#b5673a', .05);
    }
  }
  dot(0, 0, 1.2 + soft * .08, '#fffaf0');
  strip(36, 1.12 + soft * .08, 0, k => { if (k % 2) return; shape(k % 4 ? red : '#2f6fb0', 1, () => poly([-.055, -.07], [.055, -.02], [.055, .1], [-.055, .05])); });
  each('thanks', (b, p) => word('고마워', b.x, b.y - p * .25, .3, red, b.turn * .2, Math.sin(p * Math.PI)));
}, () => { if (!bits.length) add({ kind: 'thanks', life: 2.6, turn: rand(-1, 1), ...pick([{ x: -1.2, y: -1.3 }, { x: 1.2, y: -1.3 }, { x: 1.3, y: 1.4 }, { x: -1.3, y: 1.4 }]) }); }, true);

/* HOLD IT IN: chains holding down a light that wants out */
const cracks = spread(11, k => { let a = k * TAU / 11 + rand(-.15, .15), r = 1; return spread(10, () => { const p = polar(a, r); a += rand(-.1, .1); r += .16; return p; }); });
theme('chained', (X, Y, fire) => {
  glow(0, 0, 1.5 + power * 1.3 + pulse * .6, fire, .25 + power * .4 + pulse * .35);
  const open = 2 + Math.floor(power * 6 + pulse * 3);
  for (const c of cracks) for (const [w, col, a] of [[.12, fire, .3], [.04, '#ffd9a8', 1]]) lines(col, w * (.5 + pulse), a * (.35 + power * .65), () => c.slice(0, open).forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
  const shake = pulse * .05 * side();
  for (const t of [-.62, .62]) place(0, 0, t + shake, 1, () => {
    for (const y of [-1.24, 1.24]) for (let k = -12; k <= 12; k++) {
      const x = k * .25, bow = y + Math.sign(y) * (.09 * Math.cos(x) + pulse * .13);
      for (const [w, c] of [[.1, '#0a0f1e'], [.055, k & 1 ? '#7f8db0' : '#c4cfe8']]) lines(c, w, 1, () => pen.ellipse(x, bow, .16, k & 1 ? .03 : .085, 0, 0, 7));
    }
  });
  each('ember', (b, p) => { const [x, y] = flung(b, p, .9); dot(x, y - p * .6, .03 * b.s, '#ffc58a', 1 - p); });
}, f => throwOut('ember', 3 + f * 9));

/* YAMAI: love as a fever, dizzy spirals, pills and a rising thermometer */
const pills = swarm(18);
let heat = .3;
theme('fever', (X, Y, pink) => {
  heat += (clamp(power * .75 + pulse * .4) - heat) * Math.min(1, tick * 6);
  for (let k = 0; k < 6; k++) shape(k % 2 ? '#7a2fb0' : pink, .28 + pulse * .2, () => { const a = k * TAU / 6 + stageTime * .35; for (let r = 0; r <= 4; r += .16) pen.lineTo(...polar(a + r * .75, r)); for (let r = 4; r >= 0; r -= .16) pen.lineTo(...polar(a + r * .75 + TAU / 12, r)); });
  for (const f of pills) {
    const [x, y, a] = flow(f, 0, .3 + power * .35, X, Y);
    place(x, y, f.t * .9, .13 * f.s, () => { pen.globalAlpha = a; pen.lineCap = 'round'; pen.lineWidth = .9; pen.strokeStyle = f.k % 2 ? '#7df0e4' : '#ff5f9e'; pen.beginPath(); pen.moveTo(-.55, 0); pen.lineTo(.55, 0); pen.stroke(); pen.strokeStyle = '#ffffff'; pen.beginPath(); pen.moveTo(.1, 0); pen.lineTo(.55, 0); pen.stroke(); });
  }
  const from = Math.PI * .78, sweep = Math.PI * 1.44;
  lines('#ffffff', .2, 1, () => pen.arc(0, 0, 1.2, from, from + sweep)); lines('#3b1660', .13, 1, () => pen.arc(0, 0, 1.2, from, from + sweep));
  lines('#ff2f5e', .1, 1, () => pen.arc(0, 0, 1.2, from, from + sweep * clamp(.08 + heat * .92)));
  for (let k = 0; k <= 24; k++) lines('#ffffff', .016, .9, () => { const a = from + sweep * k / 24; pen.moveTo(...polar(a, 1.33)); pen.lineTo(...polar(a, k % 4 ? 1.38 : 1.44)); });
  const bulb = polar(from, 1.2); dot(...bulb, .25 + pulse * .07, '#ffffff'); dot(...bulb, .19 + pulse * .07, '#ff2f5e');
  each('ache', (b, p) => put(HEART, b.x + Math.sin(b.age * 5) * .08, b.y - p * .7, .15 * b.s * popIn(b), b.turn * .3, '#ff8fbd', fadeOut(b, 3), '#ffffff', .25));
}, f => throwOut('ache', 1 + f * 3, () => nearDisc(1.45, 1.9)));
