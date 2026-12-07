/* ==========================================================================
   LUNE Accessories & Gifts — Shared Storefront & Admin State
   Grounded in actual products & packaging from Instagram @lune5_7
   (Prices are editable anytime via admin.html before connecting SQL Server)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'lune_accessories_prototype_v2';

  const DEFAULT_DATA = {
    brand: {
      name: 'Lune',
      subtitleAr: 'إكسسوارات وهدايا نسائية وهدايا شركات',
      subtitleEn: 'Accessories & Gifts for Women • Corporate Gifts',
      phoneDisplay: '01039679020',
      whatsappNumber: '201039679020',
      instagramHandle: '@lune5_7',
      instagramUrl: 'https://www.instagram.com/lune5_7/',
      tiktokHandle: '@lune..57',
      tiktokUrl: 'https://www.tiktok.com/@lune..57',
      mottoAr: '﴿ تَهَادُوا تَحَابُّوا ﴾ 🤍',
      mottoEn: 'Gifting Love & Timeless Shine 🤍',
      shippingFee: 65,
      freeShippingThreshold: 950
    },

    heroSlides: [
      {
        id: 'hs-1',
        image: 'assets/images/ig-giftbox-tied.jpg',
        kickerAr: 'PACKED WITH LOVE • @LUNE5_7',
        kickerEn: 'PACKED WITH LOVE • @LUNE5_7',
        titleAr: 'من بنت بتحب التفاصيل.. لكل بنت بتحب التميز.',
        titleEn: 'Thoughtful Details, Wrapped to Cherish.',
        subAr: 'كل باكدج في Lune معمول بحب واهتمام بشريط الستان وشمعة البابل وختم البراند.',
        subEn: 'Signature kraft gift boxes tied in white satin with scented bubble candles and custom cards.'
      },
      {
        id: 'hs-2',
        image: 'assets/images/ig-mushaf-locket.jpg',
        kickerAr: 'PURE STAINLESS STEEL 316',
        kickerEn: 'PURE STAINLESS STEEL 316',
        titleAr: 'سلسلة المصحف.. فخامة كالذهب بظبط.',
        titleEn: 'Engraved Book Locket on Gold Rope Chain.',
        subAr: 'استانلس بيور عيار 316 ثابت اللون مع قفل محكم يفتح لإضافة صورة أو ذكرى.',
        subEn: 'Tarnish-resistant 316L stainless steel with a hinged keepsake locket design.'
      },
      {
        id: 'hs-3',
        image: 'assets/images/ig-leaf-collar.jpg',
        kickerAr: 'STATEMENT COLLECTION',
        kickerEn: 'STATEMENT COLLECTION',
        titleAr: 'كوليه أوراق الشجر لحضور يخطف الأنظار.',
        titleEn: 'Botanical Crystal Collar Statements.',
        subAr: 'قطع بارزة مرصعة بالكريستال تناسب السهرات والمناسبات الخاصة.',
        subEn: 'Sculpted leaf silhouettes illuminated with fine crystal pavé.'
      },
      {
        id: 'hs-4',
        image: 'assets/images/ig-giftbox-jewelry.jpg',
        kickerAr: 'READY-TO-GIFT BOXES',
        kickerEn: 'READY-TO-GIFT BOXES',
        titleAr: 'تجهيز كامل لبوكسات الهدايا والشركات.',
        titleEn: 'Curated Sets Ready Inside Every Box.',
        subAr: 'تغليف ورق Lune النباتي الفاخر مع كارت تهنئة باسم من تحبين.',
        subEn: 'Layered floral tissue wrap, branded wax seal, and coordinated jewelry pieces.'
      }
    ],

    categories: [
      { id: 'all', labelAr: 'الكل', labelEn: 'All Pieces' },
      { id: 'necklaces', labelAr: 'سلاسل وكوليهات', labelEn: 'Necklaces' },
      { id: 'bracelets', labelAr: 'أساور وانسيالات', labelEn: 'Bracelets' },
      { id: 'sets', labelAr: 'أطقم فاخرة', labelEn: 'Jewelry Sets' },
      { id: 'packaging', labelAr: 'بوكسات وباكدج', labelEn: 'Gift Boxes' }
    ],

    products: [
      {
        id: 'p-101',
        category: 'necklaces',
        nameAr: 'سلسلة المصحف — استانلس بيور عيار 316',
        nameEn: '316L Stainless Steel Mushaf Book Locket',
        descAr: 'سلسلة مجدولة مطلية كلون الذهب تماماً مع دلاية المصحف القابلة للفتح — استانلس بيور لا يتغير لونه.',
        descEn: 'Pure 316L stainless steel rope-chain necklace with a detailed hinged Quran/book locket in lasting gold tone.',
        badgeAr: 'من أحدث البوستات',
        badgeEn: 'IG Favorite',
        price: 340,
        oldPrice: null,
        image: 'assets/images/ig-mushaf-locket.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/p/DglTBRIEfro/',
        isActive: true,
        variants: [
          { id: 'v-101-g', labelAr: 'ذهبي عيار 316', labelEn: 'Gold Tone 316L', colorHex: '#c79a4b', sku: 'LN-MSH-316G', stock: 12 },
          { id: 'v-101-pair', labelAr: 'طقم سلسلتين', labelEn: 'Duo Set', colorHex: '#e2bd70', sku: 'LN-MSH-DUO', stock: 5 }
        ]
      },
      {
        id: 'p-102',
        category: 'necklaces',
        nameAr: 'كوليه أوراق الشجر المرصع بالكريستال (حجم كبير)',
        nameEn: 'Statement Leaf & Crystal Y-Necklace',
        descAr: 'أشيك كوليه بحجم كبير وتصميم أوراق متدرجة مرصعة بفصوص لامعة للمناسبات والسهرات.',
        descEn: 'Eye-catching cascading leaf Y-collar embellished with shimmering pavé crystals on warm gold links.',
        badgeAr: 'تصميم مميز',
        badgeEn: 'Statement',
        price: 420,
        oldPrice: null,
        image: 'assets/images/ig-leaf-collar.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/p/DglQrCAEXMM/',
        isActive: true,
        variants: [
          { id: 'v-102-g', labelAr: 'ذهبي شامبين', labelEn: 'Champagne Gold', colorHex: '#d1a24e', sku: 'LN-COL-204G', stock: 8 }
        ]
      },
      {
        id: 'p-103',
        category: 'bracelets',
        nameAr: 'الانسيال الباندورا الشداد بكل ألوانه',
        nameEn: 'Crystal Heart Drawstring Bracelet (5 Colors)',
        descAr: 'انسيال تنس فضي لامع بقفل شداد عملي ودلاية قلب ملونة — متاح بـ 5 ألوان جذابة.',
        descEn: 'Adjustable slider tennis bracelet with pavé frame and colored heart stone in 5 signature shades.',
        badgeAr: '5 ألوان متاحة',
        badgeEn: '5 Colors',
        price: 265,
        oldPrice: null,
        image: 'assets/images/ig-pandora-bracelet.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/reel/DglNcUwt-N-/',
        isActive: true,
        variants: [
          { id: 'v-103-pu', labelAr: 'موف أرجواني', labelEn: 'Amethyst Purple', colorHex: '#7e3af2', sku: 'LN-BND-PUR', stock: 10 },
          { id: 'v-103-bl', labelAr: 'أزرق سماوي', labelEn: 'Sky Blue', colorHex: '#60a5fa', sku: 'LN-BND-BLU', stock: 9 },
          { id: 'v-103-gr', labelAr: 'أخضر زمردي', labelEn: 'Emerald', colorHex: '#059669', sku: 'LN-BND-GRN', stock: 7 },
          { id: 'v-103-rd', labelAr: 'أحمر ياقوتي', labelEn: 'Ruby Red', colorHex: '#dc2626', sku: 'LN-BND-RED', stock: 4 },
          { id: 'v-103-wh', labelAr: 'أبيض شفاف', labelEn: 'Clear Crystal', colorHex: '#e5e7eb', sku: 'LN-BND-CLR', stock: 11 }
        ]
      },
      {
        id: 'p-104',
        category: 'packaging',
        nameAr: 'باكدج Lune الفاخر بالتغليف الكامل + شمعة بابل',
        nameEn: 'Lune Signature Kraft Box + Satin & Candle Bundle',
        descAr: 'بوكس كرافت مربوط بشريط ستان أبيض وختم Lune + شمعة بابل بيضاء + كارت شكر مطبوع.',
        descEn: 'Hand-wrapped kraft gift box finished with white satin ribbon, Lune logo seal, bubble candle & card.',
        badgeAr: 'تغليف Lune الأصلي',
        badgeEn: 'Original Wrap',
        price: 240,
        oldPrice: null,
        image: 'assets/images/ig-giftbox-tied.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/p/DZPrsT6DD13/',
        isActive: true,
        variants: [
          { id: 'v-104-s', labelAr: 'ستان أبيض + شمعة', labelEn: 'White Satin + Candle', colorHex: '#f5f0e8', sku: 'LN-PKG-001', stock: 20 }
        ]
      },
      {
        id: 'p-105',
        category: 'sets',
        nameAr: 'طقم أوراق الزيتون الفاخر داخل علبة مخمل',
        nameEn: 'Olive-Leaf Crystal Trio Set in Velvet Box',
        descAr: 'طقم متناسق من سلسلة وإسورة وخاتم بتصميم أغصان الزيتون المرصعة داخل علبة عرض أنيقة.',
        descEn: 'Coordinated necklace, bracelet, and ring olive-leaf crystal set presented inside a soft velvet box.',
        badgeAr: 'طقم متكامل',
        badgeEn: 'Velvet Set',
        price: 560,
        oldPrice: null,
        image: 'assets/images/ig-olive-velvet-set.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/reel/DglLDaIN4ju/',
        isActive: true,
        variants: [
          { id: 'v-105-g', labelAr: 'ذهبي مرصع', labelEn: 'Gold Pavé', colorHex: '#c79a4b', sku: 'LN-SET-501G', stock: 5 }
        ]
      },
      {
        id: 'p-106',
        category: 'sets',
        nameAr: 'بوكس الهدايا المتكامل (نجمة البوصلة + فراشة لؤلؤ + أساور)',
        nameEn: 'Curated Gift Box (Starburst + Butterfly Pearl + Bangles)',
        descAr: 'بوكس جاهز للإهداء يضم سلسلتين وأساور ذهبية ملفوفة بورق Lune النباتي وكارت تهنئة.',
        descEn: 'Ready-to-gift kraft box featuring starburst pendant necklace, pearl drop chain, bangles & floral wrap.',
        badgeAr: 'جاهز للإهداء',
        badgeEn: 'Gift Ready',
        price: 680,
        oldPrice: null,
        image: 'assets/images/ig-giftbox-jewelry.jpg',
        igUrl: 'https://www.instagram.com/lune5_7/p/DZPrsT6DD13/',
        isActive: true,
        variants: [
          { id: 'v-106-g', labelAr: 'باكدج ذهبي كامل', labelEn: 'Full Gold Curated', colorHex: '#cfa04d', sku: 'LN-BOX-680', stock: 3 }
        ]
      }
    ],

    giftBoxes: [
      { id: 'box-kraft', nameAr: 'بوكس كرافت + شريط ستان وختم Lune', nameEn: 'Signature Kraft Box + Satin Ribbon & Seal', price: 65, isActive: true },
      { id: 'box-floral', nameAr: 'بوكس كرافت + ورق تغليف نباتي + كارت Lune', nameEn: 'Kraft Box + Botanical Tissue Wrap + Card', price: 95, isActive: true },
      { id: 'box-velvet-burgundy', nameAr: 'بوكس مخمل عنابي فاخر', nameEn: 'Royal Burgundy Velvet Jewelry Case', price: 130, isActive: true }
    ],

    giftAddons: [
      { id: 'add-candle', nameAr: 'شمعة بابل بيضاء عطرية', nameEn: 'White Scented Bubble Candle', price: 85, isActive: true },
      { id: 'add-card', nameAr: 'كارت تهنئة مطبوع @lune5_7', nameEn: 'Printed Greeting Card @lune5_7', price: 25, isActive: true },
      { id: 'add-wheat', nameAr: 'أعواد قمح وجيبسوفيليا مجففة للتغليف', nameEn: 'Dried Wheat & Baby’s Breath Accent', price: 35, isActive: true }
    ],

    orders: [
      {
        id: 'LN-1042',
        createdAt: '2026-12-07 13:40',
        customerName: 'سلمى محمود',
        phone: '01098452211',
        city: 'القاهرة — التجمع الخامس',
        address: 'شارع التسعين الشمالي، كمبوند الياسمين، فيلا 14',
        paymentMethod: 'InstaPay',
        status: 'Pending',
        giftMessage: 'من بنت بتحب التفاصيل.. كل سنة وإنتي طيبة يا ندى 🤍',
        packagingSummaryAr: 'بوكس كرافت + ورق نباتي + شمعة بابل + كارت Lune',
        packagingSummaryEn: 'Kraft Box + Floral Wrap + Bubble Candle + Card',
        items: [
          { nameAr: 'سلسلة المصحف — استانلس بيور عيار 316', variantAr: 'ذهبي عيار 316', qty: 1, unitPrice: 340 }
        ],
        packagingFee: 180,
        shippingFee: 65,
        total: 585
      },
      {
        id: 'LN-1041',
        createdAt: '2026-12-07 11:15',
        customerName: 'مريم عادل',
        phone: '01124567890',
        city: 'الجيزة — الشيخ زايد',
        address: 'الحي الثامن، مجاورة 3، عمارة 22',
        paymentMethod: 'COD',
        status: 'Packed',
        giftMessage: 'هدية تخرج مبروك يا دكتورة ✨',
        packagingSummaryAr: 'بوكس مخمل عنابي فاخر + كارت تهنئة',
        packagingSummaryEn: 'Burgundy Velvet Case + Greeting Card',
        items: [
          { nameAr: 'كوليه أوراق الشجر المرصع بالكريستال (حجم كبير)', variantAr: 'ذهبي شامبين', qty: 1, unitPrice: 420 }
        ],
        packagingFee: 155,
        shippingFee: 65,
        total: 640
      },
      {
        id: 'LN-1040',
        createdAt: '2026-12-06 19:20',
        customerName: 'ياسمين هاني',
        phone: '01278903341',
        city: 'الإسكندرية — سموحة',
        address: 'شارع فوزي معاذ، برج السرايا',
        paymentMethod: 'InstaPay',
        status: 'Shipped',
        giftMessage: '',
        packagingSummaryAr: 'بوكس كرافت + شريط ستان وختم Lune',
        packagingSummaryEn: 'Kraft Box + Satin Ribbon & Seal',
        items: [
          { nameAr: 'الانسيال الباندورا الشداد بكل ألوانه', variantAr: 'أخضر زمردي', qty: 1, unitPrice: 265 },
          { nameAr: 'الانسيال الباندورا الشداد بكل ألوانه', variantAr: 'موف أرجواني', qty: 1, unitPrice: 265 }
        ],
        packagingFee: 65,
        shippingFee: 65,
        total: 660
      },
      {
        id: 'LN-1039',
        createdAt: '2026-12-05 16:05',
        customerName: 'نورهان طارق',
        phone: '01011223344',
        city: 'المنصورة',
        address: 'شارع الجمهورية، أمام بوابة الجامعة',
        paymentMethod: 'COD',
        status: 'Delivered',
        giftMessage: 'تَهَادُوا تَحَابُّوا 🤍',
        packagingSummaryAr: 'تغليف Lune الأصلي',
        packagingSummaryEn: 'Original Lune Packaging',
        items: [
          { nameAr: 'باكدج Lune الفاخر بالتغليف الكامل + شمعة بابل', variantAr: 'ستان أبيض + شمعة', qty: 2, unitPrice: 240 }
        ],
        packagingFee: 0,
        shippingFee: 65,
        total: 545
      }
    ],

    corporateInquiries: [
      {
        id: 'CORP-305',
        createdAt: '2026-12-07 10:30',
        companyName: 'Veloce Digital Agency',
        contactName: 'أ. هدير حسام (HR Lead)',
        phone: '01066554433',
        quantityTier: '50+ Boxes',
        occasionAr: 'هدايا يوم المرأة لموظفات الشركة',
        occasionEn: 'Women’s Day Team Appreciation',
        budgetPerBox: '350 EGP',
        targetDate: '2027-03-01',
        notes: 'تخصيص ختم بالشعار الداخلي + سلسلة ناعمة + كارت موحد',
        status: 'New'
      },
      {
        id: 'CORP-304',
        createdAt: '2026-12-04 15:10',
        companyName: 'Aura Skincare Clinic',
        contactName: 'د. رنا شريف',
        phone: '01155448822',
        quantityTier: '25–49 Boxes',
        occasionAr: 'هدايا افتتاح فرع جديد لكبار العميلات VIP',
        occasionEn: 'New Branch VIP Launch Gifting',
        budgetPerBox: '450 EGP',
        targetDate: '2026-12-28',
        notes: 'بوكس كرافت + إنسيال شداد + شمعة بابل',
        status: 'Quoted'
      }
    ],

    reviews: [
      {
        id: 'rev-1',
        customerName: 'ندى خ.',
        cityAr: 'القاهرة',
        cityEn: 'Cairo',
        rating: 5,
        textAr: 'أرقى تغليف وصلني في حياتي! البوكس بشريط الستان وشمعة البابل وورق التغليف المشجر خلّوا الهدية شكلها فخم جداً قبل ما تتفتح أصلاً.',
        textEn: 'The most delicate packaging I have ever received! The satin-tied kraft box, bubble candle, and floral inner wrap felt so luxurious.',
        featured: true
      },
      {
        id: 'rev-2',
        customerName: 'روان م.',
        cityAr: 'الشيخ زايد',
        cityEn: 'Sheikh Zayed',
        rating: 5,
        textAr: 'سلسلة المصحف الاستانلس 316 زي الدهب بظبط ولمعتها ثابتة من شهور، والانسيال الباندورا الشداد عملي جداً.',
        textEn: 'The 316L Mushaf necklace looks just like real gold with lasting shine, and the adjustable heart bracelet fits effortlessly.',
        featured: true
      },
      {
        id: 'rev-3',
        customerName: 'إيمان ص. — HR',
        cityAr: 'المعادي',
        cityEn: 'Maadi',
        rating: 5,
        textAr: 'طلبنا 30 بوكس هدايا للشركة، التزام بالميعاد وكل بوكس متقفل باهتمام كأنه طلب فردي خاص.',
        textEn: 'Ordered 30 corporate gift boxes for our team — delivered right on schedule and each box was wrapped with boutique care.',
        featured: true
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = clone(DEFAULT_DATA);
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      return Object.assign(clone(DEFAULT_DATA), parsed);
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors cleanly
    }
  }

  function resetDemo() {
    const fresh = clone(DEFAULT_DATA);
    saveState(fresh);
    return fresh;
  }

  function nextOrderId(state) {
    const nums = (state.orders || []).map(o => parseInt(String(o.id).replace(/\D+/g, ''), 10) || 1000);
    const max = nums.length ? Math.max(...nums) : 1042;
    return 'LN-' + (max + 1);
  }

  function nextCorpId(state) {
    const nums = (state.corporateInquiries || []).map(c => parseInt(String(c.id).replace(/\D+/g, ''), 10) || 300);
    const max = nums.length ? Math.max(...nums) : 305;
    return 'CORP-' + (max + 1);
  }

  function formatEGP(amount, lang) {
    const n = Number(amount || 0).toLocaleString('en-US');
    return lang === 'en' ? `${n} EGP` : `${n} ج.م`;
  }

  global.LuneStore = {
    STORAGE_KEY,
    DEFAULT_DATA,
    getState,
    saveState,
    resetDemo,
    nextOrderId,
    nextCorpId,
    formatEGP
  };
})(window);
