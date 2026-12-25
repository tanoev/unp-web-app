import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderSectionHeader, renderIconCircle } from '../components/cards.js';
import * as repo from '../../data/repository.js';

let activeFilter = 'all';

export function initAuraScreen() {
  registerScreen('aura', render);
}

async function render() {
  const container = document.getElementById('screen-aura');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Aura Portal', { showBack: true });
  content.appendChild(header);

  const [rewards, catalog] = await Promise.all([
    repo.fetchRewards(),
    repo.fetchRewardCatalog(),
  ]);

  const reward = rewards[0];

  // Balance header
  const balanceCard = document.createElement('div');
  balanceCard.className = 'aura-balance-card';

  const balanceLabel = document.createElement('span');
  balanceLabel.className = 'aura-balance-card__label';
  balanceLabel.textContent = 'Your Aura Balance';
  balanceCard.appendChild(balanceLabel);

  const balanceRow = document.createElement('div');
  balanceRow.className = 'aura-balance-card__row';
  const pointsDisplay = document.createElement('span');
  pointsDisplay.className = 'aura-balance-card__points';
  pointsDisplay.textContent = reward ? reward.points : '0';
  balanceRow.appendChild(pointsDisplay);

  if (reward) {
    const tierBadge = document.createElement('span');
    tierBadge.className = 'aura-tier-badge';
    tierBadge.style.color = reward.tierColor;
    tierBadge.style.background = `color-mix(in srgb, ${reward.tierColor} 15%, transparent)`;
    tierBadge.appendChild(icon(reward.tierIcon, 12));
    const tierText = document.createElement('span');
    tierText.textContent = reward.tierDisplay;
    tierBadge.appendChild(tierText);
    balanceRow.appendChild(tierBadge);
  }
  balanceCard.appendChild(balanceRow);

  // Progress bar
  if (reward) {
    const progress = document.createElement('div');
    progress.className = 'tier-progress';
    const fill = document.createElement('div');
    fill.className = 'tier-progress__fill';
    fill.style.width = `${Math.min((reward.points / reward.nextTierPoints) * 100, 100)}%`;
    fill.style.background = reward.tierColor;
    progress.appendChild(fill);
    balanceCard.appendChild(progress);

    const progressLabel = document.createElement('p');
    progressLabel.className = 'aura-balance-card__progress';
    progressLabel.textContent = `${reward.nextTierPoints - reward.points} points to ${reward.nextTierDisplay || 'next tier'}`;
    balanceCard.appendChild(progressLabel);

    const tierLink = document.createElement('div');
    tierLink.className = 'aura-tier-link';
    tierLink.style.marginTop = 'var(--space-md)';
    tierLink.addEventListener('click', () => { window.location.hash = '#/tier-details'; });
    const linkIcon = icon('crown', 12);
    linkIcon.style.color = reward.tierColor;
    tierLink.appendChild(linkIcon);
    const linkText = document.createElement('span');
    linkText.textContent = 'Tier Details';
    tierLink.appendChild(linkText);
    tierLink.appendChild(icon('chevronRight', 10));
    balanceCard.appendChild(tierLink);
  }
  content.appendChild(balanceCard);

  // Phase 2 banner
  const phase2Banner = document.createElement('div');
  phase2Banner.className = 'phase2-banner';
  const lockIcon = icon('lockFill', 16);
  lockIcon.style.color = 'var(--text-muted)';
  phase2Banner.appendChild(lockIcon);
  const bannerText = document.createElement('span');
  bannerText.textContent = 'Redemption unlocks in Phase 2';
  phase2Banner.appendChild(bannerText);
  content.appendChild(phase2Banner);

  // Filter row
  const filterRow = document.createElement('div');
  filterRow.className = 'aura-filter-row';
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'venues', label: 'Venues' },
    { key: 'eventHosts', label: 'Event Hosts' },
  ];
  for (const f of filters) {
    const chip = document.createElement('button');
    chip.className = `filter-chip${activeFilter === f.key ? ' filter-chip--active' : ''}`;
    chip.textContent = f.label;
    chip.addEventListener('click', () => { activeFilter = f.key; render(); });
    filterRow.appendChild(chip);
  }
  content.appendChild(filterRow);

  // Reward catalog
  if (catalog.length > 0) {
    content.appendChild(renderSectionHeader('Reward Catalog', 'See All', () => {}));
    const catalogList = document.createElement('div');
    catalogList.className = 'aura-catalog';

    for (const item of catalog) {
      const card = document.createElement('article');
      card.className = 'reward-catalog-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      card.appendChild(renderIconCircle('star', 44, 0.12, 'var(--color-gold)'));

      const info = document.createElement('div');
      info.className = 'reward-catalog-card__info';
      const title = document.createElement('span');
      title.className = 'reward-catalog-card__title';
      title.textContent = item.title;
      info.appendChild(title);
      const desc = document.createElement('span');
      desc.className = 'reward-catalog-card__desc';
      desc.textContent = item.description || item.hostName;
      info.appendChild(desc);
      card.appendChild(info);

      const right = document.createElement('div');
      right.className = 'reward-catalog-card__right';
      const pointsBadge = document.createElement('span');
      pointsBadge.className = 'reward-catalog-card__points';
      pointsBadge.textContent = `${item.pointsCost} pts`;
      right.appendChild(pointsBadge);
      const hostType = document.createElement('span');
      hostType.className = 'reward-catalog-card__host';
      hostType.textContent = item.hostName;
      right.appendChild(hostType);
      card.appendChild(right);

      card.addEventListener('click', () => showPhase2Toast('Aura rewards redemption coming in Phase 2'));
      catalogList.appendChild(card);
    }
    content.appendChild(catalogList);
  }

  // Activity history
  if (reward && reward.history && reward.history.length > 0) {
    content.appendChild(renderSectionHeader('Recent Activity'));

    const histCard = document.createElement('div');
    histCard.className = 'aura-activity-card';
    for (const h of reward.history) {
      const row = document.createElement('div');
      row.className = 'activity-row';

      const actIcon = icon('bolt', 14);
      actIcon.style.color = 'var(--color-ember)';
      row.appendChild(actIcon);

      const desc = document.createElement('span');
      desc.className = 'activity-row__desc';
      desc.textContent = h.description;
      row.appendChild(desc);

      const pts = document.createElement('span');
      pts.className = 'activity-row__points';
      pts.textContent = `+${h.points}`;
      pts.style.color = 'var(--color-success)';
      row.appendChild(pts);

      histCard.appendChild(row);
    }
    content.appendChild(histCard);
  }

  // CTA
  const cta = document.createElement('div');
  cta.className = 'aura-cta-card';
  const ctaTitle = document.createElement('h3');
  ctaTitle.className = 'aura-cta-card__title';
  ctaTitle.textContent = 'Earn Points Every Night Out';
  cta.appendChild(ctaTitle);
  const ctaText = document.createElement('p');
  ctaText.className = 'aura-cta-card__text';
  ctaText.textContent = 'Visit venues, try new drinks, attend events. Every move earns Aura points toward exclusive rewards.';
  cta.appendChild(ctaText);
  content.appendChild(cta);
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
