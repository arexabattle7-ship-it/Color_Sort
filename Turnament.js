(()=>{'use strict';
// Tournament, wallet (coins), profile and admin panel. Coins only, everything stays on this phone.
const K='csm_tn_v1',D=document,$=(s,e=D)=>e.querySelector(s);
const X=()=>window.CSM;
const DEF=()=>({name:'Player',photo:'',pass:'',admin:(window.CFG&&CFG.ADMIN_PASS)||'admin123',list:[],hist:[],profit:0,seq:1});
let T;try{T=Object.assign(DEF(),JSON.parse(localStorage.getItem(K))||{})}catch(e){T=DEF()}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(T))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=(id,d,min=0)=>{const v=parseInt($(id,d).value,10);return isNaN(v)||v<min?null:v};
const log=(t,a)=>{T.hist.unshift({t,a,d:new Date().toLocaleDateString()});T.hist=T.hist.slice(0,40);sv()};
const add=(n,t)=>{X().S.coins+=n;X().save();log(t,n)};
const av=()=>T.photo?`<img class="av" src="${T.photo}" alt="">`:`<span class="av">${esc((T.name||'P')[0].toUpperCase())}</span>`;
const row=(l,v)=>`<div class="tr"><span>${l}</span><b>${v}</b></div>`;

const TN=window.TN={active:false,cur:null,t0:0,
homeHook(){const p=$('#play');if(!p||$('#tnrow'))return;
T.list.filter(t=>t.st=='live'&&t!==TN.cur).forEach(t=>{add(t.fee*2,'Refund: '+t.name);t.st='open'});sv();
const r=D.createElement('div');r.id='tnrow';r.className='tnrow';
r.innerHTML=`<button class="btn pri sm" data-a="t">Tournament</button><button class="btn sec sm" data-a="w">Wallet</button><button class="btn sec sm" data-a="p">${av()}Profile</button><button class="btn sec sm" data-a="a">Admin</button>`;
p.after(r);r.onclick=e=>{const b=e.target.closest('[data-a]');if(b)({t:lobby,w:wallet,p:profile,a:admin})[b.dataset.a]()}},
left(){return TN.cur?Math.max(0,TN.cur.time-(Date.now()-TN.t0)/1000):0},
done(G,fail){const t=TN.cur;TN.active=false;t.res[t.slot]=fail?null:(Date.now()-TN.t0)/1000;after(t)},
quit(){const t=TN.cur;TN.active=false;if(!t)return;t.res[t.slot]=null;setTimeout(()=>after(t),0)}};

function after(t){if(t.slot==0)ready(1);else finish(t)}
function ready(s){const t=TN.cur;X().dlg(esc(t.p[s])+', get ready',[['Start',()=>{t.slot=s;TN.active=true;TN.t0=Date.now();X().play(0,t.level)},'pri']],`<p>Same puzzle for both players.<br>Time limit: ${t.time}s. Fastest finish wins ${t.prize} coins.</p>`)}
function finish(t){const[a,b]=t.res;let w=-1;
if(a==null&&b==null)add(t.fee*2,'Refund (draw): '+t.name);
else{w=(b==null||(a!=null&&a<=b))?0:1;add(t.prize,'Prize: '+t.name);T.profit+=t.fee*2-t.prize}
t.st='done';t.out={w,n:t.p,tm:t.res};TN.cur=null;sv();
const f=v=>v==null?'Not finished':v.toFixed(1)+'s';
X().dlg(w<0?'Draw - coins refunded':esc(t.p[w])+' wins!',[['Home',()=>X().home(),'pri']],row(esc(t.p[0]),f(a))+row(esc(t.p[1]),f(b))+(w<0?'':`<p>Prize: ${t.prize} coins</p>`))}

// ---- lobby ----
function lobby(){const o=T.list.filter(t=>t.st=='open');
const d=X().dlg('Tournaments',[['Close',()=>{}]],o.length?o.map(t=>`<div class="tc"><b>${esc(t.name)}</b><small>1v1 · Entry ${t.fee} each · Prize ${t.prize} · ${t.time}s</small><button class="btn pri sm" data-j="${t.id}">Join</button></div>`).join(''):'<p>No open tournaments right now.</p>');
d.onclick=e=>{const b=e.target.closest('[data-j]');if(b)join(+b.dataset.j)}}
function join(id){const t=T.list.find(x=>x.id==id);if(!t||t.st!='open')return;
const d=X().dlg(esc(t.name),[['Pay & start',()=>{const g=($('#p2',d).value.trim()||'Player 2').slice(0,14);
if(X().S.coins<t.fee*2){X().toast('Need '+t.fee*2+' coins');return}
add(-t.fee*2,'Entry: '+t.name);t.st='live';t.p=[T.name,g];t.res=[null,null];sv();TN.cur=t;ready(0)},'pri'],['Cancel',()=>{}]],
`<p>${esc(T.name)} vs</p><input id="p2" class="in" maxlength="14" placeholder="Player 2 name"><small>Both players pay ${t.fee} coins (${t.fee*2} total). Same puzzle, first to finish wins ${t.prize} coins.</small>`)}

// ---- wallet ----
function wallet(){const x=X();x.dlg('Wallet',[['Close',()=>{}]],`<div class="wb">${x.coin(x.S.coins)}</div>`+(T.hist.length?T.hist.slice(0,12).map(h=>`<div class="tr"><span>${esc(h.t)}<small> ${h.d}</small></span><b class="${h.a<0?'neg':'pos'}">${h.a>0?'+':''}${h.a}</b></div>`).join(''):'<p>No transactions yet.</p>'))}

// ---- profile ----
function profile(){let ph=T.photo;const x=X();
const d=x.dlg('Profile',[['Save',()=>{const nm=$('#pn',d).value.trim()||'Player',cp=$('#pc',d).value,np=$('#pw',d).value;
if(T.pass&&cp!==T.pass){x.toast('Wrong current password');return profile()}
if(np&&np.length<4){x.toast('Password needs 4+ characters');return profile()}
T.name=nm.slice(0,14);T.photo=ph;if(np)T.pass=np;sv();x.toast('Saved');x.home()},'pri'],['Cancel',()=>{}]],
`<div style="text-align:center"><div id="pv">${av()}</div><button class="btn sec sm" id="pb">Change photo</button><input id="pf" type="file" accept="image/*" hidden></div><input id="pn" class="in" maxlength="14" value="${esc(T.name)}" placeholder="Name">${T.pass?'<input id="pc" type="password" class="in" placeholder="Current password">':'<input id="pc" type="hidden">'}<input id="pw" type="password" class="in" placeholder="New password">`);
$('#pb',d).onclick=()=>$('#pf',d).click();
$('#pf',d).onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const c=D.createElement('canvas');c.width=c.height=128;const s=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,128,128);ph=c.toDataURL('image/jpeg',.8);$('#pv',d).innerHTML=`<img class="av" src="${ph}" alt="">`};i.src=r.result};r.readAsDataURL(f)}}

