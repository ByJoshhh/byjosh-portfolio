import { getApprovedReviews } from '../utils/reviewsDB.js';
import { setupGlitchDecode, runGlitchOnElement } from '../utils/glitch.js';
import { refreshPixelBands, buildPixelBiteSvg, spawnTapBurst } from '../utils/pixelEngine.js';

const HERO_SLIDES = [
  {
    src: '/images/haimiya-walk.anim.webp',
    fallback: '/images/haimiya-walk.gif',
    alt: 'Haimiya Mio Manga Intro Scene',
    fit: 'cover',
    ambient: '#fcefd0',
    tagColor: 'rose',
    duration: 6200,
    captionEn: '01 &bull; Haimiya Manga Intro',
    captionEs: '01 &bull; Intro Manga Haimiya',
  },
  {
    src: '/images/hero/Sunix-Thumbnail-TOP2.webp',
    fallback: '/images/GD%20thumbnails/Sunix-Thumbnail-TOP2.webp',
    alt: 'Sunix TOP 1 2016 Geometry Dash Artwork',
    fit: 'cover',
    ambient: '#140d14',
    tagColor: 'aqua',
    duration: 5000,
    captionEn: '02 &bull; Sunix TOP 1 2016 (GD Thumbnail)',
    captionEs: '02 &bull; Sunix TOP 1 2016 (Miniatura GD)',
  },
  {
    src: '/images/hero/Sunix-Grief-THUMBNAIL.webp',
    fallback: '/images/GD%20thumbnails/Sunix-Grief-THUMBNAIL.webp',
    alt: 'Sunix Grief Geometry Dash Thumbnail',
    fit: 'cover',
    ambient: '#160b10',
    tagColor: 'rose',
    duration: 5000,
    captionEn: '03 &bull; Sunix Grief (Extreme Demon)',
    captionEs: '03 &bull; Sunix Grief (Extreme Demon)',
  },
  {
    src: '/images/hero/The-Golden-Viipr.webp',
    fallback: '/images/GD%20thumbnails/The-Golden-Viipr.webp',
    alt: 'The Golden Viipr Geometry Dash Thumbnail',
    fit: 'cover',
    ambient: '#0d1511',
    tagColor: 'teal',
    duration: 5000,
    captionEn: '04 &bull; Viipr — The Golden',
    captionEs: '04 &bull; Viipr — The Golden',
  },
  {
    src: '/images/hero/Necrum-HEADER.webp',
    fallback: '/images/Headers/Necrum-HEADER.webp',
    alt: 'Necrum Hell Paradise Header Design',
    fit: 'header',
    ambient: '#1f1f22',
    tagColor: 'cream',
    duration: 5000,
    captionEn: '05 &bull; Necrum — Hell\'s Paradise Header',
    captionEs: '05 &bull; Necrum — Header Hell\'s Paradise',
  },
  {
    src: '/images/hero/Still-Home-G2-clean.webp',
    fallback: '/images/E-SPORTS/Still-Home-G2-clean.webp?v=2',
    alt: 'G2 Esports Still Home Artwork',
    fit: 'cover',
    ambient: '#141318',
    tagColor: 'indigo',
    duration: 5000,
    captionEn: '06 &bull; G2 Esports — Still Home',
    captionEs: '06 &bull; G2 Esports — Still Home',
  },
  {
    src: '/images/hero/violet-evergarden-header.webp',
    fallback: '/images/Headers/violet-evergarden-header.webp',
    alt: 'Violet Evergarden Anime Header',
    fit: 'header',
    ambient: '#f0e7d8',
    tagColor: 'cream',
    duration: 5000,
    captionEn: '07 &bull; Violet Evergarden Anime Header',
    captionEs: '07 &bull; Header Anime Violet Evergarden',
  }
];

