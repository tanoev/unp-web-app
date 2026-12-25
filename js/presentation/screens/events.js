import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderEventCard, renderAvatarInitials } from '../components/cards.js';
import { EventCategory } from '../../domain/models.js';
import * as repo from '../../data/repository.js';

let activeFilter = 'all';
let activeView = 'list';
let activeTime = 'all';

export function initEventsScreen() {
  registerScreen('events', render);
}

async function render() {
  const container = document.getElementById('screen-events');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Events', {
    showBack: true,
    rightActions: [],
  });
  content.appendChild(header);

  // Stories row
  const stories = document.createElement('div');
  stories.className = 'stories-row';

  const addStory = document.createElement('button');
  addStory.className = 'story-bubble';
  const addCircle = document.createElement('div');
  addCircle.className = 'story-bubble__circle story-bubble__circle--add';
  addCircle.appendChild(icon('plus', 20));
  addStory.appendChild(addCircle);
  const addLabel = document.createElement('span');
  addLabel.className = 'story-bubble__name';
  addLabel.textContent = 'Your Story';
  addStory.appendChild(addLabel);
  stories.appendChild(addStory);

  const users = await repo.fetchUsers();
  for (const u of users.slice(0, 5)) {
    const bubble = document.createElement('button');
    bubble.className = 'story-bubble';
    const circle = document.createElement('div');
    circle.className = 'story-bubble__circle';
    circle.style.border = '2px solid var(--color-ember)';
    circle.appendChild(renderAvatarInitials(u.name, 48));
    bubble.appendChild(circle);
    const name = document.createElement('span');
    name.className = 'story-bubble__name';
    name.textContent = u.name.split(' ')[0];
    bubble.appendChild(name);
    stories.appendChild(bubble);
  }
  content.appendChild(stories);

  // Controls row
  const controls = document.createElement('div');
  controls.className = 'events-controls';

  // Top row: map/list toggle + time filters
  const topRow = document.createElement('div');
  topRow.className = 'events-controls__top';

  // Map/List toggle
  const mapListToggle = document.createElement('div');
  mapListToggle.className = 'map-list-toggle';
  for (const v of ['Map', 'List']) {
    const btn = document.createElement('button');
    btn.className = `map-list-toggle__btn${activeView === v.toLowerCase() ? ' map-list-toggle__btn--active' : ''}`;
    btn.textContent = v;
    btn.addEventListener('click', () => { activeView = v.toLowerCase(); render(); });
    mapListToggle.appendChild(btn);
  }
  topRow.appendChild(mapListToggle);

  // Time filter chips
  const timeChips = document.createElement('div');
  timeChips.className = 'time-filter-chips';
  for (const t of [{ key: 'all', label: 'All' }, { key: 'day', label: 'Day' }, { key: 'night', label: 'Night' }, { key: 'latenight', label: 'Late Night' }]) {
    const chip = document.createElement('button');
    chip.className = `filter-chip${activeTime === t.key ? ' filter-chip--active' : ''}`;
    chip.textContent = t.label;
    chip.addEventListener('click', () => { activeTime = t.key; render(); });
    timeChips.appendChild(chip);
  }
  topRow.appendChild(timeChips);
  controls.appendChild(topRow);

  // Category filter chips
  const catChips = document.createElement('div');
  catChips.className = 'category-chips';
  const categories = [{ key: 'all', label: 'All' }, ...Object.entries(EventCategory).map(([k, v]) => ({ key: k, label: v }))];
  for (const cat of categories) {
    const chip = document.createElement('button');
    chip.className = `filter-chip${activeFilter === cat.key ? ' filter-chip--active' : ''}`;
    chip.textContent = cat.label;
    chip.addEventListener('click', () => { activeFilter = cat.key; render(); });
    catChips.appendChild(chip);
  }
  controls.appendChild(catChips);
  content.appendChild(controls);

  const events = await repo.fetchEvents();
  const filtered = activeFilter === 'all' ? events : events.filter(e => e.category === activeFilter);

  if (activeView === 'map') {
    // Map placeholder
    const mapDiv = document.createElement('div');
    mapDiv.style.cssText = 'height:300px;background:var(--color-surface);border-radius:var(--radius-large);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--space-md);margin-bottom:var(--space-md)';
    const mapIcon = icon('mapFill', 48);
    mapIcon.style.color = 'var(--text-muted)';
    mapDiv.appendChild(mapIcon);
    const mapText = document.createElement('p');
    mapText.style.cssText = 'font:var(--font-body);color:var(--text-muted)';
    mapText.textContent = 'Map view coming in Phase 2';
    mapDiv.appendChild(mapText);
    content.appendChild(mapDiv);
  }

  // Search bar (shown in list view)
  if (activeView === 'list') {
    const searchBar = document.createElement('div');
    searchBar.className = 'search-bar';
    const searchIcon = icon('magnifyingGlass', 16);
    searchIcon.style.color = 'var(--text-muted)';
    searchBar.appendChild(searchIcon);
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search events...';
    searchInput.setAttribute('aria-label', 'Search events');
    searchBar.appendChild(searchInput);
    content.appendChild(searchBar);

    // Event list
    const eventList = document.createElement('div');
    eventList.style.display = 'flex';
    eventList.style.flexDirection = 'column';
    eventList.style.gap = 'var(--space-sm)';
    for (const ev of filtered) {
      eventList.appendChild(renderEventCard(ev));
    }
    content.appendChild(eventList);

    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      for (const card of eventList.children) {
        const label = card.getAttribute('aria-label') || '';
        card.hidden = q && !label.toLowerCase().includes(q);
      }
    });
  }
}

function showPhase2Toast(msg = 'Coming in Phase 2') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('toast--visible');
  setTimeout(() => toast.classList.remove('toast--visible'), 2000);
}
