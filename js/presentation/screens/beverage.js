import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderBeverageCard, renderVenueCard, renderBartenderCard, renderSectionHeader } from '../components/cards.js';
import * as repo from '../../data/repository.js';

const SPIRIT_CATEGORIES = [
  { key: 'vodka', label: 'Vodka', iconName: 'drop', brands: ['Grey Goose', 'Belvedere', 'Tito\'s'] },
  { key: 'whiskey', label: 'Whiskey', iconName: 'flame', brands: ['Jack Daniel\'s', 'Maker\'s Mark', 'Bulleit'] },
  { key: 'tequila', label: 'Tequila', iconName: 'sunMax', brands: ['Patrón', 'Don Julio', 'Casamigos'] },
  { key: 'rum', label: 'Rum', iconName: 'leaf', brands: ['Bacardi', 'Captain Morgan', 'Havana Club'] },
  { key: 'bourbon', label: 'Bourbon', iconName: 'cylinder', brands: ['Woodford Reserve', 'Buffalo Trace', 'Knob Creek'] },
  { key: 'cognac', label: 'Cognac', iconName: 'star', brands: ['Hennessy', 'Rémy Martin', 'Courvoisier'] },
  { key: 'nonAlcohol', label: 'N/A', iconName: 'sparkles', brands: ['Seedlip', 'Athletic Brewing', 'Curious Elixirs'] },
  { key: 'beer', label: 'Beer', iconName: 'mugHot', brands: ['Guinness', 'Blue Moon', 'Stella Artois'] },
  { key: 'wine', label: 'Wine', iconName: 'wineglassFill', brands: ['Caymus', 'Duckhorn', 'Kim Crawford'] },
];

let activeSpirit = null;

export function initBeverageScreen() {
  registerScreen('beverage', render);
}

async function render() {
  const container = document.getElementById('screen-beverage');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  // Header with toolbar chips (My Mood / Beverage) + upload + UNP Originals
  const header = renderScreenHeader('The Pour', {
    showBack: true,
    toolbarChips: [
      { label: 'My Mood', icon: 'faceSmiling', active: false, onClick: () => { window.location.hash = '#/pour'; } },
      { label: 'Beverage', icon: 'wineglassFill', active: true, onClick: () => {} },
    ],
    rightActions: [],
  });
  content.appendChild(header);

  // UNP Originals chip
  const originalsBtn = document.createElement('button');
  originalsBtn.className = 'toolbar-chip toolbar-chip--primary';
  originalsBtn.style.marginBottom = 'var(--space-sm)';
  originalsBtn.appendChild(icon('sparkles', 12));
  const oText = document.createElement('span');
  oText.textContent = 'UNP Originals';
  originalsBtn.appendChild(oText);
  originalsBtn.addEventListener('click', () => { window.location.hash = '#/originals'; });
  content.appendChild(originalsBtn);

  // Search bar
  const searchBar = document.createElement('div');
  searchBar.className = 'search-bar';
  const searchIcon = icon('magnifyingGlass', 16);
  searchIcon.style.color = 'var(--text-muted)';
  searchBar.appendChild(searchIcon);
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search popular spirit brands...';
  searchInput.setAttribute('aria-label', 'Search beverages');
  searchBar.appendChild(searchInput);
  content.appendChild(searchBar);

  // Spirit category chips
  const spiritRow = document.createElement('div');
  spiritRow.className = 'spirit-chips';
  for (const cat of SPIRIT_CATEGORIES) {
    const chip = document.createElement('button');
    chip.className = `spirit-chip${activeSpirit === cat.key ? ' spirit-chip--active' : ''}`;
    chip.appendChild(icon(cat.iconName, 14));
    const label = document.createElement('span');
    label.textContent = cat.label;
    chip.appendChild(label);
    chip.addEventListener('click', () => {
      activeSpirit = activeSpirit === cat.key ? null : cat.key;
      render();
    });
    spiritRow.appendChild(chip);
  }
  content.appendChild(spiritRow);

  const beverages = await repo.fetchBeverages();

  if (activeSpirit) {
    // Show brands for selected spirit
    const spirit = SPIRIT_CATEGORIES.find(s => s.key === activeSpirit);
    if (spirit && spirit.brands.length > 0) {
      const brandRow = document.createElement('div');
      brandRow.className = 'brand-chips';
      for (const b of spirit.brands) {
        const chip = document.createElement('span');
        chip.className = 'brand-chip';
        chip.textContent = b;
        brandRow.appendChild(chip);
      }
      content.appendChild(brandRow);
    }

    // Recipes for spirit
    const section = document.createElement('section');
    section.style.marginTop = 'var(--space-md)';
    section.appendChild(renderSectionHeader(`${spirit.label} Recipes`));
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = 'var(--space-sm)';
    for (const bev of beverages.slice(0, 3)) {
      list.appendChild(renderBeverageCard(bev));
    }
    section.appendChild(list);
    content.appendChild(section);
  } else {
    // Default: Popular Pour, Popular Venues, Pour Pros
    const pourSection = document.createElement('section');
    pourSection.appendChild(renderSectionHeader('Popular Pour', 'See All', () => {}));
    const beverageList = document.createElement('div');
    beverageList.style.display = 'flex';
    beverageList.style.flexDirection = 'column';
    beverageList.style.gap = 'var(--space-sm)';
    beverageList.id = 'beverage-list';
    for (const bev of beverages.slice(0, 5)) {
      beverageList.appendChild(renderBeverageCard(bev));
    }
    pourSection.appendChild(beverageList);
    content.appendChild(pourSection);

    const venues = await repo.fetchVenues();
    if (venues.length > 0) {
      const venueSection = document.createElement('section');
      venueSection.style.marginTop = 'var(--space-md)';
      venueSection.appendChild(renderSectionHeader('Popular Venues', 'See All', () => { window.location.hash = '#/events'; }));
      const venueList = document.createElement('div');
      venueList.style.display = 'flex';
      venueList.style.flexDirection = 'column';
      venueList.style.gap = 'var(--space-sm)';
      for (const v of venues.slice(0, 3)) {
        venueList.appendChild(renderVenueCard(v));
      }
      venueSection.appendChild(venueList);
      content.appendChild(venueSection);
    }

    const bartenders = await repo.fetchBartenders();
    if (bartenders.length > 0) {
      const btSection = document.createElement('section');
      btSection.style.marginTop = 'var(--space-md)';
      btSection.appendChild(renderSectionHeader('Pour Pros', 'See All', () => {}));
      const btList = document.createElement('div');
      btList.style.display = 'flex';
      btList.style.flexDirection = 'column';
      btList.style.gap = 'var(--space-sm)';
      for (const bt of bartenders.slice(0, 2)) {
        btList.appendChild(renderBartenderCard(bt));
      }
      btSection.appendChild(btList);
      content.appendChild(btSection);
    }

    // Search functionality
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      const list = document.getElementById('beverage-list');
      if (!list) return;
      for (const card of list.children) {
        const label = card.getAttribute('aria-label') || '';
        card.hidden = q && !label.toLowerCase().includes(q);
      }
    });
  }
}

function showPhase2Toast() {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = 'Coming in Phase 2';
  toast.classList.add('toast--visible');
  setTimeout(() => toast.classList.remove('toast--visible'), 2000);
}
