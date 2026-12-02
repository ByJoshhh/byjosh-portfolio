import { getApprovedReviews } from '../utils/reviewsDB.js';
import { setupGlitchDecode, runGlitchOnElement } from '../utils/glitch.js';

const HERO_SLIDES = [
  {
    src: '/images/haimiya-walk.anim.webp',
    fallback: '/images/haimiya-walk.gif',
    alt: 'Haimiya Mio Anime Character',
    tagEn: 'STUDIO INTRO',
    tagEs: 'PRESENTACIÓN',
    fit: 'cover',
    ambient: 'radial-gradient(ellipse at 50% 50%, rgba(244, 114, 182, 0.22), rgba(9, 12, 21, 0.95))',
    duration: 6200, // Exactly 2 complete animation cycles (3.1s x 2)
    titleEn: 'Take total control of your <span class="text-gradient decode-text" data-text="design.">design.</span>',
    titleEs: 'Toma el control total de tu <span class="text-gradient decode-text" data-text="diseño.">diseño.</span>',
    subEn: 'ByJosh &bull; Graphic Designer &amp; GFX Artist &bull; Striking visuals for gaming, anime &amp; creators',
    subEs: 'ByJosh &bull; Diseñador Gráfico &amp; GFX Artist &bull; Visuales impactantes para gaming, anime y creadores'
  },
  {
    src: '/images/hero/Sunix-Thumbnail-TOP2.webp',
    fallback: '/images/GD%20thumbnails/Sunix-Thumbnail-TOP2.webp',
    alt: 'Sunix TOP 1 2016 Geometry Dash Artwork',
    tagEn: 'GD THUMBNAIL',
    tagEs: 'MINIATURA GD',
    fit: 'cover',
    ambient: 'radial-gradient(ellipse at 50% 50%, rgba(220, 38, 38, 0.22), rgba(9, 12, 21, 0.95))',
    duration: 5000,
    titleEn: 'Geometry Dash &bull; <span class="decode-text" data-text="Sunix TOP 1 2016">Sunix TOP 1 2016</span>',
    titleEs: 'Geometry Dash &bull; <span class="decode-text" data-text="Sunix TOP 1 2016">Sunix TOP 1 2016</span>',
    subEn: 'High-CTR thumbnail composition crafted for top recurring client Sunix',
    subEs: 'Miniatura de alto impacto diseñada para el cliente frecuente y estrella Sunix'
  },
  {
    src: '/images/hero/Sunix-Grief-THUMBNAIL.webp',
    fallback: '/images/GD%20thumbnails/Sunix-Grief-THUMBNAIL.webp',
    alt: 'Sunix Grief Geometry Dash Thumbnail',
    tagEn: 'EXTREME DEMON',
    tagEs: 'EXTREME DEMON',
    fit: 'cover',
    ambient: 'radial-gradient(ellipse at 50% 50%, rgba(239, 68, 68, 0.24), rgba(9, 12, 21, 0.95))',
    duration: 5000,
    titleEn: 'Grief &bull; <span class="decode-text" data-text="Sunix Attempts ????">Sunix Attempts ????</span>',
    titleEs: 'Grief &bull; <span class="decode-text" data-text="Sunix Attempts ????">Sunix Attempts ????</span>',
    subEn: 'Extreme demon thumbnail commission crafted for Sunix',
    subEs: 'Miniatura de extreme demon diseñada para Sunix'
  },
  {
    src: '/images/hero/The-Golden-Viipr.webp',
    fallback: '/images/GD%20thumbnails/The-Golden-Viipr.webp',
    alt: 'The Golden Viipr Geometry Dash Thumbnail',
    tagEn: 'GD THUMBNAIL',
    tagEs: 'MINIATURA GD',
    fit: 'cover',
    ambient: 'radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.2), rgba(9, 12, 21, 0.95))',
    duration: 5000,
    titleEn: 'The Golden &bull; <span class="decode-text" data-text="Viipr" style="white-space: nowrap">Viipr</span>',
    titleEs: 'The Golden &bull; <span class="decode-text" data-text="Viipr" style="white-space: nowrap">Viipr</span>',
    subEn: 'Legendary level thumbnail commission for Viipr',
    subEs: 'Miniatura de un nivel legendario para Viipr'
  },
  {
    src: '/images/hero/Necrum-HEADER.webp',
    fallback: '/images/Headers/Necrum-HEADER.webp',
    alt: 'Necrum Hell Paradise Header Design',
    tagEn: 'HEADER GFX',
    tagEs: 'DISEÑO HEADER',
    fit: 'header',
    ambient: 'radial-gradient(ellipse at 58% 50%, rgba(234, 88, 12, 0.22), rgba(18, 18, 24, 0.96))',
    duration: 5000,
    titleEn: 'Hell\'s Paradise &bull; <span class="decode-text" data-text="Necrum" style="white-space: nowrap">Necrum</span>',
    titleEs: 'Hell\'s Paradise &bull; <span class="decode-text" data-text="Necrum" style="white-space: nowrap">Necrum</span>',
    subEn: 'Header for Necrum // Gabimaru the Hollow',
    subEs: 'Header para Necrum // Gabimaru the Hollow'
  },
  {
    src: '/images/hero/Still-Home-G2-clean.webp',
    fallback: '/images/E-SPORTS/Still-Home-G2-clean.webp?v=2',
    alt: 'G2 Esports Still Home Artwork',
    tagEn: 'E-SPORTS GFX',
    tagEs: 'GRÁFICA ESPORTS',
    fit: 'cover',
    ambient: 'radial-gradient(ellipse at 50% 50%, rgba(234, 179, 8, 0.2), rgba(9, 12, 21, 0.95))',
    duration: 5000,
    titleEn: 'G2 Esports &bull; <span class="decode-text" data-text="Still Home Graphic">Still Home Graphic</span>',
    titleEs: 'G2 Esports &bull; <span class="decode-text" data-text="Gráfica Still Home">Gráfica Still Home</span>',
    subEn: 'Pro-tier competitive match and tournament visuals for esports organizations',
    subEs: 'Visuales competitivas de torneo diseñadas para organizaciones de esports'
  },
  {
    src: '/images/hero/violet-evergarden-header.webp',
    fallback: '/images/Headers/violet-evergarden-header.webp',
    alt: 'Violet Evergarden Anime Header',
    tagEn: 'ANIME HEADER',
    tagEs: 'HEADER ANIME',
    fit: 'header',
    ambient: 'radial-gradient(ellipse at 45% 50%, rgba(226, 206, 178, 0.22), rgba(15, 21, 34, 0.96))',
    duration: 5000,
    titleEn: 'Anime Aesthetics &bull; <span class="decode-text" data-text="Violet Evergarden">Violet Evergarden</span>',
    titleEs: 'Estética Anime &bull; <span class="decode-text" data-text="Violet Evergarden">Violet Evergarden</span>',
    subEn: 'Atmospheric depth of field, custom typography and master-class color grading',
    subEs: 'Profundidad de campo atmosférica, tipografía personalizada y color grading profesional'
  }
];

