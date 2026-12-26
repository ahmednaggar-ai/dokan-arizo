/* دكان الاريزو. فريمات الفيلم في images/film، وفريمات لف العربية في images/orbit */
'use strict';

/* ===== إعدادات تعدلها ===== */
// رقم واتساب المحل بالصيغة الدولية من غير + (مثال: 2010xxxxxxxx).
// لو سبته فاضي، واتساب هيفتح ويخلي العميل يختار يبعت لمين.
const WHATSAPP = '';

// الأسعار تجريبية
const PRODUCTS = [
  { id: 'oil', cat: 'زيوت', name: 'زيت محرك 5W-30 تخليقي 4 لتر', price: 1450, img: 'images/p-oil.webp' },
  { id: 'pads', cat: 'فرامل', name: 'طقم تيل فرامل أمامي', price: 980, img: 'images/p-brakes.webp' },
  { id: 'air', cat: 'فلاتر', name: 'فلتر هواء محرك', price: 260, img: 'images/p-air-filter.webp' },
  { id: 'plugs', cat: 'كهرباء', name: 'طقم بوجيهات 4 قطع', price: 720, img: 'images/p-plugs.webp' },
  { id: 'oilf', cat: 'فلاتر', name: 'فلتر زيت محرك', price: 190, img: 'images/p-oil-filter.webp' },
  { id: 'vent', cat: 'فواحات', name: 'فواحة فتحة التكييف', price: 120, img: 'images/p-vent.webp' },
  { id: 'mats', cat: 'إكسسوارات', name: 'طقم دواسات', price: 1100, img: 'images/p-mats.webp' },
  { id: 'holder', cat: 'إكسسوارات', name: 'حامل موبايل للتابلوه', price: 230, img: 'images/p-holder.webp' }
];
const EXTRA = [
  { id: 'kit', name: 'طقم تغيير الزيت', price: 1790, img: 'images/kit-oil.webp' }
];
const SCENTS = [
  { name: 'عود', hint: 'خشبي ودافي', text: 'ريحة خشبية تقيلة بتفضل في المقصورة، ومناسبة للشتا والمشاوير الطويلة.', c: '#C9772B' },
  { name: 'فانيليا', hint: 'حلو وهادي', text: 'ريحة حلوة وهادية من غير ما تبقى تقيلة في الزحمة.', c: '#E8C98A' },
  { name: 'ليمون', hint: 'منعش وخفيف', text: 'ريحة منعشة بتفوّق الصبح وبتغطي على ريحة الأكل والسجاير.', c: '#B9C832' },
  { name: 'قهوة', hint: 'قوي ومحمّص', text: 'ريحة بن محمّص لأصحاب المشاوير بدري.', c: '#7A4A2B' }
];
// مواعيد الصيانة بالكيلومتر: راجعها على كتيب العربية
const SERVICE = [
  { name: 'زيت المحرك وفلتر الزيت', every: 10000 },
  { name: 'فلتر الهواء والتكييف', every: 20000 },
  { name: 'البوجيهات', every: 40000 },
  { name: 'زيت الفتيس ومياه الرادياتير', every: 60000 }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => n.toLocaleString('en-US') + ' ج.م';
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ===== الهيدر ===== */
const top_ = $('#top'), nav = $('#nav'), menuBtn = $('#menuBtn');
const setMenu = on => { nav.classList.toggle('open', on); top_.classList.toggle('menu', on); menuBtn.setAttribute('aria-expanded', on); };
menuBtn.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };

/* ===== اختار القطعة من على العربية =====
   العربية هنا 61 فريم حقيقي (images/orbit) لنص لفة: 0 = من قدام، 30 = من الجنب، 60 = من ورا.
   النص التاني هو نفس الفريمات معكوسة، فاللفة الكاملة 120 خطوة، كل خطوة 3 درجات.
   كل قطعة: اسمها، والفريم اللي بتبان فيه أحسن، [بتظهر من، لحد]، [رقم أول نقطة، وبعدها مكانها [من الشمال %, من فوق %] كل 5 فريمات]. */
