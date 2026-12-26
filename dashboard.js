/* دكان الاريزو: صفحة الأرقام في لوحة التحكم. القايمة والأقسام والمنتجات في admin.js
   الموقع مش بيسجل الطلبات في أي مكان (بتروح على واتساب)، فالطلبات هنا تجريبية ومتولّدة من demoOrders().
   لما يبقى فيه طلبات متسجلة، رجّعها من نفس الدالة بنفس الشكل وكل الأرقام هتتحسب منها:
   [{ no, at: Date, state, items: [{ id, q }] }] من الأحدث للأقدم.
   قسم "المنتجات في الموقع" حقيقي، وبيترسم من admin.js. */
"use strict";
if (!user) location.replace("login.html");

const DAY = 864e5;
const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const back = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - n);
const today = midnight(new Date());
const CATALOG = [...PRODUCTS, ...MORE, ...OIL_ITEMS];
const STATES = {
  new: ["جديد", "plus"],
  ready: ["بيتجهز", "clock"],
  done: ["اتسلم", "check"],
  off: ["اتلغى", "close"],
};

/* ===== طلبات تجريبية: ثابتة لكل يوم، فالأرقام متتغيرش مع كل ريفريش ===== */
function demoOrders() {
  const pool = CATALOG.filter((p) => p.price && !p.added);
  // الحاجات اللي بتتغير كتير بتتطلب أكتر
  const weight = { زيوت: 5, فلاتر: 14, فرامل: 5, كهرباء: 4, سوائل: 3 };
  const bag = pool.flatMap((p) => Array(weight[p.cat] || 2).fill(p));
  const list = [];
  for (let ago = 190; ago >= 0; ago--) {
    const day = back(today, ago);
    if (!SHOP.hours[(day.getDay() + 1) % 7][1]) continue; // يوم المحل مقفول
    let s = day.getFullYear() * 400 + day.getMonth() * 31 + day.getDate();
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      s = (s ^ (s >>> 13)) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < 5; i++) rnd();
    const n = 2 + Math.floor(rnd() * 4 + (190 - ago) / 80),
      times = [...Array(n)].map(() => 13 * 60 + rnd() * 655).sort((a, b) => a - b);
    for (const m of times) {
      const items = [...Array(1 + Math.floor(rnd() * 2.6))].map(() => ({
        id: bag[Math.floor(rnd() * bag.length)].id,
        q: rnd() > 0.85 ? 2 : 1,
      }));
      const at = new Date(day.getTime() + m * 6e4),
        r = rnd();
      if (at > new Date()) continue;
      list.push({
        no: 1001 + list.length,
        at,
        items,
        state: r < 0.07 ? "off" : ago > 2 ? "done" : ago ? (r < 0.6 ? "done" : "ready") : r < 0.5 ? "ready" : "new",
      });
    }
  }
  return list.reverse();
}
const ORDERS = demoOrders();

/* ===== الحساب ===== */
const RANGES = {
  7: { step: 1, was: "الـ 7 أيام اللي قبلهم" },
  30: { step: 1, was: "الـ 30 يوم اللي قبلهم" },
  91: { step: 7, was: "الـ 13 أسبوع اللي قبلهم" },
};
const cost = (o) => o.items.reduce((s, i) => s + find(i.id).price * i.q, 0);
const live = ORDERS.filter((o) => o.state !== "off"); // الملغي مش محسوب في المبيعات
const between = (a, b) => live.filter((o) => o.at >= a && o.at < b);
const sum = (list) => {
  const sales = list.reduce((s, o) => s + cost(o), 0),
    pieces = list.reduce((s, o) => s + o.items.reduce((n, i) => n + i.q, 0), 0);
  return { sales, orders: list.length, pieces, avg: list.length ? Math.round(sales / list.length) : 0 };
};
const title = (p) => p.name.replace(/\w+(-\w+)+/g, '<span class="nb">$&</span>'); // رقم القطعة ميتقسمش على سطرين
const num = (n) => n.toLocaleString("en-US");
const dayName = (d, o = { day: "numeric", month: "long" }) => d.toLocaleDateString("ar-EG-u-nu-latn", o);

/* ===== تقسيم القوايم صفحات =====
   بترجّع اللي في الصفحة الحالية من list، وبترسم الأزرار في box. redraw بترسم القايمة تاني لما الصفحة تتغير */
