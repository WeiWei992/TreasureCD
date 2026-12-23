// More themed songs, drawn behind the disc. Uses the helpers in themes.js; viz.js calls SCENES[effect].
// Sizes are in disc radii (R), measured from the middle of the disc.
const spread = (n, make) => Array.from({ length: n }, (_, k) => make(k));
const circle = (x, y, r) => { pen.beginPath(); pen.arc(x, y, Math.max(0, r), 0, 7); };
const noise = (...n) => { const s = Math.sin(n.reduce((a, v, i) => a + v * [127.1, 311.7, 74.7][i], 0)) * 43758.5; return s - Math.floor(s); };
const HEART = SHAPES.heart[0];
const fadeOut = (b, hold = 2) => Math.min(1, (1 - b.age / b.life) * hold);

/* ---------- JIKJIN: street racing ---------- */
const trails = spread(76, k => ({ a: rand(0, 6.28), p: Math.random(), v: rand(.5, 1.2), w: rand(.6, 1.8) }));
let rev = .3;
function drawRace(R, W, H, teal) {
  // light trails rushing out from behind the disc: red tail lights to the left, white and teal to the right
  pen.lineCap = 'round';
  for (const t of trails) {
    t.p += tick * t.v * (.35 + power * .8 + pulse * 2.6);
    if (t.p > 1) { t.p = 0; t.a = rand(0, 6.28); }
    const near = t.p * t.p, r0 = 1 + near * 2.4, r1 = r0 + (.1 + near * .9) * (.6 + pulse * 1.4);
    const [cx, cy] = [Math.cos(t.a), Math.sin(t.a)];
    pen.globalAlpha = Math.min(1, t.p * 5) * (.35 + .55 * near + pulse * .2);
    pen.strokeStyle = cx < -.1 ? '#ff2a3d' : t.w > 1.2 ? teal : '#ffffff';
    pen.lineWidth = t.w * (.5 + near * 2.2);
    pen.beginPath(); pen.moveTo(cx * r0 * R, cy * r0 * R); pen.lineTo(cx * r1 * R, cy * r1 * R); pen.stroke();
  }
  // chequered flags
  for (const side of [-1, 1]) {
    pen.save();
    pen.translate(side * R * 1.42, -side * R * 1.38);
    pen.rotate(-.16);
    const s = R * .115;
    for (let x = 0; x < 9; x++) for (let y = 0; y < 5; y++) {
      const wave = Math.sin(x * .8 - stageTime * 6) * s * (.35 + pulse * .9);
      pen.globalAlpha = .92;
      pen.fillStyle = (x + y) % 2 ? '#ffffff' : '#11151d';
      pen.fillRect((x - 4.5) * s, (y - 2.5) * s + wave, s + .5, s + .5);
    }
    pen.restore();
  }
  // rev counter
  rev += (Math.min(1, .16 + power * .42 + pulse * .5) - rev) * Math.min(1, tick * 14);
  const from = Math.PI * .75, sweep = Math.PI * 1.5, ticks = 54;
  pen.globalAlpha = .9; pen.strokeStyle = '#0a0d14'; pen.lineWidth = R * .3; pen.lineCap = 'butt';
  pen.beginPath(); pen.arc(0, 0, R * 1.24, from - .06, from + sweep + .06); pen.stroke();
  for (let k = 0; k <= ticks; k++) {
    const u = k / ticks, a = from + sweep * u, major = k % 6 === 0, on = u <= rev;
    pen.globalAlpha = on ? 1 : .28;
    pen.strokeStyle = u > .78 ? '#ff2a3d' : on ? teal : '#ffffff';
    pen.lineWidth = R * (major ? .036 : .022);
    pen.beginPath(); pen.moveTo(...polar(a, R * 1.12)); pen.lineTo(...polar(a, R * (major ? 1.25 : 1.2))); pen.stroke();
    if (major) {
      pen.fillStyle = u > .78 ? '#ff2a3d' : '#ffffff';
      pen.globalAlpha = on ? 1 : .55;
      pen.font = `800 ${R * .1}px Anybody, sans-serif`; pen.textAlign = 'center'; pen.textBaseline = 'middle';
      pen.fillText(k / 6, ...polar(a, R * 1.33));
    }
  }
  for (const b of bits) if (b.kind === 'spark') {
    const x = b.x + b.vx * b.age, y = b.y + b.vy * b.age + 2.2 * b.age * b.age;
    pen.globalAlpha = fadeOut(b); pen.strokeStyle = b.age < .2 ? '#fff3c4' : '#ffa02e'; pen.lineWidth = R * .02; pen.lineCap = 'round';
    pen.beginPath(); pen.moveTo(x * R, y * R); pen.lineTo((x - b.vx * .06) * R, (y - (b.vy + 4.4 * b.age) * .06) * R); pen.stroke();
  }
}

