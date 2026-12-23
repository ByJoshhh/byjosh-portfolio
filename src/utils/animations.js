/**
 * Intersection Observer animations, Offscreen Animation Governor, & 60fps Scroll Choreography.
 * - Zero global MutationObserver overhead
 * - Automatic pausing of offscreen CSS loops & offscreen multi-frame animated WebPs on low-end CPUs
 * - Integer-snapped mountain parallax & batched DOM reads -> DOM writes (zero layout thrashing)
 */

export let scrollObserver;

const REVEAL_SELECTOR =
  '.fade-up, .fade-in, .scale-in, .stagger-children, .card-spawn, .decode-text, .reveal-unfold, .reveal-slide-left, .reveal-slide-right, .walker-enter';

const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export function initAnimations() {
  scrollObserver = new IntersectionObserver(
    (entries) => {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
  );

  observeElements(document);
  initOffscreenAnimationGovernor();
}

export function observeElements(root = document) {
  if (!scrollObserver) return;
  const vh = window.innerHeight || 800;
  root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.classList.contains('visible')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      scrollObserver.observe(el);
    }
  });
}

/**
 * Pauses offscreen continuous CSS animations (#hero-opener, .marquee-wrap)
 * AND unloads/restores heavy offscreen animated WebPs (291-frame remielle, 97-frame senpai-mio, etc.)
 * when far outside the viewport so low-end CPUs never decode 7 animated WebPs simultaneously!
 */
function initOffscreenAnimationGovernor() {
  // 1. Pause continuous CSS keyframe containers when offscreen
  const cssTargets = document.querySelectorAll('#hero-opener, .marquee-wrap');
  if (cssTargets.length) {
    const cssGov = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const e = entries[i];
          e.target.classList.toggle('is-offscreen', !e.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );
    cssTargets.forEach((el) => cssGov.observe(el));
  }

  // 2. Gate multi-frame animated WebP decoders outside viewport + 280px margin
  const animImgs = document.querySelectorAll('img[src*=".anim.webp"]');
  if (animImgs.length) {
    animImgs.forEach((img) => {
      if (!img.dataset.animSrc) {
        img.dataset.animSrc = img.getAttribute('src');
      }
    });

    const imgGov = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const e = entries[i];
          const img = e.target;
          const realSrc = img.dataset.animSrc;
          if (!realSrc) continue;
          if (e.isIntersecting) {
            if (img.getAttribute('src') !== realSrc) {
              img.setAttribute('src', realSrc);
            }
          } else if (img.getAttribute('src') !== TRANSPARENT_PIXEL) {
            img.setAttribute('src', TRANSPARENT_PIXEL);
          }
        }
      },
      { rootMargin: '320px 0px' }
    );

    animImgs.forEach((img) => imgGov.observe(img));
  }
}

export function initScrollChoreography() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  const opener = document.getElementById('hero-opener');
  const centerEl = opener?.querySelector('.hero-opener__center') || null;
  const mtnLayers = opener
    ? Array.from(opener.querySelectorAll('.jp-mtn-layer[data-mtn-speed]')).map((el) => ({
        el,
        speed: parseFloat(el.getAttribute('data-mtn-speed') || '0')
      }))
    : [];
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const railItems = Array.from(document.querySelectorAll('#pixel-rail .pixel-rail__item'));

  const updateScrollMotion = () => {
    ticking = false;
    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY || 0;
    const docH = document.documentElement.scrollHeight;
    const isLite = document.documentElement.dataset.perf === 'lite';

    // ── PHASE 1: BATCH ALL DOM READS FIRST ──
    let openerP = 1;
    let openerVisible = false;
    if (opener) {
      const rect = opener.getBoundingClientRect();
      openerVisible = rect.bottom > -80;
      if (openerVisible) {
        const travel = Math.max(1, opener.offsetHeight - vh * 0.45);
        openerP = Math.min(1, Math.max(0, -rect.top / travel));
      }
    }

    let activeId = 'hero';
    if (railItems.length) {
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= vh * 0.45) {
          activeId = sections[i].id;
        }
      }
      if (vh + scrollY >= docH - 48) activeId = 'contact';
    }

    const parallaxUpdates = [];
    const pxDriftUpdates = [];
    if (!isLite) {
      const pNodes = document.querySelectorAll('[data-parallax]');
      for (let i = 0; i < pNodes.length; i++) {
        const el = pNodes[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const speed = parseFloat(el.getAttribute('data-parallax') || '0');
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        parallaxUpdates.push([el, `${Math.round(centerOffset * speed)}px`]);
      }

      const dNodes = document.querySelectorAll('[data-px-drift]');
      for (let i = 0; i < dNodes.length; i++) {
        const el = dNodes[i];
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const dir = parseFloat(el.dataset.pxDrift || '1');
        const norm = (r.top - vh * 0.5) / vh;
        pxDriftUpdates.push([el, Math.round(norm * 18 * dir)]);
      }
    }

    // ── PHASE 2: BATCH ALL DOM WRITES TOGETHER (Integer-snapped transforms = zero SVG re-rasterization!) ──
    if (opener && openerVisible) {
      opener._openerP = openerP;
      if (centerEl) {
        const liftY = Math.round(-openerP * 68);
        const scl = (1 - openerP * 0.14).toFixed(3);
        const op = Math.max(0, 1 - openerP * 0.92).toFixed(3);
        centerEl.style.transform = `translate3d(0, ${liftY}px, 0) scale(${scl})`;
        centerEl.style.opacity = op;
      }
      for (let i = 0; i < mtnLayers.length; i++) {
        const item = mtnLayers[i];
        const shiftY = Math.round(openerP * item.speed * 136);
        item.el.style.transform = `translate3d(0, ${shiftY}px, 0)`;
      }
    }

    for (let i = 0; i < railItems.length; i++) {
      const btn = railItems[i];
      btn.classList.toggle('is-active', btn.dataset.section === activeId);
    }

    for (let i = 0; i < parallaxUpdates.length; i++) {
      parallaxUpdates[i][0].style.setProperty('--parallax-y', parallaxUpdates[i][1]);
    }

    for (let i = 0; i < pxDriftUpdates.length; i++) {
      pxDriftUpdates[i][0].style.transform = `translate3d(0, ${pxDriftUpdates[i][1]}px, 0)`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollMotion);
      }
    },
    { passive: true }
  );

  updateScrollMotion();
}

export function initSmoothScroll() {
  const navbar = document.getElementById('navbar') || document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar__link[href^="#"]');
  const menuEl = document.querySelector('.navbar__menu');
  const toggleEl = document.getElementById('nav-toggle');

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const navH = navbar?.offsetHeight || 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      if (menuEl?.classList.contains('active')) {
        menuEl.classList.remove('active');
        toggleEl?.classList.remove('active');
      }
    });
  });

  const sections = [...document.querySelectorAll('section[id]')];
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    }
  );

  sections.forEach((s) => observer.observe(s));
}
