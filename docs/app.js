{
/* the same code runs as its own website or as a Claude artifact */
const IN_CLAUDE=!!window.claude?.use,APP=IN_CLAUDE?'https://claude.ai/artifact/KHiRY6E6BQwjyYyNudMaaa':location.origin+location.pathname;
document.querySelectorAll(IN_CLAUDE?'[data-web]':'[data-claude]').forEach(e=>e.remove());
if(!IN_CLAUDE&&'serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
if(!IN_CLAUDE)navigator.storage?.persist?.().catch(()=>{});
/* A home screen app can stay open for days on old code, so look for a newer version whenever it comes to the front. Change VERSION here and in version.json and index.html together. */
const VERSION=8;
async function newer(){
  if(IN_CLAUDE||document.hidden)return;
  try{const v=(await(await fetch('version.json',{cache:'no-store'})).json()).v;if(v>VERSION&&sessionStorage.getItem('got')!==String(v)&&!S.active&&$('pop').hidden&&$('see').hidden){sessionStorage.setItem('got',v);location.reload()}}catch{}
}
document.addEventListener('visibilitychange',newer);
const WALKS=[{"id":"f","name":"The Way of St Francis","where":"Italy","line":"Florence to Rome, through the hills of Tuscany and Umbria","hero":"photos/24.webp","x":543,"y":372,"w":2048,"h":2816,"u":0.11181,"end":"St Peter’s Square","big":["Florence","Assisi","St Peter's Square","La Verna","Gubbio","Spoleto","Rieti","Sansepolcro"],"first":"Your first one starts at the Basilica of Santa Croce in Florence.","stages":[["Florence","Pontassieve",18.778,231],["Pontassieve","Consuma",17.676,312],["Consuma","Stia",17.533,322],["Stia","Camaldoli",16.768,325],["Camaldoli","Badia Prataglia",8.085,184],["Badia Prataglia","La Verna",17.683,371],["La Verna","Pieve Santo Stefano",14.735,208],["Pieve Santo Stefano","Sansepolcro",35.487,671],["Sansepolcro","Citerna",12.124,117],["Citerna","Città di Castello",20.013,329],["Città di Castello","Pietralunga",29.5,450],["Pietralunga","Gubbio",26.297,388],["Gubbio","Valfabbrica",37.963,626],["Valfabbrica","Assisi",13.479,250],["Assisi","Foligno",19.443,236],["Foligno","Trevi",12.471,153],["Trevi","Poreta",12.149,202],["Poreta","Spoleto",15.681,228],["Spoleto","Ceselli",16.24,359],["Ceselli","Arrone",14.58,208],["Arrone","Piediluco",12.994,179],["Piediluco","Poggio Bustone",21.987,341],["Poggio Bustone","Rieti",17.821,292],["Rieti","Poggio San Lorenzo",21.675,297],["Poggio San Lorenzo","Ponticelli",20.447,340],["Ponticelli","Monterotondo",29.501,387],["Monterotondo","Monte Sacro",17.972,143],["Monte Sacro","St Peter's Square",15.363,184]],"up":[217,1164,429,869,497,1167,280,1470,202,699,870,659,1045,568,313,298,590,631,743,420,415,1162,448,470,535,454,227,133]},{"id":"w","name":"West Highland Way","where":"Scotland","line":"Milngavie to Fort William, past Loch Lomond and Glen Coe","hero":"photos/buach3.webp","end":"Fort William","big":["Milngavie","Fort William","Rowardennan","Tyndrum","Kingshouse","Kinlochleven"],"first":"Your first one starts at the obelisk in Milngavie.","x":494,"y":312,"w":2048,"h":2048,"u":0.0846,"stages":[["Milngavie","Drymen",19.303,201],["Drymen","Rowardennan",23.628,392],["Rowardennan","Inverarnan",22.11,326],["Inverarnan","Tyndrum",19.402,326],["Tyndrum","Inveroran",14.273,162],["Inveroran","Kingshouse",15.596,112],["Kingshouse","Kinlochleven",14.356,240],["Kinlochleven","Fort William",24.654,334]],"up":[144,415,322,391,254,292,334,494]},{"id":"l","name":"Lofoten Long Crossing","where":"Norway","line":"Delp to Å, across the Lofoten Islands above the Arctic Circle","hero":"photos/fred0.webp","end":"Å","big":["Delp","Svolvær","Leknes","Nusfjord","Ramberg","Å"],"first":"Your first one starts at Delp, in the north.","x":547,"y":241,"w":2048,"h":1792,"u":0.05702,"stages":[["Delp","Sandsletta",12.328,244],["Sandsletta","Svolvær",12.919,274],["Svolvær","Kleppstad",16.145,315],["Vikjorda","Store Krenggårsvatnet",19.266,431,"bus"],["Store Krenggårsvatnet","Leknes",11.222,197],["Napp","Nusfjord",16.865,326,"bus"],["Nusfjord","Ramberg",16.133,203],["Ramberg","Selfjord",20.759,315],["Selfjord","Kjerkfjorden",8.228,200],["Forsfjorden","Ågvatnet",14.292,391,"boat"],["Ågvatnet","Å",5.939,163]],"up":[742,588,405,1143,133,522,164,649,551,977,87]},{"id":"o","name":"The Orient Express","where":"Paris to Istanbul","line":"The famous old railway across Europe, where each kilometre you walk counts for about 19 on the train","hero":"photos/oe_hagia.webp","x":32.17777777777778,"y":19.614202882018596,"n":64,"w":1340,"h":1720,"u":1.7144,"v":0.08882,"kx":9,"real":19.302,"end":"Istanbul","big":["Paris","Strasbourg","Munich","Vienna","Budapest","Belgrade","Sofia","Istanbul"],"first":"Your train is waiting at the Gare de l’Est in Paris.","stages":[["Paris","Châlons-en-Champagne",8.793,128],["Châlons-en-Champagne","Nancy",9.147,130],["Nancy","Strasbourg",7.591,123],["Strasbourg","Stuttgart",8.067,130],["Stuttgart","Ulm",4.53,61],["Ulm","Munich",7.484,106],["Munich","Salzburg",7.503,102],["Salzburg","Linz",6.293,86],["Linz","Vienna",9.08,121],["Vienna","Győr",6.23,90],["Győr","Budapest",6.812,97],["Budapest","Subotica",9.245,130],["Subotica","Novi Sad",5.043,76],["Novi Sad","Belgrade",4.008,63],["Belgrade","Niš",12.24,205],["Niš","Sofia",8.107,118],["Sofia","Plovdiv",7.838,113],["Plovdiv","Edirne",9.35,132],["Edirne","Çorlu",7.398,103],["Çorlu","Istanbul",7.241,99]],"up":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{"back":[-1664,-691.2,5120,5120],"id":"b","name":"Beara-Breifne Way","where":"Ireland","line":"Dursey to Blacklion, nearly the whole length of Ireland on the trail of O’Sullivan Beare","hero":"photos/bb_gougane.webp","end":"Blacklion","big":["Dursey","Glengarriff","Millstreet","Tipperary","Portumna","Ballinasloe","Castlerea","Drumshanbo","Blacklion"],"first":"Your first one starts beside the cable car to Dursey Island.","x":482.5,"y":326.7,"w":1920,"h":3712,"u":0.092,"stages":[["Dursey","Allihies",10.564,94],["Allihies","Castletownbere",14.549,124],["Castletownbere","Adrigole",23.159,208],["Adrigole","Glengarriff",15.571,135],["Glengarriff","Kealkill",16.367,37],["Kealkill","Gougane Barra",16.512,137],["Gougane Barra","Ballingeary",11.994,105],["Ballingeary","Ballyvourney",18.239,156],["Ballyvourney","Millstreet",23.389,179],["Millstreet","Newmarket",31.2,36],["Newmarket","John’s Bridge",9.0,14],["John’s Bridge","Liscarroll",6.705,42],["Liscarroll","Kilfinane",42.359,300],["Kilfinane","Galbally",16.23,119],["Galbally","Tipperary",20.204,158],["Tipperary","Milestone",35.247,290],["Milestone","Toomevara",30.53,64],["Toomevara","Cloughjordan",12.236,28],["Cloughjordan","Portumna",35.265,79],["Portumna","Clonfert",24.834,191],["Clonfert","Ballinasloe",19.455,125],["Ballinasloe","Aughrim",13.139,98],["Aughrim","Ballygar",41.68,326],["Ballygar","Ballymoe",38.256,307],["Ballymoe","Castlerea",15.77,128],["Castlerea","Loughglynn",11.167,22],["Loughglynn","Ballinafad",48.713,123],["Ballinafad","Keadue",31.493,265],["Keadue","Drumshanbo",13.987,121],["Drumshanbo","Leitrim village",9.172,72],["Leitrim village","Drumshanbo",9.172,73],["Drumshanbo","Dowra",16.666,123],["Dowra","Blacklion",21.804,182]],"up":[210,433,602,445,128,571,183,320,507,139,40,89,551,235,246,462,318,0,54,24,0,37,53,169,30,27,222,379,207,11,28,87,223]}];
const $=i=>document.getElementById(i),fmt=n=>Math.round(n).toLocaleString('en-IE'),km=n=>n.toFixed(n<100?1:0)+' km';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- route: filled by openWalk ---------- */
let R=null,P=[],CUM=[],ST=[],TOTAL=0,SP=[],XY=[],BRK=new Set();
const rad=Math.PI/180,hav=(a,b)=>{const p=Math.sin((b[0]-a[0])*rad/2),q=Math.sin((b[1]-a[1])*rad/2);return 12742.0176*Math.asin(Math.sqrt(p*p+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*q*q))};
const stagesOf=w=>{let d=0;return w.stages.map(([from,to,len,c,hop])=>{const s={from,to,len,hop,a:d,b:d+len};d+=len;return s})};
const unpack=(w,s)=>{P=[];let i=0,a=[0,0,0];while(i<s.length){for(let k=0;k<3;k++){let r=0,h=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<h;h+=5}while(b>=32);a[k]+=r&1?~(r>>1):r>>1}P.push([a[0]/1e5,a[1]/1e5,a[2]])}
  CUM=new Float64Array(P.length);ST=stagesOf(w);BRK=new Set();let n=0;w.stages.forEach(([,,len,c],j)=>{const raw=[0];for(let k=1;k<c;k++)raw.push(raw[k-1]+hav(P[n+k-1],P[n+k]));const f=len/raw[c-1];raw.forEach((v,k)=>CUM[n+k]=ST[j].a+v*f);ST[j].i0=n;ST[j].i1=n+c-1;if(ST[j].hop)BRK.add(n);n+=c});TOTAL=ST.at(-1).b};
const at=d=>{d=Math.max(0,Math.min(TOTAL,d));let lo=0,hi=P.length-1;while(hi-lo>1){const m=(lo+hi)>>1;CUM[m]<=d?lo=m:hi=m}const w=CUM[hi]-CUM[lo],t=w?(d-CUM[lo])/w:0;return{lat:P[lo][0]+t*(P[hi][0]-P[lo][0]),lon:P[lo][1]+t*(P[hi][1]-P[lo][1]),ele:P[lo][2]+t*(P[hi][2]-P[lo][2]),i:lo}};
const stageAt=d=>ST.find(s=>d<s.b)||ST.at(-1);
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- state ---------- */
const S={stride:75,active:null,last:'',cur:'f',walks:[]};
const rid=w=>w.r||'f',mine=()=>S.walks.filter(w=>rid(w)===S.cur),on=()=>S.active&&(S.active.r||'f')===S.cur;
let ready=false,db=null,base='';const LS='stfrancis-v1';
const local=()=>{try{return JSON.parse(localStorage.getItem(LS)||'null')}catch{return null}};
let dirty=false,uid='';const mirror=()=>{try{localStorage.setItem(LS,JSON.stringify({...S,dirty,uid}))}catch{}};
const SAVED='Your walks are saved privately to your account.',HERE='Your walks are being saved on this device only.';
const say=t=>{$('msg').hidden=!t;$('msg').textContent=t||''};
let q=Promise.resolve();
const put=(id,v)=>{mirror();if(!db)return;const c=v&&JSON.parse(JSON.stringify(v));q=q.then(()=>c?db.doc(base+id).set(c):db.doc(base+id).delete()).then(()=>{if(!dirty)$('store').textContent=SAVED}).catch(()=>{dirty=true;mirror();$('store').textContent=HERE})};
const saveMain=()=>put('main',{stride:S.stride,active:S.active,last:S.last,cur:S.cur});
const live=()=>on()?S.active.live||0:0,steps=()=>mine().reduce((s,w)=>s+w.steps,0)+live();
const distOf=id=>S.walks.reduce((s,w)=>s+(rid(w)===id?w.steps*w.stride/1e5:0),0)+(S.active&&(S.active.r||'f')===id?(S.active.live||0)*S.stride/1e5:0),dist=()=>Math.min(TOTAL,distOf(S.cur));
const secs=w=>Math.max(0,Math.floor((w.end-w.t)/1e3)),z2=n=>String(n).padStart(2,'0'),hms=s=>Math.floor(s/3600)+':'+z2(Math.floor(s/60)%60)+':'+z2(s%60);
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const num=t=>{t=String(t).trim().replace(/[\s\u00a0\u202f'’]/g,'').replace(/[.,](?=\d{3}(\D|$))/g,'');const m=t.match(/^\d+([.,]\d+)?$/);return m?Math.round(parseFloat(t.replace(',','.'))):NaN};
/* ---------- Catriona: name, sayings, the little walker ---------- */
const NAME='Catriona';
const pickOne=(l,n)=>l[Math.abs(n)%l.length];
const DONE=['Boots off, '+NAME+'.','Nice walking, '+NAME+'.','Kettle on, '+NAME+'.','Another one in the bag, '+NAME+'.','Your feet have earned a sit down, '+NAME+'.'];
/* side view, facing right; feet stand at y=100 */
const walker=f=>{const a=f?22:-22;return '<g stroke-linecap="round" stroke-linejoin="round">'+
 '<g class="leg1" transform="rotate('+-a+' 38 62)"><path d="M38 62V92" stroke="#1c2448" stroke-width="9"/><path d="M36 95h10" stroke="#5a2f1c" stroke-width="8"/></g>'+
 '<g class="leg2" transform="rotate('+a+' 38 62)"><path d="M38 62V92" stroke="#2b3670" stroke-width="9"/><path d="M36 95h10" stroke="#7a4227" stroke-width="8"/></g>'+
 '<rect x="13" y="33" width="19" height="29" rx="7" fill="#7b2d6b"/><rect x="12" y="25" width="21" height="9" rx="4.5" fill="#f4e3c8"/><path d="M16 47h13" stroke="#f4e3c8" stroke-width="2.5"/>'+
 '<path d="M28 40c0-8 5-11 11-11s11 4 11 12v23H28z" fill="#1291a0"/><path d="M28 58h22" stroke="#0c6d79" stroke-width="2.5"/>'+
 '<g class="arm" transform="rotate('+(f?-14:14)+' 40 38)"><path d="M40 38l8 13 9-3" fill="none" stroke="#0c6d79" stroke-width="7"/><circle cx="59" cy="47" r="3.6" fill="#f0c3a0"/><path d="M59 40l6 58" stroke="#8a6a4a" stroke-width="2.6"/></g>'+
 '<path d="M30 29h19" stroke="#ffcf33" stroke-width="6"/><circle cx="41" cy="18" r="10.5" fill="#f0c3a0"/><circle cx="46.5" cy="18.6" r="1.5" fill="#2a1d15"/><circle cx="43" cy="22.300" r="2.200" fill="#e58f7c" opacity=".7"/><path d="M47 24q1.500 .9 3-.6" stroke="#a8543c" stroke-width="1.3" fill="none"/>'+
 '<path d="M29.500 12c0-8 5-12 11.500-12s11.500 4 11.500 12z" fill="#d7263d"/><path d="M30 12.500h22" stroke="#ffe9d6" stroke-width="4.500"/><circle cx="40" cy="-1.500" r="4.600" fill="#ffcf33"/></g>'};
const SPR=[0,1].map(f=>{const i=new Image();i.onload=()=>drawMap();i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 80 112" width="160" height="224">'+walker(f)+'</svg>');return i});
/* ---------- home scene: the sky follows the clock ---------- */
function scene(){
  const now=new Date(),h=now.getHours(),m=now.getMonth(),dd=now.getDate(),T=h<5||h>=21?'night':h<8?'dawn':h<17?'day':'dusk';
  const snow=m===11&&dd>14||m===0&&dd<7;
  const C={night:['#0b1140','#2b3a86','#26356f','#1b2857','#111b40','#f7f3d8'],dawn:['#ffd3b0','#fff0df','#b9a5c9','#8d86b5','#566196','#ff9a62'],day:['#7cc4ee','#dff2fb','#9ccf9f','#66ad78','#33805c','#ffd84a'],dusk:['#2f2a72','#f2876a','#7b4f8d','#573d7d','#35295e','#ffb35c']}[T];
  const left=WALKS.map(w=>{const t=stagesOf(w).at(-1).b;return[ENDS[w.id],Math.max(0,t-distOf(w.id))]});
  const arm=(y,flip,t)=>{const d=t[1]<.5?'done':Math.round(t[1])+' km';return '<path d="M'+(flip?'418 '+y+'h152v26H418l-14-13z':'412 '+y+'h152l14 13-14 13H412z')+'" fill="#fff" stroke="#3a2a1c" stroke-width="3" stroke-linejoin="round"/><text x="'+(flip?492:488)+'" y="'+(y+18)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#2a1d15">'+t[0]+' '+d+'</text>'};
  let s='<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+C[0]+'"/><stop offset=".8" stop-color="'+C[1]+'"/></linearGradient></defs><rect width="800" height="420" fill="url(#sky)"/>';
  if(T==='night')s+=Array.from({length:42},(_,i)=>'<circle cx="'+(i*193%800)+'" cy="'+(i*71%230)+'" r="'+(i%4?1.3:2.1)+'" fill="#fff" opacity="'+(.45+i%5*.12)+'"/>').join('');
  s+=T==='night'?'<path d="M536 132a30 30 0 1 0 30 40a24 24 0 0 1-30-40z" fill="'+C[5]+'"/>':'<circle cx="'+({dawn:240,day:545,dusk:560}[T])+'" cy="'+({dawn:262,day:172,dusk:262}[T])+'" r="34" fill="'+C[5]+'"/>';
  if(T==='day'||T==='dawn')s+='<g class="cloud" fill="#fff" opacity=".85"><path d="M150 214h92a17 17 0 0 0-8-32 28 28 0 0 0-52-6 20 20 0 0 0-32 14 13 13 0 0 0 0 24z"/><path d="M640 236h62a12 12 0 0 0-5-23 20 20 0 0 0-37-3 14 14 0 0 0-20 26z"/></g>';
  s+='<path d="M0 306L70 250l44 30 70-76 62 66 48-34 60 56 76-92 70 78 50-42 72 62 60-46 118 70v110H0z" fill="'+C[2]+'"/><path d="M430 200l24 27-16 3-8-7-10 9-10-6z" fill="#fff" opacity=".9"/>'+
     '<path d="M0 334q90-52 190-22t210-4 200-6 200 14v104H0z" fill="'+C[3]+'"/><path d="M0 378q130-34 290-16t290-6 220 4v60H0z" fill="'+C[4]+'"/><path d="M0 408q140-26 300-20t290-10 210 2" fill="none" stroke="#f1dfc0" stroke-width="11" opacity=".9"/>'+
     '<path d="M490 178V376" stroke="#5a3d26" stroke-width="9" stroke-linecap="round"/>'+arm(252,0,left[0])+arm(286,1,left[1])+arm(320,0,left[2])+arm(218,1,left[3])+arm(184,0,left[4])+
     '<g transform="translate(262 276) scale(1.12)"><g class="bob go2">'+walker(1)+'</g></g>';
  if(snow)s+=Array.from({length:34},(_,i)=>'<circle class="flake" style="animation-delay:-'+(i*.73%9).toFixed(2)+'s;animation-duration:'+(7+i%5)+'s" cx="'+(i*127%800)+'" cy="-8" r="'+(2+i%3)+'" fill="#fff" opacity=".55"/>').join('');
  $('scene').innerHTML=s+'</svg>';$('hero').dataset.t=T;
  $('hi').textContent=(h<5?'Still up':h<12?'Good morning':h<17?'Good afternoon':'Good evening')+', '+NAME;
}
/* ---------- numbers behind the fun ---------- */
/* where each walk ends, as written on the signpost */
const ENDS={f:'Rome',w:'Fort William',l:'Å',o:'Istanbul',b:'Blacklion'};
const INK={b:'light-dark(#1f6b2e,#9be3a0)',o:'light-dark(#1d3f8f,#a9c4ff)',f:'light-dark(#a3243b,#ff9aa8)',w:'light-dark(#6a2c91,#d9a8ff)',l:'light-dark(#0b6477,#7fdcec)'};
const started=()=>S.walks.filter(w=>w.steps>0);
function stamps(id){
  const w=WALKS.find(q=>q.id===id),l=started().filter(x=>rid(x)===id).sort((a,b)=>a.end-b.end);let c=0,i=0;
  return stagesOf(w).map((s,n)=>{while(i<l.length&&c<s.b-1e-6){c+=l[i].steps*l[i].stride/1e5;i++}return{id,n,name:s.to,km:s.b,at:c>=s.b-1e-6&&l.length?l[Math.max(0,i-1)].end:0}});
}
const ICON={b:['<path d="M0-2a8 8 0 1 0-8-8 8 8 0 1 0 8 8zM0-2a8 8 0 1 0 8-8 8 8 0 1 0-8 8zM0-2a8 8 0 1 0-6 13 8 8 0 0 0 5-6l-1 13h5L1 5a8 8 0 0 0 5 6A8 8 0 1 0 0-2z"/>','<path d="M-17 16V-14h6v5h6v-5H5v5h6v-5h6v30H6V6a6 6 0 0 0-12 0v10z"/>','<path d="M-22 6L-8-14l7 9 6-7L22 6zM-20 10q5-4 10 0t10 0 10 0 10 0v4q-5 4-10 0t-10 0-10 0-10 0z"/>'],o:['<path d="M-20 8V-8h14v-6h8v6h6l6 8h6v8zM-17 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM-4 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM9 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0z"/>','<path d="M-20-10h40V9h-40zm4 4v7h8v-7zm12 0v7h8v-7zm12 0v7h8v-7zM-16 12h32v3h-32z" fill-rule="evenodd"/>','<path d="M-3-18h6v4h-6zM-11 13C-11-6-7-12 0-12S11-6 11 13zM-20 13v-22l2-6 2 6v22zM16 13v-22l2-6 2 6v22zM-20 15h40v3h-40z"/>'],f:['<path d="M-15-13h30v8H4v20h-8V-5h-11z"/>','<path d="M-12 15V-4L0-15 12-4v19H4V6h-8v9zM-2-6v6h4v-6z" fill-rule="evenodd"/>','<path d="M-4 15C-12 2-6-12 0-17 6-12 12 2 4 15zM-22 15c-4-7-1-15 3-19 4 4 7 12 3 19zM16 15c-4-7-1-15 3-19 4 4 7 12 3 19z"/>'],
 w:['<path d="M-9 0h18c0 9-4 14-9 14S-9 9-9 0zM-12-4l4-12 4 8 4-10 4 10 4-8 4 12z"/>','<path d="M-22 14L-6-14l8 13 6-8 16 23z"/>','<path d="M-20 14L0-14l20 28H6L0 2l-6 12z"/>'],
 l:['<path d="M-20 0q14-15 30-3l10-8v22l-10-8Q-6 15-20 0zm8-3a2 2 0 1 0 .1 0z" fill-rule="evenodd"/>','<path d="M-16 8V-4L0-15 16-4V8zM-14 11h4v6h-4zM-2 11h4v6h-4zM10 11h4v6h-4z"/>','<path d="M-20 5h40l-7 11h-26zM-2 2v-19l15 19zM-5 2v-13l-10 13z"/>']};
const stampSVG=(s,big)=>{const on=s.at,c=on?INK[s.id]:'var(--soft)',u='a'+s.id+s.n+(big?'b':''),sz=Math.min(12.5,150/s.name.length),d=on?new Date(s.at).toLocaleDateString('en-IE',{day:'numeric',month:'short',year:'numeric'}):Math.round(s.km)+' km';
  return '<svg viewBox="-60 -60 120 120" role="img" aria-label="'+esc(s.name)+(on?', stamped '+d:', not reached yet')+'"><g style="color:'+c+'" fill="currentColor" '+(on?'transform="rotate('+((s.n*47%23)-11)+')"':'opacity=".55"')+'><path id="'+u+'" d="M-40 0a40 40 0 0 1 80 0" fill="none"/><path id="'+u+'z" d="M-48.500 0a48.500 48.500 0 0 0 97 0" fill="none"/><circle r="56" fill="none" stroke="currentColor" stroke-width="'+(on?3.5:2)+'" '+(on?'':'stroke-dasharray="4 6"')+'/>'+(on?'<circle r="31" fill="none" stroke="currentColor" stroke-width="1.8"/>':'')+'<text font-size="'+sz.toFixed(1)+'" font-weight="800" text-anchor="middle"><textPath href="#'+u+'" startOffset="50%">'+esc(s.name)+'</textPath></text><text font-size="10.500" font-weight="700" text-anchor="middle"><textPath href="#'+u+'z" startOffset="50%">'+d+'</textPath></text><g transform="scale('+(on?1.05:.9)+')">'+ICON[s.id][s.id==='o'?/Sofia|Edirne|Istanbul/.test(s.name)?2:s.n%2:s.n%3]+'</g></g></svg>'};
const climbed=id=>{const w=WALKS.find(q=>q.id===id),d=distOf(id);return stagesOf(w).reduce((a,s,i)=>a+w.up[i]*Math.max(0,Math.min(1,(d-s.a)/s.len)),0)};
const dayN=t=>{const d=new Date(t);return Math.round(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12).getTime()/864e5)};
function facts(){
  const l=started(),by={};l.forEach(w=>{const k=dayN(w.t);by[k]=(by[k]||0)+w.steps});const ds=Object.keys(by).map(Number).sort((a,b)=>a-b);
  let best=0,run=0,p=-9;ds.forEach(d=>{run=d===p+1?run+1:1;best=Math.max(best,run);p=d});const cur=ds.length&&dayN(Date.now())-p<=1?run:0;
  const kmAll=l.reduce((a,w)=>a+w.steps*w.stride/1e5,0),pc=WALKS.map(w=>Math.min(1,distOf(w.id)/stagesOf(w).at(-1).b)),up=WALKS.reduce((a,w)=>a+climbed(w.id),0),hr=w=>new Date(w.t).getHours();
  return{l,by,best,cur,kmAll,pc,up,top:Math.max(0,...Object.values(by)),early:l.some(w=>w.end>w.t&&hr(w)>=4&&hr(w)<8),owl:l.some(w=>w.end>w.t&&(hr(w)>=22||hr(w)<4)),lands:new Set(l.map(rid)).size};
}
const BADGE=[['first','First steps','Save your first walk','1',f=>f.l.length>0],['ten','Ten thousand','10,000 steps in one day','10k',f=>f.top>=1e4],['three','Hat trick','Walk three days in a row','3',f=>f.best>=3],['week','Unstoppable','Walk seven days in a row','7',f=>f.best>=7],
 ['early','Early bird','Start a walk before 8 in the morning','am',f=>f.early],['owl','Night owl','Start a walk after 10 at night','pm',f=>f.owl],['mar','Marathon legs','Walk 42.2 km in total','42',f=>f.kmAll>=42.195],['hun','Century','Walk 100 km in total','100',f=>f.kmAll>=100],
 ['ben','Up Ben Nevis','Climb 1,345 m in total','1345',f=>f.up>=1345],['lands','Three countries','Walk on three different trails','×3',f=>f.lands>=3],['rail','All aboard','Set off on the Orient Express','OE',f=>f.l.some(w=>rid(w)==='o')],['march','On the march','Set off on the Beara-Breifne Way','BB',f=>f.l.some(w=>rid(w)==='b')],['half','Halfway there','Reach the middle of any trail','½',f=>f.pc.some(p=>p>=.5)],['end','Trail’s end','Finish a whole trail','end',f=>f.pc.some(p=>p>=1)]];
const badges=()=>{const f=facts();return BADGE.map(([id,n,how,g,t])=>({id,n,how,g,on:!!t(f)}))};
const medal=b=>'<div class="medal'+(b.on?' on':'')+'"><svg viewBox="0 0 80 92" aria-hidden="true"><path d="M24 48l-8 42 14-8 10 9 10-9 14 8-8-42z" fill="'+(b.on?'#d7263d':'var(--rule)')+'"/><path d="M40 3l9 7 11-1 4 10 10 5-1 11 6 10-8 8-2 11-11 2-8 8-10-5-10 5-8-8-11-2-2-11-8-8 6-10-1-11 10-5 4-10 11 1z" transform="translate(4 2) scale(.9)" fill="'+(b.on?'#ffcf33':'var(--rule)')+'"/><circle cx="40" cy="37" r="21" fill="'+(b.on?'#fff':'var(--panel)')+'"/><text x="40" y="'+(b.g.length>3?42:44)+'" text-anchor="middle" font-size="'+(b.g.length>3?14:b.g.length>2?17:20)+'" font-weight="800" fill="'+(b.on?'#17265e':'var(--soft)')+'">'+b.g+'</text></svg><strong>'+b.n+'</strong><span class="soft">'+b.how+'</span></div>';
/* ---------- passport and progress pages ---------- */
function passport(){
  const all=WALKS.map(w=>[w,stamps(w.id)]),got=all.reduce((a,x)=>a+x[1].filter(s=>s.at).length,0),tot=all.reduce((a,x)=>a+x[1].length,0);
  $('pcount').textContent=got?got+' of '+tot+' stamps collected':tot+' stamps to collect. Reach the end of a stage to get your first one.';
  $('pages').innerHTML=all.map(([w,l])=>'<section class="card"><h2>'+esc(w.name)+'</h2><p class="soft">'+l.filter(s=>s.at).length+' of '+l.length+' stamps</p><div class="stamps">'+l.map(s=>stampSVG(s)).join('')+'</div></section>').join('');
}
function week(){
  const now=dayN(Date.now()),mon=now-(new Date().getDay()+6)%7,f=facts(),v=Array.from({length:7},(_,i)=>(f.by[mon+i]||0)+(mon+i===now&&S.active?S.active.live||0:0)),mx=Math.max(6000,...v);
  return '<div class="week">'+v.map((n,i)=>'<div class="'+(mon+i===now?'today':'')+'"><span>'+(n?n>=1e4?Math.round(n/1e3)+'k':(n/1e3).toFixed(1)+'k':'')+'</span><i style="height:'+(n?Math.max(6,n/mx*100):0).toFixed(0)+'%"></i><b>'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+'</b></div>').join('')+'</div><p class="soft">'+fmt(v.reduce((a,b)=>a+b,0))+' steps this week'+(f.cur>1?'. '+f.cur+' days in a row!':'.')+'</p>';
}
function progress(){
  const f=facts(),t=S.walks.reduce((a,w)=>a+secs(w),0),n=dayN(Date.now());
  $('big').innerHTML=[['Steps',fmt(f.l.reduce((a,w)=>a+w.steps,0))],['Distance',km(f.kmAll)],['Time on your feet',hms(t)],['Climbed',fmt(f.up)+' m'],['Walks',fmt(S.walks.length)],['Best run of days',f.best]].map(q=>'<div><b>'+q[1]+'</b><span class="soft">'+q[0]+'</span></div>').join('');
  $('wk').innerHTML=week();
  const rec=f.l.filter(w=>n-dayN(w.t)<14),days=new Set(rec.map(w=>dayN(w.t))).size;
  $('eta').innerHTML=WALKS.map((w,i)=>{const T=stagesOf(w).at(-1).b,d=distOf(w.id),mineR=rec.filter(x=>rid(x)===w.id),first=Math.min(...mineR.map(x=>dayN(x.t))),per=mineR.reduce((a,x)=>a+x.steps*x.stride/1e5,0)/Math.max(1,n-first+1),end=ENDS[w.id];
    const when=d>=T?'You made it to '+end+'.':!d?'Not started yet.':mineR.length&&days>1?'At this pace you’ll reach '+end+' around '+new Date(Date.now()+(T-d)/per*864e5).toLocaleDateString('en-IE',{day:'numeric',month:'long',year:'numeric'})+'.':km(T-d)+' to go. Walk on a few different days and I’ll guess your arrival date.';
    return '<li><div class="p"><strong>'+esc(w.name)+'</strong><span>'+Math.floor(f.pc[i]*100)+'%</span></div><i class="bar"><b style="width:'+(f.pc[i]*100).toFixed(1)+'%"></b></i><span class="soft">'+when+'</span></li>'}).join('');
  const b=badges();$('bcount').textContent=b.filter(x=>x.on).length+' of '+b.length+' earned';$('medals').innerHTML=b.sort((x,y)=>y.on-x.on).map(medal).join('');
}
/* ---------- moving between pages ---------- */
let page='home',cameFrom='home';
function show(p){
  if(p==='help')cameFrom=page==='help'?cameFrom:page;page=p;
  for(const id of['home','walk','passport','stats','help'])$(id).hidden=id!==p;
  document.body.dataset.w=p==='walk'?S.cur:'home';$('pop').hidden=true;scrollTo(0,0);
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.p===(p==='walk'||p==='help'?'home':p)?'page':'false'));
  if(p==='home')home();if(p==='passport')passport();if(p==='stats')progress();
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.p)};
document.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>show('help'));$('hback').onclick=()=>{const p=cameFrom;show(p);if(p==='walk')render()};
/* ---------- home ---------- */
function home(){
  scene();const f=facts(),run=S.active&&WALKS.find(w=>w.id===(S.active.r||'f')),last=S.walks.length?WALKS.find(w=>w.id===S.cur):null,done=w=>distOf(w.id)>=stagesOf(w).at(-1).b;
  $('tot').textContent=!ready?'Loading your walks':run?(S.active.end?'You have a walk to save.':'You’re out walking right now.'):f.l.length?fmt(f.l.reduce((a,w)=>a+w.steps,0))+' steps so far. Where next?':'Four real trails, one great railway, one pair of boots. Where to first?';
  const w=run||last&&!done(last)&&last,cs=w&&stageAt.of(w,distOf(w.id));
  $('next').hidden=!w;if(w){$('next').dataset.w=w.id;$('next').innerHTML='<span><b>'+(run?S.active.end?'Finish saving your walk':'Back to your walk':'Carry on')+'</b><small>'+esc(w.name)+': '+km(cs.b-distOf(w.id))+' to '+esc(cs.to)+'</small></span><span aria-hidden="true">→</span>'}
  $('pick').innerHTML=WALKS.map(w=>{const T=stagesOf(w).at(-1).b,d=Math.min(T,distOf(w.id)),s=stageAt.of(w,d),live=run===w,n=S.walks.some(q=>rid(q)===w.id)||live,g=stamps(w.id).filter(x=>x.at).length;
    return '<button data-w="'+w.id+'"><img src="'+w.hero+'" alt=""><span class="t"><strong>'+esc(w.name)+'</strong><span class="soft">'+w.where+', '+km(T)+'. '+esc(w.line)+'.</span><i class="bar"><b style="width:'+(d/T*100).toFixed(1)+'%"></b></i><span class="p"><span>'+(d>=T?'Finished!':d>0?km(d)+' walked':'Not started')+'</span><span>'+g+' of '+w.stages.length+' stamps</span></span><span class="soft">'+(live?(S.active.end?'Walk waiting to be saved':'Walk in progress'):!n?esc(w.stages[0][0])+' is waiting for you':d>=T?'You reached '+esc(w.end):d-s.a<.05?'You are in '+esc(s.from):km(d-s.a)+' past '+esc(s.from))+'</span></span></button>'}).join('');
  $('hw').innerHTML=week();
}
stageAt.of=(w,d)=>{const l=stagesOf(w);return l.find(s=>d<s.b)||l.at(-1)};
/* ---------- confetti ---------- */
function party(){
  if(reduce)return;const c=$('fx'),x=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,K=['#d7263d','#ffcf33','#1291a0','#7b2d6b','#1f3fae'];c.hidden=false;
  const b=Array.from({length:110},(_,i)=>({x:w/2+(Math.random()-.5)*w*.5,y:h*.45,u:(Math.random()-.5)*13,v:-7-Math.random()*11,r:Math.random()*6,s:4+Math.random()*6,c:K[i%5]}));let t0=0;
  const go=t=>{t0=t0||t;const e=t-t0;x.clearRect(0,0,w,h);for(const p of b){p.v+=.34;p.x+=p.u;p.y+=p.v;p.u*=.985;p.r+=.16;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.max(0,1-e/2600);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()}if(e<2600)requestAnimationFrame(go);else c.hidden=true};requestAnimationFrame(go);
}
/* ---------- postcards ---------- */
let dl=null,cardURL='';
let us=null;const together=()=>us||(us=fetch('photos/us.webp').then(r=>r.blob()).then(b=>createImageBitmap(b)).catch(()=>us=null));
async function postcard(s){
  const pic=await createImageBitmap(await(await fetch(s.p)).blob()),c=document.createElement('canvas'),x=c.getContext('2d'),W=1200,H=860,F='Figtree,system-ui,sans-serif';c.width=W;c.height=H;
  x.fillStyle='#fff';x.fillRect(0,0,W,H);const k=Math.max(1140/pic.width,640/pic.height),pw=1140/k,ph=640/k;x.drawImage(pic,(pic.width-pw)/2,(pic.height-ph)/2,pw,ph,30,30,1140,640);
  const g=x.createLinearGradient(0,30,0,260);g.addColorStop(0,'rgba(12,16,50,.72)');g.addColorStop(1,'rgba(12,16,50,0)');x.fillStyle=g;x.fillRect(30,30,1140,230);
  x.fillStyle='#fff';x.textBaseline='alphabetic';x.font='600 38px '+F;x.fillText('Greetings from',70,96);const nm=s.t;let z=84;do{x.font='800 '+z+'px '+F;z-=4}while(x.measureText(nm).width>1040);x.fillText(nm,68,/^[ÅÀÁÈÉÌÒÓÙ]/.test(nm)?194:176);
  const two=await together();if(two){const h=262,w=h*two.width/two.height;x.drawImage(two,1170-w,670-h,w,h)} // the two of them, sketched into the corner of the picture
  x.fillStyle='#17265e';x.font='800 40px '+F;x.fillText(NAME+' the Walker',190,744);x.font='500 28px '+F;x.fillStyle='#4a4f6e';x.fillText((s.km<.1?'At the start of ':(M.real?fmt(s.km*M.real)+' km':km(s.km))+' along ')+(M.name.startsWith('The ')?'the '+M.name.slice(4):'the '+M.name),190,786);
  x.font='400 19px '+F;x.fillStyle='#6a6f8a';x.fillText('Photo: '+s.by+', '+s.lic+', via Wikimedia Commons',190,824);
  await SPR[1].decode().catch(()=>{});if(SPR[1].naturalWidth)x.drawImage(SPR[1],62,688,110,154);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('blank')),'image/jpeg',.9));
}
const slug=s=>S.cur+'-'+s.t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase();
async function sendCard(s){
  const el=$('pop'),shell=b=>{el.innerHTML='<button id="px" class="x" aria-label="Close">×</button><div class="tx"><h2 id="pt1">Your postcard</h2>'+b+'</div>';$('px').onclick=()=>{el.hidden=true}};
  shell('<p id="cardNote">Making it now.</p>');
  try{
    const b=await postcard(s),name='postcard-'+slug(s).slice(2)+'.jpg';
    if(cardURL)URL.revokeObjectURL(cardURL);cardURL=URL.createObjectURL(b);
    const pic='<img class="pc" src="'+cardURL+'" alt="Postcard from '+esc(s.t)+'">';
    if(IN_CLAUDE){shell(pic+'<p id="cardNote">Save it, then send it to someone who’d like one.</p>'+(dl?'<button id="cardSend" class="go">Save postcard</button>':''));if(dl)$('cardSend').onclick=async()=>{try{await dl.save({filename:name,data:b});$('cardNote').textContent='Saved.'}catch{$('cardNote').textContent='It wasn’t saved. You can also press and hold the picture.'}};return}
    /* WhatsApp only accepts text from a web page, so the message links to this postcard's own page in cards/, which WhatsApp previews as the picture.
       Phones open the app directly. Computers go through wa.me, which offers the app or WhatsApp Web. */
    const phone=/iPhone|iPad|Android/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),
      q=encodeURIComponent('Greetings from '+s.t+'! '+new URL('cards/'+slug(s)+'.html',location.href).href),web='https://wa.me/?text='+q;
    const pack={files:[new File([b],name,{type:'image/jpeg'})]};let can=false;try{can=!!navigator.share&&!!navigator.canShare?.(pack)}catch{}
    const save='download="'+name+'" href="'+cardURL+'"';
    shell(pic+'<a class="btn go" id="cardSend" '+(phone?'href="whatsapp://send?text='+q+'"':'target="_blank" rel="noopener" href="'+web+'"')+'>Share on WhatsApp</a>'+(phone&&can?'<button id="cardSave">Save photo</button>':'<a class="btn" id="cardSave" '+save+'>Save photo</a>')
      +'<p id="cardNote">WhatsApp opens with a link to your postcard. Choose who gets it and press send.'+'</p>'+(phone?'<a class="btn" id="cardWeb" href="'+web+'" target="_blank" rel="noopener">WhatsApp didn’t open? Try this</a>':''));
    /* on a phone the share menu is the only way a web page can put a picture in the photo library */
    if(phone&&can)$('cardSave').onclick=()=>{$('cardNote').textContent='Choose Save Image to keep it in your photos.';navigator.share(pack).catch(e=>{if(e?.name!=='AbortError')$('cardNote').innerHTML='Press and hold the picture to save it, or <a '+save+'>download it here</a>.'})};
  }catch{$('cardNote').textContent='The postcard couldn’t be made. Check your connection and try again.'}
}
/* ---------- street view ---------- */
/* Google's own walk-around view in a frame. A page can't tell when Google has no pictures for a spot, so there is always a jump to the nearest place checked to have them (December 2026). */
const NOSEE={l:['Svolvær','Store Krenggårsvatnet','Napp','Nusfjord','Selfjord','Forsfjorden','Ågvatnet']},
  ALSO={l:[['Svolvær',25.5,68.2342,14.5665],['Leknes',71.8,68.1475,13.6115],['Napp',71.9,68.1345,13.444],['Nusfjord',88.2,68.035,13.348],['Fredvang',110.6,68.083,13.166],['Reine',139.2,67.9324,13.0888],['Sørvågen',145.3,67.8925,13.029]]};
