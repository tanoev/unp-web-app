import { registerScreen } from '../router.js';
import { icon } from '../components/icons.js';
import { renderAvatarInitials, renderLabelChip } from '../components/cards.js';
import { getTheme, toggleTheme } from '../../data/storage.js';
import * as repo from '../../data/repository.js';

export function initProfileScreen() {
  registerScreen('profile', render);
}

async function render() {
  const container = document.getElementById('screen-profile');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  // Header: "Profile" + theme toggle
  const header = document.createElement('header');
  header.className = 'screen-header';
  const h1 = document.createElement('h1');
  h1.className = 'screen-header__title';
  h1.textContent = 'Profile';
  header.appendChild(h1);

  const headerActions = document.createElement('div');
  headerActions.className = 'screen-header__actions';

  const isNight = getTheme() === 'night';
  const themeBtn = document.createElement('button');
  themeBtn.className = 'screen-header__action';
  themeBtn.setAttribute('aria-label', 'Toggle theme');
  themeBtn.appendChild(icon(isNight ? 'sunMax' : 'moonFill', 20));
  themeBtn.style.color = isNight ? 'var(--color-gold)' : 'var(--color-violet)';
  themeBtn.addEventListener('click', () => { toggleTheme(); render(); });
  headerActions.appendChild(themeBtn);

  header.appendChild(headerActions);
  content.appendChild(header);

  // User profile header card
  const users = await repo.fetchUsers();
  const user = users[0];
  if (user) {
    const profileCard = document.createElement('div');
    profileCard.className = 'profile-header-card';

    const avatarWrap = document.createElement('div');
    avatarWrap.className = 'profile-header-card__avatar';
    avatarWrap.appendChild(renderAvatarInitials(user.name, 88));
    const cameraBtn = document.createElement('button');
    cameraBtn.className = 'profile-header-card__camera';
    cameraBtn.appendChild(icon('camera', 14));
    cameraBtn.setAttribute('aria-label', 'Change photo');
    cameraBtn.addEventListener('click', () => { window.location.hash = '#/editprofile'; });
    avatarWrap.appendChild(cameraBtn);
    profileCard.appendChild(avatarWrap);

    const nameEl = document.createElement('h2');
    nameEl.className = 'profile-header-card__name';
    nameEl.textContent = user.name;
    profileCard.appendChild(nameEl);

    const locEl = document.createElement('p');
    locEl.className = 'profile-header-card__location';
    locEl.appendChild(icon('location', 12));
    const locText = document.createElement('span');
    locText.textContent = 'Detroit, Michigan';
    locEl.appendChild(locText);
    profileCard.appendChild(locEl);

    const emailEl = document.createElement('p');
    emailEl.className = 'profile-header-card__email';
    emailEl.textContent = user.email || 'user@example.com';
    profileCard.appendChild(emailEl);

    content.appendChild(profileCard);
  }

  // Aura card — single cohesive card with points, tier, and recent activity
  const rewards = await repo.fetchRewards();
  const reward = rewards[0];
  if (reward) {
    const auraCard = document.createElement('div');
    auraCard.className = 'aura-card';
    auraCard.style.marginTop = 'var(--space-md)';
    auraCard.style.cursor = 'pointer';
    auraCard.addEventListener('click', () => { window.location.hash = '#/aura'; });

    const zone = document.createElement('div');
    zone.className = 'aura-zone';

    // Header: AURA label + Gold pill + View Portal link
    const header = document.createElement('div');
    header.className = 'aura-zone__header';
    header.style.justifyContent = 'flex-start';
    header.style.gap = 'var(--space-sm)';
    header.appendChild(icon('sparkle', 14));
    const label = document.createElement('span');
    label.className = 'aura-zone__label';
    label.textContent = 'AURA';
    header.appendChild(label);
    const tierPill = document.createElement('span');
    tierPill.className = 'tier-pill';
    tierPill.style.color = reward.tierColor;
    tierPill.style.background = `color-mix(in srgb, ${reward.tierColor} 15%, transparent)`;
    tierPill.appendChild(icon(reward.tierIcon, 12));
    const tierText = document.createElement('span');
    tierText.textContent = reward.tierDisplay;
    tierPill.appendChild(tierText);
    header.appendChild(tierPill);
    const viewLink = document.createElement('span');
    viewLink.className = 'aura-zone__link';
    viewLink.textContent = 'View Portal';
    viewLink.appendChild(icon('chevronRight', 10));
    header.appendChild(viewLink);
    zone.appendChild(header);

    // Points row
    const ptsRow = document.createElement('div');
    ptsRow.style.display = 'flex';
    ptsRow.style.alignItems = 'baseline';
    ptsRow.style.gap = 'var(--space-xs)';
    ptsRow.style.marginTop = 'var(--space-xs)';
    const pts = document.createElement('span');
    pts.className = 'aura-zone__points';
    pts.textContent = reward.points;
    ptsRow.appendChild(pts);
    const ptsLabel = document.createElement('span');
    ptsLabel.className = 'aura-zone__pts';
    ptsLabel.textContent = `pts toward ${reward.nextTierDisplay || 'Platinum'}`;
    ptsRow.appendChild(ptsLabel);
    zone.appendChild(ptsRow);

    // Progress bar
    const progress = document.createElement('div');
    progress.className = 'tier-progress';
    const fill = document.createElement('div');
    fill.className = 'tier-progress__fill';
    fill.style.width = `${Math.min((reward.points / reward.nextTierPoints) * 100, 100)}%`;
    progress.appendChild(fill);
    zone.appendChild(progress);

    // Recent activity — compact rows
    if (reward.history && reward.history.length > 0) {
      const activityHeader = document.createElement('div');
      activityHeader.className = 'aura-activity__header';
      const actTitle = document.createElement('span');
      actTitle.textContent = 'Recent';
      activityHeader.appendChild(actTitle);
      zone.appendChild(activityHeader);

      for (const h of reward.history.slice(0, 3)) {
        const row = document.createElement('div');
        row.className = 'activity-row';
        const actIcon = icon('bolt', 10);
        actIcon.style.color = 'var(--color-ember)';
        row.appendChild(actIcon);
        const desc = document.createElement('span');
        desc.className = 'activity-row__desc';
        desc.textContent = h.description;
        row.appendChild(desc);
        const actPts = document.createElement('span');
        actPts.className = 'activity-row__pts';
        actPts.textContent = `+${h.points}`;
        row.appendChild(actPts);
        zone.appendChild(row);
      }
    }

    // Tier Details link
    const tierLink = document.createElement('div');
    tierLink.className = 'aura-tier-link';
    tierLink.addEventListener('click', (e) => { e.stopPropagation(); window.location.hash = '#/tier-details'; });
    const tierLinkIcon = icon('crown', 12);
    tierLinkIcon.style.color = reward.tierColor;
    tierLink.appendChild(tierLinkIcon);
    const tierLinkText = document.createElement('span');
    tierLinkText.textContent = 'Tier Details';
    tierLink.appendChild(tierLinkText);
    tierLink.appendChild(icon('chevronRight', 10));
    zone.appendChild(tierLink);

    auraCard.appendChild(zone);
    content.appendChild(auraCard);
  }

  // Account settings — extra top margin to separate from Aura card
  renderSettingsGroup(content, 'ACCOUNT', [
    { iconName: 'creditcard', label: 'Payment Methods', route: '#/settings' },
    { iconName: 'location', label: 'Saved Addresses', route: '#/settings' },
    { iconName: 'bell', label: 'Notifications', route: '#/notifications' },
  ], true);

  // Preferences settings
  renderSettingsGroup(content, 'PREFERENCES', [
    { iconName: 'locationArrow', label: 'Location Services', route: '#/settings' },
    { iconName: 'paintbrush', label: 'Appearance', route: '#/settings' },
    { iconName: 'globe', label: 'Language', route: '#/settings' },
  ]);

  // Support settings — includes About UNP
  renderSettingsGroup(content, 'SUPPORT', [
    { iconName: 'questionmark', label: 'Help & Support', route: '#/about' },
    { iconName: 'starCircleFill', label: 'About UNP', route: '#/about' },
  ]);

  // Footer
  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.textContent = 'Please drink responsibly.';
  content.appendChild(footer);
}

function renderSettingsGroup(content, title, items, firstSection = false) {
  const group = document.createElement('div');
  group.className = 'settings-group';
  if (firstSection) group.style.marginTop = 'var(--space-xl)';

  const header = document.createElement('h3');
  header.className = 'settings-group__header';
  header.textContent = title;
  group.appendChild(header);

  const card = document.createElement('div');
  card.className = 'settings-group__card';
  for (const item of items) {
    const row = document.createElement('button');
    row.className = 'nav-row';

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

    const chevron = document.createElement('span');
    chevron.className = 'nav-row__chevron';
    chevron.appendChild(icon('chevronRight', 14));
    row.appendChild(chevron);

    if (item.route) {
      row.addEventListener('click', () => { window.location.hash = item.route; });
    } else {
      row.addEventListener('click', () => showPhase2Toast(`${item.label} coming in Phase 2`));
    }
    card.appendChild(row);
  }
  group.appendChild(card);
  content.appendChild(group);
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
