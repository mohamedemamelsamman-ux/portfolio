/**
 * Mohamed Emam Elsamman — Portfolio & Interactive CV Script
 * Handles: Bilingual Switcher (EN/AR + LTR/RTL), Theme Toggle (Light/Dark),
 * Career Timeline Popup Modal, Scroll Reveal Animations, Active Navigation,
 * Print CV, and Direct Contact Dispatch.
 */

const translations = {
  en: {
    "brand.name": "Mohamed Emam",
    "brand.role": "Software Developer Specialist",
    "nav.about": "What I Do",
    "nav.skills": "Skills",
    "nav.experience": "Companies",
    "nav.projects": "Solutions",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.badge": "Available for New Projects, Consulting & Enterprise Roles",
    "hero.greeting": "Hello, I'm",
    "hero.name": "Mohamed Emam Elsamman",
    "hero.title": "Software Developer Specialist",
    "hero.subtitle2": "& Technical Consultant",
    "hero.desc": "Over 10 years of experience turning complex business needs into fast, reliable, and easy-to-use digital systems — from complete company management platforms (ERP) and custom websites to modern user interfaces and system upgrades.",
    "hero.ctaPrimary": "Start a Conversation",
    "hero.ctaSecondary": "View Companies & Experience",
    "hero.ctaDownload": "Download / Print CV",

    "stats.years": "Years of Experience",
    "stats.yearsSub": "Continuous delivery since 2015",
    "stats.companies": "Leading Companies",
    "stats.companiesSub": "Specialist & leadership roles",
    "stats.erp": "Integrated Systems",
    "stats.erpSub": "From design to database",
    "stats.degree": "B.Sc. MIS Honors",
    "stats.degreeSub": "+ Microsoft MTA Certified",

    "about.tag": "What I Offer",
    "about.title": "How I Help Businesses & Clients Succeed",
    "about.subtitle": "Complete software solutions built for clarity, speed, and real business impact — combining strong system engineering with attractive, easy-to-use interfaces.",

    "about.card1.pill": "Business & Enterprise",
    "about.card1.title": "Integrated Business & ERP Systems",
    "about.card1.desc": "Building complete platforms that connect and manage your daily company operations, workflows, reports, and administrative dashboards in one reliable system.",
    "about.card1.b1": "Custom ERP & management systems tailored to your workflow",
    "about.card1.b2": "High security, multi-user permissions & accurate reporting",

    "about.card2.pill": "Design & User Experience",
    "about.card2.title": "Modern Websites & Interface Design",
    "about.card2.desc": "Designing and coding attractive, responsive websites and dashboards that look great on phones, tablets, and desktops — making complex tasks simple for any user.",
    "about.card2.b1": "Clean visual design backed by Photoshop & Illustrator expertise",
    "about.card2.b2": "100% responsive across mobile, tablet, and desktop screens",

    "about.card3.pill": "Technical Rescue & Upgrades",
    "about.card3.title": "Upgrading & Fixing Existing Systems",
    "about.card3.desc": "Have a slow, unstable, or stalled software project? I step in as a Technical Consultant to reorganize, speed up, and secure your system without starting over from scratch.",
    "about.card3.b1": "Solve architectural bottlenecks while keeping your business rules intact",
    "about.card3.b2": "Prepare stalled projects for a smooth, successful launch",

    "about.card4.pill": "Speed & Data Reliability",
    "about.card4.title": "Database Management & Performance",
    "about.card4.desc": "Structuring and optimizing company databases so your reports, searches, and daily transactions run smoothly and reliably even as your data grows over the years.",
    "about.card4.b1": "Fast data retrieval & query optimization in SQL Server",
    "about.card4.b2": "Safe, well-structured data architecture built for growth",

    "skills.tag": "Technical Arsenal",
    "skills.title": "Technologies, Patterns & Tools",
    "skills.subtitle": "A comprehensive full-stack .NET and frontend toolkit refined over a decade of production delivery.",
    "skills.cat1": "Backend & .NET Ecosystem",
    "skills.cat2": "Architecture & Engineering",
    "skills.cat3": "Database & Data Access",
    "skills.cat4": "Frontend, UI Design & Tools",

    "comp.tag": "Work History & Partners",
    "comp.title": "Prominent Companies I've Worked With",
    "comp.subtitle": "Over 10 years of trusted collaboration with software houses, enterprise companies, and direct clients.",
    "comp.currentBadge": "Current",
    "comp.leadBadge": "Consultant",
    "comp.multiBadge": "2 Tenures",

    "comp.c1.name": "Fridal",
    "comp.c1.role": "Software Developer Specialist",
    "comp.c1.years": "+4 Years (2021 – Present)",

    "comp.c2.name": "KITS Technology Co.",
    "comp.c2.role": "Technical Team Lead & Consultant",
    "comp.c2.years": "2024 – 2025 (Consultation)",

    "comp.c3.name": "Egyblanco",
    "comp.c3.role": "ASP.NET Web Developer & Designer",
    "comp.c3.years": "~5 Years (2015–17 & 2019–21)",

    "comp.c4.name": "VOC APPS",
    "comp.c4.role": "ASP.NET ERP Developer & Designer",
    "comp.c4.years": "2019 (ERP Full-Stack)",

    "comp.c5.name": "True Soft",
    "comp.c5.role": "ASP.NET Web Developer & Designer",
    "comp.c5.years": "2018 (Web Forms & UI)",

    "comp.c6.name": "GSS",
    "comp.c6.role": "ASP.NET Web Developer & Designer",
    "comp.c6.years": "1 Year (2017 – 2018)",

    "comp.c7.name": "Freelance & Direct Clients",
    "comp.c7.role": "Full-Stack Developer & Architect",
    "comp.c7.years": "+10 Years (2015 – Present)",

    "comp.ctaCard.title": "Full Career Timeline",
    "comp.ctaCard.desc": "Explore detailed achievements & dates across all 8 roles",
    "comp.ctaCard.btn": "Open Timeline Popup",
    "comp.openModalBtn": "View Detailed Career Timeline (2015 – Present)",

    "exp.tag": "Career Journey (2015 – Present)",
    "exp.title": "Full Chronological Work History",
    "exp.current": "Current Role • Full-time",
    "exp.consultant": "Leadership • Part-time (Freelance)",
    "exp.fulltime": "Full-time",
    "exp.parttime": "Part-time",
    "exp.independent": "Independent • Full-Stack",

    "exp.role1.title": "Software Developer Specialist",
    "exp.role1.company": "Fridal",
    "exp.role1.date": "Nov 2021 – Present",
    "exp.role1.b1": "Developed and maintained enterprise ERP systems and internal web applications using ASP.NET MVC & .NET Core.",
    "exp.role1.b2": "Applied Repository & Unit of Work patterns to enforce clean, modular, and testable architecture.",
    "exp.role1.b3": "Designed responsive user interfaces with HTML5, CSS3, JavaScript, Bootstrap, and custom media queries.",
    "exp.role1.b4": "Improved execution performance of legacy modules and participated in SQL Server database query optimization.",

    "exp.role2.title": "Technical Team Lead & Consultant",
    "exp.role2.company": "KITS Technology Co.",
    "exp.role2.date": "Nov 2024 – Mar 2025",
    "exp.role2.b1": "Recruited specifically to diagnose and resolve critical architectural bottlenecks in an ongoing project.",
    "exp.role2.b2": "Improved overall system structure, authentication flow, and code readability without costly ground-up rewrites.",
    "exp.role2.b3": "Refactored the backend for higher performance and long-term maintainability while preserving 100% of business logic.",
    "exp.role2.b4": "Successfully concluded the engagement after stabilizing and preparing the platform for production launch.",

    "exp.role3.title": "ASP.NET Web Developer & Web Designer",
    "exp.role3.company": "Egyblanco",
    "exp.role3.date": "Jun 2019 – Nov 2021",
    "exp.role3.b1": "Architected and delivered responsive websites and custom web applications using ASP.NET MVC, HTML5, CSS3, JavaScript, and Bootstrap.",

    "exp.role4.title": "ASP.NET Web Developer & Web Designer",
    "exp.role4.company": "VOC APPS",
    "exp.role4.date": "Jun 2019 – Aug 2019",
    "exp.role4.b1": "Developed full-stack ERP system frontends and backends utilizing ASP.NET MVC and responsive Bootstrap-based UI components.",

    "exp.role5.title": "ASP.NET Web Developer & Web Designer",
    "exp.role5.company": "True Soft",
    "exp.role5.date": "Feb 2018 – Aug 2018",
    "exp.role5.b1": "Built and styled ASP.NET Web Forms applications with modern frontend layouts using HTML, CSS, JavaScript, and Bootstrap.",

    "exp.role6.title": "Junior ASP.NET Web Developer & Web Designer",
    "exp.role6.company": "GSS",
    "exp.role6.date": "Apr 2017 – Feb 2018",
    "exp.role6.b1": "Developed and maintained client web applications using ASP.NET Web Forms and responsive Bootstrap interfaces.",

    "exp.role7.title": "Junior ASP.NET Web Developer & Web Designer",
    "exp.role7.company": "Egyblanco",
    "exp.role7.date": "Jan 2015 – Sep 2017",
    "exp.role7.b1": "Contributed to multiple ASP.NET Web Forms projects with a strong focus on clean, user-friendly frontend designs using HTML, CSS, and JS.",

    "exp.role8.title": "Freelance Full Stack Developer",
    "exp.role8.company": "Self-Employed / Direct Clients",
    "exp.role8.date": "Jan 2015 – Present",
    "exp.role8.b1": "Delivered complete turnkey web systems to diverse clients covering database architecture, .NET backend engineering, and custom frontend design.",

    "projects.tag": "Highlighted Deliveries",
    "projects.title": "Enterprise Case Studies & Solutions",
    "projects.subtitle": "Representative real-world engineering challenges solved across ERP systems, architectural consulting, and full-stack platforms.",
    "projects.p1.cat": "Enterprise ERP • Fridal",
    "projects.p1.title": "Enterprise ERP Platform & Legacy Optimization",
    "projects.p1.desc": "Architected and maintained core business modules in ASP.NET Core & MVC using Repository and Unit of Work patterns. Tuned complex SQL Server queries and refactored legacy bottlenecks for faster daily operations.",
    "projects.p1.m1Val": "Clean Arch",
    "projects.p1.m1Lbl": "Repository & UoW",
    "projects.p1.m2Val": "High Speed",
    "projects.p1.m2Lbl": "SQL & Legacy Tuning",

    "projects.p2.cat": "Architectural Rescue • KITS Technology",
    "projects.p2.title": "In-Place Backend Refactoring & Auth Overhaul",
    "projects.p2.desc": "Led technical consultation to rescue a stalled enterprise project. Restructured the backend architecture, hardened the authentication workflow, and elevated code readability without losing existing business logic.",
    "projects.p2.m1Val": "Zero Rebuild",
    "projects.p2.m1Lbl": "Preserved Business Logic",
    "projects.p2.m2Val": "Production",
    "projects.p2.m2Lbl": "Launch-Ready Delivery",

    "projects.p3.cat": "Full-Stack & UI Systems • Multi-Client",
    "projects.p3.title": "Custom Web Portals & Responsive ERP Dashboards",
    "projects.p3.desc": "Designed and developed dozens of full-stack web applications and administrative dashboards combining Photoshop/Illustrator visual precision with responsive HTML5, CSS3, Bootstrap, and ASP.NET backends.",
    "projects.p3.m1Val": "100%",
    "projects.p3.m1Lbl": "Responsive UI Layouts",
    "projects.p3.m2Val": "End-to-End",
    "projects.p3.m2Lbl": "DB + Backend + UI",

    "edu.tag": "Academic & Credentials",
    "edu.title": "Education, Certifications & Training",
    "edu.deg.year": "2013 – 2017",
    "edu.deg.title": "B.Sc. in Management Information Systems (MIS)",
    "edu.deg.inst": "Madina Academy",
    "edu.deg.grade": "Cumulative Grade: A+ (Honors)",
    "edu.cert.year": "March 2015",
    "edu.cert.title": "Microsoft Technology Associate (MTA)",
    "edu.cert.inst": "Microsoft Certified Credential",
    "edu.cert.desc": "Validated foundational expertise in software development and Microsoft .NET enterprise technologies.",
    "edu.train.year": "April 2014",
    "edu.train.title": "Professional .NET Engineering Track",
    "edu.train.inst": "Cairo University",
    "edu.train.c1": "C# Programming & Object-Oriented Design",
    "edu.train.c2": "ASP.NET Web Application Development",
    "edu.train.c3": "Microsoft SQL Server Database Implementation",

    "contact.tag": "Get In Touch",
    "contact.title": "Let's Build or Scale Your Next System",
    "contact.desc": "Whether you need a senior specialist for an enterprise ERP system, a technical consultant to upgrade an existing project, or a custom website — feel free to reach out directly.",
    "contact.emailLabel": "Email Address",
    "contact.phoneLabel": "Phone / WhatsApp",
    "contact.linkedinLabel": "LinkedIn Profile",
    "contact.formTitle": "Send a Direct Message",
    "contact.formName": "Your Name",
    "contact.formEmail": "Your Email",
    "contact.formSubject": "Subject / Project Type",
    "contact.formMessage": "Message Details",
    "contact.formSubmit": "Send via Email",
    "contact.formWhatsapp": "Send via WhatsApp",

    "footer.copy": "© 2026 Mohamed Emam Elsamman. All rights reserved."
  },

  ar: {
    "brand.name": "محمد إمام السمان",
    "brand.role": "أخصائي تطوير برمجيات",
    "nav.about": "ماذا أقدم",
    "nav.skills": "المهارات",
    "nav.experience": "الشركات",
    "nav.projects": "الحلول البرمجية",
    "nav.education": "التعليم",
    "nav.contact": "تواصل معي",

    "hero.badge": "متاح للمشاريع الجديدة، الاستشارات التقنية، والوظائف القيادية",
    "hero.greeting": "أهلاً بك، أنا",
    "hero.name": "محمد إمام السمان",
    "hero.title": "أخصائي تطوير برمجيات",
    "hero.subtitle2": "واستشاري حلول تقنية",
    "hero.desc": "خبرة تمتد لأكثر من 10 سنوات في تحويل احتياجات الشركات والأعمال إلى أنظمة رقمية سريعة، مستقرة، وسهلة الاستخدام — بداية من أنظمة إدارة المؤسسات المتكاملة (ERP) والمواقع المخصصة، وحتى تصميم الواجهات العصرية وتطوير الأنظمة القائمة.",
    "hero.ctaPrimary": "تواصل معي الآن",
    "hero.ctaSecondary": "أبرز الشركات وسنوات الخبرة",
    "hero.ctaDownload": "تحميل / طباعة الـ CV",

    "stats.years": "سنوات من الخبرة",
    "stats.yearsSub": "عمل متواصل منذ عام 2015",
    "stats.companies": "شركات ومؤسسات كبرى",
    "stats.companiesSub": "مناصب تخصصية وقيادية",
    "stats.erp": "أنظمة ومواقع متكاملة",
    "stats.erpSub": "من التصميم وحتى قواعد البيانات",
    "stats.degree": "بكالوريوس نظم معلومات",
    "stats.degreeSub": "بتقدير امتياز A+ واعتماد مايكروسوفت",

    "about.tag": "الخبرات والخدمات",
    "about.title": "كيف أساعد الشركات والعملاء على النجاح؟",
    "about.subtitle": "حلول برمجية متكاملة تجمع بين قوة الأداء وسهولة الاستخدام، مصممة خصيصاً لتسهيل إدارة أعمالك وتقديم تجربة مميزة للمستخدمين.",

    "about.card1.pill": "إدارة الشركات والمؤسسات",
    "about.card1.title": "بناء أنظمة الـ ERP وإدارة الأعمال",
    "about.card1.desc": "تطوير منصات وأنظمة متكاملة تربط وتدير كافة عمليات شركتك اليومية، والتقارير، ولوحات التحكم الإدارية في نظام واحد موثوق وسريع.",
    "about.card1.b1": "أنظمة إدارة مخصصة بالكامل لتناسب طبيعة عملك",
    "about.card1.b2": "حماية عالية، صلاحيات متعددة للمستخدمين، وتقارير دقيقة",

    "about.card2.pill": "التصميم وتجربة المستخدم",
    "about.card2.title": "تصميم وتطوير مواقع وواجهات عصرية",
    "about.card2.desc": "تصميم وبرمجة مواقع ولوحات تحكم جذابة وسريعة التجاوب، تعمل بكفاءة وأناقة على الموبايل والتابلت والكمبيوتر وتجعل الاستخدام بسيطاً لأي شخص.",
    "about.card2.b1": "تصميم بصري احترافي بخبرة في Photoshop و Illustrator",
    "about.card2.b2": "متجاوب 100% مع جميع مقاسات الشاشات والأجهزة",

    "about.card3.pill": "الاستشارات وتطوير الأنظمة",
    "about.card3.title": "إنقاذ وتحديث الأنظمة والمشاريع القائمة",
    "about.card3.desc": "هل لديك نظام بطيء أو مشروع برمجي متعثر؟ أتدخل كاستشاري تقني لإعادة تنظيم النظام وتسريعه وتأمينه وتجهيزه للإطلاق دون الحاجة لهدمه أو بنائه من الصفر.",
    "about.card3.b1": "حل المشاكل التقنية المعقدة مع الحفاظ الكامل على قواعد عملك",
    "about.card3.b2": "رفع كفاءة وسرعة النظام وتجهيزه للتشغيل الفعلي بأمان",

    "about.card4.pill": "السرعة واستقرار البيانات",
    "about.card4.title": "تنظيم قواعد البيانات ورفع الكفاءة",
    "about.card4.desc": "بناء وتحسين قواعد بيانات الشركات لضمان سرعة استخراج التقارير والبحث وإتمام العمليات اليومية بسلاسة تامة مهما زاد حجم البيانات بمرور السنين.",
    "about.card4.b1": "تسريع عمليات البحث والتقارير في قواعد بيانات SQL Server",
    "about.card4.b2": "هيكلة بيانات آمنة ومنظمة قابلة للتوسع المستقبلي",

    "skills.tag": "الترسانة التقنية",
    "skills.title": "التقنيات والأنماط البرمجية والأدوات",
    "skills.subtitle": "منظومة متكاملة من أدوات تطوير الـ Full-Stack .NET وتصميم الواجهات صُقلت على مدار أكثر من عقد من العمل الفعلي.",
    "skills.cat1": "تطوير الـ Backend وبيئة .NET",
    "skills.cat2": "هندسة البرمجيات والـ Architecture",
    "skills.cat3": "قواعد البيانات وإدارة البيانات",
    "skills.cat4": "تطوير الواجهات، التصميم والأدوات",

    "comp.tag": "سجل الخبرات والشركات",
    "comp.title": "أبرز الشركات التي عملت معها",
    "comp.subtitle": "أكثر من 10 سنوات من التعاون المثمر مع شركات البرمجيات والمؤسسات والعملاء المباشرين.",
    "comp.currentBadge": "حالياً",
    "comp.leadBadge": "استشاري",
    "comp.multiBadge": "فترتا عمل",

    "comp.c1.name": "شركة Fridal",
    "comp.c1.role": "Software Developer Specialist",
    "comp.c1.years": "+4 سنوات (2021 – الآن)",

    "comp.c2.name": "شركة KITS Technology",
    "comp.c2.role": "Technical Team Lead & Consultant",
    "comp.c2.years": "2024 – 2025 (استشاري تقني)",

    "comp.c3.name": "شركة Egyblanco",
    "comp.c3.role": "ASP.NET Web Developer & Designer",
    "comp.c3.years": "~5 سنوات (2015–17 و 2019–21)",

    "comp.c4.name": "شركة VOC APPS",
    "comp.c4.role": "ASP.NET ERP Developer & Designer",
    "comp.c4.years": "2019 (تطوير أنظمة ERP)",

    "comp.c5.name": "شركة True Soft",
    "comp.c5.role": "ASP.NET Web Developer & Designer",
    "comp.c5.years": "2018 (تطوير ويب وواجهات)",

    "comp.c6.name": "شركة GSS",
    "comp.c6.role": "ASP.NET Web Developer & Designer",
    "comp.c6.years": "سنة واحدة (2017 – 2018)",

    "comp.c7.name": "العمل الحر وعملاء مباشرين",
    "comp.c7.role": "Full-Stack Developer & Architect",
    "comp.c7.years": "+10 سنوات (2015 – الآن)",

    "comp.ctaCard.title": "المخطط الزمني الكامل",
    "comp.ctaCard.desc": "اضغط لاستعراض التفاصيل والتواريخ والمهام لكل شركة",
    "comp.ctaCard.btn": "عرض المخطط الزمني",
    "comp.openModalBtn": "عرض المخطط الزمني التفصيلي للخبرات (2015 – الآن)",

    "exp.tag": "المسيرة المهنية (2015 – الآن)",
    "exp.title": "المخطط الزمني الكامل للخبرات والشركات",
    "exp.current": "الوظيفة الحالية • دوام كامل",
    "exp.consultant": "قيادة تقنية • دوام جزئي (استشاري)",
    "exp.fulltime": "دوام كامل",
    "exp.parttime": "دوام جزئي",
    "exp.independent": "عمل حر • Full-Stack",

    "exp.role1.title": "أخصائي تطوير برمجيات (Software Developer Specialist)",
    "exp.role1.company": "شركة Fridal",
    "exp.role1.date": "نوفمبر 2021 – الآن",
    "exp.role1.b1": "تطوير وصيانة أنظمة الـ ERP وتطبيقات الويب المؤسسية باستخدام ASP.NET MVC و .NET Core.",
    "exp.role1.b2": "تطبيق أنماط Repository و Unit of Work لبناء بنية برمجية نظيفة وقابلة للتوسع والصيانة.",
    "exp.role1.b3": "تصميم واجهات مستخدم متجاوبة بالكامل باستخدام HTML5 و CSS3 و JavaScript و Bootstrap.",
    "exp.role1.b4": "رفع كفاءة وأداء الأكواد القديمة (Legacy Code) والمشاركة الفعالة في تحسين أداء قواعد البيانات SQL Server.",

    "exp.role2.title": "قائد فريق تقني واستشاري برمجيات (Technical Team Lead & Consultant)",
    "exp.role2.company": "شركة KITS Technology Co.",
    "exp.role2.date": "نوفمبر 2024 – مارس 2025",
    "exp.role2.b1": "التعاقد خصيصاً لتشخيص وحل المشكلات المعمارية (Architectural Issues) في مشروع قائم.",
    "exp.role2.b2": "تحسين هيكلية النظام، ومسار المصادقة والأمان (Authentication Flow)، وجودة قراءة الكود دون الحاجة لإعادة بناء المشروع من الصفر.",
    "exp.role2.b3": "إعادة هيكلة الـ Backend لرفع الأداء وسهولة الصيانة مع الحفاظ الكامل على منطق الأعمال (Business Logic).",
    "exp.role2.b4": "إتمام المهمة الاستشارية بنجاح بعد استقرار النظام وتجهيزه للإطلاق الفعلي (Production Launch).",

    "exp.role3.title": "مطور ويب ASP.NET ومصمم واجهات",
    "exp.role3.company": "شركة Egyblanco",
    "exp.role3.date": "يونيو 2019 – نوفمبر 2021",
    "exp.role3.b1": "بناء وتطوير مواقع وتطبيقات ويب متجاوبة باستخدام ASP.NET MVC و HTML5 و CSS3 و JavaScript و Bootstrap.",

    "exp.role4.title": "مطور ويب ASP.NET ومصمم واجهات",
    "exp.role4.company": "شركة VOC APPS",
    "exp.role4.date": "يونيو 2019 – أغسطس 2019",
    "exp.role4.b1": "تطوير واجهات وأنظمة خلفية (Full-Stack) لوحدات نظام ERP باستخدام ASP.NET MVC وواجهات Bootstrap.",

    "exp.role5.title": "مطور ويب ASP.NET ومصمم واجهات",
    "exp.role5.company": "شركة True Soft",
    "exp.role5.date": "فبراير 2018 – أغسطس 2018",
    "exp.role5.b1": "العمل على تطوير تطبيقات ASP.NET Web Forms وتصميم واجهات المستخدم باستخدام HTML و CSS و JS و Bootstrap.",

    "exp.role6.title": "مطور ويب ASP.NET ومصمم واجهات (Junior)",
    "exp.role6.company": "شركة GSS",
    "exp.role6.date": "أبريل 2017 – فبراير 2018",
    "exp.role6.b1": "تطوير وصيانة تطبيقات الويب باستخدام ASP.NET Web Forms وتصميمات Bootstrap المتجاوبة.",

    "exp.role7.title": "مطور ويب ASP.NET ومصمم واجهات (Junior)",
    "exp.role7.company": "شركة Egyblanco",
    "exp.role7.date": "يناير 2015 – سبتمبر 2017",
    "exp.role7.b1": "المشاركة في تطوير عدة مشاريع Web Forms مع التركيز على تصميم واجهات أمامية نظيفة وسهلة الاستخدام.",

    "exp.role8.title": "مطور Full Stack مستقل (Freelance)",
    "exp.role8.company": "عمل حر / عملاء مباشرين",
    "exp.role8.date": "يناير 2015 – الآن",
    "exp.role8.b1": "تسليم أنظمة برمجية متكاملة للعملاء تشمل تحليل وتصميم قواعد البيانات، برمجة الـ Backend، وتصميم الواجهات الأمامية.",

    "projects.tag": "نماذج من الإنجازات",
    "projects.title": "دراسات حالة وحلول برمجية (Case Studies)",
    "projects.subtitle": "نماذج حقيقية للتحديات الهندسية التي تم إنجازها في أنظمة الـ ERP، والاستشارات المعمارية، وتطوير الأنظمة المتكاملة.",
    "projects.p1.cat": "أنظمة ERP • شركة Fridal",
    "projects.p1.title": "تطوير منصة ERP مؤسسية وتحسين أداء الأنظمة",
    "projects.p1.desc": "بناء وصيانة وحدات الأعمال الأساسية باستخدام ASP.NET Core و MVC مع تطبيق Repository & Unit of Work، وتحسين استعلامات SQL Server المعقدة لتسريع العمليات اليومية.",
    "projects.p1.m1Val": "بنية نظيفة",
    "projects.p1.m1Lbl": "Repository & UoW",
    "projects.p1.m2Val": "أداء فائق",
    "projects.p1.m2Lbl": "تحسين SQL والأكواد",

    "projects.p2.cat": "إنقاذ معماري • شركة KITS Technology",
    "projects.p2.title": "إعادة هيكلة الـ Backend وتطوير نظام الحماية والمصادقة",
    "projects.p2.desc": "قيادة استشارة تقنية لإصلاح مشروع مؤسسي، شملت إعادة تنظيم هيكلية النظام وتطوير الـ Authentication Flow ورفع كفاءة الكود دون هدم المشروع أو فقدان الـ Business Logic.",
    "projects.p2.m1Val": "بدون هدم",
    "projects.p2.m1Lbl": "الحفاظ على منطق الأعمال",
    "projects.p2.m2Val": "جاهز للإطلاق",
    "projects.p2.m2Lbl": "تسليم Production ناجح",

    "projects.p3.cat": "أنظمة متكاملة وواجهات • عملاء وشركات",
    "projects.p3.title": "بوابات ويب مخصصة ولوحات تحكم ERP متجاوبة",
    "projects.p3.desc": "تصميم وتطوير عشرات التطبيقات ولوحات التحكم الإدارية التي تجمع بين دقة التصميم البصري (Photoshop/Illustrator) وقوة البرمجة بـ ASP.NET و Entity Framework و Bootstrap.",
    "projects.p3.m1Val": "100%",
    "projects.p3.m1Lbl": "واجهات متجاوبة مع كافة الشاشات",
    "projects.p3.m2Val": "نظام متكامل",
    "projects.p3.m2Lbl": "قواعد بيانات + Backend + UI",

    "edu.tag": "المؤهلات العلمية والشهادات",
    "edu.title": "التعليم، الشهادات المعتمدة والتدريب",
    "edu.deg.year": "2013 – 2017",
    "edu.deg.title": "بكالوريوس نظم المعلومات الإدارية (MIS)",
    "edu.deg.inst": "أكاديمية المدينة (Madina Academy)",
    "edu.deg.grade": "التقدير التراكمي: امتياز مع مرتبة الشرف (A+)",
    "edu.cert.year": "مارس 2015",
    "edu.cert.title": "شهادة Microsoft Technology Associate (MTA)",
    "edu.cert.inst": "اعتماد رسمي من شركة مايكروسوفت",
    "edu.cert.desc": "اعتماد دولي في أساسيات هندسة وتطوير البرمجيات وتقنيات مايكروسوفت .NET.",
    "edu.train.year": "أبريل 2014",
    "edu.train.title": "مسار هندسة البرمجيات المتقدم (.NET Track)",
    "edu.train.inst": "جامعة القاهرة (Cairo University)",
    "edu.train.c1": "البرمجة بلغة C# والبرمجة كائنية التوجه (OOP)",
    "edu.train.c2": "تطوير تطبيقات الويب باستخدام ASP.NET",
    "edu.train.c3": "تصميم وإدارة قواعد البيانات Microsoft SQL Server",

    "contact.tag": "تواصل مباشر",
    "contact.title": "لنبدأ العمل على مشروعك أو نظامك القادم",
    "contact.desc": "سواء كنت تبحث عن أخصائي خبير لتطوير نظام ERP، أو استشاري تقني لتحديث مشروع قائم، أو بناء موقع وتطبيق ويب متكامل — يسعدني تواصلك المباشر.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.phoneLabel": "الهاتف / واتساب",
    "contact.linkedinLabel": "حساب LinkedIn",
    "contact.formTitle": "أرسل رسالة مباشرة",
    "contact.formName": "الاسم بالكامل",
    "contact.formEmail": "البريد الإلكتروني",
    "contact.formSubject": "الموضوع / نوع المشروع",
    "contact.formMessage": "تفاصيل الرسالة",
    "contact.formSubmit": "إرسال عبر الإيميل",
    "contact.formWhatsapp": "إرسال عبر واتساب",

    "footer.copy": "© 2026 محمد إمام السمان. جميع الحقوق محفوظة."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const themeToggleBtn = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const printCvBtn = document.getElementById("printCvBtn");
  const contactForm = document.getElementById("contactForm");
  const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");

  // Modal Elements
  const timelineModal = document.getElementById("timelineModal");
  const openTimelineBtn = document.getElementById("openTimelineBtn");
  const openTimelineCard = document.getElementById("openTimelineCard");
  const closeTimelineBtn = document.getElementById("closeTimelineBtn");

  // 1. Initialize Theme (Default: light)
  const savedTheme = localStorage.getItem("me_portfolio_theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("me_portfolio_theme", nextTheme);
  });

  // 2. Initialize Language (Default: Arabic or saved preference)
  let currentLang = localStorage.getItem("me_portfolio_lang") || "ar";
  applyLanguage(currentLang);

  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    applyLanguage(currentLang);
    localStorage.setItem("me_portfolio_lang", currentLang);
  });

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    langLabel.textContent = lang === "en" ? "العربية" : "English";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const nameInput = document.getElementById("senderName");
    const subjectInput = document.getElementById("senderSubject");
    const messageInput = document.getElementById("senderMessage");

    if (lang === "ar") {
      if (nameInput) nameInput.placeholder = "أحمد محمد...";
      if (subjectInput) subjectInput.placeholder = "مشروع ERP / استشارة تقنية / تصميم موقع";
      if (messageInput) messageInput.placeholder = "اكتب نبذة مختصرة عن المشروع أو المطلوب...";
    } else {
      if (nameInput) nameInput.placeholder = "Ahmed / John...";
      if (subjectInput) subjectInput.placeholder = "ERP Project / Technical Consultation / Web Design";
      if (messageInput) messageInput.placeholder = "Tell me briefly about your project or role...";
    }
  }

  // 3. Timeline Popup Modal Logic
  function openModal() {
    if (!timelineModal) return;
    timelineModal.classList.add("open");
    timelineModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!timelineModal) return;
    timelineModal.classList.remove("open");
    timelineModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openTimelineBtn) openTimelineBtn.addEventListener("click", openModal);
  if (openTimelineCard) {
    openTimelineCard.addEventListener("click", openModal);
    openTimelineCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal();
      }
    });
  }
  if (closeTimelineBtn) closeTimelineBtn.addEventListener("click", closeModal);

  if (timelineModal) {
    timelineModal.addEventListener("click", (e) => {
      if (e.target === timelineModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && timelineModal && timelineModal.classList.contains("open")) {
      closeModal();
    }
  });

  // 4. Mobile Navigation Drawer
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // 5. Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 6. Active Navigation Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (navLink) {
        if (scrollY >= top && scrollY < top + height) {
          navLink.classList.add("active");
        } else {
          navLink.classList.remove("active");
        }
      }
    });
  });

  // 7. Print / Download CV Button
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // 8. Contact Form (Email & WhatsApp handlers)
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
      window.location.href = `mailto:Dev.Mohamed.Emam@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener("click", () => {
      const name = document.getElementById("senderName").value.trim() || "Client";
      const subject = document.getElementById("senderSubject").value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("senderMessage").value.trim() || "";
      const text = `Hello Eng. Mohamed, I'm ${name} (${subject}). ${message}`;
      window.open(`https://wa.me/201110306860?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });
  }
});
