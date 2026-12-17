/* JTA6: Jude's Amazon Expedition
   A river journey from Iquitos, Peru to Belém, Brazil, in the spirit of The Amazon Trail.
   Lean: marine biology. Research the river's animals with the camera. */
(function () {
  'use strict';
  const J = () => window.JTA;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- the route (river miles are approximate) ---------- */
  const STOPS = [
    { m: 0, n: 'Iquitos, Peru', town: 1, fact: 'Iquitos is called the biggest city in the world that you cannot reach by road. You get here by boat or plane.' },
    { m: 230, n: 'Three Borders: Leticia & Tabatinga', town: 1, fact: 'Peru, Colombia and Brazil all meet right here. You can walk from Colombia into Brazil just by crossing a street.' },
    { m: 680, n: 'Tefé & the Mamirauá Reserve', fact: 'Mamirauá is a giant flooded forest. In the rainy season the water rises so high that fish swim between the treetops.' },
    { m: 1010, n: 'Manaus & the Meeting of the Waters', town: 1, fact: 'The dark Rio Negro and the sandy Solimões run side by side for miles without mixing. Two rivers, two colors, one river.' },
    { m: 1460, n: 'Santarém', town: 1, fact: 'Here the clear blue Tapajós River pours into the muddy Amazon. It even has white sand beaches.' },
    { m: 2150, n: 'Belém, Brazil', town: 1, end: 1, fact: 'Belém sits near the mouth of the Amazon, where the river finally reaches the Atlantic Ocean.' }
  ];
  const TOTAL = STOPS[STOPS.length - 1].m;

  /* ---------- animals ---------- */
  const SP = [
    { id: 'boto', n: 'Pink river dolphin', w: 1, rare: 2, aq: 1, col: '#ff9ab8', sh: 'dolphin', f: 'Pink river dolphins get pinker as they get older. Their necks can bend, so they weave through flooded trees.' },
    { id: 'tucuxi', n: 'Tucuxi dolphin', w: 1, rare: 2, aq: 1, col: '#8a9aa8', sh: 'dolphin', f: 'A small gray dolphin that lives only in the Amazon area. It looks a lot like a mini bottlenose dolphin.' },
    { id: 'manatee', n: 'Amazonian manatee', w: .6, rare: 3, aq: 1, col: '#7d8790', sh: 'manatee', from: 400, f: 'The only manatee that lives only in fresh water. It is the smallest manatee in the world.' },
    { id: 'otter', n: 'Giant otter', w: .7, rare: 3, aq: 1, col: '#6b4a2b', sh: 'otter', f: 'Giant otters can grow to about 6 feet long and live in loud, chatty family groups.' },
    { id: 'arapaima', n: 'Arapaima (pirarucu)', w: .7, rare: 3, aq: 1, col: '#9a5a3a', sh: 'fish', f: 'One of the biggest freshwater fish on Earth. It gulps air at the surface, just like Citrus does!' },
    { id: 'piranha', n: 'Red-bellied piranha', w: 1.2, rare: 1, aq: 1, col: '#d8463a', sh: 'fish', f: 'Piranhas mostly eat fish, bugs and plants. Their scary reputation is a little exaggerated.' },
    { id: 'caiman', n: 'Black caiman', w: .8, rare: 2, aq: 1, col: '#2c3426', sh: 'croc', f: 'The biggest predator in the Amazon. This alligator relative can grow over 13 feet long. Maximo would approve.' },
    { id: 'eel', n: 'Electric eel', w: .6, rare: 3, aq: 1, col: '#4a5a3a', sh: 'eel', f: 'Not really an eel! It is a knifefish that can make shocks of over 800 volts.' },
    { id: 'matamata', n: 'Matamata turtle', w: .5, rare: 3, aq: 1, col: '#6b5a3a', sh: 'turtle', f: 'Its shell looks like tree bark and its head looks like a dead leaf. Perfect camouflage.' },
    { id: 'rturtle', n: 'Giant river turtle', w: .7, rare: 2, aq: 1, col: '#5a6a4a', sh: 'turtle', f: 'The biggest river turtle in South America. Females nest together on sandy beaches.' },
    { id: 'ray', n: 'Ocellate river stingray', w: .6, rare: 2, aq: 1, col: '#8a6a3a', sh: 'ray', f: 'A stingray that has never lived in the ocean! It is covered in spots like a leopard.' },
    { id: 'anaconda', n: 'Green anaconda', w: .5, rare: 3, aq: 1, col: '#4a6a2a', sh: 'snake', f: 'The heaviest snake in the world. It spends most of its time in the water.' },
    { id: 'hoatzin', n: 'Hoatzin', w: .8, rare: 2, col: '#c8843a', sh: 'bird', f: 'Nicknamed the "stinkbird." Its chicks have tiny claws on their wings for climbing branches.' },
    { id: 'uakari', n: 'Bald uakari', w: .8, rare: 3, col: '#e04a3a', sh: 'monkey', from: 600, to: 900, f: 'A monkey with a bright red face. The Mamirauá Reserve helps protect them.' },
    { id: 'macaw', n: 'Scarlet macaw', w: 1, rare: 1, col: '#e8263b', sh: 'bird', f: 'Macaws gather at riverbank clay licks and eat the mineral-rich clay.' },
    { id: 'sloth', n: 'Three-toed sloth', w: 1, rare: 1, col: '#9a8a6a', sh: 'sloth', f: 'Sloths climb down from their tree only about once a week, to go to the bathroom.' },
    { id: 'capybara', n: 'Capybara', w: 1, rare: 1, col: '#9a6a3a', sh: 'capy', f: 'The biggest rodent in the world, and a great swimmer.' },
    { id: 'jaguar', n: 'Jaguar', w: .35, rare: 4, col: '#e0a040', sh: 'cat', f: 'Jaguars love water. They are strong swimmers and even hunt caimans.' },
    { id: 'frog', n: 'Poison dart frog', w: .8, rare: 2, col: '#2f7fe0', sh: 'frog', f: 'Its bright colors are a warning: do NOT eat me.' },
    { id: 'ants', n: 'Leafcutter ants', w: 1, rare: 1, col: '#7a3a1a', sh: 'ants', f: 'They do not eat the leaves. They use them to grow a fungus garden, and they eat the fungus.' }
  ];

  const CREW = [
    { id: 'margaux', n: 'Margaux', perk: 'Sketches every animal: +50% research points', col: '#c9a453' },
    { id: 'dad', n: 'Dad (Eddie)', perk: 'Expert fisherman: double food from fishing', col: '#0077c0' },
    { id: 'clay', n: 'Clay', perk: 'Fixes anything: fewer boat breakdowns', col: '#6a5acd' },
    { id: 'mom', n: 'Mom', perk: 'Keeps everyone happy: morale drops slower', col: '#ff3d7f' },
    { id: 'dax', n: 'Dax', perk: 'Paddles like it is a race: +15 miles when paddling', col: '#98002e' },
    { id: 'graham', n: 'Graham', perk: 'Super strong: supplies never get lost overboard', col: '#f2d16b' }
  ];
  const PRICE = { food: 3, fuel: 6, batt: 2 };

  let st = null, ui = null, busy = false;
  const has = id => st.crew.includes(id);
  const save = () => { const S = J().S; S.rf = st; J().save(); };
  const curStop = () => { let s = STOPS[0]; for (const x of STOPS) if (st.mile >= x.m) s = x; return s; };
  const nextStop = () => STOPS.find(x => x.m > st.mile);
  const crewSize = () => 2 + st.crew.length; // Jude + Luke + crew

  /* ---------- UI scaffold ---------- */
  function build() {
    const css = document.createElement('style');
    css.textContent = `
#rf{position:fixed;inset:0;z-index:35;background:#0f2a1c;color:#fff;display:flex;flex-direction:column;font:16px/1.4 Rubik,system-ui,sans-serif;overflow:hidden}
#rf[hidden]{display:none}
#rf header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:#0a1f14}
#rf header b{font:400 24px/1 Anton,Impact,sans-serif;letter-spacing:.01em}
#rf header button{background:#ffffff22;color:#fff;border:0;border-radius:10px;padding:8px 12px;min-height:40px;font-weight:700;cursor:pointer}
#rfBody{flex:1;overflow-y:auto;padding:10px 14px 18px;display:flex;flex-direction:column;gap:10px;max-width:900px;width:100%;margin:0 auto}
#rfBody>*{flex-shrink:0}
#rfScene{width:100%;aspect-ratio:16/7;border-radius:16px;display:block;background:#2f7a4a}
.rfStats{display:flex;flex-wrap:wrap;gap:6px}
.rfStats span{background:#ffffff18;border-radius:10px;padding:5px 10px;font-weight:700;font-size:14px;white-space:nowrap}
.rfMap{position:relative;height:30px;margin:2px 6px}
.rfMap .ln{position:absolute;left:0;right:0;top:13px;height:4px;background:#ffffff33;border-radius:4px}
.rfMap .pg{position:absolute;left:0;top:13px;height:4px;background:#ffd35a;border-radius:4px}
.rfMap i{position:absolute;top:8px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#0f2a1c;border:3px solid #ffffff88}
.rfMap i.ok{border-color:#ffd35a;background:#ffd35a}
.rfMap .boat{position:absolute;top:-2px;margin-left:-12px;font-size:20px}
#rfMsg{background:#fff8ec;color:#1c0f33;border-radius:14px;padding:12px 14px;min-height:64px}
#rfMsg b{color:#7a1f6b}
.rfBtns{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.rfBtns button{border:0;border-radius:14px;padding:12px;min-height:56px;font:700 16px Rubik,sans-serif;cursor:pointer;background:#3aa45a;color:#fff;box-shadow:0 4px 0 #0a1f14;text-align:left}
.rfBtns button small{display:block;font-weight:500;font-size:12px;opacity:.9}
.rfBtns button.alt{background:#2f5a8a}.rfBtns button.warm{background:#c8843a}.rfBtns button:disabled{opacity:.45;cursor:default}
.rfCard{background:#fff8ec;color:#1c0f33;border-radius:16px;padding:14px}
.rfCard h3{font:400 26px/1.1 Anton,Impact,sans-serif;margin:0 0 6px;color:#2f7a4a}
.rfCrew{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}
.rfCrew button{border:3px solid transparent;background:#fff;border-radius:14px;padding:10px;text-align:left;cursor:pointer;font:inherit;color:#1c0f33}
.rfCrew button.on{border-color:#3aa45a;background:#e3f6e8}
.rfShop{display:grid;gap:8px}.rfShop div{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.rfShop button{border:0;border-radius:10px;background:#2f7a4a;color:#fff;font-weight:800;min-width:44px;min-height:40px;cursor:pointer;padding:0 10px}
.rfLog{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.rfLog div{background:#fff;color:#1c0f33;border-radius:12px;padding:8px;font-size:13px}
.rfLog div.no{background:#ffffff22;color:#fff;opacity:.6}
.rfLog canvas{width:100%;height:auto;border-radius:8px;background:#cfe9da}
#rfSnap{position:fixed;inset:0;z-index:36;background:#000c;display:grid;place-items:center;padding:12px}
#rfSnap[hidden]{display:none}
#rfSnap .box{background:#0f2a1c;border-radius:18px;padding:12px;width:min(640px,100%);text-align:center}
#rfSnapC{width:100%;aspect-ratio:2/1;border-radius:12px;display:block;touch-action:none}
#rfSnapB{margin-top:10px;border:0;border-radius:999px;background:#ffd35a;color:#1c0f33;font:800 22px Rubik,sans-serif;padding:12px 40px;min-height:56px;cursor:pointer}
@media(max-width:600px){#rf header b{font-size:19px}.rfBtns{grid-template-columns:1fr 1fr}.rfBtns button{font-size:14px;min-height:52px;padding:10px}}
@media (prefers-reduced-motion:reduce){#rf *{animation:none!important;transition:none!important}}`;
    document.head.appendChild(css);
    const d = document.createElement('div');
    d.id = 'rf'; d.hidden = true;
    d.innerHTML = `<header><b>Jude's Amazon Expedition</b><button id="rfQuit">Leave the Amazon</button></header>
<div id="rfBody"></div>
<div id="rfSnap" hidden><div class="box"><div id="rfSnapT" style="font-weight:800;margin-bottom:6px"></div><canvas id="rfSnapC" width="600" height="300"></canvas><button id="rfSnapB">SNAP!</button></div></div>`;
    document.body.appendChild(d);
    $('#rfQuit').onclick = close;
    ui = d;
  }

  /* ---------- scene drawing ---------- */
  let anim = 0, sceneT = 0, sceneEvt = null;
  function drawScene() {
    const cv = $('#rfScene'); if (!cv) return;
    const W = cv.width = 960, H = cv.height = 420, c = cv.getContext('2d');
    const night = st && st.rain ? .35 : 0, t = sceneT;
    const sk = c.createLinearGradient(0, 0, 0, H * .5);
    sk.addColorStop(0, st && st.rain ? '#5f6f7a' : '#8fd3ff'); sk.addColorStop(1, st && st.rain ? '#8a9aa0' : '#e8f6d0');
    c.fillStyle = sk; c.fillRect(0, 0, W, H);
    // far forest
    c.fillStyle = '#2f6a3e';
    c.beginPath(); c.moveTo(0, 170); for (let x = 0; x <= W; x += 30) c.lineTo(x, 150 - Math.abs(Math.sin(x * .03 + 1)) * 40); c.lineTo(W, 230); c.lineTo(0, 230); c.fill();
    c.fillStyle = '#22553a';
    for (let i = 0; i < 14; i++) { const x = ((i * 83 - t * 12) % (W + 120) + W + 120) % (W + 120) - 60; c.beginPath(); c.arc(x, 200, 46, Math.PI, 0); c.fill(); c.fillRect(x - 4, 200, 8, 30); }
    // river (color changes after the Meeting of the Waters)
    const dark = st && st.mile >= 1010;
    const rg = c.createLinearGradient(0, 230, 0, H);
    rg.addColorStop(0, dark ? '#4a3a2a' : '#a07a4a'); rg.addColorStop(1, dark ? '#2a2018' : '#7a5a32');
    c.fillStyle = rg; c.fillRect(0, 230, W, H - 230);
    c.strokeStyle = '#ffffff30'; c.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const x = ((i * 97 - t * 60) % W + W) % W, y = 260 + (i * 37) % 140; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 6, x + 40, y); c.stroke(); }
    // near bank
    c.fillStyle = '#3f7a3a'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, 380); for (let x = 0; x <= W; x += 40) c.lineTo(x, 385 + Math.sin(x * .05 + t) * 4); c.lineTo(W, H); c.fill();
    // event animal
    if (sceneEvt) drawAnimal(c, sceneEvt, 700, 300, 1.4, t);
    // canoe with crew
    const bx = 360, by = 318 + Math.sin(t * 2) * 3;
    c.fillStyle = '#7a4a22'; c.beginPath(); c.moveTo(bx - 130, by); c.quadraticCurveTo(bx, by + 38, bx + 130, by); c.lineTo(bx + 112, by + 10); c.quadraticCurveTo(bx, by + 30, bx - 112, by + 10); c.fill();
    const people = [{ c: '#14b8c4', h: '#f2d16b' }].concat((st ? st.crew : []).map(id => ({ c: (CREW.find(x => x.id === id) || {}).col || '#fff', h: '#5a3b22' })));
    people.forEach((p, i) => { const x = bx - 70 + i * 52; c.fillStyle = p.c; c.fillRect(x - 9, by - 30, 18, 26); c.fillStyle = '#f1c7a4'; c.beginPath(); c.arc(x, by - 38, 9, 0, 7); c.fill(); c.fillStyle = p.h; c.fillRect(x - 9, by - 49, 18, 6); });
    // Luke at the bow
    const lx = bx + 96, ly = by - 16 - Math.abs(Math.sin(t * 8)) * 5;
    c.fillStyle = '#efc396'; c.fillRect(lx - 12, ly, 22, 11); c.beginPath(); c.arc(lx + 12, ly - 2, 8, 0, 7); c.fill(); c.fillStyle = '#cf8f5a'; c.fillRect(lx + 8, ly - 6, 5, 12); c.fillStyle = '#1a1a1a'; c.fillRect(lx + 18, ly - 4, 3, 3);
    // motor
    if (st && st.lastMotor) { c.fillStyle = '#333'; c.fillRect(bx - 140, by - 10, 14, 22); c.fillStyle = '#ffffff55'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(bx - 150 - i * 14, by + 8 + Math.sin(t * 9 + i) * 3, 6 - i, 0, 7); c.fill(); } }
    // rain
    if (st && st.rain) { c.strokeStyle = '#ffffff88'; c.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = (i * 53 + t * 300) % W, y = (i * 97 + t * 700) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 16); c.stroke(); } }
    if (night) { c.fillStyle = `rgba(10,20,30,${night})`; c.fillRect(0, 0, W, H); }
  }
  function sceneLoop() { if (!ui || ui.hidden) { anim = 0; return; } sceneT += 1 / 60; drawScene(); anim = requestAnimationFrame(sceneLoop); }

  function drawAnimal(c, s, x, y, k, t) {
    c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = s.col;
    const sh = s.sh;
    if (sh === 'dolphin') { c.rotate(-.3 + Math.sin(t * 3) * .2); c.beginPath(); c.ellipse(0, 0, 50, 15, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-8, -12); c.lineTo(4, -30); c.lineTo(12, -12); c.fill(); c.beginPath(); c.moveTo(-46, 0); c.lineTo(-66, -12); c.lineTo(-62, 10); c.fill(); c.beginPath(); c.ellipse(52, 4, 14, 5, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(34, -3, 2.5, 0, 7); c.fill(); }
    else if (sh === 'manatee') { c.beginPath(); c.ellipse(0, 0, 55, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-58, 0, 16, 12, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(46, 2, 18, 15, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(50, -4, 2.5, 0, 7); c.fill(); }
    else if (sh === 'otter') { c.beginPath(); c.ellipse(0, 0, 45, 14, 0, 0, 7); c.fill(); c.beginPath(); c.arc(42, -6, 12, 0, 7); c.fill(); c.beginPath(); c.moveTo(-40, 0); c.lineTo(-70, 6); c.lineTo(-40, 8); c.fill(); c.fillStyle = '#f2e6d0'; c.beginPath(); c.arc(46, 0, 6, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(46, -10, 2.5, 0, 7); c.fill(); }
    else if (sh === 'fish' || sh === 'eel') { const L = sh === 'eel' ? 70 : 45, Hh = sh === 'eel' ? 8 : 16; c.beginPath(); c.ellipse(0, 0, L, Hh, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-L + 4, 0); c.lineTo(-L - 18, -Hh); c.lineTo(-L - 18, Hh); c.fill(); if (s.id === 'piranha') { c.fillStyle = '#e8b04a'; c.beginPath(); c.ellipse(4, 6, 30, 8, 0, 0, 7); c.fill(); } c.fillStyle = '#111'; c.beginPath(); c.arc(L - 10, -3, 3, 0, 7); c.fill(); }
    else if (sh === 'croc') { c.beginPath(); c.ellipse(0, 0, 70, 12, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(60, -4); c.lineTo(110, 0); c.lineTo(60, 8); c.fill(); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-40 + i * 16, -10, 4, Math.PI, 0); c.fill(); } c.fillStyle = '#ffd35a'; c.beginPath(); c.arc(54, -8, 3.5, 0, 7); c.fill(); }
    else if (sh === 'turtle') { c.beginPath(); c.ellipse(0, 0, 40, 20, 0, Math.PI, 0); c.fill(); c.fillRect(-40, -2, 80, 6); c.beginPath(); c.ellipse(46, -4, 14, 8, 0, 0, 7); c.fill(); c.fillStyle = '#00000033'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 14, -10, 6, 0, 7); c.fill(); } }
    else if (sh === 'ray') { c.beginPath(); c.moveTo(-50, 0); c.quadraticCurveTo(0, -36, 50, 0); c.quadraticCurveTo(0, 24, -50, 0); c.fill(); c.fillStyle = '#e8c070'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-30 + (i % 3) * 25 + (i > 5 ? 6 : 0), -8 + Math.floor(i / 3) * 8, 4, 0, 7); c.fill(); } c.strokeStyle = s.col; c.lineWidth = 4; c.beginPath(); c.moveTo(-48, 0); c.lineTo(-80, 6); c.stroke(); }
    else if (sh === 'snake') { c.lineWidth = 16; c.strokeStyle = s.col; c.beginPath(); c.moveTo(-80, 0); for (let i = 0; i <= 8; i++) c.lineTo(-80 + i * 20, Math.sin(i + t * 2) * 12); c.stroke(); c.beginPath(); c.ellipse(86, Math.sin(8 + t * 2) * 12, 14, 10, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(90, Math.sin(8 + t * 2) * 12 - 4, 2.5, 0, 7); c.fill(); }
    else if (sh === 'bird') { c.translate(0, -60); c.beginPath(); c.ellipse(0, 0, 18, 26, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -30, 12, 0, 7); c.fill(); c.fillStyle = s.id === 'macaw' ? '#ffd35a' : '#2f7fe0'; c.beginPath(); c.moveTo(-18, 0); c.lineTo(-30, 30 + Math.sin(t * 8) * 6); c.lineTo(-6, 16); c.fill(); c.fillStyle = s.id === 'macaw' ? '#2f7fe0' : '#5a3b22'; c.fillRect(-4, 24, 8, 30); c.fillStyle = '#111'; c.beginPath(); c.moveTo(10, -30); c.lineTo(22, -24); c.lineTo(10, -22); c.fill(); }
    else if (sh === 'monkey' || sh === 'sloth') { c.translate(0, -70); c.fillStyle = sh === 'sloth' ? '#9a8a6a' : '#c8a070'; c.beginPath(); c.ellipse(0, 10, 20, 26, 0, 0, 7); c.fill(); c.fillStyle = s.col; c.beginPath(); c.arc(0, -22, 13, 0, 7); c.fill(); c.strokeStyle = '#5a3b22'; c.lineWidth = 6; c.beginPath(); c.moveTo(-70, -50); c.lineTo(70, -50); c.stroke(); c.strokeStyle = sh === 'sloth' ? '#9a8a6a' : '#c8a070'; c.lineWidth = 7; c.beginPath(); c.moveTo(-14, -6); c.lineTo(-24, -48); c.moveTo(14, -6); c.lineTo(24, -48); c.stroke(); c.fillStyle = '#111'; c.fillRect(-6, -25, 3, 3); c.fillRect(3, -25, 3, 3); }
    else if (sh === 'capy') { c.beginPath(); c.ellipse(0, 0, 45, 24, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(42, -10, 20, 16, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(48, -14, 2.5, 0, 7); c.fill(); }
    else if (sh === 'cat') { c.beginPath(); c.ellipse(0, 0, 50, 20, 0, 0, 7); c.fill(); c.beginPath(); c.arc(48, -10, 16, 0, 7); c.fill(); c.fillStyle = '#3a2a1a'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(-36 + (i % 5) * 18, -6 + Math.floor(i / 5) * 12, 4, 0, 7); c.fill(); } c.strokeStyle = s.col; c.lineWidth = 6; c.beginPath(); c.moveTo(-48, 0); c.quadraticCurveTo(-80, -10, -76, -36); c.stroke(); }
    else if (sh === 'frog') { c.translate(0, -30); c.beginPath(); c.ellipse(0, 0, 22, 14, 0, 0, 7); c.fill(); c.fillStyle = '#111'; for (const p of [[-8, -2], [6, 4], [0, -8]]) { c.beginPath(); c.arc(p[0], p[1], 3, 0, 7); c.fill(); } c.fillStyle = s.col; c.beginPath(); c.arc(-10, -12, 5, 0, 7); c.arc(10, -12, 5, 0, 7); c.fill(); }
    else if (sh === 'ants') { for (let i = 0; i < 6; i++) { const ax = -60 + i * 24 + (t * 20 % 24); c.fillStyle = s.col; c.beginPath(); c.arc(ax, 0, 4, 0, 7); c.arc(ax + 6, 0, 3, 0, 7); c.fill(); c.fillStyle = '#5cc24a'; c.beginPath(); c.moveTo(ax, -2); c.lineTo(ax + 6, -16); c.lineTo(ax + 12, -4); c.fill(); } }
    c.restore();
  }

  /* ---------- screens ---------- */
  function statsHTML() {
    const nx = nextStop();
    const morale = Math.round(st.morale);
    return `<div class="rfStats"><span>Day ${st.day}</span><span>${Math.max(0, TOTAL - st.mile)} river miles to Belém</span><span>Food ${st.food} days</span><span>Fuel ${st.fuel}</span><span>Camera ${st.batt}</span><span>$${st.cash}</span><span>Morale ${morale >= 70 ? 'great' : morale >= 40 ? 'okay' : 'low'} (${morale})</span><span>Species ${Object.keys(st.log).length}/${SP.length}</span></div>
<div class="rfMap"><div class="ln"></div><div class="pg" style="width:${st.mile / TOTAL * 100}%"></div>${STOPS.map(x => `<i class="${st.mile >= x.m ? 'ok' : ''}" style="left:${x.m / TOTAL * 100}%" title="${esc(x.n)}"></i>`).join('')}<span class="boat" style="left:${Math.min(100, st.mile / TOTAL * 100)}%">\u26F5</span></div>
<div style="font-size:13px;opacity:.85">${nx ? `Next stop: ${esc(nx.n)} in ${nx.m - st.mile} miles` : 'You made it to Belém!'}</div>`;
  }
  function render(msg) {
    if (msg !== undefined) st.msg = msg;
    const body = $('#rfBody');
    if (st.phase === 'setup') return renderSetup();
    if (st.phase === 'shop') return renderShop();
    if (st.phase === 'log') return renderLog();
    if (st.phase === 'end') return renderEnd();
    const town = curStop().town && curStop().m === st.mile;
    body.innerHTML = `<canvas id="rfScene" width="960" height="420"></canvas>${statsHTML()}
<div id="rfMsg">${st.msg || ''}</div>
<div class="rfBtns">
<button data-a="motor" ${st.fuel <= 0 ? 'disabled' : ''}>Travel by motor<small>About 120 miles. Uses 1 fuel.</small></button>
<button data-a="paddle">Paddle<small>About ${has('dax') ? 65 : 50} miles. Free, but tiring.</small></button>
<button data-a="look" class="alt" ${st.batt <= 0 ? 'disabled' : ''}>Look for wildlife<small>Take a research photo. Uses 1 camera battery.</small></button>
<button data-a="fish" class="alt">Fish for food<small>Catch dinner from the river.</small></button>
<button data-a="rest" class="warm">Rest for the day<small>Morale goes up.</small></button>
${town ? '<button data-a="shop" class="warm">Visit the market<small>Buy food, fuel and batteries.</small></button>' : ''}
<button data-a="log" class="warm">Research log<small>${Object.keys(st.log).length} species found</small></button>
</div>`;
    body.querySelector('.rfBtns').onclick = e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && !busy) act(b.dataset.a); };
    if (!anim) sceneLoop();
  }

  function renderSetup() {
    const body = $('#rfBody');
    const pickN = st.crew.length;
    body.innerHTML = `<div class="rfCard"><h3>Plan your expedition</h3>
<p style="margin:0 0 6px">Your mission: travel about ${TOTAL.toLocaleString()} river miles down the Amazon, from Iquitos, Peru to Belém, Brazil, and research as many river animals as you can. A real marine biology expedition!</p>
<p style="margin:0">Luke is coming no matter what. (He already jumped in the canoe.) Pick <b>2 crew members</b>:</p></div>
<div class="rfCrew">${CREW.map(c => `<button data-c="${c.id}" class="${st.crew.includes(c.id) ? 'on' : ''}"><b>${esc(c.n)}</b><br><small>${esc(c.perk)}</small></button>`).join('')}</div>
<div class="rfBtns"><button data-a="toShop" ${pickN !== 2 ? 'disabled' : ''}>Next: buy supplies<small>${pickN}/2 crew picked</small></button></div>`;
    body.querySelector('.rfCrew').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const id = b.dataset.c; if (st.crew.includes(id)) st.crew = st.crew.filter(x => x !== id); else if (st.crew.length < 2) st.crew.push(id); renderSetup(); };
    body.querySelector('.rfBtns').onclick = e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { st.phase = 'shop'; render(); } };
  }

  function renderShop() {
    const body = $('#rfBody'), s = curStop();
    const first = st.day === 1 && st.mile === 0;
    body.innerHTML = `<div class="rfCard"><h3>Market: ${esc(s.n)}</h3>
${first ? `<p style="margin:0 0 6px">Mom gave you a <b>$150 expedition grant</b> for reading a million words. Spend it wisely! A crew of ${crewSize()} eats 1 food per day.</p>` : ''}
<p style="margin:0 0 10px">You have <b>$${st.cash}</b>.</p>
<div class="rfShop">
<div><span><b>Food</b> (1 day for the whole crew) $${PRICE.food}<br><small>You have ${st.food}</small></span><span><button data-b="food" data-q="1">+1</button> <button data-b="food" data-q="5">+5</button></span></div>
<div><span><b>Motor fuel</b> (1 day of motoring) $${PRICE.fuel}<br><small>You have ${st.fuel}</small></span><span><button data-b="fuel" data-q="1">+1</button> <button data-b="fuel" data-q="5">+5</button></span></div>
<div><span><b>Camera batteries</b> (1 research photo each) $${PRICE.batt}<br><small>You have ${st.batt}</small></span><span><button data-b="batt" data-q="1">+1</button> <button data-b="batt" data-q="5">+5</button></span></div>
</div>
<p style="margin:10px 0 0;font-size:14px;color:#5a4a6a">Tip: about 15 food, 10 fuel and 15 batteries gets you a great trip. You can restock at the towns.</p></div>
<div class="rfBtns"><button data-a="go">${first ? 'Launch the canoe!' : 'Back to the river'}</button></div>`;
    body.querySelector('.rfShop').onclick = e => { const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b, q = +b.dataset.q, cost = PRICE[k] * q; if (st.cash < cost) { b.textContent = 'Not enough $'; setTimeout(renderShop, 700); return; } st.cash -= cost; st[k] += q; save(); renderShop(); };
    body.querySelector('.rfBtns').onclick = () => { if (st.food <= 0 && st.cash >= PRICE.food && !st.warnedFood) { st.warnedFood = 1; const btn = body.querySelector('[data-a="go"]'); btn.textContent = 'Wait! You have no food. Buy some first (or tap again to go hungry)'; return; } st.phase = 'river'; save(); render(first ? '<b>Day 1.</b> The canoe pushes off from Iquitos. Luke stands at the very front like he is the captain. Nobody argues.' : 'Back on the river.'); };
  }

  function renderLog() {
    const body = $('#rfBody');
    body.innerHTML = `<div class="rfCard"><h3>Research log</h3><p style="margin:0">${Object.keys(st.log).length} of ${SP.length} species researched. Research points: <b>${st.rp}</b></p></div>
<div class="rfLog">${SP.map(s => st.log[s.id] ? `<div><canvas width="200" height="110" data-s="${s.id}"></canvas><b>${esc(s.n)}</b><br>${esc(s.f)}</div>` : `<div class="no"><b>???</b><br>${s.aq ? 'Lives in the river' : 'Lives in the forest'}</div>`).join('')}</div>
<div class="rfBtns"><button data-a="back">Back to the river</button></div>`;
    body.querySelectorAll('canvas[data-s]').forEach(cv => { const s = SP.find(x => x.id === cv.dataset.s), c = cv.getContext('2d'); c.fillStyle = s.aq ? '#8ac8d8' : '#cfe9da'; c.fillRect(0, 0, 200, 110); drawAnimal(c, s, 100, s.sh === 'bird' || s.sh === 'monkey' || s.sh === 'sloth' ? 108 : 62, .7, 0); });
    body.querySelector('.rfBtns').onclick = () => { st.phase = 'river'; render(); };
  }

  function renderEnd() {
    const body = $('#rfBody'), n = Object.keys(st.log).length;
    const rank = n >= SP.length ? 'Legendary Explorer' : n >= 12 ? 'Marine Biologist' : n >= 6 ? 'Field Biologist' : 'Junior Researcher';
    const reward = st.reward;
    body.innerHTML = `<canvas id="rfScene" width="960" height="420"></canvas><div class="rfCard"><h3>${st.quit ? 'Expedition report' : 'You made it to Belém!'}</h3>
<p style="margin:0 0 6px">${st.quit ? 'The crew voted to head home early. Every explorer has a trip like that.' : `${TOTAL.toLocaleString()} river miles in ${st.day} days. The Amazon met the Atlantic, and so did you.`}</p>
<p style="margin:0 0 6px"><b>Species researched:</b> ${n} of ${SP.length} &nbsp; <b>Research points:</b> ${st.rp}</p>
<p style="margin:0 0 6px;font:400 28px Anton,Impact,sans-serif;color:#7a1f6b">Rank: ${rank}</p>
<p style="margin:0">Expedition bonus sent to your St. Augustine wallet: <b>+$${reward}</b></p></div>
<div class="rfBtns"><button data-a="again">Start a new expedition</button><button data-a="log" class="warm">See your research log</button><button data-a="home" class="alt">Leave the Amazon</button></div>`;
    body.querySelector('.rfBtns').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'again') { newTrip(); } else if (b.dataset.a === 'log') { st.phase = 'log'; st.after = 'end'; renderLog(); body.querySelector('.rfBtns').onclick = () => { st.phase = 'end'; render(); }; } else close(); };
    if (!anim) sceneLoop();
  }

  /* ---------- gameplay ---------- */
  const EVENTS = [
    { w: 3, f: () => { st.rain = 1; st.morale -= 6; return '<b>Rainstorm!</b> The sky opens up. In the rainforest it can rain buckets in minutes. Everyone is soaked. Luke is somehow the wettest.'; } },
    { w: 2, f: () => { st.morale += 4; return '<b>Luke fell in!</b> He climbed right back into the canoe, shook off, and soaked everyone. He is completely fine and very proud of himself.'; } },
    { w: 2, f: () => { if (has('graham')) return '<b>Big wave!</b> A food bag almost went overboard, but Graham caught it with one hand. Show-off.'; const l = Math.min(st.food, 2); st.food -= l; return `<b>Big wave!</b> A food bag went overboard. You lost ${l} days of food.`; } },
    { w: 2, f: () => { if (has('clay') && Math.random() < .7) return '<b>The motor sputtered...</b> but Clay fixed it in about four minutes. "It is basically a robot," he says.'; st.lost = 1; return '<b>Leak!</b> The canoe sprang a leak. You spend the rest of the day patching it.'; } },
    { w: 2, f: () => { const sp = SP.find(s => s.id === 'boto'); sceneEvt = sp; st.morale += 6; return '<b>Dolphins!</b> A pink river dolphin swims alongside the canoe for a while. Look for wildlife to try to photograph one!'; } },
    { w: 2, f: () => { st.food += 1; return '<b>Fruit trees!</b> You find a riverbank full of ripe fruit. +1 day of food.'; } },
    { w: 1, f: () => { const l = Math.min(st.food, 1); st.food -= l; return '<b>Monkey business!</b> A monkey swung down and stole a bag of bananas. It did not say thank you.'; } },
    { w: 2, f: () => { st.lost = 1; return '<b>Stuck on a sandbar!</b> The river dropped and you are stuck. Everyone pushes. Luke supervises. You lose the rest of the day.'; } },
    { w: 1, f: () => { st.morale += 8; return '<b>Campfire night.</b> Everyone tells stories. Dad tells a Nick Anderson story. Twice.'; } },
    { w: 1, f: () => { st.morale -= 4; return '<b>Mosquitoes!</b> Clouds of them. Everyone is itchy and grumpy.'; } },
    { w: 1, f: () => { st.cash += 8; return '<b>A fisherman needs help</b> pulling in his net. He pays you $8 and gives you a tip: "The dolphins like the calm water near the river bends."'; } }
  ];
  function rollEvent() { const tot = EVENTS.reduce((a, e) => a + e.w, 0); let r = Math.random() * tot; for (const e of EVENTS) { r -= e.w; if (r <= 0) return e.f(); } return ''; }

  function endDay(extra) {
    st.day++;
    const need = 1;
    let txt = extra || '';
    if (st.food >= need) st.food -= need; else { st.morale -= 12; txt += ' <b>Out of food!</b> Everyone is hungry. Fish or find a market soon.'; }
    st.morale -= has('mom') ? .5 : 1.5;
    st.morale = Math.max(0, Math.min(100, st.morale));
    if (st.morale <= 0 && carePackage()) txt += st.carePkgMsg; else if (st.morale <= 0) { finishTrip(true); return; }
    if (st.morale < 30) txt += ' <b>The crew is getting grumpy.</b> A rest day would help.';
    save(); render(txt);
  }

  function arrive(prevMile) {
    for (const x of STOPS) if (x.m > prevMile && x.m <= st.mile) {
      st.mile = Math.max(st.mile, x.m);
      if (x.end) { finishTrip(false); return true; }
      st.mile = x.m;
      st.reached = (st.reached || 0) + 1;
      st.morale = Math.min(100, st.morale + 12);
      save(); render(`<b>You reached ${esc(x.n)}!</b> ${esc(x.fact)}${x.town ? ' There is a market here.' : ''}`);
      return true;
    }
    return false;
  }

  function travel(motor) {
    sceneEvt = null; st.rain = 0; st.lastMotor = motor;
    const prev = st.mile;
    let d = motor ? Math.round(rnd(105, 135)) : Math.round(rnd(40, 58)) + (has('dax') ? 15 : 0);
    if (motor) st.fuel--;
    if (!motor) st.morale -= 2;
    let txt = motor ? `You motor ${d} miles down the river.` : `You paddle ${d} miles. Arms are tired.`;
    if (Math.random() < .45) { const ev = rollEvent(); if (st.lost) { st.lost = 0; d = Math.round(d * .3); txt = ev + ` (You only made ${d} miles.)`; } else txt += ' ' + ev; }
    st.mile = Math.min(TOTAL, st.mile + d);
    st.day++;
    if (st.food >= 1) st.food--; else { st.morale -= 12; txt += ' <b>Out of food!</b> Everyone is hungry.'; }
    st.morale -= has('mom') ? .5 : 1;
    st.morale = Math.max(0, Math.min(100, st.morale));
    if (st.morale <= 0) { if (carePackage()) txt += st.carePkgMsg; else return finishTrip(true); }
    if (arrive(prev)) return;
    if (st.morale < 30) txt += ' <b>The crew is getting grumpy.</b> A rest day would help.';
    save(); render(txt);
  }

  function fishDay() {
    sceneEvt = null; st.rain = 0;
    const base = Math.random() < .2 ? 0 : Math.round(rnd(1, 3));
    const got = has('dad') ? base * 2 : base;
    st.food += got;
    const extra = got ? `You catch enough fish for ${got} day${got > 1 ? 's' : ''} of food.${has('dad') ? ' Dad would like everyone to know he caught most of them.' : ''}` : 'Not a single bite. The piranhas are laughing at you.';
    const hint = Math.random() < .25 && !st.log.piranha ? ' Wait... something nibbled the line. Piranhas are around! Look for wildlife to research one.' : '';
    endDay(extra + hint);
  }

  function carePackage() { if (st.care) return false; st.care = 1; st.morale = 50; st.food += 3; st.carePkgMsg = ' <b>Care package!</b> A boat pulls up with a box from Mom: snacks, dry socks and a note that says "I believe in you, Dude." Morale is back up. (This only happens once per trip!)'; return true }
  function rest() { sceneEvt = null; st.rain = 0; st.morale = Math.min(100, st.morale + 22); endDay('You rest for the day. Hammocks, snacks, and Luke napping in a patch of sun. Morale is up.'); }

  /* research photo mini-game */
  function look() {
    if (st.batt <= 0) return;
    const pool = SP.filter(s => (s.from === undefined || st.mile >= s.from) && (s.to === undefined || st.mile <= s.to));
    const fresh = pool.filter(s => !st.log[s.id]);
    const list = fresh.length && Math.random() < .8 ? fresh : pool;
    const tot = list.reduce((a, s) => a + s.w * (s.aq ? 1.4 : 1), 0); let r = Math.random() * tot, sp = list[0];
    for (const s of list) { r -= s.w * (s.aq ? 1.4 : 1); if (r <= 0) { sp = s; break; } }
    st.batt--;
    snapGame(sp, ok => {
      sceneEvt = ok ? sp : null;
      if (ok) {
        const isNew = !st.log[sp.id];
        let pts = (isNew ? 10 : 2) * sp.rare; if (has('margaux')) pts = Math.round(pts * 1.5);
        st.rp += pts; st.log[sp.id] = 1;
        st.msg = `<b>${isNew ? 'New species!' : 'Another great photo:'} ${esc(sp.n)}.</b> ${esc(sp.f)} (+${pts} research points${has('margaux') ? ', with Margaux\u2019s sketch' : ''})`;
      } else st.msg = `<b>So close!</b> A ${esc(sp.n.toLowerCase())} slipped away before you got the shot.`;
      st.morale = Math.min(100, st.morale + (ok ? 4 : 0));
      save(); render();
    });
  }

  function snapGame(sp, done) {
    busy = true;
    const box = $('#rfSnap'), cv = $('#rfSnapC'), c = cv.getContext('2d');
    $('#rfSnapT').textContent = 'Something is moving... line up the frame and tap SNAP!';
    box.hidden = false;
    const ax = rnd(150, 450), dir = Math.random() < .5 ? 1 : -1, speed = rnd(1.6, 2.4) + sp.rare * .25;
    let t = 0, over = false, res = null, fin = 0;
    const win = 40 - sp.rare * 4;
    const frame = () => {
      if (box.hidden) return;
      t += 1 / 60;
      const fx = 300 + Math.sin(t * speed) * 250 * dir;
      c.fillStyle = sp.aq ? '#6aa8b8' : '#4a8a5a'; c.fillRect(0, 0, 600, 300);
      if (sp.aq) { c.fillStyle = '#ffffff26'; for (let i = 0; i < 10; i++) c.fillRect((i * 70 + t * 30) % 600, 60 + i * 22, 40, 3); }
      else { c.fillStyle = '#2f6a3e'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(i * 90, 40, 60, 0, 7); c.fill(); } }
      const vis = res === null ? Math.min(1, t * 1.5) : 1;
      c.globalAlpha = vis; drawAnimal(c, sp, ax, sp.sh === 'bird' || sp.sh === 'monkey' || sp.sh === 'sloth' ? 240 : 170, .9, t); c.globalAlpha = 1;
      c.strokeStyle = res === null ? '#ffffff' : res ? '#7dffb0' : '#ff6b6b'; c.lineWidth = 4;
      const fxx = res === null ? fx : fin; c.strokeRect(fxx - 70, 70, 140, 150);
      c.beginPath(); c.moveTo(fxx - 10, 145); c.lineTo(fxx + 10, 145); c.moveTo(fxx, 135); c.lineTo(fxx, 155); c.stroke();
      c.fillStyle = '#000a'; c.fillRect(0, 262, 600, 38); c.fillStyle = '#fff'; c.font = '700 18px Rubik,sans-serif'; c.textAlign = 'center';
      c.fillText(res === null ? `Time: ${Math.max(0, 4 - t).toFixed(1)}s` : res ? `Got it! ${sp.n}` : 'It got away!', 300, 287);
      if (res === null && t > 4) { res = false; fin = fx; setTimeout(end, 900); }
      requestAnimationFrame(frame);
      g.fx = fx;
    };
    const g = { fx: 300 };
    const snap = () => { if (res !== null) return; fin = g.fx; res = Math.abs(g.fx - ax) < win + 30; setTimeout(end, 1100); };
    const end = () => { if (over) return; over = true; box.hidden = true; busy = false; $('#rfSnapB').onclick = null; cv.onpointerdown = null; document.removeEventListener('keydown', key); done(res); };
    const key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); snap(); } };
    $('#rfSnapB').onclick = snap; cv.onpointerdown = snap; document.addEventListener('keydown', key);
    requestAnimationFrame(frame);
  }

  function act(a) {
    if (a === 'motor') travel(true);
    else if (a === 'paddle') travel(false);
    else if (a === 'look') look();
    else if (a === 'fish') fishDay();
    else if (a === 'rest') rest();
    else if (a === 'shop') { st.phase = 'shop'; render(); }
    else if (a === 'log') { st.phase = 'log'; render(); }
  }

  function finishTrip(quit) {
    const n = Object.keys(st.log).length;
    st.quit = quit; st.phase = 'end';
    st.reward = quit ? n * 2 : 30 + n * 3;
    const S = J().S; S.cash += st.reward;
    S.rfBest = Math.max(S.rfBest || 0, n);
    S.rfTrips = (S.rfTrips || 0) + (quit ? 0 : 1);
    sceneEvt = SP.find(s => s.id === 'boto');
    save(); J().updHUD(); render();
  }

  function newTrip() {
    st = { phase: 'setup', crew: [], day: 1, mile: 0, food: 0, fuel: 0, batt: 0, cash: 150, morale: 80, log: {}, rp: 0, msg: '' };
    save(); render();
  }

  function start() {
    if (!ui) build();
    const S = J().S;
    st = S.rf && S.rf.phase && S.rf.phase !== 'end' ? S.rf : null;
    J().setPaused(true);
    ui.hidden = false;
    if (!st) newTrip(); else { if (st.phase === 'log') st.phase = 'river'; render(); }
    sceneLoop();
  }
  function close() { ui.hidden = true; $('#rfSnap').hidden = true; busy = false; if (st) save(); J().setPaused(false); J().updHUD(); }

  window.RF = { start, close };
})();
