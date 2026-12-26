// One entry per release, by the date it first came out. Colours are taken from the cover:
// color = panel, on = text on the panel, accent = play button and highlights.
// Cover images are shown from Apple Music, not stored here.
const ALBUMS = {
  first1: { name: 'THE FIRST STEP : CHAPTER ONE', date: '2020-08-07', color: '#283666', on: '#f2f7ff', accent: '#7fc4ea',
    link: 'the-first-step-chapter-one-single/1526107944',
    art: 'Music124/v4/76/a0/74/76a074fb-0cfe-636c-c6f7-caa51eb3011f/TREASURE_DS4000.jpg' },
  first2: { name: 'THE FIRST STEP : CHAPTER TWO', date: '2020-09-18', color: '#fbd5e1', on: '#86193f', accent: '#d92e68',
    link: 'the-first-step-chapter-two-single/1531445989',
    art: 'Music124/v4/d0/5f/3a/d05f3a42-cebc-0a4e-0cd7-9242ddf07d16/TS_TFS2_DS4000.jpg' },
  first3: { name: 'THE FIRST STEP : CHAPTER THREE', date: '2020-11-06', color: '#06281b', on: '#eefaf3', accent: '#3fcf94',
    link: 'the-first-step-chapter-three-single/1538387085',
    art: 'Music115/v4/7c/57/19/7c57194b-8a64-921c-b095-ffed10b72e8c/TS_TFS_ch3_DS_4000px.jpg' },
  effect: { name: 'THE FIRST STEP : TREASURE EFFECT', date: '2021-01-11', color: '#067596', on: '#f2fdff', accent: '#b5ecf5',
    link: 'the-first-step-treasure-effect/1547403580',
    art: 'Music125/v4/7c/5e/f7/7c5ef7be-260f-5151-74cd-c99d4e11dc13/TS_TFS_DS_4000px.jpg' },
  beautiful: { name: 'BEAUTIFUL', date: '2021-02-14', color: '#0a68b0', on: '#f4fbff', accent: '#a5e9ff',
    link: 'beautiful-single/1550894319',
    art: 'Music124/v4/94/ed/a1/94eda186-4be7-636f-9e99-c7d987130830/ANTCD-A0000003587.jpg' },
  second1: { name: 'THE SECOND STEP : CHAPTER ONE', date: '2022-02-15', color: '#022b3e', on: '#dcfff8', accent: '#24e3c5',
    link: 'the-second-step-chapter-one-ep/1608994375',
    art: 'Music126/v4/0b/1f/78/0b1f7807-e1fb-6c5b-e294-09d7b2d028b4/TREASURE_THE_SECOND_STEP_CHAPTER_ONE.jpg' },
  second2: { name: 'THE SECOND STEP : CHAPTER TWO', date: '2022-10-04', color: '#2248a8', on: '#fff6ee', accent: '#ff9a4d',
    link: 'the-second-step-chapter-two-ep/1647718693',
    art: 'Music112/v4/09/e2/db/09e2db56-0865-3be6-7415-184a5471f239/TS_TTS_CH2_DS_5000px.jpg' },
  second2jp: { name: 'THE SECOND STEP : CHAPTER TWO (JP EDITION)', date: '2022-11-30', color: '#4a3a80', on: '#fdf0f2', accent: '#f6ab95',
    link: 'the-second-step-chapter-two-jp-edition-ep/1653549286',
    art: 'Music122/v4/ac/3d/42/ac3d42e9-66dc-8a50-5caa-b1085821b40b/ANTCD-A0000008798.jpg' },
  stand: { name: 'Here I Stand', date: '2023-03-27', color: '#0c4a60', on: '#f3fbff', accent: '#ecbb58',
    link: 'here-i-stand-single/1676205095',
    art: 'Music126/v4/33/e4/aa/33e4aac9-592b-aca9-0dc1-114631802ff5/ANTCD-A0000009704.jpg' },
  move: { name: 'MOVE (T5)', date: '2023-06-28', color: '#161617', on: '#f4f4f4', accent: '#d9d9d9',
    link: 'move-t5-single/1693828196',
    art: 'Music126/v4/82/2a/92/822a92be-bdf4-a523-a1ab-9709c2f95819/dj.zrflevvi.jpg' },
  reboot: { name: 'REBOOT', date: '2023-07-28', color: '#0b090d', on: '#f1f1f4', accent: '#ee2f3a',
    link: '2nd-full-album-reboot/1696542993',
    art: 'Music116/v4/e7/6b/8c/e76b8c39-6b79-9516-aba4-04062cc8fda7/TS_REBOOT_Digital_Cover_4000_4000.jpg' },
  rebootjp: { name: 'REBOOT (JP SPECIAL SELECTION)', date: '2024-02-21', color: '#051113', on: '#dcfbfd', accent: '#2cc3cd',
    link: 'reboot-jp-special-selection-ep/1727326143',
    art: 'Music126/v4/a8/06/8e/a8068e9e-95dd-8c3c-2136-fb6ec721aa99/ANTCD-A0000012568.jpg' },
  kingkong: { name: 'KING KONG', date: '2024-05-28', color: '#1d2127', on: '#eef2f6', accent: '#a9b7c4',
    link: 'king-kong-single/1748504847',
    art: 'Music211/v4/13/81/d3/1381d333-067f-d7ef-a5a1-5224289566eb/4000px.jpg' },
  reverse: { name: 'REVERSE', date: '2024-07-27', color: '#17160f', on: '#f8f2cf', accent: '#e6cf1d',
    link: 'reverse-single/1755168632',
    art: 'Music211/v4/82/28/5a/82285aa9-6cab-8095-8c51-ad5166aba589/ANTCD-A0000014069.jpg' },
  lastnight: { name: 'LAST NIGHT', date: '2024-12-05', color: '#4e4b49', on: '#fbf7ef', accent: '#eabb58',
    link: 'last-night-single/1781840023',
    art: 'Music221/v4/04/b8/39/04b83990-2251-2ac7-b70a-81523a09dfc8/dj.tyagkeeh.jpg' },
  pleasure: { name: 'PLEASURE', date: '2025-03-07', color: '#f2b051', on: '#4f1503', accent: '#b92c08',
    link: 'special-mini-album-pleasure-ep/1798914503',
    art: 'Music221/v4/a9/9e/70/a99e70e3-fd12-442f-d1e5-26bc87ab6295/8800303086518_cover.jpg' },
  lovepulse: { name: 'LOVE PULSE', date: '2025-09-01', color: '#8e1418', on: '#fff1ee', accent: '#e6dede',
    link: '3rd-mini-album-love-pulse-ep/1835346741',
    art: 'Music211/v4/74/68/80/74688054-fb1e-f70f-fbb2-ddcdb62ef431/8809519880903_cover.jpg' },
  newwav: { name: 'NEW WAV', date: '2026-06-01', color: '#151516', on: '#e9e9e9', accent: '#c5c5c5',
    link: '4th-mini-album-new-wav-ep/6773955326',
    art: 'Music211/v4/14/1e/a1/141ea1c6-5d7f-6f03-3dde-c623fd7768a0/8809519881320_cover.jpg' },
  shock: { name: 'SHOCK', date: '2026-11-02', color: '#2c2c2e', on: '#ececec', accent: '#d4d4d4',
    link: 'shock-single/6826961052',
    art: 'Music221/v4/4b/84/dd/4b84dd0d-019a-4355-b617-b197d8261a63/8809519881481_cover.jpg' },
};
const artUrl = (album, size) => `https://is1-ssl.mzstatic.com/image/thumb/${album.art}/${size}x${size}bb.jpg`;

