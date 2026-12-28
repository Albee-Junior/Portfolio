/* ============================================================
     UTILITIES
     ============================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");

function animateOnView(el, cb, duration = 1200) {
  if (!el) return;
  if (prefersReduced) {
    cb(1);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        (function tick(now) {
          const t = clamp((now - start) / duration, 0, 1);
          cb(t);
          if (t < 1) requestAnimationFrame(tick);
        })(performance.now());
      });
    },
    { threshold: 0.25 },
  );

  io.observe(el);
}

/* ============================================================
     THEME TOGGLE
     ============================================================ */
(function themeToggle() {
  const root = document.documentElement;
  const btn = $("#themeToggle");
  const stored = localStorage.getItem("theme");
  const prefersLight = window.matchMedia(
    "(prefers-color-scheme: light)",
  ).matches;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  if (stored) {
    setTheme(stored);
  } else {
    setTheme(prefersLight ? "light" : "dark");
  }

  btn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
})();

/* ============================================================
     1. NAVIGATION
     ============================================================ */
(function navigation() {
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const links = $("#navLinks");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("nav--open");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-locked", open);
  });

  $$("a", links).forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("nav--open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("nav--open")) {
      nav.classList.remove("nav--open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
    }
  });
})();

/* ============================================================
     2. SCROLL REVEAL
     ============================================================ */
(function reveal() {
  const els = $$(".reveal");
  if (!els.length) return;

  if (prefersReduced) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -50px 0px" },
  );

  els.forEach((el) => io.observe(el));
})();

/* ============================================================
     3. COUNTERS
     ============================================================ */
(function counters() {
  $$("[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);

    animateOnView(
      el,
      (t) => {
        const value = target * easeOutExpo(t);
        el.textContent =
          prefix +
          value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) +
          suffix;
      },
      1600,
    );
  });
})();

/* ============================================================
     4. HERO — 3D SKILL SPHERE
     ============================================================ */
