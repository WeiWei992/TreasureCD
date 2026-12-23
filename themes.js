// Artwork for the themed songs. viz.js calls these behind or in front of the main effect.
// `bits` are short-lived pieces thrown out by a beat: { kind, age, life, ... }, in units of the disc radius.
const bits = [];
let tick = 0, stageTime = 0, beatCount = 0;
const rand = (a, b) => a + Math.random() * (b - a), pick = list => list[Math.floor(Math.random() * list.length)];
const tint = (hex, a) => hex + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
const polar = (angle, r) => [Math.cos(angle) * r, Math.sin(angle) * r];
const add = bit => { if (bits.length < 170) bits.push({ age: 0, ...bit }); };

function stepThemes(dt) {
  tick = dt;
  stageTime += dt;
  for (let i = bits.length - 1; i >= 0; i--) if ((bits[i].age += dt) > bits[i].life) bits.splice(i, 1);
}
function resetThemes() { bits.length = 0; stageTime = beatCount = 0; }

// What each beat throws out. `force` is 0 to 1.
const ON_BEAT = {
  spikes(force) {
    for (let n = 0; n < 1 + Math.round(force * 3); n++) {
      const angle = rand(0, 6.28), path = [];
      let a = angle;
      for (let r = 1; r < 1.5 + force; r += .13) path.push(polar(a += rand(-.13, .13), r));
      const fork = path.slice(Math.floor(path.length / 2), Math.floor(path.length / 2) + 1);
      for (let r = 1.6, b = a + .1; r < 1.6 + force * .6; r += .13) fork.push(polar(b += rand(0, .16), r));
      add({ kind: 'bolt', life: .3, path, fork });
    }
    for (let n = 0; n < force * 7; n++)
      add({ kind: 'slice', life: rand(.08, .2), x: rand(-2, 2), y: rand(-1.1, 1.1), w: rand(.15, .8), h: rand(.015, .07), white: Math.random() < .3 });
  },
  bars(force) {
    const [x, y] = polar(rand(0, 6.28), rand(1.5, 2.2));
    if (beatCount % 2) add({ kind: 'mark', life: 1.3, x, y, turn: rand(-.4, .4), shape: pick(['cross', 'arrow', 'zigzag', 'ring']), size: rand(.2, .3) });
    else add({ kind: 'splat', life: 1.8, x, y, red: Math.random() < .7, drip: rand(.2, .5) * force,
      dots: Array.from({ length: 34 }, () => [...polar(rand(0, 6.28), Math.random() ** 1.6 * .34), rand(.008, .035)]) });
  },
  mesh(force) {
    for (let n = 0; n < 1 + Math.round(force); n++) {
      const [x, y] = polar(rand(0, 6.28), rand(1.3, 2.15));
      add({ kind: 'sticker', life: rand(.9, 1.6), x, y, turn: rand(-.6, .6), shape: pick(STICKERS), size: rand(.17, .3) });
    }
    for (let n = 0; n < force * 14; n++) {
      const [vx, vy] = polar(rand(0, 6.28), rand(1.2, 3));
      add({ kind: 'confetti', life: rand(.9, 1.6), vx, vy: vy - 1, spin: rand(-9, 9), colour: pick(PARTY) });
    }
  },
  stadium(force) { add({ kind: 'hit', life: .95, force }); },
};

