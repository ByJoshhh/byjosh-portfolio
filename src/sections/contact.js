/**
 * Contact section — Pixel × Apple Liquid Glass Commission Hub with real Web3Forms,
 * PayPal badge, animated mascot GIFs, GD stamp & walking Haimiya finale.
 */
import { firePixelWave, showToast } from '../utils/pixelEngine.js';

export function initContact() {
  const section = document.getElementById('contact');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="contact__content fade-up">

        <!-- Left Column: Direct Contact, Payment, Socials & Real Mascot GIFs -->
        <div class="contact__left">
          <div class="sec-head-wrap" style="margin-bottom: 12px;">
            <div class="head-pixelitos" data-px-drift="1"><i></i><i></i><i></i><i></i></div>
            <span class="chapter-num">07 &mdash; <span class="lang-en">Let's Create</span><span class="lang-es">Hablemos</span></span>
            <h2 class="section__title"><span class="lang-en">Get in <span class="blue">touch</span></span><span class="lang-es">Ponte en <span class="blue">contacto</span></span></h2>
          </div>

          <p class="contact__pitch">
            <span class="lang-en">If you are interested in a particular design, don't hesitate to get in touch with me ;)</span>
            <span class="lang-es">Si te interesa algún diseño en particular, no dudes en ponerte en contacto conmigo ;)</span>
          </p>

          <div class="contact__details">
            <button type="button" class="glass contact__row-pill" id="copy-email-row">
              <span class="contact__detail-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </span>
              <span>byjoshhh456@gmail.com</span>
              <span class="mono contact__copy-hint"><span class="lang-en">COPY</span><span class="lang-es">COPIAR</span></span>
            </button>

            <div class="glass contact__row-pill contact__row-pill--static">
              <span class="contact__detail-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </span>
              <span>United States</span>
            </div>

            <div class="glass contact__row-pill contact__row-pill--static">
              <span class="contact__detail-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </span>
              <span><span class="lang-en">Fast turnaround time (2–4 days)</span><span class="lang-es">Entregas rápidas (2–4 días)</span></span>
            </div>
          </div>

          <div class="contact__payment-row">
            <span class="contact__meta-label mono">
              <span class="lang-en">Payment</span><span class="lang-es">Pago</span>
            </span>
            <div class="glass contact__payment-pill">
              <img src="/images/paypal.webp" alt="PayPal" width="70" height="22" style="height: 18px; width: auto; object-fit: contain;">
              <span class="pop-pill mono" style="margin:0;">
                <span class="lang-en">ONLY</span><span class="lang-es">EXCLUSIVO</span>
              </span>
            </div>
          </div>

          <div class="contact__socials">
            <a href="https://x.com/ByJoshDES" target="_blank" rel="noopener" class="btn btn-glass contact__social-btn" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              <span>Twitter</span>
            </a>
            <a href="https://www.youtube.com/@ByJoshhh" target="_blank" rel="noopener" class="btn btn-glass contact__social-btn" aria-label="YouTube">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z"/></svg>
              <span>YouTube</span>
            </a>
            <a href="https://www.behance.net/byjoshhh_" target="_blank" rel="noopener" class="btn btn-glass contact__social-btn" aria-label="Behance">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M10.15 11.23c1.55-.47 2.37-1.39 2.37-2.91 0-2.31-1.61-3.32-4.07-3.32H3.5v14h5.27c2.61 0 4.29-1.22 4.29-3.53 0-1.85-1.12-2.95-2.91-3.24zM6.63 7.6h1.74c1.07 0 1.74.45 1.74 1.34 0 1-.72 1.44-1.85 1.44H6.63V7.6zm2.02 8.97H6.63v-3.03h2.02c1.23 0 2.05.5 2.05 1.54 0 1.05-.79 1.49-2.05 1.49zm11.85-5.9v-2.04h-4.32v2.04h4.32zM16.18 11.96c-1.82 0-3.06 1.35-3.06 3.42 0 2.12 1.31 3.45 3.19 3.45 1.57 0 2.62-.88 2.91-2.12h-2.73c-.15.46-.5.71-1.02.71-.62 0-1.05-.41-1.17-1.18h5.23c.04-.26.06-.55.06-.88 0-2.1-.96-3.4-3.41-3.4zm-1.02 2.31c.14-.64.54-1.08 1.04-1.08.52 0 .91.43 1 1.08h-2.04z"/></svg>
              <span>Behance</span>
            </a>
            <button type="button" class="btn btn-glass contact__social-btn" id="copy-discord-btn" title="Discord: byjoshhhh_0923" aria-label="Discord">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M19.14 5.96a16.63 16.63 0 0 0-4.14-1.28.16.16 0 0 0-.17.08c-.18.32-.38.74-.53 1.07a15.82 15.82 0 0 0-4.6 0c-.15-.33-.35-.75-.53-1.07a.16.16 0 0 0-.17-.08 16.63 16.63 0 0 0-4.14 1.28.16.16 0 0 0-.07.06C2.61 9.94 1.83 13.8 2.15 17.6a.2.2 0 0 0 .08.15 16.7 16.7 0 0 0 5.06 2.56.16.16 0 0 0 .17-.05c.4-.55.77-1.13 1.1-1.74a.16.16 0 0 0-.08-.22 11.23 11.23 0 0 1-1.6-.76.16.16 0 0 1-.01-.27c.1-.08.21-.17.31-.25a.15.15 0 0 1 .16-.02c3.34 1.53 6.95 1.53 10.27 0a.15.15 0 0 1 .16.02c.1.08.21.17.31.25a.16.16 0 0 1-.01.27 11.23 11.23 0 0 1-1.6.76.16.16 0 0 0-.08.22c.33.61.7 1.19 1.1 1.74a.16.16 0 0 0 .17.05 16.7 16.7 0 0 0 5.06-2.56.2.2 0 0 0 .08-.15c.37-4.3-.96-8.15-2.82-11.58a.16.16 0 0 0-.07-.06zm-10.42 8.7c-1.06 0-1.93-.95-1.93-2.12s.86-2.12 1.93-2.12c1.08 0 1.94.96 1.93 2.12 0 1.17-.86 2.12-1.93 2.12zm6.56 0c-1.06 0-1.93-.95-1.93-2.12s.86-2.12 1.93-2.12c1.08 0 1.94.96 1.93 2.12 0 1.17-.86 2.12-1.93 2.12z"/></svg>
              <span>Discord</span>
            </button>
          </div>

          <div class="contact__mascots">
            <div class="contact__mascot-frame">
              <img src="/images/haimiya-senpai-haimiya.anim.webp" alt="Haimiya Anime Character" width="498" height="282" loading="lazy" decoding="async">
            </div>
            <div class="contact__mascot-frame">
              <img src="/images/remielle.anim.webp" alt="Remielle Anime Character" width="374" height="374" loading="lazy" decoding="async">
            </div>
          </div>
        </div>

        <!-- Right Column: Apple Liquid Glass Commission Form -->
        <form action="https://api.web3forms.com/submit" method="POST" class="glass contact__form" id="contact-form">
          <div class="contact__form-header">
            <h3 class="contact__form-title">
              <span class="lang-en">Start a Commission</span>
              <span class="lang-es">Iniciar una Comisión</span>
            </h3>
            <p class="contact__form-sub">
              <span class="lang-en">Describe your idea and I'll reply as soon as possible.</span>
              <span class="lang-es">Describe tu idea y te responderé lo antes posible.</span>
            </p>
          </div>

          <input type="hidden" name="access_key" value="48ac47a8-077b-4431-ac61-a6fb68fa626b">
          <input type="checkbox" name="botcheck" class="hidden" style="display: none;">

          <div class="form-row">
            <div class="form-group">
              <label class="form-label mono" for="contact-name"><span class="lang-en">Name</span><span class="lang-es">Nombre</span></label>
              <input type="text" class="form-input" id="contact-name" name="name" placeholder="Josh / Sunix..." required>
            </div>
            <div class="form-group">
              <label class="form-label mono" for="contact-email"><span class="lang-en">Email</span><span class="lang-es">Correo</span></label>
              <input type="email" class="form-input" id="contact-email" name="email" placeholder="you@example.com" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label mono" for="contact-subject"><span class="lang-en">Service / Subject</span><span class="lang-es">Servicio / Asunto</span></label>
            <input type="text" class="form-input" id="contact-subject" name="subject" placeholder="GD Thumbnail, Header, Esports Banner...">
          </div>

          <div class="form-group">
            <label class="form-label mono" for="contact-message"><span class="lang-en">Project Details</span><span class="lang-es">Detalles del Proyecto</span></label>
            <textarea class="form-textarea" id="contact-message" name="message" placeholder="References, colors, text or style you have in mind... / Referencias, colores, texto o estilo que tienes en mente..." required></textarea>
          </div>

          <button type="submit" class="btn btn--primary form-submit" id="contact-submit">
            <span class="lang-en">Send Message &rarr;</span><span class="lang-es">Enviar Mensaje &rarr;</span>
          </button>
        </form>

      </div>

      <div class="contact__bottom-row fade-up">
        <div class="footer-stamp">
          <a onclick="document.getElementById('projects').scrollIntoView({behavior: 'smooth'}); setTimeout(() => document.querySelector('.filter-btn[data-filter=\\'geometry-dash\\']')?.click(), 400);" style="display: inline-block;">
            <img src="/images/logo%20-%20Geometry%20dash%20thumbnails.webp" alt="Geometry Dash Thumbnails Stamp" width="320" height="86">
          </a>
        </div>

        <div class="contact__mini-walker walker-enter" aria-hidden="true">
          <img
            src="/images/personaje_caminando.anim.webp"
            alt=""
            width="211"
            height="348"
            loading="lazy"
            decoding="async"
            onerror="if(this.src.indexOf('personaje_caminando.gif')===-1){this.src='/images/personaje_caminando.gif';}"
          >
        </div>
      </div>
    </div>
  `;

  section.querySelector('#copy-email-row')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('byjoshhh456@gmail.com').catch(() => {});
    const isEs = document.body.classList.contains('lang-es');
    showToast(isEs ? 'Correo copiado: byjoshhh456@gmail.com' : 'Email copied: byjoshhh456@gmail.com');
  });

  section.querySelector('#copy-discord-btn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('byjoshhhh_0923').catch(() => {});
    const isEs = document.body.classList.contains('lang-es');
    showToast(isEs ? 'Discord copiado: byjoshhhh_0923' : 'Discord copied: byjoshhhh_0923');
  });

  const form = document.getElementById('contact-form');
  const successModal = document.getElementById('success-modal');
  const successClose = document.getElementById('success-close');

  successClose?.addEventListener('click', () => {
    successModal?.classList.remove('active');
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const orig = btn.innerHTML;

    const COOLDOWN_MS = 15 * 60 * 1000;
    const lastSent = localStorage.getItem('byjosh_last_email_sent');
    if (lastSent && Date.now() - parseInt(lastSent, 10) < COOLDOWN_MS) {
      btn.innerHTML = '<span class="lang-en">Wait 15 mins to send again</span><span class="lang-es">Espera 15 mins para enviar de nuevo</span>';
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
      }, 4000);
      return;
    }

    btn.innerHTML = '<span class="lang-en">Sending...</span><span class="lang-es">Enviando...</span>';
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        localStorage.setItem('byjosh_last_email_sent', Date.now().toString());
        btn.innerHTML = orig;
        form.reset();
        firePixelWave(() => {
          successModal?.classList.add('active');
        }, 520);
      } else {
        btn.innerHTML = '<span class="lang-en">Error :(</span><span class="lang-es">Error :(</span>';
        btn.style.background = '#ef4444';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.background = '';
        }, 4000);
      }
    } catch {
      btn.innerHTML = '<span class="lang-en">Error :(</span><span class="lang-es">Error :(</span>';
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
      }, 4000);
    }
  });
}
