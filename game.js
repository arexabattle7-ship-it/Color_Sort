(()=>{'use strict';
const C=window.CFG,D=document,R=D.documentElement,$=(s,e=D)=>e.querySelector(s);
const MODES=[['Classic Ball Sort',['Glossy Marbles','Candy Pop']],['Water Sort',['Neon Lab','Fresh Juice']],['Mystery Sort',['Royal Gems','Galaxy Orbs']],['Time Rush',['Arcade Neon','Gold Rush']]];
const SYM='●▲■◆★✚✖♥♣♠☾✿'.split('');
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC={tv:ic('<rect x="2" y="5" width="20" height="13" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),undo:ic('<path d="M9 7L4 12l5 5M4 12h10a6 6 0 010 8"/>'),rs:ic('<path d="M20 12a8 8 0 11-3-6.2M20 4v5h-5"/>'),bulb:ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11z"/>'),tube:ic('<path d="M7 3v14a5 5 0 0010 0V3M4 3h16M12 9v6M9 12h6"/>'),gear:ic('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'),coin:ic('<circle cx="12" cy="12" r="9" fill="#FFC83D" stroke="#C25E00"/><path d="M12 7v10"/>'),back:ic('<path d="M15 5l-7 7 7 7"/>'),gift:ic('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-4 0-5-5-1-5 2 0 1 5 1 5zm0 0c4 0 5-5 1-5-2 0-1 5-1 5z"/>')};
// ---------- save ----------
const DEF=()=>({coins:0,lvl:[1,1,1,1],stars:[{},{},{},{}],own:[[1,0],[1,0],[1,0],[1,0]],skin:[0,0,0,0],set:{snd:1,mus:0,vib:1,cb:0},daily:'',last:0});
let S;try{S=JSON.parse(localStorage.getItem('csm_save_v1'));if(!S||!Array.isArray(S.lvl)||!Array.isArray(S.own)||!S.set)throw 0;S=Object.assign(DEF(),S)}catch(e){S=DEF()}
const save=()=>{try{localStorage.setItem('csm_save_v1',JSON.stringify(S))}catch(e){}};
// ---------- bridge ----------
function ovl(t,sec,rew){return new Promise(res=>{const o=D.createElement('div');o.className='mockad';o.innerHTML=`<h2>${t}</h2><p></p><button class="btn sec">Close</button>`;const p=$('p',o),b=$('button',o);let s=sec,iv;const done=v=>{clearInterval(iv);o.remove();res(v)};b.style.visibility=rew?'visible':'hidden';b.onclick=()=>done(false);const tick=()=>{p.textContent=s>0?(rew?'Reward in ':'Close in ')+s+'s':'';if(s<=0){if(rew)done(true);else b.style.visibility='visible'}s--};iv=setInterval(tick,1000);tick();D.body.append(o)})}
function mock(){const bar=Dgs.createElement('div');bar.className='mockbar';bar.textContent='Test Banner Ad';D.body.append(bar);
return{isNative:false,config:Object.assign({},C.AD),showBanner(){bar.style.display='grid';R.style.setProperty('--ad-h','60px')},hideBanner(){bar.style.display='none';R.style.setProperty('--ad-h','0px')},showInterstitial:()=>ovl('Test Interstitial Ad',2,false).then(()=>{}),showRewarded:()=>ovl('Test Rewarded Ad',3,true),exitApp(){}}}
if(!window.GameBridge)window.GameBridge=mock();
const GB=window.GameBridge,ads=()=>!!GB.config.adsEnabled;
addEventListener('gamebridge:banner',e=>R.style.setProperty('--ad-h',((e.detail&&e.detail.height)||0)+'px'));
// ---------- audio ----------
let AC,paused=false,mi;
const tone=(f,d=.1,t='sine',v=.08,dl=0)=>{if(!S.set.snd||!AC)return;const n=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)};
const SFX={pick:()=>tone(520,.08),drop:()=>tone(330,.12),pour:()=>tone(240,.3,'triangle'),bad:()=>tone(110,.18,'sawtooth'),done:()=>{tone(660,.1);tone(880,.15,'sine',.08,.1)},win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,'sine',.09,i*.12)),coin:()=>tone(1200,.1,'square',.04),tap:()=>tone(420,.05)};
const sfx=k=>SFX[k]();const vib=n=>{if(S.set.vib&&navigator.vibrate)navigator.vibrate(n)};
const music=()=>{clearInterval(mi);if(S.set.mus&&!paused&&AC)mi=setInterval(()=>tone([262,330,392,523,440][Math.random()*5|0],.6,'sine',.03),600)};
addEventListener('pointerdown',()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();music()}catch(e){}}if(AC&&AC.state==='suspended'&&!paused)AC.resume()},{passive:true});
// ---------- generator + solver ----------
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const full=t=>t.length==4&&t.every(x=>x==t[0]);
function mv(t,i,j,w){const a=t[i],b=t[j];if(!a.length||b.length>=4)return 0;const c=a[a.length-1];if(b.length&&b[b.length-1]!=c)return 0;let n=1;if(w)while(n<a.length&&a[a.length-1-n]==c)n++;return Math.min(n,4-b.length)}
function solve(t0,w){let nodes=0;const seen=new Set(),key=t=>t.map(x=>x.map(v=>String.fromCharCode(65+v)).join('')).sort().join('|');
const go=(t,path)=>{if(t.every(x=>!x.length||full(x)))return path;if(++nodes>150000)return null;const k=key(t);if(seen.has(k))return null;seen.add(k);
for(let i=0;i<t.length;i++){if(!t[i].length||full(t[i]))continue;const uni=t[i].every(x=>x==t[i][0]);
for(let j=0;j<t.length;j++){if(i==j)continue;const n=mv(t,i,j,w);if(!n||(uni&&!t[j].length))continue;const u=t.map(x=>x.slice()),m=u[i].splice(-n);u[j].push(...m);const r=go(u,path.concat([[i,j]]));if(r)return r}}return null};
return go(t0.map(x=>x.slice()),[])}
const cache={};
function gen(m,l){const k=m+'_'+l;if(cache[k])return cache[k];const d=C.difficulty(l),n=d.colors;
for(let s=0;;s++){const r=rng(m*100000+l+s*7919),b=[];for(let c=0;c<n;c++)for(let q=0;q<4;q++)b.push(c);
for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
const t=[];for(let i=0;i<n;i++)t.push(b.slice(i*4,i*4+4));for(let e=0;e<d.empty;e++)t.push([]);
if(t.filter(full).length>1)continue;const p=solve(t,m==1);if(p)return cache[k]={t,par:Math.max(1,p.length)}}}
// ---------- ui helpers ----------
let dl=null,G=null,timer=null,scr='home',bannerOn=false,wins=0,lastInter=0,lastRew=0;
const cd=()=>{if(dl){dl.remove();dl=null}};
function dlg(t,btns,x=''){cd();dl=D.createElement('div');dl.className='ov';dl.innerHTML=`<div class="dlg"><h2>${t}</h2>${x}<div class="bt"></div></div>`;btns.forEach(([l,f,c])=>{const b=D.createElement('button');b.className='btn '+(c||'sec');b.innerHTML=l;b.onclick=()=>{sfx('tap');cd();f&&f()};$('.bt',dl).append(b)});$('#root').append(dl);return dl}
function toast(t){const e=D.createElement('div');e.className='toast';e.textContent=t;D.body.append(e);setTimeout(()=>e.remove(),1800)}
const coin=n=>`<span style="display:inline-flex;align-items:center;gap:4px">${IC.coin.replace('<svg','<svg width="22" height="22"')}${n}</span>`;
async function watch(){if(!ads())return false;let ok=false;try{ok=await GB.showRewarded()}catch(e){}if(ok)lastRew=Date.now();else toast('Ad not ready, try again');return ok}
function buy(title,price,fn){const b=[];if(ads())b.push([IC.tv.replace('<svg','<svg width="20" height="20"')+' Watch ad',async()=>{if(await watch())fn()},'ad']);b.push([`Use ${coin(price)}`,()=>{if(S.coins>=price){S.coins-=price;save();fn()}else toast('Not enough coins')},'pri']);b.push(['Cancel',()=>{}]);dlg(title,b)}
function show(n,cls=''){scr=n;$('#app').className=cls}
// ---------- screens ----------
function home(){if(window.TN&&TN.active)TN.quit();clearInterval(timer);G=null;show('home');if(!bannerOn){bannerOn=true;GB.showBanner()}
$('#app').innerHTML=`<div class="top"><button class="ib" id="gear">${IC.gear}</button><div class="pill">${coin(S.coins)}</div><button class="ib" id="gift">${IC.gift}</button></div>
<h1 class="logo">${C.GAME_NAME.toUpperCase().replace(' SORT','<br>SORT')}</h1><button class="btn pri big" id="play">PLAY</button>
<div class="grid">${MODES.map((m,i)=>`<div class="card" data-m="${i}"><div class="pv s${i}${S.skin[i]}">${[0,1,2].map(c=>`<i class="b" style="--c:${C.ITEM_COLORS[c*4]}"></i>`).join('')}</div><b>${m[0]}</b><small>Level ${S.lvl[i]}</small><div class="bar"><i style="width:${Math.min(100,S.lvl[i]/(C.MAX_LEVEL/100))}%"></i></div><button class="sk" data-s="${i}">Skins</button></div>`).join('')}</div>
<p class="cr">Created by ${C.AUTHOR} · v${C.VERSION}</p>`;
$('#gear').onclick=settings;$('#gift').onclick=daily;$('#play').onclick=()=>play(S.last);
$('.grid').onclick=e=>{const s=e.target.closest('[data-s]');if(s)return skins(+s.dataset.s);const c=e.target.closest('.card');if(c)play(+c.dataset.m)};if(window.TN)TN.homeHook()}
function splash(){show('splash');$('#app').innerHTML=`<div style="margin:auto;text-align:center"><div class="pv s00" style="width:120px;margin:0 auto 16px;height:120px;border-radius:20px;align-items:flex-end">${[0,3,7].map((c,i)=>`<i class="b" style="--c:${C.ITEM_COLORS[c]};animation:pop .6s ${i*.2}s both;--bs:30px"></i>`).join('')}</div><h1 class="logo">${C.GAME_NAME.toUpperCase()}</h1></div>`;setTimeout(home,1200)}
function daily(){const t=new Date().toDateString();if(S.daily==t)return toast('Come back tomorrow');const a=C.REWARDS.daily,get=n=>{S.coins+=n;S.daily=t;save();sfx('coin');home();toast('+'+n+' coins')};const b=[['Claim +'+a,()=>get(a),'pri']];if(ads())b.unshift([IC.tv.replace('<svg','<svg width="20" height="20"')+' Watch ad: x3',async()=>{if(await watch())get(a*3)},'ad']);dlg('Daily reward',b)}
function settings(){const row=(k,l)=>`<div class="row">${l}<button class="sw ${S.set[k]?'on':''}" data-k="${k}"></button></div>`;
const d=dlg('Settings',[['Reset progress',()=>dlg('Reset all progress?',[['Yes, reset',()=>{S=DEF();save();home()},'pri'],['Cancel',()=>{}]])],['Privacy Policy',()=>window.open(C.PRIVACY_URL,'_blank')],['Close',()=>{}]],`${row('snd','Sound')}${row('mus','Music')}${row('vib','Vibration')}${row('cb','Color-blind mode')}<small>${C.GAME_NAME} v${C.VERSION}<br>Created by ${C.AUTHOR}</small>`);
d.onclick=e=>{const s=e.target.closest('.sw');if(!s)return;const k=s.dataset.k;S.set[k]=S.set[k]?0:1;s.classList.toggle('on');save();if(k=='mus')music();sfx('tap')}}
function skins(i){const d=dlg('Skins',[['Close',()=>{}]],`<div class="sks">${MODES[i][1].map((n,k)=>`<div class="sk2 s${i}${k}"><div class="pv">${[0,4,8].map(c=>`<i class="b" style="--c:${C.ITEM_COLORS[c]}"></i>`).join('')}</div><b>${n}</b>${S.own[i][k]?`<button class="btn ${S.skin[i]==k?'sec':'pri'} sm" data-k="${k}">${S.skin[i]==k?'Selected':'Select'}</button>`:`<button class="btn pri sm" data-k="${k}">Unlock ${C.PRICES.skin}</button>${ads()?`<button class="btn ad sm" data-k="${k}" data-a="1">${IC.tv.replace('<svg','<svg width="18" height="18"')} Unlock</button>`:''}`}</div>`).join('')}</div>`);
d.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=+b.dataset.k,own=()=>{S.own[i][k]=1;S.skin[i]=k;save();skins(i)};if(S.own[i][k]){S.skin[i]=k;save();skins(i)}else if(b.dataset.a){if(await watch())own()}else if(S.coins>=C.PRICES.skin){S.coins-=C.PRICES.skin;own()}else toast('Not enough coins')}}
// ---------- game ----------
const snap=()=>JSON.stringify({t:G.t,r:G.r});
function play(m,l){S.last=m;save();clearInterval(timer);cd();l=l||S.lvl[m];const g=gen(m,l),n=g.t.length;
G={m,l,t:g.t.map(x=>x.slice()),r:g.t.map(x=>x.map((_,k)=>k==x.length-1)),sel:-1,moves:0,undo:5,hist:[],extra:0,par:g.par,time:45+C.difficulty(l).colors*5,combo:0,lastDone:0,pop:-1,shake:-1,won:false,lost:false,hintP:null};G.t0=G.time;if(window.TN&&TN.active)G.time=G.t0=TN.cur.time;
show('game','s'+m+S.skin[m]);
$('#app').innerHTML=`<div class="top"><button class="ib" id="bk">${IC.back}</button><div class="ttl"><b>Level ${l}</b><small>${MODES[m][0]}</small></div><div class="pill">${coin(S.coins)}</div></div>${m==3||(window.TN&&TN.active)?'<div class="tbar"><i id="tb" style="width:100%"></i></div>':''}<div id="board" class="board" data-w="${m==1?1:0}"></div>
<div class="acts"><button class="ab" id="u">${IC.undo}Undo <span id="uc"></span></button><button class="ab" id="r">${IC.rs}Restart</button><button class="ab" id="h">${IC.bulb}Hint</button><button class="ab" id="x">${IC.tube}+Tube</button></div>`;
$('#bk').onclick=home;$('#u').onclick=undo;$('#r').onclick=()=>play(m,l);$('#h').onclick=hint;$('#x').onclick=extra;
$('#board').onpointerdown=e=>{const t=e.target.closest('.tube');if(t)tap(+t.dataset.i)};
if(m==3||(window.TN&&TN.active))timer=setInterval(()=>{if(paused||G.won||G.lost)return;if(window.TN&&TN.active)G.time=TN.left();else G.time-=.1;$('#tb').style.width=Math.max(0,G.time/G.t0*100)+'%';if(G.time<=0)lose()},100);draw()}
function draw(){const b=$('#board');if(!b)return;const n=G.t.length,per=n>6?Math.ceil(n/2):n,tw=Math.max(34,Math.min(64,Math.floor((innerWidth-28)/per)-12)),bs=tw-14;R.style.setProperty('--bs',bs+'px');
b.innerHTML=G.t.map((t,i)=>`<div class="tube${G.sel==i?' sel':''}${full(t)?' done':''}${G.shake==i?' shake':''}${G.hintP&&G.hintP.includes(i)?' hint':''}" data-i="${i}" style="width:${tw}px">`+t.map((c,k)=>{const top=k==t.length-1,hid=G.m==2&&!G.r[i][k];return`<div class="b${hid?' hid':''}${G.sel==i&&top&&G.m!=1?' up':''}${G.pop==i&&top?' pop':''}" style="--c:${C.ITEM_COLORS[c]}">${hid?'?':S.set.cb?SYM[c]:''}</div>`}).join('')+'</div>').join('');
G.shake=-1;G.pop=-1;$('#uc').textContent='('+G.undo+')'}
function tap(i){if(G.won||G.lost||paused)return;G.hintP=null;
if(G.sel<0){if(!G.t[i].length){G.shake=i;sfx('bad')}else{G.sel=i;sfx('pick');vib(10)}return draw()}
if(G.sel==i){G.sel=-1;sfx('drop');return draw()}
const w=G.m==1,n=mv(G.t,G.sel,i,w);if(!n){G.shake=i;G.sel=-1;sfx('bad');return draw()}
G.hist.push(snap());const m=G.t[G.sel].splice(-n),rv=G.r[G.sel].splice(-n);G.t[i].push(...m);G.r[i].push(...rv);[G.sel,i].forEach(x=>{const a=G.r[x];if(a.length)a[a.length-1]=true});
G.moves++;G.pop=i;G.sel=-1;sfx(w?'pour':'drop');vib(15);
if(full(G.t[i])){sfx('done');if(G.m==3){G.time+=3;G.combo=Date.now()-G.lastDone<5000?G.combo+1:1;G.lastDone=Date.now();if(G.combo>1)toast('Combo x'+G.combo+'!')}}
draw();check()}
function canMove(){const t=G.t,w=G.m==1;for(let i=0;i<t.length;i++){if(!t[i].length||full(t[i]))continue;const u=t[i].every(x=>x==t[i][0]);for(let j=0;j<t.length;j++)if(i!=j&&mv(t,i,j,w)&&!(u&&!t[j].length))return true}return false}
function check(){if(G.t.every(x=>!x.length||full(x)))return win();if(!canMove())dlg('No moves left!',[['Undo',undo,'pri'],['+Tube',extra],['Restart',()=>play(G.m,G.l)]])}
function undo(){if(G.won||G.lost)return;if(!G.hist.length)return toast('Nothing to undo');if(G.undo<=0)return buy('Out of undos: +5',C.PRICES.undo,()=>{G.undo+=5;draw()});const s=JSON.parse(G.hist.pop());G.t=s.t;G.r=s.r;G.undo--;G.sel=-1;G.moves=Math.max(0,G.moves-1);draw()}
function extra(){if(G.won||G.lost)return;if(window.TN&&TN.active)return toast('Not allowed in tournament');if(G.extra)return toast('Already used this level');buy('Add one empty tube',C.PRICES.tube,()=>{G.t.push([]);G.r.push([]);G.extra=1;draw()})}
function hint(){if(G.won||G.lost)return;if(window.TN&&TN.active)return toast('Not allowed in tournament');buy('Show a hint',C.PRICES.hint,()=>{const p=solve(G.t,G.m==1);if(p&&p.length){G.hintP=p[0];G.sel=-1;draw()}else toast('No hint available')})}
function lose(){G.lost=true;clearInterval(timer);if(window.TN&&TN.active)return TN.done(G,true);const b=[['Retry',()=>play(G.m,G.l),'pri']];if(ads())b.unshift([IC.tv.replace('<svg','<svg width="20" height="20"')+' Watch ad: +15 s',async()=>{if(await watch()){G.time+=15;G.lost=false;play2()}else lose2()},'ad']);dlg("Time's up!",b)}
function lose2(){G.lost=true;lose()}
function play2(){const g=G;play(g.m,g.l);G.t=g.t;G.r=g.r;G.moves=g.moves;G.hist=g.hist;G.undo=g.undo;G.extra=g.extra;G.time=g.time;draw()}
function win(){G.won=true;clearInterval(timer);if(window.TN&&TN.active)return TN.done(G,false);let st;if(G.m==3)st=G.time>G.t0*.5?3:G.time>G.t0*.2?2:1;else{const q=G.moves/G.par;st=q<=1.3?3:q<=1.8?2:1}
const pr=S.stars[G.m][G.l]||0;S.stars[G.m][G.l]=Math.max(pr,st);const earn=C.REWARDS.win+C.REWARDS.star*st;S.coins+=earn;if(S.lvl[G.m]==G.l)S.lvl[G.m]++;wins++;save();sfx('win');vib([30,40,30]);
for(let i=0;i<40;i++){const c=D.createElement('i');c.className='cf';c.style.cssText=`left:${Math.random()*100}vw;background:${C.ITEM_COLORS[i%12]};animation-delay:${Math.random()*.6}s`;D.body.append(c);setTimeout(()=>c.remove(),3200)}
const m=G.m,l=G.l,b=[['NEXT',next,'pri']];if(ads())b.push([IC.tv.replace('<svg','<svg width="20" height="20"')+' Watch ad: x2 coins',async()=>{if(await watch()){S.coins+=earn;save();toast('+'+earn+' coins');win2(st,earn,true)}else win2(st,earn,false)},'ad']);b.push(['Replay',()=>play(m,l)]);
const d=dlg('LEVEL COMPLETE!',b,`<div class="stars">${[1,2,3].map(k=>`<span class="${k<=st?'on':''}" style="animation-delay:${k*.25}s">★</span>`).join('')}</div><div>+<b id="ce">0</b> coins</div>`);let c=0;const iv=setInterval(()=>{c=Math.min(earn,c+1);const e=$('#ce');if(e)e.textContent=c;if(c>=earn)clearInterval(iv);else sfx('coin')},60)}
function win2(st,earn,done){const m=G.m,l=G.l;dlg(done?'Coins doubled!':'Level complete',[['NEXT',next,'pri'],['Replay',()=>play(m,l)]],`<div>+${done?earn*2:earn} coins total</div>`)}
async function next(){const m=G.m,l=G.l,c=GB.config,now=Date.now();
if(ads()&&l+1>=c.firstInterstitialLevel&&wins%c.interstitialEvery==0&&now-lastInter>c.interstitialMinGapSec*1000&&now-lastRew>5000){try{await GB.showInterstitial()}catch(e){}lastInter=Date.now()}
play(m,l+1)}
// ---------- lifecycle ----------
function pause(v){paused=v;if(AC)v?AC.suspend():AC.resume();music()}
addEventListener('gamebridge:pause',()=>pause(true));addEventListener('gamebridge:resume',()=>pause(false));D.addEventListener('visibilitychange',()=>pause(D.hidden));
addEventListener('gamebridge:back',()=>{if(dl)return cd();if(scr=='game')return home();if(scr=='home')dlg('Exit game?',[['Yes',()=>GB.exitApp(),'pri'],['No',()=>{}]])});
D.addEventListener('contextmenu',e=>e.preventDefault());
window.CSM={get S(){return S},save,dlg,toast,coin,home,play,$};
splash();
})();