/* ---------- SHOCK: cyber-industrial, electric ---------- */
function shockBack(R, W, H, volt) {
  const gap = R * .42;
  pen.fillStyle = volt;
  for (let x = -Math.floor(W / 2 / gap); x <= W / 2 / gap; x++) for (let y = -Math.floor(H / 2 / gap); y <= H / 2 / gap; y++) {
    const far = Math.hypot(x * gap, y * gap) / R;
    if (far > 3) continue;
    pen.globalAlpha = (.12 + pulse * .35) * (1 - far / 3);
    pen.fillRect(x * gap - 3, y * gap - .5, 7, 1);
    pen.fillRect(x * gap, y * gap - 3.5, 1, 7);
  }
  // hazard stripes along the top and bottom of the waveform
  pen.lineWidth = R * .05;
  pen.strokeStyle = volt;
  for (const side of [-1, 1]) for (let k = 0; k < 7; k++) {
    pen.globalAlpha = .28 + .6 * pulse;
    const x = side * R * 1.34 + (k - 3) * R * .11, y = side * R * 1.3;
    pen.beginPath(); pen.moveTo(x - R * .05, y + R * .06); pen.lineTo(x + R * .05, y - R * .06); pen.stroke();
  }
}
function shockFront(R, volt) {
  for (const b of bits) {
    const left = 1 - b.age / b.life;
    if (b.kind === 'bolt') {
      pen.lineJoin = 'bevel';
      for (const [w, colour, a] of [[9, volt, .16], [4, volt, .5], [1.6, '#ffffff', 1]]) {
        pen.strokeStyle = colour; pen.lineWidth = w; pen.globalAlpha = a * left;
        pen.beginPath();
        for (const line of [b.path, b.fork]) line.forEach(([x, y], i) => i ? pen.lineTo(x * R, y * R) : pen.moveTo(x * R, y * R));
        pen.stroke();
      }
    } else if (b.kind === 'slice') {
      pen.globalAlpha = .85 * left;
      pen.fillStyle = b.white ? '#ffffff' : volt;
      pen.fillRect(b.x * R, b.y * R, b.w * R, b.h * R);
    }
  }
}