/* ---------- DARARI: soft, romantic, bright ---------- */
const WASH = [['#ffffff', -.55, -.5, 1.5], ['#ffb3cd', .7, -.35, 1.35], ['#ffe2b0', -.75, .55, 1.25], ['#d6c6ff', .6, .7, 1.3], ['#c4ecff', -.1, -1.05, 1.1]];
const floaters = spread(24, k => ({ x: Math.random() - .5, y: Math.random() - .5, s: rand(.05, .15), sway: rand(0, 6.28), v: rand(.02, .045), bubble: k % 3 === 0, c: ['#ff86ab', '#ffa9c4', '#ff6f9c', '#ffffff'][k % 4] }));
const glints = spread(16, k => ({ a: k * 2.4, r: rand(1.25, 2.2), s: rand(.05, .12), p: rand(0, 6.28) }));
const GLINT = new Path2D('M0-1Q.1-.1 1 0Q.1 .1 0 1Q-.1 .1-1 0Q-.1-.1 0-1Z');
function drawRomance(R, W, H) {
  WASH.forEach(([c, x, y, s], k) => {
    const cx = (x + Math.sin(stageTime * .3 + k) * .12) * R * 1.5, cy = (y + Math.cos(stageTime * .25 + k * 2) * .1) * R * 1.4, r = R * s * (1 + soft * .3);
    const g = pen.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, tint(c, .85)); g.addColorStop(1, tint(c, 0));
    pen.globalAlpha = 1; pen.fillStyle = g; circle(cx, cy, r); pen.fill();
  });
  for (const b of bits) if (b.kind === 'ripple') {
    const p = b.age / b.life, s = R * (1.15 + (1 - (1 - p) ** 2) * 1.05);
    pen.save(); pen.translate(0, R * .08); pen.scale(s, s);
    pen.globalAlpha = (1 - p) * .75 * b.force; pen.strokeStyle = '#ff6f9c'; pen.lineWidth = .035 * (1 - p) + .008; pen.stroke(HEART);
    pen.restore();
  }
  for (const f of floaters) {
    f.y -= tick * f.v * (1 + soft); f.sway += tick * .8;
    if (f.y < -.5) { f.y = .5; f.x = Math.random() - .5; }
    const x = f.x * W + Math.sin(f.sway) * R * .12, y = f.y * H, s = R * f.s * (1 + soft * .3);
    pen.save(); pen.translate(x, y);
    pen.globalAlpha = Math.min(1, (.5 - Math.abs(f.y)) * 7) * .85;
    if (f.bubble) {
      pen.strokeStyle = '#ffffff'; pen.lineWidth = 1.5; pen.fillStyle = '#ffffff55';
      circle(0, 0, s); pen.fill(); pen.stroke();
      pen.fillStyle = '#ffffff'; circle(-s * .35, -s * .35, s * .16); pen.fill();
    } else { pen.rotate(Math.sin(f.sway) * .3); pen.scale(s, s); pen.fillStyle = f.c; pen.fill(HEART); }
    pen.restore();
  }
  // a lace edge around the disc
  const lace = 22, ring = R * (1.06 + soft * .07);
  pen.globalAlpha = .95; pen.fillStyle = '#ffffff';
  pen.beginPath();
  for (let k = 0; k < lace; k++) { const [x, y] = polar(k * 6.2832 / lace, ring); pen.moveTo(x, y); pen.arc(x, y, R * .16, 0, 7); }
  pen.fill();
  pen.fillStyle = '#ffa9c4';
  for (let k = 0; k < lace; k++) { circle(...polar(k * 6.2832 / lace, ring + R * .07), R * .035); pen.fill(); }
  pen.fillStyle = '#ffffff';
  for (const g of glints) {
    const tw = Math.max(0, Math.sin(stageTime * 1.6 + g.p)), [x, y] = polar(g.a, g.r * R);
    pen.save(); pen.translate(x, y); pen.scale(g.s * R * (.5 + tw + soft * .5), g.s * R * (.5 + tw + soft * .5));
    pen.globalAlpha = .35 + .65 * tw; pen.fill(GLINT); pen.restore();
  }
}

