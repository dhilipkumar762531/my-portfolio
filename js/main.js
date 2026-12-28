/**
 * Main Portfolio Renderer & Utility Helpers (js/main.js)
 * Hydrates sections cleanly from window.PORTFOLIO_DATA without any framework.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ------------------------------------------------------------------------
     Toast Notification Helper (shared globally)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  window.showToast = function (message) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  };

  /* ------------------------------------------------------------------------
     Clipboard Helper
     ------------------------------------------------------------------------ */
  window.copyToClipboard = async function (text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      window.showToast(successMsg || `Copied: ${text}`);
    } catch {
      window.showToast(`Value: ${text}`);
    }
  };

  /* ------------------------------------------------------------------------
     Escape HTML helper for safe rendering
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ------------------------------------------------------------------------
     Optional Profile Image Slot (About Section)
     ------------------------------------------------------------------------ */
  function renderProfileImage() {
    const slot = document.getElementById("aboutMediaSlot");
    if (!slot || !data.profile.profileImage) return;

    const img = document.createElement("img");
    img.src = data.profile.profileImage;
    img.alt = data.profile.profileImageAlt || data.profile.name;
    img.loading = "lazy";
    slot.innerHTML = "";
    slot.appendChild(img);
  }

  /* ------------------------------------------------------------------------
     Core Technical Skills Renderer
     ------------------------------------------------------------------------ */
  function renderCoreSkills() {
    const container = document.getElementById("coreSkillsGrid");
    if (!container) return;

    container.innerHTML = data.coreSkills
      .map(
        (group) => `
      <article class="skill-card reveal-up" data-tilt data-tilt-max="5">
        <div class="skill-card__head">
          <h3 class="skill-card__title">${escapeHtml(group.category)}</h3>
          <span class="skill-card__code">${escapeHtml(group.code)}</span>
        </div>
        <p class="skill-card__desc">${escapeHtml(group.summary)}</p>
        <div class="skill-card__chips">
          ${group.items
            .map(
              (item) => `
            <button
              type="button"
              class="skill-chip"
              data-skill-name="${escapeHtml(item.name)}"
              data-skill-note="${escapeHtml(item.note)}"
              data-skill-group="Core Skill"
            >
              <span>${escapeHtml(item.name)}</span>
              <span class="skill-chip__tag">${escapeHtml(item.badge)}</span>
            </button>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Additional Academic Project Technologies Renderer
     ------------------------------------------------------------------------ */
  function renderProjectTechnologies() {
    const container = document.getElementById("projectTechCloud");
    if (!container) return;

    container.innerHTML = data.projectTechnologies
      .map(
        (tech) => `
      <button
        type="button"
        class="proj-tech-item"
        data-skill-name="${escapeHtml(tech.name)}"
        data-skill-note="${escapeHtml(tech.note)}"
        data-skill-group="Academic Project Technology"
      >
        <span>${escapeHtml(tech.name)}</span>
        <span class="proj-tech-item__domain">${escapeHtml(tech.domain)}</span>
      </button>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Reusable Projects Renderer
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const container = document.getElementById("projectsList");
    if (!container) return;

    container.innerHTML = data.projects
      .map((project) => {
        const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
        const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

        const githubControl = hasGithub
          ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary magnetic" data-magnetic-strength="0.22">
              <span>View on GitHub</span>
              <svg class="btn__arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>`
          : `<span class="project-note-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/>
                <path d="M12 8V12.5M12 16H12.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
              Repository link can be added in js/data.js
            </span>`;

        const liveControl = hasLive
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost magnetic" data-magnetic-strength="0.22">
              <span>Live Demo</span>
            </a>`
          : "";

        return `
      <article class="project-showcase reveal-up" data-cursor="VIEW">
        <div class="project-showcase__visual" aria-label="Abstract cybersecurity network visualization">
          <canvas class="cyber-canvas" aria-hidden="true"></canvas>
          <div class="cyber-hud">
            <div class="cyber-hud__top">
              <span class="cyber-badge">
                <span class="cyber-badge__pulse" aria-hidden="true"></span>
                <span>${escapeHtml(project.tag)}</span>
              </span>
              <span class="cyber-index">CASE // ${escapeHtml(project.index)}</span>
            </div>

            <div class="cyber-core" aria-hidden="true">
              <div class="cyber-core__ring cyber-core__ring--1"></div>
              <div class="cyber-core__ring cyber-core__ring--2"></div>
              <div class="cyber-core__shield">
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2.5L4.5 5.8V11.2C4.5 16.3 7.7 20.6 12 22C16.3 20.6 19.5 16.3 19.5 11.2V5.8L12 2.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
                  <path d="M9 12.2L11.2 14.4L15.4 9.8" stroke="#D8B4FE" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span class="cyber-node-tag cyber-node-tag--1">Random Forest</span>
              <span class="cyber-node-tag cyber-node-tag--2">LSTM Deep Learning</span>
              <span class="cyber-node-tag cyber-node-tag--3">ELK Stack</span>
              <span class="cyber-node-tag cyber-node-tag--4">Cloud Defense</span>
            </div>

            <div class="cyber-hud__bottom" aria-hidden="true">
              <span class="cyber-layer-pill">Traffic Analysis</span>
              <span class="cyber-layer-pill">Intrusion Detection</span>
              <span class="cyber-layer-pill">Malware Analysis</span>
            </div>
          </div>
        </div>

        <div class="project-showcase__content">
          <div>
            <span class="project-showcase__eyebrow">${escapeHtml(project.category)}</span>
            <h3 class="project-showcase__title">${escapeHtml(project.title)}</h3>
            <p class="project-showcase__desc">${escapeHtml(project.description)}</p>
          </div>

          <div>
            <h4 class="project-features__title">Key Capabilities</h4>
            <ul class="project-features__grid">
              ${project.features
                .map((feat) => `<li class="project-features__item">${escapeHtml(feat)}</li>`)
                .join("")}
            </ul>
          </div>

          <div>
            <h4 class="project-features__title">Technologies Used</h4>
            <div class="project-tech-list">
              ${project.technologies
                .map((t) => `<span class="project-tech-pill">${escapeHtml(t)}</span>`)
                .join("")}
            </div>
          </div>

          <div class="project-showcase__actions">
            ${githubControl}
            ${liveControl}
          </div>
        </div>
      </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Education Timeline Renderer
     ------------------------------------------------------------------------ */
  function renderEducation() {
    const timeline = document.getElementById("educationTimeline");
    if (!timeline) return;

    const itemsHtml = data.education
      .map(
        (entry) => `
      <div class="timeline-item reveal-up">
        <span class="timeline-item__dot" aria-hidden="true"></span>
        <article class="timeline-card">
          <div>
            <span class="timeline-card__period">${escapeHtml(entry.period)}</span>
            <h3 class="timeline-card__degree">${escapeHtml(entry.degree)}</h3>
            <p class="timeline-card__institution">${escapeHtml(entry.institution)}</p>
          </div>
          <div class="timeline-card__metric">
            <span class="timeline-card__metric-label">${escapeHtml(entry.metricLabel)}</span>
            <span class="timeline-card__metric-value">${escapeHtml(entry.metricValue)}</span>
          </div>
        </article>
      </div>`
      )
      .join("");

    timeline.insertAdjacentHTML("beforeend", itemsHtml);
  }

  /* ------------------------------------------------------------------------
     Certificate Preview (Google Drive link from data.js, or image if set)
     ------------------------------------------------------------------------ */
  function renderCertificateImage() {
    const slot = document.getElementById("certImageSlot");
    if (!slot || !data.certification) return;

    const cert = data.certification;
    if (cert.imagePath) {
      const img = document.createElement("img");
      img.src = cert.imagePath;
      img.alt = cert.imageAlt || cert.title;
      img.loading = "lazy";
      slot.innerHTML = "";
      slot.appendChild(img);
      return;
    }

    if (cert.driveUrl) {
      const driveAnchors = document.querySelectorAll(".cert-card a[target='_blank']");
      driveAnchors.forEach((a) => {
        a.href = cert.driveUrl;
      });
      const labelEl = slot.querySelector(".cert-drive-link__title");
      if (labelEl && cert.driveLabel) {
        labelEl.textContent = cert.driveLabel;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Interests & Strengths Renderer
     ------------------------------------------------------------------------ */
  function renderPersonal() {
    const interestsList = document.getElementById("interestsList");
    const strengthsCloud = document.getElementById("strengthsCloud");

    if (interestsList) {
      interestsList.innerHTML = data.interests
        .map(
          (item, idx) => `
        <li class="interest-item">
          <span class="interest-item__num">0${idx + 1}</span>
          <span>${escapeHtml(item.label)}</span>
        </li>`
        )
        .join("");
    }

    if (strengthsCloud) {
      strengthsCloud.innerHTML = data.strengths
        .map((strength) => `<span class="strength-pill">${escapeHtml(strength)}</span>`)
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Contact Channels & Footer Links (Zero invented URLs)
     ------------------------------------------------------------------------ */
  function renderContactAndFooter() {
    const channels = document.getElementById("contactChannels");
    const footerLinks = document.getElementById("footerLinks");
    const yearEl = document.getElementById("currentYear");
    const { email, githubUsername, githubUrl, linkedinName, linkedinUrl } = data.profile.contact;

    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    const arrowIcon = `
      <svg class="channel-card__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;

    if (channels) {
      const emailCard = `
        <a href="mailto:${escapeHtml(email)}" class="channel-card">
          <div class="channel-card__top">
            <span class="channel-card__label">Email</span>
            ${arrowIcon}
          </div>
          <span class="channel-card__value">${escapeHtml(email)}</span>
          <span class="channel-card__hint">Send a direct message</span>
        </a>`;

      const githubCard = githubUrl
        ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="channel-card">
            <div class="channel-card__top">
              <span class="channel-card__label">GitHub</span>
              ${arrowIcon}
            </div>
            <span class="channel-card__value">${escapeHtml(githubUsername)}</span>
            <span class="channel-card__hint">Open GitHub profile</span>
          </a>`
        : `<button type="button" class="channel-card" data-copy-value="${escapeHtml(githubUsername)}" data-copy-label="GitHub username copied (${escapeHtml(githubUsername)}). Add full URL in js/data.js to link directly.">
            <div class="channel-card__top">
              <span class="channel-card__label">GitHub</span>
              ${arrowIcon}
            </div>
            <span class="channel-card__value">${escapeHtml(githubUsername)}</span>
            <span class="channel-card__hint">Click to copy username</span>
          </button>`;

      const linkedinCard = linkedinUrl
        ? `<a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="channel-card">
            <div class="channel-card__top">
              <span class="channel-card__label">LinkedIn</span>
              ${arrowIcon}
            </div>
            <span class="channel-card__value">${escapeHtml(linkedinName)}</span>
            <span class="channel-card__hint">Open LinkedIn profile</span>
          </a>`
        : `<button type="button" class="channel-card" data-copy-value="${escapeHtml(linkedinName)}" data-copy-label="LinkedIn name copied (${escapeHtml(linkedinName)}). Add full URL in js/data.js to link directly.">
            <div class="channel-card__top">
              <span class="channel-card__label">LinkedIn</span>
              ${arrowIcon}
            </div>
            <span class="channel-card__value">${escapeHtml(linkedinName)}</span>
            <span class="channel-card__hint">Click to copy display name</span>
          </button>`;

      channels.innerHTML = emailCard + githubCard + linkedinCard;
    }

    if (footerLinks) {
      const links = [
        `<a href="mailto:${escapeHtml(email)}" class="footer__link">Email</a>`,
        githubUrl
          ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="footer__link">GitHub</a>`
          : `<button type="button" class="footer__link" data-copy-value="${escapeHtml(githubUsername)}" data-copy-label="GitHub username copied (${escapeHtml(githubUsername)}).">GitHub</button>`,
        linkedinUrl
          ? `<a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="footer__link">LinkedIn</a>`
          : `<button type="button" class="footer__link" data-copy-value="${escapeHtml(linkedinName)}" data-copy-label="LinkedIn name copied (${escapeHtml(linkedinName)}).">LinkedIn</button>`
      ];
      footerLinks.innerHTML = links.join("");
    }
  }

  /* Run Hydration */
  renderProfileImage();
  renderCoreSkills();
  renderProjectTechnologies();
  renderProjects();
  renderEducation();
  renderCertificateImage();
  renderPersonal();
  renderContactAndFooter();
})();
