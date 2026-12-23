// One entry per release. Colours are taken from the cover:
// color = panel, on = text on the panel, accent = play button and highlights.
// Cover images are shown from Apple Music, not stored here.
const ALBUMS = {
  shock:    { name: 'SHOCK', year: 2026, color: '#2c2c2e', on: '#ececec', accent: '#d4d4d4',
              link: 'shock-single/6826961052', art: 'Music221/v4/4b/84/dd/4b84dd0d-019a-4355-b617-b197d8261a63/8809519881481_cover.jpg' },
  newwav:   { name: 'NEW WAV', year: 2026, color: '#151516', on: '#e9e9e9', accent: '#c5c5c5',
              link: '4th-mini-album-new-wav-ep/6773955326', art: 'Music211/v4/14/1e/a1/141ea1c6-5d7f-6f03-3dde-c623fd7768a0/8809519881320_cover.jpg' },
  pleasure: { name: 'PLEASURE', year: 2025, color: '#f2b051', on: '#4f1503', accent: '#b92c08',
              link: 'special-mini-album-pleasure-ep/1798914503', art: 'Music221/v4/a9/9e/70/a99e70e3-fd12-442f-d1e5-26bc87ab6295/8800303086518_cover.jpg' },
  reboot:   { name: 'REBOOT', year: 2023, color: '#0b090d', on: '#f1f1f4', accent: '#ee2f3a',
              link: '2nd-full-album-reboot/1696542993', art: 'Music116/v4/e7/6b/8c/e76b8c39-6b79-9516-aba4-04062cc8fda7/TS_REBOOT_Digital_Cover_4000_4000.jpg' },
  second1:  { name: 'THE SECOND STEP : CHAPTER ONE', year: 2022, color: '#022b3e', on: '#dcfff8', accent: '#24e3c5',
              link: 'the-second-step-chapter-one-ep/1608994375', art: 'Music126/v4/0b/1f/78/0b1f7807-e1fb-6c5b-e294-09d7b2d028b4/TREASURE_THE_SECOND_STEP_CHAPTER_ONE.jpg' },
  first1:   { name: 'THE FIRST STEP : CHAPTER ONE', year: 2020, color: '#283666', on: '#f2f7ff', accent: '#7fc4ea',
              link: 'the-first-step-chapter-one-single/1526107944', art: 'Music124/v4/76/a0/74/76a074fb-0cfe-636c-c6f7-caa51eb3011f/TREASURE_DS4000.jpg' },
  effect:   { name: 'THE FIRST STEP : TREASURE EFFECT', year: 2021, color: '#067596', on: '#f2fdff', accent: '#b5ecf5',
              link: 'the-first-step-treasure-effect/1547403580', art: 'Music125/v4/7c/5e/f7/7c5ef7be-260f-5151-74cd-c99d4e11dc13/TS_TFS_DS_4000px.jpg' },
};
const artUrl = (album, size) => `https://is1-ssl.mzstatic.com/image/thumb/${album.art}/${size}x${size}bb.jpg`;

