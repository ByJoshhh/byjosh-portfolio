import { isLitePerf } from '../utils/perfMode.js';

export function initSakura() {
  const container = document.getElementById('sakura-container');
  if (!container) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const isMobile = window.innerWidth <= 768;
  const lite = isLitePerf();
  const numPetals = isMobile ? 5 : lite ? 6 : 10;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < numPetals; i++) {
    const petal = document.createElement('div');
    petal.className = 'sakura-petal';
    petal.style.left = `${(Math.random() * 98).toFixed(1)}vw`;
    petal.style.animationDuration = `${(Math.random() * 6 + 8).toFixed(1)}s`;
    petal.style.animationDelay = `${(Math.random() * 12).toFixed(1)}s`;
    petal.style.animationName = 'fallSakura';
    petal.style.animationTimingFunction = 'linear';
    petal.style.animationIterationCount = 'infinite';
    const size = isMobile ? Math.random() * 5 + 7 : Math.random() * 7 + 8;
    petal.style.width = `${size.toFixed(1)}px`;
    petal.style.height = `${size.toFixed(1)}px`;
    frag.appendChild(petal);
  }
  container.appendChild(frag);

  document.addEventListener('visibilitychange', () => {
    const state = document.hidden ? 'paused' : 'running';
    container.querySelectorAll('.sakura-petal').forEach((p) => {
      p.style.animationPlayState = state;
    });
  });
}
