/* دكان الاريزو: المنتجات والأسعار والهيدر والسلة. مشترك بين index.html و oils.html */
'use strict';

/* ===== إعدادات تعدلها ===== */
// رقم واتساب المحل بالصيغة الدولية من غير + (مثال: 2010xxxxxxxx).
// لو سبته فاضي، واتساب هيفتح ويخلي العميل يختار يبعت لمين.
const WHATSAPP = '';

// الأسعار تجريبية
const PRODUCTS = [
  { id: 'oil', cat: 'زيوت', name: 'زيت محرك 5W-30 تخليقي 4 لتر', price: 1450, img: 'images/p-oil.webp' },
  { id: 'pads', cat: 'فرامل', name: 'طقم تيل فرامل أمامي', price: 980, img: 'images/p-brakes.webp' },
  { id: 'air', cat: 'فلاتر', name: 'فلتر هواء أريزو 5، رقم J42-1109111', price: 260, img: 'images/p-arrizo-air-filter.webp' },
  { id: 'plugs', cat: 'كهرباء', name: 'طقم بوجيهات 4 قطع', price: 720, img: 'images/p-plugs.webp' },
  { id: 'oilf', cat: 'فلاتر', name: 'فلتر زيت أريزو 5، رقم 480-1012010', price: 190, img: 'images/p-arrizo-oil-filter.webp' },
  { id: 'vent', cat: 'فواحات', name: 'فواحة فتحة التكييف', price: 120, img: 'images/p-vent.webp' },
  { id: 'mats', cat: 'إكسسوارات', name: 'طقم دواسات', price: 1100, img: 'images/p-mats.webp' },
  { id: 'holder', cat: 'إكسسوارات', name: 'حامل موبايل للتابلوه', price: 230, img: 'images/p-holder.webp' }
];
// طقم الزيت: راجع سعر اللتر وعدد اللترات وسعر الطقم
const KIT = { liters: 4, liter: 675, price: 3040 };
const EXTRA = [
  { id: 'kit', name: `طقم الزيت: ${KIT.liters} لتر كاسترول \u2066EDGE 5W-30\u2069 وفلتر زيت وفلتر هواء`, price: KIT.price, img: 'images/kit-castrol-1l.webp' }
];
// شركات الزيوت بترتيب ظهورها في صفحة الزيوت
const BRANDS = [
  { id: 'castrol', name: 'كاسترول', en: 'Castrol' },
  { id: 'shell', name: 'شل', en: 'Shell' },
  { id: 'mobil', name: 'موبيل', en: 'Mobil' },
  { id: 'total', name: 'توتال', en: 'TotalEnergies' },
  { id: 'liqui', name: 'ليكوي مولي', en: 'LIQUI MOLY' },
  { id: 'motul', name: 'موتول', en: 'Motul' }
];
// الأسعار استرشادية من تقارير السوق (سبتمبر لديسمبر 2026)، عدّلها على سعر محلك.
// sizes: أحجام العبوات باللتر وسعر كل حجم. 0 معناها "السعر على واتساب"، اكتب السعر وهيظهر لوحده.
// km: التغيير كل كام ألف كيلو. photo: حجم العبوة اللي في الصورة، ولو مش مكتوب يبقى 4.
const FULL = 'تخليقي بالكامل', SEMI = 'نصف تخليقي', MINERAL = 'معدني';
const OILS = [
  { brand: 'castrol', id: 'edge-5w30', line: 'EDGE', grade: '5W-30', type: FULL, km: 10, sizes: { 1: 675, 4: 2500 }, spec: 'API SN · ACEA A5/B5', text: 'خفيف، وبيوصل لأجزاء الموتور بسرعة وهو بارد.' },
  { brand: 'castrol', id: 'edge-5w40', line: 'EDGE', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 2420 }, spec: 'API SN/CF · ACEA A3/B4', text: 'أتقل من الـ 5W-30 والموتور سخن، ومناسب أكتر للحر.' },
  { brand: 'castrol', id: 'magnatec-10w40', line: 'MAGNATEC', grade: '10W-40', type: SEMI, km: 5, sizes: { 1: 0, 4: 0, 5: 1499 }, spec: 'API SN', text: 'معمول لزحمة المدينة، والوقوف والتشغيل كل شوية.' },
  { brand: 'castrol', id: 'gtx-20w50', line: 'GTX', grade: '20W-50', type: MINERAL, km: 5, sizes: { 4: 0 }, spec: 'API SL', text: 'للموتورات القديمة، وينفع للعربيات اللي ماشية بالغاز الطبيعي.' },
  { brand: 'castrol', id: 'gtx-high-mileage', line: 'GTX High Mileage', grade: '20W-50', type: MINERAL, km: 5, sizes: { 4: 0 }, spec: 'API SG/CD', text: 'للموتور اللي مشي مسافات طويلة.' },
  { brand: 'castrol', id: 'edge-10w60', line: 'EDGE', grade: '10W-60', type: FULL, km: 10, sizes: { 4: 0 }, spec: 'API SN · ACEA A3/B4', text: 'لموتورات الأداء العالي، مش الاختيار المعتاد لأريزو 5.' },

  { brand: 'shell', id: 'shell-ultra-5w30', line: 'Helix Ultra', grade: '5W-30', type: FULL, km: 10, sizes: { 1: 0, 4: 0 }, spec: 'API SP · ACEA A3/B4', text: 'أعلى فئة في زيوت شل هيلكس، ولزوجته خفيفة.' },
  { brand: 'shell', id: 'shell-ultra-5w40', line: 'Helix Ultra', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 2696, 5: 3089 }, spec: '', text: 'نفس فئة ألترا، بس أتقل والموتور سخن.' },
  { brand: 'shell', id: 'shell-hx8-5w40', line: 'Helix HX8', grade: '5W-40', type: FULL, km: 10, sizes: { 4: 0 }, spec: 'API SN/CF · ACEA A3/B4', text: 'تخليقي بالكامل، وفئته تحت الألترا على طول.' },
  { brand: 'shell', id: 'shell-hx5-15w50', line: 'Helix HX5', grade: '15W-50', type: MINERAL, km: 5, sizes: { 1: 0, 4: 1375 }, spec: 'API SL/CF', text: 'اختيار اقتصادي لتغيير كل 5,000 كم.' },

  { brand: 'mobil', id: 'mobil-1-5w40', line: 'Mobil 1 FS', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 2650 }, spec: '', text: 'أعلى فئة عند موبيل، ومعمول لحماية الموتور من التآكل.' },
  { brand: 'mobil', id: 'mobil-1-5w50', line: 'Mobil 1', grade: '5W-50', type: FULL, km: 10, sizes: { 4: 0 }, spec: '', text: 'لزوجة عالية للسواقة الشديدة، مش الاختيار المعتاد لأريزو 5.' },
  { brand: 'mobil', id: 'mobil-xhp-15w50', line: 'Mobil Super XHP', grade: '15W-50', type: '', km: 5, sizes: { 4: 1495 }, spec: '', text: 'لتغيير كل 5,000 كم، زي ما مكتوب على العبوة.' },
  { brand: 'mobil', id: 'mobil-special-20w50', line: 'Mobil Special', grade: '20W-50', type: '', km: 3, sizes: { 1: 0, 4: 0 }, spec: '', text: 'لتغيير كل 3,000 كم، وأنسب للموتورات القديمة.' },

  { brand: 'total', id: 'total-ineo-5w30', line: 'Quartz INEO MC3', grade: '5W-30', type: FULL, km: 10, sizes: { 1: 780, 4: 2950 }, spec: 'API SN PLUS/CF · ACEA C3', text: 'رماده قليل، فبيحافظ على دبة البيئة.', photo: 1 },
  { brand: 'total', id: 'total-9000-5w40', line: 'Quartz 9000', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 0, 5: 0 }, spec: 'API SN/CF · ACEA A3/B4', text: 'للبنزين والديزل، ولكل ظروف السواقة.', photo: 1 },
  { brand: 'total', id: 'total-7000-10w40', line: 'Quartz 7000', grade: '10W-40', type: SEMI, km: 5, sizes: { 1: 390, 4: 1415, 5: 1700 }, spec: 'API SN/CF · ACEA A3/B4', text: 'وسط بين المعدني والتخليقي بالكامل في السعر.', photo: 1 },
  { brand: 'total', id: 'total-5000-20w50', line: 'Quartz 5000', grade: '20W-50', type: MINERAL, km: 5, sizes: { 1: 297, 4: 1145 }, spec: 'API SL', text: 'زيت تقيل واقتصادي، وأنسب للموتورات القديمة.' },

  { brand: 'liqui', id: 'liqui-special-5w30', line: 'Special Tec AA', grade: '5W-30', type: FULL, km: 10, sizes: { 1: 0, 4: 0, 5: 0 }, spec: 'API SQ · ILSAC GF-7A', text: 'معمول لموتورات البنزين الآسيوية والأمريكية.' },
  { brand: 'liqui', id: 'liqui-molygen-5w40', line: 'Molygen New Generation', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 0, 5: 0 }, spec: 'API SN · ACEA A3/B4', text: 'فيه إضافة موليجن اللي بتقلل الاحتكاك.' },
  { brand: 'liqui', id: 'liqui-toptec-5w40', line: 'Top Tec 4100', grade: '5W-40', type: FULL, km: 10, sizes: { 4: 0, 5: 0 }, spec: 'API SQ · ACEA C3', text: 'رماده قليل، ومناسب للعربيات الأوروبية الحديثة.' },
  { brand: 'liqui', id: 'liqui-molygen-10w40', line: 'Molygen New Generation', grade: '10W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 0, 5: 0 }, spec: 'API SN · ACEA A3/B4', text: 'نفس إضافة موليجن بلزوجة أتقل.' },

  { brand: 'motul', id: 'motul-econergy-5w30', line: '8100 Eco-nergy', grade: '5W-30', type: FULL, km: 10, sizes: { 5: 0 }, spec: 'API SP · ACEA A5/B5', text: 'لزوجته خفيفة عشان يوفر في البنزين.', photo: 5 },
  { brand: 'motul', id: 'motul-xcess-5w40', line: '8100 X-cess gen2', grade: '5W-40', type: FULL, km: 10, sizes: { 1: 0, 4: 0, 5: 0 }, spec: 'API SP · ACEA A3/B4', text: 'للعربيات الحديثة والموتورات القوية.' },
  { brand: 'motul', id: 'motul-4100-10w40', line: '4100 SYN-nergy', grade: '10W-40', type: 'تكنولوجيا تخليقية', km: 5, sizes: { 4: 0, 5: 0 }, spec: 'API SP/CF · ACEA A3/B4', text: 'للبنزين والديزل، بتيربو أو من غير.' },
  { brand: 'motul', id: 'motul-4100-15w50', line: '4100 SYN-nergy', grade: '15W-50', type: 'تكنولوجيا تخليقية', km: 5, sizes: { 4: 0, 5: 0 }, spec: 'API SP · ACEA A3/B4', text: 'للعربيات اللي مشيت كتير، وبيقلل استهلاك الزيت.' }
].map(o => ({ ...o, photo: o.photo || 4, img: `images/${o.brand === 'castrol' ? 'castrol' : 'oil'}-${o.id}.webp` }));
// كل حجم منتج لوحده في السلة. الـ 4 لتر رقمه من غير زيادة، والباقي زي edge-5w30@1
const OIL_1L = { 'edge-5w30': 'images/castrol-edge-5w30-1l.webp' };
const oilItem = (o, l) => {
  // \u2066 و \u2069 بيثبتوا ترتيب الإنجليزي جوه الجملة العربي
  const own = l === 1 && OIL_1L[o.id];
  return { id: l === 4 ? o.id : `${o.id}@${l}`, size: l, price: o.sizes[l], cat: 'زيوت', img: own || o.img, photo: own ? 1 : o.photo, name: `زيت ${BRANDS.find(b => b.id === o.brand).name} \u2066${o.line} ${o.grade}\u2069 عبوة ${l} لتر` };
};
const OIL_ITEMS = OILS.flatMap(o => Object.keys(o.sizes).map(l => oilItem(o, +l)));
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
const ASK = 'السعر على واتساب', priceOf = p => p.price ? money(p.price) : ASK;
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ===== الهيدر ===== */
const top_ = $('#top'), nav = $('#nav'), menuBtn = $('#menuBtn');
const setMenu = on => { nav.classList.toggle('open', on); top_.classList.toggle('menu', on); menuBtn.setAttribute('aria-expanded', on); };
menuBtn.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };

