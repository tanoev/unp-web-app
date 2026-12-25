import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import { renderLabelChip, renderSectionHeader, renderAvatarInitials } from '../components/cards.js';

export function initRatingScreen() {
  registerScreen('rating', render);
}

const reviews = [
  { author: 'Maya O.', rating: 5.0, comment: 'Incredible taste, always knows exactly what to recommend for the vibe.', date: 'Mar 2025' },
  { author: 'Jordan R.', rating: 4.8, comment: 'Solid suggestions every time. The Old Fashioned pick was perfect.', date: 'Feb 2025' },
  { author: 'Chef Andre', rating: 4.9, comment: 'Great palate and even better energy. A true pour enthusiast.', date: 'Jan 2025' },
];

const breakdown = [
  { stars: 5, count: 28 },
  { stars: 4, count: 9 },
  { stars: 3, count: 2 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

const totalRatings = breakdown.reduce((sum, r) => sum + r.count, 0);
const overallRating = 4.8;

function render() {
  const container = document.getElementById('screen-rating');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  content.appendChild(renderScreenHeader('My Rating', { showBack: true }));

  // Summary card
  const summary = document.createElement('div');
  summary.className = 'rating-summary';
  const summaryBgIcon = icon('heartFill', 90);
  summaryBgIcon.className = 'rating-summary__bg-icon';
  summary.appendChild(summaryBgIcon);
  const summaryContent = document.createElement('div');
  summaryContent.className = 'rating-summary__content';
  summaryContent.appendChild(renderLabelChip('COMMUNITY RATING', 'heartFill', 'var(--color-error)'));
  const bigRating = document.createElement('div');
  bigRating.className = 'rating-summary__big';
  const bigNum = document.createElement('span');
  bigNum.className = 'rating-summary__number';
  bigNum.textContent = overallRating.toFixed(1);
  bigRating.appendChild(bigNum);
  const outOf = document.createElement('span');
  outOf.className = 'rating-summary__outof';
  outOf.textContent = '/ 5.0';
  bigRating.appendChild(outOf);
  summaryContent.appendChild(bigRating);
  const starsRow = document.createElement('div');
  starsRow.className = 'rating-summary__stars-row';
  for (let i = 0; i < 5; i++) {
    const s = icon(i < Math.round(overallRating) ? 'starFill' : 'star', 14);
    s.style.color = 'var(--color-gold)';
    starsRow.appendChild(s);
  }
  const reviewCount = document.createElement('span');
  reviewCount.className = 'rating-summary__count';
  reviewCount.textContent = `(${totalRatings} reviews)`;
  starsRow.appendChild(reviewCount);
  summaryContent.appendChild(starsRow);
  summary.appendChild(summaryContent);
  content.appendChild(summary);

  // Breakdown card
  const breakdownSection = document.createElement('section');
  breakdownSection.style.marginTop = 'var(--space-lg)';
  breakdownSection.appendChild(renderSectionHeader('Rating Breakdown'));
  const breakdownCard = document.createElement('div');
  breakdownCard.className = 'unp-card rating-breakdown';
  for (const row of breakdown) {
    const barRow = document.createElement('div');
    barRow.className = 'rating-bar-row';
    const starLabel = document.createElement('span');
    starLabel.className = 'rating-bar-row__label';
    starLabel.textContent = row.stars;
    barRow.appendChild(starLabel);
    const starIcon = icon('starFill', 10);
    starIcon.style.color = 'var(--color-gold)';
    barRow.appendChild(starIcon);
    const track = document.createElement('div');
    track.className = 'rating-bar-row__track';
    const fill = document.createElement('div');
    fill.className = 'rating-bar-row__fill';
    fill.style.width = totalRatings > 0 ? `${(row.count / totalRatings) * 100}%` : '0%';
    track.appendChild(fill);
    barRow.appendChild(track);
    const countLabel = document.createElement('span');
    countLabel.className = 'rating-bar-row__count';
    countLabel.textContent = row.count;
    barRow.appendChild(countLabel);
    breakdownCard.appendChild(barRow);
  }
  breakdownSection.appendChild(breakdownCard);
  content.appendChild(breakdownSection);

  // Recent Reviews
  const reviewsSection = document.createElement('section');
  reviewsSection.style.marginTop = 'var(--space-lg)';
  reviewsSection.appendChild(renderSectionHeader('Recent Reviews'));
  const reviewsList = document.createElement('div');
  reviewsList.className = 'reviews-list';
  for (const r of reviews) {
    reviewsList.appendChild(renderReviewCard(r));
  }
  reviewsSection.appendChild(reviewsList);
  content.appendChild(reviewsSection);

  // Disclaimer
  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  content.appendChild(disclaimer);
}

function renderReviewCard(r) {
  const card = document.createElement('div');
  card.className = 'unp-card review-card';

  const header = document.createElement('div');
  header.className = 'review-card__header';
  header.appendChild(renderAvatarInitials(r.author, 34));

  const nameCol = document.createElement('div');
  nameCol.className = 'review-card__name-col';
  const name = document.createElement('span');
  name.className = 'review-card__name';
  name.textContent = r.author;
  nameCol.appendChild(name);
  const stars = document.createElement('div');
  stars.className = 'review-card__stars';
  for (let i = 0; i < 5; i++) {
    const s = icon(i < Math.round(r.rating) ? 'starFill' : 'star', 11);
    s.style.color = 'var(--color-gold)';
    stars.appendChild(s);
  }
  nameCol.appendChild(stars);
  header.appendChild(nameCol);

  const date = document.createElement('span');
  date.className = 'review-card__date';
  date.textContent = r.date;
  header.appendChild(date);
  card.appendChild(header);

  const comment = document.createElement('p');
  comment.className = 'review-card__comment';
  comment.textContent = r.comment;
  card.appendChild(comment);

  return card;
}
