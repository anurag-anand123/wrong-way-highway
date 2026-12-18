'use strict';
// Change release states only after confirming that each store listing is live.
window.GAME_SITE = Object.freeze({
  launchDate: '2026-10-26',
  released: true,
  ios: { released: true, url: 'https://apps.apple.com/app/wrong-way-highway/id6815711517', badge: 'badges/AppStore.svg' },
  android: { released: true, url: 'https://play.google.com/store/apps/details?id=com.enteriosoft.wrongwayhighway', badge: 'badges/GooglePlay.svg' },
  // Optional privacy-conscious analytics adapter. No data is sent by default.
  analytics: null
});
