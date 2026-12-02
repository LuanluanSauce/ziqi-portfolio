// Always open on the introduction. Clear a stale section hash and suppress
// browser scroll restoration so a refresh cannot land on the first project.
(() => {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);

  const keepOpeningPage = () => {
    const root = document.documentElement;
    const previousBehaviour = root.style.scrollBehavior;
    const previousSnap = root.style.scrollSnapType;
    root.style.scrollBehavior = "auto";
    root.style.scrollSnapType = "none";
    scrollTo(0, 0);
    requestAnimationFrame(() => {
      root.style.scrollBehavior = previousBehaviour;
      root.style.scrollSnapType = previousSnap;
    });
  };

  keepOpeningPage();
  addEventListener("DOMContentLoaded", keepOpeningPage, { once: true });
  addEventListener("load", keepOpeningPage, { once: true });
  addEventListener("pageshow", keepOpeningPage, { once: true });
})();

// Give the opening call-to-action a deliberate transition into the first work.
// The short button sweep leads into native smooth scrolling and remains usable
// with reduced-motion preferences and keyboard activation.
(() => {
  const trigger = document.querySelector(".explore-work-button");
  const target = document.querySelector("#work");
  if (!trigger || !target) return;

  let transitionTimer;
  trigger.addEventListener("click", event => {
    event.preventDefault();
    if (trigger.classList.contains("is-entering")) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    trigger.classList.add("is-entering");
    document.body.classList.add("is-entering-work");

    const beginScroll = () => {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(history.state, "", "#work");
    };

    if (reducedMotion) beginScroll();
    else setTimeout(beginScroll, 160);

    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
      trigger.classList.remove("is-entering");
      document.body.classList.remove("is-entering-work");
    }, reducedMotion ? 120 : 1050);
  });
})();

// A small Google-like contrast cursor. Difference blending keeps the dot
// visible over white, black and project colours without hard-coded themes.
(() => {
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches) return;

  const cursor = document.createElement("span");
  cursor.className = "site-cursor is-hidden";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);

  let x = -40;
  let y = -40;
  let frame = 0;
  const render = () => {
    frame = 0;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };
  const queueRender = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  addEventListener("pointermove", event => {
    x = event.clientX;
    y = event.clientY;
    cursor.classList.remove("is-hidden");
    queueRender();
  }, { passive: true });
  addEventListener("pointerover", event => {
    cursor.classList.toggle("is-interactive", Boolean(event.target.closest("a, button, input, textarea, select, summary, [role='button']")));
  });
  addEventListener("pointerout", event => {
    if (!event.relatedTarget) cursor.classList.add("is-hidden");
  });
  addEventListener("blur", () => cursor.classList.add("is-hidden"));
})();

