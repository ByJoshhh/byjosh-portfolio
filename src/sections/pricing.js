/**
 * Pricing section — Studio.Drop double-rim grouped cards with multicolor accents.
 */
import { getPricingPlans, getCachedPricingPlans } from '../utils/cmsDB.js';
import { scrollObserver } from '../utils/animations.js';
import { showToast } from '../utils/pixelEngine.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function initPricing() {
  const section = document.getElementById('pricing');
  if (!section) return;

  const initialPlans = getCachedPricingPlans();
  renderPricing(section, initialPlans);

  getPricingPlans().then((freshPlans) => {
    if (freshPlans && Array.isArray(freshPlans) && freshPlans.length > 0) {
      renderPricing(section, freshPlans);
    }
  }).catch((err) => {
    console.warn('Background getPricingPlans error:', err);
  });

  window.addEventListener('byjosh:pricing_updated', async () => {
    const updatedPlans = await getPricingPlans();
    renderPricing(section, updatedPlans);
  });
}

export function renderPricing(section, plans) {
  const gridHtml = (plans || []).map((p, idx) => {
    const isPop = Boolean(p.popular);
    const isPrimary = idx === 0 || isPop;
    const priceFormatted = `$${Number(p.price).toFixed(2).replace(/\.00$/, '')}`;
    const pkgLabelEn = `${p.title_en} (${priceFormatted} USD)`;
    const pkgLabelEs = `${p.title_es} (${priceFormatted} USD)`;
    const cardClass = `glass pricing-card ${isPop ? 'pricing-card--popular' : ''}`;
    const btnClass = isPrimary ? 'btn btn--primary' : 'btn btn-glass';
    const badgeHtml = isPop ? `
      <span class="pop-pill mono">POPULAR</span>
    ` : '';

    return `
      <div class="${cardClass}">
        <div>
          <div class="pricing-card__head">
            ${badgeHtml}
          </div>
          <h3 class="pricing-card__title">
            <span class="lang-en">${escapeHtml(p.title_en)}</span><span class="lang-es">${escapeHtml(p.title_es)}</span>
          </h3>
          <p class="pricing-card__cat">
            <span class="lang-en">${escapeHtml(p.category_en)}</span><span class="lang-es">${escapeHtml(p.category_es)}</span>
          </p>
          <div class="pricing__amount tabular">
            ${priceFormatted}<span class="pricing__currency"> USD</span>
          </div>
        </div>
        <button type="button" class="${btnClass} pricing-order-btn" data-pkg-en="${escapeHtml(pkgLabelEn)}" data-pkg-es="${escapeHtml(pkgLabelEs)}" style="width: 100%;">
          <span class="lang-en">Order Now</span><span class="lang-es">Ordenar Ahora</span>
        </button>
      </div>
    `;
  }).join('');

  section.innerHTML = `
    <div class="container">
      <div class="sec-head-row fade-up">
        <div class="sec-head-wrap">
          <div class="head-pixelitos" data-px-drift="-1"><i></i><i></i><i></i><i></i></div>
          <span class="chapter-num">04 &mdash; <span class="lang-en">Commissions</span><span class="lang-es">Tarifas</span></span>
          <h2 class="section__title"><span class="lang-en">Commission <span class="blue">Menu</span></span><span class="lang-es">Menú de <span class="blue">Comisiones</span></span></h2>
        </div>
        <span class="pill-tag"><span class="lang-en">Offers Coming Soon</span><span class="lang-es">Ofertas Próximamente</span></span>
      </div>

      <div class="pricing__grid stagger-children fade-up">
        ${gridHtml}
      </div>

      <div class="pricing__guarantees fade-up">
        <div class="glass pricing-note">
          <p class="pricing-note__title">
            <span class="pricing-note__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </span>
            <span class="lang-en">Maximum Price Guarantee</span><span class="lang-es">Garantía de Precio Máximo</span>
          </p>
          <p class="pricing-note__text">
            <span class="lang-en">The prices shown above are the <strong>absolute maximum</strong> you will pay. The final price is completely negotiable and may be lower depending on the specific requirements or simplicity of your project, but it will never go higher than what is stated here.</span>
            <span class="lang-es">Los precios plasmados arriba son lo <strong>máximo</strong> que pagarás. El precio final es totalmente negociable hacia abajo dependiendo de la simplicidad o los requisitos de tu proyecto, pero te garantizo que nunca subirán a más de lo que ves aquí.</span>
          </p>
        </div>

        <div class="glass pricing-note">
          <p class="pricing-note__title">
            <span class="pricing-note__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </span>
            <span class="lang-en">100% Delivery &amp; Quality Guarantee</span><span class="lang-es">100% Garantía de Entrega y Calidad</span>
          </p>
          <p class="pricing-note__text">
            <span class="lang-en">The most important thing is to deliver exactly what the client asks for. Based on that, the final result will fully reflect the agreed price, ensuring you receive a polished design worth every penny.</span>
            <span class="lang-es">Lo más importante aquí es entregar exactamente lo que el cliente pida. En base a eso, el rendimiento cumplirá al 100% con el precio acordado, asegurando que recibas un diseño pulido que valga cada centavo.</span>
          </p>
        </div>
      </div>
    </div>
  `;

  section.querySelectorAll('.pricing-order-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isEs = document.body.classList.contains('lang-es');
      const pkg = isEs ? btn.dataset.pkgEs : btn.dataset.pkgEn;
      const subjectInput = document.getElementById('contact-subject');
      if (subjectInput && pkg) {
        subjectInput.value = pkg;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      showToast(isEs ? `Seleccionado: ${pkg}` : `Pre-filled: ${pkg}`);
    });
  });

  if (scrollObserver) {
    section.querySelectorAll('.fade-up, .fade-in, .scale-in, .stagger-children, .decode-text, .reveal-slide-left, .reveal-unfold').forEach((el) => {
      scrollObserver.observe(el);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
        el.classList.add('visible');
      }
    });
  } else if (document.body.classList.contains('loaded')) {
    section.querySelectorAll('.fade-up, .stagger-children, .reveal-slide-left, .reveal-unfold').forEach((el) => {
      el.classList.add('visible');
    });
  }
}
