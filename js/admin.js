/**
 * Mohamed Emam Portfolio — Serverless Admin Dashboard Controller
 * Features:
 * 1. Full CRUD for Hero, Counters, Companies (with Logo upload), Timeline, Services, Skills, Projects, Education, and Contact.
 * 2. Instant Live Preview via localStorage sync across tabs.
 * 3. Direct Folder Saving via Browser File System Access API:
 *    - Saves uploaded company logos directly into `assets/companies/<filename>`
 *    - Writes updated data directly to `js/portfolio-data.js`
 * 4. Fallback 1-click download of `portfolio-data.js` for any browser.
 */

let state = window.getPortfolioData();
let rootDirHandle = null;

function esc(val) {
  if (val === undefined || val === null) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function updateBadges() {
  document.getElementById("badgeCompanies").textContent = (state.companies || []).length;
  document.getElementById("badgeTimeline").textContent = (state.timeline || []).length;
  document.getElementById("badgeServices").textContent = (state.services || []).length;
  document.getElementById("badgeSkills").textContent = (state.skills || []).length;
  document.getElementById("badgeProjects").textContent = (state.projects || []).length;
  document.getElementById("badgeEducation").textContent = (state.education || []).length;
}

// Save immediately to localStorage for instant live preview on index.html
function syncLivePreview() {
  state.meta = state.meta || {};
  state.meta.lastUpdated = new Date().toISOString().split("T")[0];
  localStorage.setItem("me_portfolio_cms_data", JSON.stringify(state));
  updateBadges();
}

// Generate the exact JS file content for js/portfolio-data.js
function buildPortfolioDataJsContent() {
  return `/**
 * Central Bilingual Portfolio Data Store
 * Auto-managed by Admin Dashboard (admin.html) & read by Landing Page (index.html).
 * Works 100% offline/local (file://) and online without any database server.
 */

window.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(state, null, 2)};

window.getPortfolioData = function () {
  try {
    const localOverride = localStorage.getItem("me_portfolio_cms_data");
    if (localOverride) {
      return JSON.parse(localOverride);
    }
  } catch (e) {
    console.warn("Could not read localStorage override, using file data.", e);
  }
  return JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
};
`;
}

// Write updated portfolio-data.js directly into e:\portfolio\js\portfolio-data.js if folder is connected
async function saveToConnectedFolder() {
  syncLivePreview();

  if (!rootDirHandle) {
    showToast("✅ تم الحفظ في المتصفح للمعاينة الفورية! (اربط الفولدر لحفظ الملفات مباشرة)");
    return;
  }

  try {
    const jsDir = await rootDirHandle.getDirectoryHandle("js", { create: true });
    const fileHandle = await jsDir.getFileHandle("portfolio-data.js", { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(buildPortfolioDataJsContent());
    await writable.close();

    // Clear localStorage override or keep it identical so file & local match 100%
    localStorage.setItem("me_portfolio_cms_data", JSON.stringify(state));
    showToast("💾 تم حفظ التعديلات مباشرة في ملف js/portfolio-data.js جوه الفولدر!");
  } catch (err) {
    console.error("Error writing to folder:", err);
    showToast("⚠️ تم الحفظ في المتصفح، تعذر الكتابة في الفولدر: " + err.message);
  }
}

// Save an uploaded company logo image file to `assets/companies/` if folder is connected, or fallback to Base64 Data URL
async function handleCompanyLogoUpload(index, file) {
  if (!file) return;

  // Clean filename
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();

  if (rootDirHandle) {
    try {
      const assetsDir = await rootDirHandle.getDirectoryHandle("assets", { create: true });
      const companiesDir = await assetsDir.getDirectoryHandle("companies", { create: true });
      const fileHandle = await companiesDir.getFileHandle(safeName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(file);
      await writable.close();

      state.companies[index].logo = `assets/companies/${safeName}`;
      await saveToConnectedFolder();
      renderCompaniesEditor();
      showToast(`🖼️ تم حفظ اللوجو في assets/companies/${safeName} وتحديث الشركة!`);
      return;
    } catch (err) {
      console.warn("Could not write image file to folder, falling back to DataURL:", err);
    }
  }

  // Fallback when folder isn't linked yet: store as Base64 DataURL so it still displays immediately
  const reader = new FileReader();
  reader.onload = (e) => {
    state.companies[index].logo = e.target.result;
    syncLivePreview();
    renderCompaniesEditor();
    showToast("🖼️ تم تحديث لوجو الشركة للمعاينة الفورية! (اربط الفولدر لحفظ الصورة كملف)");
  };
  reader.readAsDataURL(file);
}

/* ==========================================================================
   RENDERERS FOR EACH DASHBOARD SECTION
   ========================================================================== */

// 1. HERO & COUNTERS
function renderHeroEditor() {
  const h = state.hero;
  const container = document.getElementById("heroFormContainer");
  container.innerHTML = `
    <div class="bilingual-grid">
      <div class="field">
        <label>شارة الحالة (Badge) <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="badge.ar" value="${esc(h.badge.ar)}" />
      </div>
      <div class="field">
        <label>Status Badge <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="badge.en" value="${esc(h.badge.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>الترحيب <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="greeting.ar" value="${esc(h.greeting.ar)}" />
      </div>
      <div class="field">
        <label>Greeting <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="greeting.en" value="${esc(h.greeting.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>الاسم بالكامل <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="name.ar" value="${esc(h.name.ar)}" />
      </div>
      <div class="field">
        <label>Full Name <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="name.en" value="${esc(h.name.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>المسمى الوظيفي الرئيسي <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="title.ar" value="${esc(h.title.ar)}" />
      </div>
      <div class="field">
        <label>Primary Job Title <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="title.en" value="${esc(h.title.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>المسمى الإضافي <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="subtitle2.ar" value="${esc(h.subtitle2.ar)}" />
      </div>
      <div class="field">
        <label>Secondary Title <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="subtitle2.en" value="${esc(h.subtitle2.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>النبذة التعريفية <span class="lang-chip">عربي</span></label>
        <textarea rows="3" data-hero="description.ar">${esc(h.description.ar)}</textarea>
      </div>
      <div class="field">
        <label>Bio Description <span class="lang-chip">EN</span></label>
        <textarea rows="3" data-hero="description.en" dir="ltr">${esc(h.description.en)}</textarea>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-hero]").forEach((input) => {
    input.addEventListener("input", () => {
      const [field, lang] = input.getAttribute("data-hero").split(".");
      state.hero[field][lang] = input.value;
      syncLivePreview();
    });
  });
}

function renderCountersEditor() {
  const list = document.getElementById("countersEditorList");
  list.innerHTML = (state.counters || [])
    .map(
      (cnt, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">📊 بوكس عداد #${idx + 1} (${esc(cnt.number)})</h4>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeCounter(${idx})">🗑️ حذف</button>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>الرقم / القيمة البارزة (مثل: +10 أو A+)</label>
          <input type="text" value="${esc(cnt.number)}" oninput="updateCounter(${idx}, 'number', null, this.value)" dir="ltr" />
        </div>
        <div class="field">
          <label>لون الأيقونة</label>
          <select onchange="updateCounter(${idx}, 'color', null, this.value)">
            <option value="blue" ${cnt.color === "blue" ? "selected" : ""}>أزرق (Blue)</option>
            <option value="indigo" ${cnt.color === "indigo" ? "selected" : ""}>بنفسجي (Indigo)</option>
            <option value="emerald" ${cnt.color === "emerald" ? "selected" : ""}>أخضر (Emerald)</option>
            <option value="amber" ${cnt.color === "amber" ? "selected" : ""}>ذهبي (Amber)</option>
          </select>
        </div>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>العنوان <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(cnt.title.ar)}" oninput="updateCounter(${idx}, 'title', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Title <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(cnt.title.en)}" oninput="updateCounter(${idx}, 'title', 'en', this.value)" dir="ltr" />
        </div>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>الوصف الفرعي <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(cnt.sub.ar)}" oninput="updateCounter(${idx}, 'sub', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Subtitle <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(cnt.sub.en)}" oninput="updateCounter(${idx}, 'sub', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.updateCounter = function (idx, field, lang, val) {
  if (lang) {
    state.counters[idx][field][lang] = val;
  } else {
    state.counters[idx][field] = val;
  }
  syncLivePreview();
};

window.removeCounter = function (idx) {
  state.counters.splice(idx, 1);
  syncLivePreview();
  renderCountersEditor();
};

// 2. COMPANIES & LOGOS
function renderCompaniesEditor() {
  const list = document.getElementById("companiesEditorList");
  list.innerHTML = (state.companies || [])
    .map(
      (comp, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">🏢 ${idx + 1}. ${esc(comp.name.ar || comp.name.en)}</h4>
        <div class="item-actions">
          ${idx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveCompany(${idx}, -1)" title="تحريك لأعلى">⬆️</button>` : ""}
          ${idx < state.companies.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveCompany(${idx}, 1)" title="تحريك لأسفل">⬇️</button>` : ""}
          <button type="button" class="btn btn-danger btn-sm" onclick="removeCompany(${idx})">🗑️ حذف الشركة</button>
        </div>
      </div>

      <!-- Logo Upload & Path Row -->
      <div class="logo-upload-row">
        <img src="${esc(comp.logo)}" alt="Logo" class="logo-preview" onerror="this.src='assets/companies/fridal.svg'" />
        <div class="logo-upload-actions">
          <label style="font-size:0.84rem; font-weight:700;">لوجو الشركة (صورة PNG / SVG / JPG أو مسار الملف في <code>assets/companies/</code>)</label>
          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <input type="file" accept="image/*" style="max-width:260px; font-size:0.82rem;" onchange="onCompanyFileChange(${idx}, this)" />
            <input type="text" value="${esc(comp.logo.startsWith('data:') ? '(صورة مرفوعة في المتصفح)' : comp.logo)}" 
                   placeholder="assets/companies/logo.png" 
                   style="flex:1; min-width:200px; padding:8px 12px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary);"
                   oninput="if(!this.value.startsWith('(')) { updateCompany(${idx}, 'logo', null, this.value); }" dir="ltr" />
          </div>
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>اسم الشركة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.name.ar)}" oninput="updateCompany(${idx}, 'name', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Company Name <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.name.en)}" oninput="updateCompany(${idx}, 'name', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>المسمى الوظيفي <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.role.ar)}" oninput="updateCompany(${idx}, 'role', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Job Role <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.role.en)}" oninput="updateCompany(${idx}, 'role', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>عدد السنين / المدة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.years.ar)}" oninput="updateCompany(${idx}, 'years', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Duration / Years <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.years.en)}" oninput="updateCompany(${idx}, 'years', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="three-col-grid">
        <div class="field">
          <label>نوع الشارة العلوية (Badge Style)</label>
          <select onchange="updateCompany(${idx}, 'badgeType', null, this.value)">
            <option value="none" ${comp.badgeType === "none" ? "selected" : ""}>بدون شارة</option>
            <option value="active" ${comp.badgeType === "active" ? "selected" : ""}>أخضر (حالياً / Current)</option>
            <option value="lead" ${comp.badgeType === "lead" ? "selected" : ""}>بنفسجي (استشاري / Consultant)</option>
            <option value="multi" ${comp.badgeType === "multi" ? "selected" : ""}>ذهبي (فترتا عمل / 2 Tenures)</option>
          </select>
        </div>
        <div class="field">
          <label>نص الشارة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc((comp.badgeText && comp.badgeText.ar) || "")}" placeholder="حالياً / استشاري" oninput="updateCompany(${idx}, 'badgeText', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Badge Text <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc((comp.badgeText && comp.badgeText.en) || "")}" placeholder="Current / Consultant" oninput="updateCompany(${idx}, 'badgeText', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.onCompanyFileChange = function (idx, inputEl) {
  if (inputEl.files && inputEl.files[0]) {
    handleCompanyLogoUpload(idx, inputEl.files[0]);
  }
};

window.updateCompany = function (idx, field, lang, val) {
  if (lang) {
    state.companies[idx][field] = state.companies[idx][field] || {};
    state.companies[idx][field][lang] = val;
  } else {
    state.companies[idx][field] = val;
  }
  syncLivePreview();
};

window.moveCompany = function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.companies.length) return;
  const temp = state.companies[idx];
  state.companies[idx] = state.companies[target];
  state.companies[target] = temp;
  syncLivePreview();
  renderCompaniesEditor();
};

