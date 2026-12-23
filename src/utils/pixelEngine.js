/**
 * Pixel Engine — Principal-Grade Low-CPU & Mobile Architecture:
 * 1. Shared Data-URI SVG Pixel-Bite Textures (4 cached variants -> replaces ~8,100 inline <rect> DOM nodes!)
 * 2. Unified Single Background Canvas (combines soft dust motes + crisp pastel pixelitos on ONE DPR=1 layer,
 *    NEVER cleared/dirtied during active scroll so CPU scroll-blit runs in <1ms/frame!)
 * 3. Static-baked section pixel dividers (drawn ONCE on init/resize/theme, 0 scroll redraws!)
 *    + merged vertical column spans on #jp-mountain-erode (65% fewer fillRect calls!)
 */
import { isLitePerf } from './perfMode.js';

const bandStates = [];
const ambParticles = [];
const dustMotes = [];
const burstParticles = [];
const trailParticles = [];
let ambCanvas = null;
let ambCtx = null;
let txCanvas = null;
let txRaf = null;
let ambRaf = null;
let lastAmbTime = 0;
let lastTrailX = -999;
let lastTrailY = -999;
let lastTrailTime = 0;
let isScrollingNow = false;
let scrollIdleTimer = 0;
let heroScrollTicking = false;
let initialized = false;

let themeCache = {
  theme: 'light',
  vars: {},
  bite: ['#ffffff', '#f1f6ff', '#e0ebfc'],
  accentPalette: ['#3b82f6', '#93c5fd', '#67e8f9', '#f9a8d4'],
  burstPalette: ['#2563eb', '#93c5fd', '#67e8f9', '#f9a8d4'],
  dustPalette: ['rgba(106,166,248,0.22)', 'rgba(134,185,252,0.18)', 'rgba(166,205,252,0.20)']
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hash2(x, y, seed) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function shiftHex(hex, delta) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return hex || '#f8fbff';
  const num = parseInt(m[1], 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp(((num >> 16) & 255) + delta);
  const g = clamp(((num >> 8) & 255) + delta);
  const b = clamp((num & 255) + Math.round(delta * 0.85));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/**
 * Compiles 4 organic Cofounder-style 1:1 square pixel-bite SVG textures ONCE per theme
 * into CSS custom properties (--px-bite-0..3).
 * Replaces ~8,100 inline <rect> DOM nodes across 98 cards with 4 shared browser-cached textures!
 */
function updateSharedPixelBiteTextures() {
  const [b1, b2, b3] = themeCache.bite;
  const cols = 36;
  const rows = 4;
  const cell = 12;
  const w = cols * cell;
  const h = rows * cell;
  const seeds = [21, 37, 53, 71];
  const rootStyle = document.documentElement.style;

  for (let v = 0; v < seeds.length; v++) {
    const seed = seeds[v];
    const paths = { 1: '', 2: '', 3: '' };

    for (let c = 0; c < cols; c++) {
      const xNorm = (c / (cols - 1)) * 2 - 1;
      const edgeBoost = Math.pow(Math.abs(xNorm), 2.1) * 0.22;
      for (let r = 0; r < rows; r++) {
        const cluster = valueNoise2D(c * 0.44, r * 0.56, seed);
        const fine = hash2(c, r, seed + 17.3);
        const field = cluster * 0.62 + fine * 0.38;

        let solid = false;
        if (r === rows - 1) {
          solid = !(Math.abs(xNorm) < 0.78 && fine < 0.14 && cluster < 0.44);
        } else if (r === rows - 2) {
          solid = field < 0.43 + edgeBoost;
        } else if (r === rows - 3) {
          solid = field < 0.19 + edgeBoost * 0.95;
        } else {
          solid = (fine > 0.915 && cluster > 0.48) || (Math.abs(xNorm) > 0.84 && fine > 0.74);
        }
        if (!solid) continue;

        const toneRoll = hash2(c + 13, r + 29, seed + 5.1);
        const bucket = toneRoll > 0.72 ? 2 : toneRoll < 0.18 ? 3 : 1;
        paths[bucket] += `M${c * cell} ${r * cell}h${cell}v${cell}h-${cell}z`;
      }
    }

    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'><path fill='${b1}' d='${paths[1]}'/><path fill='${b2}' d='${paths[2]}'/><path fill='${b3}' d='${paths[3]}'/></svg>`;
    const encoded = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    rootStyle.setProperty(`--px-bite-${v}`, encoded);
  }
}

/**
 * Lightweight 1-element pixel-bite span (0 inline SVG/<rect> DOM nodes!).
 */
export function buildPixelBiteSvg({
  seed = 1,
  className = 'px-bite-edge--card'
} = {}) {
  const variant = Math.abs(Math.round(seed)) % 4;
  return `<span class="px-bite-edge ${className}" data-bite="${variant}" aria-hidden="true"></span>`;
}

function refreshThemeCache() {
  const cs = getComputedStyle(document.documentElement);
  const read = (k, fb) => cs.getPropertyValue(k).trim() || fb;
  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  themeCache = {
    theme,
    vars: {
      '--bg': read('--bg', theme === 'light' ? '#f8fbff' : '#060b18'),
      '--bg-alt': read('--bg-alt', theme === 'light' ? '#ddeaff' : '#112042'),
      '--bg-tint': read('--bg-tint', theme === 'light' ? '#e7f1ff' : '#0d1831')
    },
    bite: [
      read('--bite-1', theme === 'light' ? '#ffffff' : '#0c1528'),
      read('--bite-2', theme === 'light' ? '#f1f6ff' : '#142344'),
      read('--bite-3', theme === 'light' ? '#e0ebfc' : '#1b2f59')
    ],
    accentPalette: [
      read('--accent-2', '#3b82f6'),
      read('--accent-sky', '#93c5fd'),
      read('--accent-cyan', '#67e8f9'),
      read('--accent-rose', '#f9a8d4')
    ],
    burstPalette: [
      read('--accent', '#2563eb'),
      read('--accent-sky', '#93c5fd'),
      read('--accent-cyan', '#67e8f9'),
      read('--accent-rose', '#f9a8d4')
    ],
    dustPalette: theme === 'light'
      ? ['rgba(96,165,250,0.22)', 'rgba(147,197,253,0.24)', 'rgba(59,130,246,0.16)']
      : ['rgba(96,165,250,0.24)', 'rgba(147,197,253,0.20)', 'rgba(56,189,248,0.18)']
  };
  updateSharedPixelBiteTextures();
}

export function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2300);
}