/* ---------- IF I: raw street, spray paint ---------- */
const CROWN = new Path2D('M-1 .5L-1.08-.42-.5 .02-.02-.72 .46 .02 1.05-.46 1 .5Z');
const SPRAY = Array.from({ length: 900 }, () => [rand(0, 6.28), 1.22 + (Math.random() + Math.random() + Math.random() - 1.5) * .5, rand(.4, 1.5), rand(.15, .75)]);
const GRIT = Array.from({ length: 420 }, () => [rand(-.5, .5), rand(-.5, .5), rand(.5, 1.7), rand(.03, .13)]);
const DRIPS = Array.from({ length: 9 }, (_, k) => [(k - 4) * .23 + rand(-.07, .07), rand(.25, .95), rand(.022, .045)]);
let wall = null;
// The wall never changes, so it is painted once and reused.
function paintWall(R, W, H, dpr, red) {
  wall = document.createElement('canvas');
  wall.width = W * dpr; wall.height = H * dpr;
  const w = wall.getContext('2d');
  w.scale(dpr, dpr); w.translate(W / 2, H / 2);
  w.fillStyle = '#ffffff';
  for (const [x, y, s, a] of GRIT) { w.globalAlpha = a * Math.min(1, (.5 - Math.abs(y)) * 6); w.fillRect(x * W, y * H, s, s); }
  w.fillStyle = w.strokeStyle = red;
  const haze = w.createRadialGradient(0, 0, R * .8, 0, 0, R * 1.75);
  haze.addColorStop(0, tint(red, .55)); haze.addColorStop(.45, tint(red, .3)); haze.addColorStop(1, tint(red, 0));
  w.globalAlpha = 1; w.fillStyle = haze; w.beginPath(); w.arc(0, 0, R * 1.75, 0, 7); w.fill();
  w.fillStyle = red;
  for (const [t, r, s, a] of SPRAY) { w.globalAlpha = a; w.beginPath(); w.arc(...polar(t, r * R), s, 0, 7); w.fill(); }
}
function streetBack(R, W, H, red) {
  if (wall) pen.drawImage(wall, -W / 2, -H / 2, W, H);
  pen.lineCap = 'round';
  pen.strokeStyle = pen.fillStyle = red;
  for (const [x, long, wide] of DRIPS) {
    const y0 = Math.sqrt(Math.max(0, 1.2 - x * x)), y1 = y0 + long * (.55 + .45 * Math.min(1, soft * 1.6));
    pen.globalAlpha = .8;
    pen.lineWidth = wide * R;
    pen.beginPath(); pen.moveTo(x * R, y0 * R); pen.lineTo(x * R, y1 * R); pen.stroke();
    pen.beginPath(); pen.arc(x * R, y1 * R, wide * R * .85, 0, 7); pen.fill();
  }
}
const MARKS = {
  cross: [[[-.8, -.8], [.8, .8]], [[.85, -.75], [-.8, .8]]],
  arrow: [[[-1, .5], [-.2, .2], [.9, -.7]], [[.2, -.8], [.95, -.75], [.8, 0]]],
  zigzag: [[[-1, .1], [-.6, -.5], [-.25, .4], [.15, -.5], [.5, .4], [1, -.4]]],
  ring: [Array.from({ length: 15 }, (_, k) => polar(k * .47, .75 + k * .012))],
};
function streetFront(R, red, chalk) {
  pen.lineCap = pen.lineJoin = 'round';
  for (const b of bits) {
    const fade = Math.min(1, (1 - b.age / b.life) * 2);
    pen.save();
    pen.translate(b.x * R, b.y * R);
    pen.globalAlpha = fade * .9;
    if (b.kind === 'splat') {
      pen.fillStyle = pen.strokeStyle = b.red ? red : chalk;
      for (const [x, y, s] of b.dots) { pen.beginPath(); pen.arc(x * R, y * R, s * R, 0, 7); pen.fill(); }
      pen.lineWidth = R * .025;
      pen.beginPath(); pen.moveTo(0, 0); pen.lineTo(0, b.drip * R * Math.min(1, b.age * 2)); pen.stroke();
    } else if (b.kind === 'mark') {
      pen.rotate(b.turn); pen.scale(b.size * R, b.size * R);
      pen.strokeStyle = chalk; pen.lineWidth = .2;
      const reach = Math.min(1, b.age * 7);            // drawn on quickly, like a marker
      for (const line of MARKS[b.shape]) {
        pen.beginPath();
        line.slice(0, Math.max(2, Math.ceil(line.length * reach))).forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y));
        pen.stroke();
      }
    }
    pen.restore();
  }
  // a crown worn at an angle, which jumps on the beat
  pen.save();
  pen.rotate(.52);
  pen.translate(0, -R * (1.2 + pulse * .28));
  pen.scale(R * .4, R * .4);
  pen.globalAlpha = 1;
  pen.lineWidth = .3; pen.strokeStyle = '#161515'; pen.stroke(CROWN);
  pen.fillStyle = red; pen.fill(CROWN);
  pen.lineWidth = .11; pen.strokeStyle = chalk; pen.stroke(CROWN);
  pen.restore();
}

/* ---------- NALLY-NA: chaotic, kitsch party ---------- */
const PARTY = ['#ff4fa8', '#fff04a', '#19e3ff', '#7dff5c', '#ff8a1f', '#ffffff'];
const star = (points, inner) => new Path2D('M' + Array.from({ length: points * 2 }, (_, k) =>
  polar(k * Math.PI / points - Math.PI / 2, k % 2 ? inner : 1).map(n => n.toFixed(3)).join(' ')).join('L') + 'Z');
