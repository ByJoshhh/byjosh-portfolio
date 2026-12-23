import { setupGlitchDecode, runGlitchOnElement } from '../utils/glitch.js';
import { firePixelWave } from '../utils/pixelEngine.js';

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  navbar.innerHTML = `
    <div class="navbar__container">
      <a href="#" class="navbar__logo" id="navbar-logo">By<span class="text-gradient decode-text" data-text="Josh.">Josh.</span></a>
      <div class="navbar__menu" id="nav-menu">
        <a href="#projects" class="navbar__link"><span class="lang-en">Work</span><span class="lang-es">Trabajo</span></a>
        <a href="#about" class="navbar__link"><span class="lang-en">About</span><span class="lang-es">Sobre mí</span></a>
        <a href="#services" class="navbar__link"><span class="lang-en">Services</span><span class="lang-es">Servicios</span></a>
        <a href="#pricing" class="navbar__link"><span class="lang-en">Pricing</span><span class="lang-es">Precios</span></a>
        <a href="#reviews" class="navbar__link"><span class="lang-en">Reviews</span><span class="lang-es">Reseñas</span></a>
        <a href="#faq" class="navbar__link"><span class="lang-en">FAQ</span><span class="lang-es">FAQ</span></a>
        <a href="#contact" class="navbar__link"><span class="lang-en">Contact</span><span class="lang-es">Contacto</span></a>
        <span class="navbar__actions-divider" aria-hidden="true"></span>
        <button id="theme-toggle" class="navbar__icon-btn" aria-label="Toggle Theme">
          <svg id="theme-icon-moon" viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          <svg id="theme-icon-sun" viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="display:none"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        </button>
        <button id="lang-toggle" class="navbar__icon-btn">
          <span class="lang-en">ES</span><span class="lang-es">EN</span>
        </button>
        <a href="#contact" class="btn btn--primary navbar__cta">
          <span class="lang-en">Commission</span><span class="lang-es">Cotizar</span>
        </a>
      </div>
      <button class="navbar__toggle" id="nav-toggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;

  setupGlitchDecode(navbar);

  const logoLink = navbar.querySelector('#navbar-logo');
  const logoSpan = navbar.querySelector('#navbar-logo .decode-text');
  if (logoLink && logoSpan) {
    logoLink.addEventListener('mouseenter', () => {
      runGlitchOnElement(logoSpan);
    });
  }

  let scrollTicking = false;
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 40);

      if (progressBar) {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollHeight > 0 ? Math.min(1, Math.max(0, y / scrollHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      scrollTicking = false;
    });
  }, { passive: true });

  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const langToggle = document.getElementById('lang-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const moonIcon = document.getElementById('theme-icon-moon');
  const sunIcon = document.getElementById('theme-icon-sun');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (moonIcon && sunIcon) {
      moonIcon.style.display = theme === 'light' ? '' : 'none';
      sunIcon.style.display = theme === 'dark' ? '' : 'none';
    }
  }

  // Default to Haimiya White & Blue Liquid Glass ('light') unless user toggles
  const storedTheme = localStorage.getItem('byjosh_theme_v2') || 'light';
  applyTheme(storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      firePixelWave(() => {
        applyTheme(newTheme);
        localStorage.setItem('byjosh_theme_v2', newTheme);
      }, 540);
    });
  }

  const storedLang = localStorage.getItem('byjosh_lang');
  if (storedLang === 'es') {
    document.body.classList.add('lang-es');
  } else if (storedLang === 'en') {
    document.body.classList.remove('lang-es');
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      document.body.classList.toggle('lang-es');
      const isEs = document.body.classList.contains('lang-es');
      localStorage.setItem('byjosh_lang', isEs ? 'es' : 'en');
      window.dispatchEvent(new CustomEvent('byjosh:langchange', { detail: { lang: isEs ? 'es' : 'en' } }));
    });
  }

  toggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (menu?.classList.contains('active') && !menu.contains(e.target) && e.target !== toggle) {
      toggle?.classList.remove('active');
      menu.classList.remove('active');
    }
  });

  menu?.querySelectorAll('.navbar__link, #theme-toggle, #lang-toggle').forEach((el) => {
    el.addEventListener('click', () => {
      toggle?.classList.remove('active');
      menu.classList.remove('active');
    });
  });
}
