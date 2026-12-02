/* ============================================================
   VELOURA MAISON DE PARFUM — Storefront & Direct WhatsApp Engine
   ============================================================ */

(function () {
  "use strict";

  let currentLang = "ar";
  let activeFamily = "all";
  const selectedSize = {}; // perfumeId -> "50" | "100"

  const I18N = {
    ar: {
      "demo.back": "العودة لمعرض مشاريع م. محمد إمام",
      "demo.badge": "براند عطور وطلب واتساب • مشروع #8",
      "brand.sub": "MAISON DE PARFUM",
      "nav.features": "المميزات",
      "nav.perfumes": "العطور",
      "nav.offers": "العروض",
      "nav.contact": "تواصل معنا",
      "nav.orderNow": "اطلب عطرك",
      "hero.title": "عطور توقّع حضورك.. وتبقى في الذاكرة طوال اليوم.",
      "hero.desc": "مجموعة فيلورا للعطور المميزة تجمع بين فخامة العود والعنبر ونعومة النفحات الفرنسية، بثبات يدوم حتى 24 ساعة. اختر عطرك المفضل واطلبه مباشرة على واتساب في ثوانٍ.",
      "hero.ctaCatalog": "تصفح مجموعة العطور",
      "hero.ctaWa": "اطلب عبر واتساب الآن",
      "hero.s1": "ثبات وفوحان مضمون",
      "hero.s2": "تركيز زيت فرنسي نقي",
      "hero.s3": "توصيل ودفع عند الاستلام",
      "hero.sigLabel": "عود إليكسير الملكي — 100 مل",
      "feat.title": "لماذا يختار عملاؤنا عطور فيلورا؟",
      "cat.title": "تشكيلة العطور الفاخرة",
      "cat.sub": "اختر الحجم المناسب واضغط على زر واتساب أسفل أي عطر لإرسال طلبك مباشرة باسم العطر وسعره.",
      "offers.title": "عروض وباقات التوفير الحصرية",
      "offers.sub": "استفد بباقات العطور المزدوجة وصناديق الهدايا الملكية مع شحن مجاني واطلبها بضغطة واحدة.",
      "contact.title": "تواصل مع دار فيلورا للعطور",
      "contact.desc": "فريقنا جاهز لمساعدتك في اختيار العطر الأنسب لذوقك أو تجهيز هدية خاصة مع كارت إهداء مجاني.",
      "contact.waTitle": "واتساب الطلبات والاستشارات",
      "contact.locTitle": "الشحن والاستلام",
      "contact.locVal": "القاهرة الجديدة — وشحن سريع لجميع المحافظات",
      "contact.hoursTitle": "ساعات خدمة العملاء",
      "concierge.title": "اطلب ترشيح عطر أو توصيل هدية",
      "concierge.sub": "اختر العطر واكتب اسمك أو رسالة الإهداء ليصل طلبك منسقاً على واتساب:",
      "concierge.pick": "اختر العطر أو العرض",
      "concierge.name": "الاسم",
      "concierge.addr": "العنوان / المدينة",
      "concierge.msg": "رسالة إهداء أو ملاحظات (اختياري)",
      "concierge.submit": "إرسال الطلب مباشرة على واتساب",
      "footer.copy": "© 2026 VELOURA Maison de Parfum — جميع الحقوق محفوظة.",
      "footer.note": "ملاحظة: يمكن تعديل أسماء وأسعار العطور ورقم الواتساب بسهولة من ملف js/perfumes.js"
    },
    en: {
      "demo.back": "Back to Mohamed Emam Portfolio",
      "demo.badge": "Perfume Brand & WhatsApp Store • Project #8",
      "brand.sub": "MAISON DE PARFUM",
      "nav.features": "Features",
      "nav.perfumes": "Perfumes",
      "nav.offers": "Offers",
      "nav.contact": "Contact",
      "nav.orderNow": "Order Now",
      "hero.title": "Signature fragrances crafted to linger in memory all day.",
      "hero.desc": "VELOURA pairs deep Arabian Oud and amber warmth with refined French perfumery at 25% Extrait concentration. Select your scent and order via WhatsApp in seconds.",
      "hero.ctaCatalog": "Explore Perfumes",
      "hero.ctaWa": "Order via WhatsApp",
      "hero.s1": "24h+ Longevity Guarantee",
      "hero.s2": "Pure French Fragrance Oils",
      "hero.s3": "Pay Safely Upon Delivery",
      "hero.sigLabel": "Royal Oud Elixir — 100ml",
      "feat.title": "Why Discerning Collectors Choose Veloura",
      "cat.title": "Fine Fragrance Collection",
      "cat.sub": "Select bottle size and tap the WhatsApp button below any bottle to prefill your order with its name & price.",
      "offers.title": "Exclusive Bundles & Gift Offers",
      "offers.sub": "Enjoy duo savings and velvet gift boxes with complimentary express delivery — order in one tap.",
      "contact.title": "Connect with Veloura Concierge",
      "contact.desc": "Need scent recommendations or custom gift wrapping? Reach us directly for personalized guidance.",
      "contact.waTitle": "Orders & Scent Consultation",
      "contact.locTitle": "Dispatch & Shipping",
      "contact.locVal": "New Cairo — Express Nationwide Delivery",
      "contact.hoursTitle": "Customer Care Hours",
      "concierge.title": "Custom Fragrance & Gift Order",
      "concierge.sub": "Choose your scent and include an optional gift card note to send straight to WhatsApp:",
      "concierge.pick": "Select Perfume or Offer",
      "concierge.name": "Your Name",
      "concierge.addr": "Address / City",
      "concierge.msg": "Gift Card Note or Delivery Time (Optional)",
      "concierge.submit": "Send Order Directly on WhatsApp",
      "footer.copy": "© 2026 VELOURA Maison de Parfum — All rights reserved.",
      "footer.note": "Tip: Update perfume names, prices, and WhatsApp number anytime inside js/perfumes.js"
    }
  };

  const FEATURES = [
    {
      icon: "✨",
      title: { ar: "تركيز Extrait 25%", en: "25% Extrait Concentration" },
      desc: { ar: "زيوت عطرية فرنسية نقية تمنحك فوحاناً متوازناً وثباتاً يدوم حتى 24 ساعة على الملابس.", en: "High-purity French oils engineered for smooth projection and 24-hour longevity." }
    },
    {
      icon: "🧪",
      title: { ar: "ضمان تجربة العينة", en: "Risk-Free Tester Guarantee" },
      desc: { ar: "تصلك عينة مجانية مع الأوردر للتجربة أولاً قبل فتح السيلوفان الأصلي للزجاجة.", en: "Includes a free vial tester inside every delivery to sample before unsealing the bottle." }
    },
    {
      icon: "🎁",
      title: { ar: "تغليف فاخر للهدايا", en: "Luxury Velvet Packaging" },
      desc: { ar: "كل عطر يُقدّم داخل علبة فاخرة محكمة الإغلاق مع إمكانية إضافة كارت إهداء خاص.", en: "Presented in magnetic rigid boxes ready for gifting with complimentary greeting cards." }
    },
    {
      icon: "💬",
      title: { ar: "طلب فوري عبر واتساب", en: "1-Tap WhatsApp Ordering" },
      desc: { ar: "بدون تسجيل حساب أو خطوات معقدة — ضغطة واحدة على العطر ترسل تفاصيله لواتساب فوراً.", en: "No lengthy checkout forms — one tap sends your exact fragrance choice directly to WhatsApp." }
    }
  ];

  const FAMILY_FILTERS = [
    { key: "all", ar: "كل العطور", en: "All Fragrances" },
    { key: "oud", ar: "عود وعنبر", en: "Oud & Amber" },
    { key: "floral", ar: "زهور وفانيليا", en: "Floral & Sweet" },
    { key: "fresh", ar: "منعش ومسك", en: "Fresh & Musk" }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildWhatsappUrl(message) {
    const num = (window.VELOURA_CONFIG && window.VELOURA_CONFIG.whatsappNumber) || "201000009911";
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  function renderBottleSvg(colors, labelText) {
    const [topColor, bottomColor] = colors || ["#f5d98e", "#b97727"];
    const uid = Math.random().toString(36).slice(2, 8);
    return `
      <svg viewBox="0 0 180 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(labelText)}">
        <defs>
          <linearGradient id="liq-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${topColor}"/>
            <stop offset="100%" stop-color="${bottomColor}"/>
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="204" rx="52" ry="8" fill="rgba(0,0,0,0.55)"/>
        <rect x="40" y="76" width="100" height="122" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(242,217,154,0.5)" stroke-width="2"/>
        <rect x="48" y="88" width="84" height="102" rx="8" fill="url(#liq-${uid})"/>
        <rect x="54" y="94" width="10" height="90" rx="5" fill="rgba(255,255,255,0.28)"/>
        <rect x="76" y="58" width="28" height="18" fill="#c9a154"/>
        <rect x="66" y="24" width="48" height="34" rx="4" fill="#d4af63" stroke="#7d5d22" stroke-width="1.5"/>
        <rect x="58" y="114" width="64" height="48" rx="3" fill="#0d1412" stroke="#d4af63" stroke-width="1.2"/>
        <text x="90" y="136" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="2" fill="#f2d99a" font-weight="bold">VELOURA</text>
        <text x="90" y="150" text-anchor="middle" font-family="sans-serif" font-size="7" fill="#bfb6a8">PARFUM</text>
      </svg>`;
  }

  function renderFeatures() {
    const el = document.getElementById("featuresGrid");
    if (!el) return;
    el.innerHTML = FEATURES.map(
      (f) => `
      <article class="feature-card">
        <div class="feat-badge">${f.icon}</div>
        <h3>${escapeHtml(f.title[currentLang])}</h3>
        <p>${escapeHtml(f.desc[currentLang])}</p>
      </article>`
    ).join("");
  }

  function renderFamilyFilters() {
    const el = document.getElementById("familyFilters");
    if (!el) return;
    el.innerHTML = FAMILY_FILTERS.map(
      (f) =>
        `<button type="button" class="fam-btn ${activeFamily === f.key ? "active" : ""}" data-fam="${f.key}">${escapeHtml(
          f[currentLang]
        )}</button>`
    ).join("");

    el.querySelectorAll(".fam-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFamily = btn.getAttribute("data-fam") || "all";
        renderFamilyFilters();
        renderPerfumes();
      });
    });
  }

  function renderPerfumes() {
    const grid = document.getElementById("perfumesGrid");
    if (!grid) return;

    const currency = window.VELOURA_CONFIG.currency[currentLang];
    const list = (window.VELOURA_PERFUMES || []).filter(
      (p) => activeFamily === "all" || p.family === activeFamily
    );

    grid.innerHTML = list
      .map((p) => {
        const size = selectedSize[p.id] || "100";
        const activePrice = size === "50" ? p.price50 : p.price100;
        const oldPrice = size === "100" ? p.oldPrice100 : null;
        const sizeLabel = size === "50" ? (currentLang === "ar" ? "50 مل" : "50ml") : (currentLang === "ar" ? "100 مل" : "100ml");

        const waMessage =
          currentLang === "ar"
            ? `مرحباً فيلورا للعطور، أرغب في طلب عطر:\n✨ ${p.name.ar}\n🧴 الحجم: ${sizeLabel}\n💰 السعر: ${activePrice} ${currency}\nممكن تأكيد الطلب والتوصيل؟`
            : `Hello VELOURA, I would like to order:\n✨ ${p.name.en}\n🧴 Size: ${sizeLabel}\n💰 Price: ${activePrice} ${currency}\nPlease confirm shipping details.`;

        const waHref = buildWhatsappUrl(waMessage);
        const btnLabel =
          currentLang === "ar"
            ? `اطلب ${p.name.ar.split("—")[0].trim()} على واتساب`
            : `Order ${p.name.en} on WhatsApp`;

        return `
        <article class="perfume-card">
          <div class="perfume-visual">
            <span class="perfume-tag">${escapeHtml(p.tag[currentLang])}</span>
            ${renderBottleSvg(p.juiceColor, p.name[currentLang])}
          </div>
          <div class="perfume-body">
            <span class="perfume-family">${escapeHtml(p.familyLabel[currentLang])}</span>
            <h3 class="perfume-name">${escapeHtml(p.name[currentLang])}</h3>
            <p class="perfume-desc">${escapeHtml(p.desc[currentLang])}</p>

            <div class="notes-chips">
              ${p.notes[currentLang].map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
            </div>

            <div class="size-price-bar">
              <div class="size-pills">
                <button type="button" class="size-pill ${size === "50" ? "active" : ""}" onclick="setPerfumeSize('${p.id}', '50')">50ml</button>
                <button type="button" class="size-pill ${size === "100" ? "active" : ""}" onclick="setPerfumeSize('${p.id}', '100')">100ml</button>
              </div>
              <div class="price-wrap">
                <strong>${activePrice} ${escapeHtml(currency)}</strong>
                ${oldPrice ? `<small>${oldPrice} ${escapeHtml(currency)}</small>` : ""}
              </div>
            </div>

            <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-solid">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span>${escapeHtml(btnLabel)}</span>
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  window.setPerfumeSize = function (id, size) {
    selectedSize[id] = size;
    renderPerfumes();
  };

  function renderOffers() {
    const grid = document.getElementById("offersGrid");
    if (!grid) return;
    const currency = window.VELOURA_CONFIG.currency[currentLang];

    grid.innerHTML = (window.VELOURA_OFFERS || [])
      .map((o) => {
        const waMsg =
          currentLang === "ar"
            ? `مرحباً فيلورا، حابب أطلب العرض الحصري:\n🎁 ${o.title.ar}\n💰 بسعر العرض: ${o.price} ${currency}`
            : `Hello VELOURA, I would like to claim this bundle offer:\n🎁 ${o.title.en}\n💰 Offer Price: ${o.price} ${currency}`;
        const ctaText = currentLang === "ar" ? "احصل على العرض عبر واتساب" : "Claim Offer on WhatsApp";

        return `
        <article class="offer-card">
          <span class="offer-badge">${escapeHtml(o.badge[currentLang])}</span>
          <h3>${escapeHtml(o.title[currentLang])}</h3>
          <p>${escapeHtml(o.desc[currentLang])}</p>
          <div class="offer-price-line">
            <strong>${o.price} ${escapeHtml(currency)}</strong>
            <span>${o.oldPrice} ${escapeHtml(currency)}</span>
          </div>
          <a href="${escapeHtml(buildWhatsappUrl(waMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-solid">
            <span>${escapeHtml(ctaText)}</span>
          </a>
        </article>`;
      })
      .join("");
  }

  function populateConciergeSelect() {
    const sel = document.getElementById("conciergePerfume");
    if (!sel) return;
    const currency = window.VELOURA_CONFIG.currency[currentLang];
    const perfumeOpts = (window.VELOURA_PERFUMES || []).map(
      (p) => `<option value="${escapeHtml(p.name[currentLang])} (100ml - ${p.price100} ${currency})">${escapeHtml(p.name[currentLang])} — ${p.price100} ${escapeHtml(currency)}</option>`
    );
    const offerOpts = (window.VELOURA_OFFERS || []).map(
      (o) => `<option value="${escapeHtml(o.title[currentLang])} (${o.price} ${currency})">${escapeHtml(o.title[currentLang])} — ${o.price} ${escapeHtml(currency)}</option>`
    );
    sel.innerHTML = [...perfumeOpts, ...offerOpts].join("");
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });

    const btn = document.getElementById("langSwitchBtn");
    if (btn) btn.textContent = lang === "ar" ? "EN" : "عربي";

    const nameIn = document.getElementById("conciergeName");
    const addrIn = document.getElementById("conciergeAddress");
    const msgIn = document.getElementById("conciergeGiftMsg");
    if (nameIn) nameIn.placeholder = lang === "ar" ? "مثال: أ. كريم طارق" : "Your Full Name";
    if (addrIn) addrIn.placeholder = lang === "ar" ? "مثال: المعادي، القاهرة" : "District / City";
    if (msgIn) msgIn.placeholder = lang === "ar" ? "اكتب جملة لكارت الإهداء أو موعد التوصيل..." : "Gift note or delivery preference...";

    const phoneEl = document.getElementById("brandPhoneDisplay");
    const directEl = document.getElementById("brandWaDirect");
    if (phoneEl && window.VELOURA_CONFIG) phoneEl.textContent = window.VELOURA_CONFIG.phoneDisplay;
    if (directEl) directEl.href = buildWhatsappUrl(lang === "ar" ? "مرحباً فيلورا للعطور، أريد الاستفسار عن عطوركم." : "Hi VELOURA, I have a question about your fragrances.");

    renderFeatures();
    renderFamilyFilters();
    renderPerfumes();
    renderOffers();
    populateConciergeSelect();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage("ar");

    document.getElementById("langSwitchBtn")?.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });

    document.getElementById("heroQuickWaBtn")?.addEventListener("click", () => {
      const msg =
        currentLang === "ar"
          ? "مرحباً فيلورا للعطور، حابب أطلب عطر من مجموعتكم المميزة!"
          : "Hello VELOURA, I would like to order a fragrance from your collection!";
      window.open(buildWhatsappUrl(msg), "_blank", "noopener,noreferrer");
    });

    document.getElementById("conciergeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const item = document.getElementById("conciergePerfume").value;
      const name = document.getElementById("conciergeName").value.trim();
      const addr = document.getElementById("conciergeAddress").value.trim();
      const note = document.getElementById("conciergeGiftMsg").value.trim();

      const msg =
        currentLang === "ar"
          ? `مرحباً فيلورا للعطور، طلب جديد:\n💎 المختار: ${item}\n👤 الاسم: ${name}\n📍 العنوان: ${addr}${note ? `\n🎁 رسالة / ملاحظات: ${note}` : ""}`
          : `Hello VELOURA, New Concierge Order:\n💎 Selection: ${item}\n👤 Name: ${name}\n📍 Address: ${addr}${note ? `\n🎁 Gift Note / Time: ${note}` : ""}`;

      window.open(buildWhatsappUrl(msg), "_blank", "noopener,noreferrer");
    });
  });
})();
