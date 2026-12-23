/**
 * Entry point — imports styles and initialises every module.
 */
import './style.css';

import { initNavbar } from './components/navbar.js';
import { initFooter } from './components/footer.js';
import { initParticles } from './components/particles.js';
import { initSakura } from './components/sakura.js';
import { initCursor } from './components/cursor.js';

import { initHero } from './sections/hero.js';
import { initAbout } from './sections/about.js';
import { initProjects } from './sections/projects.js';
import { initServices } from './sections/services.js';
import { initPricing } from './sections/pricing.js';
import { initReviews } from './sections/reviews.js';
import { initFaq } from './sections/faq.js';
import { initContact } from './sections/contact.js';

import { initAnimations, initSmoothScroll, initScrollChoreography } from './utils/animations.js';
import { initPixelEngine, firePixelWave } from './utils/pixelEngine.js';
import { initPerfMode } from './utils/perfMode.js';
import { animateCounters } from './utils/counter.js';
import { initMusicPlayer } from './components/musicPlayer.js';

// Force manual scroll restoration so browsers never load offset/scrolled down
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// --- Preloader Logic (ByJosh 0->100%, Haimiya Emerges Walking at 100%, Then Curtain Opens) ---
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const text = document.getElementById('preloader-text');

  if (!preloader || !bar || !text) return;

  const startTime = performance.now();
  const MIN_RAMP_MS = 700;
  const HOLD_AT_100_MS = 1450; // Time for Haimiya to appear & walk at 100% before curtain lifts
  let progress = 0;
  let isFinishing = false;

  const setProgressUI = (val) => {
    const clamped = Math.max(0, Math.min(100, val));
    bar.style.width = `${clamped}%`;
    text.innerText = `${Math.floor(clamped)}%`;
  };

  setProgressUI(0);

  const fakeLoader = setInterval(() => {
    progress += 11 + Math.random() * 12;
    if (progress > 92) progress = 92;
    setProgressUI(progress);
  }, 95);

  const finishLoading = () => {
    if (isFinishing) return;
    isFinishing = true;
    const elapsed = performance.now() - startTime;
    const waitMore = Math.max(0, MIN_RAMP_MS - elapsed);

    setTimeout(() => {
      clearInterval(fakeLoader);
      setProgressUI(100);
      // Trigger Haimiya walking entrance right at 100%!
      preloader.classList.add('is-complete');

      setTimeout(() => {
        firePixelWave(() => {
          preloader.classList.add('fade-out');
          document.body.classList.add('loaded');
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

          // Completely unload hidden preloader walker decoder after fade-out to free CPU!
          setTimeout(() => {
            const walkerImg = preloader.querySelector('img');
            if (walkerImg) walkerImg.removeAttribute('src');
            preloader.style.display = 'none';
          }, 420);

          // Start intersection animations, scroll choreography, and counters
          initAnimations();
          initScrollChoreography();
          animateCounters();
        }, 620);
      }, HOLD_AT_100_MS);
    }, waitMore);
  };

  if (document.readyState === 'complete') {
    finishLoading();
  } else {
    window.addEventListener('load', finishLoading, { once: true });
  }

  setTimeout(() => {
    if (!isFinishing) {
      finishLoading();
    }
  }, 2200);
}

window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  initPerfMode();
  initPreloader();
  // 5 — Prevent Image Theft
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.project-card') || e.target.closest('.lightbox')) {
      e.preventDefault();
    }
  });
  
  // 1 — Components
  initPixelEngine();
  initNavbar();
  initFooter();
  initParticles();
  initSakura();
  initCursor();
  initMusicPlayer();

  // 2 — Sections (order matters for DOM population)
  initHero();
  initAbout();
  initProjects();
  initServices();
  initPricing();
  initReviews();
  initFaq();
  initContact();

  // 3 — Modals & URL Listeners (loaded on demand to keep initial load lightweight)
  const search = window.location.search;
  const hash = window.location.hash;

  if (search.includes('review') || hash.includes('review')) {
    import('./components/reviewModal.js').then((m) => m.initReviewModal());
  }

  if (search.includes('admin') || hash.includes('admin')) {
    import('./components/adminModal.js').then((m) => m.initAdminModal());
  } else {
    let adminLoading = false;
    const loadAdmin = () => {
      if (adminLoading) return;
      adminLoading = true;
      import('./components/adminModal.js').then((m) => {
        m.initAdminModal();
        m.openAdminModal();
      }).catch((e) => {
        adminLoading = false;
        console.error('Failed to load admin modal:', e);
      });
    };
    document.getElementById('footer-admin-trigger')?.addEventListener('click', (e) => {
      e.preventDefault();
      loadAdmin();
    });
    window.addEventListener('keydown', (e) => {
      if ((e.altKey && (e.key === 'a' || e.key === 'A')) || (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a'))) {
        e.preventDefault();
        loadAdmin();
      }
    });
    window.addEventListener('popstate', () => {
      if (window.location.search.includes('admin') || window.location.hash.includes('admin')) {
        loadAdmin();
      }
    });
  }

  // 4 — Utilities
  initSmoothScroll();
});
