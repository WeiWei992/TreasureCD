// Songs with their own theme: YouTube id -> style. A song that is not listed gets 'waves' in its album's colours.
// Each id needs beats/<id>.json: loudness of 6 pitch ranges (bass to treble), 25 times a second.
// It holds no audio, only levels, and lets the effect follow a YouTube video the page cannot hear.
const EFFECTS = {
  'u_hpZueWI9g': 'spikes',  // SHOCK
  'QERKD90hG98': 'bars',    // IF I
  'GCedXwbwMfQ': 'mesh',    // NALLY-NA
  'R55VGD7aYUI': 'spring',  // YELLOW
  'gxeyC1cPJsA': 'stadium', // BONA BONA
  'ZJaKdBBzUYk': 'race',    // JIKJIN
  'gNV4lf1JTTM': 'romance', // DARARI
  'aEiDjCahisU': 'retro',   // B.O.M.B
  'JSAfPh1A25E': 'cyber',   // BOY
  'p7sLdlTkJZ8': 'sunset',  // ORANGE
  'CVR7rbavznA': 'electro', // GOING CRAZY
  'A_ZOwBsxzxw': 'doors',       // COME TO ME
  '_hFarg-Obuc': 'hearts',      // I LOVE YOU
  'nZd4VwkChpI': 'bling',       // B.L.T (BLING LIKE THIS)
  'RjbNMogQw8s': 'mmm',         // MMM
  'p9LLoijPQfg': 'gold',        // MY TREASURE
  '13u94USfbI8': 'orbit',       // BE WITH ME
  'x2OnPmUcObo': 'slow',        // SLOWMOTION
  'UKXeico0yeI': 'sky',         // BEAUTIFUL
  'TOZ5AdkLTsY': 'magnet',      // U
  'jha-hjbhCps': 'umbrella',    // IT'S OKAY
  'aPd9exmH17o': 'hello',       // HELLO
  'Dbs3l_ZJR6o': 'volcano',     // VolKno
  '8B4y9eeCAUU': 'clap',        // CLAP!
  'cyrGAnZUp1U': 'letters',     // THANK YOU
  'EF-EFEoakkk': 'chained',     // HOLD IT IN
  'vjZFW078uwY': 'fever',       // YAMAI
  'Ffe36iIME70': 'summit',      // Here I Stand
  'IR8gXjm507Y': 'blur',        // MOVE (T5)
  '0epX58CaCDw': 'target',      // I WANT YOUR LOVE
  'hRgcUjJ3lKE': 'run',         // RUN
  'njYVCXkrCQg': 'goat',        // G.O.A.T
  's9oOUWhrNQ4': 'scribble',    // STUPID
  'c3AMODP_w_k': 'lanterns',    // THE WAY TO
  'oBF0-rJgIXk': 'cards',       // WONDERLAND
  'wVfv3K6ed_Q': 'ecg',         // LOVESICK
  'ZuuPuvnfZys': 'burn',        // LET IT BURN
  'RiLdxgHYzU8': 'kong',        // KING KONG
  'FiBiRJbrtfk': 'rewind',      // REVERSE
  'eBrvBlnhR9c': 'stargaze',    // LAST NIGHT
  'pGo1QUXoBy8': 'melt',        // SARURU
  'TZAiytYTBHY': 'strings',     // WHATEVER, WHENEVER
  'KcW1_wI6rsc': 'rose',        // EVERYTHING
  'gZNQs3jA7aE': 'rainbow',     // PARADISE
  '-3NRu9GB8zs': 'infinity',    // NOW FOREVER
  'e5llkCmysGY': 'photos',      // BETTER THAN ME
  'nSKPJ2UmnqU': 'zoom',        // ZOOM ZOOM
  'L0MWu3hDYe4': 'haunted',     // DANGER
};
const FPS = 25, RAYS = 132, LINES = 260;
const viz = $('viz'), pen = viz.getContext('2d'), disc = $('disc');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const maps = new Map();              // song + source -> beat map, or null while loading
let effect = null, frameId = 0, lastFrame = -1;
let pulse = 0, soft = .3, power = .4, level = Array(6).fill(.35);
const spikes = { bars: new Float32Array(RAYS), spikes: new Float32Array(LINES * 2) };

