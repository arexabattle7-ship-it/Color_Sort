Color Sort Mania

Offline mobile puzzle game (plain HTML/CSS/JS, no build step, no internet needed). Created by Claude (Anthropic).

Run

Open index.html in a browser, or enable GitHub Pages (Settings > Pages > main branch / root).

Modes and skins

1. Classic Ball Sort: Glossy Marbles (free), Candy Pop
2. Water Sort: Neon Lab (free), Fresh Juice
3. Mystery Sort: Royal Gems (free), Galaxy Orbs
4. Time Rush: Arcade Neon (free), Gold Rush

Second skin of each mode: 300 coins or one rewarded ad.

Ads: window.GameBridge

Used only in game.js: banner on Home (showBanner), interstitial after NEXT (showInterstitial, next()), rewarded via watch() (showRewarded), exitApp in the Exit dialog. Events handled: gamebridge:banner, gamebridge:back, gamebridge:pause, gamebridge:resume. In a normal browser a mock bridge shows test ads. The Android wrapper injects the real bridge before the game loads.

Settings

Edit config.js (MAX_LEVEL = 10000 levels per mode): name, author, privacy URL, item colors, difficulty table, coin prices, ad defaults.

Files

index.html, style.css, config.js, game.js, README.md

AdMob IDs

Stored in config.js under ADMOB for the Android wrapper. Put the App ID in AndroidManifest.xml and load the three unit IDs inside the wrapper's GameBridge. The web game never calls AdMob directly.
