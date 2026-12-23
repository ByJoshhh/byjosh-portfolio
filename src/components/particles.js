/**
 * Ambient dust particles are now unified directly onto #ambientPixelCanvas in pixelEngine.js
 * to eliminate a duplicate 1920x1080 fullscreen RGBA canvas compositing pass on low-end CPUs.
 */
export function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (canvas) canvas.style.display = 'none';
}