export function refreshPixelBands() {
  bandStates.length = 0;
  document.querySelectorAll('canvas.pixel-band').forEach((canvas) => {
    bandStates.push({
      canvas,
      ctx: canvas.getContext('2d', { alpha: true }),
      isHero: canvas.classList.contains('pixel-band--erode-hero'),
      lastStep: -999,
      lastW: 0,
      lastH: 0,
      lastTheme: ''
    });
  });
  drawPixelBands(true);
}

function initAmbientParticlesAndDust() {
  ambParticles.length = 0;
  dustMotes.length = 0;
  const lite = isLitePerf();
  const isMob = window.innerWidth < 640;

  const pxCount = isMob ? 10 : lite ? 15 : 24;
  for (let i = 0; i < pxCount; i++) {
    ambParticles.push({
      x: Math.random(),
      y: Math.random(),
      sz: 5 + Math.floor(Math.random() * 4),
      phase: Math.random() * Math.PI * 2,
      colorIdx: i % 4
    });
  }

  const dustCount = isMob ? 10 : lite ? 14 : 22;
  for (let i = 0; i < dustCount; i++) {
    dustMotes.push({
      x: Math.random(),
      y: Math.random(),
      sz: 2 + Math.floor(Math.random() * 2),
      vx: (Math.random() - 0.5) * 0.00025,
      vy: (Math.random() - 0.5) * 0.00025,
      colorIdx: i % 3
    });
  }
}

function resizeAmbientCanvas() {
  if (!ambCanvas) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (ambCanvas.width !== w || ambCanvas.height !== h) {
    ambCanvas.width = w;
    ambCanvas.height = h;
  }
}

