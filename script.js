/* دكان الاريزو: الصفحة الرئيسية. المنتجات والسلة في shop.js، فريمات الفيلم في images/film، وفريمات لف العربية في images/orbit */
'use strict';

/* ===== اختار القطعة من على العربية =====
   العربية هنا 61 فريم حقيقي (images/orbit) لنص لفة: 0 = من قدام، 30 = من الجنب، 60 = من ورا.
   النص التاني هو نفس الفريمات معكوسة، فاللفة الكاملة 120 خطوة، كل خطوة 3 درجات.
   كل نقطة: [اسمها، القسم، الفريم اللي بتبان فيه أحسن، [بتظهر من، لحد]،
   [رقم أول نقطة، وبعدها مكانها [من الشمال %, من فوق %] كل 5 فريمات]، المنتجات اللي تيجي الأول في صفحة القسم]. */
const HALF = 60, TURN = HALF * 2, HOME = 12;
const PARTS = {
  // تحت الكبوت
  oil: ['زيت المحرك', 'زيوت', 8, [0, 37], [0, [50, 43], [44.5, 43], [36.7, 42], [31, 40.5], [24.5, 39.5], [24.5, 38.8], [23, 40], [20, 40], [17, 40]]],
  filters: ['فلاتر', 'فلاتر', 8, [0, 22], [0, [57, 41.5], [54, 41], [47, 40.5], [39.5, 40.5], [36, 40], [28, 40.5]]],
  plugs: ['بوجيهات وبطارية', 'كهرباء', 6, [0, 17], [0, [41, 40], [36, 40], [30, 41], [23, 42.5], [16, 43]], 'plugs,battery'],
  // الوش
  head: ['فوانيس أمامية', 'فوانيس وبودي', 13, [3, 37], [0, [66, 45.5], [63.5, 46], [54.5, 46], [42, 47], [31, 46.5], [20.5, 46.5], [14, 47.5], [11, 46.5], [10, 45]], 'head-led,head-pair,head-plus'],
  bulbs: ['لمبات الكشافات', 'كهرباء', 4, [0, 13], [0, [34, 45.5], [30.5, 46], [23.5, 46.5], [17.5, 47.5]], 'osram-h7,osram-night'],
  grille: ['شبكة أمامية', 'فوانيس وبودي', 6, [0, 20], [0, [50, 50], [44.5, 50.5], [35, 50.5], [24, 50.5], [15, 50.5]], 'grille'],
  bumper: ['اكصدام أمامي', 'فوانيس وبودي', 12, [0, 33], [0, [63, 55], [59, 55], [51, 55.5], [42, 55.5], [29, 56], [18, 55], [12, 54], [9.5, 54]], 'bumper-front,bumper-gx'],
  fluids: ['مياه رادياتير وزيت فتيس', 'سوائل', 6, [0, 18], [0, [50, 65.5], [45, 65.5], [35, 66], [24, 65.5], [16, 64.5]]],
  // الزجاج والمقصورة
  wipers: ['مساحات', 'إكسسوارات', 8, [0, 20], [0, [60, 34.5], [61, 34.5], [57, 35.3], [53, 35.5], [43, 36.5]], 'wipers'],
  vent: ['فواحات', 'فواحات', 6, [0, 23], [0, [50, 23.5], [52, 23.5], [52, 24], [50.5, 25.5], [47, 27], [43, 28.5]]],
  screen: ['شاشة أندرويد', 'شاشات', 8, [0, 20], [0, [50, 32], [49, 32.5], [48, 32.5], [43, 32], [37, 30.5]], 'screen-tesla,screen-9,fascia,screen-port'],
  ambient: ['أمبينت لايت', 'شاشات', 25, [10, 47], [5, [69, 29], [67, 27], [63, 28], [59.5, 29], [54, 29.5], [48, 30], [42, 30], [33, 30], [30, 29.5], [30, 29]], 'ambient-18,ambient-app'],
  holder: ['دواسات وإكسسوارات', 'إكسسوارات', 23, [12, 50], [10, [72, 28], [73, 28], [72, 28.5], [66, 29], [61, 29.5], [54, 29.5], [45.5, 28], [39.5, 27], [35.5, 25.5]]],
  // الجنب
  mirror: ['مرايات', 'فوانيس وبودي', 16, [0, 60], [0, [69, 33], [71, 33.5], [67.7, 35], [61.5, 35], [53, 34.5], [43, 35], [34.5, 36], [28, 36.5], [22.5, 35.5], [21, 35], [22.5, 34], [26, 33], [29, 32]], 'mirror,mirror-heat,mirror-elec'],
  pads: ['فرامل', 'فرامل', 22, [8, 47], [5, [69.5, 65], [62.5, 64], [53, 65], [42, 65], [30.5, 65], [23, 64.5], [17.7, 62.5], [15.3, 60], [17, 59], [23, 59]]],
  skirts: ['عتب جانبي', 'فوانيس وبودي', 25, [10, 50], [10, [70, 64.5], [67, 66.5], [62, 67.3], [54.5, 68], [48, 67.7], [43, 67.8], [35, 67.5], [31, 66], [29.5, 65]], 'skirts,sill'],
  // الضهر
  body: ['فوانيس خلفية', 'فوانيس وبودي', 45, [15, 60], [15, [83.5, 40], [87, 40.5], [90, 40.5], [89, 41], [86, 40], [74, 40], [60, 39.5], [47.5, 41], [38, 41], [34, 40]], 'tail'],
  bumperRear: ['اكصدام خلفي', 'فوانيس وبودي', 48, [24, 60], [20, [87.5, 53], [88, 53], [88, 54], [85, 54.5], [79, 55], [70, 55], [61, 56], [53, 56], [50, 56]], 'bumper-rear,bumper-rear24'],
  diffuser: ['دفيوزر', 'فوانيس وبودي', 50, [32, 60], [30, [91, 61], [87, 64], [83.5, 62.5], [74, 64], [62, 65], [52, 65.5], [50, 65]], 'diffuser,corners'],
  fog: ['شبورة خلفية', 'فوانيس وبودي', 50, [40, 60], [35, [87, 64], [75, 63.5], [62, 64.5], [49.5, 64.5], [40, 64.5], [34.5, 64.5]], 'fog-rear']
};
const ROWS = ['oil', 'plugs', 'pads', 'vent', 'holder', 'body'];  // الأقسام اللي في الليستة جنب العربية
const LAMPS = [                                          // الكشاف القريب، البعيد، الفانوس القريب، البعيد
  [[0, 37], PARTS.head[4]],
  [[0, 13], PARTS.bulbs[4]],
  [[17, 60], PARTS.body[4]],
  [[41, 60], [40, [88.5, 39.5], [83, 39.5], [77, 40.5], [71.5, 40.5], [66, 40]]]
];
const wrap = k => ((k % TURN) + TURN) % TURN;
const half = k => { const p = wrap(k); return p > HALF ? [TURN - p, true] : [p, false]; }; // [فريم، معكوس؟]
function spotAt([start, ...pts], k) {                    // مكان النقطة على منحنى ناعم
  const [m, flip] = half(k), u = clamp((m - start) / 5, 0, pts.length - 1), i = Math.min(u | 0, pts.length - 2), t = u - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map(n => pts[clamp(i + n, 0, pts.length - 1)]);
  const [x, y] = [0, 1].map(n => b[n] + t / 2 * (c[n] - a[n] + t * (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n] + t * (3 * (b[n] - c[n]) + d[n] - a[n]))));
  return [flip ? 100 - x : x, y];
}
const seen = ([from, to], k) => { const m = half(k)[0]; return m >= from && m <= to; };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const stage = $('#stage'), partsList = $('#partsList');
let openId = null, showPart = () => { };
// السهم في الليستة بيفتح القسم كله، وزرار النقطة بيفتحه والقطعة بتاعتها في الأول
const rowPage = id => pageOf(PARTS[id][1]);
const dotPage = id => rowPage(id) + (PARTS[id][5] ? '&p=' + PARTS[id][5] : '');
const inShop = id => { const cat = PARTS[id][1]; return shown({ cat }) && (id === 'oil' ? OILS.length : inCat(cat).length); }; // القسم شغال وفيه منتجات؟
partsList.innerHTML = ROWS.filter(inShop).map(id => {
  const oil = id === 'oil', cat = PARTS[id][1], items = inCat(cat), c = CATS.find(c => c.cat === cat);
  const img = oil ? 'images/castrol-edge-5w30.webp' : items[0].img, sub = oil ? `${OILS.length} نوع من ${BRANDS.length} شركات` : c.text;
  return `<li data-spot="${id}"><button class="part" aria-pressed="false"><img src="${img}" alt="" loading="lazy"><b>${c.title}</b><span>${sub}</span></button><a class="add" href="${rowPage(id)}" aria-label="افتح صفحة ${c.title}">${icon('next')}</a></li>`;
}).join('');
function openPart(id) {
  openId = id;
  $$('li', partsList).forEach(l => { const on = !!id && PARTS[l.dataset.spot][1] === PARTS[id][1]; l.classList.toggle('on', on); $('.part', l).setAttribute('aria-pressed', on); });
  $$('.dot', stage).forEach(d => d.setAttribute('aria-pressed', d.dataset.spot === id));
  const pick = $('#pick');                               // زرار فتح الصفحة. مكانه ثابت تحت العربية، عشان ميجيش تحت الماوس وهي بتقرّب
  pick.hidden = !id;
  if (id) { pick.href = dotPage(id); $('b', pick).textContent = PARTS[id][0]; }
}
// الدوسة بتعلّم على القطعة والعربية تقرّب عليها. الصفحة بتتفتح من الزرار بس
partsList.onclick = e => { const b = e.target.closest('.part'); if (b) { const id = b.parentNode.dataset.spot; openPart(id); showPart(id); } };