export function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  hero.innerHTML = `
    <!-- Stage 1: Full-Viewport Japanese Mountain Horizon + Big Slogan Opener -->
    <div class="hero-opener" id="hero-opener">
      <div class="hero-opener__sticky">

        <!-- Layered Japanese Mountains Horizon (Mt. Fuji + Torii/Pagoda Ridge + Pixel Clouds + Day/Night Sky) -->
        <div class="jp-horizon" aria-hidden="true">
          <!-- Twinkling Crisp Pixel Stars (visible in Dark Mode) -->
          <div class="jp-pixel-stars">
            <i style="top:14%;left:12%;animation-delay:0s;"></i>
            <i style="top:22%;left:26%;animation-delay:0.8s;"></i>
            <i style="top:11%;left:44%;animation-delay:1.6s;"></i>
            <i style="top:19%;left:63%;animation-delay:0.4s;"></i>
            <i style="top:13%;left:78%;animation-delay:1.2s;"></i>
            <i style="top:26%;left:88%;animation-delay:2.1s;"></i>
            <i style="top:30%;left:18%;animation-delay:1.9s;"></i>
            <i style="top:28%;left:54%;animation-delay:0.5s;"></i>
            <i style="top:16%;left:92%;animation-delay:1.4s;"></i>
          </div>

          <!-- Rising Sun (Light) / Luminous Full Moon (Dark) -->
          <div class="jp-mtn-layer jp-celestial" data-mtn-speed="0.18">
            <div class="jp-sun-disc"></div>
          </div>

          <!-- Drifting Minimal Pixel-Art Clouds -->
          <div class="jp-mtn-layer jp-pixel-clouds" data-mtn-speed="0.12">
            <svg class="jp-cloud jp-cloud--1" viewBox="0 0 120 36" fill="currentColor" shape-rendering="crispEdges">
              <rect x="24" y="8" width="44" height="8"/><rect x="12" y="16" width="84" height="8"/><rect x="4" y="24" width="108" height="8"/>
            </svg>
            <svg class="jp-cloud jp-cloud--2" viewBox="0 0 100 32" fill="currentColor" shape-rendering="crispEdges">
              <rect x="28" y="6" width="36" height="8"/><rect x="14" y="14" width="68" height="8"/><rect x="4" y="22" width="88" height="8"/>
            </svg>
            <svg class="jp-cloud jp-cloud--3" viewBox="0 0 92 28" fill="currentColor" shape-rendering="crispEdges">
              <rect x="20" y="6" width="40" height="6"/><rect x="8" y="12" width="72" height="8"/><rect x="0" y="20" width="90" height="6"/>
            </svg>
          </div>

          <!-- Layer 1: Far Iconic Mt. Fuji with Snow-Capped Peak -->
          <svg class="jp-mtn-layer jp-mtn-svg jp-mtn--fuji" data-mtn-speed="0.22" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="fujiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--mtn-fuji-top)"/>
                <stop offset="100%" stop-color="var(--mtn-fuji-bot)"/>
              </linearGradient>
              <linearGradient id="fujiSnow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--mtn-snow-top)"/>
                <stop offset="100%" stop-color="var(--mtn-snow-bot)"/>
              </linearGradient>
            </defs>
            <!-- Distant haze mountain shoulders -->
            <path d="M0 330 Q180 250 370 292 Q540 245 720 286 Q960 230 1160 278 Q1310 245 1440 296 L1440 420 L0 420 Z" fill="var(--mtn-far)" opacity="0.55"/>
            <!-- Iconic Mt. Fuji gentle concave silhouette -->
            <path d="M260 420 C445 365 585 240 676 112 L764 112 C855 240 995 365 1180 420 Z" fill="url(#fujiGrad)"/>
            <!-- Crisp jagged Japanese snow cap on Fuji -->
            <path d="M676 112 L764 112 C787 146 812 178 836 205 L796 186 L768 214 L735 190 L706 218 L674 188 L636 208 C651 178 665 146 676 112 Z" fill="url(#fujiSnow)"/>
          </svg>

          <!-- Layer 2: Vivid Misty Kyoto Mid-Ridge + Traditional Vermilion Torii Gate & Pagoda -->
          <svg class="jp-mtn-layer jp-mtn-svg jp-mtn--mid" data-mtn-speed="0.38" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
            <path d="M0 220 C120 175 230 156 360 202 C480 242 570 252 690 232 C830 212 960 176 1110 162 C1245 148 1355 172 1440 204 L1440 360 L0 360 Z" fill="var(--mtn-mid)"/>
            <!-- Traditional Japanese Torii Gate Silhouette on Left Ridge -->
            <g transform="translate(215, 146) scale(1.02)" fill="var(--mtn-torii)">
              <path d="M-4 4 Q24 -3 52 4 L50 9 Q24 4 -2 9 Z"/>
              <rect x="4" y="13" width="40" height="3.8" rx="1"/>
              <rect x="10" y="7" width="4.6" height="34"/>
              <rect x="33.4" y="7" width="4.6" height="34"/>
              <rect x="22.4" y="7" width="3.2" height="7"/>
            </g>
            <!-- Delicate 3-Tier Pagoda Silhouette on Right Ridge -->
            <g transform="translate(1152, 118) scale(0.95)" fill="var(--mtn-accent-sil)">
              <rect x="21" y="0" width="2" height="12"/>
              <path d="M12 16 Q22 10 32 16 L29 19 L15 19 Z"/>
              <rect x="16" y="19" width="12" height="6"/>
              <path d="M8 27 Q22 21 36 27 L32 30 L12 30 Z"/>
              <rect x="13.5" y="30" width="17" height="7"/>
              <path d="M4 39 Q22 32 40 39 L36 43 L8 43 Z"/>
              <rect x="11" y="43" width="22" height="16"/>
            </g>
          </svg>

          <!-- Layer 3: Foreground Valley Foothills + Japanese Pine Silhouettes -->
          <svg class="jp-mtn-layer jp-mtn-svg jp-mtn--near" data-mtn-speed="0.54" viewBox="0 0 1440 270" preserveAspectRatio="xMidYMax slice">
            <path d="M0 132 Q190 92 390 146 T820 156 T1240 118 Q1355 110 1440 134 L1440 270 L0 270 Z" fill="var(--mtn-near)"/>
            <!-- Stylized Japanese Pine Cluster Silhouettes -->
            <g fill="var(--mtn-pine)">
              <polygon points="105,126 118,90 131,126"/>
              <polygon points="124,132 135,102 146,132"/>
              <polygon points="1285,122 1300,82 1315,122"/>
              <polygon points="1312,128 1324,96 1336,128"/>
            </g>
          </svg>
        </div>

        <!-- Centered Welcome Composition: Frameless HQ Haimiya + Glow + Iconic 2-Line Slogan -->
        <div class="container hero-opener__center">
          <button type="button" class="hero-mascot-card hero-beat-1" id="haimiya-opener-btn" aria-label="Haimiya Studio Mascot">
            <span class="hero-mascot-card__glow" aria-hidden="true"></span>
            <img
              src="/images/personaje_pose.anim.webp?v=hq3"
              alt="Haimiya Mio"
              class="hero-mascot-card__img"
              width="631"
              height="413"
              fetchpriority="high"
              decoding="async"
              onerror="if(this.src.indexOf('personaje_pose.gif')===-1){this.src='/images/personaje_pose.gif';}"
            />
          </button>

          <div class="hero-line-mask hero-beat-1">
            <span class="glass status-pill">
              <span class="status-dot"></span>
              <span class="lang-en">ByJosh Studio &middot; Available for Commissions</span>
              <span class="lang-es">ByJosh Studio &middot; Disponible para Comisiones</span>
            </span>
          </div>

          <h1 class="hero-opener__title" id="hero-brand-logo">
            <span class="hero-line-mask hero-beat-2">
              <span class="lang-en">Take total control</span>
              <span class="lang-es">Toma el control total</span>
            </span>
            <span class="hero-line-mask hero-beat-3">
              <span class="lang-en">of your <span class="hero-opener__accent decode-text" data-text="design.">design.</span></span>
              <span class="lang-es">de tu <span class="hero-opener__accent decode-text" data-text="diseño.">diseño.</span></span>
            </span>
          </h1>

          <p class="hero-opener__subtitle hero-beat-4">
            <span class="lang-en">Graphic Designer &amp; Visual Artist</span>
            <span class="lang-es">Diseñador Gráfico &amp; Artista Visual</span>
          </p>

          <button type="button" class="glass hero-scroll-cue hero-beat-5" onclick="document.getElementById('hero-showcase-stage').scrollIntoView({behavior: 'smooth'})">
            <span class="hero-scroll-cue__mouse" aria-hidden="true"><span></span></span>
            <span class="lang-en">Scroll to unlock the studio</span>
            <span class="lang-es">Desliza para descubrir el estudio</span>
            <span class="mono hero-scroll-cue__arrow" aria-hidden="true">&darr;</span>
          </button>
        </div>

        <!-- REALISTIC COFOUNDER PIXEL EROSION CANVAS: Solid Page Pixels Eating Right Into Mt. Fuji & Mountains! -->
        <div class="jp-horizon__erode-wrap">
          <canvas class="pixel-band pixel-band--erode-hero" id="jp-mountain-erode" data-bot="--bg" data-seed="11" data-size="24"></canvas>
        </div>
      </div>
    </div>

    <!-- Stage 2: Rising Liquid Glass Showcase + Walking Haimiya Revealed on Scroll -->
    <div class="hero-reveal-stage" id="hero-showcase-stage">
      <div class="container">
        <div class="studio-hero__grid">
          <!-- Left Column: Intro, Actions & Accurate Stats -->
          <div class="studio-hero__copy fade-up">
            <span class="chapter-num">00 &mdash; <span class="lang-en">Showcase</span><span class="lang-es">Portafolio</span></span>
            <h2 class="studio-hero__subhead">
              <span class="lang-en">Crafted by <span class="blue">ByJosh.</span></span>
              <span class="lang-es">Creado por <span class="blue">ByJosh.</span></span>
            </h2>

            <p class="studio-hero__desc">
              <span class="lang-en">Geometry Dash thumbnails, anime headers &amp; esports graphics crafted with chaotic energy and clean polish.</span>
              <span class="lang-es">Miniaturas de Geometry Dash, headers anime y gráficas esports creadas con energía caótica y pulido limpio.</span>
            </p>

            <div class="studio-hero__actions">
              <button type="button" onclick="document.getElementById('projects').scrollIntoView({behavior: 'smooth'})" class="btn btn--primary studio-hero__btn-main">
                <span class="lang-en">Explore Works &darr;</span><span class="lang-es">Explorar Obras &darr;</span>
              </button>
              <button type="button" onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})" class="btn btn-glass studio-hero__btn-sec" id="cta-contact">
                <span class="lang-en">Commission</span><span class="lang-es">Cotizar</span>
              </button>
            </div>

            <div class="studio-hero__whisper tabular">
              <span><strong>3+</strong> <span class="lang-en">years experience</span><span class="lang-es">años de experiencia</span></span>
              <span class="studio-hero__dot">&middot;</span>
              <span><strong>140+</strong> <span class="lang-en">projects completed</span><span class="lang-es">proyectos completados</span></span>
            </div>
          </div>

          <!-- Right Column: Apple Liquid Glass Showcase Deck + Real Walking Haimiya -->
          <div class="studio-hero__visual fade-up" id="wooting-hero-card">
            <div class="glass hero-deck">
              <div class="wooting-hero__stage" id="hero-stage">
                <div class="wooting-hero__img-container" id="hero-img-container">
                  ${buildPixelBiteSvg({ seed: 21, cols: 48, rows: 4, cell: 16, className: 'px-bite-edge--hero' })}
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
                        width="880"
                        height="495"
                        loading="lazy"
                        decoding="async"
                        onerror="if(this.src.indexOf('${s.fallback}')===-1){this.src='${s.fallback}';}"
                      />
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="car-foot">
                <div class="drop-window__caption" id="hero-caption">
                  <span class="lang-en" id="hero-cap-en">${HERO_SLIDES[0].captionEn}</span>
                  <span class="lang-es" id="hero-cap-es">${HERO_SLIDES[0].captionEs}</span>
                </div>

                <div class="wooting-hero__controls" role="tablist" aria-label="Showcase slides">
                  <div class="wooting-hero__dots" id="hero-dots">
                    ${HERO_SLIDES.map((_, i) => `
                      <button class="wooting-hero__dot ${i === 0 ? 'active' : ''}" data-index="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-label="Slide ${i + 1}"></button>
                    `).join('')}
                  </div>
                  <button class="wooting-hero__arrow" id="hero-prev" aria-label="Previous Slide">&larr;</button>
                  <button class="wooting-hero__arrow" id="hero-next" aria-label="Next Slide">&rarr;</button>
                </div>
              </div>
            </div>

            <!-- Real Walking Haimiya Cutout Stepping In Over Liquid Glass -->
            <div class="drop-haimiya-stage walker-enter" aria-hidden="true">
              <div class="drop-haimiya-aura"></div>
              <img
                src="/images/personaje_caminando.anim.webp"
                alt="Haimiya Mio Walking Cutout"
                class="drop-haimiya-cutout"
                width="211"
                height="348"
                fetchpriority="high"
                decoding="async"
                onerror="if(this.src.indexOf('personaje_caminando.gif')===-1){this.src='/images/personaje_caminando.gif';}"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Frosted Liquid Glass Marquee Ticker with Pixel Diamonds -->
      <div class="marquee-wrap fade-up" aria-label="Trusted clients">
        <div class="marquee-track" id="hero-marquee-track">
          <div class="marquee-group" id="wooting-client-badges">
            <span>Sunix</span><span class="px-dia"></span>
            <span>Necrum</span><span class="px-dia"></span>
            <span>Jankos</span><span class="px-dia"></span>
            <span>Viipr</span><span class="px-dia"></span>
            <span>G2 Esports</span><span class="px-dia"></span>
            <span>Silexx</span><span class="px-dia"></span>
            <span>Photoshop 2025 &amp; Blender 3D</span><span class="px-dia"></span>
          </div>
          <div class="marquee-group" aria-hidden="true">
            <span>Sunix</span><span class="px-dia"></span>
            <span>Necrum</span><span class="px-dia"></span>
            <span>Jankos</span><span class="px-dia"></span>
            <span>Viipr</span><span class="px-dia"></span>
            <span>G2 Esports</span><span class="px-dia"></span>
            <span>Silexx</span><span class="px-dia"></span>
            <span>Photoshop 2025 &amp; Blender 3D</span><span class="px-dia"></span>
          </div>
        </div>
      </div>
    </div>
  `;

  setupHeroCarousel(hero);
  setupGlitchDecode(hero);
  syncFrequentClientsFromReviews();
  refreshPixelBands();

  document.querySelectorAll('#pixel-rail .pixel-rail__item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.section;
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  hero.querySelectorAll('[data-jump-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const filterId = chip.getAttribute('data-jump-filter');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.querySelector(`.filter-btn[data-filter="${filterId}"]`)?.click();
      }, 320);
    });
  });

  const heroBrand = hero.querySelector('#hero-brand-logo');
  const haimiyaBtn = hero.querySelector('#haimiya-opener-btn');

  if (haimiyaBtn) {
    haimiyaBtn.addEventListener('click', (e) => {
      spawnTapBurst(e.clientX, e.clientY);
      heroBrand?.querySelectorAll('.decode-text').forEach((el) => {
        if (el.getClientRects().length > 0) runGlitchOnElement(el);
      });
    });
  }

  if (heroBrand) {
    heroBrand.addEventListener('mouseenter', () => {
      heroBrand.querySelectorAll('.decode-text').forEach((el) => {
        if (el.getClientRects().length > 0) runGlitchOnElement(el);
      });
    });
  }
}