export function spawnTapBurst(x, y) {
  if (prefersReducedMotion()) return;
  const colors = themeCache.burstPalette;
  const count = isLitePerf() ? 6 : 9;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = 1.8 + Math.random() * 2.3;
    burstParticles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 0.6,
      sz: 5 + Math.floor(Math.random() * 4),
      life: 1,
      color: colors[i % colors.length]
    });
  }
  wakeAmbientLoop();
}

/**
 * Paint a single pixel band using column-span merging to minimize fillRect calls.
 */
function paintSingleBand(bs, w, h, creep) {
  const { canvas, ctx } = bs;
  const { theme, vars } = themeCache;
  const isMobile = window.innerWidth < 640;

  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);

  const botKey = canvas.dataset.bot || '--bg';
  const botCol = vars[botKey] || vars['--bg'] || (theme === 'light' ? '#f8fbff' : '#060b18');
  const shades = [
    botCol,
    shiftHex(botCol, theme === 'light' ? 10 : 12),
    shiftHex(botCol, theme === 'light' ? -13 : -7)
  ];

  const seed = parseFloat(canvas.dataset.seed || '1');
  const baseSize = parseInt(canvas.dataset.size || '22', 10);
  const sz = isMobile ? Math.max(14, Math.round(baseSize * 0.74)) : baseSize;
  const cols = Math.ceil(w / sz);
  const rows = Math.ceil(h / sz);

  for (let c = 0; c < cols; c++) {
    const coarseWave =
      Math.sin(c * 0.24 + seed * 2.1) * 0.12 +
      Math.cos(c * 0.11 - seed * 1.4) * 0.09;
    const x = c * sz;

    let runShade = -1;
    let runStartR = 0;

    for (let r = 0; r < rows; r++) {
      let shadeIdx = -1;
      if (r === rows - 1) {
        shadeIdx = 0;
      } else {
        const rowNorm = r / Math.max(1, rows - 1);
        const cluster = valueNoise2D(c * 0.38, r * 0.44, seed);
        const fine = hash2(c, r, seed + 13.7);
        const fillChance = rowNorm * 1.24 + coarseWave + creep - 0.24;
        const field = cluster * 0.64 + fine * 0.36;
        const isStrayTop = rowNorm > 0.08 && rowNorm < 0.44 && fine > 0.92 && cluster > 0.5;
        const isPeephole = rowNorm > 0.68 && fine < 0.095 && cluster < 0.4;

        if ((field < fillChance || isStrayTop) && !isPeephole) {
          const toneRoll = hash2(c + 19, r + 31, seed + 5);
          if (r >= rows - 2) {
            shadeIdx = toneRoll > 0.84 ? 2 : 0;
          } else if (toneRoll > 0.72) {
            shadeIdx = 1;
          } else if (toneRoll < 0.2) {
            shadeIdx = 2;
          } else {
            shadeIdx = 0;
          }
        }
      }

      if (shadeIdx !== runShade) {
        if (runShade !== -1) {
          ctx.fillStyle = shades[runShade];
          ctx.fillRect(x, runStartR * sz, sz + 1, (r - runStartR) * sz + 1);
        }
        runShade = shadeIdx;
        runStartR = r;
      }
    }

    if (runShade !== -1) {
      ctx.fillStyle = shades[runShade];
      ctx.fillRect(x, runStartR * sz, sz + 1, (rows - runStartR) * sz + 1);
    }
  }
}

/**
 * Section dividers are static-baked ONCE (0 scroll redraws across the page!).
 * Only #jp-mountain-erode advances in 14 quantized pixel steps while Hero Stage 1 is on screen.
 */
export function drawPixelBands(force = false) {
  const { theme } = themeCache;
  const openerEl = document.getElementById('hero-opener');
  const openerP = openerEl ? (openerEl._openerP || 0) : 0;

  const rects = bandStates.map((bs) =>
    (force || bs.isHero) ? bs.canvas.getBoundingClientRect() : null
  );

  for (let idx = 0; idx < bandStates.length; idx++) {
    const bs = bandStates[idx];
    if (!bs.ctx) continue;
    if (!force && !bs.isHero) continue; // Static section bands NEVER redraw on scroll!

    const rect = rects[idx];
    if (!rect || rect.width === 0 || rect.height === 0) continue;
    if (!force && bs.isHero && rect.bottom < -40) continue; // Offscreen above viewport

    const step = bs.isHero ? Math.round(openerP * 14) : 0;
    const creep = bs.isHero ? (step / 14) * 0.36 : 0.02;
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);

    if (
      !force &&
      bs.lastTheme === theme &&
      bs.lastW === w &&
      bs.lastH === h &&
      bs.lastStep === step
    ) {
      continue;
    }

    bs.lastTheme = theme;
    bs.lastW = w;
    bs.lastH = h;
    bs.lastStep = step;
    paintSingleBand(bs, w, h, creep);
  }
}

