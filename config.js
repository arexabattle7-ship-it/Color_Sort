/* All easy-to-change game settings live here. */
window.CSM_CONFIG = {
  GAME_NAME: "Color Sort Mania",
  PRIVACY_URL: "https://example.github.io/privacy.html",
  SAVE_KEY: "csm_save_v1",
  ITEM_COLORS: ["#FF3B5C","#FF8A00","#FFD60A","#9BE564","#22C55E","#14B8A6","#22D3EE","#3B82F6","#6366F1","#A855F7","#F472B6","#A0522D"],
  DIFFICULTY: [
    { through: 5, colors: 3 }, { through: 10, colors: 4 },
    { through: 20, colors: 5 }, { through: 35, colors: 6 },
    { through: 50, colors: 7 }, { through: 75, colors: 8 },
    { through: 100, colors: 9 }, { through: 150, colors: 10 },
    { through: 250, colors: 11 }, { through: 1000, colors: 12 }
  ],
  COINS: { levelWin: 10, perStar: 5, daily: 50, secondSkin: 300, undoPack: 50, extraTube: 100 },
  ADS: { adsEnabled: true, interstitialEvery: 3, interstitialMinGapSec: 90, firstInterstitialLevel: 3 },
  VERSION: "1.0.0"
};