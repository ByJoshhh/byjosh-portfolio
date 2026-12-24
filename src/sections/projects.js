/**
 * Projects gallery â€” updated with cool-toned gradients.
 */
import { scrollObserver } from '../utils/animations.js';
import { getDynamicProjects, getCategories } from '../utils/cmsDB.js';
import { firePixelWave, fireStagePixelWave, buildPixelBiteSvg } from '../utils/pixelEngine.js';
import { isLitePerf } from '../utils/perfMode.js';

const STATIC_DATA = [
    { title: 'Nhelv - GGabriel', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Nhelv-GGabriel.webp', bg: 'linear-gradient(135deg, #6b0f1a, #0b0d14)', isNew: true },
    { title: 'Omega - Fer', cat: 'featured,geometry-dash,thumbnails', img: '/images/GD%20thumbnails/Omega-Fer.webp', bg: 'linear-gradient(135deg, #3b1363, #0b0d14)', isNew: true },
    { title: 'JoseAngel • My Chemical Romance', cat: 'featured,headers', img: '/images/Headers/JoseAngel-Chemical-Romance-Header.webp', bg: 'linear-gradient(135deg, #5a0b12, #0b0d14)', isNew: true },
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

  const countForFilter = (filterId) => {
    if (filterId === 'all') return data.length;
    return data.filter((p) => String(p.cat || '').split(',').includes(filterId)).length;
  };

  section.innerHTML = `
    <div class="projects__container container">
      <div class="projects__top-bar">
        <div class="sec-head-row fade-up">
          <div class="sec-head-wrap">
            <span class="chapter-num">01 &mdash; <span class="lang-en">Archive</span><span class="lang-es">Galería</span></span>
            <h2 class="section__title"><span class="lang-en">Selected <span class="blue">Works</span></span><span class="lang-es">Obras <span class="blue">Seleccionadas</span></span></h2>
          </div>
          <p class="projects__helper"><span class="lang-en">Tap any piece to inspect in 4K fullscreen.</span><span class="lang-es">Toca cualquier pieza para inspeccionarla en 4K.</span></p>
        </div>

        <div class="filter-scroll fade-up">
          <div class="glass filter-bar" id="filterBar">
            <div class="filter-pill-bg" id="filterPillBg"></div>
            <button class="filter-btn filter-btn--active" data-filter="featured">
              <span class="lang-en">Featured</span><span class="lang-es">Destacados</span>
              <span class="filter-cnt">${countForFilter('featured')}</span>
            </button>
            <button class="filter-btn" data-filter="all">
              <span class="lang-en">All</span><span class="lang-es">Todos</span>
              <span class="filter-cnt">${countForFilter('all')}</span>
            </button>
            ${(categories || []).map(c => `
              <button class="filter-btn" data-filter="${escapeHtml(c.id)}">
                <span class="lang-en">${escapeHtml(c.name_en)}</span><span class="lang-es">${escapeHtml(c.name_es)}</span>
                <span class="filter-cnt">${countForFilter(String(c.id))}</span>
                ${c.badge ? `<span class="filter-badge">${escapeHtml(c.badge)}</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="projects__grid">
        ${data
          .map(
            (p, idx) => {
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

            return `
          <article class="glass project-card card-spawn" data-categories="${escapeHtml(projectCategories)}" data-full-image="${escapeHtml(fullUrl)}" data-title="${projectTitle}">
            <div class="project-card__top">
              ${p.isNew ? '<div class="project-card__badge mono">NEW</div>' : ''}
              <div class="project-card__image" style="background:${safeProjectBackground(p.bg)}">
                <div class="skeleton-loader"></div>
                <img ${imgAttr} data-full="${escapeHtml(fullUrl)}" alt="${projectTitle}" width="720" height="405" loading="lazy" decoding="async"
                     onload="this.classList.add('loaded'); const skel = this.previousElementSibling; if(skel && skel.classList.contains('skeleton-loader')) skel.remove();"
                     onerror="if(this.src !== this.dataset.full){ this.src = this.dataset.full; } else { this.closest('.project-card').style.display='none'; }">
                ${buildPixelBiteSvg({ seed: idx + 31, cols: 45, rows: 4, cell: 12, className: 'px-bite-edge--card' })}
                <div class="project-card__hover-pill">
                  <span class="lang-en">Inspect 4K</span><span class="lang-es">Ver en 4K</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </div>
              </div>
            </div>
            
            <div class="project-card__caption">
              <h3 class="project-card__title">${projectTitle}</h3>
              <span class="project-card__category-tag mono">${getCategoryLabel(projectCategories)}</span>
            </div>
          </article>`;
          }
          )
          .join('')}
      </div>
    </div>
  `;

  if (scrollObserver) {
    section
      .querySelectorAll('.sec-head-row.fade-up, .filter-scroll.fade-up')
      .forEach((element) => scrollObserver.observe(element));
  }

  const btns = section.querySelectorAll('.filter-btn');
  const cards = Array.from(section.querySelectorAll('.project-card'));
  const filterBar = section.querySelector('#filterBar');
  const pillBg = section.querySelector('#filterPillBg');

  function moveFilterPill() {
    const activeBtn = section.querySelector('.filter-btn--active');
    if (!activeBtn || !pillBg) return;
    pillBg.style.width = `${activeBtn.offsetWidth}px`;
    pillBg.style.height = `${activeBtn.offsetHeight}px`;
    pillBg.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
  }

  requestAnimationFrame(moveFilterPill);
  document.fonts?.ready?.then(() => requestAnimationFrame(moveFilterPill));
  if (filterBar && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => requestAnimationFrame(moveFilterPill));
    ro.observe(filterBar);
  }
  window.addEventListener('resize', moveFilterPill);
  window.addEventListener('byjosh:langchange', () => requestAnimationFrame(moveFilterPill));

  if (scrollObserver) {
    cards.forEach((card, i) => {
      if (!isLitePerf()) {
        card.style.transitionDelay = `${(i % 6) * 45}ms`;
      }
      scrollObserver.observe(card);
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbFx = document.getElementById('lightbox-fx');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCat = document.getElementById('lightbox-cat');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const closeLb = document.getElementById('lightbox-close');
  const preloaded4K = new Map();

  function loadImg(img) {
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }

  function preloadFullUrl(url) {
    if (!url || preloaded4K.has(url)) return;
    const im = new Image();
    im.decoding = 'async';
    im.src = url;
    preloaded4K.set(url, im);
    if (typeof im.decode === 'function') im.decode().catch(() => {});
  }

  function getActiveCategoryText(card) {
    const tagEl = card.querySelector('.project-card__category-tag');
    if (!tagEl) return '4K ARTWORK';
    const isEs = document.body.classList.contains('lang-es');
    const activeSpan = tagEl.querySelector(isEs ? '.lang-es' : '.lang-en');
    return (activeSpan?.textContent || tagEl.textContent || '4K ARTWORK').trim();
  }

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        loadImg(entry.target.querySelector('img'));
        imgObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px 0px' });

  let visibleCards = cards.filter((c) => c.dataset.categories.split(',').includes('featured'));
  let activeLightboxIdx = 0;
  let lbLoadToken = 0;

  function showLightboxAt(index, { mode = 'open', dir = 1 } = {}) {
    if (!visibleCards.length || !lightbox || !lbImg) return;
    activeLightboxIdx = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[activeLightboxIdx];
    const img = card.querySelector('img');
    loadImg(img);

    const fullSrc = card.dataset.fullImage || img?.dataset.full || img?.src;
    const thumbSrc = img?.currentSrc || img?.src || fullSrc;
    const title = card.dataset.title || img?.alt || 'Artwork';
    const catText = getActiveCategoryText(card);
    const token = ++lbLoadToken;

    // Warm-preload adjacent ±1 full 4K artworks in background so ← / → feels instant!
    const prevCard = visibleCards[(activeLightboxIdx - 1 + visibleCards.length) % visibleCards.length];
    const nextCard = visibleCards[(activeLightboxIdx + 1) % visibleCards.length];
    if (prevCard) preloadFullUrl(prevCard.dataset.fullImage);
    if (nextCard) preloadFullUrl(nextCard.dataset.fullImage);

    const applyContent = () => {
      if (token !== lbLoadToken) return;

      // Progressive instant swap: if full 4K is already decoded show it immediately,
      // otherwise display crisp cached thumbnail first and upgrade smoothly once 4K decodes!
      const cached = fullSrc ? preloaded4K.get(fullSrc) : null;
      if (cached && cached.complete && cached.naturalWidth > 0) {
        lbImg.src = fullSrc;
      } else {
        if (thumbSrc) lbImg.src = thumbSrc;
        if (fullSrc && fullSrc !== thumbSrc) {
          const hi = new Image();
          hi.decoding = 'async';
          hi.src = fullSrc;
          preloaded4K.set(fullSrc, hi);
          const commitHi = () => {
            if (token === lbLoadToken && lightbox.classList.contains('active')) {
              lbImg.src = fullSrc;
            }
          };
          if (typeof hi.decode === 'function') {
            hi.decode().then(commitHi).catch(() => { hi.onload = commitHi; });
          } else {
            hi.onload = commitHi;
          }
        }
      }

      lbImg.alt = title;
      if (lbTitle) lbTitle.textContent = title;
      if (lbCat) lbCat.textContent = catText.toUpperCase();
      if (lbCounter) lbCounter.textContent = `${activeLightboxIdx + 1} / ${visibleCards.length}`;

      if (mode === 'slide') {
        lbImg.classList.remove('lb-enter-next', 'lb-enter-prev');
        void lbImg.offsetWidth;
        lbImg.classList.add(dir >= 0 ? 'lb-enter-next' : 'lb-enter-prev');
      }

      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    };

    if (mode === 'open') {
      preloadFullUrl(fullSrc);
      firePixelWave(applyContent, 360);
    } else if (mode === 'slide') {
      fireStagePixelWave(lbFx, dir, applyContent, 260);
    } else {
      applyContent();
    }
  }

  if (lightbox && lbImg && closeLb) {
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = visibleCards.indexOf(card);
        showLightboxAt(idx >= 0 ? idx : 0, { mode: 'open', dir: 1 });
      });
    });

    const closeLightbox = () => {
      lbLoadToken++;
      if (lbFx?._waveRaf) {
        cancelAnimationFrame(lbFx._waveRaf);
        lbFx._waveRaf = 0;
      }
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      setTimeout(() => {
        if (!lightbox.classList.contains('active')) {
          lbImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
        }
      }, 260);
    };

    closeLb.onclick = closeLightbox;
    if (lbPrev) lbPrev.onclick = () => showLightboxAt(activeLightboxIdx - 1, { mode: 'slide', dir: -1 });
    if (lbNext) lbNext.onclick = () => showLightboxAt(activeLightboxIdx + 1, { mode: 'slide', dir: 1 });
    lightbox.onclick = (e) => {
      if (e.target === lightbox) closeLightbox();
    };

    // Touch swipe left/right inside 4K Lightbox for mobile devices
    if (!lightbox._swipeBound) {
      lightbox._swipeBound = true;
      let lbTouchX = 0;
      lightbox.addEventListener('touchstart', (e) => {
        lbTouchX = e.changedTouches[0]?.clientX || 0;
      }, { passive: true });
      lightbox.addEventListener('touchend', (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - lbTouchX;
        if (Math.abs(dx) > 48) {
          if (dx < 0) lbNext?.click();
          else lbPrev?.click();
        }
      }, { passive: true });
    }

    if (!window._byjoshLightboxKeyBound) {
      window._byjoshLightboxKeyBound = true;
      window.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLb.click();
        if (e.key === 'ArrowLeft') lbPrev?.click();
        if (e.key === 'ArrowRight') lbNext?.click();
      });
    }
  }

  btns.forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach((b) => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');
      moveFilterPill();

      // Auto-center tapped pill smoothly on mobile horizontal touch strip
      if (window.innerWidth <= 680) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }

      visibleCards = [];
      cards.forEach((card) => {
        const cats = card.dataset.categories.split(',');
        const show = f === 'all' || cats.includes(f);
        if (show) {
          visibleCards.push(card);
          card.style.display = 'block';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          imgObserver.observe(card);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.style.display = 'none';
            }
          }, 220);
        }
      });
    })
  );

  const featuredBtn = section.querySelector('[data-filter="featured"]');
  if (featuredBtn) {
    cards.forEach((card) => {
      const cats = card.dataset.categories.split(',');
      if (cats.includes('featured')) {
        imgObserver.observe(card);
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.92)';
      }
    });
  }

  if (!isLitePerf() && window.matchMedia('(pointer: fine)').matches) {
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
            const rotateX = ((y - centerY) / centerY) * -3.5;
            const rotateY = ((x - centerX) / centerX) * 3.5;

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
          card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        }
        setTimeout(() => {
          if (card.style.opacity !== '0' && !card.matches(':hover')) {
            card.style.transform = 'scale(1)';
          }
        }, 280);
      });
    });
  }
}

