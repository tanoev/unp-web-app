import { registerScreen, navigate } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon, iconHTML } from '../components/icons2.js';
import { renderSectionHeader } from '../components/cards.js';
import * as repo from '../../data/repository.js';
import * as storage from '../../data/storage.js';

let selectedVibe = null;

export function initNextMoveScreen() {
  registerScreen('nextmove', render);
}

const vibeFilters = {
  spritz: { categories: ['brunch', 'social', 'festival'], label: 'Light & social' },
  stirred: { categories: ['masterclass', 'tasting', 'live_music'], label: 'Bold & curated' },
  surprise: { categories: null, label: 'A bit of everything' },
};

function filterEventsByVibe(events, vibeId) {
  if (!vibeId || vibeId === 'surprise') {
    const shuffled = [...events];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return vibeId === 'surprise' ? shuffled : events;
  }
  const filter = vibeFilters[vibeId];
  if (!filter || !filter.categories) return events;
  const matched = events.filter(e => filter.categories.includes(e.category));
  return matched.length > 0 ? matched : events;
}

function formatEventTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' });
}

async function render(params = {}) {
  if (params.vibe) selectedVibe = params.vibe;
  const container = document.getElementById('screen-nextmove');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader("Your Next Move", { showBack: true });
  content.appendChild(header);

  // Hero card
  const hero = document.createElement('article');
  hero.className = 'nextmove-hero';

  const heroIcon = icon('moonStars', 90);
  heroIcon.className = 'nextmove-hero__icon';
  hero.appendChild(heroIcon);

  const heroContent = document.createElement('div');
  heroContent.className = 'nextmove-hero__content';

  const now = new Date();
  const hour = now.getHours();
  const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  const heroCtx = document.createElement('span');
  heroCtx.className = 'nextmove-hero__context';
  heroCtx.textContent = `Detroit · ${now.toLocaleString('en', { weekday: 'long' })} ${timeOfDay}`;
  heroContent.appendChild(heroCtx);

  const heroTitle = document.createElement('h2');
  heroTitle.className = 'nextmove-hero__title';
  heroTitle.textContent = 'Your night, curated';
  heroContent.appendChild(heroTitle);
  const heroDesc = document.createElement('p');
  heroDesc.className = 'nextmove-hero__desc';
  heroDesc.textContent = 'Drinks paired, venues mapped, timing set. Just bring the crew.';
  heroContent.appendChild(heroDesc);
  hero.appendChild(heroContent);
  content.appendChild(hero);

  const events = await repo.fetchEvents();

  // Pick your vibe
  const vibeSection = document.createElement('section');
  vibeSection.style.marginTop = 'var(--space-lg)';
  vibeSection.appendChild(renderSectionHeader('Pick your vibe'));

  const vibeRow = document.createElement('div');
  vibeRow.className = 'vibe-cards';
  const vibes = [
    { id: 'spritz', iconName: 'sparkles', label: 'Spritz First', desc: 'Light & social' },
    { id: 'stirred', iconName: 'arrowClockwise', label: 'Stirred First', desc: 'Bold & curated' },
    { id: 'surprise', iconName: 'dice', label: 'Surprise Me', desc: 'Mix it up' },
  ];
  for (const v of vibes) {
    const card = document.createElement('button');
    card.className = `vibe-card${selectedVibe === v.id ? ' vibe-card--selected' : ''}`;

    const iconWrap = document.createElement('div');
    iconWrap.className = 'vibe-card__icon-wrap';
    const icoEl = icon(v.iconName, 18);
    if (selectedVibe !== v.id) icoEl.style.color = 'var(--text-secondary)';
    iconWrap.appendChild(icoEl);
    card.appendChild(iconWrap);

    const label = document.createElement('span');
    label.className = 'vibe-card__label';
    label.textContent = v.label;
    card.appendChild(label);

    const desc = document.createElement('span');
    desc.className = 'vibe-card__desc';
    desc.textContent = v.desc;
    card.appendChild(desc);

    card.addEventListener('click', () => { selectedVibe = v.id; render(); });
    vibeRow.appendChild(card);
  }
  vibeSection.appendChild(vibeRow);

  if (selectedVibe) {
    const vibeNote = document.createElement('p');
    vibeNote.className = 'vibe-note';
    vibeNote.textContent = `Showing ${vibeFilters[selectedVibe].label.toLowerCase()} events`;
    vibeSection.appendChild(vibeNote);
  }

  content.appendChild(vibeSection);

  // Tonight's Plan timeline — filtered by vibe, using real times
  const filtered = filterEventsByVibe(events, selectedVibe);
  const planEvents = filtered.slice(0, 3);

  if (planEvents.length > 0) {
    const timelineSection = document.createElement('section');
    timelineSection.style.marginTop = 'var(--space-lg)';
    timelineSection.appendChild(renderSectionHeader("Your lineup"));

    const timeline = document.createElement('div');
    timeline.className = 'timeline';

    for (let i = 0; i < planEvents.length; i++) {
      const ev = planEvents[i];
      const isSaved = storage.isInCollection('events', ev.id);

      const step = document.createElement('div');
      step.className = 'timeline-step';

      const dotCol = document.createElement('div');
      dotCol.className = 'timeline-step__dot-col';
      const dot = document.createElement('div');
      dot.className = 'timeline-step__dot';
      dotCol.appendChild(dot);
      if (i < planEvents.length - 1) {
        const line = document.createElement('div');
        line.className = 'timeline-step__line';
        dotCol.appendChild(line);
      }
      step.appendChild(dotCol);

      const info = document.createElement('div');
      info.className = 'timeline-step__info';
      const time = document.createElement('span');
      time.className = 'timeline-step__time';
      time.textContent = formatEventTime(ev.date);
      info.appendChild(time);
      const title = document.createElement('span');
      title.className = 'timeline-step__title';
      title.textContent = ev.venueName;
      info.appendChild(title);
      const sub = document.createElement('span');
      sub.className = 'timeline-step__sub';
      sub.textContent = ev.title;
      info.appendChild(sub);
      step.appendChild(info);

      // Add to collection button
      const addBtn = document.createElement('button');
      addBtn.className = 'timeline-step__save';
      addBtn.setAttribute('aria-label', isSaved ? `${ev.title} saved` : `Save ${ev.title}`);
      addBtn.innerHTML = iconHTML(isSaved ? 'bookmarkFill' : 'bookmark', 16);
      if (isSaved) addBtn.style.color = 'var(--color-ember)';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nowSaved = storage.isInCollection('events', ev.id);
        if (nowSaved) {
          storage.removeFromCollection('events', ev.id);
        } else {
          storage.addToCollection('events', { id: ev.id, name: ev.title });
        }
        render();
      });
      step.appendChild(addBtn);

      step.addEventListener('click', () => navigate('explore', { id: ev.id }));
      step.style.cursor = 'pointer';
      timeline.appendChild(step);
    }
    timelineSection.appendChild(timeline);
    content.appendChild(timelineSection);
  }

  // Fallback row
  const fallback = document.createElement('button');
  fallback.className = 'nav-row';
  fallback.style.marginTop = 'var(--space-xl)';
  fallback.style.background = 'var(--color-surface)';
  fallback.style.borderRadius = 'var(--radius-large)';
  const fbLabel = document.createElement('span');
  fbLabel.className = 'nav-row__label';
  fbLabel.textContent = "Not feeling tonight's plan?";
  fbLabel.style.color = 'var(--text-primary)';
  fallback.appendChild(fbLabel);
  fallback.appendChild(icon('chevronRight', 14));
  fallback.addEventListener('click', () => navigate('explore'));
  content.appendChild(fallback);

  // Keep exploring
  const linkedSection = document.createElement('section');
  linkedSection.style.marginTop = 'var(--space-lg)';
  linkedSection.appendChild(renderSectionHeader('Keep exploring'));
  const linkedChips = document.createElement('div');
  linkedChips.className = 'linked-chips';
  const links = [
    { label: 'The Pour', iconName: 'wineglassFill', route: 'pour' },
    { label: 'Explore', iconName: 'location', route: 'explore' },
  ];
  for (const l of links) {
    const chip = document.createElement('button');
    chip.className = 'linked-chip';
    chip.appendChild(icon(l.iconName, 12));
    const text = document.createElement('span');
    text.textContent = l.label;
    chip.appendChild(text);
    chip.addEventListener('click', () => navigate(l.route));
    linkedChips.appendChild(chip);
  }
  linkedSection.appendChild(linkedChips);
  content.appendChild(linkedSection);
}
