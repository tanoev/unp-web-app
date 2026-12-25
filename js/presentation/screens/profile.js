import { registerScreen } from '../router.js';
import { icon } from '../components/icons2.js';
import { renderAvatarInitials, renderLabelChip } from '../components/cards.js';
import { getTheme, toggleTheme } from '../../data/storage.js';
import { Reward } from '../../domain/models.js';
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

  // Aura card — full featured rewards section
  const rewards = await repo.fetchRewards();
  const reward = rewards[0];
  if (reward) {
    const auraCard = document.createElement('div');
    auraCard.className = 'aura-card';
    auraCard.style.marginTop = 'var(--space-md)';

    const zone = document.createElement('div');
    zone.className = 'aura-zone';

    // Header: AURA label
    const auraHeader = document.createElement('div');
    auraHeader.className = 'aura-zone__header';
    const auraLabel = document.createElement('span');
    auraLabel.className = 'aura-zone__label';
    auraLabel.textContent = 'AURA';
    auraHeader.appendChild(auraLabel);
    zone.appendChild(auraHeader);

    // Score row: tier icon + big points + tier badge
    const scoreRow = document.createElement('div');
    scoreRow.className = 'aura-score-row';
    const scoreLeft = document.createElement('div');
    scoreLeft.className = 'aura-score-row__left';
    const tierIcon = icon(reward.tierIcon, 28);
    tierIcon.style.color = reward.tierColor;
    scoreLeft.appendChild(tierIcon);
    const scoreInfo = document.createElement('div');
    scoreInfo.className = 'aura-score-row__info';
    const ptsNum = document.createElement('span');
    ptsNum.className = 'aura-score-row__points';
    ptsNum.textContent = reward.points.toLocaleString();
    scoreInfo.appendChild(ptsNum);
    const ptsLabel = document.createElement('span');
    ptsLabel.className = 'aura-score-row__label';
    ptsLabel.textContent = 'points';
    scoreInfo.appendChild(ptsLabel);
    scoreLeft.appendChild(scoreInfo);
    scoreRow.appendChild(scoreLeft);

    const scoreRight = document.createElement('div');
    scoreRight.className = 'aura-score-row__right';
    if (reward.ptsNeeded) {
      const nextPts = document.createElement('span');
      nextPts.className = 'aura-score-row__next-pts';
      nextPts.textContent = `${reward.ptsNeeded.toLocaleString()} pts`;
      scoreRight.appendChild(nextPts);
      const nextLabel = document.createElement('span');
      nextLabel.className = 'aura-score-row__next-label';
      nextLabel.textContent = `to ${reward.nextTierDisplay}`;
      scoreRight.appendChild(nextLabel);
    } else {
      const maxLabel = document.createElement('span');
      maxLabel.className = 'aura-score-row__next-label';
      maxLabel.style.color = reward.tierColor;
      maxLabel.textContent = 'Max Tier';
      scoreRight.appendChild(maxLabel);
    }
    scoreRow.appendChild(scoreRight);
    zone.appendChild(scoreRow);

    // Progress bar
    const tierMin = Reward.tiers.find(t => t.key === reward.tier)?.min || 0;
    const tierMax = reward.nextTierPoints;
    const barPct = tierMax === 999999 ? 100 : Math.min(((reward.points - tierMin) / (tierMax - tierMin)) * 100, 100);
    const progress = document.createElement('div');
    progress.className = 'tier-progress';
    const fill = document.createElement('div');
    fill.className = 'tier-progress__fill';
    fill.style.width = `${barPct}%`;
    fill.style.background = `linear-gradient(90deg, ${reward.tierColor}, color-mix(in srgb, ${reward.tierColor} 70%, white))`;
    progress.appendChild(fill);
    zone.appendChild(progress);

    // Below bar: current tier on left, next tier info on right
    const tierRow = document.createElement('div');
    tierRow.className = 'aura-tier-row';
    const currentTier = document.createElement('span');
    currentTier.className = 'aura-tier-row__current';
    currentTier.style.color = reward.tierColor;
    currentTier.appendChild(icon(reward.tierIcon, 10));
    const tierName = document.createElement('span');
    tierName.textContent = `${reward.tierDisplay} Member`;
    currentTier.appendChild(tierName);
    tierRow.appendChild(currentTier);
    zone.appendChild(tierRow);

    // Two action buttons: Tier Details + Rewards Catalog
    const actionRow = document.createElement('div');
    actionRow.className = 'aura-actions';

    const tierBtn = document.createElement('button');
    tierBtn.className = 'aura-action-btn';
    const tierBtnIcon = icon('medalFill', 18);
    tierBtnIcon.style.color = reward.tierColor;
    tierBtn.appendChild(tierBtnIcon);
    const tierBtnText = document.createElement('div');
    tierBtnText.className = 'aura-action-btn__text';
    tierBtnText.innerHTML = '<strong>Tier Details</strong><span>View levels & perks</span>';
    tierBtn.appendChild(tierBtnText);
    tierBtn.appendChild(icon('chevronRight', 14));
    tierBtn.addEventListener('click', () => { window.location.hash = '#/tier-details'; });
    actionRow.appendChild(tierBtn);

    const rewardsBtn = document.createElement('button');
    rewardsBtn.className = 'aura-action-btn';
    const rewardsBtnIcon = icon('sparkles', 18);
    rewardsBtnIcon.style.color = 'var(--color-neon)';
    rewardsBtn.appendChild(rewardsBtnIcon);
    const rewardsBtnText = document.createElement('div');
    rewardsBtnText.className = 'aura-action-btn__text';
    rewardsBtnText.innerHTML = '<strong>Rewards Catalog</strong><span>Redeem your points</span>';
    rewardsBtn.appendChild(rewardsBtnText);
    rewardsBtn.appendChild(icon('chevronRight', 14));
    rewardsBtn.addEventListener('click', () => { window.location.hash = '#/aura'; });
    actionRow.appendChild(rewardsBtn);

    zone.appendChild(actionRow);

    // Recent Activity
    if (reward.history && reward.history.length > 0) {
      const actHeader = document.createElement('div');
      actHeader.className = 'aura-activity__header';
      actHeader.textContent = 'Recent Activity';
      zone.appendChild(actHeader);

      for (const h of reward.history.slice(0, 3)) {
        const row = document.createElement('div');
        row.className = 'activity-row';
        const pts = document.createElement('span');
        pts.className = 'activity-row__pts';
        pts.style.color = h.points > 0 ? 'var(--color-neon)' : 'var(--color-ember)';
        pts.textContent = `${h.points > 0 ? '+' : ''}${h.points}`;
        row.appendChild(pts);
        const desc = document.createElement('span');
        desc.className = 'activity-row__desc';
        desc.textContent = h.description;
        row.appendChild(desc);
        zone.appendChild(row);
      }
    }

    auraCard.appendChild(zone);
    content.appendChild(auraCard);
  }

  // Settings — trimmed to essentials
  renderSettingsGroup(content, 'ACCOUNT', [
    { iconName: 'bell', label: 'Notifications', route: '#/notifications' },
    { iconName: 'creditcard', label: 'Payment Methods' },
  ], true);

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