/* ---------- B.O.M.B: retro pop crush ---------- */
const BURST = new Path2D('M' + spread(36, k => polar(k * Math.PI / 18, k % 2 ? .76 : .92 + .12 * noise(k)).map(n => n.toFixed(3)).join(' ')).join('L') + 'Z');
const drawBomb = (x, y, s) => {
  pen.save(); pen.translate(x, y); pen.rotate(.25 + Math.sin(stageTime * 5) * .06); pen.scale(s, s);
  pen.globalAlpha = 1; pen.lineCap = pen.lineJoin = 'round';
  pen.strokeStyle = '#fff3d6'; pen.lineWidth = .16; pen.beginPath(); pen.moveTo(0, -1); pen.quadraticCurveTo(.1, -1.7, .7, -1.6); pen.stroke();
  pen.fillStyle = '#1c1a24'; pen.fillRect(-.3, -1.15, .6, .4); circle(0, 0, .92); pen.fill();
  pen.strokeStyle = '#fff3d6'; pen.lineWidth = .1; pen.stroke();
  pen.lineWidth = .14; pen.beginPath(); pen.arc(0, 0, .62, 3.5, 4.4); pen.stroke();
  pen.save(); pen.translate(.05, .12); pen.scale(.42, .42); pen.fillStyle = '#ff7aa8'; pen.fill(HEART); pen.restore();
  pen.translate(.78, -1.6); pen.scale(.4 + pulse * .5, .4 + pulse * .5); pen.fillStyle = '#ffd23f'; pen.fill(SHAPES.burst[0]);
  pen.restore();
};
function drawRetro(R, W, H) {
  // comic dots
  const gap = R * .2;
  pen.globalAlpha = .3; pen.fillStyle = '#fff3d6';
  pen.beginPath();
  for (let j = Math.ceil(-H / 2 / gap); j * gap < H / 2; j++) for (let i = Math.ceil(-W / 2 / gap); i * gap < W / 2; i++) {
    const x = (i + (j % 2 ? .5 : 0)) * gap, y = j * gap, d = Math.hypot(x, y) / R;
    const r = gap * .42 * Math.max(0, Math.min(1, (d - 1.2) * .55)) * (.7 + pulse * .6);
    if (r > .4 && d < 3.4) { pen.moveTo(x + r, y); pen.arc(x, y, r, 0, 7); }
  }
  pen.fill();
  // comic burst and record stripes
  const jolt = (beatCount % 2 ? .09 : -.09), big = R * (1.78 + pulse * .42);
  pen.save(); pen.rotate(jolt); pen.scale(big, big); pen.globalAlpha = 1;
  pen.lineJoin = 'round'; pen.lineWidth = .06; pen.strokeStyle = '#1c1a24'; pen.stroke(BURST); pen.fillStyle = '#ef4634'; pen.fill(BURST); pen.restore();
  [['#ff8a2a', 1.34], ['#ffc93c', 1.24], ['#fff3d6', 1.14]].forEach(([c, r], k) => { pen.fillStyle = c; circle(0, 0, R * (r + pulse * (.2 - k * .03))); pen.fill(); });
  for (const b of bits) if (b.kind === 'crush') {
    const p = b.age / b.life;
    pen.save(); pen.translate((b.x + Math.sin(b.age * 4 + b.turn) * .1) * R, (b.y - p * b.rise) * R); pen.rotate(b.turn * .4); pen.scale(b.size * R, b.size * R);
    pen.globalAlpha = fadeOut(b, 3); pen.lineJoin = 'round'; pen.strokeStyle = '#1c1a24'; pen.lineWidth = .28; pen.stroke(HEART); pen.fillStyle = b.c; pen.fill(HEART); pen.restore();
  } else if (b.kind === 'word') {
    const pop = Math.min(1, b.age * 9);
    pen.save(); pen.translate(b.x * R, b.y * R); pen.rotate(b.turn); pen.scale(pop, pop);
    pen.globalAlpha = fadeOut(b, 4); pen.font = `900 ${R * .36}px Anybody, sans-serif`; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.lineJoin = 'round';
    pen.strokeStyle = '#1c1a24'; pen.lineWidth = R * .1; pen.strokeText(b.text, 0, 0); pen.fillStyle = '#ffd23f'; pen.fillText(b.text, 0, 0); pen.restore();
  }
  drawBomb(-R * 1.45, R * 1.02, R * .28 * (1 + pulse * .3));
  sticker('heart', R * 1.5, -R * 1.02, R * .26 * (1 + pulse * .4), .25, 1);
}

