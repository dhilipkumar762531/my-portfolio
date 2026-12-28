/**
 * UI Interactions (js/interactions.js)
 * Navbar state, active section highlight, mobile menu, copy actions,
 * magnetic buttons, 3D tilt cards, skill inspector, back-to-top, and scroll progress.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     Navbar Scroll State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgressBar");

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle("is-scrolled", scrollY > 36);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Active Section Highlight via IntersectionObserver
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".navbar__link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Mobile Menu Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileBackdrop = document.getElementById("mobileMenuBackdrop");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  function setMenuOpen(isOpen) {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.classList.toggle("is-open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = mobileMenu && mobileMenu.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", () => setMenuOpen(false));
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Smooth Anchor Navigation (uses Lenis if ready, otherwise native)
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(target, { offset: -16, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });

  /* ------------------------------------------------------------------------
     Back To Top Button
     ------------------------------------------------------------------------ */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      if (window.__lenis && !prefersReducedMotion) {
        window.__lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email & Configurable Social Profile Copy Actions
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn && window.PORTFOLIO_DATA) {
    copyEmailBtn.addEventListener("click", () => {
      const email = window.PORTFOLIO_DATA.profile.contact.email;
      window.copyToClipboard(email, `Email copied: ${email}`);
    });
  }

  document.addEventListener("click", (e) => {
    const copyEl = e.target.closest("[data-copy-value]");
    if (!copyEl) return;
    const val = copyEl.getAttribute("data-copy-value");
    const msg = copyEl.getAttribute("data-copy-label");
    window.copyToClipboard(val, msg);
  });

  /* ------------------------------------------------------------------------
     Skill Inspector Readout
     ------------------------------------------------------------------------ */
  const readoutText = document.getElementById("skillsReadoutText");
  if (readoutText) {
    const defaultMsg = readoutText.textContent;

    function updateInspector(el) {
      const name = el.getAttribute("data-skill-name");
      const note = el.getAttribute("data-skill-note");
      const group = el.getAttribute("data-skill-group");
      if (name && note) {
        readoutText.innerHTML = `<strong style="color:#fff">${name}</strong> <span style="color:#A855F7;font-family:var(--font-mono);font-size:0.74rem;margin:0 0.45rem;">[${group}]</span> ${note}`;
      }
    }

    document.addEventListener("mouseover", (e) => {
      const tile = e.target.closest("[data-skill-name]");
      if (tile) updateInspector(tile);
    });

    document.addEventListener("focusin", (e) => {
      const tile = e.target.closest("[data-skill-name]");
      if (tile) updateInspector(tile);
    });

    document.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-skill-name]");
      if (tile) updateInspector(tile);
    });

    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.addEventListener("mouseleave", () => {
        readoutText.textContent = defaultMsg;
      });
    }
  }

  /* ------------------------------------------------------------------------
     Magnetic Buttons (Desktop Fine Pointer Only)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    const magneticEls = document.querySelectorAll(".magnetic");
    magneticEls.forEach((el) => {
      const strength = parseFloat(el.getAttribute("data-magnetic-strength")) || 0.25;

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Subtle 3D Tilt & Spotlight Tracking on Cards
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll("[data-tilt]");
    tiltCards.forEach((card) => {
      const maxTilt = parseFloat(card.getAttribute("data-tilt-max")) || 6;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;

        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }
})();
