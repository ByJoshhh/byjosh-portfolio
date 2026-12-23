/**
 * Animates numeric counters from 0 to their data-target value with easing.
 * Triggered when the element enters the viewport.
 */
export function animateCounters() {
  const counters = document.querySelectorAll('.stat-card__number[data-target], [data-counter][data-target]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const runCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    if (!Number.isFinite(target)) return;

    const decimals = parseInt(el.dataset.dec || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (reduced) {
      el.textContent = (decimals > 0 ? target.toFixed(decimals) : Math.round(target).toLocaleString()) + suffix;
      return;
    }

    const duration = 1150;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      el.textContent =
        (decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString()) +
        suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  counters.forEach((c) => {
    const target = parseFloat(c.dataset.target);
    if (!Number.isFinite(target)) return;
    observer.observe(c);
  });
}