const PAGE = {};
function paged(box, list, size, redraw) {
  const nav = $("#" + box),
    last = Math.max(1, Math.ceil(list.length / size)),
    now = (PAGE[box] = clamp(PAGE[box] || 1, 1, last)),
    from = (now - 1) * size,
    near = [...new Set([1, now - 1, now, now + 1, last])].filter((n) => n >= 1 && n <= last);
  nav.hidden = !list.length;
  nav.innerHTML = `<p>${num(from + 1)} لـ ${num(Math.min(from + size, list.length))} من ${num(list.length)}</p><div>
    <button type="button" data-p="${now - 1}" data-k="prev" aria-label="الصفحة اللي قبلها"${now === 1 ? " disabled" : ""}>${icon("prev")}</button>${near
      .map((n, i) => `${i && n - near[i - 1] > 1 ? "<span>…</span>" : ""}<button type="button" data-p="${n}" data-k="${n}" aria-label="صفحة ${n}"${n === now ? ' aria-current="page"' : ""}>${num(n)}</button>`)
      .join("")}<button type="button" data-p="${now + 1}" data-k="next" aria-label="الصفحة اللي بعدها"${now === last ? " disabled" : ""}>${icon("next")}</button></div>`;
  nav.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    PAGE[box] = +b.dataset.p;
    redraw();
    ($(`[data-k="${b.dataset.k}"]:not(:disabled)`, nav) || $("[aria-current]", nav))?.focus({ preventScroll: true });
    const top = nav.parentNode.getBoundingClientRect().top;
    if (top < 0) scrollBy({ top: top - 76, behavior: "instant" }); // ارجع لأول القايمة
  };
  return list.slice(from, from + size);
}

/* ===== الرسم ===== */
let range = 30,
  bars = [],
  at = -1;
const plot = $("#plot"),
  tip = $("#tip");

