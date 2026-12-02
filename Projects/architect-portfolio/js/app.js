/* ============================================================
   STUDIO SHENAWY — Minimalist Architectural Portfolio Logic
   Bilingual (AR/EN), Theme Switcher, Filterable Works & Modal
   ============================================================ */

(function () {
  "use strict";

  let currentLang = "ar";
  let currentFilter = "all";
  let currentTheme = "light";

  const I18N = {
    ar: {
      "demo.back": "العودة لمعرض مشاريع م. محمد إمام",
      "demo.badge": "نموذج بورتفوليو مهندس معماري • مشروع #5",
      "brand.name": "م. كريم الشناوي",
      "brand.sub": "ARCHITECTURE & SPATIAL DESIGN",
      "nav.about": "نبذة عني",
      "nav.projects": "المشاريع",
      "nav.process": "المنهجية",
      "nav.contact": "تواصل معي",
      "hero.tag": "عمارة معاصرة • تصميم داخلي • لاندسكيب",
      "hero.title": "نصمم فراغات تتنفس بالضوء، والهدوء، والدقة الهندسية.",
      "hero.lead":
        "بورتفوليو المهندس المعماري كريم الشناوي — أكثر من 12 عاماً في صياغة الفيلات السكنية، الواجهات المعاصرة، والتصميم الداخلي المينيماليست برؤية متوازنة بين الجمال المعماري وكفاءة التنفيذ.",
      "hero.ctaProjects": "استعرض الأعمال المختارة",
      "hero.ctaContact": "احجز استشارة معمارية",
      "hero.m1": "سنة خبرة هندسية",
      "hero.m2": "مشروع منجز ومُنفذ",
      "hero.m3": "جوائز وتكريمات تصميم",
      "hero.featuredName": "فيلا سهل حشيش — عمارة صحراوية معاصرة",
      "hero.inspect": "ملف المشروع",
      "about.title": "نبذة عني وفلسفة التصميم",
      "about.subtitle":
        "أؤمن أن العمارة المتميزة لا تحتاج إلى ضجيج زخرفي؛ بل إلى نسب مدروسة، خامات صادقة، وتوجيه ذكي للإضاءة الطبيعية والتهوية.",
      "about.roleTitle": "مهندس معماري ومصمم فراغات رئيسي (Principal Architect)",
      "about.bioP1":
        "خريج كلية الهندسة المعمارية بتقدير امتياز، وماجستير العمارة البيئية والاستدامة. خلال مسيرتي قمت بقيادة فرق تصميم وإشراف تنفيذ لأكثر من 48 مشروعاً تتنوع بين الفيلات الخاصة، المجمعات الإدارية، ومساحات الضيافة الراقية في مصر والخليج.",
      "about.bioP2":
        "أعتمد على منهجية BIM المتكاملة من مرحلة الفكرة الأولية (Concept Massing) وحتى الرسومات التنفيذية التفصيلية (Shop Drawings) واختيار الخامات، مما يضمن تطابق الواقع المنفذ مع التصور التصميمي بدقة هندسية كاملة.",
      "about.printBtn": "تحميل / طباعة السيرة المعمارية",
      "about.pillarsTitle": "التخصصات والخبرات المهنية",
      "about.expTitle": "المسار المهني والاعتمادات",
      "projects.title": "معرض الأعمال المعمارية",
      "process.title": "من الفكرة إلى التنفيذ الميداني",
      "process.subtitle":
        "أربع مراحل هندسية منضبطة تضمن وضوح الميزانية، دقة التفاصيل التنفيذية، وسرعة التسليم.",
      "contact.title": "تواصل معي وابدأ مشروعك",
      "contact.subtitle":
        "متاح للاستشارات المعمارية، تصميم الفيلات والمساحات الداخلية، أو مراجعة المخططات الهندسية.",
      "contact.directTitle": "أزرار الاتصال السريع",
      "contact.directDesc":
        "تواصل مباشرة عبر الهاتف أو واتساب لحجز موعد معاينة موقع أو جلسة مناقشة أولية.",
      "contact.callLabel": "اتصال هاتفي مباشر",
      "contact.waLabel": "محادثة واتساب سريعة",
      "contact.emailLabel": "نسخ البريد الإلكتروني",
      "contact.socialTitle": "منصات الأعمال والتواصل الاجتماعي",
      "contact.address": "الزمالك، القاهرة • متاح للمشاريع في مصر والخليج",
      "form.title": "نموذج طلب استشارة / عرض سعر تصميم",
      "form.name": "الاسم الكامل *",
      "form.contactInfo": "البريد الإلكتروني أو رقم الهاتف *",
      "form.scope": "نطاق المشروع *",
      "form.optExterior": "تصميم خارجي وواجهات (Exterior)",
      "form.optInterior": "تصميم داخلي وديكور (Interior)",
      "form.optLandscape": "لاندسكيب وتنسيق حدائق (Landscape)",
      "form.optCommercial": "مبنى تجاري أو إداري (Commercial)",
      "form.optFull": "تصميم متكامل + رسومات تنفيذية + إشراف",
      "form.area": "المساحة التقريبية (م²)",
      "form.brief": "وصف المشروع والموقع والجدول الزمني *",
      "form.submit": "إرسال طلب الاستشارة",
      "form.sla": "يتم الرد خلال 24 ساعة عمل",
      "footer.copy": "© 2026 استوديو م. كريم الشناوي للعمارة والتصميم — جميع الحقوق محفوظة."
    },
    en: {
      "demo.back": "Back to Mohamed Emam Portfolio",
      "demo.badge": "Architect Portfolio Showcase • Project #5",
      "brand.name": "Arch. Karim El-Shenawy",
      "brand.sub": "ARCHITECTURE & SPATIAL DESIGN",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.process": "Process",
      "nav.contact": "Contact",
      "hero.tag": "CONTEMPORARY ARCHITECTURE • INTERIOR • LANDSCAPE",
      "hero.title": "Designing calm spaces shaped by light, proportion, and precision.",
      "hero.lead":
        "Architectural portfolio of Karim El-Shenawy — 12+ years crafting bespoke residential villas, modern facades, and minimalist interiors with seamless balance between aesthetic clarity and buildability.",
      "hero.ctaProjects": "Explore Selected Works",
      "hero.ctaContact": "Book Consultation",
      "hero.m1": "Years Experience",
      "hero.m2": "Built & Delivered Projects",
      "hero.m3": "Design Honors",
      "hero.featuredName": "Villa Sahl Hasheesh — Desert Modernism",
      "hero.inspect": "Project Sheet",
      "about.title": "About & Design Philosophy",
      "about.subtitle":
        "Great architecture needs no ornament noise — only disciplined proportions, honest natural materials, and thoughtful daylight orientation.",
      "about.roleTitle": "Principal Architect & Spatial Designer",
      "about.bioP1":
        "Graduating with Architecture honors and holding an M.Sc. in Sustainable Environmental Design, I have led concept creation and site execution for 48+ private residences, executive offices, and boutique hospitality developments across Egypt and the Gulf.",
      "about.bioP2":
        "Every commission follows an integrated BIM workflow from schematic massing to detailed shop drawings and material schedules, ensuring the completed structure mirrors the studio vision millimeter for millimeter.",
      "about.printBtn": "Download / Print Architectural CV",
      "about.pillarsTitle": "Core Architectural Disciplines",
      "about.expTitle": "Credentials & Career Path",
      "projects.title": "Selected Architectural Works",
      "process.title": "From Concept to Built Reality",
      "process.subtitle":
        "A transparent four-stage engineering workflow built around budget clarity, technical accuracy, and on-time delivery.",
      "contact.title": "Start a Conversation",
      "contact.subtitle":
        "Available for residential commissions, architectural consultancy, interior fit-outs, and design reviews.",
      "contact.directTitle": "Direct Studio Channels",
      "contact.directDesc":
        "Reach out directly by phone or WhatsApp to schedule a site walkthrough or concept discovery call.",
      "contact.callLabel": "Direct Phone Call",
      "contact.waLabel": "Instant WhatsApp Desk",
      "contact.emailLabel": "Copy Studio Email",
      "contact.socialTitle": "Portfolio & Social Channels",
      "contact.address": "Zamalek, Cairo • Available across Egypt & GCC",
      "form.title": "Architectural Consultation Request",
      "form.name": "Full Name *",
      "form.contactInfo": "Email or Phone Number *",
      "form.scope": "Project Discipline *",
      "form.optExterior": "Exterior & Villa Facade",
      "form.optInterior": "Minimalist Interior Design",
      "form.optLandscape": "Landscape & Courtyard Design",
      "form.optCommercial": "Commercial / Corporate HQ",
      "form.optFull": "Full Architecture + Shop Drawings + Supervision",
      "form.area": "Estimated Built Area (m²)",
      "form.brief": "Site location, brief & target timeline *",
      "form.submit": "Send Consultation Request",
      "form.sla": "Typical response within 24 business hours",
      "footer.copy": "© 2026 Studio Arch. Karim El-Shenawy — All rights reserved."
    }
  };

  const DISCIPLINES = [
    {
      title: { ar: "التصميم المعماري الخارجي", en: "Exterior & Villa Massing" },
      sub: { ar: "كُتل هندسية معاصرة وتوجيه بيئي", en: "Contemporary massing & solar orientation" }
    },
    {
      title: { ar: "التصميم الداخلي المينيماليست", en: "Minimalist Interiors" },
      sub: { ar: "فراغات هادئة وخامات طبيعية", en: "Honest materials & daylight choreography" }
    },
    {
      title: { ar: "اللاندسكيب والفناء الداخلي", en: "Landscape Architecture" },
      sub: { ar: "مسطحات مائية وحدائق مستدامة", en: "Microclimate courtyards & hardscape" }
    },
    {
      title: { ar: "نمذجة BIM واللوحات التنفيذية", en: "BIM & Shop Drawings" },
      sub: { ar: "حصر كميات وتفاصيل تنفيذ دقيقة", en: "Revit/CAD documentation & BOQ control" }
    }
  ];

  const EXPERIENCE = [
    {
      role: { ar: "المهندس الرئيسي والمؤسس — استوديو الشناوي", en: "Principal Architect — Studio Shenawy" },
      org: { ar: "القاهرة والرياض • مشروعات خاصة وتجارية", en: "Cairo & Riyadh • Private & Commercial" },
      years: "2020 – Now"
    },
    {
      role: { ar: "قائد فريق التصميم المعماري — دار العمران", en: "Lead Design Architect — Dar Al-Omran Atelier" },
      org: { ar: "مشروعات سكنية وفندقية ساحلية", en: "Coastal Resorts & Luxury Residences" },
      years: "2016 – 2020"
    },
    {
      role: { ar: "ماجستير العمارة البيئية والاستدامة", en: "M.Sc. Environmental Architecture" },
      org: { ar: "جامعة القاهرة — عضوية نقابة المهندسين", en: "Cairo University • Syndicate Reg. #49182" },
      years: "2014 – 2016"
    }
  ];

  const PROCESS_STEPS = [
    {
      num: "01",
      title: { ar: "دراسة الموقع والبرنامج", en: "Site Analysis & Brief" },
      desc: {
        ar: "تحليل اتجاهات الشمس والرياح، استغلال المساحات، وتحديد الميزانية المستهدفة قبل رسم الخط الأول.",
        en: "Evaluating solar paths, prevailing wind, plot geometry, and spatial budget before sketching."
      }
    },
    {
      num: "02",
      title: { ar: "الفكرة والتصوّر ثلاثي الأبعاد", en: "Concept & 3D Massing" },
      desc: {
        ar: "تقديم بدائل تصميمية ومناظير واقعية تحاكي الإضاءة الطبيعية والخامات المقترحة بوضوح.",
        en: "Presenting volumetric alternatives and photorealistic daylight studies for confident sign-off."
      }
    },
    {
      num: "03",
      title: { ar: "اللوحات التنفيذية و BIM", en: "BIM & Construction Docs" },
      desc: {
        ar: "إعداد ملفات الأبعاد، الواجهات، قطاعات الديكور، جداول الأبواب والتشطيبات وجدول الكميات.",
        en: "Full architectural, MEP coordination, interior joinery details, and itemized BOQ schedules."
      }
    },
    {
      num: "04",
      title: { ar: "الإشراف وضبط الجودة", en: "Site Supervision" },
      desc: {
        ar: "متابعة مراحل التنفيذ بالموقع واعتماد العينات الموردة لضمان مطابقة النتيجة النهائية.",
        en: "Periodic site inspections and material mock-up approvals preserving architectural intent."
      }
    }
  ];

  const SOCIAL_LINKS = [
    {
      name: "Behance",
      url: "https://www.behance.net/",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h5a3 3 0 0 1 0 6H3V7z"/><path d="M3 13h5.5a3 3 0 0 1 0 6H3v-6z"/><path d="M14 14h7a3.5 3.5 0 0 0-7 0v1a3.5 3.5 0 0 0 6.2 2.2"/><line x1="15.5" y1="8" x2="19.5" y2="8"/></svg>`
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>`
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="8" y1="11" x2="8" y2="16"/><line x1="8" y1="8" x2="8" y2="8.1"/><path d="M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3"/></svg>`
    },
    {
      name: "Pinterest",
      url: "https://www.pinterest.com/",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.5 20l2-7.5M10 14.5c1.2 1.2 4.5 1.2 5-2.2.4-2.6-1.8-4.5-4.4-4-2.4.5-3.4 3-2.2 4.8"/></svg>`
    }
  ];

  // Crisp vector CAD / architectural drawing SVGs for landscape & commercial plates
  function getSvgPlate(type) {
    if (type === "landscape-plan") {
      return `
        <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courtyard Landscape Architectural Plan">
          <rect width="800" height="600" fill="#ebe7de"/>
          <g stroke="rgba(22,22,20,0.08)" stroke-width="1">
            <line x1="0" y1="100" x2="800" y2="100"/><line x1="0" y1="200" x2="800" y2="200"/>
            <line x1="0" y1="300" x2="800" y2="300"/><line x1="0" y1="400" x2="800" y2="400"/>
            <line x1="0" y1="500" x2="800" y2="500"/><line x1="160" y1="0" x2="160" y2="600"/>
            <line x1="320" y1="0" x2="320" y2="600"/><line x1="480" y1="0" x2="480" y2="600"/>
            <line x1="640" y1="0" x2="640" y2="600"/>
          </g>
          <rect x="70" y="70" width="660" height="460" fill="#f7f4ed" stroke="#161614" stroke-width="2.5"/>
          <rect x="115" y="125" width="380" height="250" fill="#d9e4e2" stroke="#8b6d4b" stroke-width="1.5"/>
          <rect x="145" y="210" width="60" height="42" fill="#f6f4ef" stroke="#161614" stroke-width="1.2"/>
          <rect x="225" y="210" width="60" height="42" fill="#f6f4ef" stroke="#161614" stroke-width="1.2"/>
          <rect x="305" y="210" width="60" height="42" fill="#f6f4ef" stroke="#161614" stroke-width="1.2"/>
          <rect x="385" y="210" width="60" height="42" fill="#f6f4ef" stroke="#161614" stroke-width="1.2"/>
          <rect x="520" y="125" width="175" height="350" fill="#e2ddd3" stroke="#161614" stroke-width="1.6"/>
          <g stroke="#8b6d4b" stroke-width="2">
            <line x1="535" y1="150" x2="680" y2="150"/><line x1="535" y1="175" x2="680" y2="175"/>
            <line x1="535" y1="200" x2="680" y2="200"/><line x1="535" y1="225" x2="680" y2="225"/>
            <line x1="535" y1="250" x2="680" y2="250"/>
          </g>
          <circle cx="170" cy="445" r="42" fill="#d4ddd0" stroke="#475b45" stroke-width="1.5"/>
          <circle cx="290" cy="450" r="34" fill="#d4ddd0" stroke="#475b45" stroke-width="1.5"/>
          <circle cx="405" cy="445" r="46" fill="#d4ddd0" stroke="#475b45" stroke-width="1.5"/>
          <text x="90" y="102" font-family="monospace" font-size="15" fill="#161614" font-weight="700">COURTYARD PAVILION — MASTERPLAN 1:100</text>
          <text x="536" y="455" font-family="monospace" font-size="12" fill="#8b6d4b" font-weight="700">PERGOLA LOUNGE</text>
          <text x="145" y="155" font-family="monospace" font-size="12" fill="#3a5250">REFLECTING WATER COURT</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Commercial Facade Architectural Elevation">
        <rect width="800" height="600" fill="#181b1f"/>
        <g stroke="rgba(242,239,233,0.07)" stroke-width="1">
          <line x1="0" y1="120" x2="800" y2="120"/><line x1="0" y1="240" x2="800" y2="240"/>
          <line x1="0" y1="360" x2="800" y2="360"/><line x1="0" y1="480" x2="800" y2="480"/>
          <line x1="200" y1="0" x2="200" y2="600"/><line x1="400" y1="0" x2="400" y2="600"/>
          <line x1="600" y1="0" x2="600" y2="600"/>
        </g>
        <line x1="60" y1="490" x2="740" y2="490" stroke="#c69f70" stroke-width="2"/>
        <rect x="120" y="130" width="560" height="360" fill="#20252b" stroke="#f2efe9" stroke-width="2"/>
        <rect x="160" y="165" width="480" height="80" fill="#28313a" stroke="#c69f70" stroke-width="1.2"/>
        <rect x="160" y="265" width="480" height="80" fill="#28313a" stroke="#c69f70" stroke-width="1.2"/>
        <rect x="210" y="375" width="380" height="115" fill="#15191d" stroke="#f2efe9" stroke-width="1.5"/>
        <g stroke="#c69f70" stroke-width="1.4" opacity="0.85">
          <line x1="220" y1="165" x2="220" y2="345"/><line x1="280" y1="165" x2="280" y2="345"/>
          <line x1="340" y1="165" x2="340" y2="345"/><line x1="400" y1="165" x2="400" y2="345"/>
          <line x1="460" y1="165" x2="460" y2="345"/><line x1="520" y1="165" x2="520" y2="345"/>
          <line x1="580" y1="165" x2="580" y2="345"/>
        </g>
        <text x="120" y="108" font-family="monospace" font-size="14" fill="#c69f70" font-weight="700">NILE HORIZON HQ — SOUTH ELEVATION + KINETIC LOUVERS</text>
        <text x="120" y="525" font-family="monospace" font-size="12" fill="#8f8a80">LVL +0.00 PLAZA / +16.40 PARAPET • GFA 4,600 SQM</text>
      </svg>`;
  }

  const PROJECTS = [
    {
      id: "prj-01",
      code: "PRJ-01",
      category: "exterior",
      catLabel: { ar: "تصميم خارجي", en: "Exterior" },
      title: { ar: "فيلا سهل حشيش — العمارة الصحراوية", en: "Villa Sahl Hasheesh" },
      location: { ar: "البحر الأحمر، مصر", en: "Red Sea, Egypt" },
      year: "2025",
      area: "780 m²",
      status: { ar: "مُنفذ بالكامل", en: "Built & Occupied" },
      image: "assets/images/exterior-villa.jpg",
      summary: {
        ar: "فيلا سكنية معاصرة بكُتل خرسانية وحجر ترافرتين مع بروزات معلقة تحجب شمس الصيف وحوض انعكاس مائي.",
        en: "Contemporary desert-modern residence uniting architectural concrete, honed travertine slabs, deep cantilevers, and a cooling reflecting court."
      },
      materials: {
        ar: ["خرسانة معمارية مكشوفة", "حجر ترافرتين طبيعي", "زجاج عازل للحرارة", "خشب تيك معالج"],
        en: ["Architectural Concrete", "Honed Travertine", "Low-E Curtain Glass", "Weathered Teak"]
      },
      challenge: {
        ar: "تحقيق إطلالة بحرية مفتوحة بواجهات زجاجية عريضة دون ارتفاع الأحمال الحرارية داخل الفراغ السكني.",
        en: "Maximizing unobstructed coastal views via full-height glazing while controlling intense solar heat gain."
      },
      solution: {
        ar: "تصميم كابولي خرساني بعمق 3.4 متر لتظليل الزجاج طبيعياً وتبريد الهواء عبر المسطح المائي الأمامي.",
        en: "Engineered a 3.4m recessed concrete cantilever for passive self-shading paired with cross-breeze over the reflecting pool."
      }
    },
    {
      id: "prj-02",
      code: "PRJ-02",
      category: "interior",
      catLabel: { ar: "تصميم داخلي", en: "Interior" },
      title: { ar: "لوفت الزمالك السكني المينيماليست", en: "Zamalek Double-Height Loft" },
      location: { ar: "الزمالك، القاهرة", en: "Zamalek, Cairo" },
      year: "2025",
      area: "340 m²",
      status: { ar: "تم التسليم", en: "Completed" },
      image: "assets/images/interior-living.jpg",
      summary: {
        ar: "إعادة تأهيل فراغ مزدوج الارتفاع بكسوة ترافرتين وألواح بلوط طبيعي للسقف مع نظام إضاءة خطية غير مباشرة.",
        en: "Calm double-height apartment refurbishment clad in warm oak ceiling slats, monolithic travertine walls, and concealed cove lighting."
      },
      materials: {
        ar: ["خشب بلوط طبيعي", "ترافرتين إيطالي", "قطاعات حديد أسود مطفي", "كتان طبيعي"],
        en: ["Natural White Oak", "Italian Travertine", "Matte Black Steel", "Raw Oatmeal Linen"]
      },
      challenge: {
        ar: "دمج منطقة المعيشة والاستقبال والطعام في مساحة واحدة مع الحفاظ على الخصوصية والهدوء الصوتي.",
        en: "Unifying reception, dining, and lounge zones while preserving acoustic warmth inside a double-height shell."
      },
      solution: {
        ar: "توظيف شرائح الخشب الممتصة للصدى في السقف وتوزيع الإضاءة الدافئة بدرجة 2700K لتحديد كل منطقة وظيفياً.",
        en: "Integrated acoustic oak baffles across the upper ceiling plane paired with zoned 2700K architectural lighting."
      }
    },
    {
      id: "prj-03",
      code: "PRJ-03",
      category: "landscape",
      catLabel: { ar: "لاندسكيب", en: "Landscape" },
      title: { ar: "جناح الفناء الأخضر والحديقة المائية", en: "The Courtyard Pavilion" },
      location: { ar: "الشيخ زايد، الجيزة", en: "Sheikh Zayed, Giza" },
      year: "2024",
      area: "1,250 m²",
      status: { ar: "مخطط تنفيذي معتمد", en: "Under Construction" },
      svgType: "landscape-plan",
      summary: {
        ar: "تصميم لاندسكيب هادئ يرتكز على مشايات حجرية عائمة فوق مسطح مائي محاط بأشجار الزيتون وبرجولا مظللة.",
        en: "Minimalist courtyard landscape featuring floating limestone pavers across a shallow water court, olive groves, and louvered pergola."
      },
      materials: {
        ar: ["حجر جيري رملي", "حصى نهري أبيض", "خشب آيروكو", "أشجار زيتون معمرة"],
        en: ["Sandblasted Limestone", "White River Pebble", "Iroko Timber Louvers", "Mature Olive Trees"]
      },
      challenge: {
        ar: "استغلال منسوب الحديقة غير المنتظم وخلق بيئة جلوس خارجية قابلة للاستخدام طوال العام.",
        en: "Resolving irregular garden grading while creating a shaded outdoor microclimate usable most of the year."
      },
      solution: {
        ar: "توزيع المناسيب عبر مصاطب هندسية منخفضة ودمج حوض مائي يعزز التبريد التبخيري حول البرجولا.",
        en: "Stepped gentle terraces anchored by a shallow evaporative water basin next to a breathable timber pavilion."
      }
    },
    {
      id: "prj-04",
      code: "PRJ-04",
      category: "commercial",
      catLabel: { ar: "تجاري وإداري", en: "Commercial" },
      title: { ar: "مقر نيل هورايزون الإداري", en: "Nile Horizon Corporate HQ" },
      location: { ar: "القاهرة الجديدة", en: "New Cairo" },
      year: "2024",
      area: "4,600 m²",
      status: { ar: "مكتمل — LEED Gold", en: "Completed — LEED Gold" },
      svgType: "commercial-elevation",
      summary: {
        ar: "مبنى إداري متكامل بكاسرات شمسية رأسية تتحكم في نفاذ الضوء الطبيعي مع بهو استقبال بارتفاع ثلاثة أدوار.",
        en: "Multi-story commercial headquarters wrapped in bronze solar-control louvers with a triple-height central daylight atrium."
      },
      materials: {
        ar: ["ألواح ألومنيوم أنودايزد برونز", "حوائط ستائرية مزدوجة", "بازلت رمادي"],
        en: ["Bronze Anodized Louvers", "Double-Glazed Curtain Wall", "Flamed Grey Basalt"]
      },
      challenge: {
        ar: "تقليل استهلاك طاقة التبريد في الواجهة الجنوبية بنسبة 30% مع الحفاظ على إضاءة طبيعية متجانسة للمكاتب.",
        en: "Cutting southern facade cooling loads by 30% while delivering glare-free natural workspace illumination."
      },
      solution: {
        ar: "دراسة زوايا الكاسرات المعدنية عبر محاكاة الطاقة (EnergyPlus) وربطها بمستشعرات إضاءة ذكية.",
        en: "Optimized vertical louver pitch through parametric solar simulations paired with automated daylight dimming."
      }
    },
    {
      id: "prj-05",
      code: "PRJ-05",
      category: "exterior",
      catLabel: { ar: "تصميم خارجي", en: "Exterior" },
      title: { ar: "دار كثبان القطامية — فيلا عائلية", en: "Kattameya Dunes Residence" },
      location: { ar: "القطامية، القاهرة", en: "Kattameya, Cairo" },
      year: "2023",
      area: "920 m²",
      status: { ar: "مُنفذ بالكامل", en: "Built" },
      image: "assets/images/exterior-villa.jpg",
      summary: {
        ar: "توزيع أفقي متدرج يحقق الخصوصية التامة لحديقة العائلة مع استمرارية بصرية بين الصالون الرئيسي والمسبح.",
        en: "Horizontally layered family villa preserving street privacy while opening living spaces directly onto the courtyard pool."
      },
      materials: {
        ar: ["رخام ترافرتين غير لامع", "خرسانة بيضاء", "خشب جوز معالج"],
        en: ["Matte Travertine Cladding", "White Architectural Concrete", "Treated Walnut"]
      },
      challenge: {
        ar: "إدخال الإضاءة لقبو الخدمات والمكاتب دون التأثير على الواجهة الرئيسية المينيماليست.",
        en: "Bringing natural daylight into basement studio rooms without disrupting the clean street facade."
      },
      solution: {
        ar: "تصميم فناء غائر (Sunken Lightwell) بحديقة رأسية وإضاءة سماوية مدروسة.",
        en: "Carved a planted sunken lightwell feeding both cross-ventilation and soft skylight downward."
      }
    },
    {
      id: "prj-06",
      code: "PRJ-06",
      category: "interior",
      catLabel: { ar: "تصميم داخلي", en: "Interior" },
      title: { ar: "أتيليه ومعرض المعادي للفنون", en: "Maadi Art & Design Atelier" },
      location: { ar: "المعادي، القاهرة", en: "Maadi, Cairo" },
      year: "2024",
      area: "410 m²",
      status: { ar: "تم التسليم", en: "Completed" },
      image: "assets/images/interior-living.jpg",
      summary: {
        ar: "تحويل طابق أرضي قديم إلى مساحة عرض واستوديو تصميم بخلفيات هادئة تبرز القطع الفنية والعناصر الخشبية.",
        en: "Adaptive reuse of a heritage ground floor into a serene architectural gallery and client materials library."
      },
      materials: {
        ar: ["ميكروسمنت رمادي دافئ", "أرفف فولاذ رفيعة", "باركيه بلوط"],
        en: ["Warm Microcement", "Slender Powder-Coated Steel", "Engineered Oak Flooring"]
      },
      challenge: {
        ar: "تحديث الشبكات الكهربائية والتكييف دون تشويه السقف الخرساني الأصلي.",
        en: "Concealing new HVAC and track lighting infrastructure inside an older concrete slab."
      },
      solution: {
        ar: "إدماج التوزيع الميكانيكي داخل كورنيش محيطي رفيع يحفظ صافي الارتفاع بالكامل.",
        en: "Consolidated ducts within a continuous perimeter shadow-gap bulkhead preserving full ceiling height."
      }
    }
  ];

  const FILTER_TABS = [
    { key: "all", ar: "جميع الأعمال", en: "All Works" },
    { key: "exterior", ar: "تصميم خارجي", en: "Exterior" },
    { key: "interior", ar: "تصميم داخلي", en: "Interior" },
    { key: "landscape", ar: "لاندسكيب", en: "Landscape" },
    { key: "commercial", ar: "تجاري وإداري", en: "Commercial" }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const toast = document.getElementById("archToast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderAboutLists() {
    const discEl = document.getElementById("disciplinesList");
    if (discEl) {
      discEl.innerHTML = DISCIPLINES.map(
        (d) => `
        <div class="pillar-item">
          <strong>${escapeHtml(d.title[currentLang])}</strong>
          <span>${escapeHtml(d.sub[currentLang])}</span>
        </div>`
      ).join("");
    }

    const expEl = document.getElementById("experienceList");
    if (expEl) {
      expEl.innerHTML = EXPERIENCE.map(
        (e) => `
        <div class="exp-item">
          <div>
            <strong>${escapeHtml(e.role[currentLang])}</strong>
            <span>${escapeHtml(e.org[currentLang])}</span>
          </div>
          <span class="exp-year" dir="ltr">${escapeHtml(e.years)}</span>
        </div>`
      ).join("");
    }
  }

  function renderProcess() {
    const el = document.getElementById("processGrid");
    if (!el) return;
    el.innerHTML = PROCESS_STEPS.map(
      (s) => `
      <article class="process-step">
        <span class="step-num" dir="ltr">PHASE ${escapeHtml(s.num)}</span>
        <h3>${escapeHtml(s.title[currentLang])}</h3>
        <p>${escapeHtml(s.desc[currentLang])}</p>
      </article>`
    ).join("");
  }

  function renderSocials() {
    const el = document.getElementById("socialLinksGrid");
    if (!el) return;
    el.innerHTML = SOCIAL_LINKS.map(
      (s) => `
      <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-link-tile" dir="ltr">
        ${s.svg}
        <span>${escapeHtml(s.name)}</span>
      </a>`
    ).join("");
  }

  function renderFilters() {
    const el = document.getElementById("projectFilters");
    if (!el) return;
    el.innerHTML = FILTER_TABS.map(
      (t) => `
      <button type="button" class="filter-btn ${currentFilter === t.key ? "active" : ""}" data-filter="${t.key}">
        ${escapeHtml(t[currentLang])}
      </button>`
    ).join("");

    el.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "all";
        renderFilters();
        renderProjects();
      });
    });
  }

  function getMediaHtml(proj) {
    if (proj.image) {
      return `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title[currentLang])}" loading="lazy" decoding="async" />`;
    }
    return getSvgPlate(proj.svgType);
  }

  function renderProjects() {
    const el = document.getElementById("projectsGrid");
    if (!el) return;
    const filtered =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    const viewLabel = currentLang === "ar" ? "عرض تفاصيل المشروع" : "View Project Specs";
    const areaLabel = currentLang === "ar" ? "المساحة" : "Area";

    el.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-thumb">
          ${getMediaHtml(p)}
          <span class="project-cat-badge">${escapeHtml(p.catLabel[currentLang])}</span>
        </div>
        <div class="project-body">
          <div class="project-meta-line">
            <span dir="ltr">${escapeHtml(p.code)} • ${escapeHtml(p.year)}</span>
            <span>${escapeHtml(p.location[currentLang])}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title[currentLang])}</h3>
          <p class="project-summary">${escapeHtml(p.summary[currentLang])}</p>
          <div class="project-specs-mini">
            <span>${escapeHtml(areaLabel)}: <strong dir="ltr">${escapeHtml(p.area)}</strong></span>
            <span>${escapeHtml(p.status[currentLang])}</span>
          </div>
          <button type="button" class="project-detail-btn" data-open-project="${escapeHtml(p.id)}">
            <span>${escapeHtml(viewLabel)}</span>
            <span>+</span>
          </button>
        </div>
      </article>`
      )
      .join("");
  }

  window.openProjectModal = function (projectId) {
    const proj = PROJECTS.find((p) => p.id === projectId);
    const backdrop = document.getElementById("projectModalBackdrop");
    const body = document.getElementById("projectModalBody");
    if (!proj || !backdrop || !body) return;

    const l = currentLang;
    const labels =
      l === "ar"
        ? {
            loc: "الموقع",
            year: "سنة التنفيذ",
            area: "المساحة البنائية",
            status: "حالة المشروع",
            challenge: "التحدي الهندسي",
            solution: "الحل المعماري",
            materials: "لوحة الخامات والمواد",
            cta: "اطلب استشارة لمشروع مماثل"
          }
        : {
            loc: "Location",
            year: "Year",
            area: "Built Area",
            status: "Status",
            challenge: "Design Challenge",
            solution: "Architectural Solution",
            materials: "Materials Palette",
            cta: "Inquire About a Similar Project"
          };

    body.innerHTML = `
      <div class="modal-hero-media">
        ${proj.image ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title[l])}" />` : getSvgPlate(proj.svgType)}
      </div>
      <span class="section-index" dir="ltr">${escapeHtml(proj.code)} — ${escapeHtml(proj.catLabel[l])}</span>
      <h2 class="section-title modal-title" id="modalProjectTitle" style="margin-bottom:10px;">${escapeHtml(proj.title[l])}</h2>
      <p style="color:var(--ink-secondary); font-size:0.95rem;">${escapeHtml(proj.summary[l])}</p>

      <div class="modal-specs-grid">
        <div class="modal-spec-cell"><small>${labels.loc}</small><strong>${escapeHtml(proj.location[l])}</strong></div>
        <div class="modal-spec-cell"><small>${labels.year}</small><strong dir="ltr">${escapeHtml(proj.year)}</strong></div>
        <div class="modal-spec-cell"><small>${labels.area}</small><strong dir="ltr">${escapeHtml(proj.area)}</strong></div>
        <div class="modal-spec-cell"><small>${labels.status}</small><strong>${escapeHtml(proj.status[l])}</strong></div>
      </div>

      <div class="modal-cols">
        <div>
          <h4>${labels.challenge}</h4>
          <p>${escapeHtml(proj.challenge[l])}</p>
        </div>
        <div>
          <h4>${labels.solution}</h4>
          <p>${escapeHtml(proj.solution[l])}</p>
        </div>
      </div>

      <h4 style="font-size:0.92rem; margin-bottom:10px;">${labels.materials}</h4>
      <div class="material-chips">
        ${proj.materials[l].map((m) => `<span class="material-chip">${escapeHtml(m)}</span>`).join("")}
      </div>

      <button type="button" class="btn btn-primary" onclick="inquireSimilarProject('${escapeHtml(proj.category)}')">
        ${escapeHtml(labels.cta)}
      </button>
    `;

    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  window.closeProjectModal = function () {
    const backdrop = document.getElementById("projectModalBackdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  window.inquireSimilarProject = function (categoryKey) {
    window.closeProjectModal();
    const scopeEl = document.getElementById("projectScope");
    if (scopeEl && ["exterior", "interior", "landscape", "commercial"].includes(categoryKey)) {
      scopeEl.value = categoryKey;
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const nameEl = document.getElementById("clientName");
        if (nameEl) nameEl.focus();
      }, 450);
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "EN" : "عربي";
    }

    const nameIn = document.getElementById("clientName");
    const areaIn = document.getElementById("projectArea");
    const briefIn = document.getElementById("projectBrief");
    if (nameIn) nameIn.placeholder = lang === "ar" ? "م. أحمد عبد الرحمن" : "Eng. Ahmed Hassan";
    if (areaIn) areaIn.placeholder = lang === "ar" ? "مثال: 450 م²" : "e.g., 450 sqm";
    if (briefIn) {
      briefIn.placeholder =
        lang === "ar"
          ? "اكتب تفاصيل المشروع، المدينة، وأي متطلبات خاصة..."
          : "Describe your plot location, spatial needs, and target timeline...";
    }

    renderAboutLists();
    renderFilters();
    renderProjects();
    renderProcess();
    renderSocials();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage("ar");

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", currentTheme);
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navEl = document.getElementById("archNav");
    mobileBtn?.addEventListener("click", () => {
      const open = navEl.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    navEl?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navEl.classList.remove("open"));
    });

    // Delegate project modal triggers
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-project]");
      if (trigger) {
        window.openProjectModal(trigger.getAttribute("data-open-project"));
      }
    });

    document.getElementById("closeModalBtn")?.addEventListener("click", window.closeProjectModal);
    document.getElementById("projectModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "projectModalBackdrop") window.closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") window.closeProjectModal();
    });

    document.getElementById("printProfileBtn")?.addEventListener("click", () => window.print());

    document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
      const email = "studio@karimshenawy.arch";
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        /* fallback silently for restricted local file:// contexts */
      }
      showToast(
        currentLang === "ar"
          ? `تم نسخ البريد: ${email}`
          : `Copied email: ${email}`
      );
    });

    document.getElementById("archContactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const scope = document.getElementById("projectScope");
      const scopeText = scope.options[scope.selectedIndex]?.text || "";
      const refId = `ARCH-${Math.floor(1000 + Math.random() * 9000)}`;
      const box = document.getElementById("formConfirmation");
      if (box) {
        box.hidden = false;
        box.innerHTML =
          currentLang === "ar"
            ? `✅ شكرًا <strong>${escapeHtml(name)}</strong>! تم تسجيل طلب الاستشارة بنجاح لمجال (<strong>${escapeHtml(scopeText)}</strong>) برقم مرجعي <strong dir="ltr">${refId}</strong>.`
            : `✅ Thank you, <strong>${escapeHtml(name)}</strong>! Your consultation inquiry for (<strong>${escapeHtml(scopeText)}</strong>) was logged under Reference <strong dir="ltr">${refId}</strong>.`;
      }
      showToast(currentLang === "ar" ? "تم استلام طلب الاستشارة بنجاح" : "Consultation request received");
      e.target.reset();
    });
  });
})();
