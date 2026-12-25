import { icon } from './icons2.js';
import { getCollectionCount } from '../../data/storage.js';

const TABS = [
  { id: 'home', label: 'Home', iconName: 'house', iconActiveName: 'houseFill', screen: 'home' },
  { id: 'circle', label: 'Pour Circle', iconName: 'circleDots', iconActiveName: 'circleDots', screen: 'circle' },
  { id: 'profile', label: 'Profile', iconName: 'person', iconActiveName: 'personFill', screen: 'profile' },
];

let activeTabId = 'home';

export function initTabBar() {
  const nav = document.getElementById('tabbar');
  if (!nav) return;
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-label', 'Main navigation');
  nav.innerHTML = '';

  for (const tab of TABS) {
    const btn = document.createElement('button');
    btn.role = 'tab';
    btn.id = `tab-${tab.id}`;
    btn.setAttribute('aria-selected', tab.id === activeTabId ? 'true' : 'false');
    btn.setAttribute('aria-label', tab.label);
    btn.className = `tabbar__tab${tab.id === activeTabId ? ' tabbar__tab--active' : ''}`;
    btn.tabIndex = tab.id === activeTabId ? 0 : -1;
    btn.dataset.screen = tab.screen;

    const iconEl = icon(tab.id === activeTabId ? tab.iconActiveName : tab.iconName, 22);
    iconEl.className = 'tabbar__icon';

    const label = document.createElement('span');
    label.className = 'tabbar__label';
    label.textContent = tab.label;

    btn.append(iconEl, label);

    btn.addEventListener('click', () => {
      window.location.hash = `#/${tab.screen}`;
    });

    nav.appendChild(btn);
  }
}

export function updateActiveTab(screenId) {
  const matchTab = TABS.find(t => t.screen === screenId);
  if (matchTab) activeTabId = matchTab.id;

  const nav = document.getElementById('tabbar');
  if (!nav) return;

  for (const btn of nav.querySelectorAll('.tabbar__tab')) {
    const id = btn.id.replace('tab-', '');
    const t = TABS.find(x => x.id === id);
    const isActive = id === activeTabId;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.className = `tabbar__tab${isActive ? ' tabbar__tab--active' : ''}`;
    btn.tabIndex = isActive ? 0 : -1;

    const iconEl = btn.querySelector('.tabbar__icon');
    if (iconEl && t) {
      const newIcon = icon(isActive ? t.iconActiveName : t.iconName, 22);
      newIcon.className = 'tabbar__icon';
      iconEl.replaceWith(newIcon);
    }
  }
}

export function isTabScreen(screenId) {
  return TABS.some(t => t.screen === screenId);
}

export function updateCollectionBadge() {
  // kept for compatibility
}

export function renderScreenHeader(title, options = {}) {
  const header = document.createElement('header');
  header.className = 'screen-header';

  if (options.showBack) {
    const back = document.createElement('button');
    back.className = 'screen-header__back';
    back.setAttribute('aria-label', 'Go back');
    back.appendChild(icon('chevronLeft', 20));
    back.addEventListener('click', () => window.history.back());
    header.appendChild(back);
  }

  const h = document.createElement('h1');
  h.className = 'screen-header__title';
  h.textContent = title;
  header.appendChild(h);

  if (options.toolbarChips) {
    const toolbar = document.createElement('div');
    toolbar.className = 'screen-header__toolbar';
    for (const chip of options.toolbarChips) {
      const btn = document.createElement('button');
      btn.className = `toolbar-chip${chip.active ? ' toolbar-chip--active' : ''}${chip.primary ? ' toolbar-chip--primary' : ''}`;
      if (chip.icon) btn.appendChild(icon(chip.icon, 14));
      const span = document.createElement('span');
      span.textContent = chip.label;
      btn.appendChild(span);
      if (chip.onClick) btn.addEventListener('click', chip.onClick);
      toolbar.appendChild(btn);
    }
    header.appendChild(toolbar);
  }

  if (options.rightActions) {
    const actions = document.createElement('div');
    actions.className = 'screen-header__actions';
    for (const act of options.rightActions) {
      const btn = document.createElement('button');
      btn.className = 'screen-header__action';
      btn.setAttribute('aria-label', act.label);
      btn.appendChild(icon(act.icon, 20));
      if (act.onClick) btn.addEventListener('click', act.onClick);
      actions.appendChild(btn);
    }
    header.appendChild(actions);
  }

  return header;
}

export function renderBackButton(title) {
  return renderScreenHeader(title, { showBack: true });
}

export function renderToolbarChip(label, iconName, accent, onClick) {
  const btn = document.createElement('button');
  btn.className = `toolbar-chip ${accent ? 'toolbar-chip--primary' : ''}`;
  if (iconName) btn.appendChild(icon(iconName, 14));
  const span = document.createElement('span');
  span.textContent = label;
  btn.appendChild(span);
  btn.addEventListener('click', onClick);
  return btn;
}
