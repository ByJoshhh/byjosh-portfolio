/**
 * About — Exact "About Me" stats (3+ YEARS EXPERIENCE, 140+ PROJECTS COMPLETED)
 * and exact staggered 3-GIF floating frameless composition.
 */
export function initAbout() {
  const about = document.getElementById('about');
  if (!about) return;

  about.innerHTML = `
    <div class="container">
      <div class="about__content">
        <div class="about__left fade-up">
          <div class="sec-head-wrap">
            <div class="head-pixelitos" data-px-drift="-1"><i></i><i></i><i></i><i></i></div>
            <span class="chapter-num">02 &mdash; <span class="lang-en">Who Is</span><span class="lang-es">Quién Soy</span></span>
            <h2 class="section__title about__headline">
              <span class="lang-en">About <span class="blue">Me</span></span>
              <span class="lang-es">Sobre <span class="blue">Mí</span></span>
            </h2>
          </div>

          <div class="about__bio">
            <p>
              <span class="lang-en">Hi, I'm Josh. Design is one of my hobbies that I've been polishing for the last 3.5 years, so welcome! Currently, I dedicate myself to creating headers, banners, thumbnails, overlays, and even programmer-level GUI interface designs. So if you're looking for something similar, you're in the right place!</span>
              <span class="lang-es">Hola soy Josh, el diseño es uno de mis hobbies que he estado puliendo desde estos últimos 3.5 años, así que bienvenido. Actualmente me dedico a realizar headers, banners, miniaturas, overlays y hasta diseños GUI interfaz a nivel programador, ¡así que si estás buscando algo similar estás en el sitio correcto!</span>
            </p>
            <p>
              <span class="lang-en">My focus ranges mainly from chaotic aesthetics to something simpler, with absolutely polished compositions using tools like Adobe Photoshop 2025 and Blender. I believe the most important thing is to deliver a totally high-quality design to the client within a very reasonable timeframe.</span>
              <span class="lang-es">Mi enfoque principalmente va desde la estética caótica hasta algo más simple, composiciones absolutamente pulidas usando herramientas como Adobe Photoshop 2025 y Blender, donde lo más importante es entregarle al cliente un diseño de máxima calidad en un tiempo bastante razonable.</span>
            </p>

            <div class="about__badges">
              <span class="pill-tag pill-tag--green"><span class="lang-en">Available for Freelance</span><span class="lang-es">Disponible para Freelance</span></span>
              <span class="pill-tag pill-tag--blue"><span class="lang-en">Student</span><span class="lang-es">Estudiante</span></span>
              <span class="pill-tag"><span class="lang-en">United States</span><span class="lang-es">United States</span></span>
            </div>
          </div>

          <div class="metric-pair tabular fade-up">
            <div class="glass metric-box metric-box--centered">
              <span class="stat-card__number metric-num metric-num--sky" data-target="3" data-dec="0" data-suffix="+">3+</span>
              <span class="metric-lbl metric-lbl--caps"><span class="lang-en">YEARS EXPERIENCE</span><span class="lang-es">AÑOS DE EXPERIENCIA</span></span>
            </div>
            <div class="glass metric-box metric-box--centered">
              <span class="stat-card__number metric-num metric-num--sky" data-target="140" data-dec="0" data-suffix="+">140+</span>
              <span class="metric-lbl metric-lbl--caps"><span class="lang-en">PROJECTS COMPLETED</span><span class="lang-es">PROYECTOS COMPLETADOS</span></span>
            </div>
          </div>
        </div>

        <!-- Exact Staggered 3-Image Floating Composition (Straight, Frameless, Parallax) -->
        <div class="about__stagger-stage fade-up">
          <div class="about__stagger-card about__stagger-card--1" data-parallax="-16">
            <img src="/images/senpai-mio.anim.webp" alt="Haimiya Mio aesthetic 1" width="360" height="357" loading="lazy" decoding="async">
          </div>

          <div class="about__stagger-card about__stagger-card--2" data-parallax="14">
            <img src="/images/haimiya-anime.anim.webp" alt="Haimiya Mio aesthetic 2" width="498" height="498" loading="lazy" decoding="async">
          </div>

          <div class="about__stagger-card about__stagger-card--3" data-parallax="-20">
            <img src="/images/superbad-whats-up.anim.webp" alt="McLovin Superbad" width="498" height="280" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </div>
  `;
}