/* ---------- BOY: cyber-futuristic streetwear ---------- */
let hud = 0;
const HEX = spread(6, k => polar(k * Math.PI / 3 + Math.PI / 6, 1));
function drawCyber(R, W, H, blue) {
  const s = R * .27, pink = '#ff4ff0';
  for (let j = Math.ceil(-H / 2 / (s * 1.5)); j * s * 1.5 < H / 2; j++) for (let i = Math.ceil(-W / 2 / (s * 1.732)) - 1; i * s * 1.732 < W / 2; i++) {
    const x = (i + (j & 1) * .5) * s * 1.732, y = j * s * 1.5, d = Math.hypot(x, y) / R;
    if (d > 3 || d < .8) continue;
    const lit = noise(i, j, beatCount) > .86, fade = 1 - d / 3;
    pen.beginPath(); HEX.forEach(([hx, hy], k) => k ? pen.lineTo(x + hx * s * .92, y + hy * s * .92) : pen.moveTo(x + hx * s * .92, y + hy * s * .92)); pen.closePath();
    if (lit) { pen.globalAlpha = fade * (.18 + pulse * .8); pen.fillStyle = noise(j, i) > .7 ? pink : blue; pen.fill(); }
    pen.globalAlpha = fade * .3; pen.strokeStyle = blue; pen.lineWidth = 1; pen.stroke();
  }
  // display rings that click back and forth
  hud += ((beatCount % 2) - hud) * Math.min(1, tick * 14);
  pen.lineCap = 'butt';
  const arcs = (r, n, fill, shift, colour, w) => {
    pen.strokeStyle = colour; pen.lineWidth = w * R;
    for (let k = 0; k < n; k++) { const a = (k + shift) * 6.2832 / n; pen.beginPath(); pen.arc(0, 0, r * R, a, a + fill * 6.2832 / n); pen.stroke(); }
  };
  pen.globalAlpha = .75; arcs(1.13 + pulse * .1, 40, .55, hud * .5, blue, .05);
  pen.globalAlpha = 1; arcs(1.24 + pulse * .13, 3, .62, hud * .22, '#ffffff', .022);
  arcs(1.31 + pulse * .16, 4, .3, .12 - hud * .28, pink, .045);
  for (let k = 0; k < 96; k++) {
    const a = k * 6.2832 / 96, v = level[Math.min(5, Math.floor(Math.abs(k / 48 - 1) * 6))] * (.4 + .6 * noise(k, lastFrame));
    pen.globalAlpha = .85; pen.strokeStyle = k % 8 ? blue : '#ffffff'; pen.lineWidth = R * .018;
    pen.beginPath(); pen.moveTo(...polar(a, R * (1.42 + pulse * .17))); pen.lineTo(...polar(a, R * (1.45 + pulse * .17 + v * .34))); pen.stroke();
  }
  // target brackets close in on the beat
  const q = R * (1.62 - pulse * .16), l = R * .24;
  pen.globalAlpha = .95; pen.strokeStyle = '#ffffff'; pen.lineWidth = R * .028;
  for (const x of [-1, 1]) for (const y of [-1, 1]) { pen.beginPath(); pen.moveTo(x * q, y * (q - l)); pen.lineTo(x * q, y * q); pen.lineTo(x * (q - l), y * q); pen.stroke(); }
  pen.fillStyle = '#ffffff'; pen.font = `700 ${R * .085}px Anybody, monospace`; pen.textBaseline = 'middle'; pen.globalAlpha = .9;
  pen.textAlign = 'right'; pen.fillText('BEAT ' + String(beatCount).padStart(3, '0'), R * 1.62, R * 1.765);
  for (let k = 0, x = -1.62; k < 26; k++) { const w = .008 + noise(k) * .026; pen.fillRect(x * R, R * 1.7, w * R, R * .13); x += w + .014; }
  for (const b of bits) if (b.kind === 'shard') {
    const r = 1 + b.v * (1 - (1 - b.age / b.life) ** 2), [x, y] = polar(b.a, r * R);
    pen.save(); pen.translate(x, y); pen.rotate(b.a + b.spin * b.age); pen.scale(b.size * R, b.size * R);
    pen.globalAlpha = fadeOut(b) * .9;
    const g = pen.createLinearGradient(-1, -.5, 1, .5); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, b.c); g.addColorStop(1, tint(b.c, .15));
    pen.fillStyle = g; pen.beginPath(); pen.moveTo(1.3, 0); pen.lineTo(-.3, .5); pen.lineTo(-.9, -.1); pen.lineTo(-.1, -.45); pen.fill();
    pen.restore();
  }
}