function delta(now, was, name) {
  if (!was) return "";
  const p = Math.round((now / was - 1) * 100);
  if (!p) return `<small>زي ${name}</small>`;
  return `<small class="${p > 0 ? "up" : "down"}">${icon(p > 0 ? "up" : "down")}<span>${p > 0 ? "أعلى" : "أقل"} ${Math.abs(p)}% من ${name}</span></small>`;
}
function draw() {
  const { step, was } = RANGES[range],
    end = back(today, -1),
    start = back(end, range),
    list = between(start, end),
    now = sum(list),
    old = sum(between(back(start, range), start));
  $$("#range button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.d === range));
  $("#sales").innerHTML = `${num(now.sales)} <span>ج.م</span>`;
  $("#salesDelta").innerHTML = delta(now.sales, old.sales, was);
  $("#stats").innerHTML = [
    ["الطلبات", num(now.orders), now.orders, old.orders],
    ["متوسط الطلب", money(now.avg), now.avg, old.avg],
    ["القطع المباعة", num(now.pieces), now.pieces, old.pieces],
  ]
    .map(([t, v, a, b]) => `<div><dt>${t}</dt><dd>${v}${delta(a, b, "قبلهم")}</dd></div>`)
    .join("");
  drawPlot(start, end, step);
  drawCats(list);
  PAGE.bestPages = 1;
  drawBest(list);
}

// المبيعات مع الوقت: من اليمين للشمال، والنهارده على الشمال
function drawPlot(start, end, step) {
  bars = [];
  for (let i = 0; i < range; i += step) {
    const a = back(start, -i),
      b = back(start, -i - step),
      s = sum(between(a, b));
    bars.push({
      ...s,
      name: step > 1 ? `${dayName(a)} لـ ${dayName(back(b, 1))}` : dayName(a, { weekday: "long", day: "numeric", month: "long" }),
      short: +a === +today ? "النهارده" : dayName(a, { day: "numeric", month: "short" }),
      shut: step === 1 && !SHOP.hours[(a.getDay() + 1) % 7][1],
    });
  }
  $("#plotTitle").textContent = step > 1 ? "المبيعات كل أسبوع" : "المبيعات كل يوم";
  const most = Math.max(...bars.map((b) => b.sales), 1),
    unit = 10 ** Math.floor(Math.log10(most / 3)),
    tick = [1, 2, 2.5, 5, 10].map((k) => k * unit).find((k) => k * 3 >= most) || 10 * unit,
    max = tick * 3,
    every = Math.ceil((bars.length * 88) / plot.clientWidth), // تاريخ كل كام عمود، على قد المساحة
    top = bars.findIndex((b) => b.sales === most);
  plot.innerHTML =
    [3, 2, 1, 0].map((k) => `<i class="line" style="bottom:${(k / 3) * 100}%"><span>${num(tick * k)}</span></i>`).join("") +
    `<div class="cols">${bars
      .map(
        (b, i) =>
          `<div class="col" data-i="${i}"><b style="--h:${(b.sales / max) * 100}%;--n:${i}"></b>${i === top ? `<em style="bottom:${(b.sales / max) * 100}%">${num(b.sales)}</em>` : ""}${(bars.length - 1 - i) % every ? "" : `<span>${b.short}</span>`}</div>`,
      )
      .join("")}</div>`;
  $("#plotTable tbody").innerHTML = [...bars]
    .reverse()
    .map((b) => `<tr><th scope="row">${b.name}</th><td>${b.shut ? "مقفول" : num(b.orders)}</td><td>${money(b.sales)}</td></tr>`)
    .join("");
  show(-1);
}
function show(i) {
  at = i;
  $$(".col", plot).forEach((c, n) => c.classList.toggle("on", n === i));
  tip.hidden = i < 0;
  if (i < 0) return;
  const b = bars[i],
    c = $$(".col", plot)[i].getBoundingClientRect(),
    box = plot.parentNode.getBoundingClientRect();
  tip.innerHTML = `<b>${b.shut ? "المحل مقفول" : money(b.sales)}</b><span>${b.name}</span>${b.shut ? "" : `<span>${num(b.orders)} طلب</span>`}`;
  tip.style.left = clamp(c.left + c.width / 2 - box.left, tip.offsetWidth / 2, box.width - tip.offsetWidth / 2) + "px";
}
plot.onpointermove = plot.onpointerdown = (e) => {
  const c = e.target.closest(".col");
  if (c && +c.dataset.i !== at) show(+c.dataset.i);
};
plot.onpointerleave = (e) => e.pointerType === "mouse" && show(-1);
plot.onfocus = () => plot.matches(":focus-visible") && show(bars.length - 1);
plot.onblur = () => show(-1);
plot.onkeydown = (e) => {
  const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; // الوقت ماشي ناحية الشمال
  if (!d) return;
  e.preventDefault();
  show(clamp((at < 0 ? bars.length - 1 - d : at) + d, 0, bars.length - 1));
};

function drawCats(list) {
  const by = {};
  for (const o of list)
    for (const i of o.items) {
      const p = find(i.id);
      by[p.cat] = (by[p.cat] || 0) + p.price * i.q;
    }
  const rows = CATS.map((c) => [c.title, by[c.cat] || 0])
      .filter((r) => r[1])
      .sort((a, b) => b[1] - a[1]),
    most = rows[0]?.[1];
  $("#byCat").innerHTML = rows
    .map(([t, v]) => `<li><span>${t}</span><strong>${money(v)}</strong><i><b style="width:${(v / most) * 100}%"></b></i></li>`)
    .join("");
}
function drawBest(list) {
  const by = {};
  for (const o of list) for (const i of o.items) by[i.id] = (by[i.id] || 0) + i.q;
  const rows = Object.entries(by)
    .map(([id, q]) => ({ p: find(id), q }))
    .sort((a, b) => b.q - a.q || b.p.price * b.q - a.p.price * a.q);
  $("#best").innerHTML = paged("bestPages", rows, 6, () => drawBest(list))
    .map(({ p, q }) => `<li><img src="${p.img}" alt="" loading="lazy"><span>${title(p)}</span><strong>${num(q)} قطعة</strong><em>${money(p.price * q)}</em></li>`)
    .join("");
}

/* ===== الطلبات ===== */
function drawOrders() {
  $("#orders").innerHTML = paged("orderPages", ORDERS, 10, drawOrders)
  .map((o) => {
    const first = title(find(o.items[0].id)),
      more = o.items.length - 1,
      ago = Math.round((today - midnight(o.at)) / DAY),
      time = o.at.toLocaleTimeString("ar-EG-u-nu-latn", { hour: "numeric", minute: "2-digit" });
    return `<tr><th scope="row">${o.no}</th><td>${first}${more ? ` <small>و ${more === 1 ? "منتج كمان" : more + " منتجات كمان"}</small>` : ""}</td><td>${ago ? (ago === 1 ? "امبارح" : dayName(o.at)) : "النهارده"}، ${time}</td><td>${money(cost(o))}</td><td><span class="state ${o.state}">${icon(STATES[o.state][1])}${STATES[o.state][0]}</span></td></tr>`;
  })
  .join("");
}
drawOrders();

$("#range").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    range = +b.dataset.d;
    draw();
  }
};
$("#asTable").onclick = (e) => {
  const on = $("#plotTable").hidden;
  $("#plotTable").hidden = !on;
  $("#plotBox").hidden = on;
  e.currentTarget.setAttribute("aria-pressed", on);
  e.currentTarget.textContent = on ? "اعرضها رسم" : "اعرضها جدول";
};
let narrow = innerWidth < 760;
addEventListener("resize", () => {
  if (narrow !== innerWidth < 760) {
    narrow = !narrow;
    if (plot.clientWidth) draw();
  }
});
