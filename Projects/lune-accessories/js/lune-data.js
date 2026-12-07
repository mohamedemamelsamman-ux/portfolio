/* ==========================================================================
   LUNE Accessories & Gifts — Shared Storefront & Admin State
   Designed to map cleanly to ASP.NET Core MVC + EF Core + SQL Server tables:
   Categories, Products, ProductVariants, GiftAddons, Orders, CorporateInquiries, Reviews
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'lune_accessories_prototype_v1';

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

    categories: [
      { id: 'all', labelAr: 'الكل', labelEn: 'All Pieces' },
      { id: 'necklaces', labelAr: 'سلاسل وقلائد', labelEn: 'Necklaces' },
      { id: 'bracelets', labelAr: 'أساور', labelEn: 'Bracelets' },
      { id: 'sets', labelAr: 'أطقم وحلقان', labelEn: 'Sets & Earrings' },
      { id: 'packaging', labelAr: 'بوكسات وشموع', labelEn: 'Boxes & Candles' }
    ],

    products: [
      {
        id: 'p-101',
        category: 'necklaces',
        nameAr: 'سلسلة المصحف / الكتاب المفتوح بسلسلة مجدولة',
        nameEn: 'Rope-Chain Engraved Book Locket Necklace',
        descAr: 'قلادة فاخرة بتفاصيل دقيقة وسلسلة حبل لامعة ضد تغير اللون — مثالية كهدية راقية تحمل معنى خاص.',
        descEn: 'Intricate miniature book-locket pendant on a durable anti-tarnish rope chain — crafted for meaningful gifting.',
        badgeAr: 'الأكثر طلباً',
        badgeEn: 'Best Seller',
        price: 340,
        oldPrice: 410,
        image: 'assets/images/gold-set.svg',
        isActive: true,
        variants: [
          { id: 'v-101-g', labelAr: 'ذهبي 18K', labelEn: 'Gold Plated', colorHex: '#c79a4b', sku: 'LN-NL-101G', stock: 14 },
          { id: 'v-101-s', labelAr: 'فضي', labelEn: 'Silver', colorHex: '#b9bfc7', sku: 'LN-NL-101S', stock: 7 }
        ]
      },
      {
        id: 'p-102',
        category: 'necklaces',
        nameAr: 'قلادة الشمس والهلال السماوية',
        nameEn: 'Celestial Sun & Crescent Moon Pendant',
        descAr: 'تصميم مستوحى من اسم Lune يجمع بين إشراقة الشمس ونعومة الهلال مع ترصيع زيركون دقيق.',
        descEn: 'Signature Lune silhouette uniting a sculpted sun & crescent moon motif with fine zirconia sparkles.',
        badgeAr: 'قطعة مميزة',
        badgeEn: 'Signature',
        price: 295,
        oldPrice: 350,
        image: 'assets/images/silver-celestial.svg',
        isActive: true,
        variants: [
          { id: 'v-102-s', labelAr: 'فضي', labelEn: 'Silver', colorHex: '#b9bfc7', sku: 'LN-NL-102S', stock: 11 },
          { id: 'v-102-g', labelAr: 'ذهبي', labelEn: 'Gold', colorHex: '#c79a4b', sku: 'LN-NL-102G', stock: 9 }
        ]
      },
      {
        id: 'p-103',
        category: 'bracelets',
        nameAr: 'إسورة التنس المرصعة بقلب زيركون',
        nameEn: 'Sparkling Heart Tennis Bracelet',
        descAr: 'إسورة ناعمة بلمعة كريستال هادئة وقفل آمن، تليق بالارتداء اليومي والمناسبات.',
        descEn: 'Delicate crystal-cut zirconia tennis bracelet centered with a heart clasp for effortless daily shine.',
        badgeAr: 'وصل حديثاً',
        badgeEn: 'New Drop',
        price: 280,
        oldPrice: 330,
        image: 'assets/images/silver-celestial.svg',
        isActive: true,
        variants: [
          { id: 'v-103-s', labelAr: 'فضي زيركون', labelEn: 'Silver Zircon', colorHex: '#b9bfc7', sku: 'LN-BR-103S', stock: 16 },
          { id: 'v-103-g', labelAr: 'ذهبي شامبين', labelEn: 'Champagne Gold', colorHex: '#d1a85e', sku: 'LN-BR-103G', stock: 4 }
        ]
      },
      {
        id: 'p-104',
        category: 'sets',
        nameAr: 'طقم أوراق الشجر الذهبي (قلادة + حلق + خاتم)',
        nameEn: 'Botanical Gold Leaf Trio Set',
        descAr: 'طقم متكامل بتفاصيل أوراق ناعمة يجمع بين الرقة والفخامة في كل تفصيلة.',
        descEn: 'Curated three-piece botanical gold set including dainty necklace, leaf drops, and minimalist ring.',
        badgeAr: 'طقم هدية',
        badgeEn: 'Gift Trio',
        price: 540,
        oldPrice: 650,
        image: 'assets/images/gold-set.svg',
        isActive: true,
        variants: [
          { id: 'v-104-g', labelAr: 'ذهبي مطفي', labelEn: 'Brushed Gold', colorHex: '#c79a4b', sku: 'LN-ST-104G', stock: 6 }
        ]
      },
      {
        id: 'p-105',
        category: 'packaging',
        nameAr: 'بوكس Lune التوقيع الجاهز للإهداء',
        nameEn: 'Lune Signature Ready-to-Gift Box',
        descAr: 'بوكس كرافت فاخر بشريط ستان + ختم Lune + شمعة بابل بيضاء + علبة مخمل + كارت إهداء مكتوب.',
        descEn: 'Complete presentation bundle: Kraft box with satin ribbon, round wax seal, white bubble candle & custom card.',
        badgeAr: 'جاهز للإهداء',
        badgeEn: 'Gift Ready',
        price: 220,
        oldPrice: 265,
        image: 'assets/images/hero-giftbox.svg',
        isActive: true,
        variants: [
          { id: 'v-105-c', labelAr: 'شامبين كريمي', labelEn: 'Cream Satin', colorHex: '#dfd1be', sku: 'LN-BX-105C', stock: 22 },
          { id: 'v-105-b', labelAr: 'عنابي مخملي', labelEn: 'Burgundy Velvet', colorHex: '#6c2430', sku: 'LN-BX-105B', stock: 12 }
        ]
      },
      {
        id: 'p-106',
        category: 'packaging',
        nameAr: 'علبة مخمل فاخرة + شمعة بابل عطرية',
        nameEn: 'Velvet Jewelry Box & Bubble Candle Duo',
        descAr: 'لمسة ديكور دافئة تحفظ مجوهراتك بأناقة وتضيف رائحة هادئة لطاولة الزينة.',
        descEn: 'Plush velvet keepsake ring/necklace case paired with a scented sculptural soy bubble candle.',
        badgeAr: 'تغليف خاص',
        badgeEn: 'Atelier Care',
        price: 175,
        oldPrice: 210,
        image: 'assets/images/velvet-candle.svg',
        isActive: true,
        variants: [
          { id: 'v-106-b', labelAr: 'عنابي / كريمي', labelEn: 'Burgundy / Cream', colorHex: '#7d2837', sku: 'LN-PK-106B', stock: 3 }
        ]
      }
    ],

    giftBoxes: [
      { id: 'box-kraft', nameAr: 'بوكس كرافت + شريط ستان وختم Lune', nameEn: 'Signature Kraft Box + Satin Ribbon & Seal', price: 65, isActive: true },
      { id: 'box-velvet-cream', nameAr: 'بوكس مخمل كريمي فاخر', nameEn: 'Luxury Cream Velvet Box', price: 115, isActive: true },
      { id: 'box-velvet-burgundy', nameAr: 'بوكس مخمل عنابي ملكي', nameEn: 'Royal Burgundy Velvet Box', price: 125, isActive: true }
    ],

    giftAddons: [
      { id: 'add-candle', nameAr: 'شمعة بابل بيضاء عطرية', nameEn: 'White Scented Bubble Candle', price: 85, isActive: true },
      { id: 'add-card', nameAr: 'كارت تهنئة مطبوع بخط أنيق', nameEn: 'Calligraphy Greeting Card', price: 25, isActive: true },
      { id: 'add-flowers', nameAr: 'باقة جيبسوفيليا مجففة للتغليف', nameEn: 'Dried Baby’s Breath Accent', price: 35, isActive: true }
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
        giftMessage: 'كل سنة وإنتي أحلى صاحبة في الدنيا يا ندى 🤍',
        packagingSummaryAr: 'بوكس كرافت + شمعة بابل + كارت تهنئة',
        packagingSummaryEn: 'Kraft Box + Bubble Candle + Custom Card',
        items: [
          { nameAr: 'سلسلة المصحف / الكتاب المفتوح بسلسلة مجدولة', variantAr: 'ذهبي 18K', qty: 1, unitPrice: 340 }
        ],
        packagingFee: 175,
        shippingFee: 65,
        total: 580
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
        packagingSummaryAr: 'بوكس مخمل عنابي ملكي + كارت تهنئة',
        packagingSummaryEn: 'Royal Burgundy Velvet Box + Greeting Card',
        items: [
          { nameAr: 'طقم أوراق الشجر الذهبي (قلادة + حلق + خاتم)', variantAr: 'ذهبي مطفي', qty: 1, unitPrice: 540 }
        ],
        packagingFee: 150,
        shippingFee: 65,
        total: 755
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
        packagingSummaryAr: 'تغليف Lune القياسي',
        packagingSummaryEn: 'Standard Lune Wrap',
        items: [
          { nameAr: 'قلادة الشمس والهلال السماوية', variantAr: 'فضي', qty: 1, unitPrice: 295 },
          { nameAr: 'إسورة التنس المرصعة بقلب زيركون', variantAr: 'فضي زيركون', qty: 1, unitPrice: 280 }
        ],
        packagingFee: 0,
        shippingFee: 65,
        total: 640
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
        packagingSummaryAr: 'بوكس كرافت + شمعة بابل بيضاء',
        packagingSummaryEn: 'Kraft Box + Bubble Candle',
        items: [
          { nameAr: 'بوكس Lune التوقيع الجاهز للإهداء', variantAr: 'شامبين كريمي', qty: 2, unitPrice: 220 }
        ],
        packagingFee: 0,
        shippingFee: 65,
        total: 505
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
        notes: 'بوكس مخمل عنابي + إسورة + شمعة بابل',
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
        textAr: 'أرقى تغليف وصلني في حياتي! البوكس بشريط الستان وشمعة البابل وكارت الإهداء خلّوا الهدية شكلها فخم جداً قبل ما تتفتح أصلاً.',
        textEn: 'The most delicate packaging I have ever received! The satin-tied kraft box, bubble candle, and handwritten card felt so luxurious.',
        featured: true
      },
      {
        id: 'rev-2',
        customerName: 'روان م.',
        cityAr: 'الشيخ زايد',
        cityEn: 'Sheikh Zayed',
        rating: 5,
        textAr: 'سلسلة المصحف الذهبي على الحقيقة أحلى من الصور بمراحل ولمعتها لسه زي ما هي من شهور.',
        textEn: 'The gold locket necklace looks even prettier in person and the shine hasn’t tarnished after months of wear.',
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