/* ---------- ORANGE: bittersweet golden hour in autumn ---------- */
const MAPLE = new Path2D('M0-1L.17-.62 .38-.72 .33-.32 .62-.5 .68-.3 .98-.27 .78-.02 .88 .12 .42 .36 .46 .54 .05 .46 .04 1-.04 1-.05 .46-.46 .54-.42 .36-.88 .12-.78-.02-.98-.27-.68-.3-.62-.5-.33-.32-.38-.72-.17-.62Z');
const falling = spread(17, k => ({ x: Math.random() - .5, y: (k + Math.random()) / 17 - .5, s: rand(.07, .15), turn: rand(0, 6.28), sway: rand(0, 6.28), flip: rand(0, 6.28), c: ['#ffb13d', '#f0702a', '#c93a22', '#ffd27a', '#8f2438'][k % 5] }));
const birds = spread(6, k => ({ x: -.32 + k * .06 + rand(-.02, .02), y: -.31 + Math.abs(k - 2.2) * .022, s: rand(.055, .085), p: rand(0, 6) }));
function drawSunset(R, W, H) {
  const sea = R * .7;
  const sky = pen.createLinearGradient(0, -R * 2.3, 0, sea);
  for (const [stop, c] of [[0, '#4a1d4700'], [.3, '#7d2b5acc'], [.62, '#d9513f'], [.86, '#ff9440'], [1, '#ffc765']]) sky.addColorStop(stop, c);
  pen.globalAlpha = 1; pen.fillStyle = sky; pen.fillRect(-W / 2, -R * 2.3, W, sea + R * 2.3);
  const deep = pen.createLinearGradient(0, sea, 0, R * 2.3);
  deep.addColorStop(0, '#c9503f'); deep.addColorStop(.35, '#8a2f52'); deep.addColorStop(1, '#4a1d4700');
  pen.fillStyle = deep; pen.fillRect(-W / 2, sea, W, R * 1.6);
  const r = R * (1.9 + soft * .5), sun = pen.createRadialGradient(0, 0, R * .8, 0, 0, r);
  sun.addColorStop(0, '#fff0b8'); sun.addColorStop(.25, tint('#ffd070', .7 + soft * .3)); sun.addColorStop(1, '#ffb04000');
  pen.fillStyle = sun; circle(0, 0, r); pen.fill();
  // long thin clouds
  for (let k = 0; k < 7; k++) {
    const x = Math.sin(k * 2.7 + stageTime * .03) * W * .34, y = -R * (1.55 - k * .3), w = R * (1 + noise(k) * 1.1);
    const g = pen.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, '#ffd9a000'); g.addColorStop(.5, k % 2 ? '#ffe0ad' : '#e0607a'); g.addColorStop(1, '#ffd9a000');
    pen.globalAlpha = .42; pen.fillStyle = g; pen.beginPath(); pen.ellipse(x, y, w, R * (.022 + noise(k, 2) * .03), 0, 0, 7); pen.fill();
  }
  // the sun's path on the water ripples with the song
  pen.fillStyle = '#ffe3a0';
  for (let k = 0; k < 20; k++) {
    const y = sea + R * (.05 + k * .075), w = R * (.95 - k * .022) * (.45 + .55 * noise(k, 5)) * (.75 + .25 * Math.sin(stageTime * 1.7 + k * 1.9) + level[k % 6] * .5);
    pen.globalAlpha = Math.max(0, .85 - k * .038);
    pen.beginPath(); pen.ellipse(Math.sin(stageTime * .9 + k * 1.3) * R * .07, y, w, R * .016, 0, 0, 7); pen.fill();
  }
  // birds heading home
  pen.strokeStyle = '#4a1d47'; pen.lineCap = pen.lineJoin = 'round'; pen.lineWidth = R * .022; pen.globalAlpha = .85;
  for (const b of birds) {
    b.x += tick * .006; if (b.x > .5) b.x = -.5;
    const s = b.s * R, x = b.x * W, y = b.y * H, lift = s * (.75 + .45 * Math.sin(stageTime * 5 + b.p));
    pen.beginPath(); pen.moveTo(x - s, y); pen.quadraticCurveTo(x - s * .45, y - lift, x, y); pen.quadraticCurveTo(x + s * .45, y - lift, x + s, y); pen.stroke();
  }
  for (const l of falling) {
    l.sway += tick * .9; l.flip += tick * .8; l.turn += tick * .4 * Math.cos(l.sway);
    l.x += tick * (.01 + .04 * Math.sin(l.sway)) * (1 + soft); l.y += tick * (.04 + l.s * .25) * (.8 + soft * .5);
    if (l.y > .5) { l.y = -.5; l.x = Math.random() - .5; }
    if (l.x > .5) l.x -= 1;
    pen.save(); pen.translate(l.x * W, l.y * H); pen.rotate(l.turn); pen.scale(l.s * R * (.4 + .6 * Math.abs(Math.cos(l.flip))), l.s * R);
    pen.globalAlpha = Math.min(1, (.5 - Math.abs(l.y)) * 7); pen.fillStyle = l.c; pen.fill(MAPLE);
    pen.strokeStyle = '#4a1d4766'; pen.lineWidth = .06; pen.stroke(MAPLE); pen.restore();
  }
}

