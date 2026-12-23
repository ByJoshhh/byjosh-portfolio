/**
 * Custom Cursor — Sleep-on-settle rAF loop (0% CPU when mouse is idle, skipped on touch devices).
 */
export function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');
  if (!dot || !outline) return;

  // Never run custom cursor or rAF loop on touch / mobile devices
  if (!window.matchMedia('(pointer: fine)').matches) {
    dot.style.display = 'none';
    outline.style.display = 'none';
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX;
  let dotY = mouseY;
  let outlineX = mouseX;
  let outlineY = mouseY;
  let isHovering = false;
  let currentScale = 1;
  let rafId = null;

  const wake = () => {
    if (!rafId) rafId = requestAnimationFrame(loop);
  };

  const loop = () => {
    dotX += (mouseX - dotX) * 0.72;
    dotY += (mouseY - dotY) * 0.72;
    outlineX += (mouseX - outlineX) * 0.18;
    outlineY += (mouseY - outlineY) * 0.18;

    const targetScale = isHovering ? 1.45 : 1;
    currentScale += (targetScale - currentScale) * 0.2;

    dot.style.transform = `translate3d(${(dotX - 4).toFixed(1)}px, ${(dotY - 4).toFixed(1)}px, 0)`;
    outline.style.transform = `translate3d(${outlineX.toFixed(1)}px, ${outlineY.toFixed(1)}px, 0) scale(${currentScale.toFixed(3)})`;

    // Sleep automatically once settled — 0% idle CPU!
    if (
      Math.abs(mouseX - outlineX) > 0.2 ||
      Math.abs(mouseY - outlineY) > 0.2 ||
      Math.abs(targetScale - currentScale) > 0.005
    ) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      wake();
    },
    { passive: true }
  );

  // Single lightweight hover check via pointerover/pointerout delegation (no per-element listener leak)
  const INTERACTIVE = 'a, button, .filter-btn, .project-card, .craft-row, input, textarea';

  document.addEventListener(
    'pointerover',
    (e) => {
      if (e.target.closest?.(INTERACTIVE)) {
        if (!isHovering) {
          isHovering = true;
          outline.classList.add('hovering');
          wake();
        }
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      if (e.target.closest?.(INTERACTIVE) && !e.relatedTarget?.closest?.(INTERACTIVE)) {
        if (isHovering) {
          isHovering = false;
          outline.classList.remove('hovering');
          wake();
        }
      }
    },
    { passive: true }
  );

  document.addEventListener('click', () => {
    isHovering = false;
    outline.classList.remove('hovering');
    wake();
  });
}
