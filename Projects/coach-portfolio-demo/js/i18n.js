/* ============================================================
   COACH TAREK EL-ZEINY — Bilingual Dictionary (AR / EN)
   Shared across index.html & admin.html
   ============================================================ */

(function () {
  "use strict";

  const LANG_KEY = "coach_tarek_demo_lang";

  const TRANSLATIONS = {
    ar: {
      "demo.backPortfolio": "العودة لمعرض مشاريع م. محمد إمام",
      "demo.badge": "نموذج موقع مدرب رياضي + لوحة تحكم • مشروع #9",
      "nav.about": "نبذة عني",
      "nav.programs": "البرامج التدريبية",
      "nav.portfolio": "أعمالي السابقة",
      "nav.book": "احجز جلستك",
      "nav.contact": "تواصل معي",
      "nav.adminDemo": "لوحة المدرب (Admin)",

      "hero.kicker": "أداء رياضي • قوة • تأهيل كرة قدم",
      "hero.ctaBook": "احجز جلستك",
      "hero.ctaWork": "أعمالي السابقة",
      "hero.stat1": "رياضي ولاعب متدرّب",
      "hero.stat2": "نسبة الالتزام بالخطة",
      "hero.stat3": "سنة خبرة ميدانية",

      "about.tag": "فلسفة التدريب والخبرة",
      "about.title": "منهجية علمية تجمع بين قوة الجيم وأداء الملعب",
      "about.card1Title": "تقييم حركي وبنائي دقيق",
      "about.card1Desc": "نبدأ بقياس نقاط القوة والمرونة وتحليل نمط حياتك لبناء جدول يناسبك فعلياً.",
      "about.card2Title": "تدريب نوعي للرياضيين والهواة",
      "about.card2Desc": "برامج مخصصة للاعبي كرة القدم لرفع السرعة والالتحام وبرامج تضخيم وتنشيف لرواد الجيم.",
      "about.card3Title": "متابعة حية ومرونة مواعيد",
      "about.card3Desc": "تحديد الموعد مباشرة حسب جدول العمل الفعلي للمدرب مع تأكيد فوري عبر واتساب.",

      "prog.tag": "البرامج والخدمات",
      "prog.title": "اختر البرنامج التدريبي المناسب لهدفك",
      "prog.payNote": "ملاحظة: الدفع يتم الاتفاق عليه عند تأكيد الموعد",
      "prog.selectBtn": "اختر هذا البرنامج واحجز ←",

      "port.tag": "قصص نجاح ونتائج موثقة",
      "port.title": "أعمالي السابقة مع اللاعبين والعملاء",
      "port.fAll": "الكل",
      "port.fTrans": "قصص نجاح",
      "port.fTrain": "تدريبات",
      "port.fWork": "ورش عمل",

      "book.tag": "حجز موعد تجريبي أو جلسة تقييم",
      "book.title": "احجز جلستك الآن في 3 خطوات",
      "book.step1": "1. اختر البرنامج التدريبي",
      "book.step2": "2. اختر التاريخ والوقت المتاح",
      "book.step3": "3. بياناتك الشخصية",
      "book.progLabel": "البرنامج المطلوب *",
      "book.dateLabel": "تاريخ الجلسة *",
      "book.timeLabel": "الموعد المتاح *",
      "book.offDay": "المدرب في إجازة في هذا اليوم — يرجى اختيار يوم آخر من أيام العمل.",
      "book.nameLabel": "الاسم الكامل *",
      "book.phoneLabel": "رقم الموبايل / واتساب *",
      "book.notesLabel": "ملاحظات أو هدفك التدريبي",
      "book.submitBtn": "تأكيد طلب الحجز",
      "book.payReminder": "الدفع يتم الاتفاق عليه عند تأكيد الموعد عبر واتساب",
      "book.modalTitle": "تم استلام طلب الحجز بنجاح!",
      "book.modalSub": "تم حفظ الحجز بحالة (قيد الانتظار Pending) في النظام — يمكنك إرسال التفاصيل الآن على واتساب المدرب لتأكيد الساعة النهائية:",
      "book.modalWaBtn": "أرسل تفاصيل الحجز واتساب",
      "book.modalClose": "إغلاق",

      "contact.tag": "تواصل مباشر",
      "contact.title": "عندك استفسار؟ ابعت رسالة للمدرب",
      "contact.desc": "سواء بتجهز لاختبارات نادي، أو عايز تبدأ رحلة تغيير جسمك في الجيم — اكتب رسالتك أو كلمني واتساب مباشرة.",
      "contact.nameLabel": "اسمك *",
      "contact.phoneLabel": "رقم التليفون *",
      "contact.msgLabel": "رسالتك *",
      "contact.sendBtn": "إرسال الرسالة",
      "contact.sentSuccess": "✅ تم إرسال رسالتك وحفظها في لوحة التحكم بنجاح!",

      "footer.copy": "© 2026 كابتن طارق الزيني — نموذج تجريبي تفاعلي (Static Prototype).",

      // Admin Dashboard
      "adm.backSite": "العودة للموقع العام",
      "adm.resetBtn": "استعادة البيانات الافتراضية",
      "adm.title": "لوحة تحكم المدرب (Admin Demo)",
      "adm.tabBookings": "طلبات الحجز",
      "adm.tabAvail": "إعدادات المواعيد",
      "adm.tabPortfolio": "إدارة الأعمال السابقة",
      "adm.tabMessages": "الرسائل",
      "adm.loginTitle": "دخول لوحة تحكم المدرب",
      "adm.loginHint": "نموذج تجريبي: استخدم البيانات الافتراضية الجاهزة بالأسفل للمعاينة الفورية.",
      "adm.userLabel": "اسم المستخدم",
      "adm.pinLabel": "رمز الدخول (PIN)",
      "adm.loginBtn": "دخول للوحة التحكم",
      "adm.quickFill": "ملء ودخول سريع (admin / 1234)",
      "adm.statTotal": "إجمالي الحجوزات",
      "adm.statPending": "قيد الانتظار",
      "adm.statConfirmed": "حجوزات مؤكدة",
      "adm.statMsgs": "رسائل غير مقروءة",
      "adm.waReply": "رد عبر واتساب",
      "adm.confirm": "تأكيد",
      "adm.cancel": "إلغاء",
      "adm.saveAvail": "حفظ مواعيد العمل وتطبيقها فوراً",
      "adm.addPortTitle": "إضافة عمل أو قصة نجاح جديدة",
      "adm.addPortBtn": "إضافة للمعرض"
    },
    en: {
      "demo.backPortfolio": "Back to Mohamed Emam Portfolio",
      "demo.badge": "Sports Coach Prototype + Admin • Project #9",
      "nav.about": "About",
      "nav.programs": "Programs",
      "nav.portfolio": "Portfolio",
      "nav.book": "Book Now",
      "nav.contact": "Contact",
      "nav.adminDemo": "Admin Demo",

      "hero.kicker": "STRENGTH • CONDITIONING • FOOTBALL PERFORMANCE",
      "hero.ctaBook": "Book a Session",
      "hero.ctaWork": "View My Work",
      "hero.stat1": "Athletes & Clients Coached",
      "hero.stat2": "Program Adherence Rate",
      "hero.stat3": "Years Coaching Experience",

      "about.tag": "COACHING PHILOSOPHY",
      "about.title": "Sports Science Bridging Gym Power & Pitch Performance",
      "about.card1Title": "Movement & Baseline Screening",
      "about.card1Desc": "Every journey starts with mobility, strength symmetry, and lifestyle profiling to personalize your plan.",
      "about.card2Title": "Gym & Football Specialization",
      "about.card2Desc": "Targeted sprint conditioning for football players alongside structured hypertrophy and fat-loss coaching.",
      "about.card3Title": "Live Availability Sync",
      "about.card3Desc": "Session slots dynamically follow real working hours configured by the coach with instant WhatsApp follow-up.",

      "prog.tag": "TRAINING PROGRAMS",
      "prog.title": "Choose the Coaching Track Built for Your Goal",
      "prog.payNote": "Note: Payment arranged upon confirmation",
      "prog.selectBtn": "Select Program & Book →",

      "port.tag": "PROVEN RESULTS",
      "port.title": "Transformations, Pitch Camps & Workshops",
      "port.fAll": "All",
      "port.fTrans": "Transformations",
      "port.fTrain": "Training",
      "port.fWork": "Workshops",

      "book.tag": "SESSION REQUEST",
      "book.title": "Book Your Session in 3 Simple Steps",
      "book.step1": "1. Choose Training Program",
      "book.step2": "2. Select Date & Time Slot",
      "book.step3": "3. Client Details",
      "book.progLabel": "Training Program *",
      "book.dateLabel": "Preferred Date *",
      "book.timeLabel": "Available Time Slot *",
      "book.offDay": "Coach is off on this day — please pick another working day.",
      "book.nameLabel": "Full Name *",
      "book.phoneLabel": "Phone / WhatsApp *",
      "book.notesLabel": "Notes or Training Goals",
      "book.submitBtn": "Submit Booking Request",
      "book.payReminder": "Payment arranged upon confirmation via WhatsApp",
      "book.modalTitle": "Booking Request Saved!",
      "book.modalSub": "Your request is stored as Pending in our demo system. Tap below to send the booking details directly via WhatsApp:",
      "book.modalWaBtn": "Send via WhatsApp",
      "book.modalClose": "Close",

      "contact.tag": "DIRECT CONTACT",
      "contact.title": "Questions? Send a Direct Message",
      "contact.desc": "Preparing for club trials or starting your fitness transformation? Leave a message or tap WhatsApp anytime.",
      "contact.nameLabel": "Your Name *",
      "contact.phoneLabel": "Phone Number *",
      "contact.msgLabel": "Message *",
      "contact.sendBtn": "Send Message",
      "contact.sentSuccess": "✅ Message saved and delivered to the Coach Admin inbox!",

      "footer.copy": "© 2026 Coach Tarek El-Zeiny — Interactive Frontend Prototype.",

      // Admin Dashboard
      "adm.backSite": "Back to Website",
      "adm.resetBtn": "Reset Demo Data",
      "adm.title": "Coach Admin Dashboard",
      "adm.tabBookings": "Booking Requests",
      "adm.tabAvail": "Availability Settings",
      "adm.tabPortfolio": "Portfolio Manager",
      "adm.tabMessages": "Contact Messages",
      "adm.loginTitle": "Coach Admin Login",
      "adm.loginHint": "Demo Mode: Use the pre-filled credentials below (`admin` / `1234`) for instant inspection.",
      "adm.userLabel": "Username",
      "adm.pinLabel": "PIN Code",
      "adm.loginBtn": "Unlock Admin Demo",
      "adm.quickFill": "1-Click Demo Login (admin / 1234)",
      "adm.statTotal": "Total Bookings",
      "adm.statPending": "Pending",
      "adm.statConfirmed": "Confirmed",
      "adm.statMsgs": "Unread Messages",
      "adm.waReply": "Reply on WhatsApp",
      "adm.confirm": "Confirm",
      "adm.cancel": "Cancel",
      "adm.saveAvail": "Save Working Hours & Sync Live",
      "adm.addPortTitle": "Add New Portfolio Case",
      "adm.addPortBtn": "Publish to Portfolio"
    }
  };

  function getLang() {
    return localStorage.getItem(LANG_KEY) || "ar";
  }

  function setLang(lang) {
    const clean = lang === "en" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, clean);
    document.documentElement.lang = clean;
    document.documentElement.dir = clean === "ar" ? "rtl" : "ltr";

    const dict = TRANSLATIONS[clean];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    return clean;
  }

  function t(key, lang) {
    const l = lang || getLang();
    return (TRANSLATIONS[l] && TRANSLATIONS[l][key]) || key;
  }

  window.CoachI18n = {
    getLang,
    setLang,
    t,
    TRANSLATIONS
  };
})();
