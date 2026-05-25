'use strict';
/* ═══════════════════════════════════════════════════════════════
   ZENTRAFOCUS — ANIMATIONS v2.0
   IntersectionObserver reveal · Stagger · Counter · Parallax-lite
   ═══════════════════════════════════════════════════════════════ */

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ── STAGGER CHILDREN ────────────────────────────────────────── */
function initStagger() {
  const groups = document.querySelectorAll('[data-stagger]');
  if (!groups.length) return;

  groups.forEach(group => {
    const delay = parseInt(group.dataset.staggerDelay || '80');
    const children = group.children;

    Array.from(children).forEach((child, i) => {
      child.classList.add('reveal');
      child.style.transitionDelay = `${i * delay}ms`;
    });
  });

  initReveal();
}

/* ── COUNTER ANIMATION ───────────────────────────────────────── */
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const startVal = 0;
  const isFloat = target % 1 !== 0;

  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startVal + (target - startVal) * eased;
    el.textContent = isFloat ? current.toFixed(1) : Math.round(current);
    if (progress < 1) requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.counter);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

/* ── HERO PARALLAX GLOW (subtle, GPU only) ───────────────────── */
function initHeroGlow() {
  const glow = document.querySelector('.hero__glow, .product-hero__glow');
  if (!glow) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        glow.style.transform = `translateX(-50%) translateY(${y * 0.15}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── INIT ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initStagger();
  initReveal();
  initCounters();
  initHeroGlow();
});
