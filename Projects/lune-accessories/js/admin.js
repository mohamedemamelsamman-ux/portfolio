/* ==========================================================================
   LUNE Admin Dashboard JS — Orders, Variants/Stock, Packaging, B2B & Reviews
   ========================================================================== */
(function () {
  'use strict';

  const I18N = {
    ar: {
      'sb.sub': 'لوحة الإدارة',
      'sb.store': 'عرض المتجر المباشر ↗',
      'sb.loginGate': 'معاينة شاشة الدخول',
      'sb.reset': 'إعادة ضبط البيانات',
      'tab.overview': 'نظرة عامة',
      'tab.orders': 'الطلبات والفواتير',
      'tab.products': 'المنتجات والمخزون',
      'tab.packaging': 'البوكسات والتغليف',
      'tab.corporate': 'طلبات الشركات',
      'tab.reviews': 'آراء العميلات',
      'top.portfolio': 'معرض المشاريع',
      'ov.recentOrders': 'أحدث الطلبات الواردة',
      'ov.viewAll': 'عرض الكل →',
      'ov.lowStock': 'تنبيهات نقص المخزون (أقل من 6)',
      'ov.manageStock': 'إدارة المخزون →',
      'ord.searchPh': 'ابحث برقم الطلب (#LN) أو اسم العميل أو الهاتف...',
      'ord.colId': 'رقم الطلب',
      'ord.colCust': 'العميل والمدينة',
      'ord.colWrap': 'التغليف والرسالة',
      'ord.colPay': 'الدفع',
      'ord.colTotal': 'الإجمالي',
      'ord.colStatus': 'الحالة',
      'ord.colAction': 'إجراء',
      'prod.title': 'الكتالوج والـ Variants (Gold / Silver)',
      'prod.sub': 'أي تعديل في المخزون أو السعر هنا ينعكس فوراً في واجهة المتجر.',
      'prod.addBtn': '+ إضافة منتج جديد',
      'prod.saveBtn': 'حفظ ونشر في المتجر',
      'prod.colItem': 'القطعة',
      'prod.colVar': 'النوع / SKU',
      'prod.colPrice': 'السعر',
      'prod.colStock': 'المخزون',
      'prod.colVis': 'الظهور بالمتجر',
      'pkg.boxesTitle': 'أنواع البوكسات الأساسية',
      'pkg.addonsTitle': 'إضافات الهدية (الشموع والكروت)',
      'corp.title': 'طلبات عروض أسعار الشركات (Corporate Gifts)',
      'corp.sub': 'الطلبات المرسلة من فورم الشركات في المتجر تظهر هنا تلقائياً.',
      'corp.colId': 'الكود',
      'corp.colComp': 'الشركة / المسؤول',
      'corp.colQty': 'الكمية والميزانية',
      'corp.colDate': 'تاريخ التسليم',
      'corp.colStatus': 'الحالة',
      'corp.colAct': 'تواصل',
      'rev.title': 'إدارة تقييمات العميلات',
      'common.cancel': 'إلغاء',
      'login.sub': 'معاينة واجهة تسجيل دخول الإدارة (ASP.NET Identity)',
      'login.btn': 'دخول للوحة التحكم'
    },
    en: {
      'sb.sub': 'ADMIN CONSOLE',
      'sb.store': 'View Live Storefront ↗',
      'sb.loginGate': 'Preview Login Screen',
      'sb.reset': 'Reset Demo Data',
      'tab.overview': 'Overview',
      'tab.orders': 'Orders & Slips',
      'tab.products': 'Products & SKUs',
      'tab.packaging': 'Boxes & Add-ons',
      'tab.corporate': 'Corporate Inquiries',
      'tab.reviews': 'Customer Reviews',
      'top.portfolio': 'Portfolio Showcase',
      'ov.recentOrders': 'Recent Storefront Orders',
      'ov.viewAll': 'View All →',
      'ov.lowStock': 'Low Stock Alerts (< 6 units)',
      'ov.manageStock': 'Manage Stock →',
      'ord.searchPh': 'Search by order #LN, customer name or phone...',
      'ord.colId': 'Order #',
      'ord.colCust': 'Customer & City',
      'ord.colWrap': 'Packaging & Gift Card',
      'ord.colPay': 'Payment',
      'ord.colTotal': 'Total',
      'ord.colStatus': 'Status',
      'ord.colAction': 'Action',
      'prod.title': 'Catalog & Variants (Gold / Silver)',
      'prod.sub': 'Stock and price edits here sync directly with the storefront.',
      'prod.addBtn': '+ Add New Piece',
      'prod.saveBtn': 'Save & Publish',
      'prod.colItem': 'Product',
      'prod.colVar': 'Variant / SKU',
      'prod.colPrice': 'Price',
      'prod.colStock': 'Stock',
      'prod.colVis': 'Store Visibility',
      'pkg.boxesTitle': 'Signature Gift Boxes',
      'pkg.addonsTitle': 'Gift Add-ons (Candles & Cards)',
      'corp.title': 'Corporate Gifting Leads (B2B)',
      'corp.sub': 'Inquiries submitted from the storefront appear here live.',
      'corp.colId': 'Code',
      'corp.colComp': 'Company / Contact',
      'corp.colQty': 'Quantity & Budget',
      'corp.colDate': 'Target Date',
      'corp.colStatus': 'Status',
      'corp.colAct': 'Contact',
      'rev.title': 'Manage Featured Reviews',
      'common.cancel': 'Cancel',
      'login.sub': 'ASP.NET Core Identity Admin Sign-In Preview',
      'login.btn': 'Sign In to Dashboard'
    }
  };

  let lang = 'ar';
  let activeTab = 'overview';
  let orderFilter = 'All';
  let orderQuery = '';

  function toast(msg) {
    const el = document.getElementById('adminToast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2400);
  }

  function setLanguage(newLang) {
    lang = newLang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('adminLangBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.placeholder = dict[k];
    });
    document.getElementById('pageTitle').textContent = dict['tab.' + activeTab] || '';
    renderAll();
  }

  function switchTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === 'tab-' + tabId);
    });
    document.getElementById('pageTitle').textContent = I18N[lang]['tab.' + tabId] || tabId;
    document.getElementById('adminSidebar').classList.remove('open');
  }

  function updateSidebarBadges(state) {
    const pendingCount = state.orders.filter(o => o.status === 'Pending').length;
    const lowCount = state.products.reduce((acc, p) => acc + p.variants.filter(v => v.stock <= 5).length, 0);
    const corpNewCount = state.corporateInquiries.filter(c => c.status === 'New').length;

    document.getElementById('badgePendingOrders').textContent = pendingCount;
    document.getElementById('badgeLowStock').textContent = lowCount;
    document.getElementById('badgeNewCorp').textContent = corpNewCount;
  }

  function renderOverview(state) {
    const revenue = state.orders.reduce((s, o) => s + Number(o.total || 0), 0);
    const pendingOrders = state.orders.filter(o => o.status === 'Pending' || o.status === 'Packed').length;
    const lowStockList = [];
    state.products.forEach(p => {
      p.variants.forEach(v => {
        if (v.stock <= 5) lowStockList.push({ product: p, variant: v });
      });
    });
    const newCorp = state.corporateInquiries.filter(c => c.status === 'New').length;

    document.getElementById('kpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">${lang === 'ar' ? 'إجمالي المبيعات المسجلة' : 'Total Order Volume'}</div>
        <div class="kpi-val">${LuneStore.formatEGP(revenue, lang)}</div>
        <div class="kpi-sub">${state.orders.length} ${lang === 'ar' ? 'طلب في النظام' : 'orders tracked'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">${lang === 'ar' ? 'طلبات تحتاج تجهيز/شحن' : 'Active Fulfillment'}</div>
        <div class="kpi-val">${pendingOrders}</div>
        <div class="kpi-sub">${lang === 'ar' ? 'قيد الانتظار والتغليف' : 'Pending & Packed'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">${lang === 'ar' ? 'أصناف أوشكت على النفاد' : 'Low Stock Variants'}</div>
        <div class="kpi-val">${lowStockList.length}</div>
        <div class="kpi-sub">${lang === 'ar' ? 'تحتاج إعادة تعبئة' : '5 units or fewer'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">${lang === 'ar' ? 'طلبات شركات جديدة' : 'New Corporate Leads'}</div>
        <div class="kpi-val">${newCorp}</div>
        <div class="kpi-sub">Corporate Gifts B2B</div>
      </div>
    `;

    document.getElementById('overviewRecentOrders').innerHTML = state.orders.slice(0, 4).map(o => `
      <div class="mini-row">
        <div>
          <strong>#${o.id} — ${o.customerName}</strong>
          <div style="font-size:0.78rem;color:var(--muted);">${o.city} • ${o.paymentMethod}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <strong>${LuneStore.formatEGP(o.total, lang)}</strong>
          <span class="badge badge-${o.status.toLowerCase()}">${o.status}</span>
        </div>
      </div>
    `).join('');

    document.getElementById('overviewLowStock').innerHTML = lowStockList.length
      ? lowStockList.map(entry => `
          <div class="mini-row">
            <div>
              <strong>${lang === 'ar' ? entry.product.nameAr : entry.product.nameEn}</strong>
              <div style="font-size:0.78rem;color:#b91c1c;">${lang === 'ar' ? entry.variant.labelAr : entry.variant.labelEn} • ${entry.variant.stock} ${lang === 'ar' ? 'متبقي' : 'left'}</div>
            </div>
            <button type="button" class="btn-soft" data-restock-pid="${entry.product.id}" data-restock-vid="${entry.variant.id}">+5</button>
          </div>
        `).join('')
      : `<p style="color:var(--muted);margin:8px 0;">${lang === 'ar' ? 'كل المنتجات بكميات آمنة حالياً ✨' : 'All product variants are well stocked ✨'}</p>`;

    document.querySelectorAll('[data-restock-pid]').forEach(btn => {
      btn.addEventListener('click', () => {
        adjustStock(btn.dataset.restockPid, btn.dataset.restockVid, 5);
      });
    });
  }

  function renderOrders(state) {
    const statuses = ['All', 'Pending', 'Packed', 'Shipped', 'Delivered'];
    const filterWrap = document.getElementById('orderStatusFilters');
    filterWrap.innerHTML = statuses.map(s => `
      <button type="button" class="pill-btn ${orderFilter === s ? 'active' : ''}" data-of="${s}">${s}</button>
    `).join('');
    filterWrap.querySelectorAll('.pill-btn').forEach(btn => {
      btn.addEventListener('click', () => { orderFilter = btn.dataset.of; renderOrders(LuneStore.getState()); });
    });

    const q = orderQuery.trim().toLowerCase();
    const list = state.orders.filter(o => {
      const okStatus = orderFilter === 'All' || o.status === orderFilter;
      const hay = `${o.id} ${o.customerName} ${o.phone} ${o.city}`.toLowerCase();
      return okStatus && (!q || hay.includes(q));
    });

    document.getElementById('ordersTableBody').innerHTML = list.map(o => `
      <tr>
        <td><strong>#${o.id}</strong><div style="font-size:0.74rem;color:var(--muted);">${o.createdAt}</div></td>
        <td><strong>${o.customerName}</strong><div style="font-size:0.78rem;color:var(--muted);">${o.phone} • ${o.city}</div></td>
        <td>
          <div style="font-size:0.82rem;">${lang === 'ar' ? o.packagingSummaryAr : o.packagingSummaryEn}</div>
          ${o.giftMessage ? `<small style="color:var(--gold);">💌 ${o.giftMessage}</small>` : ''}
        </td>
        <td><strong>${o.paymentMethod}</strong></td>
        <td><strong>${LuneStore.formatEGP(o.total, lang)}</strong></td>
        <td>
          <select class="status-select" data-order-status="${o.id}">
            ${['Pending', 'Packed', 'Shipped', 'Delivered'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </td>
        <td>
          <button type="button" class="btn-soft" data-view-order="${o.id}">${lang === 'ar' ? 'التفاصيل' : 'Slip'}</button>
        </td>
      </tr>
    `).join('');

    document.querySelectorAll('[data-order-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const st = LuneStore.getState();
        const ord = st.orders.find(x => x.id === sel.dataset.orderStatus);
        if (ord) {
          ord.status = sel.value;
          LuneStore.saveState(st);
          updateSidebarBadges(st);
          renderOverview(st);
          toast(lang === 'ar' ? `تم تحديث حالة #${ord.id} إلى ${ord.status}` : `Updated #${ord.id} to ${ord.status}`);
        }
      });
    });

    document.querySelectorAll('[data-view-order]').forEach(btn => {
      btn.addEventListener('click', () => openOrderSlip(btn.dataset.viewOrder));
    });
  }

  function formatWaHref(phone, text) {
    const digits = String(phone || '').replace(/\D/g, '');
    const intl = digits.startsWith('20') ? digits : (digits.startsWith('0') ? '2' + digits : '20' + digits);
    return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
  }

  function openOrderSlip(orderId) {
    const st = LuneStore.getState();
    const o = st.orders.find(x => x.id === orderId);
    if (!o) return;
    const waHref = formatWaHref(o.phone, `أهلاً ${o.customerName} 🤍 بخصوص طلبك رقم #${o.id} من Lune Accessories`);

    document.getElementById('orderModalContent').innerHTML = `
      <span class="badge badge-${o.status.toLowerCase()}">${o.status}</span>
      <h2 style="margin:8px 0 4px;">${lang === 'ar' ? 'بوليصة تجهيز الطلب' : 'Packing Slip'} #${o.id}</h2>
      <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem;">${o.customerName} • ${o.phone} • ${o.city}<br>${o.address}</p>
      <div style="background:var(--bg);padding:12px;border-radius:12px;margin-bottom:12px;">
        <strong>${lang === 'ar' ? 'التغليف المطلوب:' : 'Gift Packaging:'}</strong>
        <div>${lang === 'ar' ? o.packagingSummaryAr : o.packagingSummaryEn}</div>
        ${o.giftMessage ? `<div style="margin-top:6px;color:var(--gold);">💌 "${o.giftMessage}"</div>` : ''}
      </div>
      <div style="display:grid;gap:6px;margin-bottom:16px;">
        ${(o.items || []).map(it => `<div style="display:flex;justify-content:space-between;"><span>${it.qty}× ${it.nameAr} (${it.variantAr})</span><strong>${LuneStore.formatEGP(it.unitPrice * it.qty, lang)}</strong></div>`).join('')}
        ${o.packagingFee ? `<div style="display:flex;justify-content:space-between;"><span>${lang === 'ar' ? 'رسوم البوكس والإضافات' : 'Gift Box Add-ons'}</span><strong>${LuneStore.formatEGP(o.packagingFee, lang)}</strong></div>` : ''}
        <div style="display:flex;justify-content:space-between;border-top:1px solid var(--border);padding-top:6px;">
          <strong>${lang === 'ar' ? 'الإجمالي شامل الشحن' : 'Total incl. Shipping'}</strong>
          <strong style="color:var(--gold);">${LuneStore.formatEGP(o.total, lang)}</strong>
        </div>
      </div>
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-gold" style="display:block;text-align:center;">
        ${lang === 'ar' ? 'مراسلة العميلة عبر واتساب ↗' : 'Message Customer on WhatsApp ↗'}
      </a>
    `;
    document.getElementById('orderModal').hidden = false;
  }

  function renderProducts(state) {
    const rows = [];
    state.products.forEach(p => {
      p.variants.forEach((v, idx) => {
        rows.push(`
          <tr>
            <td>
              ${idx === 0 ? `<strong>${lang === 'ar' ? p.nameAr : p.nameEn}</strong><div style="font-size:0.75rem;color:var(--muted);">${p.category}</div>` : '<span style="color:var(--muted);">↳ variant</span>'}
            </td>
            <td>
              <span style="display:inline-flex;align-items:center;gap:6px;">
                <span style="width:10px;height:10px;border-radius:50%;background:${v.colorHex};display:inline-block;"></span>
                <strong>${lang === 'ar' ? v.labelAr : v.labelEn}</strong>
              </span>
              <div style="font-size:0.74rem;color:var(--muted);" dir="ltr">${v.sku}</div>
            </td>
            <td><strong>${LuneStore.formatEGP(p.price, lang)}</strong></td>
            <td>
              <div class="stock-ctrl">
                <button type="button" class="stock-btn" data-st-dec="${p.id}|${v.id}">-</button>
                <strong style="min-width:24px;text-align:center;color:${v.stock <= 5 ? '#b91c1c' : 'inherit'}">${v.stock}</strong>
                <button type="button" class="stock-btn" data-st-inc="${p.id}|${v.id}">+</button>
              </div>
            </td>
            <td>
              ${idx === 0 ? `<button type="button" class="pill-btn ${p.isActive !== false ? 'active' : ''}" data-toggle-prod="${p.id}">${p.isActive !== false ? (lang === 'ar' ? 'ظاهر' : 'Active') : (lang === 'ar' ? 'مخفي' : 'Hidden')}</button>` : ''}
            </td>
          </tr>
        `);
      });
    });
    document.getElementById('productsTableBody').innerHTML = rows.join('');

    document.querySelectorAll('[data-st-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [pid, vid] = btn.dataset.stDec.split('|');
        adjustStock(pid, vid, -1);
      });
    });
    document.querySelectorAll('[data-st-inc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [pid, vid] = btn.dataset.stInc.split('|');
        adjustStock(pid, vid, 1);
      });
    });
    document.querySelectorAll('[data-toggle-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = LuneStore.getState();
        const p = st.products.find(x => x.id === btn.dataset.toggleProd);
        if (p) {
          p.isActive = p.isActive === false;
          LuneStore.saveState(st);
          renderAll();
        }
      });
    });
  }

  function adjustStock(pid, vid, delta) {
    const st = LuneStore.getState();
    const p = st.products.find(x => x.id === pid);
    const v = p && p.variants.find(x => x.id === vid);
    if (!v) return;
    v.stock = Math.max(0, v.stock + delta);
    LuneStore.saveState(st);
    renderAll();
    toast(lang === 'ar' ? `تم تحديث مخزون ${v.sku} إلى ${v.stock}` : `Stock for ${v.sku} updated to ${v.stock}`);
  }

  function renderPackaging(state) {
    document.getElementById('adminBoxesList').innerHTML = state.giftBoxes.map(b => `
      <div class="item-tile">
        <div>
          <strong>${lang === 'ar' ? b.nameAr : b.nameEn}</strong>
          <div style="font-size:0.82rem;color:var(--gold);font-weight:700;">${LuneStore.formatEGP(b.price, lang)}</div>
        </div>
        <button type="button" class="pill-btn ${b.isActive !== false ? 'active' : ''}" data-toggle-box="${b.id}">
          ${b.isActive !== false ? (lang === 'ar' ? 'متاح' : 'Active') : (lang === 'ar' ? 'موقوف' : 'Off')}
        </button>
      </div>
    `).join('');

    document.getElementById('adminAddonsList').innerHTML = state.giftAddons.map(a => `
      <div class="item-tile">
        <div>
          <strong>${lang === 'ar' ? a.nameAr : a.nameEn}</strong>
          <div style="font-size:0.82rem;color:var(--gold);font-weight:700;">+${LuneStore.formatEGP(a.price, lang)}</div>
        </div>
        <button type="button" class="pill-btn ${a.isActive !== false ? 'active' : ''}" data-toggle-addon="${a.id}">
          ${a.isActive !== false ? (lang === 'ar' ? 'متاح' : 'Active') : (lang === 'ar' ? 'موقوف' : 'Off')}
        </button>
      </div>
    `).join('');

    document.querySelectorAll('[data-toggle-box]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = LuneStore.getState();
        const b = st.giftBoxes.find(x => x.id === btn.dataset.toggleBox);
        if (b) { b.isActive = b.isActive === false; LuneStore.saveState(st); renderPackaging(st); }
      });
    });
    document.querySelectorAll('[data-toggle-addon]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = LuneStore.getState();
        const a = st.giftAddons.find(x => x.id === btn.dataset.toggleAddon);
        if (a) { a.isActive = a.isActive === false; LuneStore.saveState(st); renderPackaging(st); }
      });
    });
  }

  function renderCorporate(state) {
    document.getElementById('corpTableBody').innerHTML = state.corporateInquiries.map(c => {
      const waHref = formatWaHref(c.phone, `أهلاً ${c.contactName}، بخصوص عرض سعر Corporate Gifts من Lune للشركة ${c.companyName}`);
      return `
        <tr>
          <td><strong>#${c.id}</strong></td>
          <td><strong>${c.companyName}</strong><div style="font-size:0.78rem;color:var(--muted);">${c.contactName} • ${c.phone}</div></td>
          <td><strong>${c.quantityTier}</strong><div style="font-size:0.78rem;color:var(--muted);">${c.budgetPerBox}</div></td>
          <td>${c.targetDate}</td>
          <td>
            <select class="status-select" data-corp-status="${c.id}">
              ${['New', 'Quoted', 'Confirmed', 'Archived'].map(st => `<option value="${st}" ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
          <td><a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-soft">WhatsApp ↗</a></td>
        </tr>
      `;
    }).join('');

    document.querySelectorAll('[data-corp-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const st = LuneStore.getState();
        const item = st.corporateInquiries.find(x => x.id === sel.dataset.corpStatus);
        if (item) {
          item.status = sel.value;
          LuneStore.saveState(st);
          updateSidebarBadges(st);
          renderOverview(st);
          toast(`#${item.id} → ${item.status}`);
        }
      });
    });
  }

  function renderReviews(state) {
    document.getElementById('adminReviewsList').innerHTML = state.reviews.map(r => `
      <div class="item-tile">
        <div>
          <strong>${r.customerName} (${lang === 'ar' ? r.cityAr : r.cityEn}) — ${'★'.repeat(r.rating || 5)}</strong>
          <div style="font-size:0.84rem;color:var(--muted);">${lang === 'ar' ? r.textAr : r.textEn}</div>
        </div>
        <button type="button" class="pill-btn ${r.featured !== false ? 'active' : ''}" data-toggle-rev="${r.id}">
          ${r.featured !== false ? (lang === 'ar' ? 'معروض بالرئيسية' : 'Featured') : (lang === 'ar' ? 'مخفي' : 'Hidden')}
        </button>
      </div>
    `).join('');

    document.querySelectorAll('[data-toggle-rev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = LuneStore.getState();
        const rev = st.reviews.find(x => x.id === btn.dataset.toggleRev);
        if (rev) { rev.featured = rev.featured === false; LuneStore.saveState(st); renderReviews(st); }
      });
    });
  }

  function renderAll() {
    const state = LuneStore.getState();
    updateSidebarBadges(state);
    renderOverview(state);
    renderOrders(state);
    renderProducts(state);
    renderPackaging(state);
    renderCorporate(state);
    renderReviews(state);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jump));
    });

    document.getElementById('openSidebarBtn').addEventListener('click', () => document.getElementById('adminSidebar').classList.add('open'));
    document.getElementById('closeSidebarBtn').addEventListener('click', () => document.getElementById('adminSidebar').classList.remove('open'));
    document.getElementById('adminLangBtn').addEventListener('click', () => setLanguage(lang === 'ar' ? 'en' : 'ar'));
    document.getElementById('orderSearchInput').addEventListener('input', e => { orderQuery = e.target.value; renderOrders(LuneStore.getState()); });
    document.getElementById('closeOrderModalBtn').addEventListener('click', () => { document.getElementById('orderModal').hidden = true; });
    document.getElementById('previewLoginBtn').addEventListener('click', () => { document.getElementById('loginPreviewModal').hidden = false; });
    document.getElementById('closeLoginModalBtn').addEventListener('click', () => { document.getElementById('loginPreviewModal').hidden = true; });
    document.getElementById('loginDemoForm').addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('loginPreviewModal').hidden = true;
      toast(lang === 'ar' ? 'تم محاكاة تسجيل الدخول بنجاح' : 'Identity sign-in simulated');
    });

    document.getElementById('resetDemoBtn').addEventListener('click', () => {
      LuneStore.resetDemo();
      renderAll();
      toast(lang === 'ar' ? 'تمت استعادة البيانات الافتراضية' : 'Demo dataset reset');
    });

    const addForm = document.getElementById('addProductForm');
    document.getElementById('toggleAddProductBtn').addEventListener('click', () => { addForm.hidden = !addForm.hidden; });
    document.getElementById('cancelAddProductBtn').addEventListener('click', () => { addForm.hidden = true; addForm.reset(); });
    addForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(addForm);
      const st = LuneStore.getState();
      const numId = st.products.length + 101;
      const cat = fd.get('category');
      const imgMap = {
        necklaces: 'assets/images/ig-mushaf-locket.jpg',
        bracelets: 'assets/images/ig-pandora-bracelet.jpg',
        sets: 'assets/images/ig-olive-velvet-set.jpg',
        packaging: 'assets/images/ig-giftbox-tied.jpg'
      };
      st.products.unshift({
        id: 'p-' + numId,
        category: cat,
        nameAr: fd.get('nameAr'),
        nameEn: fd.get('nameEn'),
        descAr: 'قطعة مختارة مضافة من لوحة الإدارة.',
        descEn: 'Curated accessory published from Admin Dashboard.',
        badgeAr: 'جديد',
        badgeEn: 'New',
        price: Number(fd.get('price')) || 250,
        oldPrice: null,
        image: imgMap[cat] || 'assets/images/ig-giftbox-tied.jpg',
        isActive: true,
        variants: [
          {
            id: 'v-' + numId + '-1',
            labelAr: fd.get('variantAr'),
            labelEn: fd.get('variantAr'),
            colorHex: '#c79a4b',
            sku: 'LN-NEW-' + numId,
            stock: Number(fd.get('stock')) || 10
          }
        ]
      });
      LuneStore.saveState(st);
      addForm.reset();
      addForm.hidden = true;
      renderAll();
      toast(lang === 'ar' ? 'تمت إضافة المنتج ونشره في المتجر ✨' : 'Product published to Storefront ✨');
    });

    if (location.hash === '#corporate') switchTab('corporate');
    setLanguage('ar');
  });
})();
