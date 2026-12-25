import { icon, iconHTML } from './icons2.js';

function el(tag, className, attrs = {}) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v);
  });
  return e;
}

export function renderStarRating(rating, size = 14) {
  const wrap = el('span', 'star-rating');
  const starEl = icon('starFill', size);
  starEl.style.color = 'var(--color-gold)';
  wrap.appendChild(starEl);
  wrap.appendChild(el('span', 'star-rating__value', { text: rating.toFixed(1) }));
  return wrap;
}

export function renderTagBadge(text, color) {
  const badge = el('span', 'tag-badge', { text });
  if (color) badge.style.setProperty('--badge-color', color);
  return badge;
}

export function renderLabelChip(text, iconName, color, filled = false) {
  const chip = el('span', `label-chip${filled ? ' label-chip--filled' : ''}`);
  if (iconName) chip.appendChild(icon(iconName, 10));
  chip.appendChild(el('span', '', { text }));
  if (color) chip.style.setProperty('--chip-color', color);
  return chip;
}

export function renderIconCircle(iconName, size = 48, bgOpacity = 0.12, color = 'var(--color-copper)') {
  const circle = el('div', 'icon-circle');
  circle.style.width = `${size}px`;
  circle.style.height = `${size}px`;
  circle.style.backgroundColor = color;
  circle.style.opacity = bgOpacity;
  const circleWrap = el('div', 'icon-circle-wrap');
  circleWrap.style.width = `${size}px`;
  circleWrap.style.height = `${size}px`;
  circleWrap.style.position = 'relative';
  const bg = el('div', 'icon-circle__bg');
  bg.style.cssText = `position:absolute;inset:0;border-radius:50%;background:${color};opacity:${bgOpacity}`;
  const ico = icon(iconName, size * 0.4);
  ico.style.cssText = `position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${color}`;
  circleWrap.append(bg, ico);
  return circleWrap;
}

export function renderAvatarInitials(name, size = 48) {
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const av = el('div', 'avatar-initials');
  av.style.width = `${size}px`;
  av.style.height = `${size}px`;
  av.textContent = initials;
  av.setAttribute('aria-label', name);
  return av;
}

// Beverage card — matches iOS BeverageCard (HStack with icon circle)
export function renderBeverageCard(beverage, onClick) {
  const card = el('article', 'unp-card beverage-card');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${beverage.name}, ${beverage.categoryDisplay || beverage.category}, rated ${beverage.rating}`);

  card.appendChild(renderIconCircle('wineglassFill', 48, 0.12, 'var(--color-copper)'));

  const info = el('div', 'beverage-card__info');
  info.appendChild(el('h3', 'beverage-card__name', { text: beverage.name }));
  const desc = el('p', 'beverage-card__desc', { text: beverage.description || '' });
  info.appendChild(desc);
  const meta = el('div', 'beverage-card__meta');
  meta.appendChild(renderStarRating(beverage.rating));
  info.appendChild(meta);
  card.appendChild(info);

  const chevron = icon('chevronRight', 14);
  chevron.style.color = 'var(--text-muted)';
  card.appendChild(chevron);

  const handler = () => {
    if (onClick) onClick(beverage);
    else window.location.hash = `#/pour?id=${beverage.id}`;
  };
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return card;
}

// Event card — matches iOS EventCard (date block + info)
export function renderEventCard(event, onClick) {
  const card = el('article', 'unp-card event-card');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${event.title} at ${event.venueName}`);

  const dateBlock = el('div', 'event-card__date');
  const d = new Date(event.date);
  dateBlock.appendChild(el('span', 'event-card__day', { text: d.getDate().toString() }));
  dateBlock.appendChild(el('span', 'event-card__month', { text: d.toLocaleString('en', { month: 'short' }).toUpperCase() }));
  card.appendChild(dateBlock);

  const info = el('div', 'event-card__info');
  info.appendChild(el('h3', 'event-card__title', { text: event.title }));
  info.appendChild(el('p', 'event-card__venue', { text: event.venueName }));
  const meta = el('div', 'event-card__meta');
  meta.appendChild(renderLabelChip(event.categoryDisplay || event.category, null, 'var(--color-copper)'));
  meta.appendChild(el('span', 'event-card__going', { text: `${event.attendeeCount} going` }));
  info.appendChild(meta);
  card.appendChild(info);

  const chevron = icon('chevronRight', 14);
  chevron.style.color = 'var(--text-muted)';
  card.appendChild(chevron);

  const handler = () => {
    if (onClick) onClick(event);
    else window.location.hash = `#/explore?id=${event.id}`;
  };
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return card;
}

// Venue card — matches iOS VenueCard (icon + info + status)
export function renderVenueCard(venue, onClick) {
  const card = el('article', 'unp-card venue-card');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${venue.name}, ${venue.category}, ${venue.isOpen ? 'open' : 'closed'}`);

  card.appendChild(renderIconCircle('building', 48, 0.12, 'var(--color-copper)'));

  const info = el('div', 'venue-card__info');
  const nameRow = el('div', 'venue-card__name-row');
  nameRow.appendChild(el('h3', 'venue-card__name', { text: venue.name }));
  const status = el('span', `venue-card__status ${venue.isOpen ? 'venue-card__status--open' : 'venue-card__status--closed'}`);
  const dot = el('span', 'venue-card__dot');
  status.appendChild(dot);
  status.appendChild(el('span', '', { text: venue.isOpen ? 'Open' : 'Closed' }));
  nameRow.appendChild(status);
  info.appendChild(nameRow);

  const details = el('div', 'venue-card__details');
  details.appendChild(el('span', '', { text: venue.category }));
  details.appendChild(el('span', 'venue-card__sep', { text: '·' }));
  details.appendChild(renderStarRating(venue.rating));
  details.appendChild(el('span', 'venue-card__sep', { text: '·' }));
  details.appendChild(el('span', '', { text: `${venue.distanceMiles} mi` }));
  info.appendChild(details);
  card.appendChild(info);

  const handler = () => {
    if (onClick) onClick(venue);
    else window.location.hash = `#/explore?venueId=${venue.id}`;
  };
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
  return card;
}

