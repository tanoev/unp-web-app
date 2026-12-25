import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';

export function initSettingsScreen() {
  registerScreen('settings', render);
}

function render() {
  const container = document.getElementById('screen-settings');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Settings', { showBack: true });
  content.appendChild(header);

  // Account section
  renderGroup(content, 'ACCOUNT', [
    { iconName: 'creditcard', label: 'Payment Methods', onClick: () => showToast('Coming in Phase 2') },
    { iconName: 'location', label: 'Saved Addresses', onClick: () => showToast('Coming in Phase 2') },
    { iconName: 'bell', label: 'Notifications', onClick: () => { window.location.hash = '#/notifications'; } },
  ]);

  // Preferences section
  renderGroup(content, 'PREFERENCES', [
    { iconName: 'locationArrow', label: 'Location Services', toggle: true },
    { iconName: 'paintbrush', label: 'Appearance', onClick: () => showToast('Use theme toggle on Profile') },
    { iconName: 'globe', label: 'Language', detail: 'English' },
  ]);

  // Support section
  renderGroup(content, 'SUPPORT', [
    { iconName: 'questionmark', label: 'Help & Support', onClick: () => { window.location.hash = '#/about'; } },
    { iconName: 'bubbleLeftFill', label: 'Live Chat', onClick: () => showToast('Coming in Phase 2') },
    { iconName: 'envelope', label: 'Email Us', detail: 'support@unp.app' },
  ]);
}

function renderGroup(content, title, items) {
  const group = document.createElement('div');
  group.className = 'settings-group';

  const header = document.createElement('h3');
  header.className = 'settings-group__header';
  header.textContent = title;
  group.appendChild(header);

  const card = document.createElement('div');
  card.className = 'settings-group__card';

  for (const item of items) {
    const row = document.createElement('div');
    row.className = 'nav-row';
    if (item.onClick) row.style.cursor = 'pointer';

    const ico = document.createElement('span');
    ico.className = 'nav-row__icon';
    const icoEl = icon(item.iconName, 18);
    icoEl.style.color = 'var(--color-copper)';
    ico.appendChild(icoEl);
    row.appendChild(ico);

    const label = document.createElement('span');
    label.className = 'nav-row__label';
    label.textContent = item.label;
    row.appendChild(label);

    if (item.toggle) {
      const toggle = document.createElement('label');
      toggle.className = 'toggle-switch';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = true;
      toggle.appendChild(input);
      const slider = document.createElement('span');
      slider.className = 'toggle-switch__slider';
      toggle.appendChild(slider);
      row.appendChild(toggle);
    } else if (item.detail) {
      const detail = document.createElement('span');
      detail.style.cssText = 'font:var(--font-caption);color:var(--text-secondary)';
      detail.textContent = item.detail;
      row.appendChild(detail);
    } else {
      const chevron = document.createElement('span');
      chevron.className = 'nav-row__chevron';
      chevron.appendChild(icon('chevronRight', 14));
      row.appendChild(chevron);
    }

    if (item.onClick) row.addEventListener('click', item.onClick);
    card.appendChild(row);
  }
  group.appendChild(card);
  content.appendChild(group);
}

function showToast(msg) {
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
