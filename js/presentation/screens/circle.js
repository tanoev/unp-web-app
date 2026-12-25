import { registerScreen, navigate } from '../router.js';
import { icon, iconHTML } from '../components/icons2.js';
import { renderSectionHeader, renderCircleCard, renderAvatarInitials, renderLabelChip } from '../components/cards.js';
import * as repo from '../../data/repository.js';

export function initCircleScreen() {
  registerScreen('circle', render);
}

function getRelativeTime(timestamp) {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diff = now - then;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

async function render() {
  const container = document.getElementById('screen-circle');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const users = await repo.fetchUsers();
  const currentUser = users[0];

  // Compact community identity bar
  if (currentUser) {
    const identity = document.createElement('div');
    identity.className = 'community-identity';

    identity.appendChild(renderAvatarInitials(currentUser.name, 36));

    const info = document.createElement('div');
    info.className = 'community-identity__info';
    const nameEl = document.createElement('span');
    nameEl.className = 'community-identity__name';
    nameEl.textContent = currentUser.name;
    info.appendChild(nameEl);
    const locEl = document.createElement('span');
    locEl.className = 'community-identity__location';
    locEl.textContent = 'Detroit, Michigan';
    info.appendChild(locEl);
    identity.appendChild(info);

    content.appendChild(identity);
  }

  // 5-stat row — Messages now shows Phase 2 toast
  const statsRow = document.createElement('div');
  statsRow.className = 'stats-row';
  const stats = [
    { iconName: 'envelope', value: '12', label: 'Messages', color: 'var(--color-ember)', action: 'phase2', phase2Msg: 'Direct messaging coming in Phase 2', badge: true },
    { iconName: 'playCircleFill', value: '8', label: 'Originals', color: 'var(--color-neon)', route: '#/originals' },
    { iconName: 'crown', value: '3', label: 'Ambassadors', color: 'var(--color-gold)', route: '#/ambassadors' },
    { iconName: 'heartFill', value: '4.8', label: 'Rating', color: 'var(--color-error)', route: '#/rating' },
    { iconName: 'sparkles', value: '2,450', label: 'Aura', color: 'var(--color-violet)', route: '#/aura' },
  ];
  for (const s of stats) {
    const cell = document.createElement('button');
    cell.className = 'stat-cell';

    const ico = document.createElement('span');
    ico.className = 'stat-cell__icon';
    ico.style.background = `color-mix(in srgb, ${s.color} 15%, transparent)`;
    const icoEl = icon(s.iconName, 14);
    icoEl.style.color = s.color;
    ico.appendChild(icoEl);
    cell.appendChild(ico);

    const val = document.createElement('span');
    val.className = 'stat-cell__value';
    val.textContent = s.value;
    val.style.color = s.color;
    if (s.badge) {
      const dot = document.createElement('span');
      dot.className = 'stat-cell__badge';
      val.appendChild(dot);
    }
    cell.appendChild(val);

    const label = document.createElement('span');
    label.className = 'stat-cell__label';
    label.textContent = s.label;
    cell.appendChild(label);

    if (s.action === 'phase2') {
      cell.addEventListener('click', () => showPhase2Toast(s.phase2Msg));
    } else {
      cell.addEventListener('click', () => { window.location.hash = s.route; });
    }

    statsRow.appendChild(cell);
  }
  content.appendChild(statsRow);

  // Circles
  const circles = await repo.fetchCircles();
  const myCircles = circles.filter(c => c.isMember);
  const discoverCircles = circles.filter(c => !c.isMember);

  if (myCircles.length > 0 || discoverCircles.length > 0) {
    const circlesSection = document.createElement('section');
    circlesSection.style.marginTop = 'var(--space-lg)';

    const discoverList = document.createElement('div');
    discoverList.style.flexDirection = 'column';
    discoverList.style.gap = 'var(--space-sm)';
    discoverList.style.marginTop = 'var(--space-sm)';
    discoverList.style.display = 'none';
    for (const c of discoverCircles) {
      discoverList.appendChild(renderCircleCard(c, () => showPhase2Toast('Circle membership coming in Phase 2')));
    }

    circlesSection.appendChild(renderSectionHeader('Your Circles', 'Discover', () => {
      const showing = discoverList.style.display === 'flex';
      discoverList.style.display = showing ? 'none' : 'flex';
    }));

    const myList = document.createElement('div');
    myList.style.display = 'flex';
    myList.style.flexDirection = 'column';
    myList.style.gap = 'var(--space-sm)';
    for (const c of myCircles) {
      myList.appendChild(renderCircleCard(c, () => showPhase2Toast('Circle messaging coming in Phase 2')));
    }
    circlesSection.appendChild(myList);
    circlesSection.appendChild(discoverList);
    content.appendChild(circlesSection);
  }

  // Community Feed — full feed, Twitter-like
  const posts = await repo.fetchPosts();
  if (posts.length > 0) {
    const feedSection = document.createElement('section');
    feedSection.className = 'circle-feed';
    feedSection.style.marginTop = 'var(--space-lg)';
    feedSection.appendChild(renderSectionHeader('Activity', '', () => {}));

    const postList = document.createElement('div');
    postList.className = 'feed-list';

    for (const p of posts) {
      postList.appendChild(buildFeedPost(p));
    }

    feedSection.appendChild(postList);
    content.appendChild(feedSection);
  }

  // Footer
  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer-banner';
  disclaimer.textContent = 'Sample data shown for demonstration purposes.';
  content.appendChild(disclaimer);
}

function buildFeedPost(post) {
  const row = document.createElement('article');
  row.className = 'feed-post';

  const initials = post.authorName.split(' ').map(n => n[0]).join('').substring(0, 2);

  row.innerHTML = `
    <div class="feed-post__avatar">${initials}</div>
    <div class="feed-post__body">
      <div class="feed-post__header">
        <span class="feed-post__author">${post.authorName}</span>
        <span class="feed-post__time">${getRelativeTime(post.timestamp)}</span>
      </div>
      <p class="feed-post__content">${post.content}</p>
      ${post.circleTag ? `<span class="feed-post__tag">${iconHTML('personGroup', 10)} ${post.circleTag}</span>` : ''}
      <div class="feed-post__actions">
        <button class="feed-post__action ${post.isLiked ? 'feed-post__action--liked' : ''}" aria-label="Like">
          ${iconHTML(post.isLiked ? 'heartFill' : 'heart', 14)}
          <span>${post.likeCount}</span>
        </button>
        <button class="feed-post__action" aria-label="Comment">
          ${iconHTML('bubbleLeftFill', 14)}
          <span>${post.commentCount}</span>
        </button>
        <button class="feed-post__action" aria-label="Share">
          ${iconHTML('paperplane', 14)}
        </button>
      </div>
    </div>
  `;

  const likeBtn = row.querySelector('.feed-post__action');
  likeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    likeBtn.classList.toggle('feed-post__action--liked');
    const heart = likeBtn.querySelector('.unp-icon');
    const count = likeBtn.querySelector('span:last-child');
    const isNowLiked = likeBtn.classList.contains('feed-post__action--liked');
    heart.innerHTML = icon(isNowLiked ? 'heartFill' : 'heart', 14).innerHTML;
    count.textContent = isNowLiked ? post.likeCount + 1 : post.likeCount;
  });

  return row;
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
