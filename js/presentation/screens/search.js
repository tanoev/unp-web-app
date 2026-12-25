import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderBeverageCard, renderEventCard, renderVenueCard, renderSectionHeader } from '../components/cards.js';
import * as repo from '../../data/repository.js';

export function initSearchScreen() {
  registerScreen('search', render);
}

async function render() {
  const container = document.getElementById('screen-search');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Search', { showBack: true });
  content.appendChild(header);

  // Search bar with mic
  const searchBar = document.createElement('div');
  searchBar.className = 'search-bar search-bar--large';
  const searchIcon = icon('magnifyingGlass', 18);
  searchIcon.style.color = 'var(--text-muted)';
  searchBar.appendChild(searchIcon);
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search drinks, events, venues...';
  searchInput.className = 'search-bar__input';
  searchInput.setAttribute('aria-label', 'Search');
  searchBar.appendChild(searchInput);

  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const micBtn = document.createElement('button');
    micBtn.className = 'search-bar__mic';
    micBtn.setAttribute('aria-label', 'Voice search');
    micBtn.appendChild(icon('mic', 18));
    micBtn.addEventListener('click', () => startVoice(searchInput, resultsContainer));
    searchBar.appendChild(micBtn);
  }
  content.appendChild(searchBar);

  // Search prompt categories
  const prompt = document.createElement('div');
  prompt.className = 'search-prompt';
  const prompts = [
    { icon: 'wineglassFill', label: 'Beverages', color: 'var(--color-copper)' },
    { icon: 'calendar', label: 'Events', color: 'var(--color-success)' },
    { icon: 'location', label: 'Venues', color: 'var(--color-violet)' },
    { icon: 'personFill', label: 'Bartenders', color: 'var(--color-gold)' },
  ];
  for (const p of prompts) {
    const item = document.createElement('button');
    item.className = 'search-prompt__item';
    const ico = icon(p.icon, 16);
    ico.style.color = p.color;
    item.appendChild(ico);
    const label = document.createElement('span');
    label.textContent = p.label;
    item.appendChild(label);
    item.addEventListener('click', () => {
      searchInput.value = p.label;
      doSearch(p.label.toLowerCase(), resultsContainer);
    });
    prompt.appendChild(item);
  }
  content.appendChild(prompt);

  // Pre-query suggestions
  const suggestions = document.createElement('div');
  suggestions.className = 'search-suggestions';
  suggestions.innerHTML = `
    <span class="search-suggestions__label">Try searching</span>
    <div class="search-suggestions__chips"></div>
  `;
  const chips = suggestions.querySelector('.search-suggestions__chips');
  const hints = ['Old Fashioned', 'Jazz', 'Rooftop', 'Tasting', 'Cocktail', 'Brunch'];
  for (const h of hints) {
    const chip = document.createElement('button');
    chip.className = 'search-suggestions__chip';
    chip.textContent = h;
    chip.addEventListener('click', () => {
      searchInput.value = h;
      suggestions.hidden = true;
      doSearch(h, resultsContainer);
    });
    chips.appendChild(chip);
  }
  content.appendChild(suggestions);

  // Results container
  const resultsContainer = document.createElement('div');
  resultsContainer.className = 'search-results';
  content.appendChild(resultsContainer);

  // Live search
  let debounce;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounce);
    suggestions.hidden = searchInput.value.length > 0;
    debounce = setTimeout(() => {
      doSearch(searchInput.value, resultsContainer);
    }, 300);
  });

  searchInput.focus();
}

async function doSearch(query, container) {
  container.innerHTML = '';
  if (!query || query.trim().length < 2) return;

  const q = query.toLowerCase().trim();
  const [beverages, events, venues] = await Promise.all([
    repo.fetchBeverages(),
    repo.fetchEvents(),
    repo.fetchVenues(),
  ]);

  const matchBev = beverages.filter(b => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q) || b.category.toLowerCase().includes(q));
  const matchEv = events.filter(e => e.title.toLowerCase().includes(q) || e.venueName.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));
  const matchVen = venues.filter(v => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q));

  if (matchBev.length > 0) {
    const header = renderSectionHeader(`Beverages (${matchBev.length})`);
    container.appendChild(header);
    for (const b of matchBev) {
      container.appendChild(renderBeverageCard(b));
    }
  }

  if (matchEv.length > 0) {
    const header = renderSectionHeader(`Events (${matchEv.length})`);
    container.appendChild(header);
    for (const e of matchEv) {
      container.appendChild(renderEventCard(e));
    }
  }

  if (matchVen.length > 0) {
    const header = renderSectionHeader(`Venues (${matchVen.length})`);
    container.appendChild(header);
    for (const v of matchVen) {
      container.appendChild(renderVenueCard(v));
    }
  }

  if (matchBev.length + matchEv.length + matchVen.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = `No results for "${query}"`;
    container.appendChild(empty);
  }
}

function startVoice(input, resultsContainer) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    if (event.results[0].isFinal) {
      doSearch(transcript, resultsContainer);
    }
  };

  recognition.onerror = () => {};
  recognition.start();
}
