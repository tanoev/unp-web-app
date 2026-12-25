import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';

export function initOriginalsScreen() {
  registerScreen('originals', render);
}

function render() {
  const container = document.getElementById('screen-originals');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('UNP Originals', { showBack: true });
  content.appendChild(header);

  // Classes listing
  const classes = [
    { title: 'Sunrise Yoga Mixology', subtitle: '6 Lessons \u00B7 Beginner', iconName: 'sunMax', color: 'var(--color-gold)', locked: false },
    { title: 'Advanced Techniques', subtitle: '8 Lessons \u00B7 Intermediate', iconName: 'flame', color: 'var(--color-ember)', locked: false },
    { title: 'Barrel Aging Masterclass', subtitle: '5 Lessons \u00B7 Advanced', iconName: 'cylinder', color: 'var(--color-copper)', locked: true },
    { title: 'Cocktail Photography', subtitle: '4 Lessons \u00B7 All Levels', iconName: 'cameraPhoto', color: 'var(--color-violet)', locked: true },
  ];

  const classList = document.createElement('div');
  classList.className = 'originals-list';

  for (const cls of classes) {
    const row = document.createElement('button');
    row.className = 'originals-row';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'originals-row__icon';
    iconWrap.style.background = `color-mix(in srgb, ${cls.color} 12%, transparent)`;
    const ico = icon(cls.iconName, 22);
    ico.style.color = cls.color;
    iconWrap.appendChild(ico);
    row.appendChild(iconWrap);

    const info = document.createElement('div');
    info.className = 'originals-row__info';
    const title = document.createElement('span');
    title.className = 'originals-row__title';
    title.textContent = cls.title;
    info.appendChild(title);
    const sub = document.createElement('span');
    sub.className = 'originals-row__sub';
    sub.textContent = cls.subtitle;
    info.appendChild(sub);
    row.appendChild(info);

    if (cls.locked) {
      const lock = icon('lockFill', 16);
      lock.style.color = 'var(--text-muted)';
      row.appendChild(lock);
    } else {
      row.appendChild(icon('chevronRight', 14));
    }

    row.addEventListener('click', () => {
      if (cls.locked) showSubscribeSheet(content);
      else showToast('Class detail coming in Phase 2');
    });
    classList.appendChild(row);
  }
  content.appendChild(classList);

  // Subscribe card
  const subCard = document.createElement('div');
  subCard.className = 'subscribe-card';
  const lockIcon = icon('lockOpenFill', 28);
  lockIcon.style.color = 'var(--color-neon)';
  subCard.appendChild(lockIcon);
  const subTitle = document.createElement('h3');
  subTitle.className = 'subscribe-card__title';
  subTitle.textContent = 'Unlock All Classes';
  subCard.appendChild(subTitle);
  const subDesc = document.createElement('p');
  subDesc.className = 'subscribe-card__desc';
  subDesc.textContent = 'Get unlimited access to all UNP Originals classes, exclusive recipes, and expert tutorials.';
  subCard.appendChild(subDesc);
  const subBtn = document.createElement('button');
  subBtn.className = 'btn-primary';
  subBtn.textContent = '$9.99/month';
  subBtn.addEventListener('click', () => showSubscribeSheet(content));
  subCard.appendChild(subBtn);
  content.appendChild(subCard);
}

function showSubscribeSheet(content) {
  let drawer = document.querySelector('.bottom-drawer');
  if (drawer) drawer.remove();

  drawer = document.createElement('div');
  drawer.className = 'bottom-drawer bottom-drawer--visible';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');

  const handle = document.createElement('div');
  handle.className = 'bottom-drawer__handle';
  drawer.appendChild(handle);

  const title = document.createElement('h3');
  title.className = 'bottom-drawer__title';
  title.textContent = 'Subscribe to UNP Originals';
  drawer.appendChild(title);

  const options = [
    { label: 'Monthly', price: '$9.99/mo', desc: 'Cancel anytime' },
    { label: 'Annual', price: '$89.99/yr', desc: 'Save 25%', highlight: true },
  ];

  for (const opt of options) {
    const card = document.createElement('button');
    card.className = `subscribe-option${opt.highlight ? ' subscribe-option--highlight' : ''}`;

    const left = document.createElement('div');
    const name = document.createElement('span');
    name.className = 'subscribe-option__name';
    name.textContent = opt.label;
    left.appendChild(name);
    const desc = document.createElement('span');
    desc.className = 'subscribe-option__desc';
    desc.textContent = opt.desc;
    left.appendChild(desc);
    card.appendChild(left);

    const price = document.createElement('span');
    price.className = 'subscribe-option__price';
    price.textContent = opt.price;
    card.appendChild(price);

    card.addEventListener('click', () => {
      showToast('Subscription coming in Phase 2');
      drawer.remove();
    });
    drawer.appendChild(card);
  }

  const closeBtn = document.createElement('button');
  closeBtn.className = 'bottom-drawer__close';
  closeBtn.textContent = 'Not Now';
  closeBtn.addEventListener('click', () => drawer.remove());
  drawer.appendChild(closeBtn);

  document.body.appendChild(drawer);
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