const HALF = 60, TURN = HALF * 2, HOME = 12;
const PARTS = {
  oil: ['زيوت', 8, [0, 37], [0, [50, 43], [44.5, 43], [36.7, 42], [31, 40.5], [24.5, 39.5], [24.5, 38.8], [23, 40], [20, 40], [17, 40]]],
  plugs: ['كهرباء', 13, [3, 37], [0, [66, 45.5], [63.5, 46], [54.5, 46], [42, 47], [31, 46.5], [20.5, 46.5], [14, 47.5], [11, 46.5], [10, 45]]],
  pads: ['فرامل', 22, [8, 47], [5, [69.5, 65], [62.5, 64], [53, 65], [42, 65], [30.5, 65], [23, 64.5], [17.7, 62.5], [15.3, 60], [17, 59], [23, 59]]],
  vent: ['فواحات', 6, [0, 26], [0, [50, 26], [50, 26], [48.5, 26.5], [45.5, 30], [40.5, 30], [38, 28.5], [36, 29.5], [31, 30]]],
  holder: ['إكسسوارات', 21, [9, 47], [5, [71, 27.5], [69, 27.5], [64, 29], [58.5, 29], [53, 29], [47, 31], [39, 31], [31, 30.5], [29.5, 30], [29, 29]]]
};
const LAMPS = [                                          // الكشاف القريب، البعيد، الفانوس القريب، البعيد
  [[0, 37], PARTS.plugs[3]],
  [[0, 13], [0, [34, 45.5], [30.5, 46], [23.5, 46.5], [17.5, 47.5]]],
  [[17, 60], [15, [83.5, 40], [87, 40.5], [90, 40.5], [89, 41], [86, 40], [74, 40], [60, 39.5], [47.5, 41], [38, 41], [34, 40]]],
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
partsList.innerHTML = Object.keys(PARTS).map(id => { const p = PRODUCTS.find(q => q.id === id); return `<li data-spot="${id}"><button class="part" aria-pressed="false"><img src="${p.img}" alt="" loading="lazy"><b>${p.name}</b><span>${money(p.price)}</span></button><button class="add" data-add="${id}" aria-label="ضيف ${p.name} للسلة">${icon('plus')}</button></li>`; }).join('');
function openPart(id) {
  openId = id;
  $$('li', partsList).forEach(l => { const on = l.dataset.spot === id; l.classList.toggle('on', on); $('.part', l).setAttribute('aria-pressed', on); });
  $$('.dot', stage).forEach(d => d.setAttribute('aria-pressed', d.dataset.spot === id));
}
partsList.onclick = e => { const b = e.target.closest('.part'); if (b) { const id = b.parentNode.dataset.spot; openPart(id); showPart(id); } };

function startCar() {
  const car = $('#car'), cv = $('#orbit'), cx = cv.getContext('2d'), dots = $('#dots'), beams = $('#beams'), rail = $('#railDot');
  const frames = [];
  let pos = calm ? HOME : 46, target = HOME, vel = 0, raf = 0, drawn = null, flipped = false, dragging = false, lastX = 0, lastT = 0, flick = 0;
  dots.innerHTML = Object.entries(PARTS).map(([id, [name]], n) =>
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
    const put = (el, range, path) => { const [x, y] = spotAt(path, pos); el.style.left = x + '%'; el.style.top = y + '%'; el.classList.toggle('away', !seen(range, pos)); };
    for (const b of dots.children) put(b, ...PARTS[b.dataset.spot].slice(2));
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
    const [x, y] = spotAt(PARTS[id][3], at);
    car.style.transform = `translate(${((50 - x) * 1.05).toFixed(1)}%,${((50 - y) * 1.05).toFixed(1)}%) scale(1.55)`;
  }
  showPart = id => { if (!id) return zoom(null); const at = Math.round(nearest(PARTS[id][1])); zoom(id, at); go(at); };
  if (openId) showPart(openId);

  stage.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('.dot,.spin')) return;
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

/* ===== المنتجات ===== */
const find = id => PRODUCTS.find(p => p.id === id) || EXTRA.find(p => p.id === id) || (id.startsWith('scent:') && { id, name: 'فواحة زجاج، ريحة ' + id.slice(6), price: 150, img: 'images/cat-fresh.webp' });
const grid = $('#grid'), chips = $('#chips');
let cat = 'الكل', year = '2022';
chips.innerHTML = ['الكل', ...new Set(PRODUCTS.map(p => p.cat))].map(c => `<button data-c="${c}">${c}</button>`).join('');
function drawGrid() {
  $$('button', chips).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat));
  grid.innerHTML = PRODUCTS.filter(p => cat === 'الكل' || p.cat === cat).map((p, i) => `
    <article class="card enter" style="--n:${i}">
      <div class="ph"><img src="${p.img}" alt="${p.name}"></div>
      <div class="bd"><h3>${p.name}</h3><span class="fit">${icon('check')}أريزو 5 موديل ${year}</span></div>
      <div class="buy"><strong>${money(p.price)}</strong><button data-add="${p.id}" aria-label="ضيف ${p.name} للسلة">${icon('plus')}</button></div>
    </article>`).join('');
}
const pickCat = c => { cat = c; drawGrid(); };
chips.onclick = e => { const b = e.target.closest('button'); if (b) pickCat(b.dataset.c); };
$$('.tile').forEach(t => t.onclick = () => { pickCat(t.dataset.cat); $('#products').scrollIntoView(); });
$('#finder').onsubmit = e => { e.preventDefault(); year = $('#fYear').value; pickCat('الكل'); $('#products').scrollIntoView(); };

