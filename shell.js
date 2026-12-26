/* دكان الاريزو: الهيدر والفوتر والسلة. لصفحات المحل بس: index.html و oils.html و category.html */
"use strict";

/* ===== الهيدر ===== */
const top_ = $("#top"),
  nav = $("#nav"),
  menuBtn = $("#menuBtn");
const setMenu = (on) => {
  nav.classList.toggle("open", on);
  top_.classList.toggle("menu", on);
  menuBtn.setAttribute("aria-expanded", on);
};
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = (e) => {
  if (e.target.closest("a")) setMenu(false);
};

/* ===== روابط الأقسام فوق في صفحات الأقسام ===== */
const drawCatNav = (now) => {
  $("#catNav").innerHTML = CATS.filter((c) => !c.off).map(
    (c) =>
      `<a href="${pageOf(c.cat)}"${c.slug === now ? ' aria-current="page"' : ""}>${c.title}</a>`,
  ).join("");
  $("#catNav [aria-current]").scrollIntoView({
    block: "nearest",
    inline: "center",
    behavior: "instant",
  }); // على الموبايل الشريط بيتسحب
};

/* ===== الفوتر ===== */
{
  const at = $("#film") ? "" : "index.html";
  // اليوم والساعة بتوقيت القاهرة، حتى لو جهاز العميل على توقيت تاني
  const now = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Cairo",
      weekday: "short",
      hour: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  const today = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(
      now.weekday,
    ),
    slot = SHOP.hours[today][1];
  const open = slot && +now.hour >= slot[0] && +now.hour < slot[1];
  $("#footer").innerHTML = `<div class="wrap">
    <div>
      <a class="logo" href="${at || "#film"}"><img src="images/logo.webp" alt="" width="62" height="62">دكان الاريزو</a>
      <p>قطع غيار وزيوت وإكسسوارات لعربيات أريزو 5. متجر مستقل، مش تابع لشركة شيري.</p>
      <nav aria-label="روابط"><a href="${at}#cats">الأقسام</a><a href="${at}#products">المنتجات</a><a href="oils.html">زيوت المحرك</a><a href="${at}#kit">طقم الزيت</a><a href="${at}#check">عربيتك بتشتكي؟</a><a href="${at}#ask">صوّر القطعة</a></nav>
    </div>
    <address>
      <h2>زورنا أو كلمنا</h2>
      <a class="tel" href="tel:+2${SHOP.phone}" dir="ltr">${SHOP.phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3")}</a>
      <p>${SHOP.address}</p>
      <a class="btn amber" href="${SHOP.map}" target="_blank" rel="noopener">افتح المكان على الخريطة</a>
    </address>
    <div>
      <h2>مواعيد المحل <span class="${open ? "open" : ""}">${open ? "مفتوح دلوقتي" : "مقفول دلوقتي"}</span></h2>
      <dl>${SHOP.hours.map(([d, h], i) => `<div${i === today ? ' class="today"' : ""}><dt>${d}</dt><dd>${h ? `${clock(h[0])} لـ ${clock(h[1])}` : "مقفول"}</dd></div>`).join("")}</dl>
    </div>
  </div>`;
}

/* ===== موديل العربية ===== */
let year = "2022";
try {
  year = localStorage.getItem("dokan-year") || year;
} catch {}
const setYear = (y) => {
  year = y;
  try {
    localStorage.setItem("dokan-year", y);
  } catch {}
};

/* ===== زرار الحساب ===== */
$("#userBtn span").textContent = user ? "حسابي" : "دخول";
$("#userBtn").classList.toggle("in", !!user);
$("#userBtn").href = user && OPEN_LOGIN ? "dashboard.html" : "login.html";

/* ===== السلة ===== */
let cart = {},
  sent = null; // آخر طلب اتفتح في واتساب، عشان يقدر يرجّعه
try {
  cart = JSON.parse(localStorage.getItem("dokan-cart")) || {};
} catch {}
for (const id in cart) if (!find(id) || !shown(find(id)) || !(cart[id] > 0)) delete cart[id];
const drawer = $("#drawer"),
  veil = $("#veil"),
  countEl = $("#cartCount");
