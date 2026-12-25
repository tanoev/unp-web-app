import { updateActiveTab, isTabScreen } from './components/nav.js';

const backStack = [];
let currentScreen = null;
let currentParams = {};
let currentScrollTop = 0;
const screenInitializers = {};

export function registerScreen(id, initFn) {
  screenInitializers[id] = initFn;
}

export function navigate(screenId, params = {}) {
  if (currentScreen === screenId && JSON.stringify(params) === JSON.stringify(currentParams)) return;

  if (currentScreen) {
    const curEl = document.getElementById(`screen-${currentScreen}`);
    backStack.push({ screen: currentScreen, params: currentParams, scrollTop: curEl ? curEl.scrollTop : 0 });
  }

  showScreen(screenId, params, 'forward');

  const hash = buildHash(screenId, params);
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}

export function goBack() {
  if (backStack.length > 0) {
    const prev = backStack.pop();
    showScreen(prev.screen, prev.params, 'back', prev.scrollTop);
    const hash = buildHash(prev.screen, prev.params);
    window.location.hash = hash;
  }
}

export function getCurrentScreen() { return currentScreen; }
export function getCurrentParams() { return currentParams; }

function showScreen(screenId, params, direction = 'forward', restoreScroll = 0) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = document.querySelectorAll('main > section');

  for (const s of sections) {
    s.hidden = true;
    s.setAttribute('aria-hidden', 'true');
    s.classList.remove('screen-enter', 'screen-enter-back');
  }

  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.hidden = false;
    target.removeAttribute('aria-hidden');

    if (direction === 'back') {
      target.scrollTop = restoreScroll;
    } else {
      target.scrollTop = 0;
    }

    if (!prefersReduced && currentScreen) {
      const cls = direction === 'back' ? 'screen-enter-back' : 'screen-enter';
      target.classList.add(cls);
      target.addEventListener('animationend', () => target.classList.remove(cls), { once: true });
    }
  }

  const tabbar = document.getElementById('tabbar');
  if (tabbar) tabbar.hidden = !isTabScreen(screenId);

  currentScreen = screenId;
  currentParams = params;

  if (isTabScreen(screenId)) updateActiveTab(screenId);

  if (screenInitializers[screenId]) {
    screenInitializers[screenId](params);
  }
}

function buildHash(screenId, params) {
  const q = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  return q ? `#/${screenId}?${q}` : `#/${screenId}`;
}

function parseHash(hash) {
  const clean = hash.replace(/^#\/?/, '');
  const [path, query] = clean.split('?');
  const params = {};
  if (query) {
    for (const pair of query.split('&')) {
      const [k, v] = pair.split('=');
      if (k) params[k] = decodeURIComponent(v || '');
    }
  }
  return { screen: path || 'home', params };
}

export function initRouter() {
  window.addEventListener('hashchange', () => {
    const { screen, params } = parseHash(window.location.hash);
    if (screen !== currentScreen || JSON.stringify(params) !== JSON.stringify(currentParams)) {
      showScreen(screen, params);
    }
  });

  const { screen, params } = parseHash(window.location.hash);
  navigate(screen, params);
}