const SHAPES = {
  star: [star(5, .5), '#fff04a'], burst: [star(10, .68), '#ff8a1f'],
  heart: [new Path2D('M0 .9C-1.5-.15-.85-1.05-.38-.95-.12-.9 0-.68 0-.5 0-.68 .12-.9 .38-.95 .85-1.05 1.5-.15 0 .9Z'), '#ff4fa8'],
  bolt: [new Path2D('M.2-1L-.62 .16-.08 .14-.3 1 .64-.3 .08-.24Z'), '#19e3ff'],
  smile: [new Path2D('M-.9 0A.9 .9 0 1 0 .9 0A.9 .9 0 1 0-.9 0Z'), '#7dff5c'],
};
const STICKERS = Object.keys(SHAPES);
const PINNED = [['star', 1.5, -2.55, .24], ['heart', 1.62, -.55, .27], ['smile', 1.55, .5, .27], ['bolt', 1.6, 2.6, .27], ['burst', 1.72, 3.55, .2], ['heart', 1.72, 2.12, .17]];
function sticker(shape, x, y, size, turn, alpha) {
  const [path, colour] = SHAPES[shape];
  pen.save();
  pen.translate(x, y); pen.rotate(turn); pen.scale(size, size);
  pen.globalAlpha = alpha;
  pen.lineJoin = pen.lineCap = 'round';
  pen.strokeStyle = '#ffffff'; pen.lineWidth = .5; pen.stroke(path);
  pen.fillStyle = colour; pen.fill(path);
  pen.strokeStyle = '#26064f'; pen.lineWidth = .1; pen.stroke(path);
  if (shape === 'smile') {
    pen.fillStyle = '#26064f';
    for (const e of [-.3, .3]) { pen.beginPath(); pen.ellipse(e, -.2, .09, .17, 0, 0, 7); pen.fill(); }
    pen.beginPath(); pen.arc(0, .05, .45, .25, Math.PI - .25); pen.stroke();
  }
  pen.restore();
}
function partyBack(R) {
  const rays = 14, long = R * 3.2;
  const glow = pen.createRadialGradient(0, 0, R, 0, 0, long);
  glow.addColorStop(0, tint('#ff4fa8', .5 + pulse * .35)); glow.addColorStop(1, tint('#ff4fa8', 0));
  pen.fillStyle = glow; pen.globalAlpha = 1;
  pen.beginPath();
  for (let k = 0; k < rays; k++) {
    const a = (k + (beatCount % 2) * .5) * 6.2832 / rays;     // the rays jump sideways on each beat
    pen.moveTo(0, 0); pen.lineTo(...polar(a, long)); pen.lineTo(...polar(a + 3.1416 / rays, long));
  }
  pen.fill();
}
function partyFront(R) {
  for (const b of bits) if (b.kind === 'confetti') {
    const x = b.vx * b.age * .9, y = b.vy * b.age * .9 + 1.5 * b.age * b.age;
    const [sx, sy] = polar(Math.atan2(b.vy, b.vx), .9);
    pen.save();
    pen.translate((sx + x) * R, (sy + y) * R); pen.rotate(b.spin * b.age);
    pen.globalAlpha = Math.min(1, (1 - b.age / b.life) * 3);
    pen.fillStyle = b.colour;
    pen.fillRect(-R * .05, -R * .025 * Math.cos(b.spin * b.age * 1.4), R * .1, R * .05 * Math.cos(b.spin * b.age * 1.4));
    pen.restore();
  }
  PINNED.forEach(([shape, r, a, size], k) => {
    const [x, y] = polar(a, (r + pulse * .22) * R);
    sticker(shape, x, y, size * R * (1 + pulse * .35), Math.sin(stageTime * 2.2 + k * 2) * .25 + (beatCount % 2 ? .16 : -.16), 1);
  });
  for (const b of bits) if (b.kind === 'sticker') {
    const pop = Math.min(1, b.age * 8), over = 1 + .5 * Math.sin(Math.min(1, b.age * 4) * Math.PI);
    sticker(b.shape, b.x * R, b.y * R, Math.max(.01, b.size * R * pop * over), b.turn + Math.sin(b.age * 9) * .15, Math.min(1, (1 - b.age / b.life) * 4));
  }
}