/* ---------- Beat maps ---------- */
// Finds how hard each beat hits and how intense each part of the song is.
function beatMap(bands) {
  const n = bands[0].length, hit = new Float32Array(n), full = new Float32Array(n), power = new Float32Array(n);
  const top = (a, p) => Float32Array.from(a).sort()[Math.floor(a.length * p)] || 1;
  for (let i = 0; i < n; i++) {
    full[i] = (bands[0][i] * 1.5 + bands[1][i] * 1.2 + bands[2][i] + bands[3][i] + bands[4][i] + bands[5][i]) / 6.7;
    for (const [b, w] of [[0, 1], [1, .7], [3, .35], [4, .35]]) {
      const before = i > 2 ? Math.min(bands[b][i - 1], bands[b][i - 2], bands[b][i - 3]) : bands[b][i];
      hit[i] += w * Math.max(0, bands[b][i] - before);
    }
  }
  const hard = top(hit, .97), loud = top(full, .9);
  let sum = 0;
  const half = FPS;                  // average over about 2 seconds
  for (let i = 0; i < n + half; i++) {
    if (i < n) sum += full[i];
    if (i >= half * 2) sum -= full[i - half * 2];
    if (i >= half) power[i - half] = Math.min(1, sum / Math.min(i + 1, half * 2) / loud);
  }
  for (let i = 0; i < n; i++) hit[i] = Math.min(1, hit[i] / hard);
  return { bands, hit, power, n };
}
async function mapFromYouTube(id) {
  const res = await fetch(`beats/${id}.json`);
  if (!res.ok) throw new Error('no beat map');
  return beatMap((await res.json()).bands.map(s => Float32Array.from(s, c => (c.charCodeAt(0) - 48) / 63)));
}
// The owner's file can be a different edit from the video, so it is measured on the phone itself.
async function mapFromFile(file) {
  const rate = 16000, raw = await file.arrayBuffer();
  const sound = await new OfflineAudioContext(1, 1, rate).decodeAudioData(raw);
  const bands = [], size = rate / FPS;
  for (const [low, high] of [[0, 90], [90, 200], [200, 600], [600, 2000], [2000, 6000], [6000, 0]]) {
    const ctx = new OfflineAudioContext(1, sound.length, rate), src = ctx.createBufferSource();
    src.buffer = sound;
    let node = src;
    for (const [type, freq] of [['highpass', low], ['highpass', low], ['lowpass', high], ['lowpass', high]]) {
      if (!freq) continue;
      const f = ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq;
      node.connect(f); node = f;
    }
    node.connect(ctx.destination);
    src.start();
    const d = (await ctx.startRendering()).getChannelData(0), out = new Float32Array(Math.floor(d.length / size));
    for (let i = 0; i < out.length; i++) {
      let s = 0;
      for (let k = i * size; k < (i + 1) * size; k++) s += d[k] * d[k];
      out[i] = Math.sqrt(s / size);
    }
    const peak = Float32Array.from(out).sort()[Math.floor(out.length * .99)] || 1;
    bands.push(out.map(v => Math.min(1, v / peak)));
  }
  return beatMap(bands);
}
const songKey = () => {
  const id = SONGS[current].id, f = files.get(id);
  return f ? `${id}|${f.name}|${f.size}` : id;
};
function loadMap() {
  const key = songKey(), id = SONGS[current].id, file = files.get(id);
  if (maps.has(key)) return;
  maps.set(key, null);
  (file ? mapFromFile(file) : mapFromYouTube(id)).then(m => maps.set(key, m)).catch(() => maps.delete(key));
}

/* ---------- Song position ---------- */
// YouTube only reports its position a few times a second, so fill in the gaps.
let seen = -1, anchor = 0, anchorAt = 0;
function songTime(now) {
  if (files.has(SONGS[current].id)) return audio.currentTime;
  if (!ytReady) return 0;
  const t = yt.getCurrentTime() || 0, speed = (yt.getPlaybackRate && yt.getPlaybackRate()) || 1;
  const guess = anchor + (now - anchorAt) / 1000 * speed;
  if (t !== seen) {
    seen = t;
    if (Math.abs(t - guess) > .06) { anchor = t; anchorAt = now; return t; }
  }
  return Math.min(guess, t + 1);
}