const projectGrid = document.querySelector("#project-grid");
["project-cfd", "project-active", "project-video", "project-lean", "project-github"].forEach(id => {
  const card = document.getElementById(id);
  if (projectGrid && card) projectGrid.appendChild(card);
});
const projects = {
  github: {
    number: "05", category: "SELECTED GITHUB PROJECTS", title: "Three ways of building",
    lead: "A personal companion, a simulation-driven browser game and a collaborative AI experience.",
    context: "Three repositories that explore different scales of product thinking: a small daily ritual, a rule-based interactive world, and a collaborative AI-assisted experience.",
    work: ["Daily Companion Widget: a configurable Scriptable widget using Open-Meteo data, seasonal cues and local JSON content.", "Secret Yellow Loong: a Canvas strategy game with BFS routing, perception states, tests and a Cloudflare D1 leaderboard.", "AuraTarot: contributions to a React and Three.js tarot flow, AI interpretation endpoints and authentication recovery."],
    stack: "JavaScript / Scriptable / Canvas / React / TypeScript / Three.js / Cloudflare D1",
    featureCount: 3,
    links: [{label:"Daily Companion",url:"https://github.com/LuanluanSauce/daily-companion-widget"},{label:"Play Secret Yellow Loong",url:"https://game.loong.ydtandll.com"},{label:"Loong source",url:"https://github.com/LuanluanSauce/SecretYellowLoong"},{label:"AuraTarot",url:"https://github.com/Akiratakome/tarot"}]
  },
  cfd: {
    number: "01", category: "HIGH-PERFORMANCE COMPUTING / CUDA", title: "CUDA-Accelerated 2D CFD Solver",
    lead: "A GPU-accelerated compressible-flow solver for complex shock-bubble interactions.",
    context: "The project focused on translating numerical methods into efficient GPU execution while preserving mathematical consistency.",
    work: ["Implemented the MUSCL-Hancock scheme and HLLC Riemann solver in C++ and CUDA.", "Reached a peak speedup of 122.6x over the single-threaded CPU baseline.", "Flattened the 2D grid into a structure-of-arrays layout to improve global-memory coalescing.", "Designed a shared-memory tree reduction for dynamic time-step calculation to reduce host-device synchronization overhead.", "Used Nsight Systems to tune thread-block dimensions, register pressure and warp alignment.", "Reported L2-norm error as low as the 10^-16 level while expanding to 1000 x 394 resolution."],
    stack: "C++ / CUDA / MUSCL-Hancock / HLLC / Nsight Systems",
    links: [{label:"Read the full CUDA report",url:"cfd/A2_Cuda.pdf"}]
  },
  active: {
    number: "02", category: "SCIENTIFIC RESEARCH / STOCHASTIC SYSTEMS", title: "Continuous Run-and-Tumble Model",
    lead: "A stochastic active-particle model combining numerical simulation, statistical analysis and analytical field theory.",
    context: "Research carried out through the Mary Lister McCammon Summer Research Fellowship at Imperial College London, supervised by Dr Thibault Bertrand and Callum Britton. Subsequent work extended the model into a high-performance solver for large interacting systems.",
    work: ["Studied a continuous Run-and-Tumble model using numerical methods and analytical theory.", "Implemented Langevin dynamics with an Euler-Maruyama scheme in Python.", "Reduced pairwise interactions from O(N²) to O(N) with cell lists and hybrid Verlet algorithms, then scaled the solver across MPI/SIMD CPU and race-safe CUDA kernels—reaching up to 116× speedup at N = 10⁶.", "Analysed mean-squared displacement, run-duration distributions and reorientation-angle distributions with NumPy and SciPy.", "Derived MSD expressions for random and fixed initial conditions using Doi-Peliti field theory.", "Verified simulation data against analytical solutions using FFT methods and interpreted the changing diffusion regimes.", "Presented the findings in a scientific poster and managed the research codebase with Git/GitHub."],
    stack: "Python / C++ / MPI / SIMD / CUDA / Cell lists / Hybrid Verlet / Doi-Peliti field theory",
    featureCount: 3,
    links: [{label:"Read the full research report",url:"rnt/ZiqiXu_Report1_2.pdf"},{label:"Open the research poster",url:"rnt/Cam_Poster.pdf"}]
  },
  lean: {
    number: "04", category: "FORMAL METHODS / MATHEMATICS", title: "Formal Proof of Dual Numbers in Lean 4",
    lead: "An individual mathematics project formalizing the algebraic structure behind a core idea in automatic differentiation.",
    context: "The project explored how a mathematical structure can be represented and verified in a proof assistant, turning an informal derivation into machine-checked statements.",
    work: ["Formalized the dual numbers D = R[ε] / (ε²) in Lean 4.", "Verified internal R-algebra properties and ring structures.", "Proved a fundamental polynomial identity for dual numbers.", "Connected the algebraic result to the mathematical foundations of automatic differentiation."],
    stack: "Lean 4 / Abstract algebra / Formal verification",
    links: []
  },
  video: {
    number: "03", category: "VIDEO PRODUCTION / MATHEMATICS COMMUNICATION", title: "Video Producer",
    lead: "Mathematics communication through original videos, translation and bilingual subtitle production.",
    context: "From explaining A-Level Further Mathematics to contributing to 3Blue1Brown's bilingual publishing workflow, this work treats video as a way to make difficult ideas visual, precise and approachable.",
    work: ["Recorded, edited and published videos about A-Level Further Mathematics.", "Created a video submission for 3Blue1Brown's Summer of Math Exposition (SoME1).", "Contributed to the Chinese translation and subtitle production of The Origin of Light, Scattering, and Polarization — The Barber Pole, Part 2."],
    stack: "2021–2023 / Video production / Mathematics communication / Translation / Subtitling",
    featureCount: 3,
    links: [{label:"Watch the translated episode",url:"https://www.bilibili.com/video/BV1n34y137ps/"}]
  }
};

const toast = document.querySelector("#toast");

