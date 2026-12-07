/* ==========================================================================
   LUNE Storefront Vanilla JS — Catalog, Variants, Gift Builder, Cart & B2B
   Reads & persists shared demo data via window.LuneStore
   ========================================================================== */
(function () {
  'use strict';

  const CART_KEY = 'lune_cart_items_v1';

  const I18N = {
    ar: {
      'top.back': 'معرض المشاريع',
      'top.ticker': '✨ شحن لجميع المحافظات • شحن مجاني للطلبات فوق 950 ج.م • ﴿ تَهَادُوا تَحَابُّوا ﴾ 🤍',
      'top.admin': 'لوحة الإدارة (Admin)',
      'nav.catalog': 'الإكسسوارات',
      'nav.builder': 'صمّم هديتك',
      'nav.corporate': 'هدايا الشركات',
      'nav.reviews': 'آراء العميلات',
      'nav.cart': 'الحقيبة',
      'hero.motto': 'LUNE ACCESSORIES • ﴿ تَهَادُوا تَحَابُّوا ﴾ 🤍',
      'hero.title': 'هدية تُحفظ.. وتفاصيل تلمع في كل لحظة.',
      'hero.desc': 'إكسسوارات مختارة ضد تغير اللون في تغليف Lune الفاخر بشريط الستان وشمعة البابل.',
      'hero.ctaShop': 'تسوّقي التشكيلة',
      'hero.ctaBox': 'صمّمي بوكس هديتك ←',
      'catalog.title': 'تشكيلة Lune المختارة',
      'sort.featured': 'الأكثر تميزاً',
      'sort.low': 'السعر: الأقل للأعلى',
      'sort.high': 'السعر: الأعلى للأقل',
      'builder.title': 'صمّمي بوكس هديتك على ذوقك',
      'builder.sub': 'اختاري شكل التغليف، أضيفي شمعة البابل أو باقة الزهور المجففة، واكتبي رسالة الإهداء ليصلك البوكس جاهزاً للتقديم فوراً.',
      'builder.s1': 'اختاري نوع البوكس والتغليف',
      'builder.s2': 'إضافات تدلّع الهدية (اختياري)',
      'builder.s3': 'رسالة كارت الإهداء',
      'builder.recipientPh': 'اسم المُهدى إليها (اختياري — مثلاً: لـ سلمى)',
      'builder.msgPh': 'اكتبي رسالتك الدافئة التي ستُطبع على كارت Lune...',
      'builder.summaryTitle': 'ملخص البوكس المخصص',
      'builder.total': 'إجمالي البوكس والتغليف',
      'builder.addBtn': 'أضيفي البوكس المخصص إلى الحقيبة',
      'builder.hint': '* يمكنك إضافة أي قطعة إكسسوار من المتجر وسيتم وضعها تلقائياً داخل البوكس عند التجهيز.',
      'corp.badge': 'تخصيص شعار الشركة وكروت التهنئة',
      'corp.p1t': 'أسعار جملة مرنة',
      'corp.p1d': 'باقات مخصصة بدءاً من 10 بوكسات',
      'corp.p2t': 'هوية مطابقة لشركتك',
      'corp.p2d': 'أشرطة وكروت وختم باسم المؤسسة',
      'corp.title': 'هدايا الشركات والفعاليات الخاصة',
      'corp.desc': 'نجهّز هدايا الترحيب بالموظفات الجدد، يوم المرأة، الأعياد، وافتتاح العيادات والشركات — اتركي بيانات طلبك وسيصل مباشرة إلى لوحة الإدارة ونرد عليكِ بأفضل عرض سعر.',
      'corp.fCompany': 'اسم الشركة / الجهة *',
      'corp.fContact': 'اسم المسؤول *',
      'corp.fPhone': 'رقم الموبايل / واتساب *',
      'corp.fQty': 'الكمية المتوقعة *',
      'corp.fBudget': 'الميزانية التقريبية للبوكس',
      'corp.fDate': 'موعد التسليم المطلوب',
      'corp.fNotes': 'المناسبة والتفاصيل المقترحة',
      'corp.fNotesPh': 'مثال: 30 بوكس مخمل + سلسلة ذهبية + كارت بشعار الشركة...',
      'corp.submitBtn': 'إرسال طلب عرض السعر',
      'reviews.title': 'ثقة عميلات Lune في كل تفصيلة',
      'footer.tag': '﴿ تَهَادُوا تَحَابُّوا ﴾ 🤍 — هدايا وإكسسوارات نسائية بتغليف يعبّر عن ذوقك.',
      'footer.adminLink': 'دخول لوحة الإدارة التجريبية →',
      'footer.proto': 'نسخة تصميم أولية قابلة للربط المباشر بـ ASP.NET Core MVC + SQL Server',
      'cart.title': 'حقيبة الطلب',
      'cart.checkoutTitle': 'بيانات التوصيل السريع (Guest Checkout)',
      'cart.phName': 'الاسم بالكامل *',
      'cart.phPhone': 'رقم الموبايل / واتساب *',
      'cart.phCity': 'المحافظة / المنطقة *',
      'cart.phAddr': 'العنوان بالتفصيل *',
      'cart.payCod': 'الدفع عند الاستلام (COD)',
      'cart.payInsta': 'تحويل InstaPay',
      'cart.sub': 'المجموع الفرعي',
      'cart.ship': 'الشحن',
      'cart.total': 'الإجمالي',
      'cart.confirmBtn': 'تأكيد الطلب الآن'
    },
    en: {
      'top.back': 'Portfolio Showcase',
      'top.ticker': '✨ Nationwide Delivery • Free Shipping Over 950 EGP • Gifting Love & Shine 🤍',
      'top.admin': 'Admin Dashboard',
      'nav.catalog': 'Accessories',
      'nav.builder': 'Gift Box Studio',
      'nav.corporate': 'Corporate Gifts',
      'nav.reviews': 'Reviews',
      'nav.cart': 'Bag',
      'hero.motto': 'LUNE ATELIER • @LUNE5_7',
      'hero.title': 'Gifting Love, Wrapped to Last.',
      'hero.desc': 'Tarnish-resistant jewelry presented inside Lune signature kraft or velvet boxes with satin ribbons & bubble candles.',
      'hero.ctaShop': 'Shop Collection',
      'hero.ctaBox': 'Build Your Gift Box →',
      'catalog.title': 'Lune Curated Collection',
      'sort.featured': 'Featured First',
      'sort.low': 'Price: Low to High',
      'sort.high': 'Price: High to Low',
      'builder.title': 'Build Your Custom Gift Box',
      'builder.sub': 'Choose your signature box, pair it with a sculpted bubble candle or dried flowers, and write a personal note for the greeting card.',
      'builder.s1': 'Choose Your Gift Box',
      'builder.s2': 'Optional Luxury Add-ons',
      'builder.s3': 'Gift Card Note',
      'builder.recipientPh': 'Recipient Name (Optional — e.g. For Salma)',
      'builder.msgPh': 'Write your heartfelt note for the Lune greeting card...',
      'builder.summaryTitle': 'Custom Gift Summary',
      'builder.total': 'Gift Box & Add-ons Total',
      'builder.addBtn': 'Add Custom Box to Bag',
      'builder.hint': '* Any jewelry piece in your bag will be neatly placed inside this box before sealing.',
      'corp.badge': 'Custom Company Seals & Branded Cards',
      'corp.p1t': 'Flexible Bulk Pricing',
      'corp.p1d': 'Custom corporate tiers starting at 10 boxes',
      'corp.p2t': 'Branded Identity',
      'corp.p2d': 'Matched satin ribbons & company cards',
      'corp.title': 'Corporate Gifts & Special Events',
      'corp.desc': 'From employee onboarding kits to Women’s Day and clinic VIP launches — submit your inquiry below and it appears live in the Admin Dashboard.',
      'corp.fCompany': 'Company / Organization *',
      'corp.fContact': 'Contact Person *',
      'corp.fPhone': 'Phone / WhatsApp *',
      'corp.fQty': 'Estimated Quantity *',
      'corp.fBudget': 'Budget per Box',
      'corp.fDate': 'Target Delivery Date',
      'corp.fNotes': 'Occasion & Customization Notes',
      'corp.fNotesPh': 'e.g. 30 burgundy velvet boxes + gold necklace + company logo seal...',
      'corp.submitBtn': 'Request Corporate Quote',
      'reviews.title': 'Loved by Lune Customers',
      'footer.tag': 'Gifting Love & Shine 🤍 — Women’s jewelry & luxury gift packaging crafted in Egypt.',
      'footer.adminLink': 'Open Prototype Admin Panel →',
      'footer.proto': 'Interactive UI prototype ready for ASP.NET Core MVC + SQL Server implementation',
      'cart.title': 'Your Bag',
      'cart.checkoutTitle': 'Quick Delivery Details (Guest Checkout)',
      'cart.phName': 'Full Name *',
      'cart.phPhone': 'Mobile / WhatsApp *',
      'cart.phCity': 'City / District *',
      'cart.phAddr': 'Street Address *',
      'cart.payCod': 'Cash on Delivery (COD)',
      'cart.payInsta': 'InstaPay Transfer',
      'cart.sub': 'Subtotal',
      'cart.ship': 'Shipping',
      'cart.total': 'Grand Total',
      'cart.confirmBtn': 'Confirm Order Now'
    }
  };

  let lang = 'ar';
  let activeCategory = 'all';
  let sortMode = 'featured';
  let selectedVariants = {};
  let selectedBoxId = 'box-kraft';
  let selectedAddonIds = new Set(['add-candle', 'add-card']);
  let heroSlideIdx = 0;
  let heroTimer = null;
  let cart = loadCart();

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }

  function showToast(msg) {
    const el = document.getElementById('luneToast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function applyLanguage(newLang) {
    lang = newLang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langToggleBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.placeholder = dict[k];
    });

    renderHeroSlider();
    renderCategoryFilters();
    renderProducts();
    renderGiftBuilder();
    renderReviews();
    renderCart();
  }

  function renderHeroSlider() {
    const state = LuneStore.getState();
    const slides = state.heroSlides || [];
    if (!slides.length) return;
    if (heroSlideIdx >= slides.length) heroSlideIdx = 0;

    const stage = document.getElementById('heroSlidesStage');
    const dots = document.getElementById('heroSliderDots');
    if (!stage || !dots) return;

    if (!stage.dataset.built) {
      stage.innerHTML = slides.map((s, idx) => `
        <div class="hero-slide-layer ${idx === heroSlideIdx ? 'active' : ''}" data-slide="${idx}">
          <img src="${s.image}" alt="" class="hero-slide-blur" aria-hidden="true" />
          <img src="${s.image}" alt="${lang === 'ar' ? s.titleAr : s.titleEn}" class="hero-slide-focus" />
        </div>
      `).join('');

      dots.innerHTML = slides.map((_, idx) => `
        <button type="button" class="hero-dot-bar ${idx === heroSlideIdx ? 'active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>
      `).join('');

      dots.querySelectorAll('.hero-dot-bar').forEach(btn => {
        btn.addEventListener('click', () => {
          heroSlideIdx = Number(btn.dataset.dot);
          renderHeroSlider();
          startHeroAutoplay();
        });
      });
      stage.dataset.built = '1';
    }

    stage.querySelectorAll('.hero-slide-layer').forEach((layer, idx) => {
      layer.classList.toggle('active', idx === heroSlideIdx);
    });
    dots.querySelectorAll('.hero-dot-bar').forEach((bar, idx) => {
      bar.classList.toggle('active', idx === heroSlideIdx);
    });

    const cur = slides[heroSlideIdx];
    const kickerEl = document.getElementById('heroSlideKicker');
    const titleEl = document.getElementById('heroSlideTitle');
    const subEl = document.getElementById('heroSlideSub');
    if (kickerEl) kickerEl.textContent = lang === 'ar' ? cur.kickerAr : cur.kickerEn;
    if (titleEl) titleEl.textContent = lang === 'ar' ? cur.titleAr : cur.titleEn;
    if (subEl) subEl.textContent = lang === 'ar' ? cur.subAr : cur.subEn;
  }

  function stepHeroSlide(delta) {
    const slides = (LuneStore.getState().heroSlides || []);
    if (!slides.length) return;
    heroSlideIdx = (heroSlideIdx + delta + slides.length) % slides.length;
    renderHeroSlider();
  }

  function startHeroAutoplay() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => stepHeroSlide(1), 5200);
  }

  function renderCategoryFilters() {
    const state = LuneStore.getState();
    const wrap = document.getElementById('categoryFilters');
    wrap.innerHTML = state.categories.map(cat => `
      <button type="button" class="cat-pill ${cat.id === activeCategory ? 'active' : ''}" data-cat="${cat.id}">
        ${lang === 'ar' ? cat.labelAr : cat.labelEn}
      </button>
    `).join('');

    wrap.querySelectorAll('.cat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderCategoryFilters();
        renderProducts();
      });
    });
  }

  function getActiveVariant(product) {
    const vid = selectedVariants[product.id];
    return product.variants.find(v => v.id === vid) || product.variants[0];
  }

  function renderProducts() {
    const state = LuneStore.getState();
    let list = state.products.filter(p => p.isActive !== false);
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory);
    }
    if (sortMode === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') list.sort((a, b) => b.price - a.price);

    const grid = document.getElementById('productsGrid');
    grid.innerHTML = list.map(product => {
      const v = getActiveVariant(product);
      const stock = v ? v.stock : 0;
      const stockClass = stock === 0 ? 'out' : stock <= 5 ? 'low' : '';
      const stockText = stock === 0
        ? (lang === 'ar' ? 'نفدت الكمية' : 'Out of Stock')
        : stock <= 5
          ? (lang === 'ar' ? `متبقي ${stock} فقط` : `Only ${stock} left`)
          : (lang === 'ar' ? `متوفر (${stock})` : `In Stock (${stock})`);

      const swatches = product.variants.map(variant => `
        <button type="button" class="swatch-btn ${variant.id === v.id ? 'active' : ''}"
                data-pid="${product.id}" data-vid="${variant.id}">
          <span class="swatch-dot" style="background:${variant.colorHex}"></span>
          <span>${lang === 'ar' ? variant.labelAr : variant.labelEn}</span>
        </button>
      `).join('');

      return `
        <article class="product-card">
          <div class="product-media">
            <img src="${product.image}" alt="${lang === 'ar' ? product.nameAr : product.nameEn}" loading="lazy" />
            <span class="product-badge">${lang === 'ar' ? product.badgeAr : product.badgeEn}</span>
            <span class="stock-chip ${stockClass}">${stockText}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${lang === 'ar' ? product.nameAr : product.nameEn}</h3>
            <p class="product-desc">${lang === 'ar' ? product.descAr : product.descEn}</p>
            <div class="variant-row">
              <div class="swatch-group">${swatches}</div>
            </div>
            <div class="price-row">
              <strong class="price-current">${LuneStore.formatEGP(product.price, lang)}</strong>
              ${product.oldPrice ? `<span class="price-old">${LuneStore.formatEGP(product.oldPrice, lang)}</span>` : ''}
            </div>
            <div class="card-actions">
              <button type="button" class="btn-add-sm" data-add-pid="${product.id}" ${stock === 0 ? 'disabled' : ''}>
                ${stock === 0 ? (lang === 'ar' ? 'غير متوفر' : 'Sold Out') : (lang === 'ar' ? 'أضيفي للحقيبة' : 'Add to Bag')}
              </button>
              <button type="button" class="btn-view-sm" data-view-pid="${product.id}">
                ${lang === 'ar' ? 'تفاصيل' : 'Details'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedVariants[btn.dataset.pid] = btn.dataset.vid;
        renderProducts();
      });
    });

    grid.querySelectorAll('[data-add-pid]').forEach(btn => {
      btn.addEventListener('click', () => addProductToCart(btn.dataset.addPid));
    });

    grid.querySelectorAll('[data-view-pid]').forEach(btn => {
      btn.addEventListener('click', () => openQuickView(btn.dataset.viewPid));
    });
  }

  function addProductToCart(productId) {
    const state = LuneStore.getState();
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    const variant = getActiveVariant(product);
    if (!variant || variant.stock <= 0) return;

    const existing = cart.find(i => i.type === 'product' && i.productId === product.id && i.variantId === variant.id);
    if (existing) {
      if (existing.qty >= variant.stock) {
        showToast(lang === 'ar' ? 'وصلت للحد المتاح في المخزون' : 'Max available stock reached');
        return;
      }
      existing.qty += 1;
    } else {
      cart.push({
        uid: `${product.id}-${variant.id}`,
        type: 'product',
        productId: product.id,
        variantId: variant.id,
        nameAr: product.nameAr,
        nameEn: product.nameEn,
        subAr: variant.labelAr,
        subEn: variant.labelEn,
        unitPrice: product.price,
        qty: 1
      });
    }
    saveCart();
    openCartDrawer();
    showToast(lang === 'ar' ? 'تمت الإضافة إلى حقيبة Lune ✨' : 'Added to your Lune bag ✨');
  }

  function openQuickView(productId) {
    const state = LuneStore.getState();
    const p = state.products.find(x => x.id === productId);
    if (!p) return;
    const v = getActiveVariant(p);

    const modal = document.getElementById('luneModal');
    const body = document.getElementById('luneModalBody');
    body.innerHTML = `
      <div style="display:grid;gap:18px;">
        <img src="${p.image}" alt="${p.nameEn}" style="width:100%;max-height:280px;object-fit:cover;border-radius:16px;" />
        <div>
          <span class="section-kicker" dir="ltr">SKU: ${v ? v.sku : 'LUNE'}</span>
          <h3 style="margin:4px 0 8px;">${lang === 'ar' ? p.nameAr : p.nameEn}</h3>
          <p style="margin:0 0 12px;color:var(--ink-secondary);">${lang === 'ar' ? p.descAr : p.descEn}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <strong style="font-size:1.25rem;color:var(--gold-dark);">${LuneStore.formatEGP(p.price, lang)}</strong>
            <span style="font-size:0.86rem;color:var(--ink-muted);">${lang === 'ar' ? v.labelAr : v.labelEn} • ${v.stock} ${lang === 'ar' ? 'قطعة' : 'in stock'}</span>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="modalAddBtn" ${v.stock === 0 ? 'disabled' : ''}>
            ${lang === 'ar' ? 'أضيفي القطعة للحقيبة' : 'Add Piece to Bag'}
          </button>
          ${p.igUrl ? `<a href="${p.igUrl}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;margin-top:10px;font-size:0.84rem;color:var(--gold-dark);font-weight:700;">${lang === 'ar' ? 'عرض المنشور الأصلي على إنستجرام ↗' : 'View Original Post on Instagram ↗'}</a>` : ''}
        </div>
      </div>
    `;
    modal.hidden = false;
    document.getElementById('modalAddBtn').addEventListener('click', () => {
      modal.hidden = true;
      addProductToCart(p.id);
    });
  }

  function renderGiftBuilder() {
    const state = LuneStore.getState();
    const activeBoxes = state.giftBoxes.filter(b => b.isActive !== false);
    const activeAddons = state.giftAddons.filter(a => a.isActive !== false);

    if (!activeBoxes.some(b => b.id === selectedBoxId) && activeBoxes.length) {
      selectedBoxId = activeBoxes[0].id;
    }

    const boxWrap = document.getElementById('giftBoxOptions');
    boxWrap.innerHTML = activeBoxes.map(b => `
      <button type="button" class="option-tile ${b.id === selectedBoxId ? 'active' : ''}" data-box-id="${b.id}">
        <strong>${lang === 'ar' ? b.nameAr : b.nameEn}</strong>
        <span>${LuneStore.formatEGP(b.price, lang)}</span>
      </button>
    `).join('');

    boxWrap.querySelectorAll('.option-tile').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedBoxId = btn.dataset.boxId;
        renderGiftBuilder();
      });
    });

    const addonWrap = document.getElementById('giftAddonOptions');
    addonWrap.innerHTML = activeAddons.map(a => {
      const checked = selectedAddonIds.has(a.id);
      return `
        <label class="addon-check-card ${checked ? 'checked' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <input type="checkbox" value="${a.id}" ${checked ? 'checked' : ''} />
            <span style="font-size:0.8rem;font-weight:700;color:var(--gold-dark);">+${LuneStore.formatEGP(a.price, lang)}</span>
          </div>
          <strong style="font-size:0.85rem;">${lang === 'ar' ? a.nameAr : a.nameEn}</strong>
        </label>
      `;
    }).join('');

    addonWrap.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', () => {
        if (chk.checked) selectedAddonIds.add(chk.value);
        else selectedAddonIds.delete(chk.value);
        renderGiftBuilder();
      });
    });

    updateBuilderSummary(activeBoxes, activeAddons);
  }

  function updateBuilderSummary(activeBoxes, activeAddons) {
    const box = activeBoxes.find(b => b.id === selectedBoxId) || activeBoxes[0];
    const addons = activeAddons.filter(a => selectedAddonIds.has(a.id));
    let total = box ? box.price : 0;

    const lines = [];
    if (box) {
      lines.push(`<li><span>${lang === 'ar' ? box.nameAr : box.nameEn}</span><strong>${LuneStore.formatEGP(box.price, lang)}</strong></li>`);
    }
    addons.forEach(a => {
      total += a.price;
      lines.push(`<li><span>+ ${lang === 'ar' ? a.nameAr : a.nameEn}</span><strong>${LuneStore.formatEGP(a.price, lang)}</strong></li>`);
    });

    document.getElementById('builderSummaryLines').innerHTML = lines.join('');
    document.getElementById('builderTotalPrice').textContent = LuneStore.formatEGP(total, lang);

    const rec = document.getElementById('giftRecipientInput').value.trim();
    const msg = document.getElementById('giftMessageInput').value.trim();
    const previewEl = document.getElementById('builderNotePreview');
    if (rec || msg) {
      previewEl.textContent = `${rec ? rec + ': ' : ''}"${msg || '...'}"`;
      previewEl.style.display = 'block';
    } else {
      previewEl.style.display = 'none';
    }
  }

  function addCustomBoxToCart() {
    const state = LuneStore.getState();
    const box = state.giftBoxes.find(b => b.id === selectedBoxId);
    if (!box) return;
    const addons = state.giftAddons.filter(a => selectedAddonIds.has(a.id));
    const total = box.price + addons.reduce((sum, a) => sum + a.price, 0);
    const rec = document.getElementById('giftRecipientInput').value.trim();
    const msg = document.getElementById('giftMessageInput').value.trim();

    const addonNamesAr = addons.map(a => a.nameAr).join(' + ');
    const addonNamesEn = addons.map(a => a.nameEn).join(' + ');

    cart.push({
      uid: 'box-' + Date.now(),
      type: 'giftbox',
      nameAr: `بوكس هدية مخصص (${box.nameAr})`,
      nameEn: `Custom Gift Box (${box.nameEn})`,
      subAr: addonNamesAr || 'تغليف أساسي',
      subEn: addonNamesEn || 'Standard Wrap',
      giftMessage: [rec, msg].filter(Boolean).join(' — '),
      unitPrice: total,
      qty: 1
    });
    saveCart();
    openCartDrawer();
    showToast(lang === 'ar' ? 'تمت إضافة البوكس المخصص للحقيبة 🎁' : 'Custom gift box added to bag 🎁');
  }

  function renderReviews() {
    const state = LuneStore.getState();
    const featured = state.reviews.filter(r => r.featured !== false);
    document.getElementById('reviewsGrid').innerHTML = featured.map(r => `
      <article class="review-card">
        <div class="review-stars">${'★'.repeat(r.rating || 5)}</div>
        <p class="review-text">“${lang === 'ar' ? r.textAr : r.textEn}”</p>
        <div class="review-author">${r.customerName} • <span style="color:var(--ink-muted);font-weight:500;">${lang === 'ar' ? r.cityAr : r.cityEn}</span></div>
      </article>
    `).join('');
  }

  function renderCart() {
    const state = LuneStore.getState();
    const count = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCountBadge').textContent = count;

    const body = document.getElementById('cartItemsContainer');
    const checkoutBox = document.getElementById('checkoutBox');

    if (!cart.length) {
      checkoutBox.hidden = true;
      body.innerHTML = `<p style="text-align:center;color:var(--ink-muted);padding:36px 12px;">${lang === 'ar' ? 'حقيبة الطلب فارغة حالياً — اختاري قطعة إكسسوار أو صمّمي بوكس هدية ✨' : 'Your bag is currently empty — pick a piece or customize a gift box ✨'}</p>`;
      return;
    }

    checkoutBox.hidden = false;
    body.innerHTML = cart.map(item => `
      <div class="cart-item-row">
        <div>
          <strong>${lang === 'ar' ? item.nameAr : item.nameEn}</strong>
          <small>${lang === 'ar' ? item.subAr : item.subEn}</small>
          ${item.giftMessage ? `<small style="color:var(--gold-dark);">💌 ${item.giftMessage}</small>` : ''}
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-dec="${item.uid}">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.uid}">+</button>
            <button type="button" class="qty-btn" data-qty-del="${item.uid}" style="margin-inline-start:6px;color:#b91c1c;">✕</button>
          </div>
        </div>
        <strong style="white-space:nowrap;color:var(--gold-dark);">${LuneStore.formatEGP(item.unitPrice * item.qty, lang)}</strong>
      </div>
    `).join('');

    body.querySelectorAll('[data-qty-dec]').forEach(btn => btn.addEventListener('click', () => updateQty(btn.dataset.qtyDec, -1)));
    body.querySelectorAll('[data-qty-inc]').forEach(btn => btn.addEventListener('click', () => updateQty(btn.dataset.qtyInc, 1)));
    body.querySelectorAll('[data-qty-del]').forEach(btn => btn.addEventListener('click', () => removeCartItem(btn.dataset.qtyDel)));

    const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const shipping = subtotal >= state.brand.freeShippingThreshold ? 0 : state.brand.shippingFee;
    const grand = subtotal + shipping;

    document.getElementById('cartSubtotalEl').textContent = LuneStore.formatEGP(subtotal, lang);
    document.getElementById('cartShippingEl').textContent = shipping === 0
      ? (lang === 'ar' ? 'مجاني ✨' : 'Free ✨')
      : LuneStore.formatEGP(shipping, lang);
    document.getElementById('cartGrandTotalEl').textContent = LuneStore.formatEGP(grand, lang);
  }

  function updateQty(uid, delta) {
    const item = cart.find(i => i.uid === uid);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.uid !== uid);
    saveCart();
  }

  function removeCartItem(uid) {
    cart = cart.filter(i => i.uid !== uid);
    saveCart();
  }

  function openCartDrawer() {
    document.getElementById('cartBackdrop').hidden = false;
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    document.getElementById('cartBackdrop').hidden = true;
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (!cart.length) return;

    const fd = new FormData(e.target);
    const state = LuneStore.getState();
    const orderId = LuneStore.nextOrderId(state);

    const productItems = cart.filter(i => i.type === 'product');
    const boxItems = cart.filter(i => i.type === 'giftbox');
    const packagingFee = boxItems.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const shippingFee = subtotal >= state.brand.freeShippingThreshold ? 0 : state.brand.shippingFee;
    const total = subtotal + shippingFee;

    // Decrement product variant stock in shared prototype state
    productItems.forEach(ci => {
      const p = state.products.find(x => x.id === ci.productId);
      const v = p && p.variants.find(x => x.id === ci.variantId);
      if (v) v.stock = Math.max(0, v.stock - ci.qty);
    });

    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      customerName: fd.get('customerName'),
      phone: fd.get('phone'),
      city: fd.get('city'),
      address: fd.get('address'),
      paymentMethod: fd.get('paymentMethod'),
      status: 'Pending',
      giftMessage: boxItems.map(b => b.giftMessage).filter(Boolean).join(' | '),
      packagingSummaryAr: boxItems.length ? boxItems.map(b => `${b.nameAr} (${b.subAr})`).join(' + ') : 'تغليف Lune القياسي',
      packagingSummaryEn: boxItems.length ? boxItems.map(b => `${b.nameEn} (${b.subEn})`).join(' + ') : 'Standard Lune Wrap',
      items: productItems.map(i => ({
        nameAr: i.nameAr,
        variantAr: i.subAr,
        qty: i.qty,
        unitPrice: i.unitPrice
      })),
      packagingFee,
      shippingFee,
      total
    };

    state.orders.unshift(newOrder);
    LuneStore.saveState(state);

    cart = [];
    saveCart();
    e.target.reset();
    closeCartDrawer();
    renderProducts();

    const waText = encodeURIComponent(`مرحباً Lune 🤍 تم تسجيل طلب جديد برقم ${orderId} — الإجمالي: ${total} ج.م`);
    const waUrl = `https://wa.me/${state.brand.whatsappNumber}?text=${waText}`;

    const modal = document.getElementById('luneModal');
    document.getElementById('luneModalBody').innerHTML = `
      <div style="text-align:center;padding:12px 6px;">
        <div style="font-size:2.4rem;">🎁✨</div>
        <h3 style="margin:6px 0;">${lang === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Order Received Successfully!'}</h3>
        <p style="color:var(--ink-secondary);margin-bottom:14px;">
          ${lang === 'ar' ? `رقم الطلب: <strong>#${orderId}</strong> — ظهر الآن فوراً في لوحة الإدارة (Admin Panel).` : `Order <strong>#${orderId}</strong> is now live in the Admin Dashboard.`}
        </p>
        <div style="display:grid;gap:10px;margin-top:16px;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${lang === 'ar' ? 'تأكيد / إرسال إيصال على واتساب (01039679020)' : 'Message WhatsApp (01039679020)'}
          </a>
          <a href="admin.html" class="btn btn-outline">
            ${lang === 'ar' ? 'معاينة الطلب في لوحة الإدارة →' : 'View Order in Admin Panel →'}
          </a>
        </div>
      </div>
    `;
    modal.hidden = false;
  }

  function handleCorporateSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const state = LuneStore.getState();
    const corpId = LuneStore.nextCorpId(state);

    state.corporateInquiries.unshift({
      id: corpId,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      companyName: fd.get('companyName'),
      contactName: fd.get('contactName'),
      phone: fd.get('phone'),
      quantityTier: fd.get('quantityTier'),
      occasionAr: fd.get('notes') || 'هدايا شركات مخصصة',
      occasionEn: fd.get('notes') || 'Custom Corporate Gifting',
      budgetPerBox: fd.get('budgetPerBox') || '350 EGP',
      targetDate: fd.get('targetDate') || '—',
      notes: fd.get('notes') || '',
      status: 'New'
    });
    LuneStore.saveState(state);
    e.target.reset();

    const fb = document.getElementById('corpFeedback');
    fb.hidden = false;
    fb.innerHTML = lang === 'ar'
      ? `تم تسجيل طلب الشركة برقم <strong>#${corpId}</strong> — يمكنك معاينته الآن في <a href="admin.html#corporate" style="text-decoration:underline;">لوحة الإدارة</a>.`
      : `Inquiry <strong>#${corpId}</strong> saved — preview it live in the <a href="admin.html#corporate" style="text-decoration:underline;">Admin Panel</a>.`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('langToggleBtn').addEventListener('click', () => applyLanguage(lang === 'ar' ? 'en' : 'ar'));
    document.getElementById('sortSelect').addEventListener('change', e => { sortMode = e.target.value; renderProducts(); });
    document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('closeModalBtn').addEventListener('click', () => { document.getElementById('luneModal').hidden = true; });
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileNavPanel').classList.toggle('open');
    });

    document.getElementById('giftRecipientInput').addEventListener('input', () => renderGiftBuilder());
    document.getElementById('giftMessageInput').addEventListener('input', () => renderGiftBuilder());
    document.getElementById('addCustomBoxBtn').addEventListener('click', addCustomBoxToCart);
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);
    document.getElementById('corporateForm').addEventListener('submit', handleCorporateSubmit);

    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    const heroSec = document.getElementById('hero');
    if (prevBtn) prevBtn.addEventListener('click', () => { stepHeroSlide(-1); startHeroAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stepHeroSlide(1); startHeroAutoplay(); });
    if (heroSec) {
      heroSec.addEventListener('mouseenter', () => clearInterval(heroTimer));
      heroSec.addEventListener('mouseleave', startHeroAutoplay);
      let startX = null;
      heroSec.addEventListener('pointerdown', e => { startX = e.clientX; });
      heroSec.addEventListener('pointerup', e => {
        if (startX === null) return;
        const diff = e.clientX - startX;
        startX = null;
        if (Math.abs(diff) > 45) {
          stepHeroSlide(diff > 0 ? -1 : 1);
          startHeroAutoplay();
        }
      });
    }

    applyLanguage('ar');
    startHeroAutoplay();
  });
})();