/* ---------- Drawing ---------- */
function advance(now) {
  const map = maps.get(songKey());
  if (!map) return;
  const at = songTime(now) * FPS, i = Math.floor(at);
  if (i === lastFrame || i < 0 || i >= map.n) return;
  // Catch up on skipped frames so a beat is never missed on a slow phone.
  const from = i > lastFrame && i - lastFrame < 8 ? lastFrame + 1 : i;
  for (let f = from; f <= i; f++) {
    power = map.power[f];
    pulse = Math.max(pulse * .8, map.hit[f] * (.25 + .75 * power));
    soft += (Math.max(power * .45, pulse) - soft) * .16;     // the same beat, but slow and gentle
    for (let b = 0; b < 6; b++) level[b] = Math.max(level[b] * .78, map.bands[b][f] * (.3 + .7 * power));
    refill(.74);
    const h = map.hit;
    if (h[f] > .45 && h[f] >= h[f - 1] && h[f] > h[f + 1] && ON_BEAT[effect]) {
      beatCount++;
      ON_BEAT[effect](h[f] * (.3 + .7 * power));
    }
  }
  lastFrame = i;
}
// Each bar jumps up at once and falls back smoothly.
function refill(fall) {
  const a = spikes[effect];
  if (!a) return;
  for (let k = 0; k < a.length; k++) {
    let u;
    if (effect === 'bars') u = 1 - Math.abs(k / RAYS * 2 - 1);
    else u = Math.abs((k % LINES) / LINES * 2 - 1);
    const b = u * 5, lo = Math.floor(b), hi = Math.min(5, lo + 1);
    const here = level[lo] + (level[hi] - level[lo]) * (b - lo);
    const target = (here * .55 + pulse * .75) * (.12 + .88 * Math.random() ** 2.4);
    a[k] = Math.max(a[k] * fall, target);
  }
}
let drawnAt = 0;
function draw(now) {
  const dpr = viz.dpr, W = viz.width / dpr, H = viz.height / dpr, R = disc.offsetHeight / 2, accent = viz.accent;
  stepThemes(Math.min(.05, Math.max(0, (now - drawnAt) / 1000)) * playing);
  drawnAt = now;
  pen.setTransform(1, 0, 0, 1, 0, 0);
  pen.clearRect(0, 0, viz.width, viz.height);
  pen.setTransform(dpr, 0, 0, dpr, viz.width / 2, viz.height / 2);
  const plain = () => { pen.strokeStyle = pen.fillStyle = viz.ink; pen.globalAlpha = 1; pen.lineCap = 'butt'; pen.setLineDash([]); };
  plain();
  if (effect === 'spikes') { shockBack(R, W, H, accent); plain(); drawSpikes(R, W, accent); shockFront(R, accent); }
  if (effect === 'bars') { streetBack(R, W, H, accent); plain(); drawBars(R); plain(); streetFront(R, accent, viz.ink); }
  if (effect === 'mesh') { partyBack(R); plain(); drawMesh(R, songTime(now)); plain(); partyFront(R); }
  if (effect === 'waves') drawWaves(R, W, viz.wave);
  if (SCENES[effect]) SCENES[effect](R, W, H, accent);
  if (GENTLE.has(effect)) {
    disc.style.transform = `scale(${(1 + soft * .07).toFixed(4)})`;
    return;
  }
  disc.style.transform = `translateY(${(-pulse * 2).toFixed(2)}%) scale(${(1 + pulse * .13).toFixed(4)})`;
  $('title').style.setProperty('--hit', pulse.toFixed(3));
  $('title').style.setProperty('--side', beatCount % 2 ? 1 : -1);
}
function drawSpikes(R, width, colour) {
  const tall = R * 2.5, a = spikes.spikes, gap = width / LINES;
  const fade = pen.createLinearGradient(0, -tall, 0, tall);
  for (const [stop, alpha] of [[0, 0], [.2, .22], [.42, .75], [.5, 1], [.58, .75], [.8, .22], [1, 0]])
    fade.addColorStop(stop, tint(alpha === 1 ? '#ffffff' : colour, alpha));
  pen.strokeStyle = fade;
  pen.fillStyle = colour;
  for (const [wide, alpha] of [[4, .16], [1.3, 1]]) {      // soft glow, then the sharp line
    pen.lineWidth = wide;
    pen.globalAlpha = alpha;
    pen.beginPath();
    for (let k = 0; k < LINES; k++) {
      const x = (k + .5) * gap - width / 2, near = .4 + .6 * Math.exp(-((x / (R * 1.9)) ** 2));
      pen.moveTo(x, -a[k] * near * tall);
      pen.lineTo(x, a[k + LINES] * near * tall);
    }
    pen.stroke();
  }
  pen.globalAlpha = .18;
  pen.fillRect(-width / 2, -4 - pulse * 5, width, 8 + pulse * 10);
  pen.globalAlpha = 1;
  pen.fillRect(-width / 2, -1, width, 2);
}
function drawBars(R) {
  const inner = R * (1.07 + pulse * .13), a = spikes.bars;
  pen.lineWidth = Math.PI * 2 * inner / RAYS * .56;
  for (let k = 0; k < RAYS; k++) {
    const t = k / RAYS * Math.PI * 2 - Math.PI / 2, c = Math.cos(t), s = Math.sin(t);
    const solid = inner + R * .07, end = solid + R * 1.25 * a[k];
    pen.setLineDash([]);
    pen.beginPath(); pen.moveTo(c * inner, s * inner); pen.lineTo(c * solid, s * solid); pen.stroke();
    pen.setLineDash([2.6, 2.2]);
    pen.beginPath(); pen.moveTo(c * (solid + 2), s * (solid + 2)); pen.lineTo(c * end, s * end); pen.stroke();
  }
}
function drawMesh(R, t) {
  const threads = 30, swell = R * (.07 + .12 * power + .26 * pulse), base = R * (1.1 + pulse * .13) + swell * 1.6;
  pen.lineWidth = 1.3;
  pen.setLineDash([2.2, 1.4]);
  for (let k = 0; k < threads; k++) {
    const m = k / (threads - 1);
    pen.globalAlpha = k === 0 || k === threads - 1 ? 1 : .75;
    pen.strokeStyle = `hsl(${(310 + m * 230 + t * 25) % 360} 100% 66%)`;
    pen.beginPath();
    for (let d = 0; d <= 360; d += 3) {
      const q = d * Math.PI / 180;
      const one = Math.sin(3 * q + t * .7) + .6 * Math.sin(5 * q - t * 1.1 + 1);
      const two = Math.sin(4 * q - t * .6 + 2) + .6 * Math.sin(2 * q + t * .9);
      const r = base + swell * (one * (1 - m) + two * m);
      pen.lineTo(Math.cos(q) * r, Math.sin(q) * r);
    }
    pen.stroke();
  }
}

