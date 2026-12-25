import { registerScreen, navigate } from '../router.js';
import { renderBackButton, updateCollectionBadge } from '../components/nav.js';
import * as storage from '../../data/storage.js';
import { getCollectionSummary, buildShareText } from '../../domain/usecases.js';

export function initCollectionScreen() {
  registerScreen('collection', render);
}

function render() {
  const container = document.getElementById('screen-collection');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  content.appendChild(renderBackButton('My Collection'));

  const { collection, count } = getCollectionSummary();

  if (count === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <div class="empty-state__icon" aria-hidden="true">♦</div>
      <p class="empty-state__text">Start building your night. Add drinks, events, and spots from the journeys above.</p>
    `;
    content.appendChild(empty);
    addFooter(content);
    return;
  }

  const screen = document.createElement('div');
  screen.className = 'collection-screen';

  const groups = [
    { key: 'beverages', label: 'Drinks', icon: '🍸' },
    { key: 'events', label: 'Events', icon: '🎶' },
    { key: 'venues', label: 'Spots', icon: '📍' }
  ];

  groups.forEach(g => {
    const items = collection[g.key];
    if (!items || items.length === 0) return;

    const group = document.createElement('section');
    group.className = 'collection-group';
    group.setAttribute('aria-label', g.label);

    const title = document.createElement('h2');
    title.className = 'collection-group__title';
    title.textContent = `${g.icon} ${g.label} (${items.length})`;
    group.appendChild(title);

    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'collection-item';
      const name = document.createElement('span');
      name.className = 'collection-item__name';
      name.textContent = item.name;
      row.appendChild(name);

      const removeBtn = document.createElement('button');
      removeBtn.className = 'collection-item__remove';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', `Remove ${item.name} from collection`);
      removeBtn.addEventListener('click', () => {
        storage.removeFromCollection(g.key, item.id);
        updateCollectionBadge();
        render();
        showUndoToast(item.name, () => {
          storage.addToCollection(g.key, item);
          updateCollectionBadge();
          render();
        });
      });
      row.appendChild(removeBtn);
      group.appendChild(row);
    });

    screen.appendChild(group);
  });

  const actions = document.createElement('div');
  actions.className = 'collection-actions';

  const shareBtn = document.createElement('button');
  shareBtn.className = 'btn-primary';
  shareBtn.textContent = 'Share My Night';
  shareBtn.setAttribute('aria-label', 'Share collection');
  shareBtn.addEventListener('click', shareCollection);
  actions.appendChild(shareBtn);

  const clearBtn = document.createElement('button');
  clearBtn.className = 'btn-secondary';
  clearBtn.textContent = 'Clear All';
  clearBtn.setAttribute('aria-label', 'Clear collection');
  clearBtn.addEventListener('click', () => {
    const backup = JSON.parse(localStorage.getItem('unp_collection') || '{}');
    storage.clearCollection();
    updateCollectionBadge();
    render();
    showUndoToast('Collection cleared', () => {
      localStorage.setItem('unp_collection', JSON.stringify(backup));
      updateCollectionBadge();
      render();
    });
  });
  actions.appendChild(clearBtn);

  screen.appendChild(actions);
  content.appendChild(screen);
  addFooter(content);
}

async function shareCollection() {
  const text = buildShareText();

  if (navigator.share) {
    try {
      await navigator.share({ title: 'My UNP Night', text });
      return;
    } catch {}
  }

  const smsLink = `sms:?body=${encodeURIComponent(text)}`;
  window.open(smsLink);
}

let undoTimer;
function showUndoToast(label, undoFn) {
  clearTimeout(undoTimer);
  let toast = document.getElementById('undo-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast toast--undo';
    toast.id = 'undo-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.innerHTML = '';
  const msg = document.createElement('span');
  msg.textContent = `Removed ${label}`;
  toast.appendChild(msg);
  const btn = document.createElement('button');
  btn.className = 'toast__undo-btn';
  btn.textContent = 'Undo';
  btn.addEventListener('click', () => {
    clearTimeout(undoTimer);
    toast.classList.remove('toast--visible');
    undoFn();
  });
  toast.appendChild(btn);
  toast.classList.add('toast--visible');
  undoTimer = setTimeout(() => toast.classList.remove('toast--visible'), 4000);
}

function addFooter(content) {
  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.innerHTML = 'Please drink responsibly. · <a href="#/legal">Privacy</a> · <a href="#/legal">Terms</a>';
  content.appendChild(footer);
}