ALSO.o=[['Paris, Gare de l’Est',0,48.8763,2.358],['Nancy, Place Stanislas',17.9,48.6937,6.1833],['Strasbourg, Petite France',25.5,48.5806,7.7415],['Stuttgart, Schlossplatz',33.6,48.7786,9.1797],['Ulm Minster',38.1,48.3983,9.991],['Munich, Marienplatz',45.6,48.1373,11.5755],['Salzburg, inside the cathedral',53.1,47.7985,13.0465],['Linz, Hauptplatz',59.4,48.3059,14.2864],['Melk',64.2,48.2268,15.331],['Vienna, Schönbrunn',68.5,48.1852,16.3122],['Győr, Széchenyi tér',74.7,47.688,17.6345],['Budapest, Parliament',81.5,47.5065,19.0465],['Subotica',90.8,46.1,19.668],['Novi Sad, Trg slobode',95.8,45.2551,19.8451],['Belgrade, Republic Square',99.8,44.8162,20.46],['Niš',112.1,43.3209,21.8957],['Sofia, Alexander Nevsky',120.2,42.6958,23.3329],['Plovdiv, Central Square',128,42.143,24.7495],['Edirne, Selimiye Mosque',137.4,41.6775,26.557],['Istanbul, Sirkeci',151.6,41.015,28.9768],['Istanbul, Hagia Sophia',152,41.008,28.9784]];
ALSO.b=[["Dursey cable car",0,51.6101,-10.1545],["Allihies",10.6,51.64,-10.045],["Castletownbere",25.1,51.6516,-9.9105],["Adrigole",48.3,51.6928,-9.7258],["Glengarriff",63.8,51.75,-9.551],["Carriganass Castle",79.7,51.754,-9.379],["Gougane Barra",96.7,51.8389,-9.3185],["Ballingeary",108.7,51.8494,-9.2325],["Ballyvourney",127.0,51.939,-9.162],["Millstreet",150.3,52.0604,-9.0642],["Newmarket",181.5,52.2151,-9.0031],["Liscarroll Castle",197.2,52.259,-8.805],["Kilfinane",239.6,52.359,-8.469],["Galbally",255.8,52.401,-8.296],["Glen of Aherlow",264.1,52.4205,-8.186],["Tipperary Town",276.0,52.4737,-8.162],["Milestone",311.3,52.6761,-8.084],["Toomevara",341.8,52.85,-8.0361],["Cloughjordan",354.1,52.9425,-8.037],["Lorrha",380.8,53.0922,-8.1235],["Portumna",389.3,53.0915,-8.219],["Clonfert Cathedral",414.2,53.2407,-8.059],["Ballinasloe",433.6,53.3275,-8.2194],["Aughrim",446.7,53.3042,-8.3167],["Ballygar",488.4,53.5225,-8.3265],["Ballymoe",526.7,53.697,-8.465],["Castlerea",542.5,53.7689,-8.4885],["Loughglynn",553.6,53.8226,-8.5255],["Ballinafad",602.3,54.0265,-8.336],["Keadue",633.8,54.0525,-8.141],["Drumshanbo",647.8,54.0465,-8.0375],["Leitrim village",657.0,53.9905,-8.0645],["Dowra",682.8,54.1896,-8.015],["Shannon Pot",694.2,54.2347,-7.9195],["Blacklion",704.6,54.2912,-7.8759]];
const views=()=>S.cur==='o'||S.cur==='b'?ALSO[S.cur]:[...ST.map(q=>[q.from,q.a]),[ST.at(-1).to,TOTAL]].filter(v=>!NOSEE[S.cur]?.includes(v[0])).map(([n,k])=>{const p=at(k);return[n,k,p.lat,p.lon]}).concat(ALSO[S.cur]||[]).sort((a,b)=>a[1]-b[1]);
function streetView(){
  let d=dist(),L=views(),place=null;const el=$('see'),was=document.activeElement;
  el.innerHTML='<div class="sh"><div><h2 id="seeT"></h2><p class="soft" id="seeS"></p></div><button id="seeX" aria-label="Close Street View">×</button></div><iframe id="seeF" title="Street View" allow="fullscreen; accelerometer; gyroscope" allowfullscreen></iframe><div class="sb"><p id="seeN"></p><button id="seeJ" class="go"></button><div class="row"><button id="seeB">‹ Back a bit</button><button id="seeO">On a bit ›</button></div><select id="seeL" aria-label="Visit a place on this trail"><option value="">Visit a place on this trail</option>'+L.map((v,i)=>'<option value="'+i+'">'+esc(v[0])+'</option>').join('')+'</select><a id="seeG" target="_blank" rel="noopener">Open in Google Maps</a></div>';
  const go=()=>{
    const p=place?{lat:place[2],lon:place[3]}:at(d),a=at(d),b=at(Math.min(TOTAL,d+.05)),c=at(Math.max(0,d-.05)),[u,v]=d>=TOTAL-.05?[c,a]:[a,b],turn=(Math.atan2((v.lon-u.lon)*Math.cos(u.lat*rad),v.lat-u.lat)/rad+360)%360,ll=p.lat.toFixed(6)+','+p.lon.toFixed(6);
    /* replace, not src, so the phone's back button doesn't step through every spot */
    const f=$('seeF').cloneNode();f.src='https://maps.google.com/maps?layer=c&cbll='+ll+'&cbp=11,'+turn.toFixed(0)+',0,0,0&output=svembed';$('seeF').replaceWith(f);
    const s=stageAt(d),n=L.reduce((x,y)=>Math.abs(y[1]-d)<Math.abs(x[1]-d)?y:x);
    $('seeT').textContent=place?place[0]:Math.abs(d-dist())<.01?'Where you are':d-s.a<.05?s.from:km(d-s.a)+' past '+s.from;$('seeS').textContent=place?km(place[1])+' along the trail':km(d)+' along the trail';
    $('seeN').textContent=place?'Drag to look around. Tap the arrows on the ground to walk.':'Drag to look, tap the arrows to walk. Black screen? Google has no pictures here.';
    $('seeJ').hidden=!!place;$('seeJ').textContent='Nearest views: '+n[0];$('seeJ').onclick=()=>{place=n;d=n[1];go()};
    $('seeB').disabled=d<=0;$('seeO').disabled=d>=TOTAL;$('seeL').value=place?L.indexOf(place):'';
    $('seeG').href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+encodeURIComponent(ll)+'&heading='+turn.toFixed(0);
  };
  $('seeB').onclick=()=>{place=null;d=Math.max(0,d-.25);go()};$('seeO').onclick=()=>{place=null;d=Math.min(TOTAL,d+.25);go()};
  $('seeL').onchange=e=>{const v=L[e.target.value];if(v){place=v;d=v[1];go()}};
  const shut=()=>{el.hidden=true;el.innerHTML='';document.body.style.overflow='';was?.focus?.()};$('seeX').onclick=shut;el.onkeydown=e=>{if(e.key==='Escape')shut()};
  el.hidden=false;document.body.style.overflow='hidden';go();$('seeX').focus();
}
if(!IN_CLAUDE)$('pano').onclick=e=>{e.preventDefault();streetView()};
/* ---------- walking ---------- */
const hasFrom=()=>typeof S.active?.from==='number';
function start(n){
  S.active={t:Date.now(),from:n>=0?n:null,live:0,gap:0,r:S.cur};saveMain();$('reading').value='';
  say((n>=0?'Off you go, '+NAME+'. Starting from '+fmt(n)+' steps. ':'Off you go, '+NAME+'. ')+where());typing=false;follow=true;if(dist()<.01)pop([SP[0]]);render();
}
function halt(){if(S.active&&!S.active.end){S.active.end=Date.now();motionOff();saveMain()}}
function finish(d,note){
  halt();const a=S.active,was=dist(),st0=new Set(stamps(S.cur).filter(s=>s.at).map(s=>s.n)),bd0=new Set(badges().filter(b=>b.on).map(b=>b.id)),w={id:'w'+Date.now(),t:a.t,end:a.end,steps:d,stride:S.stride,r:S.cur};
  S.walks.push(w);S.active=null;put(w.id,w);saveMain();$('reading').value='';
  const got=d*S.stride/1e5,from=Math.max(0,dist()-got),h=secs(w)/3600,towns=ST.filter(s=>s.b>from&&s.b<=dist()).map(s=>s.to);
  say('');follow=true;
  const st1=stamps(S.cur).filter(s=>s.at&&!st0.has(s.n)),bd1=badges().filter(b=>b.on&&!bd0.has(b.id));
  const card={sum:1,t:pickOne(DONE,S.walks.length),st:st1,bd:bd1,rows:[['Total time',hms(secs(w))],['Steps',fmt(d)],['Distance',got.toFixed(2)+' km'],...(h>.02&&got?[['Average speed',(got/h).toFixed(1)+' km/h']]:[])],f:(towns.length?'You passed '+towns.join(', ')+'. ':'')+where()+(note||'')};
  pop([card,...($('pop').hidden?[]:queue.slice(qi).filter(q=>!q.sum)),...SP.filter(s=>s.km>was&&s.km<=dist())]);render(was);
}
/* a Health total ends a walk that began with one, or begins a new walk */
function health(n){
  if(!ready)return;
  if(!(n>=0&&n<200000)){say('Enter the steps the Health app shows for today, as a number.');$('reading').focus();return}
  if(S.active&&!on()){const o=WALKS.find(w=>w.id===(S.active.r||'f'));return openWalk(o.id).then(()=>health(n))}
  if(!S.active)return start(n);
  halt();
  if(!hasFrom()){if(live())return finish(live(),' This used the phone’s own count, because the walk didn’t start from a Health total.');say('This walk didn’t start from a Health total. Type the steps you walked, then tap Save walk.');render();return}
  const a=S.active,over=day(a.t)!==day(a.end),d=over?n:n-a.from;
  if(!over&&d<=0){say(d?'That is lower than the '+fmt(a.from)+' you started with. Check the number in Health.':'No new steps yet. Health can take a minute to catch up, so try again in a minute. Your clock has stopped, so no time is added.');render();return}
  if(d<=0){say('Health shows no steps yet today. Try again shortly.');return}
  finish(d,over?' This walk ran past midnight, so only today’s steps are counted. You can edit it under Your walks.':'');
}
const gapNote=()=>{const m=Math.round((S.active.gap||0)/6e4);return m?' The page was in the background for about '+m+' min, so steps then weren’t counted. You can correct them under Your walks.':''};
function press(){
  if(!ready)return;const t=$('reading').value.trim(),n=t?num(t):NaN;
  if(S.active&&!on()){const o=WALKS.find(w=>w.id===(S.active.r||'f'));say('You already have a walk running on the '+o.name.replace(/^The /,'')+'. Go to Walks and finish that one first.');return}
  if(!S.active){if(t&&!(n>=0&&n<200000)){say('Enter steps as a number, such as 6200.');return}start(n);motionOn();return}
  const first=!S.active.end;halt();
  if(t&&!(n>=0&&n<200000)){say('Enter steps as a number, such as 6200.');render();return}
  if(t)return hasFrom()?health(n):finish(n);
  if(live())return finish(live(),gapNote());
  if(!first)return finish(0,' No steps were saved with this walk. You can add them under Your walks.');
  say('Your clock has stopped at '+hms(secs(S.active))+'. '+(hasFrom()?'Run your Shortcut, or type the steps Health shows for today now, to finish.':'The phone didn’t count any steps. Type them in, then tap Save walk. Leave the box empty to save only your time.'));render();$('reading').focus();
}
/* ---------- step counting with the motion sensor ---------- */
let perms=null,counting=false,heard=0,wake=null,hid=0,lp=9.8,slow=9.8,dev=0,up=false,lastStep=0,run=[],lastSave=0;
const det=(m,t)=>{ // walking shows as regular peaks 0.28 to 1.6 s apart
  slow+=(m-slow)*.02;lp+=(m-lp)*.35;const v=lp-slow;dev+=(Math.abs(v)-dev)*.03;const th=Math.max(.45,dev*.9);
  if(!up&&v>th){up=true;const g=t-lastStep;if(g<280)return 0;lastStep=t;if(g>1600){run=[t];return 0}
    if(run===true)return 1;run.push(t);if(run.length>=6){const k=run.length;run=true;return k}return 0}
  if(up&&v<th*.25)up=false;if(run===true&&t-lastStep>2500)run=[];return 0};
