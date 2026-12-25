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
        <p class="home-greeting__hello">${getTimeGreeting()}, Detroit</p>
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

  const featuredEvent = events.find(e => e.isFeatured) || events[0];
  bodyCards.appendChild(buildSpotlightHero(featuredEvent));

  bodyCards.appendChild(buildVibeSection());

  bodyCards.appendChild(buildTonightSection(events, venues));

  bodyCards.appendChild(buildBeverageSpotlight(beverages[0]));

  if (posts.length > 0) {
    bodyCards.appendChild(buildCircleTeaser(posts));
  }

  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  bodyCards.appendChild(disclaimer);

  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.innerHTML = 'Please drink responsibly. · <a href="#/legal">Privacy</a> · <a href="#/legal">Terms</a>';
  bodyCards.appendChild(footer);
}

function buildSpotlightHero(event) {
  const card = document.createElement('article');
  card.className = 'hero-card';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Featured: ${event.title}`);

  const time = new Date(event.date).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' });
  const categoryLabel = {
    masterclass: 'Masterclass',
    tasting: 'Tasting',
    live_music: 'Live Music',
    brunch: 'Brunch',
    festival: 'Festival',
    social: 'Social',
  }[event.category] || 'Event';

  card.innerHTML = `
    <div class="hero-card__bg">
      <img class="hero-card__photo" src="assets/drinks/hero-splash.jpg" alt="" loading="eager">
      <div class="hero-card__gradient-overlay"></div>
      <div class="hero-card__fade"></div>
    </div>
    <div class="hero-card__content">
      <span class="hero-card__badge">Tonight ${time}</span>
      <h2 class="hero-card__title">${event.title}</h2>
      <p class="hero-card__subtitle">${event.venueName} · ${categoryLabel}</p>
      <span class="hero-card__link">Details →</span>
    </div>
  `;

  const handler = () => navigate('explore', { eventId: event.id });
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return card;
}

function buildBeverageSpotlight(beverage) {
  const section = document.createElement('section');
  section.className = 'home-beverage-spotlight';
  section.setAttribute('role', 'button');
  section.setAttribute('tabindex', '0');

  const spirit = beverage?.ingredients?.[0]?.replace(/^[\d\s.\/]+(?:oz|ml|cl|dash(?:es)?|splash|cube)?\s*/i, '') || 'Bourbon whiskey';
  const cat = beverage?.category ? beverage.category.charAt(0).toUpperCase() + beverage.category.slice(1) : 'Classics';

  section.innerHTML = `
    <div class="home-beverage-spotlight__icon">${iconHTML('wineglassFill', 18)}</div>
    <div class="home-beverage-spotlight__body">
      <span class="home-beverage-spotlight__badge">Beverage of the Day</span>
      <span class="home-beverage-spotlight__name">${beverage?.name || 'Old Fashioned'}</span>
      <span class="home-beverage-spotlight__meta">${spirit} · ${cat}</span>
    </div>
    <span class="home-beverage-spotlight__cta">View ${iconHTML('chevronRight', 12)}</span>
  `;

  const handler = () => navigate('pour');
  section.addEventListener('click', handler);
  section.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return section;
}

function buildVibeSection() {
  const section = document.createElement('section');
  section.className = 'home-vibes';

  const header = document.createElement('div');
  header.className = 'home-vibes__header';
  header.innerHTML = `
    <h2 class="home-vibes__title">Plan Your Night</h2>
    <button class="home-vibes__link">See all</button>
  `;
  header.querySelector('.home-vibes__link').addEventListener('click', () => navigate('nextmove'));
  section.appendChild(header);

  const hint = document.createElement('p');
  hint.className = 'home-vibes__hint';
  hint.textContent = 'Pick your vibe and we\u2019ll curate the night';
  section.appendChild(hint);

  const strip = document.createElement('div');
  strip.className = 'home-vibes__strip';

  const vibes = [
    { id: 'spritz', name: 'Spritz First', sub: 'Light & social', ic: 'sparkles', gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.04))' },
    { id: 'stirred', name: 'Stirred First', sub: 'Bold & curated', ic: 'flame', gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.04))' },
    { id: 'surprise', name: 'Surprise Me', sub: 'Mix it up', ic: 'dice', gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(6,182,212,0.04))' },
  ];

  for (const v of vibes) {
    const card = document.createElement('button');
    card.className = 'home-vibes__card';
    card.style.background = v.gradient;
    card.innerHTML = `
      <span class="home-vibes__card-icon">${iconHTML(v.ic, 20)}</span>
      <span class="home-vibes__card-name">${v.name}</span>
      <span class="home-vibes__card-sub">${v.sub}</span>
    `;
    card.addEventListener('click', () => navigate('nextmove', { vibe: v.id }));
    strip.appendChild(card);
  }

  section.appendChild(strip);
  return section;
}

function buildTonightSection(events, venues) {
  const section = document.createElement('section');
  section.className = 'home-tonight';

  const header = document.createElement('div');
  header.className = 'home-tonight__header';
  header.innerHTML = `
    <h2 class="home-tonight__title">Tonight in Detroit</h2>
    <button class="home-tonight__see-all">See all</button>
  `;
  header.querySelector('.home-tonight__see-all').addEventListener('click', () => navigate('explore'));
  section.appendChild(header);

  const list = document.createElement('div');
  list.className = 'home-tonight__list';

  const featured = events.slice(0, 3);
  for (const evt of featured) {
    const time = new Date(evt.date).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' });
    const card = document.createElement('article');
    card.className = 'home-tonight__card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const categoryLabel = {
      masterclass: 'Masterclass',
      tasting: 'Tasting',
      live_music: 'Live Music',
      brunch: 'Brunch',
      festival: 'Festival',
      social: 'Social',
    }[evt.category] || 'Event';

    card.innerHTML = `
      <div class="home-tonight__time-col">
        <span class="home-tonight__time">${time}</span>
        <span class="home-tonight__cat">${categoryLabel}</span>
      </div>
      <div class="home-tonight__info">
        <p class="home-tonight__event-title">${evt.title}</p>
        <p class="home-tonight__venue">${evt.venueName}</p>
      </div>
      <span class="home-tonight__arrow">${iconHTML('chevronRight', 12)}</span>
    `;

    card.addEventListener('click', () => navigate('explore', { eventId: evt.id }));
    list.appendChild(card);
  }

  section.appendChild(list);

  const openVenues = venues.filter(v => v.isOpen);
  if (openVenues.length > 0) {
    const venueLink = document.createElement('button');
    venueLink.className = 'home-tonight__venue-link';
    venueLink.innerHTML = `${iconHTML('location', 11)} ${openVenues.length} venues open now`;
    venueLink.addEventListener('click', () => navigate('explore'));
    section.appendChild(venueLink);
  }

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

