import { registerScreen } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';

export function initLegalScreen() {
  registerScreen('legal', render);
}

function render() {
  const container = document.getElementById('screen-legal');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  content.appendChild(renderScreenHeader('Legal', { showBack: true }));

  const legal = document.createElement('div');
  legal.className = 'legal-screen';

  legal.innerHTML = `
    <h2>Privacy Policy</h2>
    <p><strong>Effective Date:</strong> December 2026</p>

    <h3>What Data We Collect</h3>
    <p>UNP does not collect, store, or transmit any personal data to external servers. All data remains on your device.</p>

    <h3>Local Storage</h3>
    <p>We use your browser's localStorage to save your age verification status, your collection selections, and your bookmarked items. This data never leaves your device and is not accessible to us or any third party.</p>

    <h3>Voice Input</h3>
    <p>When you use the voice search feature, your speech is processed by your browser's built-in Web Speech API. We do not record, store, or transmit audio data. Voice processing is handled entirely by your browser and device.</p>

    <h3>No Cookies or Tracking</h3>
    <p>UNP does not use cookies, analytics scripts, advertising trackers, or any third-party tracking technology.</p>

    <h3>No Accounts</h3>
    <p>UNP does not require or support user accounts in this version. No email addresses, passwords, or personal information are collected.</p>

    <h3>Content</h3>
    <p>All beverage recipes, venue listings, and event information shown in UNP are sample data for demonstration purposes. They do not represent real businesses, real events, or real products unless otherwise noted.</p>

    <h3>Contact</h3>
    <p>Questions about this policy can be directed to the UNP development team.</p>

    <h2>Terms of Service</h2>
    <p><strong>Effective Date:</strong> December 2026</p>

    <h3>Acceptance</h3>
    <p>By using UNP, you confirm that you are at least 21 years of age and agree to these terms.</p>

    <h3>Entertainment Purposes</h3>
    <p>UNP is an entertainment and discovery platform. Beverage recipes, venue information, and event listings are provided for informational and entertainment purposes only. Always drink responsibly.</p>

    <h3>Sample Data</h3>
    <p>Content displayed in UNP may include sample data created for demonstration purposes. Business names, addresses, event details, and beverage recipes may not reflect real establishments or products.</p>

    <h3>No Professional Advice</h3>
    <p>Nothing in UNP constitutes professional, medical, or legal advice. Beverage recipes are for entertainment only. If you have health concerns related to alcohol consumption, please consult a qualified professional.</p>

    <h3>Limitation of Liability</h3>
    <p>UNP is provided "as is" without warranties of any kind. The developers of UNP are not responsible for any actions taken based on content displayed in the application.</p>

    <h3>Alcohol Responsibility</h3>
    <p>UNP promotes responsible consumption. Never drink and drive. If you or someone you know needs help with alcohol use, contact the SAMHSA National Helpline at 1-800-662-4357.</p>

    <h3>Changes</h3>
    <p>These terms may be updated. Continued use of UNP constitutes acceptance of any changes.</p>
  `;

  content.appendChild(legal);

  const footer = document.createElement('footer');
  footer.className = 'responsible-footer';
  footer.innerHTML = 'Please drink responsibly. · <a href="#/legal">Privacy</a> · <a href="#/legal">Terms</a>';
  content.appendChild(footer);
}
