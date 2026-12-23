/**
 * Services — Pixel × Apple Liquid Glass Interactive Disciplines Showcase
 */
import { buildPixelBiteSvg } from '../utils/pixelEngine.js';

export function initServices() {
  const section = document.getElementById('services');
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="sec-head-row fade-up">
        <div class="sec-head-wrap">
          <div class="head-pixelitos" data-px-drift="1"><i></i><i></i><i></i><i></i></div>
          <span class="chapter-num">03 &mdash; <span class="lang-en">Disciplines</span><span class="lang-es">Especialidades</span></span>
          <h2 class="section__title"><span class="lang-en">What I <span class="blue">craft</span></span><span class="lang-es">Lo que <span class="blue">creo</span></span></h2>
        </div>
        <p class="section__lead"><span class="lang-en">Hover or tap each discipline to explore matching works.</span><span class="lang-es">Pasa el cursor o toca cada disciplina para ver obras de ese estilo.</span></p>
      </div>

      <div class="craft-showcase">
        <article class="glass craft-row fade-up" onclick="document.getElementById('projects').scrollIntoView({behavior:'smooth'}); setTimeout(()=>document.querySelector('.filter-btn[data-filter=\\'geometry-dash\\']')?.click(), 350);">
          <div class="craft-row__left">
            <span class="craft-row__idx mono">01</span>
            <div class="craft-row__icon">
              <img src="/images/favicongd.svg" alt="Geometry Dash Icon" style="width: 22px; height: 22px; object-fit: contain;">
            </div>
            <div class="craft-row__text">
              <h3 class="craft-row__title"><span class="lang-en">Thumbnail Design</span><span class="lang-es">Diseño de Miniaturas</span></h3>
              <p class="craft-row__desc"><span class="lang-en">Geometry Dash exclusive thumbnails, if you require any other style of thumbnail you are completely free to choose ;)</span><span class="lang-es">Miniaturas exclusivamente de Geometry Dash; si requieres algún otro estilo de miniatura eres totalmente libre de elegir ;)</span></p>
            </div>
          </div>
          <div class="craft-row__preview">
            <img src="/images/hero/Sunix-Grief-THUMBNAIL.webp" alt="Thumbnail Design Preview" width="320" height="180" loading="lazy" decoding="async">
            ${buildPixelBiteSvg({ seed: 101, cols: 45, rows: 4, cell: 12, className: 'px-bite-edge--card' })}
          </div>
        </article>

        <article class="glass craft-row fade-up" style="transition-delay: 80ms;" onclick="document.getElementById('projects').scrollIntoView({behavior:'smooth'}); setTimeout(()=>document.querySelector('.filter-btn[data-filter=\\'headers\\']')?.click(), 350);">
          <div class="craft-row__left">
            <span class="craft-row__idx mono">02</span>
            <div class="craft-row__icon">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
            </div>
            <div class="craft-row__text">
              <h3 class="craft-row__title"><span class="lang-en">Brand Identity</span><span class="lang-es">Identidad de Marca</span></h3>
              <p class="craft-row__desc"><span class="lang-en">Logos, banners, and complete channel assets for streamers and creators.</span><span class="lang-es">Logos, banners y recursos completos de canal para streamers y creadores.</span></p>
            </div>
          </div>
          <div class="craft-row__preview">
            <img src="/images/hero/Necrum-HEADER.webp" alt="Brand Identity Preview" width="320" height="180" loading="lazy" decoding="async">
            ${buildPixelBiteSvg({ seed: 102, cols: 45, rows: 4, cell: 12, className: 'px-bite-edge--card' })}
          </div>
        </article>

        <article class="glass craft-row fade-up" style="transition-delay: 160ms;" onclick="document.getElementById('projects').scrollIntoView({behavior:'smooth'}); setTimeout(()=>document.querySelector('.filter-btn[data-filter=\\'esports\\']')?.click(), 350);">
          <div class="craft-row__left">
            <span class="craft-row__idx mono">03</span>
            <div class="craft-row__icon">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
            </div>
            <div class="craft-row__text">
              <h3 class="craft-row__title"><span class="lang-en">UI/UX Design</span><span class="lang-es">Diseño de Interfaces</span></h3>
              <p class="craft-row__desc"><span class="lang-en">Clean, modern web and app interfaces tailored for creative brands.</span><span class="lang-es">Interfaces modernas y limpias para aplicaciones y webs de marcas creativas.</span></p>
            </div>
          </div>
          <div class="craft-row__preview">
            <img src="/images/hero/Still-Home-G2-clean.webp" alt="UI and Visual Systems Preview" width="320" height="180" loading="lazy" decoding="async">
            ${buildPixelBiteSvg({ seed: 103, cols: 45, rows: 4, cell: 12, className: 'px-bite-edge--card' })}
          </div>
        </article>
      </div>
    </div>
  `;
}
