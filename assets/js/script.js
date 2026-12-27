(() => {
  "use strict";

  const data = window.RESUME_DATA;
  if (!data) return;

  const ICONS = {
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  async function copyToClipboard(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      showToast(message);
    }
  }

  /* ------------------------------------------------------------------------
     1. Render Sidebar Profile
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const { profile } = data;
    $("#profile-photo").src = profile.photo;
    $("#profile-photo").alt = `${profile.name} 프로필 사진`;
    $("#profile-name").textContent = profile.name;
    $("#profile-en").textContent = profile.englishName;
    $("#profile-role").textContent = profile.role;
    $("#profile-affiliation").textContent = profile.affiliation;
    $("#profile-updated").textContent = `최종 업데이트: ${profile.updatedAt}`;

    $("#sidebar-stats").innerHTML = profile.stats
      .map(
        (stat) => `
          <div class="stat-chip">
            <span class="stat-value">${escapeHtml(stat.value)}</span>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>
        `
      )
      .join("");

    const email = profile.contacts.email;
    const linkedin = profile.contacts.linkedin;
    const linkedinLabel = profile.contacts.linkedinLabel || "LinkedIn 프로필";

    $("#sidebar-contacts").innerHTML = `
      <li class="contact-item">
        <div class="icon-box" aria-hidden="true">${ICONS.mail}</div>
        <div class="contact-info">
          <span class="contact-title">이메일</span>
          <a href="mailto:${escapeHtml(email)}" class="contact-link" title="${escapeHtml(email)}">${escapeHtml(email)}</a>
        </div>
        <button type="button" class="copy-mini-btn" data-copy-email aria-label="이메일 복사" title="이메일 복사">
          ${ICONS.copy}
        </button>
      </li>
      <li class="contact-item">
        <div class="icon-box" aria-hidden="true">${ICONS.linkedin}</div>
        <div class="contact-info">
          <span class="contact-title">LinkedIn</span>
          <a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-link">
            ${escapeHtml(linkedinLabel)}
          </a>
        </div>
        <a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="copy-mini-btn" aria-label="LinkedIn 새 창으로 열기" title="LinkedIn 열기">
          ${ICONS.external}
        </a>
      </li>
    `;

    $$("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () =>
        copyToClipboard(email, `이메일(${email})이 복사되었습니다.`)
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. Render About Tab
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const { about } = data;
    $("#about-headline").textContent = about.headline;
    $("#about-paragraphs").innerHTML = about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("#services-grid").innerHTML = about.services
      .map(
        (svc) => `
          <article class="service-card">
            <div class="service-icon" aria-hidden="true">${ICONS[svc.icon] || ICONS.layers}</div>
            <div>
              <h4 class="service-title">${escapeHtml(svc.title)}</h4>
              <p class="service-desc">${escapeHtml(svc.description)}</p>
            </div>
          </article>
        `
      )
      .join("");

    $("#highlights-grid").innerHTML = about.highlights
      .map(
        (item) => `
          <article class="highlight-card">
            <span class="highlight-badge">${escapeHtml(item.badge)}</span>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.description)}</p>
          </article>
        `
      )
      .join("");

    $("#clients-cloud").innerHTML = about.clients
      .map((client) => `<span class="client-pill">${escapeHtml(client)}</span>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Render Resume Tab
     ------------------------------------------------------------------------ */
  function renderResume() {
    const { resume } = data;

    $("#experience-timeline").innerHTML = resume.experience
      .map(
        (exp) => `
          <li class="timeline-item">
            <div class="timeline-meta">
              <span class="timeline-period">${escapeHtml(exp.period)}</span>
              <span class="timeline-position">${escapeHtml(exp.position)}</span>
            </div>
            <h4 class="timeline-company">${escapeHtml(exp.company)}</h4>
            <p class="timeline-role">${escapeHtml(exp.role)}</p>
            <p class="timeline-desc">${escapeHtml(exp.summary)}</p>
          </li>
        `
      )
      .join("");

    $("#education-timeline").innerHTML = resume.education
      .map(
        (edu) => `
          <li class="timeline-item">
            <div class="timeline-meta">
              <span class="timeline-period">${escapeHtml(edu.period)}</span>
            </div>
            <h4 class="timeline-company">${escapeHtml(edu.school)}</h4>
            <p class="timeline-role">${escapeHtml(edu.major)}</p>
            <p class="timeline-desc">${escapeHtml(edu.detail)}</p>
          </li>
        `
      )
      .join("");

    $("#skill-bars").innerHTML = resume.skillBars
      .map(
        (skill) => `
          <div>
            <div class="skill-row-head">
              <span class="skill-name">${escapeHtml(skill.name)}</span>
              <span class="skill-percent">${skill.level}%</span>
            </div>
            <div class="skill-track" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
              <div class="skill-fill" style="width: ${skill.level}%"></div>
            </div>
          </div>
        `
      )
      .join("");

    $("#skill-groups").innerHTML = resume.skillGroups
      .map(
        (group) => `
          <div>
            <h4 class="skill-group-title">${escapeHtml(group.category)}</h4>
            <div class="tag-list">
              ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Render Portfolio (Projects) Tab + Filter + Search + Modal
     ------------------------------------------------------------------------ */
  let activeProjectCategory = "all";
  let projectQuery = "";

  function renderProjects() {
    const grid = $("#projects-grid");
    const countEl = $("#project-count");
    const q = projectQuery.trim().toLowerCase();

    const filtered = data.projects
      .map((project, idx) => ({ ...project, _idx: idx }))
      .filter((project) => {
        const matchCat =
          activeProjectCategory === "all" || project.category === activeProjectCategory;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = [
          project.title,
          project.client,
          project.company,
          project.role,
          project.period,
          project.summary,
          ...(project.tech || [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

    countEl.textContent = `총 ${filtered.length}건의 프로젝트 (전체 ${data.projects.length}건)`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">검색 조건에 맞는 프로젝트가 없습니다.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (project) => `
          <button type="button" class="project-card" data-project-idx="${project._idx}">
            <div class="project-top">
              <span class="project-cat">${escapeHtml(project.categoryLabel)}</span>
              <span class="project-period">${escapeHtml(project.period)}</span>
            </div>
            <h4 class="project-title">${escapeHtml(project.title)}</h4>
            <p class="project-meta">
              <strong>${escapeHtml(project.client)}</strong> · ${escapeHtml(project.role)} · ${escapeHtml(project.company)}
            </p>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-tags">
              ${(project.tech || [])
                .map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`)
                .join("")}
            </div>
          </button>
        `
      )
      .join("");

    $$("[data-project-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.projectIdx);
        openProjectModal(data.projects[idx]);
      });
    });
  }

  function setupProjectControls() {
    const counts = {
      all: data.projects.length,
      salesforce: data.projects.filter((p) => p.category === "salesforce").length,
      "sap-ehr": data.projects.filter((p) => p.category === "sap-ehr").length,
      "erp-si": data.projects.filter((p) => p.category === "erp-si").length
    };

    const categories = [
      { id: "all", label: `전체 (${counts.all})` },
      { id: "salesforce", label: `Salesforce CRM (${counts.salesforce})` },
      { id: "sap-ehr", label: `SAP / E-HR (${counts["sap-ehr"]})` },
      { id: "erp-si", label: `ERP / SI (${counts["erp-si"]})` }
    ];

    $("#project-filters").innerHTML = categories
      .map(
        (cat) => `
          <button type="button" class="filter-btn ${cat.id === "all" ? "active" : ""}" data-cat="${cat.id}">
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    $$("#project-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectCategory = btn.dataset.cat;
        $$("#project-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects();
      });
    });

    $("#project-search").addEventListener("input", (e) => {
      projectQuery = e.target.value;
      renderProjects();
    });
  }

  function openProjectModal(project) {
    if (!project) return;
    $("#modal-cat").textContent = project.categoryLabel;
    $("#modal-title").textContent = project.title;
    $("#modal-period").textContent = project.period;
    $("#modal-client").textContent = project.client;
    $("#modal-role").textContent = project.role;
    $("#modal-company").textContent = project.company;
    $("#modal-summary").textContent = project.summary;
    $("#modal-tags").innerHTML = (project.tech || [])
      .map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`)
      .join("");

    const overlay = $("#project-modal");
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const overlay = $("#project-modal");
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     5. Render Certifications Tab
     ------------------------------------------------------------------------ */
  let activeCertTrack = "all";

  function renderCertifications() {
    const { certifications } = data;
    $("#cert-tagline").textContent = certifications.summary.tagline;
    $("#cert-total-pill").textContent = `총 ${certifications.summary.totalSalesforce + certifications.summary.totalNational}종`;

    const filtered = certifications.items.filter(
      (item) => activeCertTrack === "all" || item.track === activeCertTrack
    );

    $("#cert-grid").innerHTML = filtered
      .map(
        (cert) => `
          <article class="cert-card ${cert.highlight ? "is-highlight" : ""}">
            <div class="cert-badge-icon" aria-hidden="true">${ICONS.award}</div>
            <div class="cert-body">
              <div class="cert-top">
                <span class="cert-track">${escapeHtml(cert.trackLabel)}</span>
                <span class="cert-date">${escapeHtml(cert.date)} · ${escapeHtml(cert.issuer)}</span>
              </div>
              <h4 class="cert-name">${escapeHtml(cert.name)}</h4>
              <p class="cert-note">${escapeHtml(cert.note)}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  function setupCertificationControls() {
    $("#cert-filters").innerHTML = data.certifications.tracks
      .map(
        (track) => `
          <button type="button" class="filter-btn ${track.id === "all" ? "active" : ""}" data-track="${track.id}">
            ${escapeHtml(track.label)}
          </button>
        `
      )
      .join("");

    $$("#cert-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCertTrack = btn.dataset.track;
        $$("#cert-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCertifications();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Render Contact Tab (Email & LinkedIn ONLY)
     ------------------------------------------------------------------------ */
  function renderContact() {
    const { email, linkedin, linkedinLabel } = data.profile.contacts;

    $("#contact-cards").innerHTML = `
      <div class="contact-card">
        <div class="contact-card-left">
          <div class="icon-box" aria-hidden="true">${ICONS.mail}</div>
          <div>
            <p class="contact-card-label">이메일</p>
            <p class="contact-card-value">${escapeHtml(email)}</p>
          </div>
        </div>
        <div class="contact-card-actions">
          <button type="button" class="btn-outline" id="contact-copy-email">복사</button>
          <a href="mailto:${escapeHtml(email)}" class="btn-primary">메일 쓰기</a>
        </div>
      </div>

      <div class="contact-card">
        <div class="contact-card-left">
          <div class="icon-box" aria-hidden="true">${ICONS.linkedin}</div>
          <div>
            <p class="contact-card-label">LinkedIn</p>
            <p class="contact-card-value">${escapeHtml(linkedinLabel || "LinkedIn 프로필")}</p>
          </div>
        </div>
        <div class="contact-card-actions">
          <a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            프로필 보기
          </a>
        </div>
      </div>
    `;

    $("#contact-copy-email").addEventListener("click", () =>
      copyToClipboard(email, `이메일(${email})이 복사되었습니다.`)
    );

    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const senderName = $("#sender-name").value.trim();
      const senderOrg = $("#sender-org").value.trim();
      const subjectInput = $("#sender-subject").value.trim();
      const bodyInput = $("#sender-message").value.trim();

      const subject = subjectInput || `[이력서 문의] ${senderName || "방문자"}님의 문의`;
      const bodyLines = [
        senderName ? `보내는 분: ${senderName}` : "",
        senderOrg ? `소속/회사: ${senderOrg}` : "",
        "",
        bodyInput
      ]
        .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
        .join("\n");

      const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
      window.location.href = mailtoUrl;
      showToast("기본 메일 앱을 열어 문의를 준비했습니다.");
    });
  }

  /* ------------------------------------------------------------------------
     7. Navigation, Mobile Sidebar, Theme Toggle & Print
     ------------------------------------------------------------------------ */
  function activateTab(pageId, updateHash = true) {
    const validPages = ["about", "resume", "portfolio", "certifications", "contact"];
    const target = validPages.includes(pageId) ? pageId : "about";

    $$(".navbar-link").forEach((btn) => {
      const isMatch = btn.dataset.nav === target;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-current", isMatch ? "page" : "false");
    });

    $$(".page-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `page-${target}`);
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setupNavigation() {
    $$(".navbar-link").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.nav, true));
    });

    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) activateTab(hash, false);
    });

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) activateTab(initialHash, false);
  }

  function setupUtilities() {
    // Mobile sidebar toggle
    const sidebar = $("#sidebar");
    const toggleBtn = $("#sidebar-toggle");
    toggleBtn.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      $("#sidebar-toggle-label").textContent = isOpen ? "연락처 닫기" : "연락처 보기";
    });

    // Modal close events
    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target === $("#project-modal")) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    // Print / PDF
    $("#btn-print").addEventListener("click", () => window.print());

    // Theme toggle
    const savedTheme = localStorage.getItem("vcard-theme");
    if (savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      $("#theme-label").textContent = "다크 모드";
    }

    $("#btn-theme").addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("vcard-theme", "dark");
        $("#theme-label").textContent = "라이트 모드";
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("vcard-theme", "light");
        $("#theme-label").textContent = "다크 모드";
      }
    });
  }

  // Initialize
  renderSidebar();
  renderAbout();
  renderResume();
  setupProjectControls();
  renderProjects();
  setupCertificationControls();
  renderCertifications();
  renderContact();
  setupNavigation();
  setupUtilities();
})();