/* ---------- GOING CRAZY: retro electro dance floor ---------- */
const NEON = ['#ff2fb9', '#22e6ff', '#ffe23d', '#7a5cff', '#45ff9a'];
const spots = spread(46, k => ({ a: rand(0, 6.28), r: rand(1.2, 3), s: rand(.025, .06), c: NEON[k % 5] }));
const MEMPHIS = {
  triangle: new Path2D('M0-1L.95 .7-.95 .7Z'), squiggle: new Path2D('M-1.2 .2L-.8-.4-.4 .4 0-.4 .4 .4 .8-.4 1.2 .2'),
  plus: new Path2D('M-.8 0H.8M0-.8V.8'), ring: new Path2D('M.8 0A.8 .8 0 1 1-.8 0A.8 .8 0 1 1 .8 0Z'),
};
let floorRun = 0;
function drawElectro(R, W, H, pink) {
  // mirror-ball dots
  for (const s of spots) {
    const [x, y] = polar(s.a + Math.sin(stageTime * .35 + s.r * 3) * .35, s.r * R);
    pen.globalAlpha = .3 + .6 * pulse; pen.fillStyle = s.c;
    pen.beginPath(); pen.ellipse(x, y * .8 - R * .3, s.s * R * (1 + pulse * .5), s.s * R * .65, s.a, 0, 7); pen.fill();
  }
  // dance floor running towards you, tiles changing on every beat
  const edge = R * .62, depth = H / 2 - edge;
  floorRun += tick * (.55 + power * .9 + pulse * 1.2);
  const step = Math.floor(floorRun), part = floorRun - step, at = d => edge + depth / d, wide = R * .95;
  const haze = pen.createLinearGradient(0, edge - R * .5, 0, edge + R * .25);
  haze.addColorStop(0, tint(pink, 0)); haze.addColorStop(.66, tint(pink, .55)); haze.addColorStop(1, tint(pink, 0));
  pen.globalAlpha = 1; pen.fillStyle = haze; pen.fillRect(-W / 2, edge - R * .5, W, R * .75);
  for (let n = 1; n < 11; n++) {
    const d0 = Math.max(.8, n - part), d1 = n + 1 - part;
    for (let c = -7; c < 7; c++) {
      const v = noise(c, n + step, beatCount);
      if (v < .62) continue;
      pen.globalAlpha = Math.min(.9, (.22 + pulse * .75) * Math.min(1, 3.4 / d1)); pen.fillStyle = NEON[Math.floor(v * 1000) % 5];
      pen.beginPath(); pen.moveTo(c * wide / d0, at(d0)); pen.lineTo((c + 1) * wide / d0, at(d0)); pen.lineTo((c + 1) * wide / d1, at(d1)); pen.lineTo(c * wide / d1, at(d1)); pen.fill();
    }
  }
  pen.strokeStyle = '#22e6ff'; pen.lineWidth = 1.3;
  pen.beginPath();
  for (let c = -16; c <= 16; c++) { pen.moveTo(c * wide / 11, at(11)); pen.lineTo(c * wide / .8, at(.8)); }
  for (let n = 1; n < 12; n++) { const y = at(Math.max(.8, n - part)); pen.moveTo(-W / 2, y); pen.lineTo(W / 2, y); }
  pen.globalAlpha = .55; pen.stroke();
  // light bars
  for (const side of [-1, 1]) for (let c = 0; c < 4; c++) for (let k = 0; k < 13; k++) {
    const on = k / 13 < level[side < 0 ? c : 5 - c] * 1.05;
    pen.globalAlpha = on ? 1 : .13; pen.fillStyle = k > 9 ? '#ff2fb9' : k > 6 ? '#ffe23d' : '#22e6ff';
    pen.fillRect(side * R * (1.42 + c * .14) - R * .055, R * (.5 - k * .1), R * .11, R * .065);
  }
  // neon tubes round the disc
  for (const [r, c] of [[1.1 + pulse * .13, pink], [1.23 + pulse * .2, '#22e6ff']])
    for (const [w, a, col] of [[.13, .2, c], [.06, .55, c], [.022, 1, '#ffffff']]) { pen.globalAlpha = a; pen.strokeStyle = col; pen.lineWidth = w * R; circle(0, 0, r * R); pen.stroke(); }
  pen.lineCap = pen.lineJoin = 'round';
  for (const b of bits) if (b.kind === 'memphis') {
    const pop = Math.min(1, b.age * 8), s = b.size * R * pop * (1 + .3 * Math.sin(Math.min(1, b.age * 4) * Math.PI));
    pen.save(); pen.translate(b.x * R, b.y * R); pen.rotate(b.turn + Math.sin(b.age * 7) * .2); pen.scale(s, s);
    for (const [w, a] of [[.6, .25], [.24, 1]]) { pen.globalAlpha = a * fadeOut(b, 3); pen.strokeStyle = b.c; pen.lineWidth = w; pen.stroke(MEMPHIS[b.shape]); }
    pen.restore();
  }
}

