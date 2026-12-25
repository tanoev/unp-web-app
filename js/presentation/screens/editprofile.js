import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderAvatarInitials } from '../components/cards.js';
import * as repo from '../../data/repository.js';

let accountType = 'general';
let ambassadorTier = 'bronze';
let billingCycle = 'monthly';

export function initEditProfileScreen() {
  registerScreen('editprofile', render);
}

async function render() {
  const container = document.getElementById('screen-editprofile');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Edit Profile', { showBack: true });
  content.appendChild(header);

  const users = await repo.fetchUsers();
  const user = users[0];
  if (!user) return;

  // Photo section
  const photoSection = document.createElement('div');
  photoSection.className = 'edit-photo-section';
  const avatarWrap = document.createElement('div');
  avatarWrap.className = 'edit-photo-section__avatar';
  avatarWrap.appendChild(renderAvatarInitials(user.name, 100));
  const cameraOverlay = document.createElement('div');
  cameraOverlay.className = 'edit-photo-section__overlay';
  cameraOverlay.appendChild(icon('camera', 24));
  avatarWrap.appendChild(cameraOverlay);
  photoSection.appendChild(avatarWrap);
  content.appendChild(photoSection);

  // Account type selector
  const typeLabel = document.createElement('h3');
  typeLabel.className = 'settings-group__header';
  typeLabel.textContent = 'ACCOUNT TYPE';
  content.appendChild(typeLabel);

  const typeSelector = document.createElement('div');
  typeSelector.className = 'segmented-tabs';
  const types = [
    { key: 'general', label: 'General' },
    { key: 'ambassador', label: 'Ambassador' },
    { key: 'ambassador_venue', label: 'Ambassador Venue' },
  ];
  for (const t of types) {
    const btn = document.createElement('button');
    btn.className = `segmented-tab${accountType === t.key ? ' segmented-tab--active' : ''}`;
    btn.textContent = t.label;
    btn.addEventListener('click', () => { accountType = t.key; render(); });
    typeSelector.appendChild(btn);
  }
  content.appendChild(typeSelector);

  // Ambassador tier card (shown when ambassador selected)
  if (accountType === 'ambassador' || accountType === 'ambassador_venue') {
    const tierCard = document.createElement('div');
    tierCard.className = 'ambassador-tier-card';

    const tierLabel = document.createElement('span');
    tierLabel.className = 'ambassador-tier-card__label';
    tierLabel.textContent = 'TIER';
    tierCard.appendChild(tierLabel);

    const tierRow = document.createElement('div');
    tierRow.className = 'ambassador-tier-card__row';
    const tiers = [
      { key: 'bronze', label: 'Bronze', color: 'var(--color-copper)' },
      { key: 'silver', label: 'Silver', color: 'var(--text-secondary)' },
      { key: 'gold', label: 'Gold', color: 'var(--color-gold)' },
    ];
    for (const tier of tiers) {
      const chip = document.createElement('button');
      chip.className = `tier-select-chip${ambassadorTier === tier.key ? ' tier-select-chip--active' : ''}`;
      if (ambassadorTier === tier.key) chip.style.borderColor = tier.color;
      chip.textContent = tier.label;
      chip.addEventListener('click', () => { ambassadorTier = tier.key; render(); });
      tierRow.appendChild(chip);
    }
    tierCard.appendChild(tierRow);

    const billingLabel = document.createElement('span');
    billingLabel.className = 'ambassador-tier-card__label';
    billingLabel.style.marginTop = 'var(--space-sm)';
    billingLabel.textContent = 'BILLING';
    tierCard.appendChild(billingLabel);

    const billingRow = document.createElement('div');
    billingRow.className = 'ambassador-tier-card__row';
    const cycles = [
      { key: 'monthly', label: 'Monthly' },
      { key: 'annually', label: 'Annually' },
    ];
    for (const c of cycles) {
      const chip = document.createElement('button');
      chip.className = `tier-select-chip${billingCycle === c.key ? ' tier-select-chip--active' : ''}`;
      chip.textContent = c.label;
      chip.addEventListener('click', () => { billingCycle = c.key; render(); });
      billingRow.appendChild(chip);
    }
    tierCard.appendChild(billingRow);
    content.appendChild(tierCard);
  }

  // Basic Info fields
  const infoLabel = document.createElement('h3');
  infoLabel.className = 'settings-group__header';
  infoLabel.textContent = 'BASIC INFORMATION';
  content.appendChild(infoLabel);

  const infoCard = document.createElement('div');
  infoCard.className = 'settings-group__card';

  const fields = [
    { label: 'Name', value: user.name, placeholder: 'Your name' },
    { label: 'Email', value: user.email || 'user@example.com', placeholder: 'Email address' },
    { label: 'Location', value: 'Detroit, Michigan', placeholder: 'City, State' },
  ];
  for (const f of fields) {
    const row = document.createElement('div');
    row.className = 'edit-field';
    const label = document.createElement('label');
    label.className = 'edit-field__label';
    label.textContent = f.label;
    row.appendChild(label);
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-field__input';
    input.value = f.value;
    input.placeholder = f.placeholder;
    row.appendChild(input);
    infoCard.appendChild(row);
  }
  content.appendChild(infoCard);

  // Save button
  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn-primary';
  saveBtn.style.marginTop = 'var(--space-lg)';
  saveBtn.textContent = 'Save Changes';
  saveBtn.addEventListener('click', () => {
    saveBtn.textContent = 'Saved!';
    saveBtn.style.background = 'var(--color-success)';
    setTimeout(() => { saveBtn.textContent = 'Save Changes'; saveBtn.style.background = ''; }, 2000);
  });
  content.appendChild(saveBtn);
}
