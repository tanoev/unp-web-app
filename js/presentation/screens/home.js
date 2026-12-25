import { registerScreen, navigate } from '../router.js';
import { icon, iconHTML } from '../components/icons2.js';
import { renderLabelChip, renderSectionHeader } from '../components/cards.js';
import * as repo from '../../data/repository.js';
import { getTheme, toggleTheme } from '../../data/storage.js';

export function initHomeScreen() {
  registerScreen('home', render);
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Late night';
}

async function render() {
  const container = document.getElementById('screen-home');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const isNight = getTheme() === 'night';
  content.innerHTML = `
    <div class="home-greeting">
      <div class="home-greeting__left">
        <span class="home-greeting__brand">UNP</span>
        <p class="home-greeting__hello">${getTimeGreeting()}</p>
      </div>
      <div class="home-greeting__right">
        <button class="home-greeting__icon-btn home-greeting__icon-btn--theme" aria-label="Toggle theme">
          ${isNight ? iconHTML('sunMax', 20) : iconHTML('moonFill', 20)}
        </button>
        <button class="home-greeting__icon-btn" aria-label="Voice search" id="home-voice-btn">
          ${iconHTML('mic', 18)}
        </button>
      </div>
    </div>

    <div class="home-body-cards"></div>
  `;

  const themeBtn = content.querySelector('.home-greeting__icon-btn--theme');
  themeBtn.style.color = isNight ? 'var(--color-gold)' : 'var(--color-violet)';
  themeBtn.addEventListener('click', () => {
    toggleTheme();
    const nowNight = getTheme() === 'night';
    themeBtn.innerHTML = nowNight ? iconHTML('sunMax', 20) : iconHTML('moonFill', 20);
    themeBtn.style.color = nowNight ? 'var(--color-gold)' : 'var(--color-violet)';
  });

  const voiceBtn = content.querySelector('#home-voice-btn');
  voiceBtn.addEventListener('click', () => navigate('search'));

  const bodyCards = content.querySelector('.home-body-cards');

  const [beverages, events, venues, posts] = await Promise.all([
    repo.fetchBeverages(),
    repo.fetchEvents(),
    repo.fetchVenues(),
    repo.fetchPosts ? repo.fetchPosts() : Promise.resolve([]),
  ]);

  bodyCards.appendChild(buildBeverageHero(beverages[0]));

  const twoUp = document.createElement('div');
  twoUp.className = 'home-two-up';
  twoUp.appendChild(buildTonightsMoveCard(events));
  twoUp.appendChild(buildExploreCard(events, venues));
  bodyCards.appendChild(twoUp);

  if (beverages.length > 1) {
    bodyCards.appendChild(buildTrendingStrip(beverages.slice(1, 6)));
  }

  if (posts.length > 0) {
    bodyCards.appendChild(buildCircleTeaser(posts));
  }

  bodyCards.appendChild(buildJourneyLinks());

  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  bodyCards.appendChild(disclaimer);

  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.innerHTML = 'Please drink responsibly. · <a href="#/legal">Privacy</a> · <a href="#/legal">Terms</a>';
  bodyCards.appendChild(footer);
}

