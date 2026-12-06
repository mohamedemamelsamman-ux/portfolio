/* ============================================================
   COACH TAREK EL-ZEINY — Public Site Controller (index.html)
   ============================================================ */

(function () {
  "use strict";

  let activePortfolioFilter = "all";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function findNextWorkingDate(settings) {
    for (let offset = 0; offset < 14; offset++) {
      const dt = new Date();
      dt.setDate(dt.getDate() + offset);
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, "0");
      const d = String(dt.getDate()).padStart(2, "0");
      const iso = `${y}-${m}-${d}`;
      if (window.CoachStore.generateTimeSlots(iso, settings).length > 0) {
        return iso;
      }
    }
    return getTodayISO();
  }

  function renderHeroAndContactMeta(data, lang) {
    const s = data.settings;
    document.getElementById("navCoachName").textContent = s.coachName[lang];
    document.getElementById("heroCoachName").textContent = s.coachName[lang];
    document.getElementById("heroCoachTitle").textContent = s.coachTitle[lang];
    document.getElementById("heroCoachBio").textContent = s.coachBio[lang];

    const phoneEl = document.getElementById("contactPhoneDisplay");
    if (phoneEl) phoneEl.textContent = s.phoneDisplay;

    const floatWa = document.getElementById("floatingWaBtn");
    if (floatWa) {
      const helloMsg =
        lang === "ar"
          ? `مرحباً ${s.coachName.ar}، أود الاستفسار عن برامج التدريب المتاحة.`
          : `Hello ${s.coachName.en}, I would like to inquire about coaching sessions.`;
      floatWa.href = `https://wa.me/${s.whatsappNumber}?text=${encodeURIComponent(helloMsg)}`;
    }
  }

  function renderPrograms(data, lang) {
    const grid = document.getElementById("programsGrid");
    const select = document.getElementById("bookingProgram");
    if (!grid || !select) return;

    const btnText = window.CoachI18n.t("prog.selectBtn", lang);

    grid.innerHTML = (data.programs || [])
      .map(
        (p, idx) => `
      <article class="track-strip">
        <span class="track-num" dir="ltr">0${idx + 1}</span>
        <div class="track-main">
          <span class="track-badge">${escapeHtml(p.badge[lang])}</span>
          <h3>${escapeHtml(p.title[lang])}</h3>
          <div class="track-duration">${escapeHtml(p.duration[lang])}</div>
        </div>
        <p class="track-desc">${escapeHtml(p.desc[lang])}</p>
        <button type="button" class="prog-select-btn" data-program-id="${escapeHtml(p.id)}">
          ${escapeHtml(btnText)}
        </button>
      </article>`
      )
      .join("");

    const prevVal = select.value;
    select.innerHTML = (data.programs || [])
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title[lang])} (${escapeHtml(p.badge[lang])})</option>`)
      .join("");
    if (prevVal && data.programs.some((p) => p.id === prevVal)) {
      select.value = prevVal;
    }

    grid.querySelectorAll(".prog-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-program-id");
        if (pid) select.value = pid;
        document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderPortfolioFilters(lang) {
    const wrap = document.getElementById("portfolioFilters");
    if (!wrap) return;
    const tabs = [
      { key: "all", label: window.CoachI18n.t("port.fAll", lang) },
      { key: "transformations", label: window.CoachI18n.t("port.fTrans", lang) },
      { key: "training", label: window.CoachI18n.t("port.fTrain", lang) },
      { key: "workshops", label: window.CoachI18n.t("port.fWork", lang) }
    ];

    wrap.innerHTML = tabs
      .map(
        (tab) =>
          `<button type="button" class="pf-filter-btn ${activePortfolioFilter === tab.key ? "active" : ""}" data-pf-filter="${
            tab.key
          }">${escapeHtml(tab.label)}</button>`
      )
      .join("");

    wrap.querySelectorAll(".pf-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePortfolioFilter = btn.getAttribute("data-pf-filter") || "all";
        renderPortfolioFilters(lang);
        renderPortfolio(window.CoachStore.getData(), lang);
      });
    });
  }

  function renderPortfolio(data, lang) {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    const catLabels = {
      transformations: window.CoachI18n.t("port.fTrans", lang),
      training: window.CoachI18n.t("port.fTrain", lang),
      workshops: window.CoachI18n.t("port.fWork", lang)
    };

    const items = (data.portfolio || []).filter(
      (item) => activePortfolioFilter === "all" || item.category === activePortfolioFilter
    );

    grid.innerHTML = items
      .map(
        (item) => `
      <article class="bento-card">
        <div class="bento-thumb">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title[lang])}" loading="lazy" />
          <span class="pf-cat-pill">${escapeHtml(catLabels[item.category] || item.category)}</span>
        </div>
        <div class="bento-body">
          <h3>${escapeHtml(item.title[lang])}</h3>
          <p class="pf-result">${escapeHtml(item.result[lang])}</p>
          ${item.feedback && item.feedback[lang] ? `<blockquote class="pf-feedback">${escapeHtml(item.feedback[lang])}</blockquote>` : ""}
        </div>
      </article>`
      )
      .join("");
  }

  function updateTimeSlotsUI() {
    const dateInput = document.getElementById("bookingDate");
    const timeSelect = document.getElementById("bookingTime");
    const offAlert = document.getElementById("offDayAlert");
    const submitBtn = document.getElementById("submitBookingBtn");
    if (!dateInput || !timeSelect) return;

    const data = window.CoachStore.getData();
    const slots = window.CoachStore.generateTimeSlots(dateInput.value, data.settings);

    if (!slots.length) {
      timeSelect.innerHTML = `<option value="">--</option>`;
      timeSelect.disabled = true;
      if (offAlert) offAlert.hidden = false;
      if (submitBtn) submitBtn.disabled = true;
    } else {
      timeSelect.disabled = false;
      if (offAlert) offAlert.hidden = true;
      if (submitBtn) submitBtn.disabled = false;
      timeSelect.innerHTML = slots.map((s) => `<option value="${s}">${s}</option>`).join("");
    }
  }

  function renderAll() {
    const lang = window.CoachI18n.setLang(window.CoachI18n.getLang());
    const data = window.CoachStore.getData();

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "عربي";

    renderHeroAndContactMeta(data, lang);
    renderPrograms(data, lang);
    renderPortfolioFilters(lang);
    renderPortfolio(data, lang);
    updateTimeSlotsUI();
    refreshIcons();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const dateInput = document.getElementById("bookingDate");
    if (dateInput) {
      const today = getTodayISO();
      dateInput.min = today;
      dateInput.value = findNextWorkingDate(window.CoachStore.getData().settings);
      dateInput.addEventListener("change", updateTimeSlotsUI);
    }

    renderAll();

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
      const next = window.CoachI18n.getLang() === "ar" ? "en" : "ar";
      window.CoachI18n.setLang(next);
      renderAll();
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navEl = document.getElementById("coachNav");
    mobileBtn?.addEventListener("click", () => navEl.classList.toggle("open"));
    navEl?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navEl.classList.remove("open")));

    // Booking Form Submission
    document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = window.CoachI18n.getLang();
      const data = window.CoachStore.getData();

      const programId = document.getElementById("bookingProgram").value;
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const clientName = document.getElementById("bookingName").value.trim();
      const clientPhone = document.getElementById("bookingPhone").value.trim();
      const notes = document.getElementById("bookingNotes").value.trim();

      if (!date || date < getTodayISO() || !time) {
        updateTimeSlotsUI();
        return;
      }

      const saved = window.CoachStore.addBooking({
        programId,
        date,
        time,
        clientName,
        clientPhone,
        notes
      });

      const prog = (data.programs || []).find((p) => p.id === programId);
      const progName = prog ? prog.title[lang] : programId;

      const summaryEl = document.getElementById("modalSummaryBox");
      if (summaryEl) {
        summaryEl.innerHTML =
          lang === "ar"
            ? `<div><strong>رقم الحجز:</strong> <span dir="ltr">${escapeHtml(saved.id)}</span></div>
               <div><strong>البرنامج:</strong> ${escapeHtml(progName)}</div>
               <div><strong>الموعد:</strong> <span dir="ltr">${escapeHtml(date)} @ ${escapeHtml(time)}</span></div>
               <div><strong>الاسم:</strong> ${escapeHtml(clientName)}</div>`
            : `<div><strong>Booking ID:</strong> <span dir="ltr">${escapeHtml(saved.id)}</span></div>
               <div><strong>Program:</strong> ${escapeHtml(progName)}</div>
               <div><strong>Schedule:</strong> <span dir="ltr">${escapeHtml(date)} @ ${escapeHtml(time)}</span></div>
               <div><strong>Client:</strong> ${escapeHtml(clientName)}</div>`;
      }

      const waMsg =
        lang === "ar"
          ? `مرحباً كابتن، أرسلت طلب حجز عبر الموقع (${saved.id}):\n🏋️ البرنامج: ${progName}\n📅 التاريخ: ${date}\n🕒 الساعة: ${time}\n👤 الاسم: ${clientName}\n📱 الموبايل: ${clientPhone}${notes ? `\n📝 ملاحظات: ${notes}` : ""}`
          : `Hello Coach, I submitted a session booking request (${saved.id}):\n🏋️ Program: ${progName}\n📅 Date: ${date}\n🕒 Time: ${time}\n👤 Name: ${clientName}\n📱 Phone: ${clientPhone}${notes ? `\n📝 Notes: ${notes}` : ""}`;

      const waBtn = document.getElementById("modalWaSendBtn");
      if (waBtn) {
        waBtn.href = `https://wa.me/${data.settings.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
      }

      document.getElementById("bookingModal").hidden = false;
      e.target.reset();
      if (dateInput) dateInput.value = findNextWorkingDate(data.settings);
      updateTimeSlotsUI();
      refreshIcons();
    });

    document.getElementById("closeBookingModalBtn")?.addEventListener("click", () => {
      document.getElementById("bookingModal").hidden = true;
    });

    document.getElementById("bookingModal")?.addEventListener("click", (e) => {
      if (e.target.id === "bookingModal") e.target.hidden = true;
    });

    // Contact Form Submission
    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      window.CoachStore.addMessage({
        name: document.getElementById("contactName").value.trim(),
        phone: document.getElementById("contactPhone").value.trim(),
        message: document.getElementById("contactMsg").value.trim()
      });
      const box = document.getElementById("contactSuccessBox");
      if (box) box.hidden = false;
      e.target.reset();
    });

    // Sync live if Admin modifies localStorage in another tab
    window.addEventListener("storage", (e) => {
      if (e.key === window.CoachStore.STORAGE_KEY || e.key === "coach_tarek_demo_lang") {
        renderAll();
      }
    });
  });
})();