function startCar() {
  const car = $('#car'), cv = $('#orbit'), cx = cv.getContext('2d'), dots = $('#dots'), beams = $('#beams'), rail = $('#railDot');
  const frames = [];
  let pos = calm ? HOME : 46, target = HOME, vel = 0, raf = 0, drawn = null, flipped = false, dragging = false, lastX = 0, lastT = 0, flick = 0;
  dots.innerHTML = Object.entries(PARTS).filter(([id]) => inShop(id)).map(([id, [name]], n) =>
    `<button class="dot" style="--n:${n}" data-spot="${id}" aria-pressed="${id === openId}"><i>${icon('plus')}</i><span>${name}</span></button>`).join('');

  function render() {
    const [n, flip] = half(Math.round(pos)); let img = null; // أقرب فريم وصل
    for (let d = 0; d <= HALF && !img; d++) img = frames[n - d] || frames[n + d];
    if (img && (img !== drawn || flip !== flipped)) {
      drawn = img; flipped = flip;
      const w = img.naturalWidth;
      if (cv.width !== w) { cv.width = w; cv.height = img.naturalHeight; }
      cx.setTransform(flip ? -1 : 1, 0, 0, 1, flip ? w : 0, 0);
      cx.clearRect(0, 0, w, cv.height); cx.drawImage(img, 0, 0); // الفريمات شفافة، فلازم نمسح القديم
    }
    const put = (el, range, path) => { const [x, y] = spotAt(path, pos); el.style.left = x + '%'; el.style.top = y + '%'; el.style.setProperty('--x', -x + '%'); el.classList.toggle('away', !seen(range, pos)); };
    for (const b of dots.children) put(b, ...PARTS[b.dataset.spot].slice(3, 5));
    [...beams.children].forEach((b, i) => put(b, ...LAMPS[i]));
    rail.style.transform = `translateX(${(wrap(-pos) / TURN * 400).toFixed(1)}%)`;
  }
  function tick() {
    if (!dragging) {
      vel += (target - pos) * .012; vel *= .84;          // زنبرك بيوقف على الزاوية المطلوبة
      if (Math.abs(target - pos) < .02 && Math.abs(vel) < .02) { pos = target; vel = 0; render(); raf = 0; return; }
      pos += vel;
    }
    render(); raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const go = to => { target = to; if (calm) { pos = target; render(); } else wake(); };
  const turn = d => { zoom(null); go((d > 0 ? Math.ceil(target / 15) - 1 : Math.floor(target / 15) + 1) * 15); }; // 45 درجة
  const nearest = m => [m, -m].map(k => pos + wrap(k - pos + HALF) - HALF).sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos))[0]; // أقصر لفة، من أي جنب
  function zoom(id, at) {                                  // قرّب على القطعة
    car.classList.toggle('zoom', !!id); car.style.setProperty('--z', id ? 1.55 : 1);
    if (!id) return car.style.transform = '';
    const [x, y] = spotAt(PARTS[id][4], at);
    car.style.transform = `translate(${((50 - x) * 1.05).toFixed(1)}%,${((50 - y) * 1.05).toFixed(1)}%) scale(1.55)`;
  }
  showPart = id => { if (!id) return zoom(null); const at = Math.round(nearest(PARTS[id][2])); zoom(id, at); go(at); };
  if (openId) showPart(openId);

  stage.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('.dot,.pick,.spin')) return;
    dragging = true; lastX = e.clientX; lastT = e.timeStamp; flick = 0;
    stage.classList.add('drag'); stage.setPointerCapture(e.pointerId); wake();
  });
  stage.addEventListener('pointermove', e => {
    if (!dragging) return;
    const step = (e.clientX - lastX) / car.clientWidth * 54; // عرض العربية = 160 درجة تقريبًا
    if (step && car.classList.contains('zoom')) zoom(null);
    pos -= step; flick = step / Math.max(e.timeStamp - lastT, 1) * 16;
    lastX = e.clientX; lastT = e.timeStamp;
  });
  const drop = e => {
    if (!dragging) return;
    dragging = false; stage.classList.remove('drag');
    if (e.timeStamp - lastT > 90) flick = 0;
    vel = -clamp(flick, -1, 1); target = Math.round(pos - clamp(flick, -4, 4) * 6); wake();
  };
  stage.addEventListener('pointerup', drop);
  stage.addEventListener('pointercancel', drop);
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { turn(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { turn(1); e.preventDefault(); }
  });
  $$('[data-turn]').forEach(b => b.onclick = () => turn(-b.dataset.turn));
  const setLights = on => beams.classList.toggle('on', on);
  // بيب بيب: كلاكس العربية، نغمتين مع بعض زي الكلاكس الحقيقي، متولّد من غير ملف صوت
  let audio = null;
  function beep() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio ||= new AC(); audio.resume();
    const start = audio.currentTime + .03;
    for (const t of [start, start + .25]) {
      const vol = audio.createGain(), body = audio.createBiquadFilter(), top = audio.createBiquadFilter();
      body.type = 'peaking'; body.frequency.value = 1900; body.Q.value = .9; body.gain.value = 9; // رنّة بوق الكلاكس
      top.type = 'lowpass'; top.frequency.value = 4200;
      vol.gain.setValueAtTime(0, t); vol.gain.linearRampToValueAtTime(.13, t + .012);
      vol.gain.setValueAtTime(.13, t + .13); vol.gain.linearRampToValueAtTime(0, t + .17);
      body.connect(top).connect(vol).connect(audio.destination);
      for (const hz of [415, 418, 520, 523]) {           // نغمة واطية وعالية، وكل واحدة معاها رعشة خفيفة
        const osc = audio.createOscillator();
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(hz * .96, t); osc.frequency.linearRampToValueAtTime(hz, t + .025);
        osc.connect(body); osc.start(t); osc.stop(t + .19);
      }
    }
  }
  $('#lights').onclick = e => { beep(); const on = !beams.classList.contains('on'); setLights(on); e.currentTarget.setAttribute('aria-pressed', on); };
  dots.onclick = e => { const b = e.target.closest('.dot'); if (b) { const id = b.dataset.spot === openId ? null : b.dataset.spot; openPart(id); showPart(id); } };

  const dir = `images/orbit/${stage.clientWidth * Math.min(devicePixelRatio || 1, 2) > 1000 ? 'lg' : 'sm'}/`;
  const load = k => { const im = new Image(); im.src = dir + String(k).padStart(2, '0') + '.webp'; return im.decode().then(() => { frames[k] = im; if (!raf) render(); }, () => { }); };
  const all = [...Array(HALF + 1).keys()], first = all.filter(k => k % 6 === 0);
  render();
  Promise.all(first.map(load)).then(() => all.filter(k => k % 6).forEach(load));

  // دخول العربية أول ما الزبون يوصلها
  if (calm) return stage.classList.remove('wait');
  new IntersectionObserver((es, o) => { const e = es.at(-1);
    if (!e.isIntersecting) return; o.disconnect();
    stage.classList.remove('wait');
    stage.animate([{ transform: 'translateX(-6%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1200, easing: 'cubic-bezier(.16,1,.3,1)' });
    wake();
    [1500, 1660, 1820, 1980].forEach((t, i) => setTimeout(() => setLights(!(i % 2)), t)); // غمزة كشافات
  }, { threshold: .35 }).observe(stage);
}
stage.classList.add('wait');
new IntersectionObserver((es, o) => { const e = es.at(-1); if (e.isIntersecting) { o.disconnect(); startCar(); } }, { rootMargin: '1400px 0px' }).observe(stage);

/* ===== مربعات الأقسام: التسعة الأساسيين في index.html، والتعديلات والجديد من اللوحة ===== */
{
  const box = $('#cats');
  for (const c of CATS) {
    let t = $(`.tile[href="${pageOf(c.cat)}"]`, box);
    if (c.off) { t?.remove(); continue; }
    if (!t) {
      box.insertAdjacentHTML('beforeend', `<a class="tile reveal" href="${pageOf(c.cat)}"><img alt="" loading="lazy"><span></span></a>`);
      t = box.lastElementChild; $('img', t).src = c.img || inCat(c.cat)[0]?.img || 'images/bg-parts.webp';
    }
    if (c.added || EDITS.cats[c.slug]) { $('span', t).textContent = c.title; if (c.img) $('img', t).src = c.img; }
  }
  // آخر مربع بياخد المساحة الفاضية في صفه: 5 أعمدة، أو 4، أو 2 على حسب الشاشة
  const n = $$('.tile:not(.big)', box).length, last = box.lastElementChild, fill = (n, k) => n % k ? k + 1 - n % k : 1;
  if (last) { last.style.setProperty('--s5', !$('.big', box) ? fill(n, 5) : n > 8 ? fill(n - 8, 5) : fill(n, 4)); last.style.setProperty('--s4', fill(n, 4)); last.style.setProperty('--s2', fill(n, 2)); }
}

/* ===== المنتجات ===== */
const grid = $('#grid'), chips = $('#chips');
let cat = 'الكل';
$('#fYear').value = year;
chips.innerHTML = ['الكل', ...new Set(PRODUCTS.filter(shown).map(p => p.cat))].map(c => `<button data-c="${c}">${c}</button>`).join('');
function drawGrid() {
  $$('button', chips).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat));
  grid.innerHTML = PRODUCTS.filter(p => shown(p) && (cat === 'الكل' || p.cat === cat)).map((p, i) => `
    <article class="card enter" style="--n:${i}">
      <div class="ph"><img src="${p.img}" alt="${p.name}">${saleTag(p)}</div>
      <div class="bd"><h3>${p.name}</h3><span class="fit">${icon('check')}أريزو 5 موديل ${year}</span></div>
      <div class="buy"><strong${p.price ? '' : ' class="ask"'}>${priceOf(p)}${wasOf(p)}</strong><button data-add="${p.id}" aria-label="ضيف ${p.name} للسلة">${icon('plus')}</button></div>
    </article>`).join('');
}
const pickCat = c => { cat = c; drawGrid(); };
chips.onclick = e => { const b = e.target.closest('button'); if (b) b.dataset.c === 'زيوت' ? location.href = pageOf('زيوت') : pickCat(b.dataset.c); };
$('#finder').onsubmit = e => { e.preventDefault(); setYear($('#fYear').value); $('#askYear').value = year; askLink(); pickCat('الكل'); $('#products').scrollIntoView(); };

