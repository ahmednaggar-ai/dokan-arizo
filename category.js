/* دكان الاريزو: صفحة القسم، category.html?c=brakes. و p=wipers,mats بيحط المنتجات دي الأول. الأقسام والمنتجات في CATS و PRODUCTS و MORE جوه shop.js */
'use strict';

const here = CATS.find(c => !c.off && c.slug !== 'oils' && c.slug === new URLSearchParams(location.search).get('c'));
if (here) {
  document.title = here.title + ' | دكان الاريزو';
  $('#catTitle').textContent = here.title; $('#catText').textContent = here.text || '';
  drawCatNav(here.slug);

  const mark = p => p.fits ? `<span class="fit">${icon('check')}لأريزو 5${p.fits === true ? '' : ' ' + p.fits}</span>` : p.note ? `<span class="note">${p.note}</span>` : '';
  const card = (p, i, extra = '') => `
    <article class="card enter" style="--n:${i}">
      <div class="ph"><img src="${p.img}" alt="${p.name}"${i > 5 ? ' loading="lazy"' : ''}>${saleTag(p)}</div>
      <div class="bd"><h3>${p.name}</h3>${mark(p)}${extra}</div>
      <div class="buy"><strong${p.price ? '' : ' class="ask"'}>${priceOf(p)}${wasOf(p)}</strong><button data-add="${p.id}" aria-label="ضيف ${p.name} للسلة">${icon('plus')}</button></div>
    </article>`;
  const lead = (new URLSearchParams(location.search).get('p') || '').split(','), rank = p => lead.includes(p.id) ? lead.indexOf(p.id) : 99;
  const items = [...inCat(here.cat)].sort((a, b) => rank(a) - rank(b)), grid = $('#grid');
  const draw = kind => { grid.innerHTML = items.filter(p => !kind || p.kind === kind).map((p, i) => card(p, i)).join(''); };
  const asked = lead.includes(items[0]?.id) && items[0].kind || '';  // جاي من نقطة على العربية: افتح على نوعها
  draw(asked);
  if (!items.length && here.slug !== 'scents') grid.innerHTML = '<p class="cat-empty">لسه مفيش منتجات في القسم ده. اسألنا على واتساب ونشوفهالك.</p>';

  // فلتر بنوع القطعة، بيظهر لو القسم فيه أكتر من نوع
  const kinds = [...new Set(inCat(here.cat).map(p => p.kind).filter(Boolean))], chips = $('#kinds');
  if (kinds.length > 1) {
    chips.hidden = false;
    chips.innerHTML = ['الكل', ...kinds].map((k, i) => `<button type="button" aria-pressed="${asked ? k === asked : !i}">${k}</button>`).join('');
    chips.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', chips).forEach(x => x.setAttribute('aria-pressed', x === b));
      draw(b === chips.firstElementChild ? '' : b.textContent);
    };
  }

  // فواحة الزجاج: كارت واحد، والعميل يختار الريحة منه
  if (here.slug === 'scents') {
    const glass = s => find('scent:' + s.name);
    grid.insertAdjacentHTML('beforeend', card({ ...glass(SCENTS[0]), name: 'فواحة زجاج' }, items.length,
      `<div class="sizes" role="group" aria-label="اختار الريحة">${SCENTS.map(s => `<button type="button" data-scent="${s.name}">${s.name}</button>`).join('')}</div>`));
    const box = grid.lastElementChild, buy = $('[data-add]', box);
    const pick = name => {
      const p = glass({ name });
      $$('[data-scent]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.scent === name));
      buy.dataset.add = p.id; buy.setAttribute('aria-label', `ضيف ${p.name} للسلة`);
    };
    $('.sizes', box).onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.scent); };
    pick(SCENTS[0].name);
  }
  $('#catAsk').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`بسأل عن قسم ${here.title} لأريزو 5 موديل ${year}: `)}`;
  drawCart();
} else location.replace('index.html#cats'); // لينك ناقص أو قسم مش موجود