// ---- admin ----
function admin(){const x=X(),d=x.dlg('Admin login',[['Login',()=>{if($('#ap',d).value===T.admin)panel();else x.toast('Wrong password')},'pri'],['Cancel',()=>{}]],'<input id="ap" type="password" class="in" placeholder="Admin password">')}
function panel(){const o=T.list;X().dlg('Admin panel',[['Create tournament',create,'pri'],['Tournaments',manage],['Change admin password',apass],['Close',()=>{}]],row('Total profit',T.profit+' coins')+row('Open',o.filter(t=>t.st=='open').length)+row('Completed',o.filter(t=>t.st=='done').length))}
function create(){const x=X(),d=x.dlg('New tournament',[['Create',()=>{
const nm=$('#tn',d).value.trim()||'Tournament',fee=num('#tf',d),pz=num('#tp',d),tm=num('#tt',d,10),lv=num('#tl',d,1);
if(fee==null||pz==null||tm==null||lv==null){x.toast('Fill all fields');return create()}
if(pz>fee*2){x.toast('Prize can be at most '+fee*2);return create()}
T.list.push({id:T.seq++,name:nm.slice(0,24),fee,prize:pz,time:tm,level:lv,st:'open'});sv();x.toast('Tournament created');panel()},'pri'],['Back',panel]],
`<input id="tn" class="in" placeholder="Tournament name"><input id="tf" class="in" type="number" inputmode="numeric" placeholder="Entry fee per player (coins)"><input id="tp" class="in" type="number" inputmode="numeric" placeholder="Winner prize (coins)"><input id="tt" class="in" type="number" inputmode="numeric" placeholder="Play time (seconds)" value="60"><input id="tl" class="in" type="number" inputmode="numeric" placeholder="Puzzle level" value="10"><small>Profit = 2 x entry fee - prize</small>`)}
function manage(){const d=X().dlg('Tournaments',[['Back',panel]],T.list.length?T.list.map(t=>`<div class="tc"><b>${esc(t.name)}</b><small>${t.st} · fee ${t.fee} · prize ${t.prize} · ${t.time}s · level ${t.level}${t.out?'<br>'+(t.out.w<0?'Draw':esc(t.out.n[t.out.w])+' won'):''}</small>${t.st=='open'?`<button class="btn sec sm" data-x="${t.id}">Delete</button>`:''}</div>`).join(''):'<p>Nothing yet.</p>');
d.onclick=e=>{const b=e.target.closest('[data-x]');if(b){T.list=T.list.filter(t=>t.id!=b.dataset.x);sv();manage()}}}
function apass(){const x=X(),d=x.dlg('Admin password',[['Save',()=>{const v=$('#np',d).value;if(v.length<4){x.toast('4+ characters');return apass()}T.admin=v;sv();x.toast('Updated');panel()},'pri'],['Back',panel]],'<input id="np" type="password" class="in" placeholder="New admin password">')}
})();
