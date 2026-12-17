// All easy-to-change settings live here.
window.CFG={
GAME_NAME:"Color Sort Mania",
AUTHOR:"Claude (Anthropic)",
VERSION:"1.0.0",
ADMIN_PASS:"admin123", // first admin password, change it inside the Admin panel
MAX_LEVEL:10000,
PRIVACY_URL:"https://example.github.io/privacy.html",
ITEM_COLORS:["#FF3B5C","#FF8A00","#FFD60A","#9BE564","#22C55E","#14B8A6","#22D3EE","#3B82F6","#6366F1","#A855F7","#F472B6","#A0522D"],
// difficulty table: level -> {colors, empty}; 3 colors at level 1 up to 12 colors
difficulty:l=>({colors:Math.min(12,3+Math.floor((l-1)/4)),empty:2}),
PRICES:{skin:300,undo:50,tube:100,hint:30,skip:150},
REWARDS:{win:10,star:5,daily:50},
// AdMob IDs: used by the ANDROID WRAPPER (not by this web code). The game only talks to window.GameBridge.
ADMOB:{
appId:"ca-app-pub-9345663212016985~1004597387",
banner:"ca-app-pub-9345663212cg016985/7128995916",
interstitial:"ca-app-pub-9345663212016985/4556829580",
rewarded:"ca-app-pub-9345663212016985/1930666248"
},
AD:{adsEnabled:true,interstitialEvery:3,interstitialMinGapSec:90,firstInterstitialLevel:3}
};