let prevT=0;
const onMotion=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;heard++;if(!on()||S.active.end||document.hidden)return;
  const t=e.timeStamp||performance.now();if(t<=prevT)return;prevT=t;const k=det(Math.hypot(a.x,a.y,a.z),t);if(k)addLive(k)};
function addLive(k){const was=dist();S.active.live+=k;$('lsteps').textContent=fmt(live());crossed(was,dist());const n=Date.now();
  if(n-lastSave>45000){lastSave=n;saveMain()}else mirror();
  shown=dist();if(follow)centre(shown);head();drawMap()}
async function motionOn(fromTap){
  if(!('DeviceMotionEvent'in window)||matchMedia('(pointer:fine)').matches){if(fromTap)say('This device has no motion sensor. Use your phone, or a Health total.');return}
  try{
    if(perms){let st='';try{st=await perms.state('motion')}catch{}
      if(st==='unavailable'){noMotion();return}
      if(st!=='granted'){try{sessionStorage.setItem('ask','1')}catch{}await q;const res=await perms.request(['motion']);if(res&&(res.motion==='denied'||res==='denied')){noMotion();return}}}
    if(DeviceMotionEvent.requestPermission){const res=await DeviceMotionEvent.requestPermission();if(res!=='granted'){say('Motion access was turned down, so the phone can’t count steps. You can still type them in, or use the Shortcut.');render();return}}
  }catch(e){if(e?.name==='NotAllowedError'&&!fromTap){say('Your walk has started. Tap “Count my steps” to let the phone count.');render();return}noMotion();return}
  if(!counting){addEventListener('devicemotion',onMotion)}counting=true;heard=0;run=[];up=false;
  try{wake=await navigator.wakeLock?.request('screen')}catch{}
  setTimeout(()=>{if(counting&&!heard){motionOff();noMotion()}},1800);render();
}
const noMotion=()=>{say('Your clock is running, but this page can’t reach the motion sensor here. '+(IN_CLAUDE?'Open it in Safari or Chrome instead of the Claude app. Or type':'You can type')+' your steps in when you stop.');render()};
function motionOff(){removeEventListener('devicemotion',onMotion);counting=false;wake?.release?.().catch(()=>{});wake=null}
document.addEventListener('visibilitychange',async()=>{if(document.hidden){hid=Date.now();if(S.active)saveMain();return}
  if(S.active&&!S.active.end&&counting&&hid){S.active.gap=(S.active.gap||0)+Date.now()-hid;run=[];try{wake=await navigator.wakeLock?.request('screen')}catch{}}hid=0;tick()});