window.removeCompany = function (idx) {
  if (!confirm("هل أنت متأكد من حذف هذه الشركة؟")) return;
  state.companies.splice(idx, 1);
  syncLivePreview();
  renderCompaniesEditor();
};

// 3. TIMELINE MODAL
function renderTimelineEditor() {
  const list = document.getElementById("timelineEditorList");
  list.innerHTML = (state.timeline || [])
    .map((item, idx) => {
      const bulletsAr = (item.bullets || []).map((b) => b.ar).join("\n");
      const bulletsEn = (item.bullets || []).map((b) => b.en).join("\n");
      const tagsStr = (item.tags || []).join(", ");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">⏳ ${idx + 1}. ${esc(item.role.ar)} — ${esc(item.company.ar)}</h4>
          <div class="item-actions">
            ${idx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, -1)">⬆️</button>` : ""}
            ${idx < state.timeline.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, 1)">⬇️</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm" onclick="removeTimeline(${idx})">🗑️ حذف</button>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>المسمى الوظيفي <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.role.ar)}" oninput="updateTimeline(${idx}, 'role', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Role Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.role.en)}" oninput="updateTimeline(${idx}, 'role', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>اسم الشركة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.company.ar)}" oninput="updateTimeline(${idx}, 'company', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Company Name <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.company.en)}" oninput="updateTimeline(${idx}, 'company', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التاريخ / الفترة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.date.ar)}" oninput="updateTimeline(${idx}, 'date', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Date Range <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.date.en)}" oninput="updateTimeline(${idx}, 'date', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نوع الدوام / الشارة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.badge.ar)}" oninput="updateTimeline(${idx}, 'badge', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Badge Label <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.badge.en)}" oninput="updateTimeline(${idx}, 'badge', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>المهام والإنجازات (كل مهمة في سطر) <span class="lang-chip">عربي</span></label>
            <textarea rows="4" oninput="updateTimelineBullets(${idx}, 'ar', this.value)">${esc(bulletsAr)}</textarea>
          </div>
          <div class="field">
            <label>Achievements (One per line) <span class="lang-chip">EN</span></label>
            <textarea rows="4" dir="ltr" oninput="updateTimelineBullets(${idx}, 'en', this.value)">${esc(bulletsEn)}</textarea>
          </div>
        </div>

        <div class="field">
          <label>التقنيات المستخدمة (افصل بينها بفاصلة <code>,</code>)</label>
          <input type="text" value="${esc(tagsStr)}" dir="ltr" oninput="updateTimelineTags(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateTimeline = function (idx, field, lang, val) {
  state.timeline[idx][field][lang] = val;
  syncLivePreview();
};

