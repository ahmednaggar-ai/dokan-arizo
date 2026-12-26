/* دكان الاريزو: القايمة الجانبية وإدارة الأقسام والمنتجات في لوحة التحكم.
   كل تعديل بيتحفظ على الجهاز ده (localStorage)، والموقع بيقراه من shop.js.
   عشان يظهر لكل العملاء: "نزّل ملف النشر" وحط edits.js اللي نزل في فولدر الموقع. */
"use strict";
{
  const esc = (t) =>
    String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // الاسم بيتكتب جوه صفحات المحل، فالعلامات دي متنفعش فيه
  const clean = (t) => t.replace(/[<>]/g, "").replace(/"/g, "”").replace(/&/g, "و").trim();
  const OIL = "زيوت";
  const NO_IMG = "images/logo.webp";

  /* ===== الداتا ===== */
  let data = structuredClone({ ...EDITS });
  const items = [...PRODUCTS.filter((p) => p.cat !== OIL), ...MORE, ...OIL_ITEMS].map((p) => ({ ...p }));
  const cats = CATS; // نفس الليستة، فالرسم في dashboard.js بيشوف التعديل
  const catOf = (key) => cats.find((c) => c.cat === key);
  const onSale = (p) => !!(p.saleOn && p.sale > 0 && p.sale < p.full);
  const inside = (key) => items.filter((p) => p.cat === key);

  // بيحفظ، ولو المتصفح رفض (المساحة خلصت) بيرجّع كل حاجة زي ما كانت
  function commit(change) {
    const before = structuredClone(data);
    change();
    data.at = Date.now();
    try {
      localStorage.setItem("dokan-edits", JSON.stringify(data));
      return true;
    } catch {
      data = before;
      toast("متحفظش: مساحة المتصفح خلصت. جرّب من غير صورة، أو بصورة أصغر.", true);
      return false;
    }
  }
  function saveItem(p, patch) {
    const ok = commit(() => {
      const mine = data.addItems.find((x) => x.id === p.id.split("@")[0]);
      if (mine) Object.assign(mine, patch);
      else data.items[p.id] = { ...data.items[p.id], ...patch };
    });
    if (ok) Object.assign(p, patch, "price" in patch ? { full: patch.price } : {});
    return ok;
  }
  function saveCat(c, patch) {
    const ok = commit(() => {
      const mine = data.addCats.find((x) => x.slug === c.slug);
      if (mine) Object.assign(mine, patch);
      else data.cats[c.slug] = { ...data.cats[c.slug], ...patch };
    });
    if (ok) Object.assign(c, patch);
    return ok;
  }

  /* ===== رسالة سريعة ===== */
  let toastT = 0;
  function toast(text, bad) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.toggle("bad", !!bad);
    t.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("on"), bad ? 6000 : 2600);
  }

  /* ===== القايمة الجانبية ===== */
  const side = $("#side"),
    sideVeil = $("#sideVeil"),
    wide = matchMedia("(min-width:961px)");
  function setSide(on) {
    side.classList.toggle("open", on);
    sideVeil.hidden = !on;
    side.inert = !on && !wide.matches;
    $("#sideBtn").setAttribute("aria-expanded", on);
  }
  wide.onchange = () => setSide(false);
  $("#sideBtn").onclick = () => {
    setSide(true);
    $("a", side).focus();
  };
  $("#sideClose").onclick = sideVeil.onclick = () => {
    setSide(false);
    $("#sideBtn").focus();
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && side.classList.contains("open")) $("#sideClose").click();
  });

  /* ===== الصفحات: #numbers و #products و #products/brakes و #cats و #settings ===== */
  let view = "numbers",
    slug = "",
    state = "all";
  function drawSide() {
    $("#sideCats").innerHTML = cats
      .map(
        (c) =>
          `<a href="#products/${c.slug}"${view === "products" && slug === c.slug ? ' aria-current="page"' : ""}${c.off ? ' class="is-off"' : ""}><span>${esc(c.title)}</span><small>${c.off ? "موقوف" : num(inside(c.cat).length)}</small></a>`,
      )
      .join("");
    $$("#side [data-view]").forEach((a) =>
      a.dataset.view === view && !slug ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"),
    );
    $("#publish").hidden = !data.at || data.at === PUBLISHED.at;
  }
  function route() {
    const [v, s = ""] = location.hash.slice(1).split("/");
    view = ["numbers", "products", "cats", "settings"].includes(v) ? v : "numbers";
    PAGE.prodPages = 1;
    slug = view === "products" && cats.some((c) => c.slug === s) ? s : "";
    $$("[data-page]").forEach((p) => (p.hidden = p.dataset.page !== view));
    setSide(false);
    refresh();
    scrollTo({ top: 0, behavior: "instant" });
  }
  function refresh() {
    drawSide();
    if (view === "numbers") {
      draw();
      drawStock();
    } else if (view === "products") drawProducts();
    else if (view === "cats") drawCatsPage();
    else drawSettings();
  }
  addEventListener("hashchange", route);

  function drawStock() {
    const rows = cats.map((c) => {
        const all = inside(c.cat);
        return {
          c,
          on: c.off ? 0 : all.filter((p) => !p.off).length,
          off: c.off ? all.length : all.filter((p) => p.off).length,
          no: all.filter((p) => !p.full).length,
        };
      }),
      add = (k) => rows.reduce((s, r) => s + r[k], 0);
    $("#stockSum").innerHTML =
      `عندك <b>${num(add("on"))}</b> منتج شغال و <b>${num(add("off"))}</b> موقوف. منهم <b>${num(add("no"))}</b> من غير سعر، وبيظهر عليهم "${ASK}". كل حجم عبوة زيت محسوب منتج.`;
    $("#stock").innerHTML = rows
      .sort((a, b) => b.no - a.no)
      .map(
        (r) =>
          `<tr><th scope="row"><a href="#products/${r.c.slug}">${esc(r.c.title)}</a></th><td>${num(r.on)}</td><td>${num(r.off)}</td><td>${r.no ? `<b>${num(r.no)}</b>` : "0"}</td></tr>`,
      )
      .join("");
  }

  /* ===== المنتجات ===== */
  const sw = (on, act, id, label, words = ["شغال", "موقوف"]) =>
    `<button type="button" class="switch" role="switch" aria-checked="${on}" data-act="${act}" data-id="${esc(id)}" aria-label="${esc(label)}"><i></i><span>${words[on ? 0 : 1]}</span></button>`;
  const STATE = {
    all: ["الكل", () => true],
    on: ["شغال", (p) => !p.off],
    off: ["موقوف", (p) => p.off],
    sale: ["عليه خصم", onSale],
    ask: ["من غير سعر", (p) => !p.full],
  };
  function drawProducts() {
    const c = cats.find((c) => c.slug === slug),
      pool = c ? inside(c.cat) : items,
      q = $("#search").value.trim().toLowerCase(),
      list = pool.filter((p) => STATE[state][1](p) && (!q || p.name.toLowerCase().includes(q)));
    $("#prodTitle").textContent = c ? c.title : "كل المنتجات";
    $("#prodOff").hidden = !c?.off;
    $("#states").innerHTML = Object.entries(STATE)
      .map(
        ([k, [t, f]]) =>
          `<button type="button" data-s="${k}" aria-pressed="${k === state}">${t} <small>${num(pool.filter(f).length)}</small></button>`,
      )
      .join("");
    $("#prodRows").innerHTML = paged("prodPages", list, 10, drawProducts)
      .map((p) => {
        const sale = onSale(p);
        return `<tr class="${p.off ? "is-off" : ""}"><th scope="row"><img src="${esc(p.img || NO_IMG)}" alt="" loading="lazy"><span>${esc(p.name)}${c ? "" : `<small>${esc(catOf(p.cat)?.title)}</small>`}</span></th>
          <td>${p.full ? (sale ? `<b>${money(p.sale)}</b> <s>${money(p.full)}</s>` : `<b>${money(p.full)}</b>`) : "<small>من غير سعر</small>"}</td>
          <td>${sw(sale, "sale", p.id, "خصم على " + p.name, [`خصم ${Math.max(1, Math.round((1 - p.sale / p.full) * 100))}%`, "من غير خصم"])}</td>
          <td>${sw(!p.off, "on", p.id, p.name + " شغال")}</td>
          <td><button type="button" class="edit" data-act="edit" data-id="${esc(p.id)}" aria-label="عدّل ${esc(p.name)}">عدّل</button></td></tr>`;
      })
      .join("");
    $("#prodTable").hidden = !list.length;
    $("#prodNone").hidden = !!list.length;
    $("#prodNone").textContent = pool.length ? "مفيش منتجات بالمواصفات دي." : "القسم ده لسه فاضي. ضيف أول منتج فيه.";
  }
  $("#search").oninput = () => {
    PAGE.prodPages = 1;
    drawProducts();
  };
  $("#states").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state = b.dataset.s;
    PAGE.prodPages = 1;
    drawProducts();
    $(`#states [data-s="${state}"]`).focus();
  };
  // الجدول بيتكتب من جديد بعد كل تعديل، فالفوكس لازم يرجع لنفس الزرار
  const refocus = (box, act, id) => $$(`${box} [data-act="${act}"]`).find((b) => b.dataset.id === id)?.focus();
  $("#prodRows").onclick = (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const p = items.find((p) => p.id === b.dataset.id),
      act = b.dataset.act;
    if (act === "edit") return openProduct(p);
    if (act === "on") {
      if (saveItem(p, { off: !p.off })) toast(p.off ? "المنتج اتوقف ومش هيظهر للعملاء" : "المنتج بقى شغال");
    } else if (onSale(p)) {
      if (saveItem(p, { saleOn: false })) toast("الخصم اتشال");
    } else if (p.sale > 0 && p.sale < p.full) {
      if (saveItem(p, { saleOn: true })) toast("الخصم اشتغل");
    } else return openProduct(p, true); // محتاج سعر الخصم الأول
    refresh();
    refocus("#prodRows", act, p.id);
  };

  /* ===== الأقسام ===== */
  function drawCatsPage() {
    $("#catRows").innerHTML = paged("catPages", cats, 10, drawCatsPage)
      .map((c) => {
        const all = inside(c.cat),
          img = c.img || $(`#catPics [data-c="${c.slug}"]`)?.dataset.src || all[0]?.img || NO_IMG;
        return `<li class="${c.off ? "is-off" : ""}"><img src="${esc(img)}" alt="" loading="lazy"><div><b>${esc(c.title)}</b><small>${num(all.length)} منتج، منهم ${num(all.filter((p) => !p.off).length)} شغال</small></div>
          ${sw(!c.off, "on", c.slug, "قسم " + c.title + " شغال")}
          <span class="acts"><a class="edit" href="#products/${c.slug}">المنتجات</a><button type="button" class="edit" data-act="add" data-id="${c.slug}">ضيف منتج</button><button type="button" class="edit" data-act="edit" data-id="${c.slug}" aria-label="عدّل قسم ${esc(c.title)}">عدّل</button></span></li>`;
      })
      .join("");
  }
  $("#catRows").onclick = (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const c = cats.find((c) => c.slug === b.dataset.id);
    if (b.dataset.act === "edit") return openCat(c);
    if (b.dataset.act === "add") return openProduct(null, false, c.cat);
    if (saveCat(c, { off: !c.off })) toast(c.off ? "القسم وكل منتجاته اختفوا من الموقع" : "القسم بقى شغال");
    refresh();
    refocus("#catRows", "on", c.slug);
  };

  /* ===== الصورة: بتتصغّر قبل الحفظ عشان مساحة المتصفح قليلة ===== */
  async function shrink(file) {
    const url = URL.createObjectURL(file);
    try {
      const im = new Image();
      im.src = url;
      await im.decode();
      const k = Math.min(1, 700 / Math.max(im.naturalWidth, im.naturalHeight)),
        cv = document.createElement("canvas");
      cv.width = Math.round(im.naturalWidth * k);
      cv.height = Math.round(im.naturalHeight * k);
      const cx = cv.getContext("2d");
      cx.fillStyle = "#fff";
      cx.fillRect(0, 0, cv.width, cv.height);
      cx.drawImage(im, 0, 0, cv.width, cv.height);
      return cv.toDataURL("image/webp", 0.82);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const picked = {}; // الصورة المختارة في كل فورم
  function pictures(form) {
    const file = $("[type=file]", form),
      pic = $(".pic img", form);
    file.onchange = async () => {
      fail(form, "img", "");
      if (!file.files[0]) return;
      try {
        picked[form.id] = await shrink(file.files[0]);
        pic.src = picked[form.id];
      } catch {
        fail(form, "img", "الملف ده مش صورة نقدر نفتحها. جرّب JPG أو PNG.");
      }
    };
  }
  const F = (form, name) => form.elements[name];
  function fail(form, name, text) {
    $(`[data-err="${name}"]`, form).textContent = text;
    F(form, name)?.setAttribute?.("aria-invalid", !!text);
    return !text;
  }
  const amount = (form, name) => Math.round(+F(form, name).value) || 0;
  // حذف على مرتين: أول دوسة بتسأل
  function askDelete(btn, go, text = "احذف") {
    btn.textContent = text;
    btn.dataset.sure = "";
    btn.onclick = () => {
      if (btn.dataset.sure) return go();
      btn.dataset.sure = "1";
      btn.textContent = "متأكد؟ دوس تاني للحذف";
    };
  }
  $$("dialog").forEach((d) => {
    $("[data-close]", d).onclick = () => d.close();
    d.onclick = (e) => {
      if (e.target === d) d.close(); // من غير return: لو رجّعت false زرار الحفظ مش هيشتغل
    };
  });

  /* ===== فورم المنتج ===== */
  const pForm = $("#prodForm"),
    pBox = $("#prodBox");
  let editing = null;
  pictures(pForm);
  F(pForm, "brand").innerHTML = BRANDS.map((b) => `<option value="${b.id}">${b.name}</option>`).join("");
  F(pForm, "type").innerHTML = [FULL, SEMI, MINERAL].map((t) => `<option>${t}</option>`).join("");
  function shape() {
    const oil = F(pForm, "cat").value === OIL,
      fixed = oil && editing && !editing.oil; // زيت أصلي: بياناته في shop.js، وهنا السعر والصورة والحالة
    $("#oilFields").hidden = !oil || fixed;
    $("#nameRow").hidden = oil;
    $("#noteRow").hidden = fixed;
    $("#saleRow").hidden = !F(pForm, "saleOn").checked;
  }
  function openProduct(p, wantSale, key) {
    editing = p;
    pForm.reset();
    $$("[data-err]", pForm).forEach((e) => (e.textContent = ""));
    $$("[aria-invalid]", pForm).forEach((e) => e.removeAttribute("aria-invalid"));
    $("#prodBoxTitle").textContent = p ? (p.cat === OIL && !p.oil ? p.name : "عدّل المنتج") : "منتج جديد";
    const sel = F(pForm, "cat"),
      move = !p || (p.cat !== OIL && !p.oil);
    sel.innerHTML = cats
      .filter((c) => !p || (p.cat === OIL ? c.cat === OIL : c.cat !== OIL))
      .map((c) => `<option value="${esc(c.cat)}">${esc(c.title)}</option>`)
      .join("");
    sel.value = p ? p.cat : key || cats.find((c) => c.slug === slug)?.cat || cats[1].cat;
    sel.disabled = !move;
    picked[pForm.id] = p?.img || "";
    $(".pic img", pForm).src = picked[pForm.id] || NO_IMG;
    F(pForm, "on").checked = !p?.off;
    if (p) {
      F(pForm, "name").value = p.name.replace(/[\u2066\u2069]/g, "");
      F(pForm, "price").value = p.full || "";
      F(pForm, "sale").value = p.sale || "";
      F(pForm, "note").value = p.note || "";
      for (const k in p.oil || {}) F(pForm, k).value = p.oil[k];
    }
    F(pForm, "saleOn").checked = wantSale || (p ? onSale(p) : false);
    $("#prodDelete").hidden = !p?.added;
    askDelete($("#prodDelete"), () => {
      if (!commit(() => (data.addItems = data.addItems.filter((x) => x.id !== p.id)))) return;
      items.splice(items.indexOf(p), 1);
      pBox.close();
      toast("المنتج اتحذف");
      refresh();
    });
    shape();
    pBox.showModal();
    if (wantSale) F(pForm, p.full ? "sale" : "price").focus();
  }
  F(pForm, "cat").onchange = F(pForm, "saleOn").onchange = shape;
  pForm.onsubmit = (e) => {
    e.preventDefault();
    const key = F(pForm, "cat").value,
      oil = key === OIL,
      fixed = oil && editing && !editing.oil,
      price = amount(pForm, "price"),
      sale = amount(pForm, "sale"),
      saleOn = F(pForm, "saleOn").checked,
      name = clean(F(pForm, "name").value),
      line = clean(F(pForm, "line").value),
      grade = clean(F(pForm, "grade").value).toUpperCase(),
      size = +F(pForm, "size").value;
    const ok = [
      oil || fail(pForm, "name", name ? "" : "اكتب اسم المنتج."),
      !oil || fixed || fail(pForm, "line", line ? "" : "اكتب اسم الزيت، زي EDGE."),
      !oil || fixed || fail(pForm, "grade", /^\d+W-\d+$/.test(grade) ? "" : "اكتب اللزوجة زي 5W-30."),
      !oil || fixed || fail(pForm, "size", size > 0 && size <= 60 ? "" : "اكتب حجم العبوة باللتر."),
      fail(pForm, "price", price < 0 ? "السعر مينفعش يبقى بالسالب." : saleOn && !price ? "اكتب السعر الأصلي عشان نحسب الخصم." : ""),
      !saleOn || fail(pForm, "sale", !(sale > 0) ? "اكتب السعر بعد الخصم." : price && sale >= price ? "لازم يبقى أقل من السعر الأصلي." : ""),
    ];
    if (ok.includes(false)) return $("[aria-invalid=true]", pForm)?.focus();
    const patch = { price, sale: sale > 0 ? sale : 0, saleOn, off: !F(pForm, "on").checked };
    if (picked[pForm.id] && picked[pForm.id] !== editing?.img) patch.img = picked[pForm.id];
    if (!fixed) patch.note = clean(F(pForm, "note").value);
    if (!oil) {
      patch.cat = key;
      // الاسم الأصلي فيه علامات ترتيب الإنجليزي: متلمسوش لو متغيرش
      if (!editing || name !== editing.name.replace(/[\u2066\u2069]/g, "")) patch.name = name.replace(/[A-Za-z0-9][\w.+/-]*(?: [A-Za-z0-9][\w.+/-]*)*/g, (m) => (/[A-Za-z]/.test(m) ? `\u2066${m}\u2069` : m));
    } else if (!fixed) {
      patch.oil = { brand: F(pForm, "brand").value, line, grade, type: F(pForm, "type").value, km: +F(pForm, "km").value, size };
      patch.name = `زيت ${BRANDS.find((b) => b.id === patch.oil.brand).name} \u2066${line} ${grade}\u2069 عبوة ${size} لتر`;
    }
    if (editing) {
      if (!saveItem(editing, patch)) return;
      toast("التعديل اتحفظ");
    } else {
      const p = { id: "n" + Date.now().toString(36), cat: key, img: NO_IMG, ...patch };
      if (!commit(() => data.addItems.push(p))) return;
      items.unshift({ ...p, full: price, added: true });
      toast("المنتج اتضاف");
    }
    pBox.close();
    refresh();
    if (editing) refocus("#prodRows", "edit", editing.id);
  };

  /* ===== فورم القسم ===== */
  const cForm = $("#catForm"),
    cBox = $("#catBox");
  let cat = null;
  pictures(cForm);
  function openCat(c) {
    cat = c;
    cForm.reset();
    $$("[data-err]", cForm).forEach((e) => (e.textContent = ""));
    $$("[aria-invalid]", cForm).forEach((e) => e.removeAttribute("aria-invalid"));
    $("#catBoxTitle").textContent = c ? "عدّل القسم" : "قسم جديد";
    F(cForm, "title").value = c?.title || "";
    F(cForm, "text").value = c?.text || "";
    $("#textRow").hidden = c?.cat === OIL; // صفحة الزيوت كلامها ثابت
    F(cForm, "on").checked = !c?.off;
    picked[cForm.id] = c?.img || "";
    $(".pic img", cForm).src = picked[cForm.id] || $(`#catPics [data-c="${c?.slug}"]`)?.dataset.src || NO_IMG;
    $("#catDelete").hidden = !c?.added;
    askDelete($("#catDelete"), () => {
      if (inside(c.cat).length) return fail(cForm, "title", "القسم فيه منتجات. احذفها أو انقلها لقسم تاني الأول.");
      if (!commit(() => (data.addCats = data.addCats.filter((x) => x.slug !== c.slug)))) return;
      cats.splice(cats.indexOf(c), 1);
      cBox.close();
      toast("القسم اتحذف");
      refresh();
    });
    cBox.showModal();
  }
  cForm.onsubmit = (e) => {
    e.preventDefault();
    const title = clean(F(cForm, "title").value),
      taken = cats.some((c) => c !== cat && c.title === title);
    if (!fail(cForm, "title", !title ? "اكتب اسم القسم." : taken ? "فيه قسم بنفس الاسم." : "")) return F(cForm, "title").focus();
    const patch = { title, text: clean(F(cForm, "text").value), off: !F(cForm, "on").checked };
    if (picked[cForm.id] && picked[cForm.id] !== cat?.img) patch.img = picked[cForm.id];
    if (cat) {
      if (!saveCat(cat, patch)) return;
      toast("التعديل اتحفظ");
      cBox.close();
      return refresh();
    }
    const c = { slug: "c" + Date.now().toString(36), ...patch };
    if (!commit(() => data.addCats.push(c))) return;
    cats.push({ ...c, cat: c.slug, added: true });
    cBox.close();
    toast("القسم اتضاف. ضيف منتجاته من هنا");
    location.hash = "products/" + c.slug;
  };

  /* ===== الإعدادات ===== */
  const sForm = $("#setForm");
  const hoursList = (from, to, now) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i)
      .map((h) => `<option value="${h}"${h === now ? " selected" : ""}>${clock(h)}</option>`)
      .join("");
  function drawSettings() {
    $$("[data-err]", sForm).forEach((e) => (e.textContent = ""));
    $$("[aria-invalid]", sForm).forEach((e) => e.removeAttribute("aria-invalid"));
    F(sForm, "whatsapp").value = WHATSAPP.replace(/^20/, "0");
    for (const k of ["phone", "address", "map"]) F(sForm, k).value = SHOP[k];
    $("#hours").innerHTML = SHOP.hours
      .map(([day, h], i) => {
        const [a, b] = h || [13, 24];
        return `<li><label class="tick"><input type="checkbox" name="d${i}"${h ? " checked" : ""}>${day}</label>
          <span class="slot"${h ? "" : " hidden"}><select name="a${i}" aria-label="${day}: بيفتح">${hoursList(0, 23, a)}</select> لـ <select name="b${i}" aria-label="${day}: بيقفل">${hoursList(1, 24, b)}</select></span>
          <span class="shut"${h ? " hidden" : ""}>مقفول</span></li>`;
      })
      .join("");
    $("#undo").hidden = !data.at || data.at === PUBLISHED.at;
    askDelete(
      $("#undoBtn"),
      () => {
        localStorage.removeItem("dokan-edits");
        location.reload();
      },
      "امسح التعديلات اللي متنشرتش",
    );
  }
  $("#hours").onchange = (e) => {
    if (e.target.type !== "checkbox") return;
    const li = e.target.closest("li");
    $(".slot", li).hidden = !e.target.checked;
    $(".shut", li).hidden = e.target.checked;
  };
  // أرقام عربي ومسافات و +20 كلها بتتقبل
  const digits = (name) =>
    F(sForm, name)
      .value.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/\D/g, "")
      .replace(/^(00)?20(?=\d{8})/, "0");
  sForm.onsubmit = (e) => {
    e.preventDefault();
    const wa = digits("whatsapp"),
      phone = digits("phone"),
      address = clean(F(sForm, "address").value);
    let map = "";
    try {
      const u = new URL(F(sForm, "map").value.trim());
      if (u.protocol === "https:") map = u.href;
    } catch {}
    const hours = SHOP.hours.map((_, i) => (F(sForm, "d" + i).checked ? [+F(sForm, "a" + i).value, +F(sForm, "b" + i).value] : null)),
      bad = hours.findIndex((h) => h && h[1] <= h[0]);
    const ok = [
      fail(sForm, "whatsapp", /^01[0125]\d{8}$/.test(wa) ? "" : "اكتب رقم موبايل مصري من 11 رقم، زي 01012345678."),
      fail(sForm, "phone", /^0\d{8,10}$/.test(phone) ? "" : "الرقم ناقص. اكتبه كامل بالصفر اللي في الأول."),
      fail(sForm, "address", address ? "" : "اكتب عنوان المحل."),
      fail(sForm, "map", map ? "" : "انسخ لينك المكان من خرايط جوجل. لازم يبدأ بـ https."),
      fail(sForm, "hours", bad < 0 ? "" : `${SHOP.hours[bad][0]}: ميعاد القفل لازم يبقى بعد ميعاد الفتح.`),
    ];
    if (ok.includes(false)) return ($("[aria-invalid=true]", sForm) || F(sForm, "b" + bad)).focus();
    const shop = { whatsapp: "2" + wa, phone, address, map, hours };
    if (!commit(() => (data.shop = shop))) return;
    useShop(shop);
    toast("الإعدادات اتحفظت");
    refresh();
  };

  $("#addProduct").onclick = () => openProduct(null);
  $("#addCat").onclick = () => openCat(null);
  $("#download").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [
          '/* تعديلات لوحة التحكم المنشورة لكل العملاء.\n   متعدلوش بإيدك: من اللوحة دوس "نزّل ملف النشر"، وحط الملف اللي نزل مكان ده. */\nvar SHOP_EDITS = ',
          JSON.stringify(data, null, 1),
          ";\n",
        ],
        { type: "text/javascript" },
      ),
    );
    a.download = "edits.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast("نزل ملف edits.js. حطه في فولدر الموقع مكان القديم");
  };
  $("#logout").onclick = () => {
    setUser("");
    location.href = "login.html";
  };
  route();
}
