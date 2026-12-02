/**
 * Projects gallery â€” updated with cool-toned gradients.
 */
import { scrollObserver } from '../utils/animations.js';
import { getDynamicProjects, getCategories } from '../utils/cmsDB.js';

const STATIC_DATA = [
    { title: 'Final Destination', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Final-Destination.webp', bg: 'linear-gradient(135deg, #4a1248, #0b0d14)', isNew: true },
    { title: 'Sonic Wave & SWI - Sunix', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Sunix-SW-SWI-Aniversario.webp', bg: 'linear-gradient(135deg, #0b3d6b, #0b0d14)', isNew: true },
    { title: 'Cejitas • Alice Madness Returns', cat: 'featured,banners', img: '/images/Banners/Cejitas-Alice-Madness-Returns.webp', bg: 'linear-gradient(135deg, #0d1b2a, #1b263b)', isNew: true },
    { title: 'Sunix Grief', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Sunix-Grief-THUMBNAIL.webp', bg: 'linear-gradient(135deg, #6b0a0a, #0a0a0a)', isNew: true },
    { title: 'Sunix TOP 1 2016', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Sunix-Thumbnail-TOP2.webp', bg: 'linear-gradient(135deg, #6b0a0a, #0a0a0a)', isNew: true },
    { title: 'The Golden - Viipr', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/The-Golden-Viipr.webp', bg: 'linear-gradient(135deg, #1b4e2d, #0d140b)', isNew: true },
    { title: 'Still Home - G2', cat: 'featured,esports,thumbnails', img: '/images/E-SPORTS/Still-Home-G2-clean.webp?v=2', bg: 'linear-gradient(135deg, #1a1a1a, #c8a800)', isNew: true },
    { title: 'BDD vs Chovy', cat: 'featured,esports,thumbnails', img: '/images/E-SPORTS/BPD-vs-Chovy.webp', bg: 'linear-gradient(135deg, #1a1a1a, #c8a800)', isNew: true },
    { title: 'The Golden', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/The-Golden-New.webp', bg: 'linear-gradient(135deg, #1b4e2d, #0d140b)' },
    { title: 'Wasureta by Helpegasus', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Wasureta-By-Helpecasus.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)', isNew: true },
    { title: 'Jankos Thumbnail 1', cat: 'esports,thumbnails', img: '/images/E-SPORTS/Jankos-LEAGUE-OF-LEGENDS.webp', bg: 'linear-gradient(135deg, #1a1e3a, #0b0d14)', isNew: true },
    { title: 'Jankos Thumbnail 2', cat: 'featured,esports,thumbnails', img: '/images/E-SPORTS/JANKOS-THUMBNAIL2.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)', isNew: true },
    { title: 'Jankos Unstoppable', cat: 'featured,esports,thumbnails', img: '/images/E-SPORTS/JUNKOS-THUMBNAIL3-final%20(1).webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)', isNew: true },
    { title: '2Runs', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/2runs.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)', isNew: true },
    { title: 'Acheron Semana 1', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Acheron-Semana-1.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)', isNew: true },
    { title: 'Mistik TP', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/MISTIK-TP.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)', isNew: true },
    { title: 'Sunix Texture Pack', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Sunix-Texture-Pack-20261-cc.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)', isNew: true },
    { title: 'Acheron', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Acheron.webp', bg: 'linear-gradient(135deg, #1a1e3a, #0b0d14)' },
    { title: 'Acheron Variant', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/ACHERON-THUMBNAIL1.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Aegleseeker', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Aegleseeker.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Aftermath', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Aftermath.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'ASTR1D Rework', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/ASTR1D-rework.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'Black Blizzard Old', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Black-Blizzard(old).webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Black Blizzard', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Black-Blizzard.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Bloodlust', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Bloodlust.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'Cosmic Cyclone', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Cosmic-Cyclone.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Crimson Clutter', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Crimson-Clutter.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Digital Descent', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/DigitalDescent.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'GD River', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/gd-river.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Nhelv Old', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Nhelv(old).webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Nhelv 4k', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Nhelv-4k.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Night Rider', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Night-Rider.webp', bg: 'linear-gradient(135deg, #1a1e3a, #0b0d14)' },
    { title: 'Ouroboros', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Ouroboros.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Proto Flicker', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/PROTO-FLICKER.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Retitled', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Retitled.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Sonic Wave', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/SonicWave.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Spectrum Cyclone', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Spectrum-Cyclone.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'Sunix TP2', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Sunix-TP2-iconpacks.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Tartarus Old', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Tartarusold.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Tartarus', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Tartarus-Sunix-cc.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'The Golden', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/TheGolden.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'The Grief', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/THE-GRIEF.webp', bg: 'linear-gradient(135deg, #1a1e3a, #0b0d14)' },
    { title: 'The Ultimate Phase', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/TheUltimatePhase.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Wasureta', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Wasureta01.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Waterfall', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/WATERFALL-THUMBNAIL.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Zodiac', cat: 'geometry-dash,thumbnails', img: '/images/GD%20thumbnails/ZODIAC-sunix.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },

    { title: 'Violet Evergarden', cat: 'featured,headers', img: '/images/Headers/violet-evergarden-header.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Skirk', cat: 'featured,headers', img: '/images/Headers/Skirk-HEADER-h.webp', bg: 'linear-gradient(135deg, #0a0a12, #1a0a2e)', isNew: true },
    { title: '86 Header', cat: 'headers', img: '/images/Headers/86.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Danganronpa Phobos', cat: 'headers', img: '/images/Headers/Danganronpa-Phobos.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Gravity Falls', cat: 'headers', img: '/images/Headers/Gravity-Falls.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Arknights', cat: 'headers', img: '/images/Headers/Arknights.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Genshin Impact', cat: 'headers', img: '/images/Headers/Genshin-Impact.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Hu Tao', cat: 'headers', img: '/images/Headers/HuTao.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'Lynarmint Oshi No Ko', cat: 'headers', img: '/images/Headers/Lynarmint-OshiNoKo.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Necrum', cat: 'headers', img: '/images/Headers/Necrum-HEADER.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Rimuru Tempest', cat: 'headers', img: '/images/Headers/Rimuru%20Tempest.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Selene Mirai Nikki', cat: 'headers', img: '/images/Headers/Selene-MiraiNikki.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Silexx', cat: 'featured,headers', img: '/images/Headers/Silexx-t.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Steins Gate', cat: 'headers', img: '/images/Headers/Steins;Gate.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Frostpunk Mystic', cat: 'headers', img: '/images/Headers/frostpunk-dual-mysticGFX.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'The Ahiyu', cat: 'headers', img: '/images/Headers/The-Ahiyu.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Vrapur DUAL Danganronpa', cat: 'headers', img: '/images/Headers/Vrapur-DUAL-Danganronpa.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Yoru', cat: 'headers', img: '/images/Headers/yoru-header.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: '144p Header', cat: 'headers', img: '/images/Headers/144p-header.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Call Of The Night', cat: 'headers', img: '/images/Headers/Call-Of-The-Night.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Ganyu Header', cat: 'headers', img: '/images/Headers/Ganyu.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Happy Sugar Life', cat: 'headers', img: '/images/Headers/Happy-Sugar-Life.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },

    { title: 'Chisato Banner', cat: 'featured,banners', img: '/images/Banners/Chisato-Banner-CC-2.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Chizuru Banner', cat: 'banners', img: '/images/Banners/Chizuru-Banner.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Ryexus Banner', cat: 'banners', img: '/images/Banners/Ryexus-Banner.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'FoxBro Banner', cat: 'banners', img: '/images/Banners/FoxBro-Bannerjpg.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'GD Avi', cat: 'pfps', img: '/images/AVIS/GDavi1.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Steins PFP', cat: 'pfps', img: '/images/AVIS/Steins;PFP.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Oshi No Ko Avi', cat: 'pfps', img: '/images/AVIS/oshinoko.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Sakura Avi', cat: 'pfps', img: '/images/AVIS/SakuraAVI.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Chisato Avi', cat: 'featured,pfps', img: '/images/AVIS/ChisatoAVI.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Siesta Avi', cat: 'pfps', img: '/images/AVIS/Siesta-The-Detective-Is-Dead.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Recoil Chisato Avi', cat: 'pfps', img: '/images/AVIS/Recoil-Chisato-AVI.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },

    { title: 'Kroh Banner', cat: 'banners', img: '/images/Banners/Kroh-2.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'Kroh Banner 1', cat: 'banners', img: '/images/Banners/Kroh-1.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    // { title: 'ByJosh Banner', cat: 'featured,banners', img: '/images/Banners/ByJosh-Banner.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' }, // hidden temporarily
    { title: 'Mitaka Asa', cat: 'banners', img: '/images/Banners/Mitaka-Asa.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'SpaceUK Banner', cat: 'banners', img: '/images/Banners/SpaceUK-banner.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Ganyu Banner', cat: 'banners', img: '/images/Banners/ganyu-banner.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Evernight Finished', cat: 'banners', img: '/images/Banners/evernight-finished.webp', bg: 'linear-gradient(135deg, #2d1b4e, #1a1e3a)' },
    { title: 'Andere Banner', cat: 'banners', img: '/images/Banners/Andere-Banner.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Changli Wuthering Waves', cat: 'banners', img: '/images/Banners/Changli-Wuthering-Waves.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' },
    { title: 'Chiaki Nanami', cat: 'banners', img: '/images/Banners/Chiaki-Nanami-Banner.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },
    { title: 'Mushoku Tensei', cat: 'banners', img: '/images/Banners/Mushoku-Tensei.webp', bg: 'linear-gradient(135deg, #6b3a2a, #1a1e3a)' },
    { title: 'One Punch Saitama', cat: 'banners', img: '/images/Banners/One-Punch-Saitama.webp', bg: 'linear-gradient(135deg, #1a237e, #0b0d14)' },
    { title: 'Sunix Banner', cat: 'banners', img: '/images/Banners/Sunix-Banner-Oficial-Channel-2-K.webp', bg: 'linear-gradient(135deg, #2c3e7a, #1a1e3a)' },
    { title: 'Shikimori San', cat: 'banners', img: '/images/Banners/kawaii-dake-ja-nai-shikimori-san.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },

    { title: 'Pury Team', cat: 'discord-banners', img: '/images/Discord%20Banners/PURY-TEAM.webp', bg: 'linear-gradient(135deg, #ff758c, #1a1e3a)' },

    { title: 'Calex', cat: 'anime-backgrounds', img: '/images/Anime-Backgrounds/CALEXBG.webp', bg: 'linear-gradient(135deg, #4fc3f7, #1a1e3a)' }
  ];

const DEFAULT_PROJECT_BACKGROUND = 'linear-gradient(135deg, #1a1e3a, #0b0d14)';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function safeProjectImageUrl(value) {
  const imageUrl = String(value ?? '').trim();
  if (imageUrl.startsWith('/') && !imageUrl.startsWith('//')) return imageUrl;

  try {
    const parsed = new URL(imageUrl);
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
}

function safeProjectBackground(value) {
  const background = String(value ?? '');
  const safeGradient = /^linear-gradient\(\s*\d{1,3}deg\s*,\s*#[\da-f]{3,8}\s*,\s*#[\da-f]{3,8}\s*\)$/i;
  return safeGradient.test(background) ? background : DEFAULT_PROJECT_BACKGROUND;
}

export async function initProjects() {
  const section = document.getElementById('projects');
  if (!section) return;

  const [dynProjs, categories] = await Promise.all([
    getDynamicProjects(),
    getCategories()
  ]);

  renderProjectsGallery(section, [...(dynProjs || []), ...STATIC_DATA], categories);

  window.addEventListener('byjosh:projects_updated', async () => {
    const [freshDyn, freshCats] = await Promise.all([
      getDynamicProjects(),
      getCategories()
    ]);
    renderProjectsGallery(section, [...(freshDyn || []), ...STATIC_DATA], freshCats);
  });
}

export function renderProjectsGallery(section, data, categories) {
  const getCategoryLabel = (cat) => {
    const matched = (categories || []).find(c => cat.includes(String(c.id || '')));
    if (matched) {
      return `<span class="lang-en">${escapeHtml(matched.name_en)}</span><span class="lang-es">${escapeHtml(matched.name_es)}</span>`;
    }
    if (cat.includes('thumbnails')) return '<span class="lang-en">Thumbnail Design</span><span class="lang-es">Diseño de Miniaturas</span>';
    if (cat.includes('headers')) return '<span class="lang-en">Header Design</span><span class="lang-es">Diseño de Header</span>';
    if (cat.includes('discord-banners')) return '<span class="lang-en">Discord Banner</span><span class="lang-es">Banner de Discord</span>';
    if (cat.includes('banners')) return '<span class="lang-en">Banner Design</span><span class="lang-es">Diseño de Banner</span>';
    if (cat.includes('pfps')) return '<span class="lang-en">Profile Picture / PFP</span><span class="lang-es">Foto de Perfil / PFP</span>';
    if (cat.includes('anime-backgrounds')) return '<span class="lang-en">Anime Background</span><span class="lang-es">Fondo de Anime</span>';
    if (cat.includes('esports')) return '<span class="lang-en">E-Sports</span><span class="lang-es">E-Sports</span>';
    return '<span class="lang-en">Digital Art</span><span class="lang-es">Arte Digital</span>';
  };

  const getSpecsList = (cat) => {
    if (cat.includes('thumbnails')) {
      return [
        { en: '4K Ultra-HD Resolution', es: 'Resolución 4K Ultra-HD' },
        { en: 'Advanced Color Grading & CC', es: 'Color Grading y CC Avanzado' },
        { en: 'High Click-Through Layout', es: 'Composición de Alto Impacto' }
      ];
    }
    if (cat.includes('headers') || cat.includes('banners') || cat.includes('discord-banners')) {
      return [
        { en: 'Multi-Platform Ready (X/YT)', es: 'Dimensiones Multi-Plataforma' },
        { en: 'Cinematic 3D & Anime Layering', es: 'Capas 3D y Anime Cinematográficas' },
        { en: 'High-Fidelity Typography', es: 'Tipografía de Alta Fidelidad' }
      ];
    }
    if (cat.includes('esports')) {
      return [
        { en: 'Pro Esports Org Standard', es: 'Estándar para Orgs de Esports' },
        { en: 'Dynamic Match Branding', es: 'Branding Dinámico para Torneos' },
        { en: 'Roster & Tournament Layouts', es: 'Layouts de Roster y Partidas' }
      ];
    }
    return [
      { en: 'High-Resolution Export', es: 'Exportación en Alta Resolución' },
      { en: 'Custom Lighting & Textures', es: 'Iluminación y Texturas Custom' },
      { en: '100% Original Composition', es: 'Composición 100% Original' }
    ];
  };

  section.innerHTML = `
    <div class="projects__container">
      <div class="section__header fade-up">
        <span class="section__tag"><span class="lang-en">Work Catalogue</span><span class="lang-es">Catálogo de Obras</span></span>
        <h2 class="section__title"><span class="lang-en">Featured <span class="text-gradient">Creations</span></span><span class="lang-es">Creaciones <span class="text-gradient">Destacadas</span></span></h2>
      </div>
      <div class="projects__filters fade-up">
        <button class="filter-btn filter-btn--active" data-filter="featured"><span class="lang-en">Featured</span><span class="lang-es">Destacados</span></button>
        <button class="filter-btn" data-filter="all"><span class="lang-en">All</span><span class="lang-es">Todos</span></button>
        ${(categories || []).map(c => `
          <button class="filter-btn" data-filter="${escapeHtml(c.id)}">
            <span class="lang-en">${escapeHtml(c.name_en)}</span><span class="lang-es">${escapeHtml(c.name_es)}</span>
            ${c.badge ? `<span class="filter-badge">${escapeHtml(c.badge)}</span>` : ''}
          </button>
        `).join('')}
      </div>
      <div class="projects__grid">
        ${data
          .map(
            (p) => {
            const projectCategories = String(p.cat || '');
            const projectTitle = escapeHtml(p.title);
            const fullUrl = safeProjectImageUrl(p.img);
            const thumbUrl = fullUrl.startsWith('/images/') && !fullUrl.startsWith('/images/thumbs/')
              ? fullUrl.replace('/images/', '/images/thumbs/')
              : fullUrl;
            const isFeatured = projectCategories.split(',').includes('featured');
            const imgAttr = thumbUrl
              ? (isFeatured ? `src="${escapeHtml(thumbUrl)}"` : `data-src="${escapeHtml(thumbUrl)}"`)
              : '';
            const specs = getSpecsList(projectCategories);

            return `
          <div class="project-card card-spawn" data-categories="${escapeHtml(projectCategories)}" data-full-image="${escapeHtml(fullUrl)}">
            <div class="project-card__top">
              ${p.isNew ? '<div class="project-card__badge">NEW</div>' : ''}
              <div class="project-card__image" style="background:${safeProjectBackground(p.bg)}">
                <div class="skeleton-loader"></div>
                <img ${imgAttr} data-full="${escapeHtml(fullUrl)}" alt="${projectTitle}" width="720" height="405" loading="lazy" decoding="async"
                     onload="this.classList.add('loaded'); const skel = this.previousElementSibling; if(skel && skel.classList.contains('skeleton-loader')) skel.remove();"
                     onerror="if(this.src !== this.dataset.full){ this.src = this.dataset.full; } else { this.closest('.project-card').style.display='none'; }">
              </div>
            </div>
            
            <div class="project-card__content">
              <div class="project-card__meta">
                <span class="project-card__category-tag">${getCategoryLabel(projectCategories)}</span>
              </div>
              
              <h3 class="project-card__title">${projectTitle}</h3>
              
              <ul class="project-card__specs">
                ${specs.map(s => `
                  <li>
                    <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13" class="project-card__spec-icon">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span><span class="lang-en">${s.en}</span><span class="lang-es">${s.es}</span></span>
                  </li>
                `).join('')}
              </ul>

              <div class="project-card__footer">
                <span class="project-card__action-btn">
                  <span class="lang-en">View Fullscreen</span><span class="lang-es">Ver en Grande</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
                </span>
              </div>
            </div>
          </div>`;
          }
          )
          .join('')}
      </div>
    </div>
  `;

  // The gallery is rendered asynchronously after the initial page load. If the
  // fade-up observer has already scanned the document, these new elements must
  // be registered here or they remain at opacity: 0 while the cards appear.
  if (scrollObserver) {
    section
      .querySelectorAll('.section__header.fade-up, .projects__filters.fade-up')
      .forEach((element) => scrollObserver.observe(element));
  }

  const btns = section.querySelectorAll('.filter-btn');
  const cards = section.querySelectorAll('.project-card');

  // Register each card with the scroll observer for spawn-on-scroll
  // and stagger their delay so they pop in one-by-one
  if (scrollObserver) {
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${(i % 6) * 60}ms`; // max 6 in a row, 60ms apart
      scrollObserver.observe(card);
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const closeLb = document.getElementById('lightbox-close');

  // Swap data-src → src only when a card enters the viewport
  function loadImg(img) {
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }

  // IntersectionObserver: loads image only when card is ~200px from entering view
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadImg(entry.target.querySelector('img'));
        imgObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px 0px' });

  if (lightbox && lbImg && closeLb) {
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        loadImg(img);
        const fullSrc = card.dataset.fullImage || img?.dataset.full || img?.src;
        if (fullSrc) lbImg.src = fullSrc;
        lightbox.classList.add('active');
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      setTimeout(() => {
        lbImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
      }, 300);
    };

    closeLb.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox) closeLightbox();
    });
  }

  btns.forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach((b) => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');
      cards.forEach((card) => {
        const cats = card.dataset.categories.split(',');
        const show = f === 'all' || cats.includes(f);
        if (show) {
          card.style.display = 'block';
          // trigger reflow so transition plays
          void card.offsetWidth;
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          // Start observing so image loads when it scrolls into view
          imgObserver.observe(card);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    })
  );

  const featuredBtn = section.querySelector('[data-filter="featured"]');
  if (featuredBtn) {
    cards.forEach((card) => {
      const cats = card.dataset.categories.split(',');
      if (cats.includes('featured')) {
        // Featured cards are visible — observe so image loads as it scrolls into view
        imgObserver.observe(card);
      } else {
        // Non-featured cards start hidden
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
      }
    });
  }

  // --- 3D Tilt Effect (Desktop Only) ---
  if (window.matchMedia("(pointer: fine)").matches) {
    cards.forEach((card) => {
      let ticking = false;
      card.addEventListener('mousemove', (e) => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5; // max 5deg tilt
            const rotateY = ((x - centerX) / centerX) * 5;
            
            // Only apply tilt if the card is fully visible (opacity 1)
            if (card.style.opacity !== '0') {
              card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      });

      card.addEventListener('mouseleave', () => {
        if (card.style.opacity !== '0') {
          card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        }
        // Small delay to let it animate back before removing the inline transform
        setTimeout(() => {
          if (card.style.opacity !== '0' && !card.matches(':hover')) {
            card.style.transform = 'scale(1)'; // reset to standard
          }
        }, 300);
      });
    });
  }
}