/* ===== موديل العربية ===== */
const find = id => PRODUCTS.find(p => p.id === id) || OIL_ITEMS.find(p => p.id === id) || EXTRA.find(p => p.id === id) || (id.startsWith('scent:') && { id, name: 'فواحة زجاج، ريحة ' + id.slice(6), price: 150, img: 'images/cat-fresh.webp' });
let year = '2022';
try { year = localStorage.getItem('dokan-year') || year; } catch { }
const setYear = y => { year = y; try { localStorage.setItem('dokan-year', y); } catch { } };

/* ===== السلة ===== */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('dokan-cart')) || {}; } catch { }
for (const id in cart) if (!find(id) || !(cart[id] > 0)) delete cart[id];
const drawer = $('#drawer'), veil = $('#veil'), countEl = $('#cartCount');
function drawCart() {
  const items = Object.entries(cart), n = items.reduce((s, [, q]) => s + q, 0), total = items.reduce((s, [id, q]) => s + (find(id).price || 0) * q, 0);
  const open = items.some(([id]) => !find(id).price), sum = !open ? money(total) : total ? money(total) + ' + اللي سعره على واتساب' : ASK;
  countEl.textContent = n; countEl.hidden = !n;
  $('#cartList').innerHTML = items.map(([id, q]) => { const p = find(id); return `<li><img src="${p.img}" alt=""><div><b>${p.name}</b>${priceOf(p)}</div><span class="qty"><button data-q="1" data-id="${id}" aria-label="زوّد">${icon('plus')}</button><span>${q}</span><button data-q="-1" data-id="${id}" aria-label="قلل">${icon('minus')}</button></span></li>`; }).join('')
    || '<li class="empty">السلة فاضية. دوس على + جنب أي قطعة عشان تضيفها.</li>';
  $('#cartFoot').hidden = !n;
  $('#cartTotal').textContent = sum;
  const msg = 'طلب من دكان الاريزو (أريزو 5 موديل ' + year + '):\n' + items.map(([id, q]) => `${q} × ${find(id).name} = ${find(id).price ? money(find(id).price * q) : 'محتاج السعر'}`).join('\n') + '\nالإجمالي: ' + sum;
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
  const box = b.closest('.card,.oil,.parts li,.equation');
  add(b.dataset.add, box && $('img', box));
});
$('#cartList').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; cart[b.dataset.id] += +b.dataset.q; if (cart[b.dataset.id] < 1) delete cart[b.dataset.id]; drawCart(); };
const setDrawer = on => { drawer.classList.toggle('open', on); drawer.inert = !on; veil.hidden = !on; document.body.style.overflow = on ? 'hidden' : ''; (on ? $('#cartClose') : $('#cartOpen')).focus(); };
$('#cartOpen').onclick = () => { drawCart(); setDrawer(true); };
$('#cartClose').onclick = veil.onclick = () => setDrawer(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (drawer.classList.contains('open')) setDrawer(false); setMenu(false); } });