function buildBeverageHero(beverage) {
  const card = document.createElement('article');
  card.className = 'hero-card';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Featured: ${beverage?.name || 'Midnight Old Fashioned'}`);

  const hasImage = beverage?.imageURL;
  card.innerHTML = `
    <div class="hero-card__bg">
      ${hasImage ? `<img class="hero-card__photo" src="${beverage.imageURL}" alt="" loading="eager">` : ''}
      <div class="hero-card__gradient-overlay"></div>
      ${!hasImage ? `<div class="hero-card__bg-icon">${iconHTML('wineglassFill', 90)}</div>` : ''}
      <div class="hero-card__fade"></div>
    </div>
    <div class="hero-card__content">
      <h2 class="hero-card__title">${beverage?.name || 'Midnight Old Fashioned'}</h2>
      <p class="hero-card__subtitle">${beverage?.description || 'Smoked bourbon, demerara, aromatic bitters'}</p>
      <span class="hero-card__link">Pour →</span>
    </div>
  `;

  const handler = () => navigate('pour', { id: beverage?.id });
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return card;
}

function buildTonightsMoveCard(events) {
  const first = events[0];
  const card = document.createElement('article');
  card.className = 'move-card move-card--compact';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', "Tonight's Move");

  const timeStr = first ? new Date(first.date).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }) : '7 PM';

  card.innerHTML = `
    <div class="move-card__icon-wrap" style="background: var(--gradient-neon)">
      ${iconHTML('moonStars', 20)}
    </div>
    <h3 class="move-card__title">Plan Your Night</h3>
    <p class="move-card__subtitle">${first ? `Starts ${timeStr} · ${first.venueName}` : 'Curated for Detroit'}</p>
  `;
  card.querySelector('.move-card__icon-wrap .unp-icon').style.color = '#fff';

  card.addEventListener('click', () => navigate('nextmove'));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('nextmove'); } });
  return card;
}

function buildExploreCard(events, venues) {
  const card = document.createElement('article');
  card.className = 'events-near-card events-near-card--compact';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', 'Explore events and venues');

  const openCount = venues.filter(v => v.isOpen).length;

  card.innerHTML = `
    <div class="events-near-card__icon-wrap" style="background: linear-gradient(135deg, rgba(6,182,212,0.25), rgba(6,182,212,0.08))">
      ${iconHTML('magnifyingGlass', 20)}
    </div>
    <h3 class="events-near-card__title">Explore</h3>
    <p class="events-near-card__venue">${events.length} events · ${openCount} venues open</p>
  `;
  card.querySelector('.events-near-card__icon-wrap .unp-icon').style.color = 'var(--color-azure)';

  card.addEventListener('click', () => navigate('explore'));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('explore'); } });
  return card;
}

function buildTrendingStrip(beverages) {
  const section = document.createElement('section');
  section.className = 'home-trending';

  const label = document.createElement('p');
  label.className = 'home-trending__label';
  label.textContent = 'Trending tonight';
  section.appendChild(label);

  const strip = document.createElement('div');
  strip.className = 'home-trending__strip';

  for (const bev of beverages) {
    const chip = document.createElement('button');
    chip.className = 'home-trending__chip';
    chip.innerHTML = `
      <span class="home-trending__chip-icon">${iconHTML('wineglassFill', 12)}</span>
      <span class="home-trending__chip-name">${bev.name}</span>
    `;
    chip.addEventListener('click', () => navigate('pour', { id: bev.id }));
    strip.appendChild(chip);
  }

  section.appendChild(strip);
  return section;
}

function buildCircleTeaser(posts) {
  const section = document.createElement('section');
  section.className = 'home-circle-teaser';
  section.setAttribute('role', 'button');
  section.setAttribute('tabindex', '0');

  const recent = posts.slice(0, 3);
  const avatars = recent.map(p =>
    `<span class="home-circle-teaser__avatar">${(p.authorName || 'U').charAt(0)}</span>`
  ).join('');

  section.innerHTML = `
    <div class="home-circle-teaser__avatars">${avatars}</div>
    <div class="home-circle-teaser__text">
      <p class="home-circle-teaser__headline">Pour Circle</p>
      <p class="home-circle-teaser__sub">${posts.length} conversations tonight</p>
    </div>
    <span class="home-circle-teaser__arrow">${iconHTML('chevronRight', 14)}</span>
  `;
  section.querySelector('.home-circle-teaser__arrow .unp-icon').style.color = 'var(--text-muted)';

  section.addEventListener('click', () => navigate('circle'));
  section.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('circle'); } });
  return section;
}

function buildJourneyLinks() {
  const row = document.createElement('nav');
  row.className = 'home-journey-links';
  row.setAttribute('aria-label', 'Browse journeys');

  const journeys = [
    { id: 'pour', label: 'The Pour' },
    { id: 'nextmove', label: 'Next Move' },
    { id: 'explore', label: 'Explore' },
  ];

  for (const j of journeys) {
    const link = document.createElement('button');
    link.className = 'home-journey-links__item';
    link.textContent = j.label;
    link.addEventListener('click', () => navigate(j.id));
    row.appendChild(link);
  }
  return row;
}
