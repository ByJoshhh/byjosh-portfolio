/**
 * Cyber character decode / glitch effect utility
 * Uses cancelable requestAnimationFrame + textContent (zero forced reflow)
 * so rapid slide switching stays locked at 60fps.
 */
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/#*+';

export function runGlitchOnElement(target) {
  if (!target) return;

  // Cancel any in-flight decode on this element so rapid clicks never stack
  if (target._glitchRaf) {
    cancelAnimationFrame(target._glitchRaf);
    target._glitchRaf = 0;
  }

  const originalHtml = target.dataset.originalHtml ?? target.innerHTML;
  const originalText = target.dataset.text ?? target.textContent.trim();
  target.dataset.originalHtml = originalHtml;
  target.dataset.text = originalText;

  const len = originalText.length;
  if (!len) return;

  let iteration = 0;
  let lastTick = 0;
  const stepMs = 28;
  const stepAdvance = Math.max(0.65, len / 10);

  const tick = (now) => {
    if (!lastTick || now - lastTick >= stepMs) {
      lastTick = now;
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = originalText[i];
        if (ch === ' ') {
          out += ' ';
        } else if (i < iteration) {
          out += ch;
        } else {
          out += CHARS[(Math.random() * CHARS.length) | 0];
        }
      }
      target.textContent = out;

      if (iteration >= len) {
        target.innerHTML = originalHtml;
        target._glitchRaf = 0;
        return;
      }
      iteration += stepAdvance;
    }
    target._glitchRaf = requestAnimationFrame(tick);
  };

  target._glitchRaf = requestAnimationFrame(tick);
}

export function setupGlitchDecode(container = document, { autoRun = true } = {}) {
  if (!container) return;
  const targets = container.querySelectorAll('.decode-text');
  targets.forEach((target) => {
    if (!target._hasGlitchHover) {
      target._hasGlitchHover = true;
      target.addEventListener('mouseenter', () => {
        runGlitchOnElement(target);
      });
    }
    // Only auto-run on visible elements (skips hidden .lang-en / .lang-es spans)
    if (autoRun && target.getClientRects().length > 0) {
      runGlitchOnElement(target);
    }
  });
}
