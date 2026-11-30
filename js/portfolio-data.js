/**
 * Central Bilingual Portfolio Data Store
 * Auto-managed by Admin Dashboard (admin.html) & read by Landing Page (index.html).
 * Works 100% offline/local (file://) and online without any database server.
 */

window.DEFAULT_PORTFOLIO_DATA = {
  meta: {
    version: "1.4.0",
    lastUpdated: "2026-11-30"
  },
  hero: {
    badge: {
      ar: "متاح للمشاريع الجديدة، الاستشارات التقنية، والوظائف القيادية",
      en: "Available for New Projects, Consulting & Enterprise Roles"
    },
    greeting: {
      ar: "أهلاً بك، أنا",
      en: "Hello, I'm"
    },
    name: {
      ar: "محمد إمام السمان",
      en: "Mohamed Emam Elsamman"
    },
    title: {
      ar: "أخصائي تطوير برمجيات",
      en: "Software Developer Specialist"
    },
    subtitle2: {
      ar: "واستشاري حلول تقنية",
      en: "& Technical Consultant"
    },
    description: {
      ar: "خبرة تمتد لأكثر من 10 سنوات في تحويل احتياجات الشركات والأعمال إلى أنظمة رقمية سريعة، مستقرة، وسهلة الاستخدام — بداية من أنظمة إدارة المؤسسات المتكاملة (ERP) والمواقع المخصصة، وحتى تصميم الواجهات العصرية وتطوير الأنظمة القائمة.",
      en: "Over 10 years of experience turning complex business needs into fast, reliable, and easy-to-use digital systems — from complete company management platforms (ERP) and custom websites to modern user interfaces and system upgrades."
    }
  },
  counters: [
    {
      id: "cnt-1",
      number: "+10",
      color: "blue",
      title: { ar: "سنوات من الخبرة", en: "Years of Experience" },
      sub: { ar: "عمل متواصل منذ عام 2015", en: "Continuous delivery since 2015" }
    },
    {
      id: "cnt-2",
      number: "+7",
      color: "indigo",
      title: { ar: "شركات ومؤسسات كبرى", en: "Leading Companies" },
      sub: { ar: "مناصب تخصصية وقيادية", en: "Specialist & leadership roles" }
    },
    {
      id: "cnt-3",
      number: "ERP & Web",
      color: "emerald",
      title: { ar: "أنظمة ومواقع متكاملة", en: "Integrated Systems" },
      sub: { ar: "من التصميم وحتى قواعد البيانات", en: "From design to database" }
    },
    {
      id: "cnt-4",
      number: "A+",
      color: "amber",
      title: { ar: "بكالوريوس نظم معلومات", en: "B.Sc. MIS Honors" },
      sub: { ar: "بتقدير امتياز A+ واعتماد مايكروسوفت", en: "+ Microsoft MTA Certified" }
    }
  ],
  services: [
    {
      id: "srv-1",
      num: "01",
      color: "blue",
      pill: { ar: "إدارة الشركات والمؤسسات", en: "Business & Enterprise" },
      title: { ar: "بناء أنظمة الـ ERP وإدارة الأعمال", en: "Integrated Business & ERP Systems" },
      desc: {
        ar: "تطوير منصات وأنظمة متكاملة تربط وتدير كافة عمليات شركتك اليومية، والمبيعات، والمخازن، والتقارير الإدارية في نظام واحد موثوق وسريع.",
        en: "Building complete platforms that connect and manage your daily company operations, workflows, reports, and administrative dashboards in one reliable system."
      },
      highlights: [
        { ar: "أنظمة إدارة مخصصة بالكامل لتناسب طبيعة ودورة عملك", en: "Custom ERP & management systems tailored to your exact workflow" },
        { ar: "حماية عالية، صلاحيات متعددة للمستخدمين، ولوحات تقارير لحظية", en: "High security, role-based permissions & real-time reporting dashboards" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: توفير +60% من وقت الإدارة ومنع الأخطاء اليدوية تماماً.",
        en: "🎯 Business Result: Save 60%+ of administrative time & eliminate manual errors."
      },
      tech: ["ASP.NET Core", "ASP.NET MVC", "C#", "SQL Server", "Clean Architecture"],
      cta: { ar: "اطلب بناء نظام لشركتك", en: "Request an ERP / System" }
    },
    {
      id: "srv-2",
      num: "02",
      color: "indigo",
      pill: { ar: "تقنيات تصميم وتطوير الواجهات", en: "UI/UX & Frontend Engineering" },
      title: { ar: "تصميم وتطوير مواقع وواجهات تفاعلية عصرية", en: "Modern Websites & Interactive UI Engineering" },
      desc: {
        ar: "تحويل الأفكار والأنظمة المعقدة إلى واجهات ويب ولوحات تحكم جذابة، سريعة، وسهلة الاستخدام تعمل بكفاءة وأناقة على الموبايل والتابلت والكمبيوتر.",
        en: "Transforming complex workflows into attractive, fast, and intuitive web interfaces and dashboards that work seamlessly across phones, tablets, and desktops."
      },
      highlights: [
        { ar: "بناء واجهات قياسية بأحدث تقنيات HTML5, CSS3, Bootstrap, JavaScript & jQuery", en: "Pixel-perfect frontend engineering with HTML5, CSS3, Bootstrap, JS & jQuery" },
        { ar: "تصميم متجاوب 100% (Responsive Media Queries) وتجربة مستخدم سلسة (UI/UX)", en: "100% responsive layouts (Media Queries) with intuitive UI/UX design flows" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: واجهة احترافية تبهر عملاءك وتسهّل شغل موظفينك بدون تدريب معقد.",
        en: "🎯 Business Result: A polished interface that impresses clients & simplifies staff work."
      },
      tech: ["HTML5 & CSS3", "Bootstrap", "JavaScript & jQuery", "Responsive Media Queries", "UI/UX Design"],
      cta: { ar: "اطلب تصميم وتطوير واجهة موقعك", en: "Request Website / UI Design" }
    },
    {
      id: "srv-3",
      num: "03",
      color: "emerald",
      pill: { ar: "الاستشارات وإنقاذ الأنظمة", en: "Technical Rescue & Upgrades" },
      title: { ar: "إنقاذ وتحديث الأنظمة والمشاريع القائمة", en: "Upgrading & Fixing Existing Systems" },
      desc: {
        ar: "هل لديك نظام بطيء أو مشروع برمجي متعثر؟ أتدخل كاستشاري تقني لإعادة هيكلة الكود (Refactoring) وتسريعه وتأمينه وتجهيزه للإطلاق دون هدمه أو بنائه من الصفر.",
        en: "Have a slow, unstable, or stalled software project? I step in as a Technical Consultant to refactor, speed up, and secure your system without starting over from scratch."
      },
      highlights: [
        { ar: "حل المشاكل المعمارية وتطوير نظام الحماية (Auth) مع الحفاظ على الـ Business Logic", en: "Solve architectural bottlenecks & upgrade Auth while keeping business rules intact" },
        { ar: "توفير تكلفة ووقت إعادة البناء وتجهيز النظام للتشغيل الفعلي (Production)", en: "Save rebuild costs & prepare stalled projects for a smooth production launch" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: إنقاذ استثمارك البرمجي وتوفير شهور من وقت وتكلفة إعادة البرمجة.",
        en: "🎯 Business Result: Protect your software investment & save months of rebuild costs."
      },
      tech: ["Code Refactoring", "Repository & UoW", "Auth & Security", "Performance Tuning", "Technical Leadership"],
      cta: { ar: "اطلب استشارة لإنقاذ أو تطوير نظامك", en: "Book a System Rescue Consultation" }
    },
    {
      id: "srv-4",
      num: "04",
      color: "amber",
      pill: { ar: "السرعة واستقرار البيانات", en: "Speed & Data Reliability" },
      title: { ar: "هندسة قواعد البيانات ومضاعفة سرعة الأداء", en: "Database Engineering & High-Speed Performance" },
      desc: {
        ar: "بناء وتحسين قواعد بيانات الشركات لضمان سرعة استخراج التقارير الضخمة والبحث وإتمام العمليات اليومية في أجزاء من الثانية مهما زاد حجم البيانات.",
        en: "Structuring and optimizing company databases so large reports, searches, and daily transactions run in milliseconds even as your data grows over the years."
      },
      highlights: [
        { ar: "تحسين وتسريع الاستعلامات المعقدة في SQL Server و T-SQL و Entity Framework", en: "Deep query optimization across SQL Server, T-SQL, Entity Framework & LINQ" },
        { ar: "هيكلة بيانات آمنة ومنظمة تتحمل ضغط العمل وتمنع بطء النظام مستقبلاً", en: "Scalable database schemas engineered to handle heavy workloads reliably" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: تقارير وعمليات فورية بدون تهنيج أو انتظار مهما كبر حجم شركتك.",
        en: "🎯 Business Result: Instant reports and zero lag even under heavy enterprise data growth."
      },
      tech: ["SQL Server", "T-SQL Optimization", "Entity Framework", "LINQ", "Schema Architecture"],
      cta: { ar: "اطلب تسريع وتطوير قاعدة بياناتك", en: "Request Database Optimization" }
    },
    {
      id: "srv-5",
      num: "05",
      color: "blue",
      pill: { ar: "استضافة، دومين، وتجربة حية", en: "Hosting, Domain & Live Demo" },
      title: { ar: "تجربة المشروع على سيرفري الخاص + تجهيز الاستضافة والدومين", en: "Live Testing on My Private Server + Full Hosting & Domain Setup" },
      desc: {
        ar: "معندكش استضافة أو مش عارف تبدأ منين؟ برفعلك مشروعك على السيرفر الخاص بيا الأول عشان تجربه وتشوفه شغال لايف بنفسك قبل الإطلاق، وبعدها بتكفل بمساعدتك في اختيار وحجز أفضل استضافة ودومين رسمي لشركتك.",
        en: "Don't have hosting yet? I deploy your project on my private staging server first so you can test and experience it live, then guide and handle your official domain and production server setup."
      },
      highlights: [
        { ar: "نشر نسخة تجريبية كاملة على سيرفري الخاص لتجربة كل تفاصيل المشروع قبل الاستلام", en: "Free live deployment on my private server to test every feature before final launch" },
        { ar: "مساعدة كاملة في حجز الدومين والاستضافة، إعدادات الـ SSL، والرفع النهائي بدون أي تعقيد تقني عليك", en: "End-to-end assistance with domain registration, server hosting, SSL security & production deployment" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: تجرب نظامك لايف وتطمن 100% قبل ما تدفع مليم في استضافة خارجية.",
        en: "🎯 Business Result: Test your live system risk-free with zero server headaches on your end."
      },
      tech: ["Private Demo Server", "Cloud & Windows Hosting", "Domain & DNS Setup", "SSL Security", "IIS / Deployment"],
      cta: { ar: "اطلب تجربة مشروعك ومساعدة الاستضافة", en: "Request a Project with Hosting Setup" }
    },
    {
      id: "srv-6",
      num: "06",
      color: "emerald",
      pill: { ar: "ضمان ودعم ما بعد البيع", en: "Post-Launch Warranty & Support" },
      title: { ar: "خدمات ما بعد البيع: تعديلات مجانية + صيانة مجانية لا تقل عن شهرين", en: "After-Sales Guarantee: Free Revisions + 2+ Months Free Maintenance" },
      desc: {
        ar: "شغلي معاك مبينتهيش لحظة تسليم المشروع! بقدم لك خدمة ما بعد البيع تشمل تعديلات مجانية حسب الاتفاق، بالإضافة لفترة صيانة ومتابعة فنية مجانية لا تقل عن شهرين كاملين طوال فترة التشغيل.",
        en: "My commitment doesn't end at delivery! Enjoy dedicated after-sales care including agreed free revisions plus at least 2 full months of free technical maintenance during live operation."
      },
      highlights: [
        { ar: "تعديلات وتحسينات مجانية حسب الاتفاق لضمان مطابقة النظام لاحتياجاتك 100%", en: "Free revisions as agreed to ensure the platform fits your real-world workflow 100%" },
        { ar: "صيانة ومتابعة فنية مجانية لا تقل عن شهرين كاملين أثناء التشغيل الفعلي لضمان الاستقرار التام", en: "Minimum 2 months of free active maintenance & technical support during live operation" }
      ],
      impact: {
        ar: "🎯 النتيجة لشركتك: راحة بال وأمان تام لأن معاك شريك تقني في ضهرك حتى بعد استلام وتشغيل المشروع.",
        en: "🎯 Business Result: Complete peace of mind knowing a senior technical partner backs your launch."
      },
      tech: ["+2 Months Free Maintenance", "Free Agreed Revisions", "Live Operation Support", "Bug-Free Warranty", "Long-Term Partnership"],
      cta: { ar: "ابدأ مشروعك بضمان ما بعد البيع", en: "Start Your Project with Full Warranty" }
    }
  ],
  skills: [
    {
      id: "sk-1",
      color: "blue",
      title: { ar: "تطوير الـ Backend وبيئة .NET", en: "Backend & .NET Ecosystem" },
      items: [
        { name: "C#", highlight: true },
        { name: "ASP.NET Core", highlight: true },
        { name: "ASP.NET MVC", highlight: true },
        { name: "ASP.NET Web Forms", highlight: false },
        { name: "VB.NET", highlight: false },
        { name: "RESTful APIs", highlight: false },
        { name: "Authentication & Security", highlight: false }
      ]
    },
    {
      id: "sk-2",
      color: "indigo",
      title: { ar: "هندسة البرمجيات والـ Architecture", en: "Architecture & Engineering" },
      items: [
        { name: "Clean Architecture", highlight: true },
        { name: "Repository Pattern", highlight: true },
        { name: "Unit of Work (UoW)", highlight: true },
        { name: "OOP Principles", highlight: false },
        { name: "Legacy Code Refactoring", highlight: false },
        { name: "Performance Tuning", highlight: false },
        { name: "Technical Leadership", highlight: false }
      ]
    },
    {
      id: "sk-3",
      color: "emerald",
      title: { ar: "قواعد البيانات وإدارة البيانات", en: "Database & Data Access" },
      items: [
        { name: "SQL Server (2008–2022)", highlight: true },
        { name: "T-SQL", highlight: true },
        { name: "Entity Framework", highlight: true },
        { name: "LINQ", highlight: false },
        { name: "Database Optimization", highlight: false },
        { name: "Schema Design", highlight: false }
      ]
    },
    {
      id: "sk-4",
      color: "amber",
      title: { ar: "تطوير الواجهات، التصميم والأدوات", en: "Frontend, UI Design & Tools" },
      items: [
        { name: "HTML5 & CSS3", highlight: true },
        { name: "JavaScript & jQuery", highlight: true },
        { name: "Bootstrap & Media Queries", highlight: true },
        { name: "Adobe Photoshop", highlight: false },
        { name: "Adobe Illustrator", highlight: false },
        { name: "Visual Studio (2010–2022)", highlight: false },
        { name: "Git & TFS", highlight: false },
        { name: "FileZilla", highlight: false }
      ]
    }
  ],
  companies: [
    {
      id: "comp-1",
      logo: "assets/companies/fridal.svg",
      badgeType: "active",
      badgeText: { ar: "حالياً", en: "Current" },
      name: { ar: "شركة Fridal", en: "Fridal" },
      role: { ar: "Software Developer Specialist", en: "Software Developer Specialist" },
      years: { ar: "+4 سنوات (2021 – الآن)", en: "+4 Years (2021 – Present)" }
    },
    {
      id: "comp-2",
      logo: "assets/companies/kits.svg",
      badgeType: "lead",
      badgeText: { ar: "استشاري", en: "Consultant" },
      name: { ar: "شركة KITS Technology", en: "KITS Technology Co." },
      role: { ar: "Technical Team Lead & Consultant", en: "Technical Team Lead & Consultant" },
      years: { ar: "2024 – 2025 (استشاري تقني)", en: "2024 – 2025 (Consultation)" }
    },
    {
      id: "comp-3",
      logo: "assets/companies/egyblanco.svg",
      badgeType: "multi",
      badgeText: { ar: "فترتا عمل", en: "2 Tenures" },
      name: { ar: "شركة Egyblanco", en: "Egyblanco" },
      role: { ar: "ASP.NET Web Developer & Designer", en: "ASP.NET Web Developer & Designer" },
      years: { ar: "~5 سنوات (2015–17 و 2019–21)", en: "~5 Years (2015–17 & 2019–21)" }
    },
    {
      id: "comp-4",
      logo: "assets/companies/voc.svg",
      badgeType: "none",
      badgeText: { ar: "", en: "" },
      name: { ar: "شركة VOC APPS", en: "VOC APPS" },
      role: { ar: "ASP.NET ERP Developer & Designer", en: "ASP.NET ERP Developer & Designer" },
      years: { ar: "2019 (تطوير أنظمة ERP)", en: "2019 (ERP Full-Stack)" }
    },
    {
      id: "comp-5",
      logo: "assets/companies/truesoft.svg",
      badgeType: "none",
      badgeText: { ar: "", en: "" },
      name: { ar: "شركة True Soft", en: "True Soft" },
      role: { ar: "ASP.NET Web Developer & Designer", en: "ASP.NET Web Developer & Designer" },
      years: { ar: "2018 (تطوير ويب وواجهات)", en: "2018 (Web Forms & UI)" }
    },
    {
      id: "comp-6",
      logo: "assets/companies/gss.svg",
      badgeType: "none",
      badgeText: { ar: "", en: "" },
      name: { ar: "شركة GSS", en: "GSS" },
      role: { ar: "ASP.NET Web Developer & Designer", en: "ASP.NET Web Developer & Designer" },
      years: { ar: "سنة واحدة (2017 – 2018)", en: "1 Year (2017 – 2018)" }
    },
    {
      id: "comp-7",
      logo: "assets/companies/freelance.svg",
      badgeType: "active",
      badgeText: { ar: "حالياً", en: "Current" },
      name: { ar: "العمل الحر وعملاء مباشرين", en: "Freelance & Direct Clients" },
      role: { ar: "Full-Stack Developer & Architect", en: "Full-Stack Developer & Architect" },
      years: { ar: "+10 سنوات (2015 – الآن)", en: "+10 Years (2015 – Present)" }
    }
  ],
  timeline: [
    {
      id: "tl-1",
      isCurrent: true,
      badgeType: "current",
      badge: { ar: "الوظيفة الحالية • دوام كامل", en: "Current Role • Full-time" },
      role: { ar: "أخصائي تطوير برمجيات (Software Developer Specialist)", en: "Software Developer Specialist" },
      company: { ar: "شركة Fridal", en: "Fridal" },
      date: { ar: "نوفمبر 2021 – الآن", en: "Nov 2021 – Present" },
      bullets: [
        { ar: "تطوير وصيانة أنظمة الـ ERP وتطبيقات الويب المؤسسية باستخدام ASP.NET MVC و .NET Core.", en: "Developed and maintained enterprise ERP systems and internal web applications using ASP.NET MVC & .NET Core." },
        { ar: "تطبيق أنماط Repository و Unit of Work لبناء بنية برمجية نظيفة وقابلة للتوسع والصيانة.", en: "Applied Repository & Unit of Work patterns to enforce clean, modular, and testable architecture." },
        { ar: "تصميم واجهات مستخدم متجاوبة بالكامل باستخدام HTML5 و CSS3 و JavaScript و Bootstrap.", en: "Designed responsive user interfaces with HTML5, CSS3, JavaScript, Bootstrap, and custom media queries." },
        { ar: "رفع كفاءة وأداء الأكواد القديمة (Legacy Code) والمشاركة الفعالة في تحسين أداء قواعد البيانات SQL Server.", en: "Improved execution performance of legacy modules and participated in SQL Server database query optimization." }
      ],
      tags: ["ASP.NET Core", "ASP.NET MVC", "ERP Systems", "Repository & UoW", "SQL Optimization"]
    },
    {
      id: "tl-2",
      isCurrent: false,
      badgeType: "consultant",
      badge: { ar: "قيادة تقنية • دوام جزئي (استشاري)", en: "Leadership • Part-time (Freelance)" },
      role: { ar: "قائد فريق تقني واستشاري برمجيات (Technical Team Lead & Consultant)", en: "Technical Team Lead & Consultant" },
      company: { ar: "شركة KITS Technology Co.", en: "KITS Technology Co." },
      date: { ar: "نوفمبر 2024 – مارس 2025", en: "Nov 2024 – Mar 2025" },
      bullets: [
        { ar: "التعاقد خصيصاً لتشخيص وحل المشكلات المعمارية (Architectural Issues) في مشروع قائم.", en: "Recruited specifically to diagnose and resolve critical architectural bottlenecks in an ongoing project." },
        { ar: "تحسين هيكلية النظام، ومسار المصادقة والأمان (Authentication Flow)، وجودة قراءة الكود دون الحاجة لإعادة بناء المشروع من الصفر.", en: "Improved overall system structure, authentication flow, and code readability without costly ground-up rewrites." },
        { ar: "إعادة هيكلة الـ Backend لرفع الأداء وسهولة الصيانة مع الحفاظ الكامل على منطق الأعمال (Business Logic).", en: "Refactored the backend for higher performance and long-term maintainability while preserving 100% of business logic." },
        { ar: "إتمام المهمة الاستشارية بنجاح بعد استقرار النظام وتجهيزه للإطلاق الفعلي (Production Launch).", en: "Successfully concluded the engagement after stabilizing and preparing the platform for production launch." }
      ],
      tags: ["Technical Leadership", "System Architecture", "Authentication Flow", "Backend Refactoring"]
    },
    {
      id: "tl-3",
      isCurrent: false,
      badgeType: "default",
      badge: { ar: "دوام جزئي", en: "Part-time" },
      role: { ar: "مطور ويب ASP.NET ومصمم واجهات", en: "ASP.NET Web Developer & Web Designer" },
      company: { ar: "شركة Egyblanco", en: "Egyblanco" },
      date: { ar: "يونيو 2019 – نوفمبر 2021", en: "Jun 2019 – Nov 2021" },
      bullets: [
        { ar: "بناء وتطوير مواقع وتطبيقات ويب متجاوبة باستخدام ASP.NET MVC و HTML5 و CSS3 و JavaScript و Bootstrap.", en: "Architected and delivered responsive websites and custom web applications using ASP.NET MVC, HTML5, CSS3, JavaScript, and Bootstrap." }
      ],
      tags: ["ASP.NET MVC", "UI/UX Design", "Bootstrap", "JavaScript"]
    },
    {
      id: "tl-4",
      isCurrent: false,
      badgeType: "default",
      badge: { ar: "دوام كامل", en: "Full-time" },
      role: { ar: "مطور ويب ASP.NET ومصمم واجهات", en: "ASP.NET Web Developer & Web Designer" },
      company: { ar: "شركة VOC APPS", en: "VOC APPS" },
      date: { ar: "يونيو 2019 – أغسطس 2019", en: "Jun 2019 – Aug 2019" },
      bullets: [
        { ar: "تطوير واجهات وأنظمة خلفية (Full-Stack) لوحدات نظام ERP باستخدام ASP.NET MVC وواجهات Bootstrap.", en: "Developed full-stack ERP system frontends and backends utilizing ASP.NET MVC and responsive Bootstrap-based UI components." }
      ],
      tags: ["ERP Modules", "ASP.NET MVC", "Full-Stack"]
    },
    {
      id: "tl-5",
      isCurrent: false,
      badgeType: "default",
      badge: { ar: "دوام جزئي", en: "Part-time" },
      role: { ar: "مطور ويب ASP.NET ومصمم واجهات", en: "ASP.NET Web Developer & Web Designer" },
      company: { ar: "شركة True Soft", en: "True Soft" },
      date: { ar: "فبراير 2018 – أغسطس 2018", en: "Feb 2018 – Aug 2018" },
      bullets: [
        { ar: "العمل على تطوير تطبيقات ASP.NET Web Forms وتصميم واجهات المستخدم باستخدام HTML و CSS و JS و Bootstrap.", en: "Built and styled ASP.NET Web Forms applications with modern frontend layouts using HTML, CSS, JavaScript, and Bootstrap." }
      ],
      tags: ["ASP.NET Web Forms", "UI Design", "Bootstrap"]
    },
    {
      id: "tl-6",
      isCurrent: false,
      badgeType: "default",
      badge: { ar: "دوام جزئي", en: "Part-time" },
      role: { ar: "مطور ويب ASP.NET ومصمم واجهات (Junior)", en: "Junior ASP.NET Web Developer & Web Designer" },
      company: { ar: "شركة GSS", en: "GSS" },
      date: { ar: "أبريل 2017 – فبراير 2018", en: "Apr 2017 – Feb 2018" },
      bullets: [
        { ar: "تطوير وصيانة تطبيقات الويب باستخدام ASP.NET Web Forms وتصميمات Bootstrap المتجاوبة.", en: "Developed and maintained client web applications using ASP.NET Web Forms and responsive Bootstrap interfaces." }
      ],
      tags: []
    },
    {
      id: "tl-7",
      isCurrent: false,
      badgeType: "default",
      badge: { ar: "دوام كامل", en: "Full-time" },
      role: { ar: "مطور ويب ASP.NET ومصمم واجهات (Junior)", en: "Junior ASP.NET Web Developer & Web Designer" },
      company: { ar: "شركة Egyblanco", en: "Egyblanco" },
      date: { ar: "يناير 2015 – سبتمبر 2017", en: "Jan 2015 – Sep 2017" },
      bullets: [
        { ar: "المشاركة في تطوير عدة مشاريع Web Forms مع التركيز على تصميم واجهات أمامية نظيفة وسهلة الاستخدام.", en: "Contributed to multiple ASP.NET Web Forms projects with a strong focus on clean, user-friendly frontend designs using HTML, CSS, and JS." }
      ],
      tags: []
    },
    {
      id: "tl-8",
      isCurrent: false,
      badgeType: "current",
      badge: { ar: "عمل حر • Full-Stack", en: "Independent • Full-Stack" },
      role: { ar: "مطور Full Stack مستقل (Freelance)", en: "Freelance Full Stack Developer" },
      company: { ar: "عمل حر / عملاء مباشرين", en: "Self-Employed / Direct Clients" },
      date: { ar: "يناير 2015 – الآن", en: "Jan 2015 – Present" },
      bullets: [
        { ar: "تسليم أنظمة برمجية متكاملة للعملاء تشمل تحليل وتصميم قواعد البيانات، برمجة الـ Backend، وتصميم الواجهات الأمامية.", en: "Delivered complete turnkey web systems to diverse clients covering database architecture, .NET backend engineering, and custom frontend design." }
      ],
      tags: []
    }
  ],
  projects: [
    {
      id: "proj-1",
      num: "01",
      category: { ar: "أنظمة ERP • شركة Fridal", en: "Enterprise ERP • Fridal" },
      title: { ar: "تطوير منصة ERP مؤسسية وتحسين أداء الأنظمة", en: "Enterprise ERP Platform & Legacy Optimization" },
      desc: {
        ar: "بناء وصيانة وحدات الأعمال الأساسية باستخدام ASP.NET Core و MVC مع تطبيق Repository & Unit of Work، وتحسين استعلامات SQL Server المعقدة لتسريع العمليات اليومية.",
        en: "Architected and maintained core business modules in ASP.NET Core & MVC using Repository and Unit of Work patterns. Tuned complex SQL Server queries and refactored legacy bottlenecks for faster daily operations."
      },
      m1Val: { ar: "بنية نظيفة", en: "Clean Arch" },
      m1Lbl: { ar: "Repository & UoW", en: "Repository & UoW" },
      m2Val: { ar: "أداء فائق", en: "High Speed" },
      m2Lbl: { ar: "تحسين SQL والأكواد", en: "SQL & Legacy Tuning" },
      stack: ["ASP.NET Core", "ASP.NET MVC", "C#", "SQL Server", "Bootstrap"]
    },
    {
      id: "proj-2",
      num: "02",
      category: { ar: "إنقاذ معماري • شركة KITS Technology", en: "Architectural Rescue • KITS Technology" },
      title: { ar: "إعادة هيكلة الـ Backend وتطوير نظام الحماية والمصادقة", en: "In-Place Backend Refactoring & Auth Overhaul" },
      desc: {
        ar: "قيادة استشارة تقنية لإصلاح مشروع مؤسسي، شملت إعادة تنظيم هيكلية النظام وتطوير الـ Authentication Flow ورفع كفاءة الكود دون هدم المشروع أو فقدان الـ Business Logic.",
        en: "Led technical consultation to rescue a stalled enterprise project. Restructured the backend architecture, hardened the authentication workflow, and elevated code readability without losing existing business logic."
      },
      m1Val: { ar: "بدون هدم", en: "Zero Rebuild" },
      m1Lbl: { ar: "الحفاظ على منطق الأعمال", en: "Preserved Business Logic" },
      m2Val: { ar: "جاهز للإطلاق", en: "Production" },
      m2Lbl: { ar: "تسليم Production ناجح", en: "Launch-Ready Delivery" },
      stack: ["System Architecture", "Authentication", "Code Refactoring", ".NET Backend"]
    },
    {
      id: "proj-3",
      num: "03",
      category: { ar: "أنظمة متكاملة وواجهات • عملاء وشركات", en: "Full-Stack & UI Systems • Multi-Client" },
      title: { ar: "بوابات ويب مخصصة ولوحات تحكم ERP متجاوبة", en: "Custom Web Portals & Responsive ERP Dashboards" },
      desc: {
        ar: "تصميم وتطوير عشرات التطبيقات ولوحات التحكم الإدارية التي تجمع بين دقة التصميم البصري (Photoshop/Illustrator) وقوة البرمجة بـ ASP.NET و Entity Framework و Bootstrap.",
        en: "Designed and developed dozens of full-stack web applications and administrative dashboards combining Photoshop/Illustrator visual precision with responsive HTML5, CSS3, Bootstrap, and ASP.NET backends."
      },
      m1Val: { ar: "100%", en: "100%" },
      m1Lbl: { ar: "واجهات متجاوبة مع كافة الشاشات", en: "Responsive UI Layouts" },
      m2Val: { ar: "نظام متكامل", en: "End-to-End" },
      m2Lbl: { ar: "قواعد بيانات + Backend + UI", en: "DB + Backend + UI" },
      stack: ["HTML5 / CSS3", "JavaScript / jQuery", "Bootstrap", "Entity Framework"]
    }
  ],
  education: [
    {
      id: "edu-1",
      year: { ar: "2013 – 2017", en: "2013 – 2017" },
      title: { ar: "بكالوريوس نظم المعلومات الإدارية (MIS)", en: "B.Sc. in Management Information Systems (MIS)" },
      inst: { ar: "أكاديمية المدينة (Madina Academy)", en: "Madina Academy" },
      grade: { ar: "التقدير التراكمي: امتياز مع مرتبة الشرف (A+)", en: "Cumulative Grade: A+ (Honors)" },
      desc: { ar: "", en: "" },
      bullets: []
    },
    {
      id: "edu-2",
      year: { ar: "مارس 2015", en: "March 2015" },
      title: { ar: "شهادة Microsoft Technology Associate (MTA)", en: "Microsoft Technology Associate (MTA)" },
      inst: { ar: "اعتماد رسمي من شركة مايكروسوفت", en: "Microsoft Certified Credential" },
      grade: { ar: "", en: "" },
      desc: {
        ar: "اعتماد دولي في أساسيات هندسة وتطوير البرمجيات وتقنيات مايكروسوفت .NET.",
        en: "Validated foundational expertise in software development and Microsoft .NET enterprise technologies."
      },
      bullets: []
    },
    {
      id: "edu-3",
      year: { ar: "أبريل 2014", en: "April 2014" },
      title: { ar: "مسار هندسة البرمجيات المتقدم (.NET Track)", en: "Professional .NET Engineering Track" },
      inst: { ar: "جامعة القاهرة (Cairo University)", en: "Cairo University" },
      grade: { ar: "", en: "" },
      desc: { ar: "", en: "" },
      bullets: [
        { ar: "البرمجة بلغة C# والبرمجة كائنية التوجه (OOP)", en: "C# Programming & Object-Oriented Design" },
        { ar: "تطوير تطبيقات الويب باستخدام ASP.NET", en: "ASP.NET Web Application Development" },
        { ar: "تصميم وإدارة قواعد البيانات Microsoft SQL Server", en: "Microsoft SQL Server Database Implementation" }
      ]
    }
  ],
  contact: {
    email: "Dev.Mohamed.Emam@gmail.com",
    phoneDisplay: "+20 111 030 6860",
    whatsappNumber: "201110306860",
    linkedinUrl: "https://www.linkedin.com/in/dev-mhamed-emam",
    linkedinDisplay: "linkedin.com/in/dev-mhamed-emam"
  }
};

// Helper to get active portfolio data (Smart Merge: preserves user's custom companies/logos in localStorage while applying code updates)
window.getPortfolioData = function () {
  const defaults = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
  try {
    const localOverride = localStorage.getItem("me_portfolio_cms_data");
    if (localOverride) {
      const parsed = JSON.parse(localOverride);
      // Always upgrade services to the newly enhanced v1.4.0 6-card services while keeping user's custom companies, logos, hero, etc.
      if (!parsed.services || parsed.services.length < 6) {
        parsed.services = defaults.services;
        parsed.meta = defaults.meta;
        localStorage.setItem("me_portfolio_cms_data", JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (e) {
    console.warn("Could not read localStorage override, using file data.", e);
  }
  return defaults;
};
