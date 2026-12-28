// Coming soon page
/* ============================================================
       UTILITIES
       ============================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");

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
       REVEAL ON LOAD
       ============================================================ */
(function reveal() {
  const els = $$(".reveal");
  if (!els.length) return;

  if (prefersReduced) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }

  requestAnimationFrame(() => {
    els.forEach((el) => el.classList.add("in"));
  });
})();

/* ============================================================
       PROGRESS BAR
       ============================================================ */
(function progress() {
  const bar = $("#progressBar");
  if (!bar) return;
  const target = bar.dataset.fill || 0;

  if (prefersReduced) {
    bar.style.width = target + "%";
    return;
  }

  setTimeout(() => {
    bar.style.width = target + "%";
  }, 500);
})();

/* ============================================================
       ANIMATED STATUS DOT — subtle "working" pulse
       ============================================================ */
(function statusPulse() {
  if (prefersReduced) return;
  const value = $(".status-row__value");
  if (!value) return;

  let on = true;
  setInterval(() => {
    on = !on;
    value.style.opacity = on ? "1" : ".55";
  }, 1200);
})();