/* ---------- pop-ups ---------- */
let queue=[],qi=0;
const crossed=(a,b)=>{const l=SP.filter(s=>s.km>a&&s.km<=b);if(l.length)pop($('pop').hidden?l:[...queue.slice(qi),...l])};
function pop(l){queue=l;qi=0;card();if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(120)}
function card(){
  const s=queue[qi],el=$('pop'),d=dist(),more=queue.length-qi-1;if(!s){el.hidden=true;return}
  if(s.sum){el.innerHTML='<div class="tx"><h2 id="pt1">'+esc(s.t)+'</h2><div class="st">'+s.rows.map(q=>'<div><b>'+esc(q[1])+'</b><span class="soft">'+esc(q[0])+'</span></div>').join('')+'</div>'+(s.st.length?'<h3>'+(s.st.length>1?s.st.length+' new stamps':'New stamp')+' for your passport</h3><div class="stamps new">'+s.st.slice(-6).map(q=>stampSVG(q,1)).join('')+'</div>':'')+(s.bd.length?'<h3>'+(s.bd.length>1?'New badges':'New badge')+'</h3><div class="medals">'+s.bd.map(medal).join('')+'</div>':'')+'<p>'+esc(s.f)+'</p><div class="row"><button id="pn" class="go">'+(more?'See what you passed':'Done')+'</button></div></div>';el.hidden=false;el.scrollTop=0;$('pn').onclick=()=>{qi++;card()};if(s.st.length||s.bd.length)party();return}
  const gap=s.km-d,far=Math.abs(gap)<.3?'You are here':gap>0?km(gap)+' ahead of you':km(-gap)+' behind you';
  const maps=s.q?'<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.q+({b:', Ireland',f:', Italia',w:', Scotland',l:', Norway'}[S.cur]||''))+'">Google Maps</a>':'';
  el.innerHTML='<button id="px" class="x" aria-label="Close">×</button>'+(s.p?'<img src="'+s.p+'" alt="'+esc(s.t)+'">':'')+'<div class="tx"><h2 id="pt1">'+esc(s.t)+'</h2><p>'+esc(s.f)+'</p><p class="soft">'+far+(more?'. '+more+' more to read':'')+'</p><div class="row"><button id="pn" class="go">'+(more?'Next':'Close')+'</button><button id="pm">Show on map</button>'+maps+(s.p&&gap<=.05?'<button id="pk">Make a postcard</button>':'')+'</div>'+(s.p?'<small>Photo: '+esc(s.by)+', '+(/^CC BY/.test(s.lic)?'<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/'+s.lic.slice(3).toLowerCase().replace(/ /g,'/')+'/">'+s.lic+'</a>':s.lic==='FAL'?'<a target="_blank" rel="noopener" href="https://artlibre.org/licence/lal/en/">Free Art License</a>':esc(s.lic))+', <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(s.file.replace(/ /g,'_'))+'">Wikimedia Commons</a></small>':'')+'</div>';
  el.hidden=false;el.scrollTop=0;el.style.animation='none';void el.offsetWidth;el.style.animation='';
  $('px').onclick=()=>{el.hidden=true};
  $('pn').onclick=()=>{qi++;card()};
  if($('pk')){together();$('pk').onclick=()=>sendCard(s)}
  $('pm').onclick=()=>{$('pop').hidden=true;follow=false;const p=at(s.km);V.k=Math.max(V.k,K0());V.x=WX(p.lon);V.y=WY(p.lat);drawMap();$('map').scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})};
}
addEventListener('keydown',e=>{if(e.key==='Escape')$('pop').hidden=true});
const drawCards=()=>$('cards').innerHTML=SP.map((s,i)=>s.p?'<button data-i="'+i+'"><img loading="lazy" src="'+s.p+'" alt=""><span>'+esc(s.t)+'<small id="c'+i+'"></small></span></button>':'').join('');
$('cards').onclick=e=>{const b=e.target.closest('button');if(b)pop([SP[b.dataset.i]])};
const where=()=>{const d=dist(),s=stageAt(d);return d>=TOTAL?'You have reached '+M.end+'.':d-s.a<.05?'You are in '+s.from+'.':'You are now '+km(d-s.a)+' past '+s.from+'.'};
function fromHash(){
  const h=decodeURIComponent(location.hash||'');const m=h.match(/^#steps-(.+)$/);if(!m||!ready)return;
  const n=num(m[1]);if(!(n>=0))return;if($('walk').hidden){openWalk(S.active?S.active.r||'f':S.cur).then(fromHash);return}
  if(S.last===h)return;           // same link seen again after a refresh: fill it in, don't act twice
  S.last=h;saveMain();health(n);
}
/* ---------- map ---------- */
/* world units are pixels of the terrain image: web-mercator zoom 10, or 6 for the railway. u is real km per pixel. v is walked km per pixel, which differs only on the railway */
let M=WALKS[0];const WX=lo=>((lo+180)/360*(M.n||1024)-M.x)*256,WY=la=>((1-Math.asinh(Math.tan(la*rad))/Math.PI)/2*(M.n||1024)-M.y)*256,VU=()=>M.v||M.u,K0=()=>3*VU()/.1118,KX=()=>M.kx||232*M.u;
const cv=$('cv'),cx=cv.getContext('2d'),V={x:0,y:0,k:3};let follow=true,shown=0,hits=[];
const geo=l=>{const p=new Path2D();for(let i=0;i<l.length;i+=2)p[i?'lineTo':'moveTo'](WX(l[i]/1e3),WY(l[i+1]/1e3));return p};
let LAKE=[],RIV=[],BOR=[],ROUTE,HOPS,ext,PL=[],TOWN=[],SPT=[],BIG=[],relief=new Image(),behind=new Image(),pins=new Image();
function setMap(w,D){
  XY=P.map(p=>[WX(p[1]),WY(p[0])]);LAKE=D.lakes.map(geo);RIV=D.rivers.map(geo);BOR=(D.borders||[]).map(geo);ROUTE=new Path2D();HOPS=new Path2D();
  XY.forEach((p,i)=>{const b=!i||BRK.has(i);if(i&&b){HOPS.moveTo(...XY[i-1]);HOPS.lineTo(...p)}ROUTE[b?'moveTo':'lineTo'](p[0],p[1])});
  ext=XY.reduce((e,p)=>[Math.min(e[0],p[0]),Math.min(e[1],p[1]),Math.max(e[2],p[0]),Math.max(e[3],p[1])],[1e9,1e9,-1e9,-1e9]);
  relief=new Image();behind=new Image();pins=new Image();relief.onload=behind.onload=pins.onload=()=>drawMap();if(w.back)behind.src='relief_'+w.id+'0.jpg';relief.src='relief_'+w.id+'.jpg';pins.src='photos/pins_'+w.id+'.webp';
  PL=D.places.map(p=>({n:p[1],x:WX(p[3]),y:WY(p[2]),c:p[0],e:p[4]}));
  const seen=new Set();TOWN=ST.flatMap(s=>[{n:s.from,i:s.i0},{n:s.to,i:s.i1}]).filter(t=>!seen.has(t.n)&&seen.add(t.n)).map(t=>({n:t.n,x:XY[t.i][0],y:XY[t.i][1]}));BIG=w.big;
  SPT=SP.map(s=>{const p=at(s.km);return{s,x:WX(p.lon),y:WY(p.lat)}});
}
const probe=document.createElement('i');probe.hidden=true;document.body.append(probe);
const col=v=>{probe.style.color='var(--'+v+')';return getComputedStyle(probe).color};
const centre=d=>{const p=at(d);V.x=WX(p.lon);V.y=WY(p.lat)};
/* how far the map reaches: its own picture, or the wider one behind it */
const BOX=()=>M.back||[0,0,M.w,M.h];
const minK=()=>{const b=BOX();return Math.max(cv.clientWidth/b[2],cv.clientHeight/b[3])*1.001};
const clamp=()=>{const w=cv.clientWidth,h=cv.clientHeight;V.k=Math.min(KX(),Math.max(minK(),V.k));const b=BOX();V.x=Math.min(b[0]+b[2]-w/2/V.k,Math.max(b[0]+w/2/V.k,V.x));V.y=Math.min(b[1]+b[3]-h/2/V.k,Math.max(b[1]+h/2/V.k,V.y))};
const rr=(x,y,w,h,r)=>{cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r)};
let req=0;const drawMap=()=>{if(!req)req=requestAnimationFrame(()=>{req=0;paint()})};
function paint(){
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!ROUTE)return;const r=Math.min(3,devicePixelRatio||1);if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  clamp();const k=V.k,kn=k*.1118/VU(),ox=w/2-V.x*k,oy=h/2-V.y*k,X=x=>x*k+ox,Y=y=>y*k+oy;
  const dark=/dark/.test(getComputedStyle(probe).colorScheme)&&(document.documentElement.dataset.theme==='dark'||document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
  const c={sea:col('sea'),ink:col('ink'),blue:col('blue'),soft:col('soft'),panel:col('panel'),halo:dark?'#1f0a13':'#fffaf2'};
  const world=()=>cx.setTransform(r*k,0,0,r*k,r*ox,r*oy),screen=()=>cx.setTransform(r,0,0,r,0,0);
  screen();cx.fillStyle=c.sea;cx.fillRect(0,0,w,h);
  if(M.back&&behind.naturalWidth){const b=M.back;cx.imageSmoothingEnabled=true;cx.drawImage(behind,X(b[0]),Y(b[1]),b[2]*k,b[3]*k)}
  if(relief.naturalWidth){const sx=Math.max(0,-ox/k),sy=Math.max(0,-oy/k),sw=Math.min(M.w-sx,w/k),sh=Math.min(M.h-sy,h/k);cx.imageSmoothingEnabled=true;cx.drawImage(relief,sx,sy,sw,sh,X(sx),Y(sy),sw*k,sh*k)}
  if(dark){cx.fillStyle='rgba(24,8,16,.62)';cx.fillRect(0,0,w,h)}
  world();cx.lineJoin=cx.lineCap='round';cx.fillStyle=c.sea;LAKE.forEach(l=>cx.fill(l));if(kn<1.2){cx.strokeStyle=c.sea;cx.lineWidth=1.6/k;RIV.forEach(l=>cx.stroke(l))}
  if(BOR.length){cx.strokeStyle=c.soft;cx.globalAlpha=.5;cx.lineWidth=1.2/k;cx.setLineDash([5/k,4/k]);BOR.forEach(l=>cx.stroke(l));cx.setLineDash([]);cx.globalAlpha=1}
  const lw=kn<.6?3.5:kn<4?5:7;cx.strokeStyle=c.halo;cx.lineWidth=(lw+4)/k;cx.stroke(ROUTE);cx.strokeStyle=dark?'#f0a8a0':'#b3263f';cx.lineWidth=lw/k;cx.stroke(ROUTE);if(BRK.size){cx.setLineDash([2/k,9/k]);cx.lineWidth=3/k;cx.strokeStyle=c.ink;cx.stroke(HOPS);cx.setLineDash([])}
  const me=at(shown),mx=WX(me.lon),my=WY(me.lat);cx.strokeStyle=c.blue;cx.lineWidth=(lw+1.5)/k;cx.beginPath();for(let i=0;i<=me.i;i++)cx[i&&!BRK.has(i)?'lineTo':'moveTo'](XY[i][0],XY[i][1]);if(!BRK.has(me.i+1))cx.lineTo(mx,my);cx.stroke();
  screen();const px=X(mx),py=Y(my),box=[[px-20,py-58,px+20,py+8],[w-64,0,w,124],[0,h-62,282,h],[w-86,h-42,w,h]],free=b=>b[0]>3&&b[2]<w-3&&b[1]>3&&b[3]<h-3&&!box.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);
  hits=[];
  /* names */
  cx.textBaseline='middle';cx.lineJoin='round';
  const label=(t,x,y,font,dot,color)=>{cx.font=font;const tw=cx.measureText(t).width;for(const b of [[x+8,y-9,x+10+tw,y+9],[x-10-tw,y-9,x-8,y+9],[x-tw/2,y+8,x+tw/2,y+26],[x-tw/2,y-26,x+tw/2,y-8]]){if(!free(b))continue;box.push(b);if(dot)dot();cx.lineWidth=4;cx.strokeStyle=c.halo;cx.strokeText(t,b[0],(b[1]+b[3])/2);cx.fillStyle=color;cx.fillText(t,b[0],(b[1]+b[3])/2);return}};
  const seen=(x,y)=>x>0&&y>0&&x<w&&y<h,circ=(x,y,q,f)=>()=>{cx.beginPath();cx.arc(x,y,q,0,7);cx.fillStyle=f;cx.fill();cx.strokeStyle=c.ink;cx.lineWidth=1.5;cx.stroke()};
  const town=t=>{const x=X(t.x),y=Y(t.y);if(seen(x,y))label(t.n,x,y,'700 16px Figtree,system-ui,sans-serif',circ(x,y,4,c.panel),c.ink)};TOWN.filter(t=>BIG.includes(t.n)).forEach(town);
  /* photo pins */
  const R1=kn<.6?15:kn<2.5?20:25;
  for(const t of SPT){if(!t.s.p)continue;const x=X(t.x),y=Y(t.y);if(x<-40||y<-40||x>w+40||y>h+40)continue;
    let b;for(const [dx,dy] of [[0,-R1-13],[R1+13,0],[-R1-13,0],[0,R1+13],[R1+34,-R1-8],[-R1-34,-R1-8]]){const q=[x+dx-R1-2,y+dy-R1-2,x+dx+R1+2,y+dy+R1+2];if(free(q)){b=[q,x+dx,y+dy];break}}
    if(!b)continue;box.push(b[0]);hits.push([...b[0],t.s]);
    cx.strokeStyle=c.ink;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(b[1],b[2]);cx.stroke();
    cx.beginPath();cx.arc(b[1],b[2],R1,0,7);cx.fillStyle=c.panel;cx.fill();
    if(pins.naturalWidth){cx.save();cx.beginPath();cx.arc(b[1],b[2],R1-2.5,0,7);cx.clip();cx.drawImage(pins,t.s.k*96,0,96,96,b[1]-R1+2,b[2]-R1+2,R1*2-4,R1*2-4);cx.restore()}
    cx.beginPath();cx.arc(b[1],b[2],R1-1,0,7);cx.strokeStyle=t.s.km<=shown+.05?c.blue:c.panel;cx.lineWidth=3;cx.stroke()}
  /* fact dots */
  if(kn>.9)for(const t of SPT){if(t.s.p)continue;const x=X(t.x),y=Y(t.y),b=[x-11,y-11,x+11,y+11];if(!free(b))continue;box.push(b);hits.push([x-22,y-22,x+22,y+22,t.s]);cx.beginPath();cx.arc(x,y,11,0,7);cx.fillStyle=t.s.km<=shown?c.blue:c.panel;cx.fill();cx.strokeStyle=c.ink;cx.lineWidth=2;cx.stroke();cx.fillStyle=t.s.km<=shown?c.panel:c.ink;cx.font='700 15px Georgia,serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('i',x,y+.5);cx.textAlign='left'}
  if(kn>.5)TOWN.filter(t=>!BIG.includes(t.n)).forEach(town);
  let nl=0;for(const p of PL){if(p.c==='t'&&kn<1||p.c==='p'&&kn<(p.e>1000?2:4)||(p.c==='v'||p.c==='h')&&kn<(p.c==='v'?2.4:5))continue;const x=X(p.x),y=Y(p.y);if(!seen(x,y))continue;if(++nl>45)break;
    if(p.c==='p')label(p.n+(kn>4?' '+p.e+' m':''),x,y,'italic 14px Figtree,system-ui,sans-serif',()=>{cx.beginPath();cx.moveTo(x,y-6);cx.lineTo(x+6,y+4);cx.lineTo(x-6,y+4);cx.closePath();cx.fillStyle=c.soft;cx.fill()},c.soft);
    else label(p.n,x,y,(p.c==='c'?'600 15px':p.c==='t'?'15px':'14px')+' Figtree,system-ui,sans-serif',circ(x,y,2.5,c.panel),c.ink)}
  /* the walker, facing the way the trail goes */
  {const nx=XY[Math.min(XY.length-1,me.i+6)],left=nx[0]<mx-.2,step=counting&&!reduce?Math.floor(live()/1)%2:moving?Math.floor(performance.now()/170)%2:1,sp=SPR[step],H=62,Wd=H*80/112;
  cx.beginPath();cx.ellipse(px,py,13,5,0,0,7);cx.fillStyle=c.blue;cx.fill();cx.lineWidth=3;cx.strokeStyle=c.panel;cx.stroke();
  if(sp.naturalWidth){cx.save();cx.translate(px,py-H*.93);if(left)cx.scale(-1,1);cx.shadowColor=c.halo;cx.shadowBlur=6*r;cx.drawImage(sp,-Wd*.5,0,Wd,H);cx.restore()}}
  /* scale */
  const step=[.1,.2,.5,1,2,5,10,20,50,100,200,500].find(s=>s/M.u*k>48)||500,sl=step/M.u*k;cx.font='14px Figtree,system-ui,sans-serif';const st=step<1?step*1000+' m':step+' km';cx.lineWidth=5;cx.strokeStyle=c.halo;const x1=w-14,y1=h-14;cx.beginPath();cx.moveTo(x1-sl,y1);cx.lineTo(x1,y1);cx.stroke();cx.lineWidth=2.5;cx.strokeStyle=c.ink;cx.stroke();cx.textAlign='right';cx.lineWidth=4;cx.strokeStyle=c.halo;cx.strokeText(st,x1,y1-13);cx.fillStyle=c.ink;cx.fillText(st,x1,y1-13);cx.textAlign='left';
}
const zoom=(f,sx,sy)=>{const w=cv.clientWidth,h=cv.clientHeight;sx=sx??w/2;sy=sy??h/2;const wx=V.x+(sx-w/2)/V.k,wy=V.y+(sy-h/2)/V.k;V.k=Math.min(KX(),Math.max(minK(),V.k*f));V.x=wx-(sx-w/2)/V.k;V.y=wy-(sy-h/2)/V.k;clamp();drawMap()};
/* fingers and mouse */
{const F=new Map();let moved=0,vx=0,vy=0,lt=0,tapT=0,tapX=0,tapY=0,gl=0;
const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);cancelAnimationFrame(gl);cancelAnimationFrame(raf);if(!F.size)moved=0;F.set(e.pointerId,pos(e));vx=vy=0;lt=e.timeStamp});
cv.addEventListener('pointermove',e=>{const o=F.get(e.pointerId);if(!o)return;const n=pos(e);
  if(F.size===1){const dx=n[0]-o[0],dy=n[1]-o[1];moved+=Math.hypot(dx,dy);if(moved<5)return;follow=false;V.x-=dx/V.k;V.y-=dy/V.k;const dt=Math.max(1,e.timeStamp-lt);vx=.6*vx+.4*dx/dt;vy=.6*vy+.4*dy/dt;lt=e.timeStamp;F.set(e.pointerId,n);drawMap()}
  else{const other=[...F].find(q=>q[0]!==e.pointerId)[1],d0=Math.hypot(o[0]-other[0],o[1]-other[1]),d1=Math.hypot(n[0]-other[0],n[1]-other[1]),m0=[(o[0]+other[0])/2,(o[1]+other[1])/2],m1=[(n[0]+other[0])/2,(n[1]+other[1])/2];moved+=9;follow=false;V.x-=(m1[0]-m0[0])/V.k;V.y-=(m1[1]-m0[1])/V.k;F.set(e.pointerId,n);vx=vy=0;zoom(d0>9?d1/d0:1,m1[0],m1[1])}});