// Project case-study content remains in the page; no click-to-open overlay is required.
document.querySelectorAll(".project-card").forEach(card => {
  const project = projects[card.dataset.project];
  const info = card.querySelector(".project-info");
  if (!project || !info) return;
  const selected = project.work.slice(0, project.featureCount || 2).map(item => `<li>${item}</li>`).join("");
  const links = project.links.length ? `<div class="project-inline-links">${project.links.map(item => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.label}</a>`).join("")}</div>` : "";
  info.insertAdjacentHTML("beforeend", `
    <div class="project-inline-detail">
      <p>${project.context}</p>
      <ul>${selected}</ul>
      <small>${project.stack}</small>
      ${links}
    </div>
  `);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("is-open", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

const revealTargets = document.querySelectorAll(".section-heading, .project-card, .playground-layout, .about-grid, .open-models-copy, .contact-section > *");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((item, index) => {
    item.classList.add("reveal");
    if (item.classList.contains("project-card")) item.style.transitionDelay = `${(index % 2) * 70}ms`;
    observer.observe(item);
  });
} else {
  revealTargets.forEach(item => item.classList.add("is-visible"));
}

(() => {
  const zone = document.querySelector(".kimi-pet-zone");
  const pet = document.querySelector("#kimi-pet");
  const status = document.querySelector("#kimi-pet-status");
  const sparks = document.querySelector("#kimi-spark-layer");
  if (!zone || !pet || !status || !sparks) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let lastSpark = 0;
  let petTimer = 0;
  let greetTimer = 0;

  function spark(x,y,count = 1) {
    if (reduced.matches) return;
    const bounds = zone.getBoundingClientRect();
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("i");
      particle.className = "kimi-spark";
      particle.style.left = `${x - bounds.left + (Math.random() - .5) * 18}px`;
      particle.style.top = `${y - bounds.top + (Math.random() - .5) * 12}px`;
      particle.style.setProperty("--spark-x", `${(Math.random() - .5) * 70}px`);
      particle.style.setProperty("--spark-y", `${-34 - Math.random() * 58}px`);
      particle.style.background = Math.random() > .45 ? "#00a1ff" : "#a0daf7";
      sparks.appendChild(particle);
      particle.addEventListener("animationend", () => particle.remove(), { once:true });
    }
  }

  function followPointer(event) {
    const body = pet.querySelector(".kimi-pet-body");
    if (!body) return;
    const bounds = body.getBoundingClientRect();
    const dx = event.clientX - (bounds.left + bounds.width / 2);
    const dy = event.clientY - (bounds.top + bounds.height / 2);
    const distance = Math.max(1,Math.hypot(dx,dy));
    const reach = Math.min(9,distance / 34);
    pet.style.setProperty("--look-x", `${dx / distance * reach}px`);
    pet.style.setProperty("--look-y", `${dy / distance * reach}px`);
  }

  addEventListener("pointermove", followPointer, { passive:true });

  pet.addEventListener("pointerenter", () => {
    pet.classList.add("is-curious");
    zone.classList.add("is-active");
    status.textContent = "KIMI NOTICED YOU";
  });

  pet.addEventListener("pointermove", event => {
    const bounds = pet.getBoundingClientRect();
    const y = (event.clientY - bounds.top) / bounds.height;

    if (y < .62) {
      pet.classList.add("is-petted");
      status.textContent = "HAPPY PROCESSING...";
      clearTimeout(petTimer);
      petTimer = setTimeout(() => pet.classList.remove("is-petted"), 260);
      const now = performance.now();
      if (now - lastSpark > 95) {
        spark(event.clientX,event.clientY,1);
        lastSpark = now;
      }
    }
  });

  pet.addEventListener("pointerleave", () => {
    pet.classList.remove("is-curious","is-petted");
    zone.classList.remove("is-active");
  });

  pet.addEventListener("click", event => {
    pet.classList.remove("is-greeting");
    void pet.offsetWidth;
    pet.classList.add("is-greeting");
    zone.classList.add("is-active");
    status.textContent = "HELLO, BUILDER.";
    spark(event.clientX || zone.getBoundingClientRect().left + zone.clientWidth / 2,event.clientY || zone.getBoundingClientRect().top + zone.clientHeight / 2,8);
    clearTimeout(greetTimer);
    greetTimer = setTimeout(() => {
      pet.classList.remove("is-greeting");
      status.textContent = "KIMI IS CURIOUS";
    }, 900);
  });
})();

// Eight-second seamless archival science-fiction field study.
(() => {
  const canvas = document.querySelector("#hero-film");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const seed = n => {
    const x = Math.sin(n * 9283.31) * 43758.5453;
    return x - Math.floor(x);
  };
  const particles = Array.from({ length: 92 }, (_, i) => ({
    a: seed(i + 1) * Math.PI * 2,
    r: .78 + seed(i + 3) * .28,
    s: .4 + seed(i + 7) * 1.2,
    o: .12 + seed(i + 11) * .48
  }));
  let width = 0, height = 0, dpr = 1, frame = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function line(x1, y1, x2, y2, alpha = .2) {
    ctx.strokeStyle = `rgba(212,213,210,${alpha})`;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }

  function render(time = 0) {
    const phase = reduced.matches ? .34 : (time % 8000) / 8000;
    const tau = phase * Math.PI * 2;
    const horizon = height * .59;
    const cx = width * .57;
    const push = 1 + .018 * (1 - Math.cos(tau));
    const reveal = .42 + .22 * (1 - Math.cos(tau));

    ctx.fillStyle = "#08090a";
    ctx.fillRect(0, 0, width, height);
    const haze = ctx.createRadialGradient(cx, horizon, 0, cx, horizon, width * .46);
    haze.addColorStop(0, "rgba(166,167,165,.105)");
    haze.addColorStop(.38, "rgba(70,72,73,.045)");
    haze.addColorStop(1, "rgba(8,9,10,0)");
    ctx.fillStyle = haze; ctx.fillRect(0, 0, width, height);

    ctx.lineWidth = .55;
    line(0, horizon, width, horizon, .2);
    for (let i = -10; i <= 10; i++) {
      const bottomX = cx + i * width * .105 * push;
      line(cx + i * 2, horizon, bottomX, height, .045 * reveal);
    }
    for (let i = 1; i < 13; i++) {
      const q = i / 13;
      const y = horizon + (height - horizon) * q * q;
      line(0, y, width, y, (.025 + q * .045) * reveal);
    }
    for (let band = 0; band < 3; band++) {
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = i / 80 * width;
        const y = horizon + 30 + band * 30 + Math.sin(i * .31 + band * 2.2) * (3 + band * 2);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(166,167,165,${.035 * reveal})`; ctx.stroke();
    }

    const orbitR = Math.min(width, height) * .235 * push;
    const orbitY = horizon - height * .16;
    ctx.save();
    ctx.translate(cx, orbitY);
    ctx.rotate(-.16);
    ctx.scale(1, .34);
    ctx.strokeStyle = `rgba(212,213,210,${.12 + reveal * .18})`;
    ctx.lineWidth = .7;
    ctx.beginPath(); ctx.arc(0, 0, orbitR, 0, Math.PI * 2); ctx.stroke();
    particles.forEach((p, i) => {
      const a = p.a + Math.sin(tau) * .055;
      const jitter = Math.sin(tau + i * 1.7) * 1.2;
      const r = orbitR * p.r + jitter;
      ctx.fillStyle = `rgba(241,240,236,${p.o * reveal})`;
      ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, p.s, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.translate(cx, orbitY);
    ctx.rotate(Math.sin(tau) * .018 - .08);
    ctx.fillStyle = "rgba(212,213,210,.42)";
    ctx.font = "8px Consolas, monospace";
    const labels = ["FIELD 04.71", "R=2.018", "ΔT 00:08", "OBS / 001"];
    labels.forEach((label, i) => {
      const a = i * Math.PI / 2 + .3;
      ctx.save(); ctx.rotate(a); ctx.translate(orbitR * .96, 0); ctx.fillText(label, 0, 0); ctx.restore();
    });
    ctx.restore();

    const personY = horizon + 2;
    ctx.fillStyle = "rgba(241,240,236,.78)";
    ctx.beginPath(); ctx.arc(cx, personY - 10, 2.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 1.7, personY - 7, 3.4, 9);
    line(cx - 1, personY + 1, cx - 3, personY + 9, .65);
    line(cx + 1, personY + 1, cx + 3, personY + 9, .65);

    ctx.fillStyle = `rgba(241,240,236,${.016 + .006 * Math.cos(tau)})`;
    for (let i = 0; i < 230; i++) {
      const x = (seed(i * 3) * width + Math.sin(tau + i * 1.13) * 1.6 + width) % width;
      const y = (seed(i * 7 + 8) * height + Math.cos(tau + i * .87) * 1.6 + height) % height;
      ctx.fillRect(x, y, 1, 1);
    }
    if (!reduced.matches) frame = requestAnimationFrame(render);
  }

  new ResizeObserver(resize).observe(canvas);
  resize(); render(0);
  reduced.addEventListener?.("change", () => {
    cancelAnimationFrame(frame);
    render(reduced.matches ? 2720 : performance.now());
  });
})();