/* ===== السلة ===== */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('dokan-cart')) || {}; } catch { }
for (const id in cart) if (!find(id) || !(cart[id] > 0)) delete cart[id];
const drawer = $('#drawer'), veil = $('#veil'), countEl = $('#cartCount');
function drawCart() {
  const items = Object.entries(cart), n = items.reduce((s, [, q]) => s + q, 0), total = items.reduce((s, [id, q]) => s + find(id).price * q, 0);
  countEl.textContent = n; countEl.hidden = !n;
  $('#cartList').innerHTML = items.map(([id, q]) => { const p = find(id); return `<li><img src="${p.img}" alt=""><div><b>${p.name}</b>${money(p.price)}</div><span class="qty"><button data-q="1" data-id="${id}" aria-label="زوّد">${icon('plus')}</button><span>${q}</span><button data-q="-1" data-id="${id}" aria-label="قلل">${icon('minus')}</button></span></li>`; }).join('')
    || '<li class="empty">السلة فاضية. دوس على + جنب أي قطعة عشان تضيفها.</li>';
  $('#cartFoot').hidden = !n;
  $('#cartTotal').textContent = money(total);
  const msg = 'طلب من دكان الاريزو (أريزو 5 موديل ' + year + '):\n' + items.map(([id, q]) => `${q} × ${find(id).name} = ${money(find(id).price * q)}`).join('\n') + '\nالإجمالي: ' + money(total);
  $('#checkout').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  try { localStorage.setItem('dokan-cart', JSON.stringify(cart)); } catch { }
}
function add(id, from) {
  cart[id] = (cart[id] || 0) + 1; drawCart();
  const bump = () => { countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump'); };
  if (!from || calm) return bump();
  const a = from.getBoundingClientRect(), b = $('#cartOpen').getBoundingClientRect(), img = new Image();
  img.src = find(id).img; img.className = 'fly'; img.alt = '';
  Object.assign(img.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.append(img);
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  img.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .5 - 90}px) scale(.55) rotate(-9deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: .5 }], { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)' })
    .onfinish = () => { img.remove(); bump(); };
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  const box = b.closest('.card,.parts li,.equation');
  add(b.dataset.add, box && $('img', box));
});
$('#cartList').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; cart[b.dataset.id] += +b.dataset.q; if (cart[b.dataset.id] < 1) delete cart[b.dataset.id]; drawCart(); };
const setDrawer = on => { drawer.classList.toggle('open', on); drawer.inert = !on; veil.hidden = !on; document.body.style.overflow = on ? 'hidden' : ''; (on ? $('#cartClose') : $('#cartOpen')).focus(); };
$('#cartOpen').onclick = () => { drawCart(); setDrawer(true); };
$('#cartClose').onclick = veil.onclick = () => setDrawer(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (drawer.classList.contains('open')) setDrawer(false); setMenu(false); } });

