import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';
import * as repo from '../../data/repository.js';

export function initCommunityScreen() {
  registerScreen('community', render);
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

function el(tag, cls) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
}

async function render() {
  const container = document.getElementById('screen-community');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('Community', { showBack: true });
  content.appendChild(header);

  const messages = await repo.fetchCommunityMessages();

  if (!messages || messages.length === 0) {
    const empty = el('div', 'community-empty');
    empty.appendChild(icon('bubbleLeftFill', 48));
    const emptyTitle = el('h3');
    emptyTitle.textContent = 'No Messages Yet';
    empty.appendChild(emptyTitle);
    const emptyDesc = el('p');
    emptyDesc.textContent = 'Be the first to start the conversation.';
    empty.appendChild(emptyDesc);
    content.appendChild(empty);
    return;
  }

  const list = el('div', 'community-messages');

  for (const msg of messages) {
    const row = el('div', 'message-row');

    const avatar = el('div', 'message-avatar');
    const initials = msg.senderName.split(' ').map(n => n[0]).join('').substring(0, 2);
    avatar.textContent = initials;
    row.appendChild(avatar);

    const bubble = el('div', 'message-bubble');

    const topRow = el('div', 'message-top');
    const name = el('span', 'message-sender');
    name.textContent = msg.senderName;
    topRow.appendChild(name);
    const time = el('span', 'message-time');
    time.textContent = getRelativeTime(msg.timestamp);
    topRow.appendChild(time);
    bubble.appendChild(topRow);

    const body = el('p', 'message-body');
    body.textContent = msg.content;
    bubble.appendChild(body);

    if (msg.eventId) {
      const eventTag = el('div', 'message-event-tag');
      eventTag.appendChild(icon('calendar', 10));
      const eventText = el('span');
      eventText.textContent = `Event #${msg.eventId.replace('evt', '')}`;
      eventTag.appendChild(eventText);
      bubble.appendChild(eventTag);
    }

    row.appendChild(bubble);
    list.appendChild(row);
  }

  content.appendChild(list);

  const composeBar = el('div', 'compose-bar');
  const composeAvatar = el('div', 'compose-avatar');
  composeAvatar.textContent = 'Y';
  composeBar.appendChild(composeAvatar);
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Say something\u2026';
  input.className = 'compose-input';
  input.setAttribute('aria-label', 'Write a message');
  composeBar.appendChild(input);
  const sendBtn = el('button', 'compose-send');
  sendBtn.appendChild(icon('paperplane', 16));
  sendBtn.setAttribute('aria-label', 'Send message');
  sendBtn.disabled = true;
  composeBar.appendChild(sendBtn);
  input.addEventListener('input', () => {
    sendBtn.disabled = !input.value.trim();
    sendBtn.style.color = input.value.trim() ? 'var(--color-copper)' : 'var(--text-muted)';
  });
  content.appendChild(composeBar);
}