(function skillSphere() {
  const canvas = $("#skillSphere");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const SKILLS = [
    { name: "JavaScript", status: "core" },
    { name: "TypeScript", status: "core" },
    { name: "React", status: "core" },
    { name: "Node.js", status: "core" },
    { name: "HTML", status: "core" },
    { name: "CSS", status: "core" },
    { name: "Tailwind CSS", status: "core" },
    { name: "Express", status: "learning" },
    { name: "REST API", status: "learning" },
    { name: "SQL", status: "learning" },
    { name: "PostgreSQL", status: "learning" },
    { name: "Git", status: "learning" },
    { name: "GitHub", status: "learning" },
    { name: "DSA", status: "learning" },
    { name: "Docker", status: "learning" },
  ];

  const POINTS = (function build() {
    const pts = [];
    const n = SKILLS.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      pts.push({
        x: Math.cos(theta) * radius,
        y: y,
        z: Math.sin(theta) * radius,
      });
    }
    return pts;
  })();

  let W = 0,
    H = 0,
    DPR = 1;
  let visible = true;
  let rafId = null;
  let px = 0,
    py = 0;
  let tpx = 0,
    tpy = 0;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function draw(now) {
    if (!visible) return;

    ctx.clearRect(0, 0, W, H);

    const time = now;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const R = Math.min(W, H) * 0.4;
    const FOV = 900;

    px += (tpx - px) * 0.06;
    py += (tpy - py) * 0.06;

    const rotY = time * 0.00022 + px * 0.6;
    const rotX = 0.2 + Math.sin(time * 0.00013) * 0.22 + py * 0.45;

    const cosY = Math.cos(rotY),
      sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX),
      sinX = Math.sin(rotX);

    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
    if (isLight) {
      glow.addColorStop(0, "rgba(59, 107, 255, 0.14)");
      glow.addColorStop(0.5, "rgba(15, 185, 128, 0.08)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else {
      glow.addColorStop(0, "rgba(91, 140, 255, 0.16)");
      glow.addColorStop(0.5, "rgba(61, 255, 176, 0.07)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    }
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, cy, R * 0.98, R * 0.28, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isLight
      ? "rgba(0, 0, 0, 0.08)"
      : "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const items = POINTS.map((p, i) => {
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y1 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const persp = FOV / (FOV + z2 * R);

      return {
        x: cx + x1 * R * persp,
        y: cy + y1 * R * persp,
        z: z2,
        s: persp,
        skill: SKILLS[i],
      };
    });

    items.sort((a, b) => a.z - b.z);

    const base = Math.min(W, H) * 0.048;

    items.forEach((it) => {
      const t = (it.z + 1) * 0.5;
      const alpha = 0.16 + t * 0.84;
      const size = base * it.s * (0.85 + t * 0.38);

      let rgb;
      if (it.skill.status === "core") {
        rgb = isLight ? "59, 107, 255" : "91, 140, 255";
      } else {
        rgb = isLight ? "15, 185, 128" : "61, 255, 176";
      }

      ctx.font = `600 ${size.toFixed(1)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;

      if (t > 0.68) {
        ctx.shadowColor = `rgba(${rgb},0.85)`;
        ctx.shadowBlur = 18 * t;
      }
      ctx.fillText(it.skill.name, it.x, it.y);
      ctx.shadowBlur = 0;
    });

    rafId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", () => {
    cancelAnimationFrame(rafId);
    resize();
    rafId = requestAnimationFrame(draw);
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(rafId);
        }
      });
    },
    { threshold: 0.02 },
  );
  io.observe(canvas);

  window.addEventListener(
    "pointermove",
    (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width;
      const my = (e.clientY - rect.top) / rect.height;
      tpx = (mx - 0.5) * 1.2;
      tpy = (my - 0.5) * 1.2;
    },
    { passive: true },
  );

  rafId = requestAnimationFrame(draw);
})();

/* ============================================================
     5. TERMINAL TYPING
     ============================================================ */
(function terminalTyping() {
  const container = $("#terminalLines");
  if (!container) return;

  const LINES = [
    { t: "const albert: Developer = {", c: "kw" },
    { t: "  age: 20,", c: "plain" },
    { t: "  role: 'fullstack developer (in progress)',", c: "str" },
    {
      t: "  knows: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js'],",
      c: "str",
    },
    {
      t: "  learning: ['Express', 'REST', 'SQL', 'PostgreSQL', 'Docker', 'DSA'],",
      c: "str",
    },
    { t: "};", c: "kw" },
    { t: "", c: "plain" },
    { t: "albert.buildEveryDay();", c: "kw" },
  ];

  if (prefersReduced) {
    container.innerHTML = LINES.map(
      (l) => `<div class="tl tl--${l.c}">${escapeHtml(l.t)}</div>`,
    ).join("");
    return;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const caret = document.createElement("span");
  caret.className = "caret";
  caret.setAttribute("aria-hidden", "true");

  let li = 0;
  let ci = 0;
  let currentSpan = null;

  function step() {
    if (li >= LINES.length) {
      caret.remove();
      return;
    }

    const line = LINES[li];

    if (!currentSpan) {
      const lineEl = document.createElement("div");
      lineEl.className = "tl tl--" + line.c;

      currentSpan = document.createElement("span");
      lineEl.appendChild(currentSpan);
      lineEl.appendChild(caret);

      container.appendChild(lineEl);
    }

    if (ci < line.t.length) {
      currentSpan.textContent += line.t.charAt(ci);
      ci++;
      setTimeout(step, 14 + Math.random() * 26);
    } else {
      currentSpan = null;
      li++;
      ci = 0;
      setTimeout(step, 170);
    }
  }

  step();
})();

/* ============================================================
     6. SKILL BARS
     ============================================================ */
(function skillBars() {
  const section = $("#skills");
  const fills = $$(".skill__fill");
  const floats = $$(".about__float-bar span");
  if (!section || !fills.length) return;

  function run() {
    fills.forEach((f, i) => {
      setTimeout(() => {
        f.style.width = (f.dataset.level || 0) + "%";
      }, i * 65);
    });
    floats.forEach((f) => {
      f.style.width = (f.dataset.fill || 0) + "%";
    });
  }

  if (prefersReduced) {
    run();
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      });
    },
    { threshold: 0.18 },
  );

  io.observe(section);
})();

/* ============================================================
     7. PRACTICE LOG GRID
     ============================================================ */
(function practiceLog() {
  const grid = $("#logGrid");
  if (!grid) return;

  const WEEKS = 12;
  const DAYS = 7;

  for (let w = 0; w < WEEKS; w++) {
    for (let d = 0; d < DAYS; d++) {
      const i = w * DAYS + d;
      const base = w / WEEKS;
      let v = Math.sin(i * 1.7) * 0.5 + 0.5;
      v = v * (0.35 + base * 1.0) + base * 0.25;
      v = Math.min(1, v);

      let level = v < 0.22 ? 0 : v < 0.42 ? 1 : v < 0.62 ? 2 : v < 0.82 ? 3 : 4;

      if (d === 0 || d === 6) level = Math.max(0, level - 2);
      if (w === 0) level = Math.min(level, 2);

      const cell = document.createElement("span");
      cell.className = "log__cell";
      cell.dataset.level = level;
      cell.style.transitionDelay = i * 7 + "ms";
      cell.title = `Week ${w + 1} · day ${d + 1}`;
      grid.appendChild(cell);
    }
  }

  if (prefersReduced) {
    grid.classList.add("in");
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        grid.classList.add("in");
        io.disconnect();
      });
    },
    { threshold: 0.2 },
  );

  io.observe(grid);
})();

/* ============================================================
     8. CONTACT FORM
     ============================================================ */
(function contactForm() {
  const form = $("#contactForm");
  if (!form) return;

  const name = $("#cfName");
  const email = $("#cfEmail");
  const msg = $("#cfMsg");

  const errName = $("#errName");
  const errEmail = $("#errEmail");
  const errMsg = $("#errMsg");
  const success = $("#cfSuccess");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setErr(input, errEl, show) {
    input.classList.toggle("invalid", show);
    errEl.classList.toggle("show", show);
  }

  [name, email, msg].forEach((input, i) => {
    input.addEventListener("input", () => {
      if (!input.classList.contains("invalid")) return;
      const errEl = [errName, errEmail, errMsg][i];
      setErr(input, errEl, false);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameOk = name.value.trim().length >= 2;
    const emailOk = emailPattern.test(email.value.trim());
    const msgOk = msg.value.trim().length >= 10;

    setErr(name, errName, !nameOk);
    setErr(email, errEmail, !emailOk);
    setErr(msg, errMsg, !msgOk);

    if (!nameOk || !emailOk || !msgOk) {
      if (!nameOk) name.focus();
      else if (!emailOk) email.focus();
      else msg.focus();
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;

    btn.disabled = true;
    btn.textContent = "Sending…";

    /* Open default mail client with prefilled subject/body */
    const subject = encodeURIComponent(
      `Portfolio contact from ${name.value.trim()}`,
    );
    const body = encodeURIComponent(
      `${msg.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`,
    );
    window.location.href = `mailto:albertamedzi646@email.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = original;
      form.reset();
      success.classList.add("show");
      setTimeout(() => success.classList.remove("show"), 6000);
    }, 900);
  });
})();

/* ============================================================
     9. TICKER — duplicate content
     ============================================================ */
(function ticker() {
  const track = $("#tickerTrack");
  if (!track) return;
  const original = track.innerHTML;
  track.innerHTML = original + original;
})();

/* ============================================================
     10. SMOOTH ANCHOR FALLBACK
     ============================================================ */
(function smoothAnchors() {
  if ("scrollBehavior" in document.documentElement.style) return;

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();
