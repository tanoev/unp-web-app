import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon as iconSVG, iconHTML } from '../components/icons2.js';
import { renderIconCircle } from '../components/cards.js';
import { Reward } from '../../domain/models.js';
import * as repo from '../../data/repository.js';

export function initTierDetailsScreen() {
  registerScreen('tier-details', render);
}

async function render() {
  const container = document.getElementById('screen-tier-details');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Tier Status', { showBack: true });
  content.appendChild(header);

  const rewards = await repo.fetchRewards();
  const reward = rewards[0];
  if (!reward) return;

  content.appendChild(buildHero(reward));
  content.appendChild(buildTierPath(reward));
  content.appendChild(buildHowToEarn());
}

function buildHero(reward) {
  const hero = document.createElement('div');
  hero.className = 'tier-hero';
  hero.style.borderColor = reward.tierColor;

  const iconCircle = renderIconCircle(reward.tierIcon, 72, 0.12, reward.tierColor);
  iconCircle.className = 'tier-hero__icon';
  hero.appendChild(iconCircle);

  const tierName = document.createElement('div');
  tierName.className = 'tier-hero__name';
  tierName.style.color = reward.tierColor;
  tierName.textContent = reward.tierDisplay;
  hero.appendChild(tierName);

  const label = document.createElement('div');
  label.className = 'tier-hero__label';
  label.textContent = 'CURRENT TIER';
  hero.appendChild(label);

  const stats = document.createElement('div');
  stats.className = 'tier-hero__stats';

  const nextTier = reward.nextTierDisplay || 'Max';
  const ptsNeeded = reward.ptsNeeded !== null ? reward.ptsNeeded : '\u2014';

  stats.appendChild(statCell(String(reward.points), 'Total Pts'));
  stats.appendChild(statDivider());
  stats.appendChild(statCell(nextTier, 'Next Tier'));
  stats.appendChild(statDivider());
  stats.appendChild(statCell(String(ptsNeeded), 'Pts Needed'));
  hero.appendChild(stats);

  const progress = document.createElement('div');
  progress.className = 'tier-progress';
  progress.style.marginTop = 'var(--space-sm)';
  const fill = document.createElement('div');
  fill.className = 'tier-progress__fill';
  fill.style.width = `${Math.min((reward.points / reward.nextTierPoints) * 100, 100)}%`;
  fill.style.background = reward.tierColor;
  progress.appendChild(fill);
  hero.appendChild(progress);

  return hero;
}

function statCell(value, label) {
  const cell = document.createElement('div');
  cell.className = 'tier-hero__stat';
  const v = document.createElement('span');
  v.className = 'tier-hero__stat-value';
  v.textContent = value;
  cell.appendChild(v);
  const l = document.createElement('span');
  l.className = 'tier-hero__stat-label';
  l.textContent = label;
  cell.appendChild(l);
  return cell;
}

function statDivider() {
  const d = document.createElement('div');
  d.className = 'tier-hero__divider';
  return d;
}

function buildTierPath(reward) {
  const section = document.createElement('div');
  section.className = 'tier-path-section';

  const heading = document.createElement('h3');
  heading.className = 'tier-section-heading';
  heading.textContent = 'TIER PATH';
  section.appendChild(heading);

  const card = document.createElement('div');
  card.className = 'tier-path-card';

  const tiers = Reward.tiers;
  tiers.forEach((tier, i) => {
    const unlocked = tierUnlocked(tier.key, reward.tier);
    const isCurrent = tier.key === reward.tier;

    const row = document.createElement('div');
    row.className = 'tier-path-row';
    if (isCurrent) row.style.background = `color-mix(in srgb, ${tier.color} 6%, transparent)`;

    const circle = renderIconCircle(tier.icon, 36, unlocked ? 0.15 : 0.08, unlocked ? tier.color : 'var(--text-muted)');
    row.appendChild(circle);

    const info = document.createElement('div');
    info.className = 'tier-path-row__info';
    const nameRow = document.createElement('div');
    nameRow.className = 'tier-path-row__name-row';
    const name = document.createElement('span');
    name.className = 'tier-path-row__name';
    name.style.color = unlocked ? 'var(--text-primary)' : 'var(--text-muted)';
    name.textContent = tier.name;
    nameRow.appendChild(name);
    if (isCurrent) {
      const badge = document.createElement('span');
      badge.className = 'tier-path-row__badge';
      badge.style.color = tier.color;
      badge.style.background = `color-mix(in srgb, ${tier.color} 15%, transparent)`;
      badge.textContent = 'Current';
      nameRow.appendChild(badge);
    }
    info.appendChild(nameRow);

    const req = document.createElement('span');
    req.className = 'tier-path-row__req';
    req.textContent = tier.min === 0 ? 'Starting tier' : `Requires ${tier.min} pts`;
    info.appendChild(req);
    row.appendChild(info);

    const statusIcon = document.createElement('span');
    statusIcon.className = 'tier-path-row__status';
    if (unlocked) {
      statusIcon.innerHTML = iconHTML(isCurrent ? 'checkmarkCircleFill' : 'checkmarkCircle', isCurrent ? 18 : 14);
      statusIcon.style.color = tier.color;
    } else {
      statusIcon.innerHTML = iconHTML('lockFill', 14);
      statusIcon.style.color = 'var(--text-muted)';
    }
    row.appendChild(statusIcon);

    card.appendChild(row);

    if (i < tiers.length - 1) {
      const connector = document.createElement('div');
      connector.className = 'tier-path-connector';
      card.appendChild(connector);
    }
  });

  section.appendChild(card);
  return section;
}

function buildHowToEarn() {
  const section = document.createElement('div');
  section.className = 'tier-earn-section';

  const heading = document.createElement('h3');
  heading.className = 'tier-section-heading';
  heading.textContent = 'HOW TO EARN AURA';
  section.appendChild(heading);

  const card = document.createElement('div');
  card.className = 'tier-earn-card';

  const actions = Reward.earnActions;
  actions.forEach((action, i) => {
    const row = document.createElement('div');
    row.className = 'tier-earn-row';

    const ic = renderIconCircle(action.icon, 34, 0.12, action.color);
    row.appendChild(ic);

    const label = document.createElement('span');
    label.className = 'tier-earn-row__label';
    label.textContent = action.label;
    row.appendChild(label);

    const pts = document.createElement('span');
    pts.className = 'tier-earn-row__pts';
    pts.textContent = action.pts;
    row.appendChild(pts);

    card.appendChild(row);

    if (i < actions.length - 1) {
      const divider = document.createElement('div');
      divider.className = 'tier-earn-row__divider';
      card.appendChild(divider);
    }
  });

  section.appendChild(card);
  return section;
}

function tierUnlocked(tierKey, currentTier) {
  const order = ['bronze', 'silver', 'gold'];
  return order.indexOf(tierKey) <= order.indexOf(currentTier);
}
