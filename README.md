# Color Sort Mania

A mobile-first, offline color-sorting puzzle game built with plain HTML, CSS and JavaScript. No runtime CDN, remote images, fonts, analytics or API calls are used.

## Game modes
1. Classic Ball Sort — sort colored balls into matching tubes.
2. Water Sort — same color-sorting puzzle presented as a liquid-sort mode.
3. Mystery Sort — hidden balls are revealed as they reach the top.
4. Time Rush — solve the puzzle before the countdown ends.

Each mode includes two selectable visual skin names. The second skin can be unlocked with coins or a rewarded-ad preview.

## Upload to GitHub
1. Create a new GitHub repository.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `config.js`, `game.js`, `README.md`, and `package.json` individually (or select all six together).
4. Commit the files.
5. To preview, enable GitHub Pages in repository Settings → Pages and select the main branch / root.

## Android WebView and GameBridge
The game reads `window.GameBridge` if the Android wrapper injects it before the page loads. It uses these methods only:
- `showBanner()`, `hideBanner()`
- `showInterstitial()` — awaited between levels only
- `showRewarded()` — reward is granted only when it resolves `true`
- `exitApp()`

It listens for `gamebridge:banner`, `gamebridge:back`, `gamebridge:pause`, and `gamebridge:resume`. If no native bridge exists, a browser-preview mock bridge is created. The mock shows a test banner and test ad overlays; it is not a real ad SDK.

## Change settings
Edit `config.js`:
- `GAME_NAME`, `PRIVACY_URL`
- `ITEM_COLORS`
- `DIFFICULTY`
- `COINS`
- `ADS`

Progress is stored locally in `localStorage` under `csm_save_v1`.

## Notes
- Open `index.html` directly for a quick browser preview.
- No external assets are required.
- The supplied mock bridge is for browser preview only. A real Android wrapper must provide the documented bridge and integrate AdMob natively.
