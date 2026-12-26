/* دكان الاريزو: صفحة الزيوت. الشركات والأنواع والأسعار في BRANDS و OILS جوه shop.js */
'use strict';

if (!shown({ cat: 'زيوت' })) location.replace('index.html#cats'); // القسم موقوف من اللوحة
const list = $('#oils'), groupsEl = $('#groups'), filterEl = $('#filter');
const brandOf = o => BRANDS.find(b => b.id === o.brand);
const sizesOf = o => Object.keys(o.sizes).map(Number);
const uniq = a => [...new Set(a)];

// الزيوت مخلوطة: واحد من كل شركة بالدور
const mixed = [];
for (let i = 0; mixed.length < OILS.length; i++) for (const b of BRANDS) { const o = OILS.filter(o => o.brand === b.id)[i]; if (o) mixed.push(o); }

/* ===== الفلتر ===== */
// جوه المجموعة الواحدة: أي اختيار ينفع. بين المجموعات: لازم كلهم مع بعض.
const GROUPS = [
  { key: 'brand', title: 'الشركة', values: BRANDS.map(b => b.id), label: v => BRANDS.find(b => b.id === v).name, of: o => [o.brand] },
  { key: 'km', title: 'التغيير كل', values: uniq(OILS.map(o => o.km)).sort((a, b) => a - b).map(String), label: v => v + ',000 كم', of: o => [String(o.km)] },
  { key: 'size', title: 'حجم العبوة', values: uniq(OILS.flatMap(sizesOf)).sort((a, b) => a - b).map(String), label: v => v + ' لتر', of: o => sizesOf(o).map(String) },
  { key: 'visc', title: 'اللزوجة', values: uniq(OILS.map(o => o.grade)).sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b)), label: v => v, of: o => [o.grade] }
];
const picked = Object.fromEntries(GROUPS.map(g => [g.key, new Set()]));
const passes = (o, skip) => GROUPS.every(g => g.key === skip || !picked[g.key].size || g.of(o).some(v => picked[g.key].has(v)));

groupsEl.innerHTML = GROUPS.map(g => `
  <fieldset><legend>${g.title}</legend><div class="chips">${g.values.map(v => `<button type="button" data-g="${g.key}" data-v="${v}"${g.key === 'visc' ? ' dir="ltr"' : ''}>${g.label(v)}</button>`).join('')}</div></fieldset>`).join('');

/* ===== الكروت ===== */
const chosen = {}; // الحجم اللي العميل داس عليه في كل كارت
const sizeFor = o => {
  const all = sizesOf(o), ok = all.filter(l => !picked.size.size || picked.size.has(String(l)));
  return ok.includes(chosen[o.id]) ? chosen[o.id] : ok.includes(4) ? 4 : ok[0] || all[0];
};
function fill(card, o) {
  const l = sizeFor(o), p = oilItem(o, l), img = $('img', card);
  if (img.getAttribute('src') !== p.img) img.src = p.img;
  img.alt = 'صورة ' + p.name;
  $$('.sizes button', card).forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === l));
  $('.shot', card).textContent = p.photo === l ? '' : `الصورة لعبوة ${p.photo} لتر`;
  const price = $('.oil-buy strong', card); price.innerHTML = priceOf(p) + wasOf(p); price.className = p.price ? '' : 'ask';
  $('.sale', card)?.remove(); $('.ph', card).insertAdjacentHTML('beforeend', saleTag(p));
  const buy = $('.oil-buy .btn', card); buy.dataset.add = p.id; buy.setAttribute('aria-label', `ضيف ${p.name} للسلة`);
}
const cards = mixed.map((o, i) => {
  const en = brandOf(o).en, card = document.createElement('article');
  card.className = 'oil'; card.style.setProperty('--n', i % 8);
  card.innerHTML = `
    <div class="ph"><img src="${oilItem(o, sizeFor(o)).img}" alt="" loading="lazy"></div>
    <div class="bd">
      <h3 dir="ltr"><small>${o.line.startsWith(en) ? '' : en + ' '}${o.line}</small>${o.grade}</h3>
      <b>${o.type ? `<span>${o.type}</span>` : ''}<span>تغيير كل ${o.km},000 كم</span></b>
      <p>${o.text}</p>
      ${o.spec ? `<span class="spec" dir="ltr">${o.spec}</span>` : ''}
      <div class="oil-buy">
        <div class="sizes" role="group" aria-label="حجم العبوة">${sizesOf(o).map(l => `<button type="button" data-l="${l}">${l} لتر</button>`).join('')}</div>
        <small class="shot"></small><strong></strong><button class="btn dark">ضيف للسلة</button>
      </div>
    </div>`;
  $('.sizes', card).onclick = e => { const b = e.target.closest('button'); if (b) { chosen[o.id] = +b.dataset.l; fill(card, o); } };
  list.append(card);
  return { o, card };
});

function draw() {
  let n = 0;
  for (const { o, card } of cards) { const on = passes(o); card.hidden = !on; if (on) { n++; fill(card, o); } }
  $$('button', groupsEl).forEach(b => {
    const g = GROUPS.find(g => g.key === b.dataset.g), on = picked[g.key].has(b.dataset.v);
    b.setAttribute('aria-pressed', on);
    b.disabled = !on && !OILS.some(o => passes(o, g.key) && g.of(o).includes(b.dataset.v)); // اختيار مش هيجيب حاجة
  });
  const on = GROUPS.reduce((s, g) => s + picked[g.key].size, 0), found = n === 1 ? 'زيت واحد' : n === 2 ? 'زيتين' : `${n} ${n > 10 ? 'زيت' : 'زيوت'}`;
  $('#oilCount').textContent = n ? found : 'مفيش نتايج';
  $('#oilNone').hidden = !!n; $('#filterClear').hidden = !on;
  $('#filterBtn').textContent = on ? `فلتر الزيوت (${on})` : 'فلتر الزيوت';
  $('#filterDone').textContent = n ? 'اعرض ' + found : 'مفيش نتايج';
}

/* ===== الاختيارات بتتحفظ في اللينك: oils.html#brand=shell&km=10 (و oils.html#shell شغال برضه) ===== */
function save() {
  const h = GROUPS.filter(g => picked[g.key].size).map(g => g.key + '=' + [...picked[g.key]].join(',')).join('&');
  history.replaceState(null, '', location.pathname + location.search + (h ? '#' + h : ''));
}
function load() {
  const h = location.hash.slice(1), q = new URLSearchParams(BRANDS.some(b => b.id === h) ? 'brand=' + h : h);
  for (const g of GROUPS) picked[g.key] = new Set((q.get(g.key) || '').split(',').filter(v => g.values.includes(v)));
  draw();
}
const openFilter = on => { filterEl.classList.toggle('open', on); $('#filterBtn').setAttribute('aria-expanded', on); };
groupsEl.onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = picked[b.dataset.g]; s.has(b.dataset.v) ? s.delete(b.dataset.v) : s.add(b.dataset.v); save(); draw(); };
$('#filterClear').onclick = () => { for (const g of GROUPS) picked[g.key].clear(); save(); draw(); };
$('#filterBtn').onclick = () => openFilter(!filterEl.classList.contains('open'));
$('#filterDone').onclick = () => { openFilter(false); $('.oil-shop').scrollIntoView(); };
addEventListener('hashchange', load);
load();

$('#oilAsk').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('عايز أعرف أنهي زيت يناسب أريزو 5 موديل ' + year + '. قراءة العداد: ')}`;
drawCatNav('oils');
drawCart();