// Edit this list to change the CD. `id` is the part after "v=" in a YouTube link.
// `look` gives a song its own colours in place of the album's, on a dark page (or a light one).
// `match` holds words looked for in the names of the song files you add.
const SONGS = [
  { title: 'SHOCK',       id: 'u_hpZueWI9g', album: 'shock', match: ['shock'],
    look: { color: '#08090c', on: '#eef3ea', accent: '#c9ff1f' } },
  { title: 'IF I',        id: 'QERKD90hG98', album: 'newwav', match: ['ifi'],
    look: { color: '#161515', on: '#f4efe6', accent: '#ff3a1d' } },
  { title: 'NALLY-NA',    id: 'GCedXwbwMfQ', album: 'newwav', match: ['nallyna', 'nallina', '난리나'],
    look: { color: '#4a12c4', on: '#fff04a', accent: '#ff4fa8' } },
  { title: 'YELLOW',      id: 'R55VGD7aYUI', album: 'pleasure', match: ['yellow'] },
  { title: 'BONA BONA',   id: 'gxeyC1cPJsA', album: 'reboot', match: ['bonabona'],
    look: { color: '#0e0f12', on: '#f2f4f8', accent: '#cfd5de' } },
  { title: 'JIKJIN',      id: 'ZJaKdBBzUYk', album: 'second1', match: ['jikjin', 'jikjik', '직진'],
    look: { color: '#0a0d14', on: '#ffffff', accent: '#19f0cf' } },
  { title: 'DARARI',      id: 'gNV4lf1JTTM', album: 'second1', match: ['darari', '다라리'],
    look: { color: '#ffd3e0', on: '#8a2350', accent: '#d93a72', light: true } },
  { title: 'B.O.M.B',     id: 'aEiDjCahisU', album: 'reboot', match: ['bomb'],
    look: { color: '#0b6f73', on: '#fff3d6', accent: '#ffd23f' } },
  { title: 'BOY',         id: 'JSAfPh1A25E', album: 'first1', match: ['boy'],
    look: { color: '#070b22', on: '#eaf4ff', accent: '#35a7ff' } },
  { title: 'ORANGE',      id: 'p7sLdlTkJZ8', album: 'effect', match: ['orange', '오렌지'],
    look: { color: '#4a1d47', on: '#ffe9c7', accent: '#ff9a3d' } },
  { title: 'GOING CRAZY', id: 'CVR7rbavznA', album: 'effect', match: ['goingcrazy', '미쳐가네'],
    look: { color: '#10062e', on: '#ffffff', accent: '#ff2fb9' } },
];

const $ = id => document.getElementById(id);
const audio = $('audio');
const files = new Map();          // YouTube id -> the owner's audio file
let current = 0, playing = false, wantPlay = false;
let yt = null, ytReady = false, objectUrl = null;

