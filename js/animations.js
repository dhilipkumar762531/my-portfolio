/**
 * Cinematic Animation System (js/animations.js)
 * - Hero glowing particle network canvas
 * - Featured project cybersecurity data-flow canvas
 * - Hero headline character split reveal
 * - Floating code panels with independent speeds, 3D tilt, and mouse parallax
 * - Typing animation on selected code lines
 * - GSAP + ScrollTrigger reveals & animated education timeline
 * - Optional Lenis smooth scrolling
 * - Graceful fallback if CDN scripts fail or reduced motion is enabled
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = window.matchMedia("(min-width: 1025px)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     1. Hero Atmospheric Particle Field (Lightweight Canvas 2D)
     ------------------------------------------------------------------------ */
  function initHeroParticles() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 700 ? 26 : 58;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        alpha: Math.random() * 0.55 + 0.18
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${p.alpha})`;
        ctx.fill();

        // Subtle connecting web lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 118) {
            const lineAlpha = (1 - dist / 118) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* ------------------------------------------------------------------------
     2. Cybersecurity Data-Flow Network Canvas (Featured Project Visual)
     ------------------------------------------------------------------------ */
  function initCyberCanvases() {
    const canvases = document.querySelectorAll(".cyber-canvas");
    canvases.forEach((canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let nodes = [];
      let pulses = [];
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      function setup() {
        const rect = canvas.getBoundingClientRect();
        w = rect.width || 480;
        h = rect.height || 400;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = 24;
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 2.2 + 1.2
        }));

        pulses = Array.from({ length: 6 }, () => ({
          from: Math.floor(Math.random() * count),
          to: Math.floor(Math.random() * count),
          t: Math.random(),
          speed: 0.008 + Math.random() * 0.01
        }));
      }

      function tick() {
        ctx.clearRect(0, 0, w, h);

        // Faint cyber grid
        ctx.strokeStyle = "rgba(168, 85, 247, 0.06)";
        ctx.lineWidth = 1;
        const gridStep = 44;
        for (let gx = 0; gx < w; gx += gridStep) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += gridStep) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        nodes.forEach((n) => {
          if (!prefersReducedMotion) {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 8 || n.x > w - 8) n.vx *= -1;
            if (n.y < 8 || n.y > h - 8) n.vy *= -1;
          }
        });

        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 135) {
              const alpha = (1 - dist / 135) * 0.24;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        // Animated data packets traveling along node vectors
        if (!prefersReducedMotion) {
          pulses.forEach((p) => {
            p.t += p.speed;
            if (p.t >= 1) {
              p.t = 0;
              p.from = p.to;
              p.to = Math.floor(Math.random() * nodes.length);
            }
            const a = nodes[p.from];
            const b = nodes[p.to];
            if (!a || !b) return;
            const px = a.x + (b.x - a.x) * p.t;
            const py = a.y + (b.y - a.y) * p.t;
            ctx.beginPath();
            ctx.arc(px, py, 2.8, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(216, 180, 254, 0.9)";
            ctx.fill();
          });
        }

        nodes.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(168, 85, 247, 0.72)";
          ctx.fill();
        });

        if (!prefersReducedMotion) {
          requestAnimationFrame(tick);
        }
      }

      setup();
      tick();
      window.addEventListener("resize", setup, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     3. Split Hero Headline into Characters for Reveal
     ------------------------------------------------------------------------ */
  function splitHeroChars() {
    const targets = document.querySelectorAll(".split-target");
    targets.forEach((el) => {
      const text = el.getAttribute("data-text") || el.textContent;
      el.innerHTML = text
        .split("")
        .map((ch) => `<span class="char" aria-hidden="true">${ch === " " ? "&nbsp;" : ch}</span>`)
        .join("");
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Typing Animation on Selected Code Lines
     ------------------------------------------------------------------------ */
  function initTypingLines() {
    if (prefersReducedMotion) return;
    const targets = document.querySelectorAll(".type-line[data-type]");
    targets.forEach((el, index) => {
      const phrase = el.getAttribute("data-type");
      if (!phrase) return;

      let charIndex = phrase.length;
      let deleting = true;

      function cycle() {
        el.classList.add("is-typing");
        if (deleting) {
          charIndex--;
          el.textContent = `"${phrase.slice(0, charIndex)}"`;
          if (charIndex <= 0) {
            deleting = false;
            setTimeout(cycle, 500);
            return;
          }
          setTimeout(cycle, 45);
        } else {
          charIndex++;
          el.textContent = `"${phrase.slice(0, charIndex)}"`;
          if (charIndex >= phrase.length) {
            deleting = true;
            setTimeout(cycle, 3200);
            return;
          }
          setTimeout(cycle, 85);
        }
      }

      setTimeout(cycle, 2200 + index * 1400);
    });
  }

  /* ------------------------------------------------------------------------
     5. Lenis Smooth Scrolling (Optional)
     ------------------------------------------------------------------------ */
  function initLenis() {
    if (prefersReducedMotion || typeof window.Lenis !== "function") return;
    try {
      const lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2
      });
      window.__lenis = lenis;

      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    } catch {
      // Fall back gracefully to native smooth scrolling
    }
  }

  /* ------------------------------------------------------------------------
     6. GSAP + ScrollTrigger Choreography
     ------------------------------------------------------------------------ */
  function initGSAP() {
    const hasGSAP = typeof window.gsap !== "undefined";
    const hasST = typeof window.ScrollTrigger !== "undefined";

    if (prefersReducedMotion || !hasGSAP) {
      document.body.classList.remove("is-loading");
      return;
    }

    const gsap = window.gsap;
    if (hasST) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    document.documentElement.classList.add("gsap-ready");
    splitHeroChars();

    // Hero Entrance Timeline
    const heroTl = gsap.timeline({
      defaults: { ease: "power4.out" },
      onComplete: () => document.body.classList.remove("is-loading")
    });

    heroTl
      .from(".hero__title .char", {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.038
      })
      .to(
        ".hero-anim",
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          startAt: { y: 24 }
        },
        "-=0.58"
      )
      .to(
        ".hero__stage .code-panel",
        {
          opacity: 1,
          scale: 1,
          duration: 0.95,
          stagger: 0.08,
          startAt: { scale: 0.9, y: 24 }
        },
        "-=0.65"
      )
      .to(
        ".hero__stage .tech-badge",
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.05,
          startAt: { scale: 0.8 }
        },
        "-=0.55"
      );

    // Floating Code Panels & Badges (Independent Continuous Motion on Desktop)
    if (isDesktop) {
      const panels = document.querySelectorAll(".hero__stage .code-panel");
      panels.forEach((panel, idx) => {
        const floatY = parseFloat(panel.getAttribute("data-float-y")) || 12;
        const floatRot = parseFloat(panel.getAttribute("data-float-rot")) || 1.5;
        const duration = parseFloat(panel.getAttribute("data-duration")) || 6.5;

        gsap.to(panel, {
          y: `-=${floatY}`,
          rotationZ: `+=${floatRot}`,
          duration,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: idx * 0.25
        });
      });

      const badges = document.querySelectorAll(".hero__stage .tech-badge");
      badges.forEach((badge, idx) => {
        gsap.to(badge, {
          y: idx % 2 === 0 ? -10 : 10,
          rotationZ: idx % 2 === 0 ? 1.5 : -1.5,
          duration: 4.5 + (idx % 4) * 0.7,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: idx * 0.18
        });
      });

      // Mouse-Responsive Parallax on Hero Stage (GPU-composited only, zero reflow)
      if (isFinePointer) {
        const hero = document.getElementById("home");
        const stageItems = Array.from(document.querySelectorAll(".hero__stage [data-depth]"));
        const orbs = Array.from(document.querySelectorAll(".hero__orb"));

        if (hero && (stageItems.length || orbs.length)) {
          hero.addEventListener(
            "mousemove",
            (e) => {
              const rect = hero.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;

              stageItems.forEach((el) => {
                const depth = parseFloat(el.getAttribute("data-depth")) || 0.35;
                const moveX = nx * depth * 36;
                const isPanel = el.classList.contains("code-panel");

                gsap.to(el, {
                  x: moveX,
                  rotationY: isPanel ? nx * depth * 10 : 0,
                  rotationX: isPanel ? -ny * depth * 8 : 0,
                  duration: 0.85,
                  ease: "power2.out",
                  overwrite: "auto"
                });
              });

              orbs.forEach((orb, idx) => {
                const factor = (idx + 1) * 18;
                gsap.to(orb, {
                  x: nx * factor,
                  y: ny * factor,
                  duration: 1.2,
                  ease: "power2.out",
                  overwrite: "auto"
                });
              });
            },
            { passive: true }
          );
        }
      }
    }

    // Scroll-Triggered Section Reveals
    if (hasST) {
      const revealEls = document.querySelectorAll(".reveal-up");
      revealEls.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });

      // Animated Education Timeline Progress Line
      const timeline = document.getElementById("educationTimeline");
      const progress = document.getElementById("timelineProgress");
      if (timeline && progress) {
        gsap.to(progress, {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.4
          }
        });
      }

      // Subtle Ambient Orb Parallax while scrolling
      gsap.utils.toArray(".section__glow").forEach((orb) => {
        gsap.to(orb, {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: orb.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      // Ensure ScrollTrigger recalculates after fonts & dynamic content finish
      window.addEventListener("load", () => {
        window.ScrollTrigger.refresh();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot Sequence
     ------------------------------------------------------------------------ */
  initHeroParticles();
  initCyberCanvases();
  initGSAP();
  initLenis();
  initTypingLines();
})();
