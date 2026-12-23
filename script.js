// Edit this list to change the CD. `id` is the part after "v=" in a YouTube link.
// `match` holds words looked for in the names of the song files you add.
const SONGS = [
  { title: 'SHOCK',       id: 'u_hpZueWI9g', color: '#7a4dff', match: ['shock'] },
  { title: 'IF I',        id: 'QERKD90hG98', color: '#d92b3a', match: ['ifi'] },
  { title: 'NALLY-NA',    id: 'GCedXwbwMfQ', color: '#19a974', match: ['nallyna', 'nallina', '난리나'] },
  { title: 'YELLOW',      id: 'R55VGD7aYUI', color: '#ffd21f', match: ['yellow'] },
  { title: 'BONA BONA',   id: 'gxeyC1cPJsA', color: '#ef4f9b', match: ['bonabona'] },
  { title: 'JIKJIN',      id: 'ZJaKdBBzUYk', color: '#3b4252', match: ['jikjin', 'jikjik', '직진'] },
  { title: 'DARARI',      id: 'gNV4lf1JTTM', color: '#58c4f0', match: ['darari', '다라리'] },
  { title: 'B.O.M.B',     id: 'aEiDjCahisU', color: '#a3d929', match: ['bomb'] },
  { title: 'BOY',         id: 'JSAfPh1A25E', color: '#2f6bff', match: ['boy'] },
  { title: 'ORANGE',      id: 'p7sLdlTkJZ8', color: '#ff8a1f', match: ['orange', '오렌지'] },
  { title: 'GOING CRAZY', id: 'CVR7rbavznA', color: '#c2410c', match: ['goingcrazy', '미쳐가네'] },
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
function isLight(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * .299 + g * .587 + b * .114 > 115;
}
function setPlaying(on) {
  playing = on;
  document.body.classList.toggle('playing', on);
  $('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  $('playIcon').setAttribute('d', on ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
}
function render() {
  const s = SONGS[current], own = files.has(s.id);
  document.documentElement.style.setProperty('--c', s.color);
  document.documentElement.style.setProperty('--on', isLight(s.color) ? '#14161f' : '#fff');
  $('title').textContent = $('discTitle').textContent = s.title;
  $('title').style.setProperty('--len', s.title.length);
  $('source').textContent = own ? 'From your file' : 'From YouTube';
  $('videoBox').hidden = own;
  $('seekBox').hidden = !own;
  $('list').replaceChildren(...SONGS.map((t, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-current', i === current);
    b.innerHTML = '<span class="dot"></span><span class="name"></span><span class="tag"></span>';
    b.children[0].style.setProperty('--dot', t.color);
    b.children[1].textContent = t.title;
    b.children[2].textContent = files.has(t.id) ? 'My file' : 'YouTube';
    b.onclick = () => { openCase(); select(i, true); };
    li.append(b);
    return li;
  }));
  $('clear').hidden = !files.size;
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
      navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: 'TREASURE' });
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

/* ---------- Case and buttons ---------- */
function openCase() { $('case').classList.add('open'); }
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