// Wavy rings: each strong beat sends one out from the CD, and the ring at the edge swells with the music.
ON_BEAT.waves = force => add({ kind: 'wave', life: 1.5, force, turn: beatCount % 2 * Math.PI });
function wavyRing(r, height, bumps, turn) {
  pen.beginPath();
  for (let d = 0; d < 360; d += 2) {
    const a = d * Math.PI / 180, q = r + height * Math.sin(bumps * a + turn);
    pen.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  pen.closePath();
}
function drawWaves(R, W, accent) {
  const reach = Math.min(3, Math.max(2.1, W / 2 / R));
  pen.lineJoin = 'round';
  for (const b of bits) if (b.kind === 'wave') {
    const p = b.age / b.life, out = 1 - (1 - p) ** 1.8;
    pen.globalAlpha = (1 - p) ** 1.2 * (.35 + .65 * b.force);
    pen.strokeStyle = b.force > .75 ? accent : viz.ink;
    pen.lineWidth = R * (.012 + .035 * b.force * (1 - p));
    wavyRing(R * (1.06 + out * (reach - 1.06)), R * (.035 + .075 * b.force), 12, b.turn);
    pen.stroke();
  }
  // six rings at the edge, bass on the inside, each swelling with its own part of the sound
  for (let k = 5; k >= 0; k--) {
    const loud = level[k];
    pen.globalAlpha = .9 - k * .12;
    pen.strokeStyle = k % 2 ? accent : viz.ink;
    pen.lineWidth = R * (.026 - k * .003);
    wavyRing(R * (1.07 + pulse * .13 + k * (.045 + .035 * power)), R * (.008 + .07 * loud), 12, k * Math.PI / 3);
    pen.stroke();
  }
}

// Hazy spring sunlight that breathes with the song, with blossoms carried past on a breeze.
const PETAL = new Path2D('M0 1C-.55 .55-.78-.05-.55-.6C-.45-.85-.2-.98-.1-.95Q-.03-.85 0-.7Q.03-.85 .1-.95C.2-.98 .45-.85 .55-.6C.78-.05 .55 .55 0 1Z');
const CREASE = new Path2D('M0 .85Q.05 .1 0-.45');
const FORSYTHIA = new Path2D([0, 1, 2, 3].map(q => {       // four slim petals
  const p = (x, y) => [[x, y], [-y, x], [-x, -y], [y, -x]][q].map(n => n.toFixed(2)).join(' ');
  return `M0 0C${p(-.42, -.3)} ${p(-.3, -.9)} ${p(0, -1)}C${p(.3, -.9)} ${p(.42, -.3)} 0 0Z`;
}).join(''));
const PETAL_COLOURS = ['#fff6f3', '#ffdbe0', '#ffc2cd', '#fba9ba'];
const wide = matchMedia('(min-width:900px)');
const blossoms = Array.from({ length: 34 }, (_, k) => ({
  x: Math.random() - .5, y: (k + Math.random()) / 34 - .5, near: .45 + .55 * ((k * 11) % 34) / 33,
  turn: Math.random() * 6.3, flip: Math.random() * 6.3, sway: Math.random() * 6.3,
  flower: k % 5 === 0, colour: PETAL_COLOURS[k % 4],
})).sort((a, b) => a.near - b.near);
// Blurry spots of light, like sun through branches in an old photo.
const lights = Array.from({ length: 9 }, (_, k) => {
  const t = k * 2.4 + .6, d = .17 + .2 * ((k * 4) % 9) / 8;
  return { x: Math.cos(t) * d, y: Math.sin(t) * d, size: .22 + .3 * ((k * 5) % 9) / 8, phase: k * 1.7 };
});
function drawSpring(R, width, height) {
  const dt = tick, springTime = stageTime;
  for (const [size, alpha] of [[2.5, .5], [1.75, .55]]) {
    const r = Math.min(R * size * (.82 + soft * .5), height / 2), glow = pen.createRadialGradient(0, 0, R * .6, 0, 0, r);
    const rgb = wide.matches ? '255 241 205' : '255 205 130';
    for (const [stop, a] of [[0, 1], [.35, .55], [.7, .15], [1, 0]]) glow.addColorStop(stop, `rgb(${rgb} / ${a})`);
    pen.globalAlpha = alpha * (.55 + soft * .7);
    pen.fillStyle = glow;
    pen.beginPath(); pen.arc(0, 0, r, 0, 7); pen.fill();
  }
  for (const l of lights) {
    const twinkle = .5 + .5 * Math.sin(springTime * .5 + l.phase);
    pen.globalAlpha = (.1 + .2 * twinkle) * (.6 + soft);
    const x = l.x * width + Math.sin(springTime * .2 + l.phase) * R * .12, y = l.y * height, r = R * l.size * (1 + soft * .25);
    const blur = pen.createRadialGradient(x, y, r * .55, x, y, r), rgb = wide.matches ? '255 243 214' : '255 217 160';
    blur.addColorStop(0, `rgb(${rgb} / 1)`);
    blur.addColorStop(1, `rgb(${rgb} / 0)`);
    pen.fillStyle = blur;
    pen.beginPath(); pen.arc(x, y, r, 0, 7); pen.fill();
  }
  for (const l of blossoms) {
    const breeze = 1 + soft * 1.6;
    l.sway += dt * (.7 + .5 * l.near);
    l.flip += dt * (.6 + .6 * l.near) * breeze;
    l.turn += dt * (.12 + .4 * Math.cos(l.sway)) * breeze;
    l.x += dt * (.022 + .03 * Math.sin(l.sway)) * breeze;
    l.y += dt * (.026 + .03 * l.near + .012 * Math.cos(l.sway)) * (.8 + soft * .5);
    if (l.y > .5) { l.y = -.5; l.x = Math.random() - .5; }
    if (l.x > .5) l.x -= 1;
    const size = R * (l.flower ? .15 : .135) * l.near;
    pen.save();
    pen.translate(l.x * width, l.y * height);
    pen.rotate(l.turn);
    pen.scale(size * (l.flower ? .75 + .25 * Math.cos(l.flip) : .35 + .65 * Math.abs(Math.cos(l.flip))), size);
    pen.globalAlpha = Math.min(1, (.5 - Math.abs(l.y)) * 7, (.5 - Math.abs(l.x)) * 9) * (.5 + .5 * l.near);   // fade at every edge
    if (l.flower) {
      pen.fillStyle = '#ffe23d'; pen.fill(FORSYTHIA);
      pen.strokeStyle = '#d98a00'; pen.lineWidth = .06; pen.stroke(FORSYTHIA);
      pen.fillStyle = '#d98a00'; pen.beginPath(); pen.arc(0, 0, .16, 0, 7); pen.fill();
    } else {
      pen.fillStyle = l.colour; pen.fill(PETAL);
      pen.strokeStyle = '#e0708a'; pen.lineCap = 'round';
      pen.globalAlpha *= .55; pen.lineWidth = .07; pen.stroke(PETAL); pen.stroke(CREASE);
    }
    pen.restore();
  }
}

/* ---------- Start and stop ---------- */
function fit() {
  if (!effect) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  viz.dpr = dpr;
  viz.width = Math.round(viz.offsetWidth * dpr);
  viz.height = Math.round(viz.offsetHeight * dpr);
  // Read the colour through a canvas pixel, so any CSS colour format works.
  const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  c.fillStyle = getComputedStyle(viz).color;
  c.fillRect(0, 0, 1, 1);
  viz.rgb = [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).join(' ');
  viz.ink = `rgb(${viz.rgb})`;
  viz.accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  // On phones the album's page is pale, so a pale accent would vanish: use the panel colour for the waves.
  const pale = [1, 3, 5].reduce((sum, i, k) => sum + parseInt(viz.accent.slice(i, i + 2), 16) * [.3, .59, .11][k], 0) > 140;
  viz.wave = pale && !wide.matches ? getComputedStyle(document.documentElement).getPropertyValue('--c').trim() : viz.accent;
  if (effect === 'bars') paintWall(disc.offsetHeight / 2, viz.offsetWidth, viz.offsetHeight, dpr, viz.accent);
  draw(performance.now());
}
function loop(now) {
  frameId = 0;
  if (!effect || !playing || calm.matches) return;
  advance(now);
  draw(now);
  frameId = requestAnimationFrame(loop);
}
// Called by script.js whenever the song or the play state changes.
function updateEffect(recolour) {
  const next = EFFECTS[SONGS[current].id] || 'waves', key = songKey();
  if (next !== effect || key !== viz.key) {
    effect = next; viz.key = key;
    lastFrame = seen = -1; pulse = 0; soft = .3; power = .4; level.fill(.3);
    disc.style.transform = '';
    document.body.dataset.fx = effect || '';
    resetThemes(); march = 0;
    if (effect) { spikes.bars.fill(0); spikes.spikes.fill(0); refill(0); }
    recolour = true;
  }
  if (!effect) return;
  if (recolour) fit();
  loadMap();
  if (playing && !frameId) frameId = requestAnimationFrame(loop);
}
new ResizeObserver(fit).observe($('case'));
if (viz.key === undefined && document.querySelector('.list li')) updateEffect();
