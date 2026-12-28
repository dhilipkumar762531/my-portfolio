/**
 * Subtle Desktop Custom Cursor (js/cursor.js)
 * Enabled only on non-touch desktop devices with motion allowed.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReducedMotion || !isFinePointer) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!dot || !ring || !label) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let visible = false;
  let rafId = null;

  function render() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;

    rafId = requestAnimationFrame(render);
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  /* Interactive Hover State Delegation */
  document.addEventListener("mouseover", (e) => {
    const labeled = e.target.closest("[data-cursor]");
    if (labeled && labeled.getAttribute("data-cursor")) {
      label.textContent = labeled.getAttribute("data-cursor");
      ring.classList.add("is-labeled");
      ring.classList.remove("is-hover");
      return;
    }

    const interactive = e.target.closest(
      "a, button, .code-panel, .tech-badge, .skill-chip, .proj-tech-item, .channel-card, .timeline-card"
    );
    if (interactive) {
      ring.classList.add("is-hover");
      ring.classList.remove("is-labeled");
    }
  });

  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest(
      "[data-cursor], a, button, .code-panel, .tech-badge, .skill-chip, .proj-tech-item, .channel-card, .timeline-card"
    );
    if (target) {
      ring.classList.remove("is-hover", "is-labeled");
    }
  });

  rafId = requestAnimationFrame(render);

  window.addEventListener("beforeunload", () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
})();