// Every TREASURE song in order of release, once each (no Japanese remakes, live versions or short edits).
// Edit this list to change the CD. `id` is the part after "v=" in a YouTube link.
// `look` gives a song its own colours in place of the album's, on a dark page (or a light one).
// `match` holds words looked for in the names of the song files you add, in small letters without punctuation.
const SONGS = [
  { title: 'BOY', id: 'JSAfPh1A25E', album: 'first1', match: ['boy'],
    look: { color: '#070b22', on: '#eaf4ff', accent: '#35a7ff' } },
  { title: 'COME TO ME', id: 'A_ZOwBsxzxw', album: 'first1', match: ['come to me', '들어와'] },
  { title: 'I LOVE YOU', id: '_hFarg-Obuc', album: 'first2', match: ['i love you', '사랑해'] },
  { title: 'B.L.T (BLING LIKE THIS)', id: 'nZd4VwkChpI', album: 'first2', match: ['bling like this', 'b l t', 'blt'] },
  { title: 'MMM', id: 'RjbNMogQw8s', album: 'first3', match: ['mmm', '음'] },
  { title: 'ORANGE', id: 'p7sLdlTkJZ8', album: 'first3', match: ['orange', '오렌지'],
    look: { color: '#4a1d47', on: '#ffe9c7', accent: '#ff9a3d' } },
  { title: 'MY TREASURE', id: 'p9LLoijPQfg', album: 'effect', match: ['my treasure'] },
  { title: 'BE WITH ME', id: '13u94USfbI8', album: 'effect', match: ['be with me', '나랑 있자'] },
  { title: 'SLOWMOTION', id: 'x2OnPmUcObo', album: 'effect', match: ['slowmotion', 'slow motion'] },
  { title: 'GOING CRAZY', id: 'CVR7rbavznA', album: 'effect', match: ['going crazy', '미쳐가네'],
    look: { color: '#10062e', on: '#ffffff', accent: '#ff2fb9' } },
  { title: 'BEAUTIFUL', id: 'UKXeico0yeI', album: 'beautiful', match: ['beautiful'] },
  { title: 'JIKJIN', id: 'ZJaKdBBzUYk', album: 'second1', match: ['jikjin', 'jikjik', '직진'],
    look: { color: '#0a0d14', on: '#ffffff', accent: '#19f0cf' } },
  { title: 'U', id: 'TOZ5AdkLTsY', album: 'second1', match: ['u'] },
  { title: 'DARARI', id: 'gNV4lf1JTTM', album: 'second1', match: ['darari', '다라리'],
    look: { color: '#ffd3e0', on: '#8a2350', accent: '#d93a72', light: true } },
  { title: 'IT\'S OKAY', id: 'jha-hjbhCps', album: 'second1', match: ['it s okay', 'its okay', '괜찮아질 거야'] },
  { title: 'HELLO', id: 'aPd9exmH17o', album: 'second2', match: ['hello'] },
  { title: 'VolKno', id: 'Dbs3l_ZJR6o', album: 'second2', match: ['volkno', 'volcano'] },
  { title: 'CLAP!', id: '8B4y9eeCAUU', album: 'second2', match: ['clap'] },
  { title: 'THANK YOU', id: 'cyrGAnZUp1U', album: 'second2', match: ['thank you'] },
  { title: 'HOLD IT IN', id: 'EF-EFEoakkk', album: 'second2', match: ['hold it in'] },
  { title: 'YAMAI', id: 'vjZFW078uwY', album: 'second2jp', match: ['yamai', '病'] },
  { title: 'Here I Stand', id: 'Ffe36iIME70', album: 'stand', match: ['here i stand'] },
  { title: 'MOVE (T5)', id: 'IR8gXjm507Y', album: 'move', match: ['move'] },
  { title: 'BONA BONA', id: 'gxeyC1cPJsA', album: 'reboot', match: ['bona bona'],
    look: { color: '#0e0f12', on: '#f2f4f8', accent: '#cfd5de' } },
  { title: 'I WANT YOUR LOVE', id: '0epX58CaCDw', album: 'reboot', match: ['i want your love'] },
  { title: 'RUN', id: 'hRgcUjJ3lKE', album: 'reboot', match: ['run'] },
  { title: 'G.O.A.T', id: 'njYVCXkrCQg', album: 'reboot', match: ['g o a t', 'goat'] },
  { title: 'STUPID', id: 's9oOUWhrNQ4', album: 'reboot', match: ['stupid', '멍청이'] },
  { title: 'THE WAY TO', id: 'c3AMODP_w_k', album: 'reboot', match: ['the way to', '어른'] },
  { title: 'WONDERLAND', id: 'oBF0-rJgIXk', album: 'reboot', match: ['wonderland'] },
  { title: 'B.O.M.B', id: 'aEiDjCahisU', album: 'reboot', match: ['b o m b', 'bomb'],
    look: { color: '#0b6f73', on: '#fff3d6', accent: '#ffd23f' } },
  { title: 'LOVESICK', id: 'wVfv3K6ed_Q', album: 'reboot', match: ['lovesick', 'love sick', '병'] },
  { title: 'LET IT BURN', id: 'ZuuPuvnfZys', album: 'rebootjp', match: ['let it burn'] },
  { title: 'KING KONG', id: 'RiLdxgHYzU8', album: 'kingkong', match: ['king kong'] },
  { title: 'REVERSE', id: 'FiBiRJbrtfk', album: 'reverse', match: ['reverse'] },
  { title: 'LAST NIGHT', id: 'eBrvBlnhR9c', album: 'lastnight', match: ['last night'] },
  { title: 'YELLOW', id: 'R55VGD7aYUI', album: 'pleasure', match: ['yellow'] },
  { title: 'SARURU', id: 'pGo1QUXoBy8', album: 'pleasure', match: ['saruru', '사르르'] },
  { title: 'WHATEVER, WHENEVER', id: 'TZAiytYTBHY', album: 'pleasure', match: ['whatever whenever'] },
  { title: 'EVERYTHING', id: 'KcW1_wI6rsc', album: 'lovepulse', match: ['everything'] },
  { title: 'PARADISE', id: 'gZNQs3jA7aE', album: 'lovepulse', match: ['paradise'] },
  { title: 'NOW FOREVER', id: '-3NRu9GB8zs', album: 'lovepulse', match: ['now forever'] },
  { title: 'BETTER THAN ME', id: 'e5llkCmysGY', album: 'lovepulse', match: ['better than me'] },
  { title: 'IF I', id: 'QERKD90hG98', album: 'newwav', match: ['if i', 'ifi'],
    look: { color: '#161515', on: '#f4efe6', accent: '#ff3a1d' } },
  { title: 'ZOOM ZOOM', id: 'nSKPJ2UmnqU', album: 'newwav', match: ['zoom zoom'] },
  { title: 'NALLY-NA', id: 'GCedXwbwMfQ', album: 'newwav', match: ['nally na', 'nallina', '난리나'],
    look: { color: '#4a12c4', on: '#fff04a', accent: '#ff4fa8' } },
  { title: 'DANGER', id: 'L0MWu3hDYe4', album: 'newwav', match: ['danger'] },
  { title: 'SHOCK', id: 'u_hpZueWI9g', album: 'shock', match: ['shock'],
    look: { color: '#08090c', on: '#eef3ea', accent: '#c9ff1f' } },
];

