import {
  site,
  nav,
  heroSection,
  corridorSection,
  mustardSection,
  roomsSection,
  whispersSection,
  godsSection,
  namesSection,
  fogSection,
  offeringsSection,
} from './content.js';

function hindiStory(kyon) {
  if (!kyon) return '';
  return `<aside class="hindi-story">
    <p class="hindi-story__label">क्यों हुआ?</p>
    <p class="hindi-story__text" lang="hi">${kyon}</p>
  </aside>`;
}

function img(src, alt, ratio = 'portrait', className = '') {
  const w = ratio === 'landscape' ? 1152 : 864;
  const h = ratio === 'landscape' ? 864 : 1152;
  return `<img src="${src}" alt="${alt}" class="${className}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
}

function frame(src, alt, ratio = 'portrait', frameClass = '', imgClass = '') {
  return `<figure class="media-frame media-frame--${ratio} ${frameClass}" data-crayon-hover>
    ${img(src, alt, ratio, imgClass)}
  </figure>`;
}

function sectionAside(kyon, src, alt, ratio = 'landscape') {
  return `<div class="section-aside">
    ${hindiStory(kyon)}
    ${frame(src, alt, ratio)}
  </div>`;
}

const doorSvgs = `
  <div class="corridor__door corridor__door--1" data-door="I"><div class="corridor__door-scribble"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="35" r="12" fill="none" stroke="#c41e3a" stroke-width="3" class="crayon-path"/><circle cx="45" cy="33" r="2" fill="#2e5aac"/><circle cx="55" cy="33" r="2" fill="#2e5aac"/></svg></div></div>
  <div class="corridor__door corridor__door--2" data-door="II"><div class="corridor__door-scribble"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30,70 Q50,40 70,70" fill="none" stroke="#f5d442" stroke-width="4" class="crayon-path"/><line x1="50" y1="70" x2="50" y2="90" stroke="#c41e3a" stroke-width="3" class="crayon-path"/></svg></div></div>
  <div class="corridor__door corridor__door--3" data-door="III"><div class="corridor__door-scribble"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20,80 Q40,20 60,80 Q80,40 90,80" fill="none" stroke="#c41e3a" stroke-width="3" class="crayon-path"/></svg></div></div>
  <div class="corridor__door corridor__door--4" data-door="IV"><div class="corridor__door-scribble"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="35" cy="40" r="8" fill="none" stroke="#2e5aac" stroke-width="3" class="crayon-path"/><circle cx="65" cy="40" r="8" fill="none" stroke="#2e5aac" stroke-width="3" class="crayon-path"/><path d="M25,65 Q50,80 75,65" fill="none" stroke="#f5d442" stroke-width="3" class="crayon-path"/></svg></div></div>`;

export function renderPage() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="paper-grain" aria-hidden="true"></div>
    <div class="oil-texture" aria-hidden="true"></div>
    <div class="crayon-texture" aria-hidden="true"></div>
    <div class="fog-layer fog-layer--top" aria-hidden="true"></div>
    <div class="fog-layer fog-layer--bottom" aria-hidden="true"></div>
    <div class="horror-vignette" aria-hidden="true"></div>
    <div class="horror-grain" aria-hidden="true"></div>

    <nav class="nav">
      ${nav.map((item) => `<a href="#${item.id}" class="nav__link">${item.label}</a>`).join('')}
    </nav>

    <header class="hero-intro" id="top">
      <div class="hero-intro__bg">
        ${img(heroSection.image, heroSection.alt, 'portrait', 'hero-intro__image')}
        <div class="hero-intro__vignette"></div>
        <div class="hero-intro__glow" aria-hidden="true"></div>
      </div>
      <div class="hero-intro__content">
        <p class="hero-intro__hindi">${site.hindi}</p>
        <h1 class="hero-intro__title">${site.title}</h1>
        <p class="hero-intro__tagline">${site.tagline}</p>
      </div>
      <div class="hero-intro__scroll" aria-hidden="true"><span>enter</span><div class="hero-intro__scroll-line"></div></div>
    </header>

    <section class="hero-origin">
      <div class="hero-origin__inner">
        ${hindiStory(site.kyon)}
        ${frame(heroSection.extraImage, heroSection.extraAlt, 'portrait')}
      </div>
    </section>

    <main>
      <section class="corridor" id="corridor">
        <div class="corridor__intro-band">
          <h2 class="corridor__title">${corridorSection.title}</h2>
          <p class="corridor__lede">${corridorSection.lede}</p>
        </div>
        <div class="corridor__sticky">
          <div class="corridor__hud" aria-live="polite">
            <div class="corridor__hud-row">
              <p class="corridor__counter"><span id="corridor-door-count">0</span> / ${corridorSection.doorCount} doors marked</p>
              <p class="corridor__hint">scroll to walk →</p>
            </div>
            <div class="corridor__progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="corridor__progress-bar" id="corridor-progress-bar"></div>
            </div>
          </div>
          <div class="corridor__fog" aria-hidden="true"></div>
          <div class="corridor__track">
            <div class="corridor__panel">
              ${img(corridorSection.panels[0].image, corridorSection.panels[0].alt, 'landscape', 'corridor__image')}
              ${doorSvgs}
            </div>
            ${corridorSection.panels.slice(1).map((panel, i) => `
            <div class="corridor__panel">
              ${img(panel.image, panel.alt, 'landscape', `corridor__image corridor__image--panel-${i + 2}`)}
            </div>`).join('')}
          </div>
          <div class="corridor__captions">
            ${corridorSection.panels.map((panel, i) => `
            <div class="corridor__caption${i === 0 ? ' corridor__caption--active' : ''}">
              <p class="corridor__caption-text">${panel.caption}</p>
              <p class="corridor__caption-sub">${panel.subcaption}</p>
            </div>`).join('')}
          </div>
        </div>
        <div class="corridor-memory">${hindiStory(corridorSection.kyon)}</div>
      </section>

      <section class="section section--sage" id="mustard">
        <div class="section__inner">
          <h2 class="section__title section__title--center">Eyes in the Mustard</h2>
          <p class="section__lede section__lede--center">The flowers were yellow. The eyes were not.</p>
          ${hindiStory(mustardSection.kyon)}
          <div class="section-gallery">
            ${frame(mustardSection.image, mustardSection.alt, 'landscape', 'media-frame--bleed')}
            ${frame(mustardSection.extraImage, mustardSection.extraAlt, 'landscape')}
          </div>
          ${mustardSection.vignettes.map((v) => `
            <article class="vignette-card">
              <div>
                <h3 class="vignette-card__title">${v.title}</h3>
                <p class="section__text">${v.text}</p>
                ${hindiStory(v.kyon)}
                ${v.title === 'The Field at Dawn' ? '<p class="crayon-note">— found on the back of a seed sack</p>' : ''}
              </div>
              <div class="vignette-card__found">
                <p class="vignette-card__found-label">Found drawing</p>
                ${frame(v.drawing, `Found crayon drawing: ${v.title}`, 'portrait', 'media-frame--drawing')}
              </div>
            </article>`).join('')}
        </div>
      </section>

      <section class="section" id="rooms">
        <div class="section__inner">
          <h2 class="section__title section__title--center">The Room That Wasn't There Yesterday</h2>
          <p class="section__lede section__lede--center">Every room is an oil painting. Something childish has colored over them all.</p>
          ${hindiStory(roomsSection.kyon)}
          <div class="rooms__grid">
            ${roomsSection.items.map((room) => {
              const ratio = room.image.includes('room-sheets') ? 'landscape' : 'portrait';
              return `<article class="room-card" data-crayon-hover>
                ${frame(room.image, room.title, ratio)}
                <div class="room-card__body">
                  <h3 class="room-card__title">${room.title}</h3>
                  <p class="section__text">${room.text}</p>
                  ${hindiStory(room.kyon)}
                  <p class="media-frame__caption">${room.caption}</p>
                </div>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section section--dark" id="whispers">
        <div class="section__inner">
          <h2 class="section__title section__title--center section__title--light">Banyan Whispers</h2>
          <p class="section__lede section__lede--center" style="color:rgba(232,228,220,0.7)">Short folk tales. Long memories.</p>
          ${hindiStory(whispersSection.kyon)}
          <div class="whispers__list">
            ${whispersSection.items.map((story) => `
              <article class="whisper-story">
                ${frame(story.image, story.title, 'portrait')}
                <div>
                  <h3 class="whisper-story__title">${story.title}</h3>
                  <p class="god-card__text">${story.text}</p>
                  ${hindiStory(story.kyon)}
                </div>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="section section--sage" id="gods">
        <div class="section__inner">
          <h2 class="section__title section__title--center">The Unfinished God</h2>
          <p class="section__lede section__lede--center">Sacred art, violently completed by something that never grew up.</p>
          ${hindiStory(godsSection.kyon)}
          ${frame(godsSection.extraImage, godsSection.extraAlt, 'portrait', 'media-frame--bleed gods__hero', '')}
          <div class="gods__grid">
            ${godsSection.items.map((god) => `
              <article class="god-card" data-crayon-hover>
                ${frame(god.image, god.title, 'portrait')}
                <h3 class="god-card__title">${god.title}</h3>
                <p class="section__text">${god.text}</p>
                ${hindiStory(god.kyon)}
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="names">
        <div class="section__inner">
          <h2 class="section__title section__title--center">Names We No Longer Speak</h2>
          <p class="section__lede section__lede--center">Old photographs. Faces crossed out. Names erased in wax.</p>
          ${hindiStory(namesSection.kyon)}
          <div class="names__content">
            <div class="section-gallery">
              ${frame(namesSection.image, namesSection.alt, 'landscape')}
              ${frame(namesSection.extraImage, namesSection.extraAlt, 'portrait')}
            </div>
            <div>
              <p class="section__text">The album was in the trunk Amma said never to open. The faces were ours — uncles, cousins, a woman in a red sari who nobody would name. Every face had been crossed out in crayon, some redrawn with childish strokes that made them look like someone else entirely.</p>
              <p class="crayon-note">We don't say their names anymore. The crayon already did.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="fog-section" id="fog">
        <div class="fog__sticky">
          <div class="fog__stages">
            ${fogSection.stages.map((stage, i) => {
              const ratio = stage.image.includes('fog-evolving-1') ? 'landscape' : 'portrait';
              const w = ratio === 'landscape' ? 1152 : 864;
              const h = ratio === 'landscape' ? 864 : 1152;
              return `<div class="fog__stage${i === 0 ? ' fog__stage--active' : ''}"><img src="${stage.image}" alt="${stage.alt}" width="${w}" height="${h}" loading="lazy" decoding="async"></div>`;
            }).join('')}
          </div>
          <div class="fog__passage">
            ${fogSection.passage.map((line) => `<p>${line}</p>`).join('')}
            ${hindiStory(fogSection.kyon)}
          </div>
        </div>
      </section>

      <section class="section section--sage" id="offerings">
        <div class="section__inner">
          <h2 class="section__title section__title--center">Offerings</h2>
          <p class="section__lede section__lede--center">Tender. Unsettling. Marigolds and reaching hands.</p>
          ${hindiStory(offeringsSection.kyon)}
          <div class="offerings__layout">
            <div class="section-gallery">
              ${frame(offeringsSection.image, offeringsSection.alt, 'portrait', 'bleed-up')}
              ${frame(offeringsSection.extraImage, offeringsSection.extraAlt, 'portrait')}
            </div>
            <div>
              <p class="offerings__text section__text">Every morning, someone leaves marigolds at the base of the banyan. Every morning, new crayon drawings appear beside them — small hands reaching upward, drawn in waxy red and blue, as if something beneath the roots is trying to climb out.</p>
              <p class="offerings__text section__text">We still leave the flowers. We always have. The hands are how it says thank you.</p>
              <p class="crayon-note">— left on the offering plate, in a child's handwriting</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p>A folk horror remembrance · Mixed media: oil paint &amp; crayon</p>
      <p class="footer__hindi">यह तब से देख रहा है — और अब तुम भी देख चुके हो</p>
      <a href="#top" class="footer__back">Return to the corridor</a>
      <p class="footer__credit">Made by Arpan</p>
    </footer>`;
}