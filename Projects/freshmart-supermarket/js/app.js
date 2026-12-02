/* ============================================================
   AL-BARAKA FRESH MARKET — Storefront, Cart & WhatsApp Checkout
   ============================================================ */

(function () {
  "use strict";

  let currentLang = "ar";
  let activeCategory = "all";
  let searchQuery = "";
  const cart = new Map(); // productId -> quantity

  const I18N = {
    ar: {
      "demo.back": "العودة لمعرض مشاريع م. محمد إمام",
      "demo.badge": "نموذج سوبر ماركت وطلب واتساب • مشروع #6",
      "brand.tag": "طازة كل يوم • توصيل لباب البيت",
      "nav.about": "عن المحل",
      "nav.products": "المنتجات والأسعار",
      "nav.location": "العنوان والخريطة",
      "cart.btn": "السلة",
      "hero.pill": "⚡ توصيل سريع خلال 30 دقيقة في نطاق المنطقة",
      "hero.title": "كل احتياجات بيتك اليومية طازة وبأفضل سعر.. اطلبها في ثواني على واتساب!",
      "hero.desc": "في سوبر ماركت البركة بنوفرلك خضار وفواكه طازة يومياً، منتجات ألبان مبردة، بقالة وتموين، ومخبوزات ساخنة مع خدمة توصيل لباب البيت ودفع عند الاستلام.",
      "hero.ctaShop": "تصفح المنتجات والأسعار",
      "hero.ctaLocation": "العنوان ومواعيد العمل",
      "hero.t1": "خضار وفاكهة فرز أول",
      "hero.t2": "توصيل سريع للمنزل",
      "hero.t3": "طلب مباشر عبر واتساب",
      "hero.promoTitle": "🔥 عروض اليوم على التموين والألبان",
      "hero.promoSub": "خصومات تصل إلى 20% • اختر منتجاتك وأضفها للسلة",
      "about.tag": "عن السوبر ماركت",
      "about.title": "كلمتين عننا وعن سوبر ماركت البركة",
      "about.desc": "بدأنا كسوبر ماركت عائلي هدفه الأساسي إن كل أسرة في المنطقة تلاقي حاجتها طازة، نظيفة، وبأسعار واضحة وعادلة من غير مشوار ولا تعب.",
      "about.c1Title": "بضاعة طازجة يوم بيوم",
      "about.c1Desc": "بنستلم الخضار والفواكه ومنتجات الألبان والمخبوزات كل صباح بدري من المزارع والمصانع المعتمدة.",
      "about.c2Title": "أسعار واضحة وعروض أسبوعية",
      "about.c2Desc": "الأسعار على الموقع محدثة أول بأول مع باقات توفير أسبوعية على السلع الأساسية والتموين.",
      "about.c3Title": "أسرع دليفري وطلب واتساب",
      "about.c3Desc": "اختر منتجاتك من الموبايل وضيفها للسلة، وبضغطة واحدة يتبعت الطلب متنسق على واتساب المحل.",
      "prod.tag": "قائمة المنتجات والأسعار",
      "prod.title": "تصفح الأقسام وأضف لسلة طلباتك",
      "prod.empty": "لا توجد منتجات مطابقة لبحثك حالياً.",
      "loc.tag": "التواصل والموقع",
      "loc.title": "العنوان، التليفون، مواعيد الشغل والخريطة",
      "loc.addrHeading": "عنوان المحل",
      "loc.openMaps": "فتح الاتجاهات على خرائط جوجل ↗",
      "loc.phoneHeading": "أرقام التليفون والواتساب",
      "loc.mobile": "موبايل وواتساب الطلبات:",
      "loc.landline": "الخط الأرضي للمحل:",
      "loc.hoursHeading": "مواعيد العمل والتوصيل",
      "loc.days1": "السبت – الخميس",
      "loc.days2": "الجمعة",
      "loc.delivery": "خدمة الدليفري",
      "loc.deliveryTime": "متاحة يومياً حتى منتصف الليل",
      "loc.mapTitle": "خريطة موقع سوبر ماركت البركة",
      "loc.mapNote": "لو الإنترنت ضعيف تقدر تضغط على زر \"فتح الاتجاهات على خرائط جوجل\" أو تكلمنا نوصفلك العنوان فوراً.",
      "footer.copy": "© 2026 سوبر ماركت البركة — جميع الحقوق محفوظة.",
      "footer.note": "ملاحظة للعرض: رقم الواتساب تجريبي ويمكن تغييره في ثواني من ملف js/products.js",
      "cart.stickyBtn": "مراجعة الطلب وواتساب",
      "cart.title": "سلة طلباتك",
      "cart.subtotal": "إجمالي المنتجات",
      "cart.deliveryFee": "خدمة التوصيل",
      "cart.grandTotal": "الإجمالي النهائي",
      "cart.sendWa": "إرسال الطلب على واتساب المحل"
    },
    en: {
      "demo.back": "Back to Mohamed Emam Portfolio",
      "demo.badge": "Supermarket & WhatsApp Demo • Project #6",
      "brand.tag": "Fresh Daily • Fast Home Delivery",
      "nav.about": "About Us",
      "nav.products": "Products & Prices",
      "nav.location": "Address & Map",
      "cart.btn": "Cart",
      "hero.pill": "⚡ Express 30-Min Neighborhood Delivery",
      "hero.title": "Fresh everyday groceries at fair prices.. Order in seconds via WhatsApp!",
      "hero.desc": "At Al-Baraka Fresh Market we stock farm-fresh produce, chilled dairy, daily bakery loaves, and pantry staples with fast doorstep delivery and cash on delivery.",
      "hero.ctaShop": "Browse Products & Prices",
      "hero.ctaLocation": "Address & Opening Hours",
      "hero.t1": "Grade-A Fresh Produce",
      "hero.t2": "Fast Local Delivery",
      "hero.t3": "Direct WhatsApp Checkout",
      "hero.promoTitle": "🔥 Today's Grocery & Dairy Specials",
      "hero.promoSub": "Save up to 20% • Tap items to add to your WhatsApp basket",
      "about.tag": "About Our Store",
      "about.title": "A Few Words About Al-Baraka Market",
      "about.desc": "Started as a friendly neighborhood grocery store focused on honest prices, spotless shelves, and farm-fresh quality every single morning.",
      "about.c1Title": "Restocked Fresh Every Morning",
      "about.c1Desc": "Vegetables, fruits, chilled milk, and warm bread arrive daily from trusted farms and local bakeries.",
      "about.c2Title": "Transparent Updated Pricing",
      "about.c2Desc": "Every item shows exact weight and updated pricing, easily managed in one simple config file.",
      "about.c3Title": "1-Tap WhatsApp Ordering",
      "about.c3Desc": "Pick items right from your phone and send a neatly formatted order straight to our WhatsApp counter.",
      "prod.tag": "Products & Price List",
      "prod.title": "Shop by Aisle & Build Your Basket",
      "prod.empty": "No products match your search right now.",
      "loc.tag": "Visit or Call Us",
      "loc.title": "Address, Phone Numbers, Hours & Map",
      "loc.addrHeading": "Store Address",
      "loc.openMaps": "Open Directions on Google Maps ↗",
      "loc.phoneHeading": "Phone & WhatsApp Desk",
      "loc.mobile": "Mobile & WhatsApp Orders:",
      "loc.landline": "Store Landline:",
      "loc.hoursHeading": "Working & Delivery Hours",
      "loc.days1": "Saturday – Thursday",
      "loc.days2": "Friday",
      "loc.delivery": "Home Delivery",
      "loc.deliveryTime": "Daily until Midnight",
      "loc.mapTitle": "Al-Baraka Market Location Map",
      "loc.mapNote": "You can open Google Maps directions anytime or call us directly for landmarks.",
      "footer.copy": "© 2026 Al-Baraka Fresh Market — All rights reserved.",
      "footer.note": "Demo note: Placeholder WhatsApp number — update prices & phone anytime in js/products.js",
      "cart.stickyBtn": "Review & Order WhatsApp",
      "cart.title": "Your Shopping Basket",
      "cart.subtotal": "Items Subtotal",
      "cart.deliveryFee": "Delivery Fee",
      "cart.grandTotal": "Total Payable",
      "cart.sendWa": "Send Order on WhatsApp"
    }
  };

  const CATEGORIES = [
    { key: "all", ar: "🛒 كل الأقسام", en: "🛒 All Aisles" },
    { key: "produce", ar: "🍅 خضار وفاكهة", en: "🍅 Produce" },
    { key: "dairy", ar: "🥛 ألبان وأجبان", en: "🥛 Dairy & Cheese" },
    { key: "pantry", ar: "🌾 بقالة وتموين", en: "🌾 Pantry Staples" },
    { key: "bakery", ar: "🥖 مخبوزات وقهوة", en: "🥖 Bakery & Coffee" },
    { key: "household", ar: "🧼 منظفات", en: "🧼 Household" }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProductSvg(type) {
    const svgs = {
      tomato: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><circle cx="68" cy="70" r="34" fill="#ef4444"/><circle cx="102" cy="74" r="28" fill="#dc2626"/><path d="M68 36 C60 22, 78 22, 72 36 M68 36 L82 28 M68 36 L55 30" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="56" cy="56" rx="8" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-25 56 56)"/></svg>`,
      apple: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><circle cx="80" cy="68" r="36" fill="#dc2626"/><path d="M80 34 C86 18, 108 18, 102 32 C94 36, 86 36, 80 34 Z" fill="#16a34a"/><ellipse cx="64" cy="54" rx="9" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-30 64 54)"/></svg>`,
      milk: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect x="54" y="34" width="52" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><rect x="64" y="18" width="32" height="16" rx="4" fill="#0284c7"/><rect x="56" y="60" width="48" height="24" fill="#0369a1"/><text x="80" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">MILK</text></svg>`,
      cheese: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><polygon points="34,88 126,88 112,38 34,62" fill="#fde047" stroke="#ca8a04" stroke-width="3"/><circle cx="62" cy="70" r="7" fill="#eab308"/><circle cx="92" cy="74" r="9" fill="#eab308"/><circle cx="80" cy="55" r="5" fill="#eab308"/></svg>`,
      rice: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect x="46" y="24" width="68" height="82" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><rect x="54" y="48" width="52" height="32" rx="6" fill="#15803d"/><text x="80" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#fff">RICE</text></svg>`,
      oil: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect x="58" y="38" width="44" height="68" rx="10" fill="#facc15" stroke="#ca8a04" stroke-width="3"/><rect x="68" y="18" width="24" height="20" rx="4" fill="#ea580c"/><circle cx="80" cy="68" r="12" fill="#fff"/><circle cx="80" cy="68" r="7" fill="#f59e0b"/></svg>`,
      bread: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="66" rx="48" ry="26" fill="#d97706" stroke="#92400e" stroke-width="3"/><line x1="56" y1="50" x2="68" y2="74" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><line x1="78" y1="47" x2="90" y2="72" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><line x1="98" y1="50" x2="110" y2="74" stroke="#78350f" stroke-width="4" stroke-linecap="round"/></svg>`,
      coffee: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect x="50" y="26" width="60" height="78" rx="10" fill="#78350f" stroke="#451a03" stroke-width="3"/><circle cx="80" cy="64" r="18" fill="#fef3c7"/><ellipse cx="80" cy="64" rx="7" ry="11" fill="#451a03" transform="rotate(20 80 64)"/></svg>`,
      clean: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect x="48" y="34" width="64" height="72" rx="10" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><rect x="64" y="18" width="32" height="16" rx="4" fill="#ea580c"/><circle cx="80" cy="68" r="14" fill="#ffffff" opacity="0.9"/><circle cx="75" cy="64" r="5" fill="#0ea5e9"/></svg>`
    };
    return svgs[type] || svgs.rice;
  }

  function showToast(msg) {
    const t = document.getElementById("storeToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function renderCategoryTabs() {
    const wrap = document.getElementById("categoryTabs");
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map(
      (c) => `<button type="button" class="cat-tab ${activeCategory === c.key ? "active" : ""}" data-cat="${c.key}">${escapeHtml(c[currentLang])}</button>`
    ).join("");

    wrap.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat") || "all";
        renderCategoryTabs();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const emptyEl = document.getElementById("emptyProductsMsg");
    if (!grid) return;

    const cfg = window.STORE_CONFIG;
    const currency = cfg.currency[currentLang];
    const q = searchQuery.trim().toLowerCase();

    const list = (window.PRODUCTS || []).filter((p) => {
      if (p.available === false) return false;
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      const textMatch =
        !q ||
        (p.name.ar || "").toLowerCase().includes(q) ||
        (p.name.en || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (emptyEl) emptyEl.hidden = list.length > 0;

    const addText = currentLang === "ar" ? "أضف للسلة +" : "Add to Cart +";

    grid.innerHTML = list
      .map((p) => {
        const qty = cart.get(p.id) || 0;
        const badgeHtml =
          p.badge && p.badge[currentLang]
            ? `<span class="prod-badge">${escapeHtml(p.badge[currentLang])}</span>`
            : "";
        const oldHtml = p.oldPrice
          ? `<span class="prod-old-price">${escapeHtml(p.oldPrice)} ${escapeHtml(currency)}</span>`
          : "";

        const actionHtml =
          qty > 0
            ? `<div class="qty-control-bar">
                 <button type="button" class="qty-btn" onclick="changeQty('${escapeHtml(p.id)}', -1)">−</button>
                 <span class="qty-val">${qty}</span>
                 <button type="button" class="qty-btn" onclick="changeQty('${escapeHtml(p.id)}', 1)">+</button>
               </div>`
            : `<button type="button" class="add-to-cart-btn" onclick="changeQty('${escapeHtml(p.id)}', 1)">${escapeHtml(addText)}</button>`;

        return `
        <article class="product-card">
          <div class="prod-img-box">
            ${badgeHtml}
            ${p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name[currentLang])}" loading="lazy" />` : getProductSvg(p.iconType)}
          </div>
          <div class="prod-body">
            <span class="prod-unit">${escapeHtml(p.unit[currentLang])}</span>
            <h3 class="prod-title">${escapeHtml(p.name[currentLang])}</h3>
            <div class="prod-price-row">
              <strong class="prod-price">${escapeHtml(p.price)} ${escapeHtml(currency)}</strong>
              ${oldHtml}
            </div>
            ${actionHtml}
          </div>
        </article>`;
      })
      .join("");
  }

  function updateCartUI() {
    const cfg = window.STORE_CONFIG;
    const currency = cfg.currency[currentLang];
    const products = window.PRODUCTS || [];

    let totalItems = 0;
    let subtotal = 0;
    const lines = [];

    cart.forEach((qty, id) => {
      const prod = products.find((p) => p.id === id);
      if (!prod || qty <= 0) return;
      totalItems += qty;
      subtotal += prod.price * qty;
      lines.push({ prod, qty });
    });

    const delivery = totalItems > 0 ? Number(cfg.deliveryFee || 0) : 0;
    const grand = subtotal + delivery;

    const badge = document.getElementById("headerCartCount");
    if (badge) badge.textContent = String(totalItems);

    const stickyBar = document.getElementById("mobileStickyCart");
    const stickyText = document.getElementById("stickyCartText");
    const stickyTotal = document.getElementById("stickyCartTotal");
    if (stickyBar) {
      stickyBar.hidden = totalItems === 0;
      if (stickyText) {
        stickyText.textContent =
          currentLang === "ar" ? `${totalItems} منتج في السلة` : `${totalItems} item(s) in basket`;
      }
      if (stickyTotal) stickyTotal.textContent = `${grand} ${currency}`;
    }

    const listEl = document.getElementById("cartItemsList");
    if (listEl) {
      if (!lines.length) {
        listEl.innerHTML = `<p style="text-align:center; color:var(--ink-muted); padding:32px 0;">${
          currentLang === "ar"
            ? "سلة الطلبات فارغة. أضف منتجات للبدء!"
            : "Your basket is empty. Add items to start!"
        }</p>`;
      } else {
        listEl.innerHTML = lines
          .map(
            ({ prod, qty }) => `
          <div class="cart-line-item">
            <div>
              <strong>${escapeHtml(prod.name[currentLang])}</strong>
              <small>${escapeHtml(prod.unit[currentLang])} × ${escapeHtml(prod.price)} ${escapeHtml(currency)}</small>
            </div>
            <div class="cart-line-qty">
              <button type="button" onclick="changeQty('${escapeHtml(prod.id)}', -1)">−</button>
              <strong>${qty}</strong>
              <button type="button" onclick="changeQty('${escapeHtml(prod.id)}', 1)">+</button>
            </div>
          </div>`
          )
          .join("");
      }
    }

    const subEl = document.getElementById("cartSubtotal");
    const delEl = document.getElementById("cartDelivery");
    const grandEl = document.getElementById("cartGrandTotal");
    if (subEl) subEl.textContent = `${subtotal} ${currency}`;
    if (delEl) {
      delEl.textContent =
        delivery === 0
          ? currentLang === "ar"
            ? "مجاني"
            : "Free"
          : `${delivery} ${currency}`;
    }
    if (grandEl) grandEl.textContent = `${grand} ${currency}`;
  }

  window.changeQty = function (productId, delta) {
    const prev = cart.get(productId) || 0;
    const next = prev + delta;
    if (next <= 0) {
      cart.delete(productId);
    } else {
      cart.set(productId, next);
      if (prev === 0 && delta > 0) {
        showToast(currentLang === "ar" ? "✅ تم إضافة المنتج للسلة" : "✅ Added to basket");
      }
    }
    renderProducts();
    updateCartUI();
  };

  function toggleCartDrawer(open) {
    const backdrop = document.getElementById("cartBackdrop");
    if (!backdrop) return;
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  function syncConfigDisplay() {
    const cfg = window.STORE_CONFIG;
    const navName = document.getElementById("storeNameNav");
    const addrEl = document.getElementById("storeAddressDisplay");
    const p1 = document.getElementById("storePhone1");
    const p2 = document.getElementById("storePhone2");
    const hw = document.getElementById("storeHoursWeek");
    const hf = document.getElementById("storeHoursFri");
    if (navName) navName.textContent = cfg.storeName[currentLang];
    if (addrEl) addrEl.textContent = cfg.address[currentLang];
    if (p1) p1.textContent = cfg.phoneDisplay;
    if (p2) p2.textContent = cfg.landlineDisplay;
    if (hw) hw.textContent = cfg.hoursWeek;
    if (hf) hf.textContent = cfg.hoursFri;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });

    const langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "عربي";

    const sInput = document.getElementById("productSearchInput");
    if (sInput) {
      sInput.placeholder =
        lang === "ar"
          ? "ابحث عن منتج (مثال: أرز، لبن، زيت، جبنة)..."
          : "Search items (e.g. Rice, Milk, Oil, Cheese)...";
    }

    const cName = document.getElementById("custName");
    const cAddr = document.getElementById("custAddress");
    const cNotes = document.getElementById("custNotes");
    if (cName) cName.placeholder = lang === "ar" ? "الاسم (مثال: أ. محمود)" : "Your Name";
    if (cAddr) cAddr.placeholder = lang === "ar" ? "العنوان بالتفصيل (الشارع، العمارة، الشقة)" : "Full Delivery Address";
    if (cNotes) cNotes.placeholder = lang === "ar" ? "ملاحظات التوصيل (اختياري)" : "Delivery notes (optional)";

    syncConfigDisplay();
    renderCategoryTabs();
    renderProducts();
    updateCartUI();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage("ar");

    document.getElementById("langBtn")?.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });

    document.getElementById("productSearchInput")?.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderProducts();
    });

    document.getElementById("headerCartBtn")?.addEventListener("click", () => toggleCartDrawer(true));
    document.getElementById("stickyOpenCartBtn")?.addEventListener("click", () => toggleCartDrawer(true));
    document.getElementById("closeCartBtn")?.addEventListener("click", () => toggleCartDrawer(false));
    document.getElementById("cartBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "cartBackdrop") toggleCartDrawer(false);
    });

    document.getElementById("whatsappOrderForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (cart.size === 0) {
        showToast(currentLang === "ar" ? "أضف منتجاً واحداً على الأقل للسلة" : "Please add at least 1 item first");
        return;
      }

      const cfg = window.STORE_CONFIG;
      const currency = cfg.currency[currentLang];
      const name = document.getElementById("custName").value.trim();
      const address = document.getElementById("custAddress").value.trim();
      const notes = document.getElementById("custNotes").value.trim();

      let subtotal = 0;
      const itemsText = [];
      cart.forEach((qty, id) => {
        const prod = (window.PRODUCTS || []).find((p) => p.id === id);
        if (!prod) return;
        const lineTotal = prod.price * qty;
        subtotal += lineTotal;
        itemsText.push(`- ${prod.name[currentLang]} (${prod.unit[currentLang]}) × ${qty} = ${lineTotal} ${currency}`);
      });

      const delivery = Number(cfg.deliveryFee || 0);
      const grand = subtotal + delivery;

      const msgLines =
        currentLang === "ar"
          ? [
              `مرحباً ${cfg.storeName.ar}، طلب جديد من الموقع:`,
              `العميل: ${name}`,
              `العنوان: ${address}`,
              notes ? `ملاحظات: ${notes}` : "",
              "",
              "المنتجات المطلوبة:",
              ...itemsText,
              "",
              `إجمالي المنتجات: ${subtotal} ${currency}`,
              `خدمة التوصيل: ${delivery} ${currency}`,
              `الإجمالي النهائي: ${grand} ${currency}`
            ]
          : [
              `Hello ${cfg.storeName.en}, New Web Order:`,
              `Customer: ${name}`,
              `Address: ${address}`,
              notes ? `Notes: ${notes}` : "",
              "",
              "Ordered Items:",
              ...itemsText,
              "",
              `Subtotal: ${subtotal} ${currency}`,
              `Delivery: ${delivery} ${currency}`,
              `Total: ${grand} ${currency}`
            ];

      const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msgLines.filter(Boolean).join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
})();