// Bartender card — matches iOS BartenderCard
export function renderBartenderCard(bartender, onClick) {
  const card = el('article', 'unp-card bartender-card');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${bartender.name}, ${bartender.yearsExperience} years experience`);

  const header = el('div', 'bartender-card__header');
  header.appendChild(renderAvatarInitials(bartender.name, 48));
  const nameCol = el('div', 'bartender-card__name-col');
  const nameRow = el('div', 'bartender-card__name-row');
  nameRow.appendChild(el('h3', 'bartender-card__name', { text: bartender.name }));
  if (bartender.isVerified) {
    const badge = icon('verified', 16);
    badge.style.color = 'var(--color-neon)';
    nameRow.appendChild(badge);
  }
  nameCol.appendChild(nameRow);
  nameCol.appendChild(el('span', 'bartender-card__exp', { text: `${bartender.yearsExperience} yrs experience` }));
  header.appendChild(nameCol);
  const ratingEl = renderStarRating(bartender.rating);
  header.appendChild(ratingEl);
  card.appendChild(header);

  card.appendChild(el('p', 'bartender-card__bio', { text: bartender.bio }));

  if (bartender.specialties && bartender.specialties.length) {
    const tags = el('div', 'bartender-card__tags');
    for (const s of bartender.specialties) {
      tags.appendChild(renderLabelChip(s));
    }
    card.appendChild(tags);
  }

  if (onClick) {
    card.addEventListener('click', () => onClick(bartender));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(bartender); } });
  }
  return card;
}

// Circle card — matches iOS CircleCard
export function renderCircleCard(circle, onAction) {
  const card = el('article', 'unp-card circle-card');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');

  const ico = renderIconCircle('personGroup', 48, 0.12, 'var(--color-neon)');
  card.appendChild(ico);

  const info = el('div', 'circle-card__info');
  info.appendChild(el('h3', 'circle-card__name', { text: circle.name }));
  info.appendChild(el('p', 'circle-card__desc', { text: circle.description }));
  info.appendChild(el('span', 'circle-card__count', { text: `${circle.memberCount} members` }));
  card.appendChild(info);

  if (circle.isMember) {
    const badge = el('span', 'circle-card__badge');
    badge.textContent = 'Joined';
    card.appendChild(badge);
  } else {
    const actionBtn = el('button', 'circle-card__action circle-card__action--join');
    actionBtn.textContent = 'Join';
    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (onAction) onAction(circle);
    });
    card.appendChild(actionBtn);
  }

  return card;
}

// User row — matches iOS UserRow (for attendee lists)
export function renderUserRow(user) {
  const row = el('div', 'user-row');
  row.appendChild(renderAvatarInitials(user.name, 44));
  const info = el('div', 'user-row__info');
  const nameRow = el('div', 'user-row__name-row');
  nameRow.appendChild(el('span', 'user-row__name', { text: user.name }));
  if (user.role) {
    nameRow.appendChild(renderLabelChip(user.role, null, 'var(--color-copper)'));
  }
  info.appendChild(nameRow);
  if (user.subtitle) {
    info.appendChild(el('span', 'user-row__subtitle', { text: user.subtitle }));
  }
  row.appendChild(info);
  if (user.tier) {
    const tierEl = el('span', `user-row__tier user-row__tier--${user.tier.toLowerCase()}`);
    tierEl.textContent = user.tier;
    row.appendChild(tierEl);
  }
  return row;
}

// Post card — matches iOS PostCard
export function renderPostCard(post) {
  const card = el('article', 'unp-card post-card');

  const header = el('div', 'post-card__header');
  header.appendChild(renderAvatarInitials(post.authorName || 'Anonymous', 36));
  const nameCol = el('div', 'post-card__name-col');
  nameCol.appendChild(el('span', 'post-card__author', { text: post.authorName || 'Anonymous' }));
  if (post.circleName) {
    nameCol.appendChild(el('span', 'post-card__circle', { text: post.circleName }));
  }
  header.appendChild(nameCol);
  card.appendChild(header);

  card.appendChild(el('p', 'post-card__content', { text: post.content }));

  const footer = el('div', 'post-card__footer');
  const likeBtn = el('button', 'post-card__like');
  likeBtn.appendChild(icon('heart', 16));
  likeBtn.appendChild(el('span', '', { text: `${post.likes || 0}` }));
  footer.appendChild(likeBtn);
  if (post.timeAgo) {
    footer.appendChild(el('span', 'post-card__time', { text: post.timeAgo }));
  }
  card.appendChild(footer);

  return card;
}

// Section header — matches iOS SectionHeader
export function renderSectionHeader(title, actionText, onAction) {
  const row = el('div', 'section-header');
  row.appendChild(el('h2', 'section-header__title', { text: title }));
  if (actionText && onAction) {
    const btn = el('button', 'section-header__action', { text: actionText });
    btn.addEventListener('click', onAction);
    row.appendChild(btn);
  }
  return row;
}

// Section label — matches iOS .sectionLabel() modifier
export function renderSectionLabel(text) {
  const label = el('div', 'section-label', { text });
  return label;
}