/* ---------- BONA BONA: marching band in a stadium, chrome and black ---------- */
function silver(r) {
  const g = pen.createLinearGradient(-r * .5, -r, r * .5, r);
  for (const [stop, c] of [[0, '#ffffff'], [.22, '#8b929d'], [.42, '#f4f6fa'], [.52, '#5b626d'], [.68, '#dfe4eb'], [.85, '#777e8a'], [1, '#f8fafc']]) g.addColorStop(stop, c);
  return g;
}
let march = 0;
function drawStadium(R, W, H) {
  // spotlights
  for (let k = 0; k < 4; k++) {
    const side = k < 2 ? -1 : 1, x = side * R * (k % 2 ? 2.3 : 1.15), y = -H / 2, long = H * .95;
    const aim = Math.atan2(R * .4 - y, -x * .75) + Math.sin(stageTime * .8 + k * 1.9) * .2, wide = .1 + pulse * .03;
    const beam = pen.createRadialGradient(x, y, 0, x, y, long);
    beam.addColorStop(0, tint('#ffffff', .34 + pulse * .4)); beam.addColorStop(.6, tint('#dfe7f5', .1 + pulse * .12)); beam.addColorStop(1, '#ffffff00');
    pen.globalAlpha = .8; pen.fillStyle = beam;
    pen.beginPath(); pen.moveTo(x, y);
    pen.lineTo(x + Math.cos(aim - wide) * long, y + Math.sin(aim - wide) * long);
    pen.lineTo(x + Math.cos(aim + wide) * long, y + Math.sin(aim + wide) * long);
    pen.fill();
  }
  // the stands: rows of lights that step sideways together on each beat, with a wave going round the crowd
  march += (beatCount - march) * Math.min(1, tick * 16);
  const swing = Math.abs(((march % 2) + 2) % 2 - 1);
  pen.fillStyle = '#ffffff';
  for (let row = 0; row < 7; row++) {
    const r = R * (1.42 + row * .155) + pulse * R * .05 * row, count = 46 + row * 7;
    for (let k = 0; k < count; k++) {
      const a = (k + (row % 2 ? swing : 1 - swing) * .5) * 6.2832 / count;
      const crowd = Math.max(0, Math.cos(a - stageTime * 1.3)) ** 6;
      pen.globalAlpha = Math.min(1, (.16 + .3 * pulse + .75 * crowd) * (1 - row * .1));
      const s = R * (.013 + .012 * crowd + .012 * pulse), y = Math.sin(a) * r - crowd * R * .05;
      pen.beginPath(); pen.arc(Math.cos(a) * r, y, s, 0, 7); pen.fill();
    }
  }
  // drum hits
  for (const b of bits) if (b.kind === 'hit') {
    const p = b.age / b.life, r = R * (1.12 + (1 - (1 - p) ** 2) * (.7 + b.force * .8));
    pen.globalAlpha = (1 - p) * (.4 + .6 * b.force);
    pen.strokeStyle = silver(r); pen.lineWidth = R * .07 * (1 - p) + 1;
    pen.beginPath(); pen.arc(0, 0, r, 0, 7); pen.stroke();
  }
  // uniform chevrons, lighting up outwards in step
  pen.lineJoin = 'miter'; pen.lineCap = 'butt';
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    const x = side * R * (1.36 + k * .2 + pulse * .06), lit = beatCount % 3 === k;
    pen.globalAlpha = lit ? 1 : .42;
    pen.strokeStyle = silver(R * .5); pen.lineWidth = R * .075;
    pen.beginPath(); pen.moveTo(x - side * R * .1, -R * .24); pen.lineTo(x + side * R * .08, 0); pen.lineTo(x - side * R * .1, R * .24); pen.stroke();
  }
  // chrome drum rim with lugs
  const rim = R * (1.1 + pulse * .13);
  pen.globalAlpha = 1;
  pen.strokeStyle = '#0e0f12'; pen.lineWidth = R * .2; pen.beginPath(); pen.arc(0, 0, rim, 0, 7); pen.stroke();
  pen.strokeStyle = silver(rim); pen.lineWidth = R * .09; pen.beginPath(); pen.arc(0, 0, rim, 0, 7); pen.stroke();
  pen.fillStyle = silver(R * .2);
  for (let k = 0; k < 10; k++) {
    pen.save();
    pen.rotate((k + .5) * 6.2832 / 10); pen.translate(0, -rim);
    pen.fillStyle = '#0e0f12'; pen.fillRect(-R * .055, -R * .095, R * .11, R * .19);
    pen.fillStyle = silver(R * .1); pen.fillRect(-R * .035, -R * .08, R * .07, R * .16);
    pen.restore();
  }
}
