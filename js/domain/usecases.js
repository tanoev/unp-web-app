import * as repo from '../data/repository.js';
import * as storage from '../data/storage.js';

export async function searchContent(query) {
  if (!query || query.length < 2) {
    return { beverages: [], events: [], venues: [], bartenders: [] };
  }
  const q = query.toLowerCase();
  const [beverages, events, venues, bartenders] = await Promise.all([
    repo.fetchBeverages(),
    repo.fetchEvents(),
    repo.fetchVenues(),
    repo.fetchBartenders()
  ]);
  return {
    beverages: beverages.filter(b => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)),
    events: events.filter(e => e.title.toLowerCase().includes(q) || e.venueName.toLowerCase().includes(q)),
    venues: venues.filter(v => v.name.toLowerCase().includes(q)),
    bartenders: bartenders.filter(b => b.name.toLowerCase().includes(q))
  };
}

export async function fetchAllContent() {
  const [beverages, events, venues] = await Promise.all([
    repo.fetchBeverages(),
    repo.fetchEvents(),
    repo.fetchVenues()
  ]);
  return { beverages, events, venues };
}

export function getCollectionSummary() {
  const col = storage.getCollection();
  const parts = [];
  if (col.beverages.length) parts.push(`${col.beverages.length} drink${col.beverages.length > 1 ? 's' : ''}`);
  if (col.events.length) parts.push(`${col.events.length} event${col.events.length > 1 ? 's' : ''}`);
  if (col.venues.length) parts.push(`${col.venues.length} spot${col.venues.length > 1 ? 's' : ''}`);
  return {
    collection: col,
    count: storage.getCollectionCount(),
    summary: parts.length ? parts.join(', ') : 'Empty collection'
  };
}

export function buildShareText() {
  const { collection } = getCollectionSummary();
  const lines = ['Check out my UNP night plan:'];
  if (collection.beverages.length) {
    lines.push('', 'Drinks:');
    collection.beverages.forEach(b => lines.push(`  - ${b.name}`));
  }
  if (collection.events.length) {
    lines.push('', 'Events:');
    collection.events.forEach(e => lines.push(`  - ${e.name}`));
  }
  if (collection.venues.length) {
    lines.push('', 'Spots:');
    collection.venues.forEach(v => lines.push(`  - ${v.name}`));
  }
  return lines.join('\n');
}