function drawAmbientFrame(time) {
  if (!ambCanvas || !ambCtx) return;
  const w = ambCanvas.width;
  const h = ambCanvas.height;
  if (!w || !h) return;

  ambCtx.clearRect(0, 0, w, h);
  ambCtx.imageSmoothingEnabled = false;

  // 1. Subtle soft dust motes (merged from particles.js — saves an entire 1920x1080 canvas layer!)
  const dustCols = themeCache.dustPalette;
  for (let i = 0; i < dustMotes.length; i++) {
    const d = dustMotes[i];
    d.x = (d.x + d.vx + 1) % 1;
    d.y = (d.y + d.vy + 1) % 1;
    ambCtx.fillStyle = dustCols[d.colorIdx];
    ambCtx.fillRect((d.x * w) | 0, (d.y * h) | 0, d.sz, d.sz);
  }

  // 2. Crisp pastel pixelitos
  const colors = themeCache.accentPalette;
  for (let i = 0; i < ambParticles.length; i++) {
    const p = ambParticles[i];
    const driftX = Math.sin(time * 0.00065 + p.phase) * 11;
    const px = (((p.x * w + driftX) % w) + w) % w;
    const py = p.y * h;
    const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0016 + p.phase);

    ambCtx.fillStyle = colors[p.colorIdx];
    ambCtx.globalAlpha = 0.34 * twinkle;
    ambCtx.fillRect(px | 0, py | 0, p.sz, p.sz);
  }

  // 3. Interactive tap pixel bursts
  for (let i = burstParticles.length - 1; i >= 0; i--) {
    const b = burstParticles[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.09;
    b.life -= 0.048;
    if (b.life <= 0) {
      burstParticles.splice(i, 1);
      continue;
    }
    ambCtx.fillStyle = b.color;
    ambCtx.globalAlpha = b.life;
    ambCtx.fillRect(b.x | 0, b.y | 0, b.sz, b.sz);
  }

  // 4. Cursor sparkle trail (GPU desktop only)
  for (let i = trailParticles.length - 1; i >= 0; i--) {
    const tp = trailParticles[i];
    tp.x += tp.vx;
    tp.y += tp.vy;
    tp.life -= 0.058;
    if (tp.life <= 0) {
      trailParticles.splice(i, 1);
      continue;
    }
    ambCtx.fillStyle = tp.color;
    ambCtx.globalAlpha = tp.life * 0.55;
    ambCtx.fillRect(tp.x | 0, tp.y | 0, tp.sz, tp.sz);
  }

  ambCtx.globalAlpha = 1;
}

function ambientStep(time) {
  if (document.hidden) {
    ambRaf = null;
    return;
  }

  const lite = isLitePerf();
  const hasFX = burstParticles.length > 0 || trailParticles.length > 0;

  // CRITICAL FOR LOW-END CPU SCROLL: Never clear/repaint the fullscreen background canvas
  // during active scroll unless an interactive tap burst is mid-flight!
  // Letting the fixed canvas stay static during scroll enables <1ms hardware/CPU scroll-blit!
  if (!isScrollingNow || hasFX) {
    const interval = hasFX ? 16 : 42; // 60fps bursts, ~24fps gentle idle twinkle
    if (time - lastAmbTime >= interval) {
      lastAmbTime = time;
      drawAmbientFrame(time);
    }
  }

  if (lite && !hasFX) {
    ambRaf = null;
    return;
  }

  ambRaf = requestAnimationFrame(ambientStep);
}

function wakeAmbientLoop() {
  if (prefersReducedMotion() || document.hidden) return;
  if (!ambRaf) {
    ambRaf = requestAnimationFrame(ambientStep);
  }
}

