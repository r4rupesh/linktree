/* ==========================================================================
   Spatial Glass Link Hub — Interactive Engine
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "spatial_link_hub_v2";

  const THEMES = [
    { id: "obsidian", label: "Obsidian" },
    { id: "aurora", label: "Aurora" },
    { id: "daylight", label: "Daylight" },
    { id: "sunset", label: "Sunset" },
  ];

  const ICONS = {
    portfolio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2.5"></rect><path d="M8 21h8M12 17v4"></path><path d="m7 9 3 3-3 3M13 15h4"></path></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5.5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    resume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  };

  const PLATFORM_STYLES = {
    portfolio: {
      brandBg: "linear-gradient(135deg, rgba(99, 102, 241, 0.32), rgba(34, 211, 238, 0.25))",
      brandFg: "#a5f3fc",
      glow: "rgba(99, 102, 241, 0.34)",
    },
    github: {
      brandBg: "linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(30, 41, 59, 0.55))",
      brandFg: "#34d399",
      glow: "rgba(16, 185, 129, 0.28)",
    },
    linkedin: {
      brandBg: "linear-gradient(135deg, rgba(10, 102, 194, 0.35), rgba(56, 189, 248, 0.25))",
      brandFg: "#60a5fa",
      glow: "rgba(56, 189, 248, 0.3)",
    },
    instagram: {
      brandBg: "linear-gradient(135deg, rgba(245, 133, 41, 0.35), rgba(221, 42, 123, 0.35), rgba(129, 52, 175, 0.35))",
      brandFg: "#f472b6",
      glow: "rgba(236, 72, 153, 0.3)",
    },
    twitter: {
      brandBg: "linear-gradient(135deg, rgba(148, 163, 184, 0.22), rgba(30, 41, 59, 0.5))",
      brandFg: "#e2e8f0",
      glow: "rgba(148, 163, 184, 0.25)",
    },
    resume: {
      brandBg: "linear-gradient(135deg, rgba(245, 158, 11, 0.28), rgba(217, 119, 6, 0.22))",
      brandFg: "#fbbf24",
      glow: "rgba(245, 158, 11, 0.26)",
    },
    globe: {
      brandBg: "linear-gradient(135deg, rgba(56, 189, 248, 0.26), rgba(99, 102, 241, 0.26))",
      brandFg: "#7dd3fc",
      glow: "rgba(56, 189, 248, 0.26)",
    },
  };

  const DEFAULT_STATE = {
    profile: {
      name: "Rupesh",
      handle: "@rupesh",
      location: "India",
      avatarUrl: "assets/profile-new.png",
    },
    settings: {
      theme: "obsidian",
      layout: "bento",
      tiltEnabled: true,
      particlesEnabled: true,
    },
    links: [
      {
        id: "portfolio",
        title: "Personal Portfolio",
        subtitle: "Featured projects, case studies & live interactive demos",
        url: "https://portfolio-data-analyst-rupesh.vercel.app/",
        handleText: "https://portfolio-data-analyst-rupesh.vercel.app/",
        platform: "portfolio",
        category: "work",
        badge: "Featured",
        spanWide: true,
        enabled: true,
      },
      {
        id: "github",
        title: "GitHub",
        subtitle: "Open-source repositories, experiments & commits",
        url: "https://github.com/r4rupesh",
        handleText: "github.com/r4rupesh",
        platform: "github",
        category: "work",
        badge: "Code",
        spanWide: false,
        enabled: true,
      },
      {
        id: "linkedin",
        title: "LinkedIn",
        subtitle: "Career journey, experience & professional network",
        url: "https://www.linkedin.com/in/rupesh-kumar-a680a7301",
        handleText: "in/rupesh-kumar-a680a7301",
        platform: "linkedin",
        category: "work",
        badge: "Connect",
        spanWide: false,
        enabled: true,
      },
      {
        id: "instagram",
        title: "Instagram",
        subtitle: "Visual snapshots, behind-the-scenes & design mood",
        url: "https://www.instagram.com/rupesh_govind/",
        handleText: "@rupesh_govind",
        platform: "instagram",
        category: "social",
        badge: "Visuals",
        spanWide: false,
        enabled: true,
      },
      {
        id: "twitter",
        title: "X / Twitter",
        subtitle: "Build-in-public updates, UI thoughts & dev notes",
        url: "https://x.com/RupeshKuma56330",
        handleText: "@RupeshKuma56330",
        platform: "twitter",
        category: "social",
        badge: "",
        spanWide: false,
        enabled: true,
      },
    ],
  };

  let state = loadState();
  let activeFilter = "all";

  const dom = {
    html: document.documentElement,
    themeCycleBtn: document.getElementById("theme-cycle-btn"),
    currentThemeLabel: document.getElementById("current-theme-label"),
    profileLocation: document.getElementById("profile-location"),
    liveClock: document.getElementById("live-clock"),
    heroBanner: document.getElementById("hero-banner"),
    profileAvatar: document.getElementById("profile-avatar"),
    profileName: document.getElementById("profile-name"),
    profileHandle: document.getElementById("profile-handle"),
    quickSocialDock: document.getElementById("quick-social-dock"),
    linksGrid: document.getElementById("links-grid"),
    footerCopy: document.getElementById("footer-copy"),
    filterPills: document.getElementById("filter-pills"),
    layoutBtns: document.querySelectorAll(".layout-btn"),
    shareBackdrop: document.getElementById("share-backdrop"),
    openShareBtn: document.getElementById("open-share-btn"),
    closeShareBtn: document.getElementById("close-share-btn"),
    shareAvatarPreview: document.getElementById("share-avatar-preview"),
    shareHandlePreview: document.getElementById("share-handle-preview"),
    qrCanvas: document.getElementById("qr-canvas"),
    shareUrlInput: document.getElementById("share-url-input"),
    copyProfileUrlBtn: document.getElementById("copy-profile-url-btn"),
    downloadQrBtn: document.getElementById("download-qr-btn"),
    toastContainer: document.getElementById("toast-container"),
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      const links = Array.isArray(parsed.links) ? parsed.links.filter((link) => link.id !== "resume") : cloneDefault().links;
      for (const id of ["portfolio", "linkedin", "instagram", "twitter"]) {
        const updated = DEFAULT_STATE.links.find((link) => link.id === id);
        const existing = links.find((link) => link.id === id);
        if (existing) {
          existing.url = updated.url;
          existing.handleText = updated.handleText;
        } else {
          links.push({ ...updated });
        }
      }
      return {
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}), avatarUrl: DEFAULT_STATE.profile.avatarUrl },
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        links,
      };
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }

  function applyTheme() {
    const themeId = state.settings.theme || "obsidian";
    dom.html.setAttribute("data-theme", themeId);
    const meta = THEMES.find((t) => t.id === themeId) || THEMES[0];
    dom.currentThemeLabel.textContent = meta.label;
  }

  function renderProfile() {
    const p = state.profile;
    dom.profileName.textContent = p.name || "Rupesh";
    dom.profileHandle.textContent = p.handle || "@rupesh";
    dom.profileLocation.textContent = p.location || "India";
    dom.profileAvatar.src = p.avatarUrl || DEFAULT_STATE.profile.avatarUrl;
    dom.shareAvatarPreview.src = p.avatarUrl || DEFAULT_STATE.profile.avatarUrl;
    dom.shareHandlePreview.textContent = p.handle || "@rupesh";
    dom.footerCopy.textContent = `© ${new Date().getFullYear()} ${p.name || "Rupesh"}`;
    document.title = `${p.name || "Rupesh"} — Links & Digital Hub`;

    renderQuickDock();
  }

  function renderQuickDock() {
    const enabled = state.links.filter((l) => l.enabled);
    const dockLinks = enabled.slice(0, 5);
    dom.quickSocialDock.innerHTML = "";
    dockLinks.forEach((link) => {
      const style = PLATFORM_STYLES[link.platform] || PLATFORM_STYLES.globe;
      const a = document.createElement("a");
      a.className = "dock-icon-btn";
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = link.title;
      a.setAttribute("aria-label", link.title);
      a.style.setProperty("--dock-glow", style.glow);
      a.innerHTML = ICONS[link.platform] || ICONS.globe;
      dom.quickSocialDock.appendChild(a);
    });
  }

  function buildVisualMicroWidget(platform) {
    if (platform === "github") {
      const levels = [0, 1, 2, 1, 3, 2, 1, 1, 2, 3, 2, 1, 0, 2, 2, 3, 1, 3, 2, 2, 3];
      const cells = levels
        .map((lvl) => `<span class="mini-contrib-cell ${lvl ? "lvl-" + lvl : ""}"></span>`)
        .join("");
      return `<div class="mini-contrib-grid" aria-hidden="true">${cells}</div>`;
    }
    if (platform === "portfolio") {
      return `
        <div class="mini-portfolio-preview" aria-hidden="true">
          <span class="mini-window-dots"><span></span><span></span><span></span></span>
          <span>live</span>
        </div>`;
    }
    if (platform === "instagram") {
      return `
        <div class="mini-insta-strip" aria-hidden="true">
          <span class="mini-insta-tile"></span>
          <span class="mini-insta-tile"></span>
          <span class="mini-insta-tile"></span>
        </div>`;
    }
    if (platform === "linkedin") {
      return `
        <div class="mini-linkedin-bars" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>`;
    }
    return `<div></div>`;
  }

  function renderLinks() {
    const isBento = state.settings.layout !== "stack";
    dom.linksGrid.classList.toggle("bento-mode", isBento);
    dom.linksGrid.classList.toggle("stack-mode", !isBento);
    dom.layoutBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layout === (isBento ? "bento" : "stack"));
    });

    const filtered = state.links.filter((link) => {
      if (!link.enabled) return false;
      if (activeFilter === "all") return true;
      return link.category === activeFilter;
    });

    dom.linksGrid.innerHTML = "";

    filtered.forEach((link, idx) => {
      const pStyle = PLATFORM_STYLES[link.platform] || PLATFORM_STYLES.globe;
      const card = document.createElement("a");
      card.href = link.url || "#";
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      card.className = `link-card glass-surface tilt-card${link.spanWide ? " span-wide" : ""}`;
      card.dataset.tilt = "";
      card.dataset.tiltMax = link.spanWide ? "4" : "6";
      card.style.setProperty("--stagger", idx);
      card.style.setProperty("--card-glow", pStyle.glow);
      card.style.setProperty("--brand-bg", pStyle.brandBg);
      card.style.setProperty("--brand-fg", pStyle.brandFg);

      const badgeHtml = link.badge
        ? `<span class="link-badge">${escapeHtml(link.badge)}</span>`
        : "";

      card.innerHTML = `
        <div class="card-specular"></div>
        <div class="link-card-main">
          <div class="brand-icon-box">${ICONS[link.platform] || ICONS.globe}</div>
          <div class="link-text-col">
            <div class="link-title-row">
              <span class="link-title">${escapeHtml(link.title)}</span>
              ${badgeHtml}
            </div>
            <p class="link-subtitle">${escapeHtml(link.subtitle || "")}</p>
            <p class="link-handle-mono">${escapeHtml(link.handleText || cleanDisplayUrl(link.url))}</p>
          </div>
        </div>
        <div class="card-visual-widget">
          ${buildVisualMicroWidget(link.platform)}
          <div class="card-actions-right">
            <button type="button" class="copy-mini-btn" title="Copy URL" aria-label="Copy ${escapeHtml(link.title)} URL">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            </button>
            <span class="arrow-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"></path></svg>
            </span>
          </div>
        </div>
      `;

      const copyBtn = card.querySelector(".copy-mini-btn");
      copyBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        copyText(link.url, `Copied ${link.title} link!`);
      });

      card.addEventListener("pointerdown", (e) => spawnRipple(card, e));

      dom.linksGrid.appendChild(card);
    });

    attachTiltPhysics();
  }

  function attachTiltPhysics() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const enabled = state.settings.tiltEnabled && !reduced;
    const cards = document.querySelectorAll("[data-tilt]");

    cards.forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";

      card.addEventListener("pointermove", (e) => {
        if (!state.settings.tiltEnabled || reduced || e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        const maxTilt = parseFloat(card.dataset.tiltMax || "5");
        const rx = ((y / rect.height) - 0.5) * -maxTilt * 2;
        const ry = ((x / rect.width) - 0.5) * maxTilt * 2;
        card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    if (!enabled) {
      cards.forEach((c) => (c.style.transform = ""));
    }
  }

  function spawnRipple(container, event) {
    const rect = container.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  }

  function updateClock() {
    const now = new Date();
    dom.liveClock.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function initAmbientCanvas() {
    const canvas = document.getElementById("ambient-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999 };
    const particles = [];
    const COUNT = 44;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.7,
        alpha: Math.random() * 0.45 + 0.15,
      });
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    resize();

    function getThemeParticleColor() {
      const t = state.settings.theme;
      if (t === "daylight") return "79, 70, 229";
      if (t === "aurora") return "52, 211, 153";
      if (t === "sunset") return "251, 113, 133";
      return "129, 140, 248";
    }

    function loop() {
      ctx.clearRect(0, 0, width, height);
      if (state.settings.particlesEnabled) {
        const rgb = getThemeParticleColor();
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            p.x -= (dx / dist) * 0.28;
            p.y -= (dy / dist) * 0.28;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 120) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 120) * 0.14})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  function openShareModal() {
    const url = window.location.href;
    dom.shareUrlInput.value = url;
    if (window.SimpleQR) {
      window.SimpleQR.renderQRToCanvas(dom.qrCanvas, url);
    }
    dom.shareBackdrop.classList.add("open");
    dom.shareBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeShareModal() {
    dom.shareBackdrop.classList.remove("open");
    dom.shareBackdrop.setAttribute("aria-hidden", "true");
  }

  function bindEvents() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateBannerPointer(e) {
      if (reducedMotion.matches) return;
      const rect = dom.heroBanner.getBoundingClientRect();
      dom.heroBanner.style.setProperty("--pointer-x", `${e.clientX - rect.left}px`);
      dom.heroBanner.style.setProperty("--pointer-y", `${e.clientY - rect.top}px`);
      dom.heroBanner.style.setProperty("--pointer-visible", "1");
    }

    dom.heroBanner.addEventListener("pointermove", updateBannerPointer);
    dom.heroBanner.addEventListener("pointerdown", (e) => {
      if (reducedMotion.matches) return;
      updateBannerPointer(e);
      const rect = dom.heroBanner.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "banner-ripple";
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      dom.heroBanner.appendChild(ripple);
      setTimeout(() => ripple.remove(), 850);
    });
    ["pointerleave", "pointercancel", "pointerup"].forEach((eventName) => {
      dom.heroBanner.addEventListener(eventName, (e) => {
        if (eventName !== "pointerup" || e.pointerType !== "mouse") {
          dom.heroBanner.style.setProperty("--pointer-visible", "0");
        }
      });
    });

    dom.themeCycleBtn.addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.id === state.settings.theme);
      const next = THEMES[(idx + 1) % THEMES.length];
      state.settings.theme = next.id;
      saveState();
      applyTheme();
      showToast(`Theme: ${next.label}`);
    });

    dom.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      dom.filterPills.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderLinks();
    });

    dom.layoutBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.layout = btn.dataset.layout;
        saveState();
        renderLinks();
      });
    });

    dom.openShareBtn.addEventListener("click", openShareModal);
    dom.closeShareBtn.addEventListener("click", closeShareModal);
    dom.shareBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.shareBackdrop) closeShareModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeShareModal();
    });

    dom.copyProfileUrlBtn.addEventListener("click", () => {
      copyText(dom.shareUrlInput.value, "Profile URL copied!");
    });

    dom.downloadQrBtn.addEventListener("click", () => {
      const link = document.createElement("a");
      link.download = `${(state.profile.name || "profile").toLowerCase().replace(/\s+/g, "-")}-qr.png`;
      link.href = dom.qrCanvas.toDataURL("image/png");
      link.click();
      showToast("QR Code downloaded");
    });
  }

  function cleanDisplayUrl(url) {
    if (!url) return "";
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Copy failed");
    }
    ta.remove();
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  applyTheme();
  renderProfile();
  renderLinks();
  updateClock();
  setInterval(updateClock, 15000);
  initAmbientCanvas();
  bindEvents();
})();
