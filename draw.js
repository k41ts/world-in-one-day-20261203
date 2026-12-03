// Draws the page from DATA (data.js): headline blocks, flat SVG scenes, the pin map and the story list.
// Every scene is hand-built from simple shapes, so the picture needs no photo and no network.

const C = { sky: '#cfe0ef', dusk: '#f3c98b', night: '#1b2433', ground: '#b9a88a', sea: '#2f6ea5', red: '#b3261e',
  smoke: '#6b6f78', fire: '#f08a24', wall: '#e8dcc4', dark: '#2b2f38', green: '#4f7d4a', gold: '#d9a521' };

const r = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const c = (x, y, rad, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${extra}/>`;
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const skyline = (y, col, seed = 1) => {
  let s = '', x = 0, k = seed;
  while (x < 200) { k = (k * 37 + 11) % 97; const w = 12 + (k % 14), h = 18 + (k % 30); s += r(x, y - h, w - 2, h, col);
    for (let wy = y - h + 4; wy < y - 4; wy += 7) for (let wx = x + 3; wx < x + w - 5; wx += 5) s += r(wx, wy, 2, 3, '#f7e7a8', 'opacity="0.7"');
    x += w; }
  return s;
};
const smoke = (x, y, s = 1) => c(x, y, 7 * s, C.smoke, 'opacity="0.8"') + c(x + 6 * s, y - 8 * s, 9 * s, C.smoke, 'opacity="0.7"') + c(x - 2 * s, y - 17 * s, 8 * s, C.smoke, 'opacity="0.55"');
const blast = (x, y, s = 1) => p(`M${x} ${y - 12 * s} L${x + 4 * s} ${y - 4 * s} L${x + 12 * s} ${y - 6 * s} L${x + 6 * s} ${y + 1 * s} L${x + 11 * s} ${y + 9 * s} L${x + 2 * s} ${y + 5 * s} L${x - 5 * s} ${y + 11 * s} L${x - 4 * s} ${y + 2 * s} L${x - 12 * s} ${y - 3 * s} L${x - 3 * s} ${y - 5 * s}Z`, C.fire) + c(x, y, 4 * s, '#ffe27a');
const person = (x, y, col = C.dark, s = 1) => c(x, y - 13 * s, 3 * s, col) + p(`M${x - 4 * s} ${y} L${x - 4 * s} ${y - 8 * s} Q${x} ${y - 11 * s} ${x + 4 * s} ${y - 8 * s} L${x + 4 * s} ${y}Z`, col);
const flag = (x, y, cols) => r(x, y, 1.2, 22, '#555') + cols.map((col, i) => r(x + 1.2, y + i * (12 / cols.length), 16, 12 / cols.length, col)).join('');

const SCENES = {
  // drone strike on an embassy street in a capital
  embassy(fl = ['#000', '#dd0000', '#ffce00']) {
    return r(0, 0, 200, 100, C.sky) + skyline(78, '#8d99a8', 3) + r(0, 78, 200, 22, '#9a8f7f') +
      r(60, 40, 80, 38, C.wall) + p('M56 40 L100 24 L144 40Z', '#c8b89a') + [68, 84, 100, 116, 128].map(x => r(x, 46, 7, 26, '#d4c6a8')).join('') +
      flag(142, 18, fl) + blast(150, 72, 1.3) + smoke(156, 52, 1.3) + r(30, 82, 22, 9, '#444') + blast(40, 80, 0.8) +
      p('M20 18 l10 2 l-10 2 l3 -2z', C.dark) + p('M10 14 l14 4', 'none', 'stroke="#555" stroke-dasharray="2 2"');
  },
  hearing() {
    return r(0, 0, 200, 100, '#d9cbb0') + r(0, 70, 200, 30, '#7a5a3a') + r(20, 30, 160, 14, '#5b3f26') +
      [40, 70, 100, 130, 160].map(x => person(x, 30, '#3a3f4a', 0.9)).join('') + r(85, 58, 30, 12, '#3b2a1a') + person(100, 70, '#1d2a44', 1.2) +
      r(97, 50, 6, 3, '#222') + c(100, 13, 8, C.gold) + p('M92 13 h16', 'none', 'stroke="#7a5a3a"');
  },
  missile() {
    return r(0, 0, 200, 100, C.night) + [...Array(24)].map((_, i) => c((i * 53) % 200, (i * 29) % 50, 0.8, '#fff')).join('') +
      skyline(92, '#3b4659', 7) + r(0, 92, 200, 8, '#222') + p('M10 10 Q90 20 140 48', 'none', 'stroke="#f2c14e" stroke-width="1.5" stroke-dasharray="3 3"') +
      blast(145, 50, 1.1) + p('M150 92 L160 60 L170 92Z', C.fire, 'opacity="0.7"') + smoke(160, 56, 1);
  },
  blast() {
    return r(0, 0, 200, 100, C.dusk) + r(0, 80, 200, 20, C.ground) + r(30, 45, 60, 35, '#d8c7a2') + r(50, 62, 14, 18, '#7a5a3a') +
      p('M26 45 L60 30 L94 45Z', '#a9724a') + blast(130, 64, 1.6) + smoke(138, 40, 1.4) + person(170, 86, C.dark) + person(185, 86, C.dark, 0.8);
  },
  heat() {
    return r(0, 0, 200, 100, '#f6d38a') + c(160, 26, 16, '#f08a24') + c(160, 26, 11, '#ffd34d') +
      skyline(90, '#b5835a', 5) + r(0, 90, 200, 10, '#8a6a4a') + r(36, 18, 10, 52, '#fff', 'rx="5" stroke="#555"') + c(41, 72, 9, C.red) + r(38.5, 30, 5, 42, C.red);
  },
  boat() {
    return r(0, 0, 200, 100, '#bcd3e3') + r(0, 58, 200, 42, C.sea) + p('M0 64 Q25 58 50 64 T100 64 T150 64 T200 64 V100 H0Z', '#24578a') +
      p('M50 52 L140 52 L128 66 L62 66Z', '#8a5a2b', 'transform="rotate(-12 95 60)"') + [64, 76, 88, 100, 112].map(x => person(x, 52, '#2b2f38', 0.6)).join('') +
      c(170, 72, 6, 'none', 'stroke="#e74c3c" stroke-width="3"');
  },
  border() {
    return r(0, 0, 200, 100, C.sky) + r(0, 74, 200, 26, '#8d8d8d') + r(0, 84, 200, 2, '#eee') +
      r(92, 40, 6, 36, '#555') + r(98, 48, 90, 5, '#c0392b') + [104, 124, 144, 164].map(x => r(x, 48, 10, 5, '#fff')).join('') +
      [10, 44].map(x => r(x, 56, 32, 18, '#cfd6dc') + r(x + 24, 60, 10, 14, '#6d7a86') + c(x + 6, 76, 4, '#222') + c(x + 28, 76, 4, '#222')).join('') + flag(80, 30, ['#0072ce', '#000', '#fff']);
  },
  summit() {
    return r(0, 0, 200, 100, '#e9e4d8') + r(0, 76, 200, 24, '#9c8b74') + r(30, 58, 140, 8, '#6b4a2e') + r(36, 66, 4, 12, '#6b4a2e') + r(160, 66, 4, 12, '#6b4a2e') +
      [50, 75, 100, 125, 150].map(x => person(x, 58, '#283447', 0.85)).join('') + flag(20, 18, ['#0039a6', '#fff']) + flag(170, 18, ['#ce1126', '#fff']) + r(70, 12, 60, 18, '#fff', 'stroke="#888"');
  },
  hospital() {
    return r(0, 0, 200, 100, C.sky) + r(0, 82, 200, 18, '#9a9a9a') + r(50, 30, 100, 52, '#f3f3f3', 'stroke="#aaa"') + r(92, 38, 16, 6, C.red) + r(97, 33, 6, 16, C.red) +
      [60, 80, 120, 140].map(x => r(x, 56, 10, 10, '#9fc3e0')).join('') + r(150, 64, 38, 18, '#fff', 'stroke="#aaa"') + r(160, 68, 10, 4, C.red) + c(158, 84, 4, '#222') + c(180, 84, 4, '#222');
  },
  market() {
    return r(0, 0, 200, 100, '#10202f') + [20, 40, 60, 80].map(y => p(`M0 ${y} H200`, 'none', 'stroke="#22394d"')).join('') +
      p('M0 70 L30 60 L55 66 L80 40 L105 48 L130 30 L155 52 L180 44 L200 56', 'none', 'stroke="#f2c14e" stroke-width="3"') +
      [20, 50, 80, 110, 140, 170].map((x, i) => r(x, 80 - (i % 3) * 6 - 6, 8, (i % 3) * 6 + 6, i % 2 ? '#e74c3c' : '#2ecc71')).join('');
  },
  space() {
    return r(0, 0, 200, 100, '#0b1020') + [...Array(30)].map((_, i) => c((i * 67) % 200, (i * 41) % 100, 0.9, '#fff')).join('') +
      c(40, 92, 52, '#2f6ea5') + p('M10 70 q20 -10 40 0 q15 8 30 -4', 'none', 'stroke="#4f9d5a" stroke-width="6"') +
      r(120, 30, 16, 12, '#ccc') + r(92, 33, 26, 6, '#3b6fb6') + r(138, 33, 26, 6, '#3b6fb6') + p('M128 42 l0 10', 'none', 'stroke="#ccc"');
  },
  court() {
    return r(0, 0, 200, 100, '#e7e1d3') + r(0, 84, 200, 16, '#b9ae98') + p('M40 34 L100 14 L160 34Z', '#d8d0bd', 'stroke="#999"') + r(44, 34, 112, 6, '#d8d0bd') +
      [52, 72, 92, 112, 132, 148].map(x => r(x, 40, 6, 40, '#efe9dc', 'stroke="#aaa"')).join('') + r(40, 80, 120, 6, '#cfc6b0');
  },
  oil() {
    return r(0, 0, 200, 100, '#bcd3e3') + r(0, 60, 200, 40, C.sea) + p('M20 52 H170 L160 66 H30Z', '#7a2e2e') + r(130, 38, 22, 16, '#ddd') + r(140, 28, 6, 12, '#333') + blast(70, 52, 1) + smoke(76, 34, 1.1);
  },
  flood() {
    return r(0, 0, 200, 100, '#7d8c99') + [...Array(30)].map((_, i) => p(`M${(i * 31) % 200} ${(i * 17) % 50} l-3 7`, 'none', 'stroke="#d6e2ea"')).join('') +
      r(30, 38, 50, 32, '#d8c7a2') + p('M26 38 L55 22 L84 38Z', '#8a5a3a') + r(110, 44, 40, 26, '#cfc0a0') + r(0, 62, 200, 38, '#5f7f99', 'opacity="0.92"');
  },
  vote() {
    return r(0, 0, 200, 100, '#efe8d8') + r(70, 40, 60, 46, '#fff', 'stroke="#555"') + r(88, 36, 24, 6, '#555') + r(90, 22, 20, 20, '#fff', 'stroke="#777" transform="rotate(-8 100 30)"') +
      p('M94 30 l4 4 l8 -9', 'none', 'stroke="#2f6b3b" stroke-width="3"') + person(40, 90, '#283447') + person(160, 90, '#5b3f26');
  },
  ruin() {
    return r(0, 0, 200, 100, '#c7b9a2') + r(0, 80, 200, 20, '#8f826c') + p('M20 80 L20 50 L40 40 L52 58 L66 46 L70 80Z', '#6e6455') + p('M120 80 L124 36 L150 30 L160 52 L176 44 L180 80Z', '#7d7262') + smoke(150, 26, 1.2) + person(96, 90, C.dark);
  },
  tech() {
    return r(0, 0, 200, 100, '#16202c') + r(60, 20, 80, 60, '#1f8f4e', 'rx="4"') + [...Array(8)].map((_, i) => r(54, 26 + i * 7, 6, 3, '#c0c0c0') + r(140, 26 + i * 7, 6, 3, '#c0c0c0')).join('') +
      r(80, 36, 40, 28, '#0d0d0d') + p('M88 50 h24', 'none', 'stroke="#76b900" stroke-width="3"');
  },
  sport() {
    return r(0, 0, 200, 100, '#2e7d32') + p('M0 50 H200 M100 0 V100', 'none', 'stroke="#fff" stroke-opacity="0.6"') + c(100, 50, 16, 'none', 'stroke="#fff" stroke-opacity="0.6"') + c(130, 62, 6, '#fff') + person(70, 80, '#c0392b') + person(150, 76, '#1d4e89');
  },
  // a state guesthouse in Beijing: red pavilion, two flags, two leaders at the steps
  palace() {
    return r(0, 0, 200, 100, '#e9d9b8') + r(0, 82, 200, 18, '#a89676') + r(40, 48, 120, 34, '#a8322a') + p('M30 50 Q100 26 170 50Z', '#4a3b2a') +
      p('M48 40 Q100 22 152 40 L146 34 Q100 18 54 34Z', '#d9a521') + [52, 74, 96, 118, 140].map(x => r(x, 54, 8, 28, '#7e231d')).join('') +
      flag(16, 30, ['#de2910']) + flag(170, 30, ['#024fa2', '#fff', '#ed1c27', '#fff', '#024fa2']) + person(92, 90, '#222') + person(108, 90, '#333');
  },
  drones() {
    return r(0, 0, 200, 100, '#2a3550') + [...Array(18)].map((_, i) => { const x = 10 + (i * 47) % 180, y = 10 + (i * 23) % 50;
      return p(`M${x} ${y} l9 2 l-9 2 l2 -2z`, '#dfe6ee'); }).join('') + skyline(94, '#151b28', 4) + r(0, 94, 200, 6, '#111') + blast(150, 80, 0.9) + smoke(154, 66, 0.9);
  },
  famine() {
    return r(0, 0, 200, 100, '#e8c98f') + c(170, 20, 12, '#f3a64a') + r(0, 74, 200, 26, '#c9a46a') + p('M0 80 L200 76', 'none', 'stroke="#a7834f"') +
      [30, 60, 90].map(x => p(`M${x} 74 L${x + 14} 52 L${x + 28} 74Z`, '#efe6d2', 'stroke="#b9a77f"')).join('') + r(130, 56, 30, 20, '#fff', 'stroke="#777"') + c(145, 64, 5, 'none', 'stroke="#1d4e89" stroke-width="2"') +
      person(120, 90, '#5b3f26', 0.9) + person(170, 90, '#2b2f38', 0.8) + person(180, 92, '#2b2f38', 0.6);
  },
  memorial() {
    return r(0, 0, 200, 100, '#d6d0c4') + r(70, 22, 60, 56, '#fff', 'stroke="#999"') + c(100, 44, 14, '#aab') + r(70, 78, 60, 6, '#555') +
      [30, 160].map(x => p(`M${x} 80 q-6 -14 0 -22 q6 8 0 22`, C.green) + c(x, 58, 3, '#e05a7a')).join('');
  },
};

// Equirectangular world outline, roughly drawn: [lon, lat] rings for each landmass.
const LAND = [
  [[-168,66],[-140,70],[-95,72],[-80,63],[-60,55],[-66,45],[-75,35],[-81,25],[-97,26],[-105,20],[-90,15],[-78,8],[-85,12],[-105,22],[-118,33],[-124,42],[-125,50],[-150,60]],
  [[-80,10],[-60,8],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-74,-42],[-71,-18],[-81,-4]],
  [[-18,15],[-17,22],[-6,36],[10,37],[32,31],[44,12],[51,11],[40,-12],[35,-25],[20,-35],[12,-17],[9,4]],
  // Eurasia: Iberia, France, North Sea, Scandinavia, Arctic coast, Pacific coast, SE Asia, India, Arabia, Levant, Turkey, Balkans, Italy
  [[-9,37],[-9,43],[-1,46],[-4,48],[2,51],[8,54],[10,57],[5,60],[8,63],[15,69],[25,71],[32,69],[42,67],[55,69],[70,73],[90,76],[110,77],[135,72],[160,70],[178,66],
   [170,60],[156,51],[142,52],[135,44],[129,35],[122,31],[121,25],[110,20],[106,10],[100,13],[103,2],[98,8],[95,16],[91,22],[87,21],[80,15],[78,8],[73,17],[70,22],[66,25],
   [57,25],[56,22],[59,22],[53,16],[44,12],[42,17],[35,28],[34,31],[36,36],[30,36],[26,38],[26,41],[23,38],[20,40],[16,40],[18,40],[13,44],[12,42],[16,38],[10,44],[3,43],[-2,37]],
  [[-6,50],[-3,58],[-5,59],[1,53]],
  [[95,5],[105,-6],[115,-8],[110,-2],[118,4],[105,2]],
  [[114,-22],[130,-12],[143,-11],[153,-27],[145,-38],[132,-32],[115,-34]],
  [[-50,60],[-25,70],[-22,80],[-60,82],[-70,75]],
  [[130,31],[141,36],[142,44],[137,38]],
];
const PX = (lon) => ((lon + 170) / 360) * 300, PY = (lat) => ((80 - lat) / 140) * 160;

function drawMap(pins) {
  const land = LAND.map(ring => `<polygon points="${ring.map(([lo, la]) => `${PX(lo).toFixed(1)},${PY(la).toFixed(1)}`).join(' ')}" fill="#d8cfbd" stroke="#b5a98f" stroke-width="0.6"/>`).join('');
  const dots = pins.map(pn => `<g><circle cx="${PX(pn.lon)}" cy="${PY(pn.lat)}" r="6" fill="#b3261e" stroke="#fff" stroke-width="1"/>` +
    `<text x="${PX(pn.lon)}" y="${PY(pn.lat) + 3}" font-size="7.5" font-family="Segoe UI, Arial" font-weight="700" fill="#fff" text-anchor="middle">${pn.n}</text></g>`).join('');
  document.getElementById('map').innerHTML = r(0, 0, 300, 160, '#e9f0f4') + land + dots;
}

const TAG = { confirmed: 'CONFIRMED', official: 'OFFICIAL', reported: 'REPORTED', claim: 'CLAIM' };
function card(s, n, big) {
  const H = big ? 'h2' : 'h3', h = big ? 132 : 64;
  const scene = (SCENES[s.scene] || SCENES.ruin)(s.flag);
  return `<div class="card"><div class="pic"><svg viewBox="0 0 200 100" height="${h}" preserveAspectRatio="xMidYMax slice">${scene}</svg>` +
    (s.badge ? `<span class="badge">${s.badge}</span>` : '') + `</div>` +
    `<div class="body"><div class="kicker">${n} · ${s.where}</div><${H}>${s.head}</${H}>${s.text ? `<p>${s.text}</p>` : ''}` +
    `<div class="src"><span>${s.src}</span><span class="tag t-${s.how}">${TAG[s.how]}</span></div></div></div>`;
}

function render(D) {
  document.getElementById('meta').textContent = D.meta;
  document.getElementById('deck').textContent = D.deck;
  document.getElementById('numbers').innerHTML = D.numbers.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
  document.getElementById('clock').innerHTML = D.clock.map(([t, l]) => `<div><em>${t}</em>${l}</div>`).join('');
  document.getElementById('leads').innerHTML = D.leads.map((s, i) => card(s, i + 1, true)).join('');
  document.getElementById('grid').innerHTML = D.grid.map((s, i) => card(s, i + 1 + D.leads.length, false)).join('');
  const all = [...D.leads, ...D.grid];
  drawMap(all.map((s, i) => ({ n: i + 1, lat: s.lat, lon: s.lon })).filter(x => x.lat !== undefined));
  const first = all.length + 1;
  document.getElementById('moretitle').textContent = `AND ALSO — STORIES ${first}–${first + D.more.length - 1}`;
  document.getElementById('more').innerHTML = D.more.map((m, i) => `<div><b>${first + i}</b>${m[0]} <i>(${m[1]})</i></div>`).join('');
  document.getElementById('datecheck').innerHTML = `<b>DATE CHECK — NOT 3 DECEMBER:</b> ${D.datecheck}`;
  document.getElementById('foot').textContent = D.foot;
}

render(DATA);
