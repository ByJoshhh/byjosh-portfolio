/**
 * Footer — Liquid Glass strip matching Pixel × Apple Liquid Glass design.
 */
import { showToast } from '../utils/pixelEngine.js';

export function initFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer__container glass">
      <div class="footer__top">
        <a href="#hero" class="footer__logo">By<span>Josh.</span></a>
        <div class="footer__nav">
          <a href="#projects"><span class="lang-en">Work</span><span class="lang-es">Obras</span></a>
          <a href="#about"><span class="lang-en">About</span><span class="lang-es">Sobre mí</span></a>
          <a href="#services"><span class="lang-en">Services</span><span class="lang-es">Servicios</span></a>
          <a href="#pricing"><span class="lang-en">Pricing</span><span class="lang-es">Precios</span></a>
          <a href="#contact"><span class="lang-en">Contact</span><span class="lang-es">Contacto</span></a>
        </div>
      </div>
      <div class="footer__bottom">
        <p>&copy; ${new Date().getFullYear()} ByJosh. <span class="lang-en">All rights reserved.</span><span class="lang-es">Todos los derechos reservados.</span></p>
        <div class="footer__socials mono">
          <a href="https://x.com/ByJoshDES" target="_blank" rel="noopener" aria-label="Twitter (X)">X</a>
          <a href="https://www.youtube.com/@ByJoshhh" target="_blank" rel="noopener" aria-label="YouTube">YT</a>
          <a href="https://www.behance.net/byjoshhh_" target="_blank" rel="noopener" aria-label="Behance">BE</a>
          <a href="javascript:void(0)" id="footer-discord-copy" aria-label="Discord" title="Discord: byjoshhhh_0923">DC</a>
          <a href="?admin" id="footer-admin-trigger" aria-label="Admin Panel" title="Admin Panel" style="opacity: 0.28; display: inline-flex; align-items: center; justify-content: center; margin-left: 6px; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='0.28'">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          </a>
        </div>
      </div>
    </div>
  `;

  footer.querySelector('#footer-discord-copy')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('byjoshhhh_0923').catch(() => {});
    const isEs = document.body.classList.contains('lang-es');
    showToast(isEs ? 'Discord copiado: byjoshhhh_0923' : 'Discord copied: byjoshhhh_0923');
  });
}