/* ===== العداد ===== */
const range = $('#kmRange'), digits = $('#digits');
digits.innerHTML = Array.from({ length: 5 }, () => `<div><i>${[...'0123456789'].map(n => `<s>${n}</s>`).join('')}</i></div>`).join('');
const reels = $$('i', digits);
function setKm(v) {
  String(v).padStart(5, '0').split('').forEach((n, i) => reels[i].style.transform = `translateY(${-n * 10}%)`);
  range.style.setProperty('--fill', (v - range.min) / (range.max - range.min) * 100 + '%');
  range.setAttribute('aria-valuetext', v.toLocaleString('en-US') + ' كيلومتر');
  $('#due').innerHTML = SERVICE.map(s => {
    const past = v % s.every, left = s.every - past;
    const now = left <= 1000 || (v >= s.every && past <= 1000);
    return `<li class="${now ? 'now' : ''}"><b>${s.name}</b>${now ? 'ميعاده جه' : 'فاضل ' + left.toLocaleString('en-US') + ' كم'}</li>`;
  }).join('');
}
let kmTouched = false;
range.oninput = () => { kmTouched = true; setKm(+range.value); };

/* ===== الفواحات ===== */
const scents = $('#scents'); let scent = SCENTS[0];
scents.innerHTML = SCENTS.map((s, i) => `<button data-i="${i}" style="--c:${s.c}">${s.name}<small>${s.hint}</small></button>`).join('');
function setScent(i) {
  scent = SCENTS[i]; $('#scentText').textContent = scent.text; $('#tint').style.setProperty('--tint', scent.c);
  $$('button', scents).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
}
scents.onclick = e => { const b = e.target.closest('button'); if (b) setScent(+b.dataset.i); };
$('#scentAdd').onclick = () => add('scent:' + scent.name);