function drawCart() {
  const items = Object.entries(cart),
    n = items.reduce((s, [, q]) => s + q, 0),
    total = items.reduce((s, [id, q]) => s + (find(id).price || 0) * q, 0);
  const open = items.some(([id]) => !find(id).price),
    sum = !open
      ? money(total)
      : total
        ? money(total) + " + اللي سعره على واتساب"
        : ASK;
  countEl.textContent = n;
  countEl.hidden = !n;
  $("#cartList").innerHTML =
    items
      .map(([id, q]) => {
        const p = find(id);
        return `<li><img src="${p.img}" alt=""><div><b>${p.name.replace(/\w+(-\w+)+/g, '<span class="nb">$&</span>')}</b>${priceOf(p)}${wasOf(p)}<div class="row"><span class="qty"><button data-q="1" data-id="${id}" aria-label="زوّد">${icon("plus")}</button><span>${q}</span><button data-q="-1" data-id="${id}" aria-label="قلل">${icon("minus")}</button></span><button class="remove" data-del="${id}" aria-label="حذف ${p.name} من السلة">${icon("trash")}حذف</button></div></div></li>`;
      })
      .join("") ||
    (sent
      ? '<li class="empty"><b>طلبك اتفتح في واتساب</b>دوس إرسال هناك عشان يوصلنا. لو مبعتوش، رجّع السلة زي ما كانت.<button class="btn" data-undo>رجّع السلة</button></li>'
      : "") ||
    '<li class="empty">السلة فاضية. دوس على + جنب أي قطعة عشان تضيفها.</li>';
  $("#cartFoot").hidden = !n;
  $("#cartClear").hidden = items.length < 2;
  $("#cartTotal").textContent = sum;
  const msg =
    "طلب من دكان الاريزو (أريزو 5 موديل " +
    year +
    "):\n" +
    items
      .map(
        ([id, q]) =>
          `${q} × ${find(id).name} = ${find(id).price ? money(find(id).price * q) : "محتاج السعر"}`,
      )
      .join("\n") +
    "\nالإجمالي: " +
    sum;
  $("#checkout").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  try {
    localStorage.setItem("dokan-cart", JSON.stringify(cart));
  } catch {}
}
function add(id, from) {
  sent = null;
  cart[id] = (cart[id] || 0) + 1;
  drawCart();
  const bump = () => {
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
  };
  if (!from || calm) return bump();
  const a = from.getBoundingClientRect(),
    b = $("#cartOpen").getBoundingClientRect(),
    img = new Image();
  img.src = find(id).img;
  img.className = "fly";
  img.alt = "";
  Object.assign(img.style, {
    left: a.left + "px",
    top: a.top + "px",
    width: a.width + "px",
    height: a.height + "px",
  });
  document.body.append(img);
  const dx = b.left + b.width / 2 - a.left - a.width / 2,
    dy = b.top + b.height / 2 - a.top - a.height / 2;
  img.animate(
    [
      { transform: "none" },
      {
        transform: `translate(${dx * 0.5}px,${dy * 0.5 - 90}px) scale(.55) rotate(-9deg)`,
        offset: 0.5,
      },
      { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: 0.5 },
    ],
    { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" },
  ).onfinish = () => {
    img.remove();
    bump();
  };
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const box = b.closest(".card,.oil,.equation,.fix li");
  add(b.dataset.add, box && $("img", box));
});
$("#cartList").onclick = (e) => {
  if (e.target.closest("[data-undo]")) {
    cart = sent;
    sent = null;
    drawCart();
    return $("#cartClose").focus();
  }
  const b = e.target.closest("[data-q],[data-del]");
  if (!b) return;
  const id = b.dataset.del || b.dataset.id,
    at = $$("#cartList .remove").findIndex((r) => r.dataset.del === id);
  cart[id] = b.dataset.del ? 0 : cart[id] + +b.dataset.q;
  if (cart[id] < 1) delete cart[id];
  drawCart();
  // الليستة اتكتبت من جديد: رجّع الفوكس لنفس الزرار، أو للمنتج اللي بعده لو ده اتشال
  const left = $$("#cartList .remove");
  (cart[id]
    ? $(`#cartList [data-q="${b.dataset.q}"][data-id="${id}"]`)
    : left[Math.min(at, left.length - 1)] || $("#cartClose")
  ).focus();
};
// الطلب راح للواتساب: فضّي السلة، بعد ما اللينك يتفتح بالرسالة كاملة
$("#checkout").onclick = () =>
  setTimeout(() => {
    sent = cart;
    cart = {};
    drawCart();
    $("#cartClose").focus();
  });
$("#cartClear").onclick = () => {
  cart = {};
  drawCart();
  $("#cartClose").focus();
};
const setDrawer = (on) => {
  drawer.classList.toggle("open", on);
  drawer.inert = !on;
  veil.hidden = !on;
  document.body.style.overflow = on ? "hidden" : "";
  (on ? $("#cartClose") : $("#cartOpen")).focus();
};
$("#cartOpen").onclick = () => {
  drawCart();
  setDrawer(true);
};
$("#cartClose").onclick = veil.onclick = () => setDrawer(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (drawer.classList.contains("open")) setDrawer(false);
    setMenu(false);
  }
});