window.updateTimelineBullets = function (idx, lang, text) {
  const lines = text.split("\n");
  const current = state.timeline[idx].bullets || [];
  const maxLen = Math.max(lines.length, current.length);
  const next = [];
  for (let i = 0; i < maxLen; i++) {
    const arVal = lang === "ar" ? (lines[i] ?? "") : (current[i]?.ar ?? "");
    const enVal = lang === "en" ? (lines[i] ?? "") : (current[i]?.en ?? "");
    if (arVal.trim() || enVal.trim()) {
      next.push({ ar: arVal, en: enVal });
    }
  }
  state.timeline[idx].bullets = next;
  syncLivePreview();
};

window.updateTimelineTags = function (idx, val) {
  state.timeline[idx].tags = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.moveTimeline = function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.timeline.length) return;
  const temp = state.timeline[idx];
  state.timeline[idx] = state.timeline[target];
  state.timeline[target] = temp;
  syncLivePreview();
  renderTimelineEditor();
};

window.removeTimeline = function (idx) {
  if (!confirm("حذف هذه الخبرة من المخطط الزمني؟")) return;
  state.timeline.splice(idx, 1);
  syncLivePreview();
  renderTimelineEditor();
};

// 4. SERVICES / EXPERTISE
function renderServicesEditor() {
  const list = document.getElementById("servicesEditorList");
  list.innerHTML = (state.services || [])
    .map((srv, idx) => {
      const hAr = (srv.highlights || []).map((h) => h.ar).join("\n");
      const hEn = (srv.highlights || []).map((h) => h.en).join("\n");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">✨ خدمة #${idx + 1}: ${esc(srv.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeService(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التصنيف الصغير (Pill) <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(srv.pill.ar)}" oninput="updateService(${idx}, 'pill', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category Pill <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(srv.pill.en)}" oninput="updateService(${idx}, 'pill', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان الخدمة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(srv.title.ar)}" oninput="updateService(${idx}, 'title', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Service Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(srv.title.en)}" oninput="updateService(${idx}, 'title', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>وصف الخدمة <span class="lang-chip">عربي</span></label>
            <textarea rows="3" oninput="updateService(${idx}, 'desc', 'ar', this.value)">${esc(srv.desc.ar)}</textarea>
          </div>
          <div class="field">
            <label>Service Description <span class="lang-chip">EN</span></label>
            <textarea rows="3" dir="ltr" oninput="updateService(${idx}, 'desc', 'en', this.value)">${esc(srv.desc.en)}</textarea>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نقاط القوة ✓ (كل نقطة في سطر) <span class="lang-chip">عربي</span></label>
            <textarea rows="2" oninput="updateServiceHighlights(${idx}, 'ar', this.value)">${esc(hAr)}</textarea>
          </div>
          <div class="field">
            <label>Highlights ✓ (One per line) <span class="lang-chip">EN</span></label>
            <textarea rows="2" dir="ltr" oninput="updateServiceHighlights(${idx}, 'en', this.value)">${esc(hEn)}</textarea>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateService = function (idx, field, lang, val) {
  state.services[idx][field][lang] = val;
  syncLivePreview();
};

window.updateServiceHighlights = function (idx, lang, text) {
  const lines = text.split("\n");
  const current = state.services[idx].highlights || [];
  const maxLen = Math.max(lines.length, current.length);
  const next = [];
  for (let i = 0; i < maxLen; i++) {
    const arVal = lang === "ar" ? (lines[i] ?? "") : (current[i]?.ar ?? "");
    const enVal = lang === "en" ? (lines[i] ?? "") : (current[i]?.en ?? "");
    if (arVal.trim() || enVal.trim()) {
      next.push({ ar: arVal, en: enVal });
    }
  }
  state.services[idx].highlights = next;
  syncLivePreview();
};

window.removeService = function (idx) {
  state.services.splice(idx, 1);
  syncLivePreview();
  renderServicesEditor();
};

// 5. SKILLS
function renderSkillsEditor() {
  const list = document.getElementById("skillsEditorList");
  list.innerHTML = (state.skills || [])
    .map((cat, idx) => {
      const itemsStr = (cat.items || [])
        .map((it) => (it.highlight ? `*${it.name}` : it.name))
        .join(", ");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">🛠️ قسم مهارات #${idx + 1}: ${esc(cat.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeSkillCat(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان القسم <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(cat.title.ar)}" oninput="updateSkillCatTitle(${idx}, 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(cat.title.en)}" oninput="updateSkillCatTitle(${idx}, 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="field">
          <label>المهارات (افصل بفاصلة <code>,</code> وضع نجمة <code>*</code> قبل المهارة المميزة، مثال: <code>*C#, *ASP.NET Core, VB.NET</code>)</label>
          <input type="text" value="${esc(itemsStr)}" dir="ltr" oninput="updateSkillCatItems(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateSkillCatTitle = function (idx, lang, val) {
  state.skills[idx].title[lang] = val;
  syncLivePreview();
};

window.updateSkillCatItems = function (idx, val) {
  state.skills[idx].items = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((raw) => {
      if (raw.startsWith("*")) {
        return { name: raw.slice(1).trim(), highlight: true };
      }
      return { name: raw, highlight: false };
    });
  syncLivePreview();
};

window.removeSkillCat = function (idx) {
  state.skills.splice(idx, 1);
  syncLivePreview();
  renderSkillsEditor();
};

// 6. PROJECTS / CASE STUDIES
function renderProjectsEditor() {
  const list = document.getElementById("projectsEditorList");
  list.innerHTML = (state.projects || [])
    .map((p, idx) => {
      const stackStr = (p.stack || []).join(", ");
      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">🚀 مشروع #${idx + 1}: ${esc(p.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeProject(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التصنيف / الشركة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(p.category.ar)}" oninput="updateProject(${idx}, 'category', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category / Client <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(p.category.en)}" oninput="updateProject(${idx}, 'category', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان المشروع / الحل <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(p.title.ar)}" oninput="updateProject(${idx}, 'title', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Project Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(p.title.en)}" oninput="updateProject(${idx}, 'title', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>الوصف والتفاصيل <span class="lang-chip">عربي</span></label>
            <textarea rows="3" oninput="updateProject(${idx}, 'desc', 'ar', this.value)">${esc(p.desc.ar)}</textarea>
          </div>
          <div class="field">
            <label>Project Description <span class="lang-chip">EN</span></label>
            <textarea rows="3" dir="ltr" oninput="updateProject(${idx}, 'desc', 'en', this.value)">${esc(p.desc.en)}</textarea>
          </div>
        </div>

        <div class="field">
          <label>التقنيات المستخدمة (افصل بفاصلة <code>,</code>)</label>
          <input type="text" value="${esc(stackStr)}" dir="ltr" oninput="updateProjectStack(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateProject = function (idx, field, lang, val) {
  state.projects[idx][field][lang] = val;
  syncLivePreview();
};

window.updateProjectStack = function (idx, val) {
  state.projects[idx].stack = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.removeProject = function (idx) {
  state.projects.splice(idx, 1);
  syncLivePreview();
  renderProjectsEditor();
};

// 7. EDUCATION
function renderEducationEditor() {
  const list = document.getElementById("educationEditorList");
  list.innerHTML = (state.education || [])
    .map(
      (ed, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">🎓 ${idx + 1}. ${esc(ed.title.ar)}</h4>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeEducation(${idx})">🗑️ حذف</button>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>السنة / التاريخ <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.year.ar)}" oninput="updateEducation(${idx}, 'year', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Year / Date <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.year.en)}" oninput="updateEducation(${idx}, 'year', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>اسم المؤهل أو الشهادة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.title.ar)}" oninput="updateEducation(${idx}, 'title', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Degree / Certificate Title <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.title.en)}" oninput="updateEducation(${idx}, 'title', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>الجهة / الجامعة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.inst.ar)}" oninput="updateEducation(${idx}, 'inst', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Institution <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.inst.en)}" oninput="updateEducation(${idx}, 'inst', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.updateEducation = function (idx, field, lang, val) {
  state.education[idx][field][lang] = val;
  syncLivePreview();
};

window.removeEducation = function (idx) {
  state.education.splice(idx, 1);
  syncLivePreview();
  renderEducationEditor();
};

// 8. CONTACT
function renderContactEditor() {
  const c = state.contact;
  const container = document.getElementById("contactFormContainer");
  container.innerHTML = `
    <div class="bilingual-grid">
      <div class="field">
        <label>البريد الإلكتروني (Email Address)</label>
        <input type="email" value="${esc(c.email)}" dir="ltr" oninput="updateContact('email', this.value)" />
      </div>
      <div class="field">
        <label>رقم الهاتف المعروض (Phone Display)</label>
        <input type="text" value="${esc(c.phoneDisplay)}" dir="ltr" oninput="updateContact('phoneDisplay', this.value)" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>رقم الواتساب بالرمز الدولي بدون + (مثال: 201110306860)</label>
        <input type="text" value="${esc(c.whatsappNumber)}" dir="ltr" oninput="updateContact('whatsappNumber', this.value)" />
      </div>
      <div class="field">
        <label>رابط حساب LinkedIn الكامل</label>
        <input type="url" value="${esc(c.linkedinUrl)}" dir="ltr" oninput="updateContact('linkedinUrl', this.value)" />
      </div>
    </div>
  `;
}

window.updateContact = function (field, val) {
  state.contact[field] = val;
  syncLivePreview();
};

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  // Theme
  const savedTheme = localStorage.getItem("me_portfolio_theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("me_portfolio_theme", next);
  });

  // Tabs switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active");
    });
  });

  // Render all editors
  function renderEverything() {
    renderHeroEditor();
    renderCountersEditor();
    renderCompaniesEditor();
    renderTimelineEditor();
    renderServicesEditor();
    renderSkillsEditor();
    renderProjectsEditor();
    renderEducationEditor();
    renderContactEditor();
    updateBadges();
  }

  renderEverything();

  // Connect Project Folder via File System Access API
  const connectFolderBtn = document.getElementById("connectFolderBtn");
  const folderBanner = document.getElementById("folderBanner");
  const folderStatusTitle = document.getElementById("folderStatusTitle");
  const folderStatusDesc = document.getElementById("folderStatusDesc");

  connectFolderBtn.addEventListener("click", async () => {
    if (!window.showDirectoryPicker) {
      alert("متصفحك الحالي لا يدعم File System Access API. استخدم Chrome أو Edge، أو اضغط على 'تنزيل ملف البيانات'.");
      return;
    }
    try {
      rootDirHandle = await window.showDirectoryPicker({ mode: "readwrite" });
      folderBanner.classList.add("connected");
      folderStatusTitle.textContent = `✅ متصل بفولدر المشروع: (${rootDirHandle.name})`;
      folderStatusDesc.textContent = "أي حفظ أو رفع صورة لوجو شركة هيتسجل مباشرة جوه الفولدر بتاعك أوتوماتيك!";
      connectFolderBtn.textContent = "🔄 تغيير الفولدر";
      await saveToConnectedFolder();
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    }
  });

  // Save All Button
  document.getElementById("saveAllBtn").addEventListener("click", async () => {
    await saveToConnectedFolder();
  });

  // Manual Export / Download Button
  document.getElementById("exportDataBtn").addEventListener("click", () => {
    syncLivePreview();
    const blob = new Blob([buildPortfolioDataJsContent()], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.js";
    a.click();
    URL.revokeObjectURL(url);
    showToast("📥 تم تنزيل ملف portfolio-data.js (ضعه داخل فولدر js)");
  });

  // Add New Items Buttons
  document.getElementById("addCounterBtn").addEventListener("click", () => {
    state.counters.push({
      id: "cnt-" + Date.now(),
      number: "+1",
      color: "blue",
      title: { ar: "عنوان العداد", en: "Counter Title" },
      sub: { ar: "وصف فرعي", en: "Subtitle" }
    });
    syncLivePreview();
    renderCountersEditor();
    showToast("➕ تم إضافة بوكس عداد جديد!");
  });

  document.getElementById("addCompanyBtn").addEventListener("click", () => {
    state.companies.unshift({
      id: "comp-" + Date.now(),
      logo: "assets/companies/fridal.svg",
      badgeType: "active",
      badgeText: { ar: "جديد", en: "New" },
      name: { ar: "اسم الشركة الجديدة", en: "New Company Name" },
      role: { ar: "Software Developer Specialist", en: "Software Developer Specialist" },
      years: { ar: "2025 – الآن", en: "2025 – Present" }
    });
    syncLivePreview();
    renderCompaniesEditor();
    showToast("🏢 تم إضافة شركة جديدة في أول القائمة!");
  });

  document.getElementById("addTimelineBtn").addEventListener("click", () => {
    state.timeline.unshift({
      id: "tl-" + Date.now(),
      isCurrent: true,
      badgeType: "current",
      badge: { ar: "دوام كامل", en: "Full-time" },
      role: { ar: "المسمى الوظيفي الجديد", en: "New Role Title" },
      company: { ar: "اسم الشركة", en: "Company Name" },
      date: { ar: "2025 – الآن", en: "2025 – Present" },
      bullets: [
        { ar: "وصف المهام والإنجازات في هذه الوظيفة.", en: "Description of responsibilities and achievements." }
      ],
      tags: ["ASP.NET Core", "C#", "SQL Server"]
    });
    syncLivePreview();
    renderTimelineEditor();
    showToast("⏳ تم إضافة خبرة جديدة في المخطط الزمني!");
  });

  document.getElementById("addServiceBtn").addEventListener("click", () => {
    const num = String((state.services || []).length + 1).padStart(2, "0");
    state.services.push({
      id: "srv-" + Date.now(),
      num,
      color: "blue",
      pill: { ar: "تصنيف الخدمة", en: "Service Category" },
      title: { ar: "عنوان الخدمة الجديدة", en: "New Service Title" },
      desc: { ar: "وصف الخدمة التي تقدمها للعملاء.", en: "Description of the service offered to clients." },
      highlights: [
        { ar: "ميزة أساسية أولى", en: "First key highlight" }
      ]
    });
    syncLivePreview();
    renderServicesEditor();
    showToast("✨ تم إضافة خدمة جديدة!");
  });

  document.getElementById("addSkillCatBtn").addEventListener("click", () => {
    state.skills.push({
      id: "sk-" + Date.now(),
      color: "blue",
      title: { ar: "قسم مهارات جديد", en: "New Skills Category" },
      items: [
        { name: "C#", highlight: true },
        { name: "ASP.NET Core", highlight: false }
      ]
    });
    syncLivePreview();
    renderSkillsEditor();
    showToast("🛠️ تم إضافة قسم مهارات جديد!");
  });

  document.getElementById("addProjectBtn").addEventListener("click", () => {
    const num = String((state.projects || []).length + 1).padStart(2, "0");
    state.projects.push({
      id: "proj-" + Date.now(),
      num,
      category: { ar: "مشروع جديد", en: "New Project" },
      title: { ar: "اسم المشروع أو الحل البرمجي", en: "Project or Solution Title" },
      desc: { ar: "تفاصيل المشروع وما تم إنجازه.", en: "Project details and accomplishments." },
      m1Val: { ar: "100%", en: "100%" },
      m1Lbl: { ar: "كفاءة الأداء", en: "Performance" },
      m2Val: { ar: "متكامل", en: "Full-Stack" },
      m2Lbl: { ar: "تصميم وبرمجة", en: "Design & Code" },
      stack: ["ASP.NET Core", "SQL Server", "Bootstrap"]
    });
    syncLivePreview();
    renderProjectsEditor();
    showToast("🚀 تم إضافة مشروع جديد!");
  });

  document.getElementById("addEducationBtn").addEventListener("click", () => {
    state.education.push({
      id: "edu-" + Date.now(),
      year: { ar: "2025", en: "2025" },
      title: { ar: "اسم الشهادة أو المؤهل", en: "Certificate or Degree Name" },
      inst: { ar: "اسم الجهة المانحة", en: "Issuing Institution" },
      grade: { ar: "", en: "" },
      desc: { ar: "وصف مختصر للشهادة.", en: "Brief description of the credential." },
      bullets: []
    });
    syncLivePreview();
    renderEducationEditor();
    showToast("🎓 تم إضافة شهادة جديدة!");
  });

  // Reset to Default Data
  document.getElementById("resetDefaultBtn").addEventListener("click", async () => {
    if (!confirm("هل تريد استعادة البيانات الأصلية بالكامل؟")) return;
    localStorage.removeItem("me_portfolio_cms_data");
    state = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
    renderEverything();
    if (rootDirHandle) {
      await saveToConnectedFolder();
    }
    showToast("🔄 تم استعادة البيانات الأصلية بنجاح!");
  });
});