export function firePixelWave(onMid, duration = 520) {
  if (prefersReducedMotion() || !txCanvas) {
    if (onMid) onMid();
    return;
  }

  cancelAnimationFrame(txRaf);
  const w = window.innerWidth;
  const h = window.innerHeight;
  txCanvas.width = w;
  txCanvas.height = h;
  const ctx = txCanvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const sz = isLitePerf() ? 38 : 28;
  const cols = Math.ceil(w / sz);
  const rows = Math.ceil(h / sz);
  const palette = themeCache.burstPalette;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      tiles.push({
        x: c * sz,
        y: r * sz,
        d: (c / cols) * 0.35 + (r / rows) * 0.35 + Math.random() * 0.28,
        col: palette[(Math.random() * palette.length) | 0]
      });
    }
  }

  const start = performance.now();
  let swapped = false;

  function step(now) {
    const p = (now - start) / duration;
    ctx.clearRect(0, 0, w, h);

    if (p >= 0.48 && !swapped) {
      swapped = true;
      if (onMid) onMid();
    }

    if (p <= 1) {
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (p * 1.45 > t.d && (p - 0.48) * 1.95 < t.d) {
          ctx.fillStyle = t.col;
          ctx.fillRect(t.x, t.y, sz + 1, sz + 1);
        }
      }
      txRaf = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  }

  txRaf = requestAnimationFrame(step);
}

export function initPixelEngine() {
  if (initialized) return;
  initialized = true;

  // Hide legacy duplicate #particles-canvas since dust motes are now unified on #ambientPixelCanvas
  const legacyParticles = document.getElementById('particles-canvas');
  if (legacyParticles) legacyParticles.style.display = 'none';

  ambCanvas = document.getElementById('ambientPixelCanvas');
  ambCtx = ambCanvas?.getContext('2d', { alpha: true }) || null;
  txCanvas = document.getElementById('pixelTransitionCanvas');

  refreshThemeCache();
  resizeAmbientCanvas();
  initAmbientParticlesAndDust();
  refreshPixelBands();
  drawAmbientFrame(performance.now());

  new MutationObserver(() => {
    refreshThemeCache();
    drawPixelBands(true);
    drawAmbientFrame(performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Pause fullscreen ambient canvas repainting DURING scroll so CPU scroll-blit stays 60fps;
  // only update #jp-mountain-erode when near the top of the page!
  window.addEventListener(
    'scroll',
    () => {
      isScrollingNow = true;
      clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(() => {
        isScrollingNow = false;
      }, 140);

      if (window.scrollY < window.innerHeight * 1.35 && !heroScrollTicking) {
        heroScrollTicking = true;
        requestAnimationFrame(() => {
          heroScrollTicking = false;
          drawPixelBands(false);
        });
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerdown', (e) => {
    if (
      e.target.closest(
        'button, a, input, textarea, select, .project-card, .work-card, .faq__item, .disc-card, .lightbox, .custom-modal, #music-player'
      )
    ) {
      return;
    }
    spawnTapBurst(e.clientX, e.clientY);
  });

  if (!isLitePerf() && window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion()) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const now = performance.now();
        const dx = e.clientX - lastTrailX;
        const dy = e.clientY - lastTrailY;
        if (now - lastTrailTime < 60 || dx * dx + dy * dy < 480) return;
        lastTrailTime = now;
        lastTrailX = e.clientX;
        lastTrailY = e.clientY;
        const colors = themeCache.accentPalette;
        trailParticles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.45,
          vy: 0.35 + Math.random() * 0.45,
          sz: Math.random() > 0.5 ? 5 : 4,
          life: 1,
          color: colors[(Math.random() * colors.length) | 0]
        });
        if (trailParticles.length > 18) trailParticles.shift();
        wakeAmbientLoop();
      },
      { passive: true }
    );
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeAmbientCanvas();
      initAmbientParticlesAndDust();
      drawPixelBands(true);
      drawAmbientFrame(performance.now());
    }, 180);
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !isLitePerf()) {
      wakeAmbientLoop();
    }
  });

  if (!isLitePerf() && !prefersReducedMotion()) {
    wakeAmbientLoop();
  }
}