function padSlideNum(n) {
  return String(n).padStart(2, '0');
}

export function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const totalStr = padSlideNum(HERO_SLIDES.length);

  hero.innerHTML = `
    <div class="wooting-hero">
      <!-- Sculpted Asymmetric GFX Showcase Frame -->
      <div class="wooting-hero__card" id="wooting-hero-card">
        <span class="wooting-hero__corner wooting-hero__corner--tr" aria-hidden="true"></span>
        <span class="wooting-hero__corner wooting-hero__corner--bl" aria-hidden="true"></span>

        <!-- Card Top Studio Bar -->
        <div class="wooting-hero__top-bar fade-up">
          <div class="wooting-hero__brand-group">
            <div class="wooting-hero__brand-large" id="hero-brand-logo">
              By<span class="text-gradient decode-text" data-text="Josh.">Josh.</span>
            </div>
            <span class="wooting-hero__studio-divider" aria-hidden="true"></span>
            <span class="wooting-hero__slide-tag" id="hero-slide-tag">
              <span class="wooting-hero__slide-counter" id="hero-slide-counter">01 / ${totalStr}</span>
              <span class="lang-en" id="hero-tag-en">${HERO_SLIDES[0].tagEn}</span>
              <span class="lang-es" id="hero-tag-es">${HERO_SLIDES[0].tagEs}</span>
            </span>
          </div>

          <div class="wooting-hero__badge">
            <span class="wooting-hero__badge-dot"></span>
            <span class="lang-en">Available for Freelance</span>
            <span class="lang-es">Disponible para Freelance</span>
          </div>
        </div>

        <!-- Edge-to-Edge Recessed Artboard Viewport (Pre-mounted GPU Slide Stack) -->
        <div class="wooting-hero__stage fade-up" id="hero-stage">
          <div class="wooting-hero__img-container" id="hero-img-container">
            ${HERO_SLIDES.map((s, i) => `
              <div
                class="wooting-hero__slide ${i === 0 ? 'is-active' : ''} ${s.fit === 'header' ? 'wooting-hero__slide--header' : ''}"
                data-slide-index="${i}"
                style="--slide-ambient: ${s.ambient};"
                aria-hidden="${i === 0 ? 'false' : 'true'}"
              >
                <img
                  src="${s.src}"
                  alt="${s.alt}"
                  class="wooting-hero__main-img"
                  width="1440"
                  height="810"
                  ${i === 0 ? 'fetchpriority="high"' : 'loading="eager"'}
                  decoding="async"
                  onerror="if(this.src.indexOf('${s.fallback}')===-1){this.src='${s.fallback}';}"
                />
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Split Editorial Studio Footer: Copy on Left, Actions + Tab Controls on Right -->
        <div class="wooting-hero__footer fade-up">
          <div class="wooting-hero__content" id="hero-copy">
            <h1 class="wooting-hero__title" id="hero-title">
              <span class="lang-en" id="hero-title-en">${HERO_SLIDES[0].titleEn}</span>
              <span class="lang-es" id="hero-title-es">${HERO_SLIDES[0].titleEs}</span>
            </h1>

            <p class="wooting-hero__subtitle" id="hero-subtitle">
              <span class="lang-en" id="hero-sub-en">${HERO_SLIDES[0].subEn}</span>
              <span class="lang-es" id="hero-sub-es">${HERO_SLIDES[0].subEs}</span>
            </p>
          </div>

          <div class="wooting-hero__dock">
            <div class="wooting-hero__actions">
              <button onclick="document.getElementById('projects').scrollIntoView({behavior: 'smooth'})" class="btn btn--primary btn--wooting" id="cta-work">
                <span class="lang-en">View My Work</span><span class="lang-es">Ver Mi Trabajo</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
              <button onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})" class="btn btn--outline btn--wooting" id="cta-contact">
                <span class="lang-en">Get in Touch</span><span class="lang-es">Contáctame</span>
              </button>
            </div>

            <div class="wooting-hero__controls" role="tablist" aria-label="Showcase slides">
              <button class="wooting-hero__arrow" id="hero-prev" aria-label="Previous Slide">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <div class="wooting-hero__dots" id="hero-dots">
                ${HERO_SLIDES.map((_, i) => `
                  <button class="wooting-hero__dot ${i === 0 ? 'active' : ''}" data-index="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-label="Slide ${i + 1}"></button>
                `).join('')}
              </div>
              <button class="wooting-hero__arrow" id="hero-next" aria-label="Next Slide">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Metrics Row (Discreet & Airy Outside the Card) -->
      <div class="subhero-metrics fade-up">
        <div class="subhero-metric-item">
          <span class="subhero-metric-num">3.5+</span>
          <span class="subhero-metric-lbl"><span class="lang-en">Years Experience</span><span class="lang-es">Años Experiencia</span></span>
        </div>
        <div class="subhero-metric-divider"></div>
        <div class="subhero-metric-item">
          <span class="subhero-metric-num">140+</span>
          <span class="subhero-metric-lbl"><span class="lang-en">Projects Completed</span><span class="lang-es">Proyectos Completados</span></span>
        </div>
        <div class="subhero-metric-divider"></div>
        <div class="subhero-metric-item">
          <span class="subhero-metric-num">5.0 ★</span>
          <span class="subhero-metric-lbl"><span class="lang-en">Client Rating</span><span class="lang-es">Calificación</span></span>
        </div>
      </div>

      <!-- Frequent / Recent Clients Strip -->
      <div class="wooting-community fade-up">
        <div class="wooting-community__label">
          <span class="lang-en">Frequent &amp; Recent Clients</span>
          <span class="lang-es">Clientes Frecuentes y Recientes</span>
        </div>

        <div class="wooting-community__badge-group" id="wooting-client-badges">
          <!-- Sunix prominent VIP emphasis (Josh's frequent client & GD Legend prodigy) -->
          <div class="wooting-client-pill wooting-client-pill--vip">
            <span class="wooting-client-pill__name">
              Sunix <span class="wooting-client-pill__tag-vip"><span class="lang-en">(Legend GD Player)</span><span class="lang-es">(Leyenda GD)</span></span>
            </span>
          </div>

          <!-- Necrum: Top / Best Client highlight -->
          <div class="wooting-client-pill wooting-client-pill--vip">
            <span class="wooting-client-pill__name">
              Necrum <span class="wooting-client-pill__tag-vip"><span class="lang-en">(Top Client)</span><span class="lang-es">(Mejor Cliente)</span></span>
            </span>
          </div>

          <!-- Jankos: LoL Legend highlight -->
          <div class="wooting-client-pill wooting-client-pill--vip">
            <span class="wooting-client-pill__name">
              Jankos <span class="wooting-client-pill__tag-vip"><span class="lang-en">(LoL Legend)</span><span class="lang-es">(Leyenda LoL)</span></span>
            </span>
          </div>

          <!-- Other valued clients -->
          <div class="wooting-client-pill">
            <span class="wooting-client-pill__name">Viipr</span>
          </div>

          <div class="wooting-client-pill">
            <span class="wooting-client-pill__name">G2 Esports</span>
          </div>

          <div class="wooting-client-pill">
            <span class="wooting-client-pill__name">Silexx</span>
          </div>
        </div>

        <div class="wooting-community__statement">
          <h2 class="wooting-community__title">
            <span class="lang-en">Elevating the competitive gaming & anime scene.</span>
            <span class="lang-es">Elevando la escena competitiva de gaming y anime.</span>
          </h2>
          <a href="#about" class="wooting-community__link">
            <span class="lang-en">Learn more about the creative journey &rarr;</span>
            <span class="lang-es">Conoce más sobre la trayectoria creativa &rarr;</span>
          </a>
        </div>
      </div>

    </div>
  `;

  setupHeroCarousel(hero);
  setupGlitchDecode(hero);
  syncFrequentClientsFromReviews();

  const heroBrand = hero.querySelector('#hero-brand-logo');
  const heroSpan = hero.querySelector('#hero-brand-logo .decode-text');
  if (heroBrand && heroSpan) {
    heroBrand.addEventListener('mouseenter', () => {
      runGlitchOnElement(heroSpan);
    });
  }
}

/**
 * Zero-lag GPU-composited Hero Carousel:
 * All slide images are pre-mounted and pre-decoded into GPU memory so switching
 * tabs only toggles compositor classes (opacity + translate3d) with zero reflow.
 */
function setupHeroCarousel(hero) {
  const cardEl = hero.querySelector('#wooting-hero-card');
  const stageEl = hero.querySelector('#hero-stage');
  const slideEls = Array.from(hero.querySelectorAll('.wooting-hero__slide'));
  const copyEl = hero.querySelector('#hero-copy');
  const titleEl = hero.querySelector('#hero-title');
  const titleEnEl = hero.querySelector('#hero-title-en');
  const titleEsEl = hero.querySelector('#hero-title-es');
  const subEnEl = hero.querySelector('#hero-sub-en');
  const subEsEl = hero.querySelector('#hero-sub-es');
  const counterEl = hero.querySelector('#hero-slide-counter');
  const tagEnEl = hero.querySelector('#hero-tag-en');
  const tagEsEl = hero.querySelector('#hero-tag-es');
  const dots = Array.from(hero.querySelectorAll('.wooting-hero__dot'));
  const prevBtn = hero.querySelector('#hero-prev');
  const nextBtn = hero.querySelector('#hero-next');

  if (!slideEls.length) return;

  const totalSlides = HERO_SLIDES.length;
  const totalStr = padSlideNum(totalSlides);
  let currentIndex = 0;
  let timer = null;
  let leaveCleanupTimer = null;
  let isHovered = false;

  // Warm-decode offscreen slide bitmaps during idle time so first click never stutters
  const warmDecodeSlides = () => {
    slideEls.forEach((el, idx) => {
      if (idx === 0) return;
      const img = el.querySelector('img');
      if (img && typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(warmDecodeSlides, { timeout: 1500 });
  } else {
    setTimeout(warmDecodeSlides, 400);
  }

  function scheduleNext() {
    if (timer) clearTimeout(timer);
    if (isHovered) return;
    const duration = HERO_SLIDES[currentIndex].duration || 5000;
    timer = setTimeout(() => {
      setSlide(currentIndex + 1, 1);
    }, duration);
  }

  function setSlide(targetIndex, explicitDir = 0) {
    const nextIndex = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
    if (nextIndex === currentIndex) {
      scheduleNext();
      return;
    }

    const dir = explicitDir || (nextIndex > currentIndex ? 1 : -1);
    const prevSlideEl = slideEls[currentIndex];
    const nextSlideEl = slideEls[nextIndex];
    currentIndex = nextIndex;
    const slide = HERO_SLIDES[currentIndex];

    if (leaveCleanupTimer) {
      clearTimeout(leaveCleanupTimer);
      leaveCleanupTimer = null;
    }

    // Clear any leftover transition classes on other slides immediately
    slideEls.forEach((el) => {
      if (el !== prevSlideEl && el !== nextSlideEl) {
        el.classList.remove('is-active', 'is-leaving-left', 'is-leaving-right', 'from-left', 'from-right');
        el.setAttribute('aria-hidden', 'true');
      }
    });

    // Prepare incoming slide starting offset without transition, then promote to active
    nextSlideEl.classList.remove('is-leaving-left', 'is-leaving-right', 'from-left', 'from-right');
    nextSlideEl.classList.add(dir >= 0 ? 'from-right' : 'from-left');
    // Force compositor style flush on just this element before removing offset class
    void nextSlideEl.offsetWidth;

    prevSlideEl.classList.remove('is-active', 'from-left', 'from-right');
    prevSlideEl.classList.add(dir >= 0 ? 'is-leaving-left' : 'is-leaving-right');
    prevSlideEl.setAttribute('aria-hidden', 'true');

    nextSlideEl.classList.remove('from-right', 'from-left');
    nextSlideEl.classList.add('is-active');
    nextSlideEl.setAttribute('aria-hidden', 'false');

    leaveCleanupTimer = setTimeout(() => {
      prevSlideEl.classList.remove('is-leaving-left', 'is-leaving-right');
    }, 380);

    // Update top HUD tag + counter
    if (counterEl) counterEl.textContent = `${padSlideNum(currentIndex + 1)} / ${totalStr}`;
    if (tagEnEl) tagEnEl.textContent = slide.tagEn;
    if (tagEsEl) tagEsEl.textContent = slide.tagEs;

    // Update copy immediately with lightweight GPU micro-transition
    if (copyEl) {
      copyEl.classList.remove('is-swapping');
      void copyEl.offsetWidth;
      copyEl.classList.add('is-swapping');
    }

    if (titleEnEl) titleEnEl.innerHTML = slide.titleEn;
    if (titleEsEl) titleEsEl.innerHTML = slide.titleEs;
    if (subEnEl) subEnEl.innerHTML = slide.subEn;
    if (subEsEl) subEsEl.innerHTML = slide.subEs;

    // Only run glitch decode on the active visible language title span
    if (titleEl) {
      setupGlitchDecode(titleEl);
    }

    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    scheduleNext();
  }

  prevBtn?.addEventListener('click', () => {
    setSlide(currentIndex - 1, -1);
  });

  nextBtn?.addEventListener('click', () => {
    setSlide(currentIndex + 1, 1);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index') || '0', 10);
      setSlide(idx, idx >= currentIndex ? 1 : -1);
    });
  });

  // Touch swipe support on showcase stage
  let touchStartX = 0;
  stageEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  }, { passive: true });

  stageEl?.addEventListener('touchend', (e) => {
    const deltaX = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(deltaX) > 42) {
      setSlide(currentIndex + (deltaX < 0 ? 1 : -1), deltaX < 0 ? 1 : -1);
    }
  }, { passive: true });

  cardEl?.addEventListener('mouseenter', () => {
    isHovered = true;
    if (timer) clearTimeout(timer);
  });

  cardEl?.addEventListener('mouseleave', () => {
    isHovered = false;
    scheduleNext();
  });

  // Start with 2 cycles on Haimiya walking animation (6200ms)
  scheduleNext();
}

/**
 * Dynamically enrich frequent clients list with verified reviewers from the database
 */
async function syncFrequentClientsFromReviews() {
  try {
    const reviews = await getApprovedReviews();
    if (!reviews || !reviews.length) return;

    const badgeGroup = document.getElementById('wooting-client-badges');
    if (!badgeGroup) return;

    const existingNames = new Set([
      'sunix', 'viipr', 'necrum', 'jankos', 'g2 esports', 'silexx', 'helpegasus'
    ]);

    reviews.forEach((rev) => {
      const rawName = (rev.client_name || '').trim();
      if (!rawName) return;
      const lower = rawName.toLowerCase();
      if (!existingNames.has(lower)) {
        existingNames.add(lower);
        const pill = document.createElement('div');
        pill.className = 'wooting-client-pill';
        const safeName = rawName.replace(/[&<>"']/g, (m) => ({
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
        pill.innerHTML = `<span class="wooting-client-pill__name">${safeName}</span>`;
        badgeGroup.appendChild(pill);
      }
    });
  } catch (err) {
    console.warn('Could not sync frequent clients with reviews:', err);
  }
}
