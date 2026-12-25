import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderLabelChip, renderSectionHeader, renderAvatarInitials, renderStarRating } from '../components/cards.js';

export function initAmbassadorsScreen() {
  registerScreen('ambassadors', render);
}

const ambassadors = [
  { name: 'Chef Andre', location: 'Detroit, MI', specialty: 'Classic Stirred Cocktails', rating: 4.9, badge: 'crown' },
  { name: 'Maya Osei', location: 'Detroit, MI', specialty: 'Tropical & Tiki Builds', rating: 4.8, badge: 'star' },
  { name: 'Jordan Ray', location: 'Ann Arbor, MI', specialty: 'Zero-Proof & Mocktails', rating: 4.7, badge: 'leaf' },
];

const requirements = [
  { icon: 'wineglassFill', text: '3+ months active on UNP', color: 'var(--color-ember)' },
  { icon: 'star', text: '4.5+ community rating', color: 'var(--color-gold)' },
  { icon: 'personGroup', text: 'Part of 2+ Pour Circles', color: 'var(--color-azure)' },
  { icon: 'verified', text: 'Verified bartender or tastemaker', color: 'var(--color-neon)' },
];

function render() {
  const container = document.getElementById('screen-ambassadors');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  content.appendChild(renderScreenHeader('Ambassadors', { showBack: true }));

  // Hero section
  const hero = document.createElement('div');
  hero.className = 'ambassador-hero';
  const heroIcon = icon('crown', 90);
  heroIcon.className = 'ambassador-hero__bg-icon';
  hero.appendChild(heroIcon);
  const heroContent = document.createElement('div');
  heroContent.className = 'ambassador-hero__content';
  heroContent.appendChild(renderLabelChip('UNP AMBASSADORS', 'crown', 'var(--color-gold)'));
  const heroTitle = document.createElement('h2');
  heroTitle.className = 'ambassador-hero__title';
  heroTitle.textContent = 'Pour Leaders';
  heroContent.appendChild(heroTitle);
  const heroDesc = document.createElement('p');
  heroDesc.className = 'ambassador-hero__desc';
  heroDesc.textContent = 'Vetted bartenders and tastemakers shaping the scene.';
  heroContent.appendChild(heroDesc);
  hero.appendChild(heroContent);
  content.appendChild(hero);

  // Featured Ambassadors
  const listSection = document.createElement('section');
  listSection.style.marginTop = 'var(--space-lg)';
  listSection.appendChild(renderSectionHeader('Featured Ambassadors'));
  const list = document.createElement('div');
  list.className = 'ambassador-list';
  for (const a of ambassadors) {
    list.appendChild(renderAmbassadorCard(a));
  }
  listSection.appendChild(list);
  content.appendChild(listSection);

  // Become an Ambassador
  const becomeSection = document.createElement('section');
  becomeSection.style.marginTop = 'var(--space-lg)';
  becomeSection.appendChild(renderSectionHeader('Become an Ambassador'));
  const reqCard = document.createElement('div');
  reqCard.className = 'unp-card ambassador-requirements';
  for (const r of requirements) {
    const row = document.createElement('div');
    row.className = 'ambassador-req-row';
    const ico = icon(r.icon, 14);
    ico.style.color = r.color;
    const icoWrap = document.createElement('span');
    icoWrap.style.width = '20px';
    icoWrap.style.display = 'inline-flex';
    icoWrap.style.justifyContent = 'center';
    icoWrap.appendChild(ico);
    row.appendChild(icoWrap);
    const text = document.createElement('span');
    text.className = 'ambassador-req-row__text';
    text.textContent = r.text;
    row.appendChild(text);
    reqCard.appendChild(row);
  }
  becomeSection.appendChild(reqCard);

  const applyBtn = document.createElement('button');
  applyBtn.className = 'btn-primary';
  applyBtn.textContent = 'Apply to Become Ambassador';
  applyBtn.style.marginTop = 'var(--space-md)';
  applyBtn.addEventListener('click', () => showToast('Applications opening in Phase 2'));
  becomeSection.appendChild(applyBtn);
  content.appendChild(becomeSection);

  // Disclaimer
  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  content.appendChild(disclaimer);
}

function renderAmbassadorCard(a) {
  const card = document.createElement('div');
  card.className = 'unp-card ambassador-card';

  // Avatar with badge
  const avatarWrap = document.createElement('div');
  avatarWrap.className = 'ambassador-card__avatar-wrap';
  const avatar = document.createElement('div');
  avatar.className = 'ambassador-card__avatar';
  avatar.textContent = a.name.charAt(0);
  avatarWrap.appendChild(avatar);
  const badge = document.createElement('div');
  badge.className = 'ambassador-card__badge';
  badge.appendChild(icon(a.badge, 9));
  avatarWrap.appendChild(badge);
  card.appendChild(avatarWrap);

  // Info
  const info = document.createElement('div');
  info.className = 'ambassador-card__info';
  const name = document.createElement('span');
  name.className = 'ambassador-card__name';
  name.textContent = a.name;
  info.appendChild(name);
  const specialty = document.createElement('span');
  specialty.className = 'ambassador-card__specialty';
  specialty.textContent = a.specialty;
  info.appendChild(specialty);
  const loc = document.createElement('span');
  loc.className = 'ambassador-card__location';
  loc.textContent = a.location;
  info.appendChild(loc);
  card.appendChild(info);

  // Rating
  const ratingWrap = document.createElement('div');
  ratingWrap.className = 'ambassador-card__rating';
  const starIcon = icon('star', 12);
  starIcon.style.color = 'var(--color-gold)';
  ratingWrap.appendChild(starIcon);
  const ratingVal = document.createElement('span');
  ratingVal.className = 'ambassador-card__rating-val';
  ratingVal.textContent = a.rating.toFixed(1);
  ratingWrap.appendChild(ratingVal);
  card.appendChild(ratingWrap);

  return card;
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