// The supplied ASCII file is now the sole portrait source.
// Load the exact portrait supplied by the author. No image analysis or character
// substitution happens here, so the browser output stays faithful to ascii_photo.txt.
(() => {
  const stage = document.querySelector("#portrait-stage");
  const portrait = document.querySelector("#ascii-portrait-text");
  const profile = stage?.querySelector(".portrait-profile");
  if (!stage || !portrait) return;

  let rows = 0;
  let columns = 0;
  const fitPortrait = () => {
    if (!rows || !columns) return;
    const probe = document.createElement("canvas").getContext("2d");
    probe.font = '100px Consolas, "SFMono-Regular", monospace';
    const characterRatio = probe.measureText("M").width / 100;
    const availableWidth = Math.max(1, stage.clientWidth - 44);
    const profileSpace = profile ? profile.offsetHeight + 76 : 28;
    const availableHeight = Math.max(1, stage.clientHeight - profileSpace - 28);
    const size = Math.min(
      availableWidth / (columns * characterRatio),
      availableHeight / (rows * 1.1)
    ) * .88;
    portrait.style.fontSize = `${Math.max(.8, size).toFixed(3)}px`;
  };

  const renderPortrait = text => {
      const lines = text.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
      rows = lines.length;
      columns = Math.max(...lines.map(line => line.length));
      portrait.textContent = lines.join("\n");
      stage.classList.add("has-ascii");
      fitPortrait();
      dispatchEvent(new CustomEvent("portrait:source-ready"));
  };

  fetch("ascii_photo.txt", { cache: "no-store" })
    .then(response => {
      if (!response.ok) throw new Error(`ASCII portrait request failed: ${response.status}`);
      return response.text();
    })
    .then(renderPortrait)
    .catch(error => {
      if (typeof window.ASCII_PORTRAIT_DATA === "string" && window.ASCII_PORTRAIT_DATA.length) {
        renderPortrait(window.ASCII_PORTRAIT_DATA);
        console.warn("Using embedded ASCII portrait fallback", error);
        return;
      }
      portrait.textContent = "ASCII PORTRAIT UNAVAILABLE";
      portrait.style.fontSize = "10px";
      stage.classList.add("has-ascii");
      console.error(error);
    });

  new ResizeObserver(fitPortrait).observe(stage);
})();