const upP=e=>{const o=F.get(e.pointerId);if(!o)return;F.delete(e.pointerId);if(F.size||e.type==='pointercancel')return;
  if(moved<8){const [x,y]=o,h=hits.find(q=>x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]);if(h){pop([h[4]]);return}
    if(e.timeStamp-tapT<320&&Math.hypot(x-tapX,y-tapY)<30){follow=false;zoom(2,x,y);tapT=0}else{tapT=e.timeStamp;tapX=x;tapY=y}return}
  if(!reduce&&e.timeStamp-lt<60&&Math.hypot(vx,vy)>.15){let t0=performance.now();const g=t=>{const dt=Math.min(40,Math.max(0,t-t0));t0=t;V.x-=vx*dt/V.k;V.y-=vy*dt/V.k;const f=Math.exp(-dt/260);vx*=f;vy*=f;drawMap();if(Math.hypot(vx,vy)>.02)gl=requestAnimationFrame(g)};gl=requestAnimationFrame(g)}};
cv.addEventListener('pointerup',upP);cv.addEventListener('pointercancel',upP);
cv.addEventListener('wheel',e=>{e.preventDefault();follow=false;zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),...pos(e))},{passive:false});
for(const g of['gesturestart','gesturechange'])cv.addEventListener(g,e=>e.preventDefault());
cv.addEventListener('keydown',e=>{const s=60/V.k,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(m){e.preventDefault();follow=false;V.x+=m[0];V.y+=m[1];drawMap()}else if(e.key==='+'||e.key==='=')zoom(1.6);else if(e.key==='-')zoom(1/1.6)});
}
function drawProf(){
  const el=$('prof'),w=el.clientWidth,h=190;if(!w||!ST.length)return;const d=dist(),s=stageAt(d),pts=[];for(let i=s.i0;i<=s.i1;i++)pts.push([CUM[i]-s.a,P[i][2]]);
  const lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1])),pad=Math.max(20,(hi-lo)*.1),x=v=>2+v/s.len*(w-4),y=v=>150-(v-lo+pad)/(hi-lo+2*pad)*112;
  const me=at(d),mx=x(d-s.a),my=y(me.ele),f=n=>n.toFixed(1),line=pts.map(p=>f(x(p[0]))+' '+f(y(p[1]))).join('L'),done=pts.filter(p=>p[0]<=d-s.a).map(p=>f(x(p[0]))+' '+f(y(p[1]))).join('L');
  const anc=mx<70?'start':mx>w-70?'end':'middle';
  el.setAttribute('viewBox','0 0 '+w+' '+h);
  el.innerHTML='<path d="M'+line+'L'+f(w-2)+' 160L2 160Z" fill="var(--bg)"/><path d="M'+done+'L'+f(mx)+' '+f(my)+'L'+f(mx)+' 160L2 160Z" fill="var(--blue)"/><path d="M'+line+'" fill="none" stroke="var(--ink)" stroke-width="2"/><circle cx="'+f(mx)+'" cy="'+f(my)+'" r="7" fill="var(--blue)" stroke="var(--panel)" stroke-width="3"/><path d="M'+f(mx)+' 22V'+f(my-9)+'" stroke="var(--blue)" stroke-width="2"/><g fill="var(--ink)" font-size="15"><text x="'+f(Math.max(2,Math.min(w-2,mx)))+'" y="16" text-anchor="'+anc+'" font-weight="700">'+Math.round(me.ele)+' m</text><text x="2" y="182">'+s.from+'</text><text x="'+(w-2)+'" y="182" text-anchor="end">'+s.to.replace(/&/g,'&amp;')+'</text></g>';
  $('pt').textContent=s.from+' to '+s.to;$('ps').textContent=km(s.len)+' stage, from '+Math.round(lo)+' m to '+Math.round(hi)+' m above sea level';
}
var raf=0;var moving=false;
function head(){
  const d=dist(),s=stageAt(d),p=at(d),ll=p.lat.toFixed(5)+','+p.lon.toFixed(5);
  $('pct').textContent=km(d)+' of '+km(TOTAL);
  $('place').textContent=d>=TOTAL?'You have reached '+(S.cur==='f'?'Rome':M.end):d-s.a<.05?'You are in '+s.from:km(d-s.a)+' past '+s.from;
  const nx=SP.find(q=>q.p&&q.km>d+.05);
  const rail=M.real&&d>.05?' Your train has covered '+fmt(d*M.real)+' km.':'';
  $('sub').textContent=d>=TOTAL?fmt(steps())+' steps on this trail.':(s.b-d).toFixed(1)+' km to '+s.to+'.'+(nx?' Next photo stop: '+nx.t+', in '+km(nx.km-d)+'.':'')+rail;
  $('gmap').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ll);
  $('pano').href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+encodeURIComponent(ll);
  $('coord').textContent='Your exact spot: '+ll.replace(',',', ')+', '+Math.round(p.ele)+' m up.';
}
function render(was){
  head();const d=dist(),s=stageAt(d);
  const A=on();$('toggle').textContent=!A?'Start walk':S.active.end?'Save walk':'Stop walk';$('toggle').disabled=!ready;$('run').hidden=$('cancel').hidden=!A;$('count').hidden=!A||S.active.end||counting;$('lsteps').textContent=fmt(live());tick();
  $('man').hidden=!(typing||A&&(S.active.end||hasFrom()));$('typ').hidden=!$('man').hidden;$('rl').textContent=!A?'Steps today, from the Health app (optional)':hasFrom()?'Steps today, from the Health app now':'Steps on this walk, if you want to type them';
  SP.forEach((q,i)=>{const e=$('c'+i);if(e)e.textContent=q.km<=d+.05?'You’ve been here. Tap for a postcard':'In '+km(q.km-d)});
  $('stages').innerHTML=ST.map(q=>{const f=Math.max(0,Math.min(1,(d-q.a)/q.len));return '<li class="'+(q===s&&d<TOTAL?'now':'')+'"><div><span>'+q.from+' to '+q.to+(q.hop?' <span class="soft">(after a '+q.hop+' ride)</span>':'')+'</span><span class="soft">'+km(q.len)+'</span></div><i><b style="width:'+(f*100).toFixed(1)+'%"></b></i></li>'}).join('');
  drawLog();drawProf();
  cancelAnimationFrame(raf);
  if(typeof was==='number'&&!reduce){const t0=performance.now(),go=t=>{moving=true;const u=Math.min(1,Math.max(0,(t-t0)/1600));shown=was+(d-was)*(1-(1-u)**3);if(follow)centre(shown);drawMap();if(u<1)raf=requestAnimationFrame(go);else{moving=false;drawMap()}};raf=requestAnimationFrame(go)}else{shown=d;if(follow)centre(d);drawMap()}
}
let editing='',typing=false;
function drawLog(){
  const W0=mine(),tt=W0.reduce((a,w)=>a+secs(w),0),dk=W0.reduce((a,w)=>a+w.steps*w.stride/1e5,0);$('sum').innerHTML=[['Total time',hms(tt)],['Steps',fmt(W0.reduce((a,w)=>a+w.steps,0))],['Distance',km(dk)],['Walks',W0.length]].map(q=>'<div><b>'+q[1]+'</b><span class="soft">'+q[0]+'</span></div>').join('');
  const L=$('log');L.textContent='';
  if(!W0.length){const li=document.createElement('li');li.textContent='No walks here yet. '+M.first;L.append(li);return}
  for(const w of [...W0].sort((a,b)=>b.t-a.t).slice(0,60)){
    const li=document.createElement('li'),sp=document.createElement('span'),b=(t,f,l)=>{const e=document.createElement('button');e.textContent=t;e.setAttribute('aria-label',l||t);e.onclick=f;return e};
    const dt=new Date(w.t).toLocaleDateString('en-IE',{weekday:'short',day:'numeric',month:'short'}),sec=secs(w);
    if(editing===w.id){const i=document.createElement('input');i.id='ed';i.inputMode='numeric';i.value=w.steps;i.setAttribute('aria-label','Steps for '+dt);sp.textContent=dt;li.append(sp,i,b('Save',()=>{const n=num(i.value);if(!(n>=0&&n<200000)){say('Enter the steps as a number.');return}w.steps=n;editing='';put(w.id,w);render()}),b('Remove',()=>{S.walks=S.walks.filter(q=>q!==w);editing='';put(w.id,null);say('Walk removed.');render()}));}
    else{sp.textContent=dt+': '+fmt(w.steps)+' steps, '+(w.steps*w.stride/1e5).toFixed(2)+' km'+(sec?', time '+hms(sec):'');li.append(sp,b('Edit',()=>{editing=w.id;drawLog();$('ed').focus()},'Edit walk on '+dt))}
    L.append(li)}
}
function tick(){if(!on())return;const a=S.active;$('clock').textContent=hms(Math.max(0,Math.floor(((a.end||Date.now())-a.t)/1e3)));$('cl').textContent=a.end?'total time, stopped':'walking';$('since').textContent='Started at '+new Date(a.t).toLocaleTimeString('en-IE',{hour:'2-digit',minute:'2-digit'})+(hasFrom()?', from a Health total of '+fmt(a.from):'')+(counting?'. Counting with the motion sensor: keep the screen on.':'')}
setInterval(tick,1000);
/* ---------- controls ---------- */
$('toggle').onclick=press;$('typ').onclick=()=>{typing=true;render();$('reading').focus()};$('count').onclick=()=>motionOn(true);
$('reading').onkeydown=e=>{if(e.key==='Enter')$('toggle').click()};
$('cancel').onclick=()=>{S.active=null;typing=false;motionOff();saveMain();say('Walk cancelled. No steps were added.');render()};
$('me').onclick=()=>{follow=true;V.k=Math.max(V.k,K0());centre(shown);drawMap()};
$('whole').onclick=()=>{follow=false;V.k=Math.min((cv.clientWidth-(S.cur==='l'?140:70))/(ext[2]-ext[0]),(cv.clientHeight-130)/(ext[3]-ext[1]));V.k=Math.max(V.k,minK());V.x=(ext[0]+ext[2])/2+(S.cur==='l'?28/V.k:0);V.y=(ext[1]+ext[3])/2+22/V.k;drawMap()};
$('zin').onclick=()=>zoom(1.8);$('zout').onclick=()=>zoom(1/1.8);
$('add').onclick=()=>{const n=num($('extra').value);if(!ready||!(n>0&&n<200000)){say('Enter the steps as a number above zero.');return}const was=dist(),st0=new Set(stamps(S.cur).filter(s=>s.at).map(s=>s.n)),t=Date.now(),w={id:'w'+t,t,end:t,steps:n,stride:S.stride,r:S.cur};S.walks.push(w);put(w.id,w);$('extra').value='';follow=true;crossed(was,dist());if(stamps(S.cur).some(s=>s.at&&!st0.has(s.n)))party();say('Added '+fmt(n)+' steps. '+where());render(was)};
const link=APP+'#steps-';$('link').textContent=link;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('copy').textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('link'));getSelection().removeAllRanges();getSelection().addRange(r);$('copy').textContent='Selected, now copy it'}};
addEventListener('hashchange',fromHash);
const ro=new ResizeObserver(()=>{drawMap();drawProf()});ro.observe($('map'));ro.observe($('prof'));
const mo=new MutationObserver(drawMap);mo.observe(document.documentElement,{attributes:true});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',drawMap);document.fonts?.ready.then(drawMap);
setInterval(()=>{if(page==='home')scene()},6e5);
/* ---------- opening a walk ---------- */
$('pick').onclick=e=>{const b=e.target.closest('button');if(b)openWalk(b.dataset.w)};
$('next').onclick=()=>openWalk($('next').dataset.w);
$('back').onclick=()=>show('home');
const data=id=>window.DATA?.[id]?Promise.resolve(window.DATA[id]):new Promise((ok,no)=>{const e=document.createElement('script');e.src='walk_'+id+'.js';e.onload=()=>ok(window.DATA[id]);e.onerror=no;document.head.append(e)});
async function openWalk(id){
  const w=WALKS.find(q=>q.id===id);let D;
  try{D=await data(id)}catch{$('tot').textContent='That walk couldn’t load. Check your connection and tap it again.';return}
  if(S.cur!==id||M!==w){if(S.cur!==id){S.cur=id;if(ready)saveMain()}M=w}
  SP=D.spots;unpack(w,D.path);setMap(w,D);drawCards();say('');editing='';$('reading').value='';$('wname').textContent=w.name;
  typing=false;show('walk');follow=true;V.k=K0();render();
}
/* ---------- boot: never act on steps until saved walks have loaded ---------- */
const take=(main,walks)=>{if(main){if(main.stride>=30)S.stride=main.stride;S.active=main.active||null;S.last=main.last||'';if(WALKS.some(w=>w.id===main.cur))S.cur=main.cur}S.walks=walks.filter(w=>w&&w.steps>=0&&w.stride>0)};
/* walks that couldn't reach the account last time are kept here, and sent again */
function rescue(id){const l=local();if(!l?.dirty||l.uid!==id)return;const have=new Set(S.walks.map(w=>w.id)),miss=(l.walks||[]).filter(w=>w&&w.stride>0&&!have.has(w.id));
  S.walks.push(...miss);S.active=l.active||null;S.last=l.last||'';if(WALKS.some(w=>w.id===l.cur))S.cur=l.cur;dirty=false;miss.forEach(w=>put(w.id,w));saveMain()}
