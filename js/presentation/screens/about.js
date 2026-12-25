import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon } from '../components/icons2.js';

export function initAboutScreen() {
  registerScreen('about', render);
}

function render() {
  const container = document.getElementById('screen-about');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  const header = renderScreenHeader('About UNP', { showBack: true });
  content.appendChild(header);

  // Brand section
  const brandSection = document.createElement('div');
  brandSection.className = 'about-brand';
  const logo = document.createElement('div');
  logo.className = 'about-brand__logo';
  logo.textContent = 'UNP';
  brandSection.appendChild(logo);
  const tagline = document.createElement('h2');
  tagline.className = 'about-brand__tagline';
  tagline.textContent = 'Until The Next Pour';
  brandSection.appendChild(tagline);
  const version = document.createElement('p');
  version.className = 'about-brand__version';
  version.textContent = 'Version 1.0.0';
  brandSection.appendChild(version);
  content.appendChild(brandSection);

  // Description card
  const descCard = document.createElement('div');
  descCard.className = 'about-card';
  const descText = document.createElement('p');
  descText.className = 'about-card__text';
  descText.textContent = 'UNP helps you discover drinks, events, and venues tailored to your vibe. Plan a night out, explore something new, or let us curate the whole experience.';
  descCard.appendChild(descText);
  content.appendChild(descCard);

  // Help & Support button
  const helpBtn = document.createElement('button');
  helpBtn.className = 'about-nav-btn';
  const helpIcon = icon('questionmark', 20);
  helpIcon.style.color = 'var(--color-copper)';
  helpBtn.appendChild(helpIcon);
  const helpLabel = document.createElement('span');
  helpLabel.textContent = 'Help & Support';
  helpBtn.appendChild(helpLabel);
  helpBtn.appendChild(icon('chevronRight', 14));
  helpBtn.addEventListener('click', () => renderHelpSupport(content));
  content.appendChild(helpBtn);

  // Rate Us button
  const rateBtn = document.createElement('button');
  rateBtn.className = 'about-nav-btn';
  const rateIcon = icon('star', 20);
  rateIcon.style.color = 'var(--color-gold)';
  rateBtn.appendChild(rateIcon);
  const rateLabel = document.createElement('span');
  rateLabel.textContent = 'Rate Us';
  rateBtn.appendChild(rateLabel);
  rateBtn.appendChild(icon('chevronRight', 14));
  rateBtn.addEventListener('click', () => showToast('Rating opens in Phase 2'));
  content.appendChild(rateBtn);

  // Footer
  const footer = document.createElement('p');
  footer.className = 'about-footer';
  footer.textContent = '\u00A9 2024 UNP. All rights reserved.';
  content.appendChild(footer);
}

function renderHelpSupport(content) {
  content.innerHTML = '';
  const header = renderScreenHeader('Help & Support', { showBack: true });
  content.appendChild(header);

  // FAQ section
  const faqLabel = document.createElement('h3');
  faqLabel.className = 'settings-group__header';
  faqLabel.textContent = 'FREQUENTLY ASKED QUESTIONS';
  content.appendChild(faqLabel);

  const faqs = [
    { q: 'What is UNP?', a: 'UNP (Until The Next Pour) is a nightlife companion app that helps you discover drinks, events, and venues tailored to your mood and preferences.' },
    { q: 'How do Aura points work?', a: 'Earn Aura points by visiting venues, trying new drinks, attending events, and engaging with the community. Points contribute to your tier status and unlock exclusive rewards.' },
    { q: 'What are Pour Circles?', a: 'Pour Circles are social groups within UNP where you can connect with friends, share recommendations, and plan nights out together.' },
    { q: 'How do I become an Ambassador?', a: 'Ambassadors are active community members who promote UNP at their favorite venues. Visit your profile settings to learn about the Ambassador program and its tiers.' },
  ];

  for (const faq of faqs) {
    const row = document.createElement('div');
    row.className = 'faq-row';
    const qRow = document.createElement('button');
    qRow.className = 'faq-row__question';
    const qText = document.createElement('span');
    qText.textContent = faq.q;
    qRow.appendChild(qText);
    const chevron = icon('chevronDown', 14);
    qRow.appendChild(chevron);
    row.appendChild(qRow);

    const answer = document.createElement('div');
    answer.className = 'faq-row__answer';
    answer.hidden = true;
    const aText = document.createElement('p');
    aText.textContent = faq.a;
    answer.appendChild(aText);
    row.appendChild(answer);

    qRow.addEventListener('click', () => {
      const isOpen = !answer.hidden;
      answer.hidden = isOpen;
      qRow.classList.toggle('faq-row__question--open', !isOpen);
      chevron.style.transform = isOpen ? '' : 'rotate(180deg)';
    });
    content.appendChild(row);
  }

  // Contact section
  const contactLabel = document.createElement('h3');
  contactLabel.className = 'settings-group__header';
  contactLabel.style.marginTop = 'var(--space-lg)';
  contactLabel.textContent = 'CONTACT US';
  content.appendChild(contactLabel);

  const contactCard = document.createElement('div');
  contactCard.className = 'settings-group__card';

  const contacts = [
    { iconName: 'envelope', label: 'Email Us', detail: 'support@unp.app' },
    { iconName: 'phone', label: 'Call Us', detail: '(313) 555-0100' },
    { iconName: 'bubbleLeftFill', label: 'Live Chat', detail: 'Coming in Phase 2' },
  ];
  for (const c of contacts) {
    const row = document.createElement('div');
    row.className = 'nav-row';
    const ico = document.createElement('span');
    ico.className = 'nav-row__icon';
    const icoEl = icon(c.iconName, 18);
    icoEl.style.color = 'var(--color-copper)';
    ico.appendChild(icoEl);
    row.appendChild(ico);
    const info = document.createElement('div');
    info.style.flex = '1';
    const label = document.createElement('span');
    label.className = 'nav-row__label';
    label.textContent = c.label;
    info.appendChild(label);
    const detail = document.createElement('span');
    detail.style.cssText = 'font:var(--font-caption);color:var(--text-secondary);display:block';
    detail.textContent = c.detail;
    info.appendChild(detail);
    row.appendChild(info);
    contactCard.appendChild(row);
  }
  content.appendChild(contactCard);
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
