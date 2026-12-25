import { registerScreen, navigate } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon, iconHTML } from '../components/icons2.js';
import { renderTagBadge, renderStarRating, renderUserRow, renderAvatarInitials, renderSectionHeader } from '../components/cards.js';
import * as repo from '../../data/repository.js';
import * as storage from '../../data/storage.js';

export function initExploreScreen() {
  registerScreen('explore', render);
}

async function render(params = {}) {
  const container = document.getElementById('screen-explore');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const events = await repo.fetchEvents();
  const venues = await repo.fetchVenues();

  if (params.id) {
    const event = events.find(e => e.id === params.id);
    if (event) { renderEventDetail(content, event); return; }
  }
  if (params.venueId) {
    const venue = venues.find(v => v.id === params.venueId);
    if (venue) { renderVenueDetail(content, venue); return; }
  }

  renderExploreList(content, events, venues);
}

function renderExploreList(content, events, venues) {
  const header = renderScreenHeader('Explore', { showBack: true });
  content.appendChild(header);

  const locationCtx = document.createElement('div');
  locationCtx.className = 'explore-location';
  locationCtx.innerHTML = `${iconHTML('location', 12)} <span>Detroit, Michigan</span>`;
  content.appendChild(locationCtx);

  // Events section
  if (events.length > 0) {
    const eventsSection = document.createElement('section');
    eventsSection.style.marginTop = 'var(--space-md)';
    eventsSection.appendChild(renderSectionHeader('Events', `${events.length} this week`, () => {}));

    const eventList = document.createElement('div');
    eventList.className = 'explore-list';

    for (const ev of events) {
      const card = document.createElement('button');
      card.className = 'explore-event-card';

      const d = new Date(ev.date);
      const timeStr = d.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' });
      const dateStr = d.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' });

      card.innerHTML = `
        <div class="explore-event-card__time">
          <span class="explore-event-card__date">${dateStr}</span>
          <span class="explore-event-card__hour">${timeStr}</span>
        </div>
        <div class="explore-event-card__info">
          <span class="explore-event-card__title">${ev.title}</span>
          <span class="explore-event-card__venue">${ev.venueName}</span>
          <span class="explore-event-card__category">${ev.categoryDisplay || ev.category}</span>
        </div>
        <span class="explore-event-card__arrow">${iconHTML('chevronRight', 14)}</span>
      `;

      card.addEventListener('click', () => navigate('explore', { id: ev.id }));
      eventList.appendChild(card);
    }

    eventsSection.appendChild(eventList);
    content.appendChild(eventsSection);
  }

  // Venues section
  if (venues.length > 0) {
    const venuesSection = document.createElement('section');
    venuesSection.style.marginTop = 'var(--space-lg)';
    venuesSection.appendChild(renderSectionHeader('Venues', `${venues.length} nearby`, () => {}));

    const venueList = document.createElement('div');
    venueList.className = 'explore-list';

    for (const v of venues) {
      const card = document.createElement('button');
      card.className = 'explore-venue-card';

      card.innerHTML = `
        <div class="explore-venue-card__rating-col">
          <span class="explore-venue-card__rating">${iconHTML('starFill', 10)} ${v.rating}</span>
          <span class="explore-venue-card__status-label" style="color:${v.isOpen ? 'var(--color-success)' : 'var(--text-muted)'}">
            <span class="explore-venue-card__dot" style="background:${v.isOpen ? 'var(--color-success)' : 'var(--text-muted)'}"></span>
            ${v.isOpen ? 'Open' : 'Closed'}
          </span>
        </div>
        <div class="explore-venue-card__info">
          <span class="explore-venue-card__name">${v.name}</span>
          <span class="explore-venue-card__category">${v.category}</span>
        </div>
        <span class="explore-venue-card__arrow">${iconHTML('chevronRight', 14)}</span>
      `;

      card.addEventListener('click', () => navigate('explore', { venueId: v.id }));
      venueList.appendChild(card);
    }

    venuesSection.appendChild(venueList);
    content.appendChild(venuesSection);
  }

  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  content.appendChild(disclaimer);
}

