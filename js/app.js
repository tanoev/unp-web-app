import { isAgeVerified, setAgeVerified } from './data/storage.js';
import { initRouter } from './presentation/router.js';
import { initTabBar } from './presentation/components/nav.js';
import { initHomeScreen } from './presentation/screens/home.js';
import { initPourScreen } from './presentation/screens/pour.js';
import { initBeverageScreen } from './presentation/screens/beverage.js';
import { initNextMoveScreen } from './presentation/screens/nextmove.js';
import { initExploreScreen } from './presentation/screens/explore.js';
import { initEventsScreen } from './presentation/screens/events.js';
import { initCircleScreen } from './presentation/screens/circle.js';
import { initProfileScreen } from './presentation/screens/profile.js';
import { initAuraScreen } from './presentation/screens/aura.js';
import { initAboutScreen } from './presentation/screens/about.js';
import { initEditProfileScreen } from './presentation/screens/editprofile.js';
import { initSettingsScreen } from './presentation/screens/settings.js';
import { initNotificationsScreen } from './presentation/screens/notifications.js';
import { initOriginalsScreen } from './presentation/screens/originals.js';
import { initCollectionScreen } from './presentation/screens/collection.js';
import { initSearchScreen } from './presentation/screens/search.js';
import { initLegalScreen } from './presentation/screens/legal.js';
import { initAmbassadorsScreen } from './presentation/screens/ambassadors.js';
import { initRatingScreen } from './presentation/screens/rating.js';
import { initCommunityScreen } from './presentation/screens/community.js';
import { initTierDetailsScreen } from './presentation/screens/tierdetails.js';

function init() {
  initHomeScreen();
  initPourScreen();
  initBeverageScreen();
  initNextMoveScreen();
  initExploreScreen();
  initEventsScreen();
  initCircleScreen();
  initProfileScreen();
  initAuraScreen();
  initAboutScreen();
  initEditProfileScreen();
  initSettingsScreen();
  initNotificationsScreen();
  initOriginalsScreen();
  initCollectionScreen();
  initSearchScreen();
  initLegalScreen();
  initAmbassadorsScreen();
  initRatingScreen();
  initCommunityScreen();
  initTierDetailsScreen();

  if (isAgeVerified()) {
    hideAgeGate();
    initTabBar();
    initRouter();
  } else {
    showAgeGate();
  }
}

function showAgeGate() {
  const gate = document.getElementById('age-gate');
  if (gate) gate.hidden = false;

  const btn = document.getElementById('age-gate-confirm');
  if (btn) {
    btn.addEventListener('click', () => {
      setAgeVerified();
      hideAgeGate();
      initTabBar();
      initRouter();
    });
  }
}

function hideAgeGate() {
  const gate = document.getElementById('age-gate');
  if (gate) gate.hidden = true;
}

document.addEventListener('DOMContentLoaded', init);
