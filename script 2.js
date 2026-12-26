(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  // يعرض الصورة، أو مكاناً واضحاً لها إن لم تتوفر
  const fill = (box, src, label, eager) => {
    const empty = () => { box.classList.add("ph"); box.replaceChildren(label); };
    if (!src) return empty();
    box.replaceChildren(el("img", { src, alt: label, loading: eager ? "eager" : "lazy", decoding: "async", onerror: empty }));
  };

  // القائمة الجانبية
  const burger = $(".burger"), nav = $("#nav");
  const toggle = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => toggle(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && toggle(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));

  $("#year").textContent = new Date().getFullYear();
  const data = typeof DATA === "object" ? DATA : { hero: "", gallery: [], categories: [], products: [] };
  fill($('[data-image="hero"]'), data.hero, "صورة رئيسية للكوفي", true);

  // المعرض
  const viewer = $("#viewer");
  data.gallery.forEach((src, i) => {
    const box = el(src ? "button" : "div");
    fill(box, src, `صورة ${i + 1} من المكان أو المشروبات`);
    box.addEventListener("click", () => {
      if (!box.querySelector("img") || !viewer.showModal) return;
      Object.assign(viewer.querySelector("img"), { src, alt: `صورة ${i + 1} من ألايا` });
      viewer.showModal();
    });
    $("#shots").append(box);
  });

  // القائمة: بحث وتصفية
  const normalize = (t) => t.trim().toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u064B-\u0652]/g, "");
  const ALL = "الكل";
  let category = ALL;
  const search = $("#search"), products = $("#products"), count = $("#count");

  const card = (p) => {
    const known = typeof p.price === "number";
    const price = el("strong", { className: known ? "price" : "price pending" },
      known ? `${p.price} ر.س` : "السعر قيد التأكيد");
    const body = el("div", { className: "info" }, el("h4", { textContent: p.name }));
    if (p.description) body.append(el("p", { textContent: p.description }));
    body.append(price);
    const node = el("article", { className: "card" });
    // تظهر الصورة فقط عند إضافة صورة حقيقية في data.js
    if (p.image) {
      const photo = el("figure");
      fill(photo, p.image, p.name);
      node.append(photo);
    }
    node.append(body);
    return node;
  };

  const render = () => {
    const query = normalize(search.value);
    let total = 0;
    const groups = data.categories
      .filter((c) => category === ALL || c === category)
      .map((c) => {
        const list = data.products.filter((p) =>
          p.category === c && normalize(`${p.name} ${p.description || ""} ${c}`).includes(query));
        if (!list.length) return null;
        total += list.length;
        return el("section", { className: "group" },
          el("h3", { textContent: c }),
          el("div", { className: "grid" }, ...list.map(card)));
      })
      .filter(Boolean);
    products.replaceChildren(...groups);
    if (!total) products.append(el("p", { textContent: "لا توجد نتائج. جرّب كلمة أخرى أو اختر «الكل»." }));
    count.textContent = `عدد المنتجات: ${total}`;
    // انتقال ناعم عند تغيير القسم أو البحث
    products.classList.remove("swap");
    void products.offsetWidth;
    products.classList.add("swap");
  };

  [ALL, ...data.categories].forEach((name) => {
    const chip = el("button", { type: "button", textContent: name });
    chip.setAttribute("aria-pressed", name === category);
    chip.addEventListener("click", () => {
      category = name;
      document.querySelectorAll("#filters button").forEach((b) => b.setAttribute("aria-pressed", b === chip));
      render();
      if ($(".tools").getBoundingClientRect().top <= bar.offsetHeight + 1) products.scrollIntoView();
    });
    $("#filters").append(chip);
  });
  search.addEventListener("input", render);

  // يثبّت شريط التصنيفات أسفل الترويسة مباشرة
  const bar = $(".bar");
  const measure = () => {
    const root = document.documentElement.style;
    root.setProperty("--bar-h", `${bar.offsetHeight}px`);
    root.setProperty("--tools-h", `${$(".tools").offsetHeight}px`);
  };
  window.addEventListener("resize", measure);
  render();
  measure();

  // ظهور الأقسام عند التمرير
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((s) => seen.observe(s));
  }
})();
