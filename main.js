// ============================================================
// BYU-Hawaii Esports Club — main.js
// All data and logic lives here. Easy to update for each semester.
// ============================================================

// ── NAVIGATION ──────────────────────────────────────────────
const PAGES = ['home', 'tournaments', 'register', 'hof', 'calendar', 'officers'];

function goPage(id) {
  PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.toggle('active', p === id);
  });
  document.querySelectorAll('.nav-links button').forEach(b => {
    const t = b.textContent.trim();
    b.classList.toggle('active',
      (id === 'home'        && t === 'Home')        ||
      (id === 'tournaments' && t === 'Tournaments') ||
      (id === 'register'    && t === 'Register')    ||
      (id === 'hof'         && t === 'Hall of Fame')||
      (id === 'gallery'     && t === 'Gallery')     ||
      (id === 'calendar'    && t === 'Calendar')    ||
      (id === 'officers'    && t === 'Officers')
    );
  });
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo(0, 0);
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── COUNTDOWN ────────────────────────────────────────────────
// Update this date when the next tournament is announced
const COUNTDOWN_TARGET = new Date('2026-06-07T08:00:00');

function tick() {
  let diff = Math.max(0, Math.floor((COUNTDOWN_TARGET - new Date()) / 1000));
  const d = Math.floor(diff / 86400); diff -= d * 86400;
  const h = Math.floor(diff / 3600);  diff -= h * 3600;
  const m = Math.floor(diff / 60);
  const s = diff - m * 60;
  const pad = n => String(n).padStart(2, '0');
  ['d', 'h', 'm', 's'].forEach((k, i) => {
    const el = document.getElementById('cd-' + k);
    if (el) el.textContent = pad([d, h, m, s][i]);
  });
}
tick();
setInterval(tick, 1000);

// ── TOURNAMENT DATA ──────────────────────────────────────────
// Add new tournaments here each semester.
// status: 'open' | 'upcoming' | 'closed'
// link: bracket URL, or '#' if none yet
const TOURNEYS = [
  {
    game: 'Valorant',
    title: 'Winter 2026 Open',
    sem: 'Winter 2026',
    date: 'Winter 2026',
    format: '5v5',
    status: 'closed',
    desc: 'Champions: Buko No Hero! — KiAKAHA, Gnolaumzzzz, spicy, Watusi, machiabelly, Light.',
    link: '#'
  },
  {
    game: 'Dota 2',
    title: 'Winter 2026 Series',
    sem: 'Winter 2026',
    date: 'Winter 2026',
    format: '5v5',
    status: 'closed',
    desc: 'Champions: Nephi and Friends — Dog, neuroblaster, karlito, ComeBack, Miko.',
    link: '#'
  },
  {
    game: 'MLBB',
    title: 'MLBB Tournament',
    sem: 'Spring 2026',
    date: 'Active Now',
    format: 'Team',
    status: 'open',
    desc: 'Ongoing tournament. View the live bracket and standings on the official page.',
    link: 'https://mlbb-tournament-yrsv.vercel.app/'
  },
  {
    game: 'Tekken 8',
    title: 'Tekken 8 Tournament',
    sem: 'Spring 2026',
    date: 'June 7, 2026',
    format: 'Solo 1v1',
    status: 'upcoming',
    desc: 'Solo bracket on June 7, 2026. Registration link coming soon. Watch Discord for the announcement.',
    link: '#'
  },
];

function renderT(data) {
  const g = document.getElementById('t-grid');
  if (!g) return;
  g.innerHTML = data.map(t => `
    <div class="card" style="cursor:${t.link !== '#' ? 'pointer' : 'default'}"
      ${t.link !== '#' ? `onclick="window.open('${t.link}','_blank')"` : ''}>
      <div class="card-tag">${t.game}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <div class="card-meta">
        <span>&#128197; ${t.date}</span>
        <span>&#128101; ${t.format}</span>
      </div>
      <div class="card-actions">
        <span class="tag tag-${t.status}">
          ${t.status === 'open' ? 'Active' : t.status === 'upcoming' ? 'Upcoming' : 'Completed'}
        </span>
        ${t.link !== '#' ? '<span style="font-size:.73rem;color:var(--accent);margin-left:auto">View &#8594;</span>' : ''}
      </div>
    </div>
  `).join('');
}

function filterT() {
  const q = document.getElementById('ts-q').value.toLowerCase();
  const g = document.getElementById('ts-game').value;
  const s = document.getElementById('ts-sem').value;
  renderT(TOURNEYS.filter(t =>
    (!q || t.title.toLowerCase().includes(q) || t.game.toLowerCase().includes(q)) &&
    (!g || t.game === g) &&
    (!s || t.sem === s)
  ));
}

renderT(TOURNEYS);

// ── HALL OF FAME DATA ────────────────────────────────────────
// Add a new semester key (e.g. 's26') each semester with the champion data.
// imgKey: 'VAL' = Valorant photo, 'DOTA' = Dota 2 photo
// To add new photos: put the image in /images/, then set imgKey to the filename
// and update hofCard() to resolve the path.
const HOF = {
  w26: [
    {
      game: 'Valorant',
      sem: 'Winter 2026',
      team: 'Buko No Hero!',
      players: ['KiAKAHA', 'Gnolaumzzzz', 'spicy', 'Watusi', 'machiabelly', 'Light'],
      note: 'Winter 2026 Valorant Champions',
      trophy: '&#127942;',
      imgKey: 'valorant-champion.jpg'
    },
    {
      game: 'Dota 2',
      sem: 'Winter 2026',
      team: 'Nephi and Friends',
      players: ['Dog', 'neuroblaster', 'karlito', 'ComeBack', 'Miko'],
      note: 'Winter 2026 Dota 2 Champions',
      trophy: '&#127942;',
      imgKey: 'dota2-champion.jpg'
    }
  ]
  // Add future semesters like this:
  // s26: [
  //   { game: 'Valorant', sem: 'Spring 2026', team: 'Team Name', players: [...], note: '...', trophy: '&#127942;', imgKey: 'VAL' }
  // ]
};

function resolveImg(imgKey) {
  return 'images/' + imgKey;
}

function hofCard(c) {
  const img = resolveImg(c.imgKey);
  return `
    <div class="hof-card">
      <div class="hof-trophy">${c.trophy}</div>
      <img class="hof-img" src="${img}" alt="${c.team}">
      <div class="hof-body">
        <div class="hof-sem">${c.game} &middot; ${c.sem}</div>
        <div class="hof-game">${c.team}</div>
        <div class="hof-tname">${c.note}</div>
        <div class="hof-players">
          ${c.players.map(p => `<span class="hof-chip">${p}</span>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderHof(key) {
  const el = document.getElementById('hof-grid');
  if (!el) return;
  el.innerHTML = (HOF[key] || []).map(hofCard).join('');
}

function setHofTab(btn, key) {
  document.querySelectorAll('.sem-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderHof(key);
}

renderHof('w26');

// Render champions on home page too
const hc = document.getElementById('home-champs');
if (hc) hc.innerHTML = HOF.w26.map(hofCard).join('');
