/**
 * FAQ section — 2-column split editorial layout with Liquid Glass accordion cards.
 */
export function initFaq() {
  const section = document.getElementById('faq');
  if (!section) return;

  const faqs = [
    {
      q: {
        en: 'How long does it take to deliver a design?',
        es: '¿Cuánto tiempo tardas en entregar un diseño?'
      },
      a: {
        en: 'It depends on the complexity and the current waiting list, but normally between 2 and 4 business days.',
        es: 'Depende de la complejidad y la lista de espera actual, pero normalmente entre 2 y 4 días hábiles.'
      }
    },
    {
      q: {
        en: 'How do revisions or changes work?',
        es: '¿Cómo funcionan las revisiones o cambios?'
      },
      a: {
        en: 'There is no limit to changes. Any revision requested by the client will be made. Mostly at the time of payment, a sketch is made and shared with the client (as a base idea), depending on the required style. The client has the freedom to make any change they like.',
        es: 'No hay límite de cambios. Se le enviará cualquier revisión que requiera el cliente. Más que nada en la hora que él paga, se empieza a elaborar un borrador en el cual se le compartirá al cliente (como una idea base), dependiendo del estilo que requiera. El cliente tiene la libertad de hacer cualquier cambio que guste.'
      }
    },
    {
      q: {
        en: 'Do you provide the source files (PSD or .blend)?',
        es: '¿Entregas los archivos editables (PSD o .blend)?'
      },
      a: {
        en: 'By default I deliver the final high resolution image (.PNG or .JPG). The source files have an additional cost that we can negotiate.',
        es: 'Por defecto entrego la imagen final en alta resolución (.PNG o .JPG). Los archivos editables tienen un costo adicional que podemos negociar.'
      }
    },
    {
      q: {
        en: 'Do I have to pay upfront?',
        es: '¿Tengo que pagar por adelantado?'
      },
      a: {
        en: 'Normally I ask for a 50% advance to schedule your order, and the remaining 50% when the final design is approved and ready to be sent. But it is recommended to give the full payment (as it suits the client).',
        es: 'Normalmente pido un anticipo del 50% para agendar tu pedido, y el restante 50% cuando el diseño final está aprobado y listo para enviarse. Pero lo recomendable es dar el pago completo (como se acomode el cliente).'
      }
    }
  ];

  section.innerHTML = `
    <div class="container">
      <div class="faq__layout">
        <div class="faq__intro fade-up">
          <div class="sec-head-wrap">
            <div class="head-pixelitos" data-px-drift="-1"><i></i><i></i><i></i><i></i></div>
            <span class="chapter-num">06 &mdash; <span class="lang-en">Got Doubts?</span><span class="lang-es">¿Tienes Dudas?</span></span>
            <h2 class="section__title"><span class="lang-en">Frequently Asked <span class="blue">Questions</span></span><span class="lang-es">Preguntas <span class="blue">Frecuentes</span></span></h2>
          </div>
          <p class="faq__helper">
            <span class="lang-en">Everything you need to know about turnaround times, unlimited revisions, source files and payment options before ordering.</span>
            <span class="lang-es">Todo lo que necesitas saber sobre tiempos de entrega, revisiones ilimitadas, editables y métodos de pago antes de cotizar.</span>
          </p>
          <button onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})" class="btn btn-glass">
            <span class="lang-en">Ask Directly &rarr;</span>
            <span class="lang-es">Preguntar Directo &rarr;</span>
          </button>
        </div>

        <div class="faq__list stagger-children fade-up">
          ${faqs.map((faq, idx) => `
            <div class="glass faq__item ${idx === 1 ? 'is-open' : ''}">
              <button class="faq__question" type="button" aria-expanded="${idx === 1 ? 'true' : 'false'}">
                <span><span class="lang-en">${faq.q.en}</span><span class="lang-es">${faq.q.es}</span></span>
                <span class="faq__plus" aria-hidden="true">+</span>
              </button>
              <div class="faq__answer-grid">
                <div class="faq__answer-inner">
                  <p class="faq__answer-text">
                    <span class="lang-en">${faq.a.en}</span><span class="lang-es">${faq.a.es}</span>
                  </p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  const faqItems = section.querySelectorAll('.faq__item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq__question');
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.faq__question')?.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });
}