/* ===== عربيتك بتشتكي من إيه؟ ===== */
const faults = $('#faults'), fix = $('#fix');
for (const f of FAULTS) f.items = f.items.filter(id => shown(find(id))); // الموقوف من اللوحة ميترشحش
FAULTS.splice(0, FAULTS.length, ...FAULTS.filter(f => f.items.length));
faults.innerHTML = FAULTS.map(f => `<button type="button">${f.name}</button>`).join('');
function showFault(i) {
  const f = FAULTS[i], items = f.items.map(find), page = CATS.find(c => c.cat === items[0].cat);
  $$('button', faults).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  fix.innerHTML = `<div class="fix-in"><h3>${f.name}</h3><p>${f.cause}</p>${f.stop ? `<p class="stop">${f.stop}</p>` : ''}
    <ul>${items.map(p => `<li><img src="${p.img}" alt=""><div><b>${p.name}</b><span>${priceOf(p)}${wasOf(p)}</span></div><button class="add" data-add="${p.id}" aria-label="ضيف ${p.name} للسلة">${icon('plus')}</button></li>`).join('')}</ul>
    <a href="${pageOf(page.cat)}">كل منتجات ${page.title}${icon('next')}</a></div>`;
}
faults.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  showFault([...faults.children].indexOf(b));
  // على الموبايل النتيجة تحت الأزرار: وريهاله لو مش باينة
  if (fix.getBoundingClientRect().top > innerHeight * .7) fix.scrollIntoView({ block: 'center' });
};