const SCENES = { race: drawRace, romance: drawRomance, retro: drawRetro, cyber: drawCyber, sunset: drawSunset, electro: drawElectro, stadium: drawStadium, spring: (...a) => drawSpring(...a) };
const GENTLE = new Set(['spring', 'romance', 'sunset']);      // the disc breathes instead of bouncing
Object.assign(ON_BEAT, {
  race(force) { for (let n = 0; n < 4 + force * 12; n++) { const a = rand(.3, 2.84); add({ kind: 'spark', life: rand(.35, .8), x: Math.cos(a) * 1.1, y: Math.sin(a) * 1.1, vx: rand(-2.6, 2.6), vy: rand(-2.4, .4) }); } },
  romance(force) { if (!bits.some(b => b.age < .7)) add({ kind: 'ripple', life: 2, force: .4 + force * .6 }); },
  retro(force) {
    for (let n = 0; n < 1 + force * 2; n++) { const [x, y] = polar(rand(0, 6.28), rand(1.25, 2)); add({ kind: 'crush', life: rand(1, 1.7), x, y, rise: rand(.5, 1.1), turn: rand(-1, 1), size: rand(.1, .2), c: pick(['#ff7aa8', '#ef4634', '#fff3d6', '#ffd23f']) }); }
    if (beatCount % 4 === 1) add({ kind: 'word', life: 1.1, x: pick([-1, 1]) * rand(.7, 1.1), y: pick([-1.42, 1.3]), turn: rand(-.25, .25), text: pick(['BOOM!', 'POP!', 'LOVE!']) });
  },
  cyber(force) { for (let n = 0; n < 3 + force * 9; n++) add({ kind: 'shard', life: rand(.5, 1), a: rand(0, 6.28), v: rand(.5, 1.5), spin: rand(-3, 3), size: rand(.06, .17), c: pick(['#35a7ff', '#8fe3ff', '#ff4ff0']) }); },
  electro(force) { for (let n = 0; n < 1 + force * 2; n++) { const [x, y] = polar(rand(3, 6.4), rand(1.4, 2)); add({ kind: 'memphis', life: rand(.7, 1.3), x, y, turn: rand(-.8, .8), size: rand(.11, .2), shape: pick(Object.keys(MEMPHIS)), c: pick(NEON) }); } },
});