// بخار خفيف طالع من الفواحة
const cv = $('#mist'), cx = cv.getContext('2d'); let puffs = [], mistOn = false, mistRaf = 0;
function mist() {
  if (!mistOn) { mistRaf = 0; return; }
  const w = cv.clientWidth / 2, h = cv.clientHeight / 2;
  if (cv.width !== Math.round(w) || cv.height !== Math.round(h)) { cv.width = w; cv.height = h; }
  cx.clearRect(0, 0, w, h);
  if (puffs.length < 34 && Math.random() < .3) puffs.push({ x: w * (.44 + Math.random() * .16), y: h * .72, r: 8 + Math.random() * 14, t: 0, s: Math.random() * 6.28, c: scent.c });
  puffs = puffs.filter(p => (p.t += .006) < 1);
  for (const p of puffs) {
    const x = p.x + Math.sin(p.t * 5 + p.s) * w * .05, y = p.y - p.t * h * .75, r = p.r + p.t * 60;
    const g = cx.createRadialGradient(x, y, 0, x, y, r), a = Math.round(Math.sin(p.t * Math.PI) * 60).toString(16).padStart(2, '0');
    g.addColorStop(0, p.c + a); g.addColorStop(1, p.c + '00');
    cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  mistRaf = requestAnimationFrame(mist);
}

/* ===== السكرول ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));
$$('.tile').forEach((t, i) => t.style.setProperty('--d', i * .08 + 's'));

const eq = $('#equation');
let queued = false;
function onScroll() {
  queued = false;
  top_.classList.toggle('solid', scrollY > 60);
  if (calm) return;
  const vh = innerHeight, r = eq.getBoundingClientRect();
  if (r.top < vh * 1.2 && r.bottom > -200) {
    const p = smooth(0, 1, (vh * .98 - r.top) / (vh * .5));
    eq.style.setProperty('--p', p.toFixed(3));
    $('#kitPrice').textContent = Math.round(1790 * p).toLocaleString('en-US');
  }
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

// العداد بيلف لوحده أول ما يظهر
new IntersectionObserver((es, o) => { const e = es.at(-1);
  if (!e.isIntersecting) return; o.disconnect();
  if (!kmTouched) setKm(+range.value);
}, { threshold: .35 }).observe($('.odo'));
if (!calm) new IntersectionObserver(es => { const e = es.at(-1); mistOn = e.isIntersecting; if (mistOn && !mistRaf) mist(); }).observe($('#scent'));

let filmDone = () => true;                               // الأنيميشن وصل لآخر فريم؟

/* ===== الفيلم =====
   فريمات فيديو العربية (images/film، 16 فريم في الثانية): a المقدمة، b التفكيك، c اللفة الأخيرة.
   التجميع هو نفس فريمات التفكيك بالعكس. المقدمة بتشتغل لوحدها أول ما الصفحة تفتح، والباقي مع السكرول.
   لو الزبون مقلل الحركة في جهازه، بتظهر صورة ثابتة للعربية وهي مفكوكة. */
if (!calm) {
  const A = 42, B = 48, C = 48, HOLD = 14, INTRO = 40;   // INTRO: آخر فريم بيشتغل لوحده
  const run = (k, n) => Array.from({ length: n }, (_, i) => k + String(i).padStart(2, '0'));
  const a = run('a', A), b = run('b', B), c = run('c', C);
  const SEQ = [...a, ...b, ...Array(HOLD).fill(b[B - 1]), ...[...b].reverse(), ...c], LAST = SEQ.length - 1;
  const OPEN = [A + B * .55, A + B + HOLD + B * .45], DONE = A + B * 2 + HOLD - 4;
  const film = $('#film'), fc = $('#filmCanvas'), fx = fc.getContext('2d'), lines = [...$('.film-copy').children], hint = $('.film-hint'), word = $('.film-word');
  const dir = `images/film/${innerWidth * Math.min(devicePixelRatio || 1, 2) > 1000 ? 'lg' : 'sm'}/`;
  const got = {}; let at = 0, goal = 0, floor = 0, filmRaf = 0, filmT = 0, drawn = null, began = 0, wordEnd = 0;
  film.classList.add('live');
  function draw() {
    const n = Math.round(at), w = fc.width, h = fc.height, front = n < A;
    const line = front ? 0 : n > OPEN[0] && n < OPEN[1] ? 1 : n > DONE ? 2 : -1;
    lines.forEach((l, i) => l.classList.toggle('on', i === line));
    hint.classList.toggle('on', n >= INTRO - 6 && n <= INTRO + 1);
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
    if (began && floor < INTRO) floor = Math.min(INTRO, (t - began) / 1000 * 16);
    const to = Math.max(goal, floor);
    const dt = Math.max(t - filmT, 0), most = dt * .13;   // أقصى سرعة 130 فريم في الثانية، فالسكرول السريع ميخطفش الأنيميشن
    at += clamp((to - at) * (1 - Math.exp(-dt / 85)), -most, most); filmT = t;
    if (Math.abs(to - at) < .3) at = to;
    draw(); filmRaf = at === to && !(began && floor < INTRO) ? 0 : requestAnimationFrame(play);
  }
  filmDone = () => at > LAST - 1;
  const kick = () => { if (!filmRaf) { filmT = performance.now(); filmRaf = requestAnimationFrame(play); } };
  const seek = () => {
    const r = film.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    goal = p ? INTRO + p * (LAST - INTRO) : 0; kick();
  };
  const load = k => new Promise(done => {
    const im = new Image(), end = ok => { if (ok) { got[k] = im; kick(); } done(); };
    im.src = dir + k + '.webp'; im.decode().then(() => end(true), () => end(false));
  });
  new ResizeObserver(() => {
    const k = Math.min(devicePixelRatio || 1, 2);
    wordEnd = word.offsetTop + word.offsetHeight - parseFloat(getComputedStyle(word).fontSize) * .27;
    fc.width = fc.clientWidth * k; fc.height = fc.clientHeight * k; drawn = null; seek();
  }).observe(fc);
  addEventListener('scroll', seek, { passive: true });
  // المقدمة الأول عشان تشتغل بسرعة، وبعدها فريم من كل 6، وبعدين الباقي
  (async () => {
    await load(a[0]);
    await Promise.all(a.slice(1).map(load)); began = performance.now(); kick();
    const rest = [...b, ...c], first = rest.filter((_, i) => i % 6 === 0);
    await Promise.all(first.map(load));
    rest.filter(k => !first.includes(k)).forEach(load);
  })();
}

/* ===== المحطتين =====
   1) آخر الفيلم: السكرول السريع يقف هنا لحد ما الأنيميشن يخلص.
   2) قسم العربية: سكرول تاني بينقل ليه بنعومة، وبيقف عنده لحظة، وبعدها السكرول عادي.
   وانت طالع نفس الكلام بالعكس. لينكات القايمة والكيبورد مبيقفوش. */
{
  const film = $('#film'), parts = $('#parts'), root = document.documentElement, now = () => performance.now();
  const px = (el, k) => parseFloat(getComputedStyle(el)[k]) || 0;
  const endOf = () => film.getBoundingClientRect().bottom + scrollY - innerHeight;
  const carAt = () => parts.getBoundingClientRect().top + scrollY - px(parts, 'scrollMarginTop') - px(root, 'scrollPaddingTop');
  const jump = y => scrollTo({ top: y, behavior: 'instant' });
  let raf = 0, rest = 0, wait = 0, onEnd = false, wheelAt = -1e9, aim = 0;           // حركة الانتقال والوقفة
  let finger = false, mine = false, touchAt = -1e9, startX = 0, startY = 0, from = 0;

  const halt = toEnd => { rest = now(); onEnd = toEnd; wait = toEnd ? 350 : 500; };
  function busy() {
    if (raf) return true;
    if (!rest) return false;
    const t = now() - rest;
    if (t > 2400 || t > wait && now() - wheelAt > 140 && (!onEnd || filmDone())) rest = 0;
    return rest > 0;
  }
  function glide(toEnd) {
    const y0 = scrollY, d = (toEnd ? endOf() : carAt()) - y0;
    cancelAnimationFrame(raf); raf = 0;
    if (calm || Math.abs(d) < 2) { jump(y0 + d); return halt(toEnd); }
    const t0 = now(), ms = clamp(Math.abs(d) * 1.1, 400, 950);
    const step = () => {
      const t = Math.min((now() - t0) / ms, 1);
      jump(y0 + d * (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
      if (t < 1) raf = requestAnimationFrame(step); else { raf = 0; halt(toEnd); }
    };
    raf = requestAnimationFrame(step);
  }
  // الحركة دي هتعدي على محطة؟ بترجّع true لآخر الفيلم، false لقسم العربية، null لو السكرول عادي
  function next(dir, y, to) {
    const a = endOf(), b = carAt();
    if (dir > 0 && y < b - 2) return y < a - 2 ? (to >= a ? true : null) : false;
    if (dir < 0 && y > a + 2) return y > b + 2 ? (to <= b ? false : null) : true;
    return null;
  }

  addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY || drawer.classList.contains('open')) return;
    const on = busy(), fresh = now() - wheelAt > 200; wheelAt = now();
    if (on) return e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
    aim = (fresh ? scrollY : aim) + d;
    const to = next(Math.sign(d), scrollY, aim);
    if (to !== null) { e.preventDefault(); aim = scrollY; glide(to); }
  }, { passive: false });

  addEventListener('touchstart', e => {
    finger = true; mine = false; from = scrollY; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
  }, { passive: true });
  addEventListener('touchmove', e => {
    touchAt = now();
    if (e.touches.length > 1 || drawer.classList.contains('open')) return;
    if (!mine) {
      if (busy()) mine = true;
      else {
        const dx = e.touches[0].clientX - startX, dy = startY - e.touches[0].clientY;
        if (!e.cancelable || Math.abs(dy) < 4 || Math.abs(dy) < Math.abs(dx)) return;
        const to = next(Math.sign(dy), scrollY, scrollY);
        if (to === null) return;
        mine = true; glide(to);
      }
    }
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  const lift = () => {
    finger = false; if (mine || raf) return;
    const y = scrollY, a = endOf(), b = carAt();
    if (now() - touchAt > 3000) return;
    if (from < a - 2 && y > a + 2) glide(from < a - 60 || y - a < (b - a) * .3); // الصباع عدّى آخر الفيلم: ارجع له، إلا لو كان واقف عنده أصلاً
    else if (from > b + 2 && y < b - 2) glide(from < b + 60 && b - y > (b - a) * .3);
    else if (y > a + 2 && y < b - 2) glide(y - a < b - y);
  };
  addEventListener('touchend', lift); addEventListener('touchcancel', lift);
  addEventListener('scroll', () => {                     // اندفاع السكرول بعد ما الصباع يتشال
    const y = scrollY;
    if (raf || finger || now() - touchAt > 3000) return;
    const a = endOf(), b = carAt();
    if (rest) { if (Math.abs(y - (onEnd ? a : b)) > 1 && busy()) jump(onEnd ? a : b); return; }
    // المقارنة بمكان بداية السحبة، عشان لو الصباع اتشال عند المحطة بالظبط متفوتش
    if (from < a - 2 && y > a) { jump(from = a); halt(true); }
    else if (from > b + 2 && y < b) { jump(from = b); halt(false); }
  }, { passive: true });

  const free = () => { cancelAnimationFrame(raf); raf = rest = 0; touchAt = -1e9; };
  addEventListener('click', free, true); addEventListener('keydown', free, true);
}

/* ===== تشغيل ===== */
drawGrid(); drawCart(); setScent(0); setKm(calm ? 20000 : 1000); onScroll();
