const KEYS = {
  AGE_VERIFIED: 'unp_age_verified',
  COLLECTION: 'unp_collection',
  SAVED_ITEMS: 'unp_saved',
  THEME: 'unp_theme',
  BOOKMARKS: 'unp_bookmarks'
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function isAgeVerified() {
  return read(KEYS.AGE_VERIFIED, false) === true;
}

export function setAgeVerified() {
  write(KEYS.AGE_VERIFIED, true);
}

export function getCollection() {
  return read(KEYS.COLLECTION, { beverages: [], events: [], venues: [] });
}

export function addToCollection(type, item) {
  const col = getCollection();
  if (!col[type]) col[type] = [];
  if (col[type].some(i => i.id === item.id)) return col;
  col[type].push({ id: item.id, name: item.name || item.title });
  write(KEYS.COLLECTION, col);
  return col;
}

export function removeFromCollection(type, id) {
  const col = getCollection();
  if (!col[type]) return col;
  col[type] = col[type].filter(i => i.id !== id);
  write(KEYS.COLLECTION, col);
  return col;
}

export function clearCollection() {
  write(KEYS.COLLECTION, { beverages: [], events: [], venues: [] });
}

export function getCollectionCount() {
  const col = getCollection();
  return col.beverages.length + col.events.length + col.venues.length;
}

export function isInCollection(type, id) {
  const col = getCollection();
  return (col[type] || []).some(i => i.id === id);
}

export function isSaved(id) {
  return read(KEYS.SAVED_ITEMS, []).includes(id);
}

export function toggleSaved(id) {
  const saved = read(KEYS.SAVED_ITEMS, []);
  const idx = saved.indexOf(id);
  if (idx === -1) saved.push(id);
  else saved.splice(idx, 1);
  write(KEYS.SAVED_ITEMS, saved);
  return idx === -1;
}

export function getTheme() {
  return read(KEYS.THEME, 'night');
}

export function toggleTheme() {
  const current = getTheme();
  const next = current === 'night' ? 'day' : 'night';
  write(KEYS.THEME, next);
  document.documentElement.setAttribute('data-theme', next);
  return next;
}

export function initTheme() {
  document.documentElement.setAttribute('data-theme', getTheme());
}

export function isBookmarked(id) {
  return read(KEYS.BOOKMARKS, []).includes(id);
}

export function toggleBookmark(id) {
  const bm = read(KEYS.BOOKMARKS, []);
  const idx = bm.indexOf(id);
  if (idx === -1) bm.push(id);
  else bm.splice(idx, 1);
  write(KEYS.BOOKMARKS, bm);
  return idx === -1;
}