async function boot(){
  const slowT=setTimeout(()=>{if(!ready){$('tot').textContent='Still loading. This needs a connection, and will carry on when your saved walks arrive.'}},10000);
  const [d,u]=window.claude?.use?await Promise.all([claude.use('db'),claude.use('user')]).catch(()=>[]):[];
  const id=u&&await Promise.resolve(u.id()).catch(()=>null);
  if(d&&id){
    base='data/users/'+id+'/';uid=id;
    for(let n=0;;n++){try{const s=await d.collection('data/users/'+id).get();if(s.metadata?.fromCache&&!s.docs.length&&n<5)throw 0;
      let main=null;const ws=[];s.docs.forEach(x=>x.id==='main'?main=x.data():ws.push({...x.data()}));db=d;take(main,ws);$('store').textContent=SAVED;rescue(id,!!main);break}catch{await new Promise(r=>setTimeout(r,Math.min(15000,1500*(n+1))))}}
  }else{const l=local();if(l)take(l,l.walks||[]);$('store').textContent=IN_CLAUDE?HERE+' Sign in to Claude to keep them safe.':'Your walks are saved on this device, in this browser. Clearing its website data removes them.'}
  if(window.claude?.use)claude.use('downloads').then(d=>dl=d).catch(()=>{});
  if(window.claude?.use)claude.use('permissions').then(p=>perms=p).catch(()=>{});
  clearTimeout(slowT);ready=true;let asked=0;try{asked=sessionStorage.getItem('ask');sessionStorage.removeItem('ask')}catch{}
  if(S.active&&!/^#steps-/.test(location.hash)){await openWalk(S.active.r||'f');if(live()<1&&asked&&!S.active.end)say('Your walk has started. Tap “Count my steps” to begin counting.')}else show('home');fromHash();
}
show('home');boot().then(newer);if(!IN_CLAUDE)$('store').insertAdjacentHTML('afterend','<p>Version '+VERSION+'</p>');

}