async function renderEventDetail(content, event) {
  if (!event) return;

  const header = renderScreenHeader('Explore', {
    showBack: true,
    toolbarChips: [
      { label: 'Events', icon: 'calendar', active: true, onClick: () => navigate('explore') },
    ],
  });
  content.appendChild(header);

  // Event hero
  const hero = document.createElement('div');
  hero.className = 'explore-hero';

  const heroIcon = icon('mapFill', 90);
  heroIcon.className = 'explore-hero__icon';
  hero.appendChild(heroIcon);

  const heroGrad = document.createElement('div');
  heroGrad.className = 'explore-hero__gradient';
  hero.appendChild(heroGrad);

  const heroContent = document.createElement('div');
  heroContent.className = 'explore-hero__content';
  const catLabel = document.createElement('span');
  catLabel.className = 'explore-hero__category';
  catLabel.textContent = (event.categoryDisplay || event.category).toUpperCase();
  heroContent.appendChild(catLabel);
  const heroTitle = document.createElement('h1');
  heroTitle.className = 'explore-hero__title';
  heroTitle.textContent = event.title;
  heroContent.appendChild(heroTitle);
  const venueRow = document.createElement('div');
  venueRow.className = 'explore-hero__venue-row';
  const venueName = document.createElement('span');
  venueName.className = 'explore-hero__venue';
  venueName.textContent = event.venueName;
  venueRow.appendChild(venueName);
  const d = new Date(event.date);
  const timeText = document.createElement('span');
  timeText.style.color = 'var(--text-secondary)';
  timeText.textContent = ` · ${d.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })}`;
  venueRow.appendChild(timeText);
  heroContent.appendChild(venueRow);
  hero.appendChild(heroContent);
  content.appendChild(hero);

  // Action buttons: Save, Share
  const actions = document.createElement('div');
  actions.className = 'event-actions';

  const saveBtn = document.createElement('button');
  saveBtn.className = 'action-chip';
  const isSaved = storage.isBookmarked(event.id);
  saveBtn.appendChild(icon(isSaved ? 'bookmarkFill' : 'bookmark', 16));
  const saveLabel = document.createElement('span');
  saveLabel.textContent = isSaved ? 'Saved' : 'Save';
  saveBtn.appendChild(saveLabel);
  saveBtn.addEventListener('click', () => {
    const now = storage.toggleBookmark(event.id);
    saveLabel.textContent = now ? 'Saved' : 'Save';
    saveBtn.querySelector('.unp-icon').replaceWith(icon(now ? 'bookmarkFill' : 'bookmark', 16));
  });
  actions.appendChild(saveBtn);

  const shareBtn = document.createElement('button');
  shareBtn.className = 'action-chip';
  shareBtn.appendChild(icon('squareAndArrowUp', 16));
  const shareLabel = document.createElement('span');
  shareLabel.textContent = 'Share';
  shareBtn.appendChild(shareLabel);
  shareBtn.addEventListener('click', async () => {
    if (navigator.share) {
      await navigator.share({ title: event.title, text: `${event.title} at ${event.venueName}` });
    }
  });
  actions.appendChild(shareBtn);

  content.appendChild(actions);

  // Event details card
  const detailCard = document.createElement('div');
  detailCard.className = 'event-detail-card';

  const rows = [
    { iconName: 'calendar', text: d.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) },
    { iconName: 'clock', text: d.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' }) },
    { iconName: 'location', text: `${event.venueName} · ${event.venueAddress || 'Detroit, MI'}` },
  ];
  for (const r of rows) {
    const row = document.createElement('div');
    row.className = 'detail-row';
    const ico = icon(r.iconName, 16);
    ico.style.color = 'var(--color-copper)';
    row.appendChild(ico);
    const text = document.createElement('span');
    text.className = 'detail-row__text';
    text.textContent = r.text;
    row.appendChild(text);
    detailCard.appendChild(row);
  }

  const aboutDiv = document.createElement('div');
  aboutDiv.className = 'detail-about';
  const aboutLabel = document.createElement('span');
  aboutLabel.className = 'detail-about__label';
  aboutLabel.textContent = 'ABOUT THIS EVENT';
  aboutDiv.appendChild(aboutLabel);
  const aboutText = document.createElement('p');
  aboutText.className = 'detail-about__text';
  aboutText.textContent = event.description;
  aboutDiv.appendChild(aboutText);
  detailCard.appendChild(aboutDiv);
  content.appendChild(detailCard);

  // Attendees section
  const users = await repo.fetchUsers();
  if (users.length > 0) {
    const attendSection = document.createElement('div');
    attendSection.className = 'attendees-section';
    attendSection.style.marginTop = 'var(--space-md)';

    const attendHeader = document.createElement('div');
    attendHeader.className = 'attendees-header';
    const attendTitle = document.createElement('span');
    attendTitle.style.font = 'var(--font-heading)';
    attendTitle.textContent = 'Attending';
    attendHeader.appendChild(attendTitle);
    const attendCount = document.createElement('span');
    attendCount.style.cssText = 'font:var(--font-caption);color:var(--text-secondary)';
    attendCount.textContent = `${event.attendeeCount} going`;
    attendHeader.appendChild(attendCount);
    attendSection.appendChild(attendHeader);

    const avatarRow = document.createElement('div');
    avatarRow.className = 'attendees-avatars';
    for (const u of users.slice(0, 5)) {
      avatarRow.appendChild(renderAvatarInitials(u.name, 36));
    }
    if (event.attendeeCount > 5) {
      const more = document.createElement('div');
      more.className = 'attendees-more';
      more.textContent = `+${event.attendeeCount - 5}`;
      avatarRow.appendChild(more);
    }
    attendSection.appendChild(avatarRow);

    for (const u of users.slice(0, 3)) {
      attendSection.appendChild(renderUserRow({
        name: u.name,
        role: u.isAmbassador ? 'Ambassador' : u.roleDisplay,
        tier: u.rewardTier,
      }));
    }
    content.appendChild(attendSection);
  }

  // Related section
  const relatedSection = document.createElement('section');
  relatedSection.style.marginTop = 'var(--space-md)';
  relatedSection.appendChild(renderSectionHeader('Related'));
  const relChips = document.createElement('div');
  relChips.className = 'linked-chips';
  const relLinks = [
    { label: 'The Pour', iconName: 'wineglassFill', route: 'pour' },
    { label: "Tonight's Move", iconName: 'moonStars', route: 'nextmove' },
  ];
  for (const l of relLinks) {
    const chip = document.createElement('button');
    chip.className = 'linked-chip';
    chip.appendChild(icon(l.iconName, 12));
    const text = document.createElement('span');
    text.textContent = l.label;
    chip.appendChild(text);
    chip.addEventListener('click', () => navigate(l.route));
    relChips.appendChild(chip);
  }
  relatedSection.appendChild(relChips);
  content.appendChild(relatedSection);

  // RSVP bar
  const rsvpBar = document.createElement('div');
  rsvpBar.className = 'rsvp-bar';
  const rsvpInfo = document.createElement('div');
  rsvpInfo.className = 'rsvp-bar__info';
  const rsvpLabel = document.createElement('span');
  rsvpLabel.className = 'rsvp-bar__label';
  rsvpLabel.textContent = 'HOW TO ATTEND';
  rsvpInfo.appendChild(rsvpLabel);
  const rsvpDetail = document.createElement('span');
  rsvpDetail.className = 'rsvp-bar__detail';
  rsvpDetail.textContent = event.venueName;
  rsvpInfo.appendChild(rsvpDetail);
  rsvpBar.appendChild(rsvpInfo);

  const rsvpBtn = document.createElement('button');
  rsvpBtn.className = 'btn-primary';
  rsvpBtn.style.width = 'auto';
  rsvpBtn.textContent = 'RSVP';
  let rsvpd = false;
  rsvpBtn.addEventListener('click', () => {
    rsvpd = !rsvpd;
    rsvpBtn.textContent = rsvpd ? "RSVP'd" : 'RSVP';
    rsvpBtn.className = rsvpd ? 'btn-primary btn-primary--saved' : 'btn-primary';
    rsvpBtn.style.width = 'auto';
  });
  rsvpBar.appendChild(rsvpBtn);
  content.appendChild(rsvpBar);
}