function setupHeroCarousel(hero) {
  const cardEl = hero.querySelector('#wooting-hero-card');
  const stageEl = hero.querySelector('#hero-stage');
  const slideEls = Array.from(hero.querySelectorAll('.wooting-hero__slide'));
  const capEnEl = hero.querySelector('#hero-cap-en');
  const capEsEl = hero.querySelector('#hero-cap-es');
  const dots = Array.from(hero.querySelectorAll('.wooting-hero__dot'));
  const prevBtn = hero.querySelector('#hero-prev');
  const nextBtn = hero.querySelector('#hero-next');

  if (!slideEls.length) return;

  const totalSlides = HERO_SLIDES.length;
  let currentIndex = 0;
  let timer = null;
  let leaveCleanupTimer = null;
  let isHovered = false;
  let isInViewport = false;

  function scheduleNext() {
    if (timer) clearTimeout(timer);
    if (isHovered || !isInViewport || document.hidden) return;
    const duration = HERO_SLIDES[currentIndex].duration || 5000;
    timer = setTimeout(() => {
      setSlide(currentIndex + 1, 1);
    }, duration);
  }

  // Only run carousel timer & decode slides when Stage 2 actually nears the viewport
  const stageSection = hero.querySelector('#hero-showcase-stage') || cardEl;
  if (stageSection && 'IntersectionObserver' in window) {
    let decodedOnce = false;
    const visObs = new IntersectionObserver(
      (entries) => {
        isInViewport = Boolean(entries[0]?.isIntersecting);
        if (isInViewport) {
          if (!decodedOnce) {
            decodedOnce = true;
            slideEls.forEach((el) => {
              const img = el.querySelector('img');
              if (img && typeof img.decode === 'function') img.decode().catch(() => {});
            });
          }
          scheduleNext();
        } else if (timer) {
          clearTimeout(timer);
          timer = null;
        }
      },
      { rootMargin: '200px 0px' }
    );
    visObs.observe(stageSection);
  } else {
    isInViewport = true;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer) {
      clearTimeout(timer);
      timer = null;
    } else if (!document.hidden && isInViewport) {
      scheduleNext();
    }
  });

  function setSlide(targetIndex, explicitDir = 0) {
    const nextIndex = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
    if (nextIndex === currentIndex) {
      scheduleNext();
      return;
    }

    const prevIdx = currentIndex;
    const dir = explicitDir || (nextIndex > currentIndex ? 1 : -1);
    const prevSlideEl = slideEls[currentIndex];
    const nextSlideEl = slideEls[nextIndex];
    currentIndex = nextIndex;
    const slide = HERO_SLIDES[currentIndex];

    // Restore animated WebP on Slide 0 right before entering Slide 0
    if (nextIndex === 0) {
      const img0 = nextSlideEl.querySelector('img');
      if (img0 && img0.getAttribute('src') !== HERO_SLIDES[0].src) {
        img0.setAttribute('src', HERO_SLIDES[0].src);
      }
    }

    if (leaveCleanupTimer) {
      clearTimeout(leaveCleanupTimer);
      leaveCleanupTimer = null;
    }

    slideEls.forEach((el) => {
      if (el !== prevSlideEl && el !== nextSlideEl) {
        el.classList.remove('is-active', 'is-leaving-left', 'is-leaving-right', 'from-left', 'from-right');
        el.setAttribute('aria-hidden', 'true');
      }
    });

    nextSlideEl.classList.remove('is-leaving-left', 'is-leaving-right', 'from-left', 'from-right');
    nextSlideEl.classList.add(dir >= 0 ? 'from-right' : 'from-left');
    void nextSlideEl.offsetWidth;

    prevSlideEl.classList.remove('is-active', 'from-left', 'from-right');
    prevSlideEl.classList.add(dir >= 0 ? 'is-leaving-left' : 'is-leaving-right');
    prevSlideEl.setAttribute('aria-hidden', 'true');

    nextSlideEl.classList.remove('from-right', 'from-left');
    nextSlideEl.classList.add('is-active');
    nextSlideEl.setAttribute('aria-hidden', 'false');

    leaveCleanupTimer = setTimeout(() => {
      prevSlideEl.classList.remove('is-leaving-left', 'is-leaving-right');
      // Pause Slide 0's 3.2MB 31-frame animated WebP decoder while Slides 1-6 are active!
      if (prevIdx === 0 && currentIndex !== 0) {
        const img0 = prevSlideEl.querySelector('img');
        if (img0) img0.setAttribute('src', 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
      }
    }, 360);

    if (capEnEl) capEnEl.innerHTML = slide.captionEn;
    if (capEsEl) capEsEl.innerHTML = slide.captionEs;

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

  scheduleNext();
}

async function syncFrequentClientsFromReviews() {
  try {
    const reviews = await getApprovedReviews();
    if (!reviews || !reviews.length) return;

    const groups = document.querySelectorAll('.marquee-group');
    if (!groups.length) return;

    const existingNames = new Set([
      'sunix', 'viipr', 'necrum', 'jankos', 'g2 esports', 'silexx', 'helpegasus'
    ]);

    reviews.forEach((rev) => {
      const rawName = (rev.client_name || rev.name || '').trim();
      if (!rawName) return;
      const lower = rawName.toLowerCase();
      if (!existingNames.has(lower)) {
        existingNames.add(lower);
        groups.forEach((g) => {
          const item = document.createElement('span');
          item.textContent = rawName;
          const dia = document.createElement('span');
          dia.className = 'px-dia';
          g.appendChild(item);
          g.appendChild(dia);
        });
      }
    });
  } catch (err) {
    console.warn('Could not sync frequent clients with reviews:', err);
  }
}