/* ===== صوّر القطعة ===== */
const SHOTS = [['air', 'فلتر هواء'], ['mirror', 'مراية جنب'], ['oilf', 'فلتر زيت'], ['tail', 'فانوس خلفي'], ['pads', 'تيل فرامل']];
const finder = $('#shot'); let shot = 0, shotTimer = 0;
finder.insertAdjacentHTML('afterbegin', SHOTS.map(([id]) => `<img src="${find(id).img}" alt="" loading="lazy">`).join(''));
function showShot(n) {
  shot = n; const tag = $('b', finder);
  $$('img', finder).forEach((im, i) => im.classList.toggle('on', i === n));
  finder.classList.remove('found'); tag.textContent = 'إيه دي؟';
  clearTimeout(shotTimer);
  shotTimer = setTimeout(() => {
    finder.classList.add('found'); tag.textContent = SHOTS[n][1];
    if (!calm) shotTimer = setTimeout(() => showShot((n + 1) % SHOTS.length), 2000);
  }, calm ? 0 : 1300);
}
showShot(0); clearTimeout(shotTimer);
new IntersectionObserver(es => { if (es.at(-1).isIntersecting) showShot(shot); else clearTimeout(shotTimer); }, { threshold: .2 }).observe(finder);
const askLink = () => { $('#askSend').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`عايز أعرف القطعة دي وسعرها. عربيتي أريزو 5 موديل ${year}${$('#askWhat').value.trim() ? '، والقطعة من: ' + $('#askWhat').value.trim() : ''}. الصورة مع الرسالة.`)}`; };
$('#askYear').innerHTML = $('#fYear').innerHTML; $('#askYear').value = year;
$('#askYear').onchange = e => { setYear(e.target.value); $('#fYear').value = year; askLink(); drawGrid(); };
$('#askWhat').oninput = askLink;

/* ===== السكرول ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));
$$('.tile').forEach((t, i) => t.style.setProperty('--d', i * .08 + 's'));

const eq = $('#equation');
{ // أسعار الطقم من shop.js
  const oil = KIT.liters * KIT.liter, f = find('oilf').price, a = find('air').price;
  $('#kitOil').textContent = `${KIT.liters} عبوات 1 لتر، ${money(oil)}`; $('#kitFilter').textContent = money(f); $('#kitAir').textContent = money(a);
  $('#kitPrice').textContent = KIT.price.toLocaleString('en-US'); $('#kitWas').textContent = `بدل ${money(oil + f + a)} لو اشتريتهم لوحدهم`;
}
let queued = false;
function onScroll() {
  queued = false;
  top_.classList.toggle('solid', scrollY > 60);
  if (calm) return;
  const vh = innerHeight, r = eq.getBoundingClientRect();
  if (r.top < vh * 1.2 && r.bottom > -200) {
    const p = smooth(0, 1, (vh * .98 - r.top) / (vh * .5));
    eq.style.setProperty('--p', p.toFixed(3));
    $('#kitPrice').textContent = Math.round(KIT.price * p).toLocaleString('en-US');
  }
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

// حالة الفيلم. end: واقف على آخره (أو رايح له). go: شغّله لآخره أو رجّعه لأوله. playing: شغال دلوقتي؟
const hero = { end: true, back: false, go() { }, playing: () => false };

/* ===== الفيلم =====
   فريمات فيديو العربية (images/film، 16 فريم في الثانية): a المقدمة، b التفكيك، c اللفة الأخيرة.
   التجميع هو نفس فريمات التفكيك بالعكس. المقدمة بتشتغل لوحدها أول ما الصفحة تفتح،
   وسكرول واحد لتحت بيشغّل الباقي لآخره، وسكرول واحد لفوق بيرجّعه بالعكس.
   لو الزبون مقلل الحركة في جهازه، بتظهر صورة ثابتة للعربية وهي مفكوكة. */
if (!calm) {
  const A = 42, B = 48, C = 48, HOLD = 14, INTRO = 40;   // INTRO: آخر فريم في المقدمة، وعنده بيستنى السكرول
  const SPEED = 42, ACC = 60;                            // سرعة الفيلم بعد السكرول (فريم في الثانية)، وبيزود ويهدي بنعومة
  const run = (k, n) => Array.from({ length: n }, (_, i) => k + String(i).padStart(2, '0'));
  const a = run('a', A), b = run('b', B), c = run('c', C);
  const SEQ = [...a, ...b, ...Array(HOLD).fill(b[B - 1]), ...[...b].reverse(), ...c], LAST = SEQ.length - 1;
  const OPEN = [A + B * .55, A + B + HOLD + B * .45], DONE = A + B * 2 + HOLD - 4;
  const film = $('#film'), fc = $('#filmCanvas'), fx = fc.getContext('2d'), lines = [...$('.film-copy').children], hint = $('.film-hint'), word = $('.film-word');
  const dir = `images/film/${innerWidth * Math.min(devicePixelRatio || 1, 2) > 1000 ? 'lg' : 'sm'}/`;
  const got = {}; let at = 0, goal = INTRO, speed = 0, filmRaf = 0, filmT = 0, drawn = null, began = 0, wordEnd = 0, ready = false, asked = 0;
  const intro = () => goal === INTRO && at < INTRO;
  film.classList.add('live');
  function draw() {
    const n = Math.round(at), w = fc.width, h = fc.height, front = n < A;
    const line = front ? 0 : n > OPEN[0] && n < OPEN[1] ? 1 : n > DONE ? 2 : -1;
    lines.forEach((l, i) => l.classList.toggle('on', i === line));
    if (n > A) hint.firstChild.data = 'كمّل لتحت'; else hint.firstChild.data = 'انزل وفكّها';
    hint.classList.toggle('on', n >= INTRO - 6 && n <= INTRO + 1 || n === LAST);
    let img = null;                                      // أقرب فريم وصل من نفس اللقطة
    for (let d = 0; d <= LAST && !img; d++) for (const i of [n - d, n + d]) if (!img && i >= 0 && i <= LAST && (i < A) === front) img = got[SEQ[i]];
    if (!img || !w || img === drawn) return;
    drawn = img;
    const iw = img.naturalWidth, ih = img.naturalHeight, fit = w / iw, cover = Math.max(fit, h / ih);
    const side = front && w > h;                         // على الشاشة العريضة: العربية أصغر ومسنودة يمين، عشان الاسم يبان وراها
    const s = side ? cover * .76 : Math.min(cover, fit * (front ? 1.5 : 1.08)); // على الموبايل: المقدمة أقرب، والتفكيك بعرض الشاشة
    const dw = iw * s, dh = ih * s, x = side ? w - dw : (w - dw) * (front ? .6 : .5), y = side ? h - dh : (h - dh) / 2;
    // الاسم بينزل لحد ما سقف العربية يغطي طرف الحروف
    const roof = front ? 0 : (y + dh * (n > DONE + 16 ? .37 : .335)) / h * fc.clientHeight;
    word.style.transform = `translateY(${Math.max(0, roof - wordEnd).toFixed()}px)`; word.classList.add('on');
    fx.clearRect(0, 0, w, h); fx.drawImage(img, x, y, dw, dh);
    if (side) {                                          // ندوّب حرف الأرضية الشمال
      const g = fx.createLinearGradient(x, 0, x + dw * .2, 0);
      g.addColorStop(0, '#0000'); g.addColorStop(1, '#000');
      fx.globalCompositeOperation = 'destination-in'; fx.fillStyle = g; fx.fillRect(0, 0, w, h); fx.globalCompositeOperation = 'source-over';
    } else if (dh < h - 1) {                                    // ندوّب حرف الصورة في الخلفية
      const g = fx.createLinearGradient(0, y, 0, y + dh);
      g.addColorStop(.86, '#000'); g.addColorStop(1, '#0000');
      fx.globalCompositeOperation = 'destination-in'; fx.fillStyle = g; fx.fillRect(0, 0, w, h); fx.globalCompositeOperation = 'source-over';
    }
  }
  function play(t) {
    const dt = clamp(t - filmT, 0, 64) / 1000; filmT = t; filmRaf = 0;
    if (intro()) { if (began) at = Math.min(INTRO, at + dt * 16); }
    else if (goal === LAST && !ready && t - asked < 2500) { }  // الفريمات لسه بتنزل: استنى شوية قبل ما نبدأ
    else if (at !== goal) {
      const left = goal - at, most = Math.min(SPEED, Math.sqrt(2 * ACC * Math.abs(left)) + 3);
      speed += clamp(Math.sign(left) * most - speed, -ACC * dt * 1.5, ACC * dt * 1.5);
      at += speed * dt;
      if (Math.abs(goal - at) < .4 || (goal - at) * left < 0 || at > LAST) { at = goal; speed = 0; }
    }
    draw();
    if (at !== goal && (began || goal === LAST)) filmRaf = requestAnimationFrame(play);
  }
  const kick = () => { if (!filmRaf) { filmT = performance.now(); filmRaf = requestAnimationFrame(play); } };
  hero.end = false; hero.back = true;
  hero.playing = () => at !== goal && !intro();
  hero.go = (end, skip) => {
    hero.end = end; goal = end ? LAST : INTRO; asked = performance.now();
    if (skip) { at = goal; speed = 0; }
    kick();
  };
  const load = k => new Promise(done => {
    const im = new Image(), end = ok => { if (ok) { got[k] = im; kick(); } done(); };
    im.src = dir + k + '.webp'; im.decode().then(() => end(true), () => end(false));
  });
  new ResizeObserver(() => {
    const k = Math.min(devicePixelRatio || 1, 2);
    wordEnd = word.offsetTop + word.offsetHeight - parseFloat(getComputedStyle(word).fontSize) * .27;
    fc.width = fc.clientWidth * k; fc.height = fc.clientHeight * k; drawn = null; kick();
  }).observe(fc);
  // المقدمة الأول عشان تشتغل بسرعة، وبعدها فريم من كل 6، وبعدين الباقي
  (async () => {
    await load(a[0]);
    await Promise.all(a.slice(1).map(load)); began = performance.now(); kick();
    const rest = [...b, ...c], first = rest.filter((_, i) => i % 6 === 0);
    await Promise.all(first.map(load)); ready = true;
    rest.filter(k => !first.includes(k)).forEach(load);
  })();
}

/* ===== السكرول في أول الصفحة =====
   1) الهيرو: سكرول لتحت بيشغّل الفيلم لوحده لآخره والصفحة واقفة، وسكرول لفوق بيرجّعه بالعكس.
   2) الفيلم خلص: سكرول تاني لتحت بينقل لقسم العربية بنعومة، وبيقف عنده لحظة، وبعدها السكرول عادي.
   وانت طالع: من قسم العربية لآخر الفيلم، وبعدها سكرول تاني يرجّعه. لينكات القايمة مبتقفش. */
{
  const film = $('#film'), parts = $('#parts'), root = document.documentElement, now = () => performance.now();
  const px = (el, k) => parseFloat(getComputedStyle(el)[k]) || 0;
  const heroAt = () => film.getBoundingClientRect().top + scrollY;
  const carAt = () => parts.getBoundingClientRect().top + scrollY - px(parts, 'scrollMarginTop') - px(root, 'scrollPaddingTop');
  const jump = y => scrollTo({ top: y, behavior: 'instant' });
  let raf = 0, rest = 0, wait = 0, onHero = false, wheelAt = -1e9, aim = 0;          // حركة الانتقال والوقفة
  let finger = false, mine = false, touchAt = -1e9, startX = 0, startY = 0, from = 0, settle = 0;

  const atHero = () => scrollY <= heroAt() + 2;
  const halt = up => { rest = now(); onHero = up; wait = up ? 350 : 500; };
  function busy() {
    if (raf) return true;
    if (hero.playing() && atHero()) { halt(true); return true; }
    if (!rest) return false;
    const t = now() - rest;
    if (t > 2400 || t > wait && now() - wheelAt > 140) rest = 0;
    return rest > 0;
  }
  function glide(toHero) {
    const y0 = scrollY, d = (toHero ? heroAt() : carAt()) - y0;
    cancelAnimationFrame(raf); raf = 0;
    if (calm || Math.abs(d) < 2) { jump(y0 + d); return halt(toHero); }
    const t0 = now(), ms = clamp(Math.abs(d) * 1.1, 400, 950);
    const step = () => {
      const t = Math.min((now() - t0) / ms, 1);
      jump(y0 + d * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
      if (t < 1) raf = requestAnimationFrame(step); else { raf = 0; halt(toHero); }
    };
    raf = requestAnimationFrame(step);
  }
  // الحركة دي بتشغّل الفيلم؟ لتحت وهو في أوله، أو لفوق وهو في آخره. لو شغال، العكس بيلف اتجاهه
  function rollFilm(dir) {
    if (raf || !hero.back || !atHero() || dir > 0 === hero.end) return false;
    hero.go(dir > 0); halt(true); return true;
  }
  // الحركة دي هتعدي على محطة؟ بترجّع true للهيرو، false لقسم العربية، null لو السكرول عادي
  function next(dir, y, to) {
    const a = heroAt(), b = carAt();
    if (dir > 0 && y < b - 2) return false;
    if (dir < 0 && y > a + 2) return y > b + 2 ? (to <= b ? false : null) : true;
    return null;
  }

  addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY || drawer.classList.contains('open')) return;
    const dir = Math.sign(e.deltaY), on = busy(), fresh = now() - wheelAt > 200; wheelAt = now();
    if (on) { if (fresh && hero.playing()) rollFilm(dir); return e.preventDefault(); }
    if (rollFilm(dir)) return e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
    aim = (fresh ? scrollY : aim) + d;
    const to = next(dir, scrollY, aim);
    if (to !== null) { e.preventDefault(); aim = scrollY; glide(to); }
  }, { passive: false });

  addEventListener('touchstart', e => {
    finger = true; mine = false; from = scrollY; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
  }, { passive: true });
  addEventListener('touchmove', e => {
    touchAt = now();
    if (e.touches.length > 1 || drawer.classList.contains('open')) return;
    if (!mine) {
      const dx = e.touches[0].clientX - startX, dy = startY - e.touches[0].clientY, on = busy();
      if (Math.abs(dy) < 4 || Math.abs(dy) < Math.abs(dx)) { if (on && e.cancelable) e.preventDefault(); return; }
      if (on) { mine = true; if (hero.playing()) rollFilm(Math.sign(dy)); }
      else {
        if (!e.cancelable) return;
        if (rollFilm(Math.sign(dy))) mine = true;
        else {
          const to = next(Math.sign(dy), scrollY, scrollY);
          if (to === null) return;
          mine = true; glide(to);
        }
      }
    }
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const lift = () => {
    finger = false; if (mine || raf) return;
    const y = scrollY, a = heroAt(), b = carAt();
    if (now() - touchAt > 3000) return;
    if (from > b + 2 && y < b - 2) glide(from < b + 60 && b - y > (b - a) * .3); // الصباع عدّى قسم العربية: ارجع له، إلا لو كان واقف عنده أصلاً
    else if (y > a + 2 && y < b - 2) glide(y - a < b - y);
  };
  addEventListener('touchend', lift); addEventListener('touchcancel', lift);
  addEventListener('scroll', () => {
    const y = scrollY, a = heroAt(), b = carAt();
    // الصفحة نزلت من غير ما الفيلم يشتغل (لينك، أو شريط السكرول، أو رجوع لنص الصفحة): خليه على آخره
    if (!hero.end && y > a + 2) hero.go(true, y > a + innerHeight * .8);
    if (raf || finger || now() - touchAt > 3000) return;  // من هنا: اندفاع السكرول بعد ما الصباع يتشال
    clearTimeout(settle);                                // لو السكرول هدي في النص بين المحطتين، كمّل للأقرب
    settle = setTimeout(() => { const y = scrollY, a = heroAt(), b = carAt(); if (!finger && !raf && y > a + 2 && y < b - 2) glide(y - a < b - y); }, 160);
    if (rest) { if (Math.abs(y - (onHero ? a : b)) > 1 && busy()) jump(onHero ? a : b); return; }
    // المقارنة بمكان بداية السحبة، عشان لو الصباع اتشال عند المحطة بالظبط متفوتش
    if (from > b + 2 && y < b) { jump(from = b); halt(false); }
  }, { passive: true });

  const free = () => { clearTimeout(settle); cancelAnimationFrame(raf); raf = rest = 0; touchAt = -1e9; };
  addEventListener('click', free, true); addEventListener('keydown', free, true);
  // الكيبورد: السهم و Page Down والمسافة بيشغّلوا الفيلم زي السكرول
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || drawer.classList.contains('open') || !atHero() || e.target.closest?.('input,select,textarea')) return;
    const space = e.key === ' ' && !e.target.closest?.('a,button');
    const dir = e.key === 'ArrowDown' || e.key === 'PageDown' || space && !e.shiftKey ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' || space ? -1 : 0;
    if (dir && (rollFilm(dir) || hero.playing())) e.preventDefault();
  });
}

/* ===== تشغيل ===== */
drawGrid(); drawCart(); showFault(0); askLink(); onScroll();