// Accumulating monochrome ink ripples rendered through the ASCII glyph mask.
(() => {
  const stage = document.querySelector("#portrait-stage");
  const canvas = document.querySelector("#ascii-portrait-canvas");
  const source = document.querySelector("#ascii-portrait-text");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const artworks = Array.from(document.querySelectorAll(".instagram-artwork"));
  if (!stage || !canvas || !source || !cards.length) return;

  const ctx = canvas.getContext("2d");
  const mask = document.createElement("canvas");
  const maskCtx = mask.getContext("2d");
  const distorted = document.createElement("canvas");
  const distortedCtx = distorted.getContext("2d");
  const revealMask = document.createElement("canvas");
  const revealMaskCtx = revealMask.getContext("2d");
  const photoLayer = document.createElement("canvas");
  const photoLayerCtx = photoLayer.getContext("2d");
  const photograph = new Image();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const rippleRadiusRatio = .307;
  const slots = [
    [.22,.18],[.5,.18],[.78,.18],[.22,.5],[.78,.5],[.22,.82],[.78,.82],
    [.35,.33],[.65,.33],[.35,.68],[.65,.68]
  ];
  const zones = [];
  const usedHues = [];
  const committed = new Set();
  let width = 1, height = 1, dpr = 1, frame = 0;
  let portraitBounds = { x: 0, y: 0, width: 1, height: 1 };
  let photographReady = false;
  let finalStarted = 0;
  let completionStarted = 0;

  function inkEdge(angle, seed) {
    return 1
      + Math.sin(angle * 3 + seed * 1.71) * .052
      + Math.sin(angle * 7 - seed * .83) * .029
      + Math.sin(angle * 13 + seed * 2.13) * .014;
  }

  function inkBlobPath(target, x, y, radius, seed, scale = 1) {
    const points = 84;
    target.beginPath();
    for (let point = 0; point <= points; point += 1) {
      const angle = point / points * Math.PI * 2;
      const edge = radius * scale * inkEdge(angle, seed);
      const px = x + Math.cos(angle) * edge;
      const py = y + Math.sin(angle) * edge;
      if (!point) target.moveTo(px, py);
      else target.lineTo(px, py);
    }
    target.closePath();
  }

  function inkDroplets(target, x, y, radius, seed, alpha = 1) {
    for (let drop = 0; drop < 16; drop += 1) {
      const angle = drop * 2.399963 + seed * .73;
      const reach = radius * (.8 + ((drop * 37 + seed * 11) % 31) / 100);
      const size = Math.max(.7, radius * (.004 + ((drop * 17 + seed * 3) % 9) / 900));
      target.globalAlpha = alpha * (.16 + (drop % 5) * .075);
      target.beginPath();
      target.arc(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach, size, 0, Math.PI * 2);
      target.fill();
    }
  }

  function buildMask() {
    const lines = source.textContent.split("\n");
    if (!source.textContent || !lines.length) return;
    const columns = Math.max(...lines.map(line => line.length));
    const probe = document.createElement("canvas").getContext("2d");
    probe.font = '100px Consolas, "SFMono-Regular", monospace';
    const ratio = probe.measureText("M").width / 100;
    const profile = stage.querySelector(".portrait-profile");
    const profileSpace = profile ? profile.offsetHeight + Math.max(60, height * .075) : 24;
    const portraitHeight = Math.max(1, height - profileSpace);
    const fontSize = Math.max(.8, Math.min((width - 44) / (columns * ratio), (portraitHeight - 28) / (lines.length * 1.1)) * .88);
    const lineHeight = fontSize * 1.1;
    const x = (width - columns * fontSize * ratio) / 2;
    const y = Math.max(14, (portraitHeight - lines.length * lineHeight) / 2);
    portraitBounds = {
      x,
      y,
      width: columns * fontSize * ratio,
      height: lines.length * lineHeight
    };
    if (profile) {
      const gap = Math.max(14,Math.min(20,height * .022));
      const desiredTop = portraitBounds.y + portraitBounds.height + gap;
      const maximumTop = height - profile.offsetHeight - 22;
      profile.style.top = `${Math.max(14,Math.min(desiredTop,maximumTop))}px`;
      profile.style.bottom = "auto";
    }

    maskCtx.setTransform(1, 0, 0, 1, 0, 0);
    maskCtx.clearRect(0, 0, mask.width, mask.height);
    maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    maskCtx.fillStyle = "#101112";
    maskCtx.font = '600 ' + fontSize + 'px Consolas, "SFMono-Regular", "Liberation Mono", monospace';
    maskCtx.textBaseline = "top";
    lines.forEach((line, index) => maskCtx.fillText(line, x, y + index * lineHeight));
    stage.classList.add("canvas-ready");
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    [canvas, mask, distorted, revealMask, photoLayer].forEach(layer => {
      layer.width = pixelWidth;
      layer.height = pixelHeight;
    });
    buildMask();
    draw(performance.now());
  }

  function distortedMask(time) {
    distortedCtx.setTransform(1, 0, 0, 1, 0, 0);
    distortedCtx.clearRect(0, 0, distorted.width, distorted.height);
    distortedCtx.drawImage(mask, 0, 0);
    if (reduced.matches) return distorted;

    const block = 7;
    const band = 34;
    const maximumRadius = Math.min(portraitBounds.width, portraitBounds.height) * rippleRadiusRatio;
    zones.forEach(zone => {
      const raw = Math.max(0, Math.min(1, (time - zone.started) / 1050));
      if (raw <= 0 || raw >= 1) return;
      const progress = 1 - Math.pow(1 - raw, 3);
      const radius = maximumRadius * progress;
      const centreX = portraitBounds.x + portraitBounds.width * zone.slot[0];
      const centreY = portraitBounds.y + portraitBounds.height * zone.slot[1];
      const lifecycle = Math.sin(Math.PI * raw);
      const limit = radius + band;
      const left = Math.max(0, centreX - limit);
      const right = Math.min(width, centreX + limit);
      const top = Math.max(0, centreY - limit);
      const bottom = Math.min(height, centreY + limit);

      for (let y = top; y < bottom; y += block) {
        for (let x = left; x < right; x += block) {
          const dx = x + block * .5 - centreX;
          const dy = y + block * .5 - centreY;
          const distance = Math.hypot(dx, dy) || 1;
          const angle = Math.atan2(dy, dx);
          const organicRadius = radius * inkEdge(angle, zone.seed);
          const edgeDistance = Math.abs(distance - organicRadius);
          if (edgeDistance >= band) continue;
          const influence = 1 - edgeDistance / band;
          const wave = Math.sin((distance - radius) * .34 + time * .018);
          const amplitude = 9 * influence * lifecycle * wave;
          const shiftX = dx / distance * amplitude + Math.sin(y * .11 + time * .025) * influence * 1.4;
          const shiftY = dy / distance * amplitude * .72;
          const sourceX = Math.round(x * dpr);
          const sourceY = Math.round(y * dpr);
          const size = Math.ceil(block * dpr);
          distortedCtx.clearRect(sourceX, sourceY, size, size);
          distortedCtx.drawImage(
            mask,
            sourceX, sourceY, size, size,
            Math.round((x + shiftX) * dpr), Math.round((y + shiftY) * dpr), size, size
          );
        }
      }
    });
    return distorted;
  }

  function drawPhotograph(targetContext) {
    // This crop is fitted against the luminance density of every ASCII cell,
    // rather than estimated from the outside silhouette. It matches the tight
    // half-length source framing used when the supplied ASCII was generated.
    const sourceX = photograph.naturalWidth * .17;
    const sourceY = photograph.naturalHeight * .23887;
    const sourceWidth = photograph.naturalWidth * .675;
    const sourceHeight = photograph.naturalHeight * .41695;
    targetContext.drawImage(
      photograph,
      sourceX, sourceY,
      sourceWidth, sourceHeight,
      portraitBounds.x * dpr, portraitBounds.y * dpr,
      portraitBounds.width * dpr, portraitBounds.height * dpr
    );
  }

  function drawInkReveal(time) {
    revealMaskCtx.setTransform(1, 0, 0, 1, 0, 0);
    revealMaskCtx.clearRect(0, 0, revealMask.width, revealMask.height);
    revealMaskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    revealMaskCtx.fillStyle = "#fff";
    zones.forEach(zone => {
      const raw = reduced.matches ? 1 : Math.max(0, Math.min(1, (time - zone.started) / 1180));
      if (raw <= 0) return;
      const progress = 1 - Math.pow(1 - raw, 3);
      const radius = Math.min(portraitBounds.width, portraitBounds.height) * rippleRadiusRatio * progress;
      if (radius <= .5) return;
      const x = portraitBounds.x + portraitBounds.width * zone.slot[0];
      const y = portraitBounds.y + portraitBounds.height * zone.slot[1];
      const pulse = Math.sin(Math.PI * raw);

      revealMaskCtx.save();
      revealMaskCtx.filter = `blur(${Math.max(3, radius * .035)}px)`;
      revealMaskCtx.globalAlpha = .55 + raw * .24;
      inkBlobPath(revealMaskCtx, x, y, radius, zone.seed, 1.025);
      revealMaskCtx.fill();
      revealMaskCtx.restore();

      revealMaskCtx.globalAlpha = .94;
      inkBlobPath(revealMaskCtx, x, y, radius, zone.seed, .93);
      revealMaskCtx.fill();
      inkDroplets(revealMaskCtx, x, y, radius, zone.seed, .55 + pulse * .45);
    });
    revealMaskCtx.globalAlpha = 1;
    revealMaskCtx.filter = "none";

    photoLayerCtx.setTransform(1, 0, 0, 1, 0, 0);
    photoLayerCtx.clearRect(0, 0, photoLayer.width, photoLayer.height);
    if (!photographReady || !zones.length) return;
    drawPhotograph(photoLayerCtx);
    photoLayerCtx.globalCompositeOperation = "destination-in";
    photoLayerCtx.drawImage(revealMask, 0, 0);
    photoLayerCtx.globalCompositeOperation = "source-over";
  }

  function draw(time) {
    cancelAnimationFrame(frame);
    frame = 0;
    const activeMask = distortedMask(time);
    const finalRaw = finalStarted ? (reduced.matches ? 1 : Math.max(0, Math.min(1, (time - finalStarted) / 1800))) : 0;
    const finalMix = finalRaw * finalRaw * (3 - 2 * finalRaw);
    const completionRaw = completionStarted ? (reduced.matches ? 1 : Math.max(0, Math.min(1, (time - completionStarted - 420) / 1450))) : 0;
    const completionMix = completionRaw * completionRaw * (3 - 2 * completionRaw);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = .9 * (1 - finalMix) * (1 - completionMix);
    ctx.drawImage(activeMask, 0, 0);
    ctx.globalAlpha = 1;

    let animating = (finalStarted > 0 && finalRaw < 1)
      || (completionStarted > 0 && completionRaw < 1)
      || zones.some(zone => time - zone.started < 1180);

    drawInkReveal(time);
    if (photographReady && zones.length) {
      ctx.globalAlpha = 1 - finalMix;
      ctx.drawImage(photoLayer, 0, 0);
      ctx.globalAlpha = 1;
    }

    if (photographReady && completionMix > 0 && finalMix < 1) {
      ctx.globalAlpha = completionMix * (1 - finalMix);
      drawPhotograph(ctx);
      ctx.globalAlpha = 1;
    }

    if (photographReady && finalMix > 0) {
      ctx.globalAlpha = finalMix;
      drawPhotograph(ctx);
      ctx.globalAlpha = 1;
      stage.dataset.finalReveal = finalRaw >= 1 ? "complete" : "transitioning";
    }
    if (animating) frame = requestAnimationFrame(draw);
  }

  function score([r,g,b,a = 1]) {
    const max = Math.max(r,g,b) / 255;
    const min = Math.min(r,g,b) / 255;
    return (max - min) * (1 - Math.abs((max + min) / 2 - .5)) * a;
  }

  function tune([red,green,blue]) {
    let r = red / 255, g = green / 255, b = blue / 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b), delta = max - min;
    let h = 0, s = 0, l = (max + min) / 2;
    if (delta) {
      s = delta / (1 - Math.abs(2 * l - 1));
      if (max === r) h = 60 * (((g - b) / delta) % 6);
      else if (max === g) h = 60 * ((b - r) / delta + 2);
      else h = 60 * ((r - g) / delta + 4);
    }
    if (h < 0) h += 360;
    s = Math.max(.72, Math.min(.92, s));
    l = Math.max(.42, Math.min(.58, l));
    return 'hsl(' + Math.round(h) + ' ' + Math.round(s * 100) + '% ' + Math.round(l * 100) + '%)';
  }

  function distinctColour(colour) {
    const match = colour.match(/hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)/i);
    if (!match) return colour;
    let hue = Number(match[1]) % 360;
    const saturation = Math.max(72, Number(match[2]));
    const lightness = Math.max(42, Math.min(58, Number(match[3])));
    const minimumGap = usedHues.length < cards.length ? 38 : 24;
    const distance = (a,b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
    for (let attempt = 0; attempt < 12; attempt += 1) {
      if (usedHues.every(previous => distance(previous, hue) >= minimumGap)) break;
      hue = (hue + 137.508) % 360;
    }
    usedHues.push(hue);
    return 'hsl(' + Math.round(hue) + ' ' + Math.round(saturation) + '% ' + Math.round(lightness) + '%)';
  }

  async function imageColour(image) {
    try {
      if (!image.complete) await image.decode();
      const sample = document.createElement("canvas");
      sample.width = sample.height = 32;
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      sampleCtx.drawImage(image, 0, 0, 32, 32);
      const data = sampleCtx.getImageData(0, 0, 32, 32).data;
      let r = 0, g = 0, b = 0, total = 0;
      for (let i = 0; i < data.length; i += 4) {
        const pixel = [data[i], data[i+1], data[i+2], data[i+3] / 255];
        const weight = score(pixel);
        if (weight < .035) continue;
        r += pixel[0] * weight; g += pixel[1] * weight; b += pixel[2] * weight; total += weight;
      }
      if (total) return tune([r / total, g / total, b / total]);
    } catch (error) {
      console.debug("Image colour sampling unavailable", error);
    }
    return "";
  }

  async function projectColour(card) {
    const visual = card.querySelector(".project-visual") || card;
    const image = visual.matches("img") ? visual : visual.querySelector("img");
    const sampled = image ? await imageColour(image) : "";
    if (sampled) return sampled;
    const coloursFromNodes = nodes => {
      const candidates = [];
      nodes.forEach(node => {
      const style = getComputedStyle(node);
      [style.backgroundColor, style.backgroundImage, style.color, style.borderTopColor].forEach(value => {
        (value.match(/rgba?\([^)]+\)/g) || []).forEach(token => {
          const parts = token.match(/[\d.]+/g)?.map(Number) || [];
          if (parts.length >= 3) candidates.push([parts[0], parts[1], parts[2], parts[3] ?? 1]);
        });
      });
      });
      candidates.sort((a,b) => score(b) - score(a));
      return candidates;
    };
    const visualColours = coloursFromNodes(visual ? [visual] : []);
    if (visualColours.length && score(visualColours[0]) > .02) return tune(visualColours[0]);
    const detailColours = coloursFromNodes(Array.from(visual?.querySelectorAll("*") || []).slice(0, 24));
    if (detailColours.length && score(detailColours[0]) > .02) return tune(detailColours[0]);
    let hash = 0;
    for (const char of card.textContent) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return 'hsl(' + (hash % 360) + ' 58% 44%)';
  }

  async function transmit(card, index) {
    if (!card || committed.has(index)) return;
    committed.add(index);
    const colour = distinctColour(await projectColour(card));
    const started = performance.now();
    zones.push({ slot: slots[index % slots.length], colour, started, seed: index + 1 });
    stage.dataset.colourZones = String(zones.length);
    stage.dataset.rippleRadius = "31%";
    stage.dataset.asciiDistortion = "radial-wave";
    const completedProjects = Array.from(committed).filter(value => value < cards.length).length;
    if (completedProjects >= cards.length && !completionStarted) completionStarted = started;
    stage.dataset.photoCoverage = completedProjects >= cards.length ? "complete" : "partial";
    stage.style.setProperty("--portrait-theme", colour);
    card.style.setProperty("--card-theme", colour);
    card.classList.add("is-theme-active");
    draw(performance.now());
  }

  cards.forEach((card,index) => card.addEventListener("click", () => transmit(card,index)));
  artworks.forEach((artwork,index) => {
    artwork.addEventListener("click", () => transmit(artwork, cards.length + index));
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const index = cards.indexOf(entry.target);
    if (index >= 0) transmit(entry.target,index);
  }), { threshold: .46 });
  cards.forEach(card => observer.observe(card));
  addEventListener("portrait:project", event => transmit(event.detail?.card,event.detail?.index));
  addEventListener("portrait:artwork", event => transmit(event.detail?.artwork,event.detail?.index));

  const playground = document.querySelector("#playground");
  if (playground && artworks.length) {
    const artworkObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) transmit(artworks[0], cards.length);
    }), { threshold: .46 });
    artworkObserver.observe(playground);
  }

  function startFinalReveal() {
    if (finalStarted) return;
    finalStarted = performance.now();
    stage.dataset.finalReveal = "transitioning";
    draw(finalStarted);
  }

  function resetFinalReveal() {
    if (!finalStarted) return;
    finalStarted = 0;
    delete stage.dataset.finalReveal;
    draw(performance.now());
  }

  photograph.onload = () => {
    photographReady = true;
    stage.dataset.photographReady = "true";
    draw(performance.now());
  };
  photograph.src = "photo.jpg";

  const finalRevealSection = document.querySelector("#open-models");
  if (finalRevealSection) {
    const finalObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) startFinalReveal();
      else if (entry.boundingClientRect.top > 0) resetFinalReveal();
    }), { threshold: .32 });
    finalObserver.observe(finalRevealSection);
  }
  addEventListener("portrait:final", startFinalReveal);
  addEventListener("portrait:source-ready", resize);
  new ResizeObserver(resize).observe(stage);
  reduced.addEventListener?.("change", () => draw(performance.now()));
  requestAnimationFrame(resize);
})();

// Keep the browser's native hash navigation; add a small toast for copied email on supported devices.
document.querySelectorAll('a[href="mailto:zx339@cantab.ac.uk"]').forEach(link => {
  link.addEventListener("contextmenu", () => showToast("Email: zx339@cantab.ac.uk"));
});

// Printing is a document view rather than a viewport snapshot. Make every
// project image available before the browser lays out the sequential PDF.
addEventListener("beforeprint", () => {
  document.querySelectorAll("img[loading='lazy']").forEach(image => {
    image.loading = "eager";
  });
});