const $ = id => document.getElementById(id);
const audio = $('audio');
const files = new Map();          // YouTube id -> the owner's audio file
const day = song => ALBUMS[song.album].date;
let newestFirst = false;
try { newestFirst = localStorage.getItem('order') === 'newest'; } catch { /* storage blocked */ }
function sortSongs() {      // songs of one release keep their track order
  SONGS.sort((a, b) => (newestFirst ? -1 : 1) * day(a).localeCompare(day(b)));
}
sortSongs();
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
let rows = [];                    // one button per song, in the order of SONGS
function buildList() {
  const years = new Map();
  rows = SONGS.map((t, i) => {
    const date = new Date(day(t) + 'T00:00'), year = date.getFullYear();
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<img class="thumb" alt="" width="44" height="44" loading="lazy"><span class="name"><span></span><small></small></span><time class="tag"></time>';
    b.children[0].src = artUrl(ALBUMS[t.album], 120);
    b.children[1].children[0].textContent = t.title;
    b.children[2].dateTime = day(t);
    b.children[2].textContent = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    b.onclick = () => {
      openCase();
      select(i, true);
      // On phones the CD and video are above the list, so go back up to them.
      if (innerWidth < 900) scrollTo(0, 0);
    };
    li.append(b);
    if (!years.has(year)) {
      const box = document.createElement('section'), h = document.createElement('h3'), ol = document.createElement('ol');
      h.textContent = year;
      box.append(h, ol);
      years.set(year, box);
    }
    years.get(year).lastChild.append(li);
    return b;
  });
  $('list').replaceChildren(...years.values());
  $('count').textContent = `${SONGS.length} songs`;
  $('order').value = newestFirst ? 'newest' : 'oldest';
}
$('order').onchange = e => {
  const song = SONGS[current];
  newestFirst = e.target.value === 'newest';
  try { localStorage.setItem('order', e.target.value); } catch { /* storage blocked */ }
  sortSongs();
  current = SONGS.indexOf(song);
  rows = [];
  render();
};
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
  $('album').textContent = `${al.name} (${al.date.slice(0, 4)})`;
  $('album').href = 'https://music.apple.com/my/album/' + al.link;
  $('title').style.setProperty('--len', s.title.length);
  $('source').textContent = own ? 'From your file' : 'From YouTube';
  $('videoBox').hidden = own;
  $('seekBox').hidden = !own;
  if (!rows.length) buildList();
  rows.forEach((b, i) => {
    const t = SONGS[i];
    b.setAttribute('aria-current', i === current);
    b.querySelector('small').textContent = ALBUMS[t.album].name + (files.has(t.id) ? ' · My file' : '');
  });
  // Fetch the covers on either side now, so the disc changes without a blank moment.
  if ($('case').classList.contains('open'))
    for (const n of [1, SONGS.length - 1]) new Image().src = artUrl(ALBUMS[SONGS[(current + n) % SONGS.length].album], 600);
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
  // Whole words first; run-together names like "bonabona.mp3" also count for longer titles.
  const n = ` ${name.replace(/\.[^.]+$/, '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
  const joined = n.replaceAll(' ', '');
  const words = SONGS.flatMap(s => s.match.map(w => [w, s])).sort((a, b) => b[0].length - a[0].length);
  const hit = words.find(([w]) => n.includes(` ${w} `)) ||
    words.find(([w]) => w.replaceAll(' ', '').length > 3 && joined.includes(w.replaceAll(' ', '')));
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