function renderVenueDetail(content, venue) {
  const header = renderScreenHeader('Explore', { showBack: true });
  content.appendChild(header);

  // Venue hero section
  const hero = document.createElement('div');
  hero.className = 'explore-hero';
  const heroIcon = icon('building', 90);
  heroIcon.className = 'explore-hero__icon';
  hero.appendChild(heroIcon);
  const heroGrad = document.createElement('div');
  heroGrad.className = 'explore-hero__gradient';
  hero.appendChild(heroGrad);

  const heroContent = document.createElement('div');
  heroContent.className = 'explore-hero__content';
  const catLabel = document.createElement('span');
  catLabel.className = 'explore-hero__category';
  catLabel.textContent = venue.category.toUpperCase();
  heroContent.appendChild(catLabel);
  const heroTitle = document.createElement('h1');
  heroTitle.className = 'explore-hero__title';
  heroTitle.textContent = venue.name;
  heroContent.appendChild(heroTitle);
  const venueRow = document.createElement('div');
  venueRow.className = 'explore-hero__venue-row';
  const statusBadge = document.createElement('span');
  statusBadge.style.cssText = `display:inline-flex;align-items:center;gap:4px;color:${venue.isOpen ? 'var(--color-success)' : 'var(--text-muted)'}`;
  statusBadge.innerHTML = `<span style="width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block"></span> ${venue.isOpen ? 'Open Now' : 'Closed'}`;
  venueRow.appendChild(statusBadge);
  const ratingBadge = document.createElement('span');
  ratingBadge.style.cssText = 'color:var(--text-secondary)';
  ratingBadge.textContent = ` · `;
  venueRow.appendChild(ratingBadge);
  venueRow.appendChild(renderStarRating(venue.rating, 12));
  heroContent.appendChild(venueRow);
  hero.appendChild(heroContent);
  content.appendChild(hero);

  // Detail card
  const detailCard = document.createElement('div');
  detailCard.className = 'event-detail-card';
  detailCard.style.marginTop = 'var(--space-md)';

  const details = [
    { iconName: 'location', text: venue.address },
    { iconName: 'forkKnife', text: venue.category },
    { iconName: 'map', text: `${venue.distanceMiles} miles away` },
  ];
  for (const r of details) {
    const row = document.createElement('div');
    row.className = 'detail-row';
    const ico = icon(r.iconName, 16);
    ico.style.color = 'var(--color-copper)';
    row.appendChild(ico);
    const text = document.createElement('span');
    text.className = 'detail-row__text';
    text.textContent = r.text;
    row.appendChild(text);
    detailCard.appendChild(row);
  }
  content.appendChild(detailCard);

  // Related section
  const relatedSection = document.createElement('section');
  relatedSection.style.marginTop = 'var(--space-md)';
  relatedSection.appendChild(renderSectionHeader('Related'));
  const relChips = document.createElement('div');
  relChips.className = 'linked-chips';
  const relLinks = [
    { label: 'The Pour', iconName: 'wineglassFill', route: 'pour' },
    { label: 'Explore', iconName: 'magnifyingGlass', route: 'explore' },
  ];
  for (const l of relLinks) {
    const chip = document.createElement('button');
    chip.className = 'linked-chip';
    chip.appendChild(icon(l.iconName, 12));
    const text = document.createElement('span');
    text.textContent = l.label;
    chip.appendChild(text);
    chip.addEventListener('click', () => navigate(l.route));
    relChips.appendChild(chip);
  }
  relatedSection.appendChild(relChips);
  content.appendChild(relatedSection);

  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.textContent = 'Please drink responsibly.';
  content.appendChild(footer);
}
