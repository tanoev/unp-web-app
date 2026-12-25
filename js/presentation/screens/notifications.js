import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';

const defaults = {
  push: true,
  email: true,
  eventReminders: true,
  communityUpdates: false,
  ambassadorAlerts: false,
};
const state = { ...defaults };

export function initNotificationsScreen() {
  registerScreen('notifications', render);
}

function render() {
  const container = document.getElementById('screen-notifications');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Notifications', { showBack: true });
  content.appendChild(header);

  const card = document.createElement('div');
  card.className = 'settings-group__card';

  const toggles = [
    { key: 'push', label: 'Push Notifications' },
    { key: 'email', label: 'Email Notifications' },
    { key: 'eventReminders', label: 'Event Reminders' },
    { key: 'communityUpdates', label: 'Community Updates' },
    { key: 'ambassadorAlerts', label: 'Ambassador Alerts' },
  ];

  for (const t of toggles) {
    const row = document.createElement('div');
    row.className = 'nav-row';

    const label = document.createElement('span');
    label.className = 'nav-row__label';
    label.textContent = t.label;
    row.appendChild(label);

    const toggle = document.createElement('label');
    toggle.className = 'toggle-switch';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = state[t.key];
    input.addEventListener('change', () => { state[t.key] = input.checked; });
    toggle.appendChild(input);
    const slider = document.createElement('span');
    slider.className = 'toggle-switch__slider';
    toggle.appendChild(slider);
    row.appendChild(toggle);

    card.appendChild(row);
  }
  content.appendChild(card);
}