/* ---------- Saved song files (IndexedDB, this browser only) ---------- */
const db = new Promise((ok, no) => {
  const r = indexedDB.open('treasure-cd', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('songs');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
db.catch(() => {});
async function store(mode, work) {
  const tx = (await db).transaction('songs', mode);
  const out = work(tx.objectStore('songs'));
  return new Promise((ok, no) => {
    tx.oncomplete = () => ok(out && out.result);
    tx.onerror = tx.onabort = () => no(tx.error);
  });
}
async function loadFiles() {
  try {
    const d = await db;
    await new Promise((ok, no) => {
      const r = d.transaction('songs').objectStore('songs').openCursor();
      r.onsuccess = () => {
        const c = r.result;
        if (!c) return ok();
        files.set(c.key, c.value);
        c.continue();
      };
      r.onerror = () => no(r.error);
    });
  } catch { $('fileStatus').textContent = 'This browser is blocking storage, so files cannot be saved here.'; }
}

/* ---------- Display ---------- */
const clock = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
function setPlaying(on) {
  playing = on;
  document.body.classList.toggle('playing', on);
  $('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('playIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
  if (window.updateEffect) updateEffect();
}
function render() {
  const s = SONGS[current], own = files.has(s.id);
  const al = { ...ALBUMS[s.album], ...s.look }, root = document.documentElement.style;
  root.setProperty('--c', al.color);
  root.setProperty('--on', al.on);
  root.setProperty('--accent', al.accent);
  root.setProperty('--art', `url("${artUrl(al, 600)}")`);
  document.documentElement.classList.toggle('dark', !!s.look && !s.look.light);
  document.documentElement.classList.toggle('light', !!s.look && !!s.look.light);
  $('title').textContent = s.title;
  $('album').textContent = `${al.name} (${al.year})`;
  $('album').href = 'https://music.apple.com/my/album/' + al.link;
  $('title').style.setProperty('--len', s.title.length);
  $('source').textContent = own ? 'From your file' : 'From YouTube';
  $('videoBox').hidden = own;
  $('seekBox').hidden = !own;
  $('list').replaceChildren(...SONGS.map((t, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-current', i === current);
    b.innerHTML = '<img class="thumb" alt="" width="44" height="44" loading="lazy"><span class="name"><span></span><small></small></span><span class="tag"></span>';
    b.children[0].src = artUrl(ALBUMS[t.album], 120);
    b.children[1].children[0].textContent = t.title;
    b.children[1].children[1].textContent = ALBUMS[t.album].name;
    b.children[2].textContent = files.has(t.id) ? 'My file' : 'YouTube';
    b.onclick = () => { openCase(); select(i, true); };
    li.append(b);
    return li;
  }));
  $('clear').hidden = !files.size;
  if (window.updateEffect) updateEffect(true);
}

/* ---------- Playback ---------- */
function select(i, start) {
  current = (i + SONGS.length) % SONGS.length;
  wantPlay = start;
  const s = SONGS[current], file = files.get(s.id);
  audio.pause();
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; audio.removeAttribute('src'); }
  setPlaying(false);
  render();
  if (file) {
    if (ytReady) yt.stopVideo();
    audio.src = objectUrl = URL.createObjectURL(file);
    if (start) audio.play().catch(() => setPlaying(false));
    if ('mediaSession' in navigator)
      navigator.mediaSession.metadata = new MediaMetadata({
        title: s.title, artist: 'TREASURE', album: ALBUMS[s.album].name,
        artwork: [{ src: artUrl(ALBUMS[s.album], 600), sizes: '600x600', type: 'image/jpeg' }],
      });
  } else if (ytReady) {
    start ? yt.loadVideoById(s.id) : yt.cueVideoById(s.id);
  } else loadYouTube();
}
function toggle() {
  openCase();
  const own = files.has(SONGS[current].id);
  wantPlay = !playing;
  if (own) playing ? audio.pause() : audio.play().catch(() => setPlaying(false));
  else if (ytReady) playing ? yt.pauseVideo() : yt.playVideo();
}
const step = n => select(current + n, true);

audio.onplay = () => setPlaying(true);
audio.onpause = () => setPlaying(false);
audio.onended = () => step(1);
audio.onerror = () => {
  if (objectUrl) $('source').textContent = 'This file will not play here. Try an MP3 or M4A copy.';
};
audio.ontimeupdate = audio.onloadedmetadata = () => {
  $('now').textContent = clock(audio.currentTime);
  $('total').textContent = clock(audio.duration);
  $('seek').value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
};
$('seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };

function loadYouTube() {
  if (document.getElementById('ytApi')) return;
  const tag = document.createElement('script');
  tag.id = 'ytApi';
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.onerror = () => { tag.remove(); $('source').textContent = 'YouTube did not load. Check your connection.'; };
  document.head.append(tag);
}
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('yt', {
    videoId: SONGS[current].id,
    playerVars: { playsinline: 1, rel: 0 },
    events: {
      onReady() {
        ytReady = true;
        const s = SONGS[current];
        if (files.has(s.id)) return;
        wantPlay ? yt.loadVideoById(s.id) : yt.cueVideoById(s.id);
      },
      onStateChange(e) {
        if (files.has(SONGS[current].id)) return;
        // YouTube reports "unstarted" (-1) for as long as an ad plays before the song.
        if (e.data === -1 && wantPlay) $('source').textContent = 'Starting on YouTube. An ad may play first.';
        if (e.data === YT.PlayerState.PLAYING) {
          openCase();
          setPlaying(true);
          $('source').textContent = 'From YouTube';
        }
        if (e.data === YT.PlayerState.PAUSED) setPlaying(false);
        if (e.data === YT.PlayerState.ENDED) step(1);
      },
      onError() {
        const s = SONGS[current];
        if (files.has(s.id)) return;
        setPlaying(false);
        const a = document.createElement('a');
        a.href = 'https://www.youtube.com/watch?v=' + s.id;
        a.textContent = 'Open it on YouTube';
        $('source').replaceChildren('This video will not play here. ', a);
      },
    },
  });
};

/* ---------- Waves around the CD ---------- */
// Drawn twice in step: once behind the case, once inside it, so each wave
// changes colour as it passes the edge of the case and stays easy to see.
function wavePath(turn) {
  const bumps = 12, height = 1.8, points = [];
  for (let d = 0; d < 360; d += 2) {
    const a = d * Math.PI / 180, r = 50 + height * Math.sin(bumps * a + turn);
    points.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${points.join('L')}Z`;
}
for (const box of document.querySelectorAll('.waves'))
  box.innerHTML = [0, 1, 2, 3, 4].map(i =>
    `<svg class="wave" viewBox="0 0 100 100" style="--i:${i}"><path d="${wavePath(i % 2 * Math.PI)}"/></svg>`).join('');

/* ---------- Case and buttons ---------- */
function openCase() {
  if ($('case').classList.contains('open')) return;
  $('case').classList.add('open');
  // Fetch the other covers now, so the disc changes without a blank moment.
  for (const al of Object.values(ALBUMS)) new Image().src = artUrl(al, 600);
}
$('cover').onclick = toggle;
$('play').onclick = toggle;
$('prev').onclick = () => { openCase(); step(-1); };
$('next').onclick = () => { openCase(); step(1); };
if ('mediaSession' in navigator) {
  const m = navigator.mediaSession;
  m.setActionHandler('play', () => { if (!playing) toggle(); });
  m.setActionHandler('pause', () => { if (playing) toggle(); });
  m.setActionHandler('previoustrack', () => step(-1));
  m.setActionHandler('nexttrack', () => step(1));
}

/* ---------- Adding files ---------- */
function matchSong(name) {
  const n = name.replace(/\.[^.]+$/, '').normalize('NFC').toLowerCase()
    .replace(/treasure/g, '').replace(/[^a-z0-9가-힣]/g, '');
  const words = SONGS.flatMap(s => s.match.map(w => [w, s])).sort((a, b) => b[0].length - a[0].length);
  const hit = words.find(([w]) => n.includes(w));
  return hit && hit[1];
}
async function save(song, file) {
  await store('readwrite', s => s.put(file, song.id));
  files.set(song.id, file);
}
function refreshCurrent(hadFile) {
  // A newly added file takes over from YouTube, and keeps playing if music was on.
  if (!hadFile && files.has(SONGS[current].id)) select(current, playing);
  else render();
}
$('picker').onchange = async e => {
  const picked = [...e.target.files], had = files.has(SONGS[current].id);
  e.target.value = '';
  $('unmatched').replaceChildren();
  let saved = 0;
  try {
    for (const f of picked) {
      const song = matchSong(f.name);
      if (song) { await save(song, f); saved++; } else askSong(f);
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    $('fileStatus').textContent = `${saved} added. ${files.size} of ${SONGS.length} songs now play without ads.`;
  } catch {
    $('fileStatus').textContent = 'Could not save every file. Your phone may be low on space.';
  }
  refreshCurrent(had);
};
function askSong(file) {
  const label = document.createElement('label'), sel = document.createElement('select');
  label.append(`Which song is “${file.name}”?`, sel);
  sel.append(new Option('Choose a song', ''), ...SONGS.map((s, i) => new Option(s.title, i)));
  sel.onchange = async () => {
    if (sel.value === '') return;
    const had = files.has(SONGS[current].id);
    try {
      await save(SONGS[sel.value], file);
      label.remove();
      $('fileStatus').textContent = `${files.size} of ${SONGS.length} songs now play without ads.`;
      refreshCurrent(had);
    } catch { $('fileStatus').textContent = 'Could not save that file. Your phone may be low on space.'; }
  };
  $('unmatched').append(label);
}
$('clear').onclick = async () => {
  if (!confirm('Remove your song files from this page? The originals on your phone are not touched.')) return;
  await store('readwrite', s => s.clear());
  files.clear();
  $('fileStatus').textContent = 'Your files were removed from this page.';
  select(current, false);
};

loadFiles().then(() => select(0, false));
