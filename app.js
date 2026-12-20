/* Бумажный театр: каждый лист – отдельный слой со своей глубиной и движением */
const $=s=>document.querySelector(s),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>k*k*(3-2*k),sin=Math.sin,cos=Math.cos,PI=Math.PI;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=390,A=400,OLD=1120,D=751,SH=D-OLD,CUT1=284,SH2=SH-CUT1,SH3=SH2-540,H=4334+D-824,world=$('#world'),wrap=$('#wrap');
/* ---------- язык: текст пишется по-русски, английский берётся из en.js ---------- */
const memo=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};let lang=memo('lang')||(/^(ru|uz|kk|ky|tg|be|uk)/i.test(navigator.language||'ru')?'ru':'en');const EN=lang==='en';document.documentElement.lang=EN?'en':'ru';
const RX=EN&&new RegExp(Object.keys(EN_TEXT).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g'),XM=new Map,TR=s=>{if(!EN||!s)return s;let v=XM.get(s);if(v===undefined){v=s.replace(RX,m=>EN_TEXT[m]);if(XM.size<400)XM.set(s,v)}return v};
const setLang=v=>{try{localStorage.setItem('lang',JSON.stringify(v))}catch(e){}location.reload()};
const HT=HOTEL,PHONE=HT.phone.replace(/[^+\d]/g,''),BOT=HT.bot,VAR=['day','sunset','night'];
const L={},ORD=[];let MINI;let S=1,U=0,vh=innerHeight,scr=0,sv=0,tod=1,T=0,GY=0,ROOT=world,VW=0,view=0;
if(EN){document.title=TR(document.title);for(const e of document.querySelectorAll('#bar button,[aria-label]')){if(e.getAttribute('aria-label'))e.setAttribute('aria-label',TR(e.getAttribute('aria-label')));else e.textContent=TR(e.textContent)}}
/* ---------- слои ---------- */
// k – глубина: больше нуля дальше от зрителя, меньше нуля ближе
function layer(n,o={}){if(o.id)n=o.id;const m=MAP[o.src||n];if(!m)return;const one=!m.day,r=m.sunset,e=document.createElement(o.tag||'div');e.className='l';
  const q={n,e,m,one,x:o.x??r[0],y:(o.y??r[1])+(o.free?0:GY),vw:VW,w:r[2],h:r[3],k:o.k||0,hero:o.hero,f:o.f,px:o.px??50,py:o.py??50,par:o.par,im:[],pad:o.pad||0,free:o.free};
  e.style.width=r[2]+'px';e.style.height=r[3]+'px';e.style.transformOrigin=`${q.px}% ${q.py}%`;
  (one?[1]:[0,1,2]).forEach(i=>{if(!m[VAR[i]]){q.cross=1;return}const im=new Image;im.alt='';im.decoding='async';im.dataset.s=`img/${o.src||n}-${VAR[i]}.webp`;im.dataset.p=GRP(o.src||n,VAR[i],one);if(!one){const v=m[VAR[i]];if(v&&v.some((a,j)=>Math.abs(a-r[j])>.6)){im.style.cssText=`left:${v[0]-r[0]}px;top:${v[1]-r[1]}px;width:${v[2]}px;height:${v[3]}px`;q.cross=1}}e.append(im);q.im[i]=im});
  if(o.cross)q.cross=1;(o.in||ROOT).append(e);L[n]=q;ORD.push(q);return q}
const HERO=new Set('sky sun cla clb mnt ha hb hc hotel snow'.split(' ')),HOUSE=new Set('house yard yard2 singer swing'.split(' ')),LOW=new Set('bottle bst bub chest deepb foot rays sand sandA shaft shoal tag tk0 tk1 tk2 weed1 weed2 weed3 weed4 weed6 wl0 wl1 wl2'.split(' ')),GRP=(n,t,one)=>one?(LOW.has(n)?'base':'top'):(HERO.has(n)?'a_':HOUSE.has(n)?'h_':'b_')+t;const SP={},asked={};window.PACK=o=>{Object.assign(SP,o);feed()};
const ask=k=>{if(asked[k])return;asked[k]=1;const s=document.createElement('script');s.src=k+'.js';s.onerror=()=>{s.remove();setTimeout(()=>{asked[k]=0},3000)};document.body.append(s)};
const load=im=>{if(!im||im.src)return;const k=im.dataset.s.slice(4,-5);if(SP[k])im.src=SP[k];else ask(im.dataset.p)};
const add=(h,p=ROOT)=>{p.insertAdjacentHTML('beforeend',TR(h));return p.lastElementChild};
const sw=(a,s,p=0)=>t=>({r:sin(t*s+p)*a});
const local=(n,x,y,f,o={})=>{const m=MAP[n].sunset;return layer(o.id||n,{src:n,x:x-m[2]/2,y:y-m[3]/2,f,...o})};
/* небо и отель */
const SUMMER=(m=>m>4&&m<10)(new Date(Date.now()+5*36e5).getUTCMonth()+1),HK={hero:1};
layer('sky',{k:.42,...HK});layer('sun',{k:.36,...HK,cross:1,f:t=>({s:1+sin(t*.7)*.008})});
layer('cla',{k:.30,...HK,cross:1,f:t=>({x:sin(t*.13)*22})});layer('mnt',{k:.27,...HK});layer('clb',{k:.22,...HK,cross:1,f:t=>({x:sin(t*.17+2)*18})});
layer('ha',{k:.20,...HK});layer('hb',{k:.15,...HK});layer('hc',{k:.10,...HK});layer('hotel',{k:.05,...HK});
world.append(Object.assign(document.createElement('div'),{id:'sky'}));
add(`<div id="logo"><img src="img/logoh.webp" alt="Ugam Michelen Hotel &amp; Resort"><img class="d" src="img/logod.webp" alt=""></div>`);
add(`<div id="lng" role="group" aria-label="Язык / Language"><button lang="ru" class="${EN?'':'on'}" aria-pressed="${!EN}">Рус</button><button lang="en" class="${EN?'on':''}" aria-pressed="${EN}">Eng</button></div>`).onclick=e=>{const b=e.target.closest('button');if(b&&b.lang!==(EN?'en':'ru'))setLang(b.lang)};
add('<h1 class="t" id="hi"></h1>');add('<p class="t c" id="now"><b></b></p>');
for(const[t,x,y,r,d]of[['Об отеле',100,398,1,'hotel'],['Ресторан',52,472,0,'menu'],['Бассейн',84,524,0,'spa'],...(SUMMER?[['Терраса',14,506,1,'!']]:[])])add(`<button class="pin${r?' r':''}" style="${r?'right':'left'}:${x}px;top:${y-L.hotel.y}px" data-go="${d}"><b>${t}</b></button>`,L.hotel.e);
/* терраса: ёлка и фото на прищепках */
layer('snow',{k:0});
const idea=add(`<section class="t" id="idea" style="left:0;top:566px;width:390px;height:250px"><div id="track" role="slider" tabindex="0" aria-label="Время дня" aria-valuemin="6" aria-valuemax="24" style="position:absolute;left:0;top:0;width:390px;height:54px;touch-action:pan-y;cursor:grab"><img alt="" src="img/track.webp" class="" style="position:absolute;pointer-events:none;left:-5.0px;top:-16.0px;width:399.0px;height:81.0px;"><i id="knob"><img alt="" src="img/ksun.webp" class="s" style="position:absolute;pointer-events:none;left:-33.5px;top:-34.75px;width:71.0px;height:75.0px;"><img alt="" src="img/kmoon.webp" class="m" style="position:absolute;pointer-events:none;left:-32.75px;top:-32.75px;width:69.0px;height:71.0px;"></i></div>
<div id="card" style="position:absolute;left:24px;top:58px;width:342px;height:156px"><img alt="" src="img/card.webp" class="" style="position:absolute;pointer-events:none;left:-18.0px;top:-18.0px;width:382.0px;height:202.0px;"><div id="cardin"><p id="when"><span id="clock"></span><button id="toNow">к текущему времени</button></p><h3 id="iT"></h3><p id="iD"></p></div></div>
<button class="half" id="iGo" style="left:34px;top:188px"><img alt="" src="img/chipc.webp" class="" style="position:absolute;pointer-events:none;left:-12.0px;top:-12.0px;width:173.0px;height:70.0px;"><span></span></button><button class="half" id="iNext" style="left:206px;top:188px"><img alt="" src="img/chipg.webp" class="" style="position:absolute;pointer-events:none;left:-12.0px;top:-12.0px;width:173.0px;height:70.0px;"><span>Другая идея</span></button></section>`);
GY=A;layer('tree',{k:-.03,px:50,py:96,f:sw(.35,.8)});
add('<h2 class="t snowtx" style="left:24px;top:846px">Помогите<br>Деду Морозу</h2>');add('<p class="t snowtx" style="left:24px;top:940px;width:236px;line-height:1.28">Снимите 4 места в отеле. Он сделает из них открытку и откроет сундук с подарками.</p>');
// Дед Мороз: тело стоит, верх с камерой поворачивается
const DX=196,DY=1196,DK=.93,dm=add(`<div class="t" id="dm" style="left:${DX}px;top:${DY}px;width:0;height:0"><div id="dmB"><img alt="" src="img/dmc.webp" style="position:absolute;left:-54.9px;top:-93.0px;width:114.4px;height:115.3px"></div><div id="dmT"><img alt="" src="img/dmt.webp" style="position:absolute;left:-60.5px;top:-186.0px;width:125.6px;height:138.6px"><i id="glow"></i><img alt="" id="flash" src="img/flash.webp" style="position:absolute;left:-44.0px;top:-132.0px;width:88.0px;height:92.0px"></div></div>`),dmB=$('#dmB'),dmT=$('#dmT'),flash=$('#flash'),glow=$('#glow');
add(`<button class="t" id="sample" aria-label="Посмотреть пример открытки" style="left:306px;top:828px"><img src="img/sample${EN?'-en':''}.webp" alt=""><span>пример</span></button>`);
const bub=add(`<div class="t" id="bub" aria-hidden="true" style="left:216px;top:1016px"><img alt="" src="img/bubble.webp" class="" style="position:absolute;pointer-events:none;left:-8.0px;top:-8.0px;width:191.0px;height:103.0px;"><span></span></div>`);
const SPOT=HT.spots,FR=[[2.81,-2.2,70],[2.1,1.2,195],[2.81,2.6,320],[-14.99,2,70],[-15.7,-1.6,195],[-14.99,-2.8,320]],cells=[];
[0,1].forEach(row=>{layer('rope'+row,{k:-.045,f:t=>({y:sin(t*.9+row)*1.2})});
  for(let i=row*3;i<row*3+3;i++){const[cy,a,x]=FR[i],n=SPOT[i].t,py=(84.4-cy)*10,m=MAP['fr'+i].sunset,q=layer('fr'+i,{k:-.045,px:(x-m[0])/m[2]*100,py:(py-m[1])/m[3]*100,f:t=>({r:sin(t*(1.05+i*.07)+i*1.7)*1.9+swing[i].a,y:sin(t*.9+row)*1.2})});
    const w=a*PI/180,at=d=>[x-m[0]+d*10*sin(w),py-m[1]+d*10*cos(w)],[X,Y]=at(5.25),[U,V]=at(11.2);
    const c=add(`<div class="cell" style="left:${X-45}px;top:${Y-39.5}px;transform:rotate(${-a}deg)"><img class="sc" alt="" src="img/sc${i}.webp">${SPOT[i].sample?`<img class="smp" alt="" src="ph/${SPOT[i].sample}">`:''}<img class="my" alt=""><i></i><b class="pl"><img alt="" src="img/plus.webp" class="" style="position:absolute;pointer-events:none;left:-6.2px;top:-6.2px;width:41.3px;height:42.1px;"></b><b class="tk"><img alt="" src="img/tick.webp" class="" style="position:absolute;pointer-events:none;left:-6.2px;top:-6.2px;width:41.3px;height:42.1px;"></b></div>`,q.e);cells.push(c);
    add(`<span class="lab" style="left:${U-49}px;top:${V-18}px;width:98px;height:36px;transform:rotate(${-a}deg)">${n}</span>`,q.e);add(`<button class="hit" data-spot="${i}" aria-label="${n}"></button>`,q.e)}});
const swing=FR.map(()=>({a:0,v:0}));
const BM=MAP.btn.sunset;function button(y,t,id,href){const e=add(`<${href?'a':'button'} class="btn" ${id?`id="${id}"`:''} ${href?`href="${href}" target="_blank" rel="noopener" `:''}style="left:30px;top:${y}px;text-decoration:none"><img alt="" src="img/btn-sunset.webp" style="left:${BM[0]-30}px;top:${BM[1]-1148}px;width:${BM[2]}px;height:${BM[3]}px"><span>${t}</span></${href?'a':'button'}>`);return e}
const CHY=932,chest=add(`<button class="t" id="chest" style="left:74px;top:1196px"><span id="chr"><img alt=""  src="img/chr.webp" style="left:-112.0px;top:-168.0px;width:228.0px;height:127.2px"></span><span id="cho"><img alt=""  src="img/cho.webp" style="left:-73.0px;top:-119.0px;width:151.0px;height:83.0px"></span><span id="chg"><img alt=""  src="img/chg.webp" style="left:-59.0px;top:-99.0px;width:125.0px;height:86.0px"></span><span><img alt=""  src="img/chb.webp" style="left:-74.0px;top:-68.0px;width:153.0px;height:84.0px"></span><i id="seam"></i><span id="chl"><img alt=""  src="img/chl.webp" style="left:-73.0px;top:-107.0px;width:151.0px;height:70.0px"></span>${[0,1,2,3].map(i=>`<b style="left:${i*26-39}px;--x:${[0,6,-6,0][i]}px;--r:${[84,97,-82,-99][i]}deg"><img alt="" src="img/lock.webp" style="left:-16.5px;top:-5.0px;width:33.0px;height:41.4px"></b>`).join('')}<i class="hitc"></i></button>`),fly=add('<div class="t ink" id="fly" aria-hidden="true"></div>');
const mkB=button(1560,'Сделать первое фото','mk');add('<p class="t snowtx" style="left:24px;top:1630px;width:342px;font-size:16px;line-height:1.3">Один подарок на номер. Выдадим на ресепшн, когда покажете историю с отметкой @ugam_michelen. Фото остаются в телефоне.</p>');
/* чем заняться: домик, который открывается отдельным экраном */
{const m=MAP.house.sunset,k=.43;GY=0;const q=layer('mini',{src:'house',x:0,y:0});q.e.remove();ORD.splice(ORD.indexOf(q),1);const b=add(`<button class="t" id="openHouse" aria-label="Чем заняться" style="left:204px;top:1722px;width:168px;height:300px"></button>`);const c=document.createElement('div');c.className='l';c.style.cssText=`position:absolute;left:0;top:0;width:${m[2]}px;height:${m[3]}px;transform-origin:0 0;transform:scale(${k})`;c.append(...q.e.childNodes);b.append(c);q.y=1722;q.h=300;q.f=null;q.mini=1;MINI=q;
add(`<h2 class="t snowtx" style="left:24px;top:1728px">Чем<br>заняться</h2>`);add(`<p class="t snowtx" style="left:24px;top:1824px;width:165px;line-height:1.3">6 комнат в доме, двор ждёт лета</p>`);add(`<button class="half" id="openHouse2" style="left:24px;top:1890px"><img alt="" src="img/chipg.webp" class="" style="position:absolute;pointer-events:none;left:-12.0px;top:-12.0px;width:173.0px;height:70.0px;"><span>Открыть дом</span></button>`)}
GY=SH;
/* набережная: снежки и рыбак */
layer('hill2',{k:-.04});layer('snowman',{k:-.04,px:50,py:98,f:sw(1.1,1.1)});
let shot=0;const who=t=>{const c=t%5;return c<2.5?{a:0,t:c}:{a:1,t:c-2.5}},arm=t=>t<.55?-34*sm(t/.55):t<.75?mix(-34,62,(t-.55)/.2):t<1.5?mix(62,0,sm((t-.75)/.75)):0,hop=t=>t>1.45&&t<1.85?sin((t-1.45)/.4*PI):0;
const P=(n,x,y,o)=>{const m=MAP[n].sunset;return layer(n,{k:-.04,px:(x-m[0])/m[2]*100,py:(y-m[1])/m[3]*100,...o})};
const cy=v=>(203.4-v)*10+(v>-125?SH:v>-225?SH2:SH3);
P('p1a',60.1,cy(-35.84)-SH,{f:t=>{const w=who(t);return{r:w.a?0:arm(w.t),y:w.a?-hop(w.t)*7:0}}});P('p1',52,cy(-39.2)-SH,{f:t=>{const w=who(t);return{r:w.a?hop(w.t)*-6:sin(cl(w.t,0,1.2)/1.2*PI)*4,y:w.a?-hop(w.t)*7:0}}});
P('p2a',294,cy(-34.5)-SH,{f:t=>{const w=who(t);return{r:w.a?-arm(w.t):0,y:w.a?0:-hop(w.t)*7}}});P('p2',302,cy(-37.8)-SH,{f:t=>{const w=who(t);return{r:w.a?sin(cl(w.t,0,1.2)/1.2*PI)*-4:hop(w.t)*6,y:w.a?0:-hop(w.t)*7}}});
const X1=74,Y1=cy(-34),X2=288,Y2=cy(-33.4);
local('ball',0,0,t=>{const w=who(t),k=(w.t-.66)/.82;if(k<0||k>1)return{o:0};const d=w.a?1-k:k;return{x:mix(X1,X2,d),y:mix(Y1,Y2,d)-sin(k*PI)*34,s:.95,o:1}},{k:-.04,free:1});
[0,1,2,3,4].forEach(i=>local('ball',0,0,t=>{const w=who(t),k=(w.t-1.48)/.5;if(k<0||k>1)return{o:0};const a=i*1.25+.4;return{x:(w.a?X1-6:X2+6)+cos(a)*k*22,y:(w.a?Y1:Y2)+sin(a)*k*16+k*k*18,s:.34*(1-k*.6),o:1-k}},{id:'puff'+i,k:-.04,free:1}));
layer('bank',{k:-.05});layer('angler',{k:-.05,px:34,py:92,f:sw(.9,.9)});layer('stones',{k:-.05});
/* река: листы волн качаются, кораблики стоят между ними */
const BT={2:['Бассейн и SPA','Часы работы','spa'],3:['Об отеле','Правила, услуги, карта','hotel']},wav=i=>t=>({x:sin(t*.55+i*.95)*13,y:sin(t*.85+i*1.3)*2.6});
[0,2,3,5,7,8,10,12,13,15,17,18,20].forEach((w,i)=>{const n='w'+String(w).padStart(2,'0'),up=(w-i)*35.6,y=MAP[n].sunset[1]-up;layer(n,{y,k:-.05*(1-i/12),f:i<12?wav(i):null});
  if(i===1)layer('ice',{k:-.048,f:t=>({x:sin(t*.4)*9,y:sin(t*.9)*2})});
  const b={6:2,10:3}[i];if(b){const m=MAP['boat'+b].sunset,q=layer('boat'+b,{y:m[1]-CUT1,k:-.05*(1-i/12),px:50,py:88,f:t=>({x:sin(t*.42+b*1.9)*11,y:sin(t*.85+i*1.3)*3.4,r:sin(t*.95+b*2)*2.3})});add(`<div class="sail" style="left:${[152,192][b%2]-95-m[0]}px;right:auto;width:190px;top:${1616+OLD+b*142-m[1]}px"><b>${BT[b][0]}</b><span>${BT[b][1]}</span></div>`,q.e);add(`<button class="hit" aria-label="${BT[b][0]}" data-go="${BT[b][2]}"></button>`,q.e)}});
GY=SH2;
/* под водой */
layer('shaft',{k:.05,f:t=>({o:.75+sin(t*.6)*.25})});layer('wl0',{k:-.01});layer('wl1',{k:-.035});layer('wl2',{k:-.06});
const bubbles=[...Array(9)].map((_,i)=>local('bub',0,0,t=>{const k=(t*(.07+i%3*.012)+i*.137)%1;return{x:[60,120,180,250,300,340,90,220,150][i]+sin(k*14+i)*9,y:mix(3560,2990,k)+D-CUT1-40,s:.5+(i%4)*.18,o:cl(k*8,0,1)*cl((1-k)*6,0,1)}},{id:'bub'+i,free:1}));
local('shoal',0,0,t=>{const p=(t*.045)%2,d=p<1?p:2-p;return{x:mix(-50,440,d),y:2972+D-CUT1+sin(t*.8)*9,fx:p<1?1:-1,s:1}},{free:1});
for(const i of[1,4,2,6,3])layer('weed'+i,{px:50,py:100,f:t=>({k:sin(t*.9+i)*6})});
add(`<div id="dim" style="top:${1462+D}px;height:${H-1462-D}px"></div>`);
add(`<h2 class="t sh" style="left:24px;top:${1528+D}px">Куда поплывём?</h2>`);add(`<h2 class="t sh" style="left:24px;top:${2296+D-CUT1}px"><span id="meal">Поймайте<br>себе ужин</span></h2>`);
// леска от удочки до крючка
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),rope=document.createElementNS(NS,'path');svg.setAttribute('class','t');svg.style.cssText=`left:0;top:0;width:390px;height:${H}px;pointer-events:none;overflow:visible`;rope.setAttribute('fill','none');rope.setAttribute('stroke','#fff3dd');rope.setAttribute('stroke-width','1.4');svg.append(rope);world.append(svg);
const MOOD={'Согреться':['Soups','Tea & hot drinks'],'Наесться':['Chicken','Beef & veal','Fish','Grill skewers','Burgers','Pasta','Pizza & pide'],'Сладкое':['Desserts','Milkshakes'],'Освежиться':['Lemonades','Iced tea','Fresh juices','Cocktails','Iced coffee']};
let mood='Наесться',last;const CH=MAP.chip0.sunset,chips=Object.keys(MOOD).map((m,i)=>{const e=add(`<button class="btn" style="left:${22+i*87.5}px;top:${cy(-152)}px;width:83.5px;height:38px;font-size:${m.length>8?14:15}px;letter-spacing:${m.length>8?-.2:0}px" aria-pressed="false"><img alt="" src="img/chip0-sunset.webp" style="left:${CH[0]-22}px;top:${CH[1]-cy(-152)+SH2}px;width:${CH[2]}px;height:${CH[3]}px"><img alt="" src="img/chip1-sunset.webp" style="left:${CH[0]-22}px;top:${CH[1]-cy(-152)+SH2}px;width:${CH[2]}px;height:${CH[3]}px"><i class="big44"></i><span style="line-height:37px">${m}</span></button>`);e.onclick=()=>{mood=m;press();cast()};e.m=m;return e});
function press(){for(const c of chips){const on=c.m===mood;c.setAttribute('aria-pressed',on);c.children[0].style.opacity=on?0:1;c.children[1].style.opacity=on?1:0}}press();
const HX=332,HY=cy(-160.4),tag={y:0,v:0,r:0,w:0,st:0},TM=MAP.tag.sunset;
layer('tag',{px:(HX-TM[0])/TM[2]*100,py:(HY-SH2-TM[1])/TM[3]*100,f:t=>({y:tag.y,r:tag.r+sin(t*.8)*.9})});const dish=add(`<div class="ink" aria-live="polite" style="position:absolute;left:${44-TM[0]}px;width:288px;top:${cy(-158.4)-SH2-TM[1]}px;height:198px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"></div>`,L.tag.e);
function pick(){const l=[];for(const k of['restaurant','bar'])for(const c of MENU[k])if(MOOD[mood].includes(c.en))l.push(...c.items);let p;do p=l[Math.random()*l.length|0];while(p===last&&l.length>1);last=p;const n=p[EN?2:0].length;dish.innerHTML=`<b style="font:400 ${n>46?24:n>30?27:30}px/1.06 Forum,serif;text-wrap:balance">${p[EN?2:0]}</b>${p[EN?3:1]&&n<60?`<span style="font-size:16px;line-height:1.28;margin-top:7px;opacity:.82;text-wrap:balance">${p[EN?3:1]}</span>`:''}<b style="font-weight:500;font-size:21px;margin-top:7px">${p[4].toLocaleString('ru-RU')} ${EN?'UZS':'сум'}</b>`}pick();
const castB=button(cy(-180.2)-0,'Закинуть ещё раз','cast');castB.onclick=()=>cast();
function cast(){if(tag.st)return;castB.disabled=true;tag.st=1;tag.v=-260;navigator.vibrate?.(12)}
function fishing(dt){if(tag.st===1){tag.v-=2600*dt;tag.y+=tag.v*dt;if(tag.y<-560){tag.st=2;tag.y=-560;tag.v=500;pick();call=1}}
  else{const w=8.2;tag.v+=(-w*w*tag.y-2*.40*w*tag.v)*dt;tag.y+=tag.v*dt;if(tag.st===2&&Math.abs(tag.y)<10){tag.st=0;castB.disabled=false;tag.w+=26;navigator.vibrate?.([20,40,20])}}
  tag.w+=(-30*tag.r-2.2*tag.w)*dt;tag.r+=tag.w*dt}
/* форель: плавает туда и обратно, на краю разворачивается, как бумажная фигурка */
const TB=MAP.tbody.sunset,TL=MAP.ttail.sunset,FX=93,FY=cy(-193.2),fish=document.createElement('button');fish.className='l';fish.setAttribute('aria-label',TR('Форель'));fish.style.cssText='width:1px;height:1px';world.append(fish);
const tail=add(`<img alt="" src="img/ttail-sunset.webp" style="left:${TL[0]-FX}px;top:${TL[1]-FY+SH2}px;width:${TL[2]}px;height:${TL[3]}px;transform-origin:100% 50%">`,fish),body=add(`<img alt="" src="img/tbody-sunset.webp" style="left:${TB[0]-FX}px;top:${TB[1]-FY+SH2}px;width:${TB[2]}px;height:${TB[3]}px">`,fish);add('<i style="position:absolute;left:-60px;top:-34px;width:120px;height:70px"></i>',fish);
const F={x:90,y:FY,dir:1,turn:1,v:34,ph:0,a:0,boost:0};let call=0;fish.onclick=()=>{F.boost=1;navigator.vibrate?.([10,30,10])};
function swim(dt,t){F.boost=Math.max(0,F.boost-dt*.5);const top=cy(-190.5),bot=cy(-204);
  const sp=(34+F.boost*170)*(.8+.25*sin(t*1.1));
  if(F.x>306&&F.dir>0)F.dir=-1;if(F.x<84&&F.dir<0)F.dir=1;
  F.turn+=(F.dir-F.turn)*(1-Math.exp(-dt*4.2));F.x+=F.turn*sp*dt;
  let gy=mix(top,bot,.5+.42*sin(t*.31+1));if(call>0){call-=dt*.3;gy=top}const py=F.y;F.y+=(gy-F.y)*(1-Math.exp(-dt*1.1));const vy=(F.y-py)/Math.max(dt,.001);
  F.ph+=dt*(5.2+F.boost*14);const tilt=cl(vy*.35,-16,16)*Math.sign(F.turn||1);F.a+=(tilt-F.a)*(1-Math.exp(-dt*3));
  fish.style.transform=`translate3d(${F.x.toFixed(1)}px,${(F.y+sin(F.ph*.5)*2.5).toFixed(1)}px,0) scaleX(${(Math.abs(F.turn)<.06?.06*Math.sign(F.turn||1):F.turn).toFixed(3)}) rotate(${(F.a+sin(F.ph)*2.2).toFixed(2)}deg)`;
  tail.style.transform=`scaleX(${(.86+.2*cos(F.ph)).toFixed(3)}) rotate(${(sin(F.ph-.9)*15).toFixed(1)}deg)`}
/* дно */
layer('sandA',{k:.03});layer('sand',{k:0});GY=SH3;
layer('deepb',{k:0});layer('bst',{k:0});layer('bottle',{px:45,py:70,f:t=>({r:sin(t*.8)*4.5,y:sin(t*1.1)*4,x:sin(t*.5)*6})});
add(`<h2 class="t sh" style="left:24px;right:20px;top:${cy(-288)}px">Как проходит ваш отдых?</h2>`);add(`<p class="t sh" style="left:24px;top:${cy(-296.9)}px;width:330px;line-height:1.25">Напишите, что понравилось, а что нет.</p>`);
layer('foot',{k:0});button(cy(-313.6),'Оставить отзыв в Telegram','',BOT);
add(`<p class="t c" style="top:${cy(-326.4)}px;line-height:1.6">Чарвак, ул. А. Тоджиев, 41<br><a href="https://yandex.uz/maps/-/CXwkrCJ-" target="_blank" rel="noopener" style="display:inline-block;padding:4px 10px;text-underline-offset:4px">Открыть на карте</a> <a href="https://www.instagram.com/ugam_michelen/" target="_blank" rel="noopener" style="display:inline-block;padding:4px 10px;text-underline-offset:4px">Instagram</a></p>`);
$('#tel').onclick=()=>{sheet(`<h3>Ресепшн</h3><p>Мы на связи круглые сутки</p><p class="bigh">${HT.phone}</p><a class="gb" href="tel:${PHONE}">Позвонить</a><button class="gb lt" data-wifi>Пароль от Wi‑Fi</button><p class="mn">Отзывы читает команда отеля</p>`);const w=$('#sheet [data-wifi]');if(w)w.onclick=wifi};
GY=0;
/* чем заняться: дом в разрезе и двор */
const HV=$('#hv'),HW=$('#hw'),HY0=1176;ROOT=HW;VW=1;GY=-HY0;
layer('sky',{id:'hsky',src:'sky',y:HY0-250});layer('snow',{id:'hsnow',src:'snow',y:HY0+14});layer('house',{k:0});
add(`<h2 class="t snowtx" style="left:24px;top:${1236-HY0+10}px">Чем заняться</h2>`);add(`<p class="t snowtx" style="left:24px;top:${1283-HY0+8}px;line-height:1.25;white-space:nowrap">Загляните в окна. Двор ждёт лета</p>`);
add(`<div class="t more" style="left:24px;top:${1283-HY0+44}px">${[['kids','Детская'],['pool','Бассейн'],['gym','Зал']].map(([k,n])=>`<button data-svc="${k}">${n}</button>`).join('')}</div>`);addEventListener('click',e=>{const b=e.target.closest('[data-svc]');if(b)svc(b.dataset.svc)});
const RM={},room=(n,x,y,w=160)=>add(`<span class="lab snowtx" style="left:${x-w/2}px;top:${y-18-HY0}px;width:${w}px;height:36px">${n}</span>`);
[['Компьютерный клуб',105,1585],['PlayStation',285,1585],['Караоке',105,1742],['Настольный теннис',285,1742],['Финская сауна',105,1899],['Турецкий хамам',285,1899]].forEach((a,i)=>RM[['pc','ps','kar','ten','sau','ham'][i]]=room(...a));
layer('disco',{px:50,py:0,f:t=>({r:sin(t*1.3)*5,s:1})});
[0,1].forEach(i=>local('note',105+i*26,1660,t=>{const k=(t*.32+i*.5)%1;return{x:(i?14:-14)+sin(k*9+i)*7,y:-k*64+14,r:sin(k*8)*14,s:.45+.3*sin(k*PI),o:sin(k*PI)}},{id:'note'+i}));
local('pball',285,1690,t=>{const k=(t*.78)%2,d=k<1?k:2-k,b=Math.abs(sin(k*PI*1));return{x:mix(-38,38,d),y:-26*b+12+(d>.45&&d<.55?0:0),s:.8}});
[0,1,2].forEach(i=>local('steam',[52,66,40][i],1826,t=>{const k=(t*.22+i*.33)%1;return{x:sin(k*6+i)*4,y:-k*44+8,s:.55+k*.35,o:sin(k*PI)*.8}},{id:'steam'+i}));
layer('yard',{k:-.02});layer('singer',{k:-.02,px:48,py:97,f:t=>({r:sin(t*2.2)*3.2,y:-Math.abs(sin(t*2.2))*2})});
const ylab=(n,x,y,w,q)=>{const e=room(n,x,y,w);q.lb=(q.lb||[]);q.lb.push(e)};
ylab('Караоке',78,2139,140,L.yard);ylab('Кинотеатр',270,2141,220,L.yard);
layer('yard2',{k:-.03});layer('swing',{k:-.03,px:40,py:3,f:t=>({r:sin(t*1.7)*11})});
local('fball',90,2266,t=>{const k=(t%4.2)/4.2,a=cl(k/.2,0,1),b=cl((k-.55)/.45,0,1);return{x:mix(sin(a*PI/2)*20,0,sm(b)),y:mix(-sin(a*PI/2)*76+Math.abs(sin(cl((k-.2)/.35,0,1)*PI*2))*-12,0,sm(b)),s:mix(mix(1,.62,a),1,sm(b)),r:k*720}},{k:-.03});
ylab('Футбол',90,2335,170,L.yard2);ylab('Площадка',296,2335,170,L.yard2);
L.yard.lb.concat(L.yard2.lb).forEach(e=>HW.append(e));
L.yard.lb.concat(L.yard2.lb).forEach(e=>e.insertAdjacentHTML('beforeend',TR('<em>летом</em>')));
[['pc',25,274],['ps',205,274],['kar',25,431],['ten',205,431],['sau',25,588],['ham',205,588]].forEach(([k,x,y])=>{const s=HT.services.find(s=>s.k===k);add(`<button class="t" aria-label="${s.t}" style="left:${x}px;top:${y}px;width:160px;height:157px;z-index:3"></button>`).onclick=()=>svc(k)});
ROOT=world;VW=0;GY=0;
const HH=2400-HY0+70;

/* ---------- записка ---------- */
let nT;function note(a){const[t,d]=a.split('|'),n=$('#note');n.innerHTML=`<b>${t}</b>${d}`;n.classList.add('on');clearTimeout(nT);nT=setTimeout(()=>n.classList.remove('on'),3200)}
addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b)note(b.dataset.n)});
/* ---------- настоящее время: восход и закат для Чарвака на сегодня ---------- */
const nowD=()=>new Date(Date.now()+5*36e5),hour=()=>{const d=nowD();return d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600};
const [RISE,SET]=(()=>{const d=nowD(),n=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5,g=2*PI/365*(n-1),eq=229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g)),dc=.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g),la=41.63*PI/180,ha=Math.acos(cos(90.833*PI/180)/(cos(la)*cos(dc))-Math.tan(la)*Math.tan(dc))*180/PI,noon=(720-4*69.97-eq)/60+5;return[noon-ha/15,noon+ha/15]})();
const q0=new URLSearchParams(location.search).get('h');let moved=q0!=null,hr=q0!=null?+q0:hour(),goal=hr;
let meal='';const N24=h=>((h%24)+24)%24,HM=h=>{h=N24(h);const m=Math.round(h*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
// 0 день, 1 заря, 2 ночь
const toneOf=h=>{h=N24(h);return h<12?mix(2,1,sm(cl((h-RISE+1)/.8,0,1)))-sm(cl((h-RISE-.25)/1.1,0,1)):sm(cl((h-SET+1.5)/1.2,0,1))+sm(cl((h-SET-.15)/.95,0,1))};
function words(){const h=N24(hr);const a=h<5||h>=23?'Доброй ночи':h<11?'Доброе утро':h<Math.max(16,SET-.4)?'Добрый день':'Добрый вечер',b=h<8?'Завтрак с 08:00':h<11?'Завтрак до 11:00':h<22?'Ресторан открыт до 22:00':'Завтрак завтра с 08:00';
  const set=(s,v)=>{const e=$(s);if(e.textContent!==v)e.textContent=v};set('#hi',TR(a));set('#now b',dr&&dr.m?HM(hr):TR(b));set('#clock',TR('Идея на')+' '+HM(hr));$('#toNow').hidden=!moved;document.body.classList.toggle('nt',tod>1.5);document.body.classList.toggle('dy',tod<.5);
  const ml=h>=5&&h<11?'завтрак':h<16?'обед':h<22?'ужин':'завтрак';if(meal!==ml){meal=ml;$('#meal').innerHTML=TR('Поймайте<br>себе '+ml)}const tr=$('#track');tr.setAttribute('aria-valuenow',trH(hr).toFixed(1));tr.setAttribute('aria-valuetext',HM(hr))}
const trH=h=>{h=N24(h);return h<6?(h<3?24:6):h};
// солнце идёт слева направо и садится за гору, потом так же идёт луна
const SUNC=[[306,222],[125,239],[312,216]];
const arc=(k,x0,x1,y0,up)=>[mix(x0,x1,cl(k,-.2,1.2)),y0-up*Math.sin(cl(k,0,1)*PI)+(k<0?-k:k>1?k-1:0)*300];
function skyBody(){const h=N24(hr),q=L.sun,sun=arc((h-RISE)/(SET-RISE),96,306,266,58),nl=24-SET+RISE-.2,hm=h>12?h-SET-.1:h+24-SET-.1,moon=arc(hm<0&&hm>-2||h>12?hm/nl:hm>nl+3?1.3:hm/nl,70,318,262,52);
  q.im.forEach((im,i)=>{if(im){const[x,y]=i===2?moon:sun;im.style.transform=`translate(${(x-SUNC[i][0]).toFixed(1)}px,${(y-SUNC[i][1]).toFixed(1)}px)`}});
  const cs=L.cla.im[1];if(cs)cs.style.transform=h>12?'translate(-252px,20px)':'';
  const t=trH(hr),j=(t-6)/18,kx=26+328*j,kj=(kx-19)/342,kn=$('#knob');kn.style.transform=`translate(${kx.toFixed(1)}px,${(32.75-88*kj*(1-kj)).toFixed(1)}px) rotate(${((j-.5)*28).toFixed(1)}deg)`;kn.className=h>RISE-.3&&h<SET+.3?'':'moon'}
const sky=$('#sky');let dr=null,slotT;
const grab=(el,abs)=>{el.addEventListener('pointerdown',e=>{dr={x:e.clientX,y:e.clientY,h:trH(hr),m:0,abs,el};if(abs){dr.m=1;to(e)}})};
function to(e){const r=$('#track').getBoundingClientRect(),x=(e.clientX-r.left)/S;moved=1;goal=dr.abs?cl(6+18*(x-26)/328,6,24):cl(dr.h+(e.clientX-dr.x)/S/14,6,24)}
grab(sky,0);grab($('#track'),1);
addEventListener('pointermove',e=>{if(!dr)return;if(!dr.m&&Math.abs(e.clientX-dr.x)>8&&Math.abs(e.clientX-dr.x)>Math.abs(e.clientY-dr.y)){dr.m=1;if(N24(hr)<6)hr=goal=trH(hr)}if(dr.m)to(e)});
addEventListener('touchmove',e=>{if(dr&&dr.m&&e.cancelable)e.preventDefault()},{passive:false});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(dr&&dr.m){slot(1);const need=566+246-(vh-84);if(scr<need-8&&scr-U<160)glide(need)}dr=null});
$('#track').addEventListener('keydown',e=>{const d={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5}[e.key];if(d){moved=1;goal=cl(trH(goal)+d,6,24);e.preventDefault();clearTimeout(slotT);slotT=setTimeout(()=>slot(1),350)}});
$('#toNow').onclick=()=>{if(!moved)return;moved=0;goal=hour();if(Math.abs(goal-hr)>12)hr=goal;slot(1)};
/* ---------- идеи: ни одна не повторится, пока не показаны все подходящие ---------- */
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
let seen=new Set(mem('ideas')||[]),cur=null,curH=-9;
const season=()=>{const d=nowD(),m=d.getUTCMonth()+1,n=d.getUTCDate();return{w:m===12||m<3,n:m===12&&n>14||m===1&&n<15,s:m>4&&m<10}};
function dishes(h){const o=[],put=(k,cs)=>{for(const c of MENU[k])if(cs.includes(c.en))for(const x of c.items)o.push([0,30,x[EN?2:0],`${EN?c.en:c.ru}, ${x[4].toLocaleString('ru-RU')} ${EN?'UZS':'сум'}`,k==='bar'?'bar':'menu'])};
  if(h>=12&&h<15)put('restaurant',['Salads','Soups','Chicken','Beef & veal','Pasta','Hot appetizers','Pizza & pide','Burgers']);if(h>=18&&h<21)put('restaurant',['Salads','Cold appetizers','Hot appetizers','Chicken','Beef & veal','Fish','Grill skewers','Pasta']);
  if(h>=8&&h<12)put('bar',['Coffee','Tea & hot drinks','Fresh juices']);if(h>=14&&h<18)put('bar',['Coffee','Tea & hot drinks','Milkshakes','Lemonades']);if(h>=14&&h<21)put('restaurant',['Desserts']);if(h>=19&&h<23)put('bar',['Cocktails','Lemonades','Tea & hot drinks','Milkshakes']);return o}
function nextIdea(){let h=N24(goal);if(h<6)h+=24;const s=season(),fit=(EN?IDEAS_EN:IDEAS).filter(i=>h>=i[0]&&h<i[1]&&(!i[5]||s[i[5]])&&(!OPENH[i[4]]||h>=OPENH[i[4]][0]&&h<OPENH[i[4]][1]-.25||i[6])),ds=dishes(h).filter(i=>i[2].length<46);const fresh=l=>l.filter(i=>!seen.has(i[2]));
  let a=fresh(fit),b=fresh(ds);if(!a.length&&!b.length){for(const i of fit.concat(ds))if(i!==cur)seen.delete(i[2]);a=fresh(fit);b=fresh(ds)}
  // сезонное важнее, каждая четвёртая идея – блюдо или напиток
  const hot=a.filter(i=>i[5]);let l=b.length&&(!a.length||Math.random()<.25)?b:hot.length&&Math.random()<.4?hot:a;const p=l[Math.random()*l.length|0]||fit[0];seen.add(p[2]);mem('ideas',[...seen]);curH=N24(goal);return cur=p}
const OPENH={kar:[11,22],ten:[8,22],pc:[8,22],ps:[8,22],sau:[11,22],ham:[11,22],spa:[11,22],bar:[8,22],menu:[8,22],food:[11,22],fish:[8,22]};
const ACT={pc:['Показать','h'],ps:['Показать','h'],kar:['Показать','h'],ten:['Показать','h'],sau:['Показать','h'],ham:['Показать','h'],yard:['Показать','h'],food:['Выбрать блюдо','f'],fish:['К форели','f'],menu:['Меню','v'],bar:['Меню бара','v'],spa:['Бассейн и SPA','v'],kids:['Что там есть','k'],tel:['Позвонить','t'],photo:['К открытке','p'],gift:['К сундуку','g'],rev:['Написать','r']};
function showIdea(flip){const p=nextIdea(),c=$('#cardin'),go=$('#iGo'),put=()=>{$('#iT').textContent=p[2];$('#iT').style.fontSize=p[2].length>27?'21px':'26px';$('#iD').textContent=p[3];const a=ACT[p[4]];go.hidden=!a;$('#iNext').style.left=a?'206px':'34px';fitCard();if(a)go.lastElementChild.textContent=TR(a[0]);flipV=0};
  if(!flip||calm){put();return}card.a=0;card.put=put;card.on=1}
const fitCard=()=>{$('#iGo').style.top=$('#iNext').style.top=Math.max(156,74+$('#cardin').offsetHeight)+'px'};document.fonts?.ready.then(()=>fitCard());
const card={on:0,a:0,v:0,r:0,w:0,put:null};let flipV=0;
// карточка переворачивается, как бумажная
function cardMove(dt){const e=$('#card');if(card.on){card.a+=dt*5.2;if(card.a>=1&&card.put){card.put();card.put=null}if(card.a>=2){card.a=0;card.on=0;card.w+=52}}card.w+=(-70*card.r-5*card.w)*dt;card.r+=card.w*dt;const s=card.on?Math.abs(1-card.a):1;e.style.transform=`rotate(${card.r.toFixed(2)}deg) scaleY(${Math.max(.02,sm(s)).toFixed(3)})`}
const slot=f=>{if(Math.abs(N24(goal)-curH)>.45||f&&Math.abs(N24(goal)-curH)>.2)showIdea(1)};
$('#iNext').onclick=()=>{showIdea(1);navigator.vibrate?.(8)};
$('#iGo').onclick=()=>{const a=cur[4],k=ACT[a][1];if(k==='h')go('house',a);else if(k==='f')glide(cy(-128));else if(k==='p')glide(830);else if(k==='g')glide(CHY);else if(k==='r')open(BOT,'_blank','noopener');else if(k==='t')location.href='tel:'+PHONE;else if(k==='v')go(a);else if(k==='k')svc(a)};
const glide=y=>scrollTo({top:(y-U)*S,behavior:calm?'auto':'smooth'});
/* ---------- дом открывается за бумажными волнами ---------- */
const wipe=$('#wipe'),SHT=['#f8e3d2','#4a9fa0','#dba56c','#267480'].map((c,n)=>{const P=[],w=(x,s,b)=>(b+Math.sin(x/100*PI*2*(1.3+n*.17)+s)*13+Math.sin(x/100*PI*2*2.6+s*2)*4).toFixed(1);for(let x=0;x<=100;x+=2)P.push(`${x}% ${w(x,n*1.9,28)}px`);for(let x=100;x>=0;x-=2)P.push(`${x}% calc(100% - ${w(x,n*1.3+2,28)}px)`);
  const e=document.createElement('div'),s=document.createElement('i'),b=document.createElement('b');s.style.clipPath=b.style.clipPath=`polygon(${P.join()})`;b.style.backgroundColor=c;e.append(s,b);wipe.append(e);return e});
let wp=null;function wave(mid){if(wp)return;if(calm){mid();return}wp={t:0,mid};wipe.style.visibility='visible'}
function wiping(dt){if(!wp)return;wp.t+=dt;const h=innerHeight,E=k=>1-Math.pow(1-k,3);SHT.forEach((e,i)=>{const a=E(cl((wp.t-i*.09)/.62,0,1)),b=cl((wp.t-.95-(3-i)*.08)/.62,0,1),y=b>0?-b*b*(h+120):(1-a)*(h+120);e.style.transform=`translate3d(0,${(y-60).toFixed(1)}px,0)`});
  if(wp.mid&&wp.t>.9){wp.mid();wp.mid=null}if(wp.t>1.95){wp=null;wipe.style.visibility='hidden'}}
const DMS={"b": [172.0, 136.0, 108.0, 112.0], "t": [135.0, 149.0, 65.0, 200.0]};
/* ---------- экраны: главная, дом, страницы ---------- */
const PV=$('#pv'),PB=$('#pbody'),VIEWS={house:1,menu:2,bar:2,spa:2,hotel:2};let at='';
function show(h,room){at=h;view=VIEWS[h]||0;HV.classList.toggle('on',view===1);PV.classList.toggle('on',view===2);document.documentElement.classList.toggle('lock',!!view);
  for(const b of document.querySelectorAll('#bar [data-tab]'))b.classList.toggle('cur',b.dataset.tab===h||b.dataset.tab==='menu'&&h==='bar');
  if(view===1){HV.scrollTop=room==='yard'?700*S:room==='sau'||room==='ham'?330*S:0;if(RM[room])setTimeout(()=>{const e=RM[room];e.classList.remove('hey');void e.offsetWidth;e.classList.add('hey')},900)}
  if(view===2){page(h);PV.scrollTop=0}feed()}
function go(h,room){if(wp||at===h)return;const had=hideSheet();if(!h){if(history.state&&history.state.v)history.back();else{history.replaceState(null,'',location.pathname+location.search);wave(()=>show(''))}return}
  history[at||had?'replaceState':'pushState']({v:h},'','#'+h);wave(()=>show(h,room))}
addEventListener('popstate',()=>{if(skip){skip=0;return}if(hideSheet())return;const h=location.hash.slice(1),t=VIEWS[h]?h:'';if(t!==at){wp=null;wave(()=>show(t))}});
addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const d=b.dataset.go;d==='!'?sheet('<h3>Летняя терраса</h3><p>Столики у реки, кино и караоке вернутся, когда станет тепло.</p>'):go(d)});
$('#openHouse').onclick=$('#openHouse2').onclick=()=>go('house');HV.append($('#hb'));PV.addEventListener('scroll',()=>{const s=PV.scrollTop>140;if(s!==PV.classList.contains('sc')){PV.classList.toggle('sc',s);$('#ptop').textContent=s?(PB.querySelector('h1')?.textContent||''):''}},{passive:true});$('#hb').onclick=$('#pb').onclick=()=>go('');
for(const b of document.querySelectorAll('#bar [data-tab]'))b.onclick=()=>{const t=b.dataset.tab;t==='wifi'?wifi():t==='rev'?review():go(at===t?'':t)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* ---------- бумажный лист снизу ---------- */
const SH_=$('#sheet'),SI=$('#sheetIn');let sheetFrom=null;
let skip=0;try{history.scrollRestoration='manual'}catch(e){}
function sheet(html,cls=''){if(!SH_.classList.contains('on'))history.pushState({v:at,s:1},'');sheetFrom=document.activeElement;SI.innerHTML=TR(html);SI.className=cls;SH_.classList.add('on');SI.scrollTop=0;$('#sheetX').focus({preventScroll:true})}
function hideSheet(){const on=SH_.classList.contains('on');SH_.classList.remove('on');if(on)sheetFrom?.focus?.({preventScroll:true});return on}
// кнопка «Назад» на телефоне закрывает лист, а не страницу
function closeSheet(){if(hideSheet()&&history.state?.s){skip=1;history.back()}}
$('#sheetX').onclick=$('#sheetB').onclick=closeSheet;addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
const gb=(t,id,cls='')=>`<button class="gb ${cls}" id="${id}">${t}</button>`;
async function copy(t,b){try{await navigator.clipboard.writeText(t);b.textContent=TR('Скопировано')}catch(e){b.textContent=t}}
function review(){sheet(`<img class="nb" src="img/bottle-sunset.webp" alt=""><h3>Как проходит ваш отдых?</h3><p>Напишите, что понравилось, а что нет. Отзывы читает команда отеля.</p><a class="gb" href="${BOT}" target="_blank" rel="noopener">Написать отзыв в Telegram</a><a class="gb lt" href="tel:${PHONE}">Позвонить на ресепшн</a>`)}
function wifi(){sheet(`<h3>Wi‑Fi</h3><p>Одна сеть на весь отель</p><dl class="wf"><dt>Сеть</dt><dd>${esc(HT.wifi.name)}</dd><dt>Пароль</dt><dd>${esc(HT.wifi.pass)}</dd></dl>${gb('Скопировать пароль','cpw')}`);$('#cpw').onclick=e=>copy(HT.wifi.pass,e.target)}

/* ---------- игра: четыре фото, открытка, сундук ---------- */
let G=Object.assign({ph:{},win:0,no:'',day:'',used:0},mem('card')||{});const keep=()=>{try{localStorage.setItem('card',JSON.stringify(G));return 1}catch(e){return 0}},count=()=>Object.keys(G.ph).length;
function game(){const n=count(),l=Math.max(0,HT.need-n);cells.forEach((c,i)=>{const p=G.ph[i],im=c.querySelector('.my');c.classList.toggle('has',!!p);if(p){if(im.src!==p)im.src=p}else im.removeAttribute('src')});
  [...chest.querySelectorAll('b')].forEach((b,i)=>b.classList.toggle('open',i<n));chest.classList.toggle('ready',!l&&!G.win);chest.classList.toggle('open',!!G.win);chest.setAttribute('aria-label',TR(G.win?'Мой подарок':l?'Сундук с подарками закрыт':'Открыть сундук'));
  mkB.lastElementChild.textContent=TR(l===HT.need?'Сделать первое фото':l?`Добавить фото, ещё ${l}`:G.win?'Моя открытка':'Собрать открытку')}
mkB.onclick=()=>{if(count()>=HT.need)return card2();spot(SPOT.findIndex((_,i)=>!G.ph[i]))};
$('#sample').onclick=()=>sheet(`<h3>Вот что получится</h3><p>Открытка с вашими фото, размером для истории в Instagram</p><img class="pc" src="img/sample${EN?'-en':''}.webp" alt="Пример открытки с четырьмя фотографиями">${gb('Начать','beg')}`)||($('#beg').onclick=()=>mkB.click());
addEventListener('click',e=>{const b=e.target.closest('[data-spot]');if(b)spot(+b.dataset.spot)});
function spot(i){if(i<0)i=0;const s=SPOT[i],p=G.ph[i];sheet(`<div class="sp"><img class="${p||s.sample?'':'dr'}" src="${p||(s.sample?'ph/'+s.sample:`img/sc${i}.webp`)}" alt=""><div><h3>${esc(s.t)}</h3><p>${esc(s.where)}</p></div></div><p class="what">${esc(s.what)}</p><div class="two"><label class="gb">Снять<input type="file" accept="image/*" capture="environment"></label><label class="gb lt">Из галереи<input type="file" accept="image/*"></label></div>${p?`<button class="tx" id="del">Убрать это фото</button>`:''}<p class="mn" id="err" role="status"></p>`);
  SI.querySelectorAll('input').forEach(x=>x.onchange=()=>take(i,x.files[0]));if(p)$('#del').onclick=()=>{delete G.ph[i];keep();game();closeSheet()}}
async function take(i,f){if(!f)return;const far=scr>1075||scr+vh<1300;const u=URL.createObjectURL(f);try{const im=await img(u),z=Math.min(1,820/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*z;c.height=im.height*z;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const was=count();G.ph[i]=c.toDataURL('image/jpeg',.76);const ok=keep();closeSheet();const n=count(),l=HT.need-n;if(far)glide(CHY);setTimeout(()=>{game();developed(i);if(n>was)say(l>0?`Отлично! Ещё ${l}`:l===0?'Открытка готова!':'Ещё красивее!')},far?850:420);if(!ok)setTimeout(()=>sheet('<h3>Фото добавлено</h3><p>Но память телефона для сайтов заполнена. Не закрывайте страницу, пока не сохраните открытку.</p>'),900);if(l===0&&n>was)setTimeout(card2,3400)}
  catch(e){const r=$('#err');if(r)r.textContent=TR('Этот файл не открылся. Попробуйте другое фото.')}URL.revokeObjectURL(u)}
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
const cover=(x,im,X,Y,w,h)=>{const z=Math.max(w/im.width,h/im.height),a=w/z,b=h/z;x.drawImage(im,(im.width-a)/2,(im.height-b)/2,a,b,X,Y,w,h)};
// открытка 1080 x 1920: тот же бумажный мир, внутри фото гостя
async function postcard(list){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');await Promise.all([document.fonts.load('90px Forum','Мой'),document.fonts.load('500 40px Jost','@uОт')]).catch(()=>{});
  x.drawImage(await img('img/postbg.webp'),0,0,1080,1920);x.drawImage(await img('img/logo.png'),405,60,270,128);x.textAlign='center';x.fillStyle='#fff3dd';x.shadowColor='#5a1c3a70';x.shadowBlur=10;x.shadowOffsetY=4;x.font='92px Forum, serif';x.fillText(TR('Мой отдых'),540,296);x.font='50px Forum, serif';x.fillText(TR('в Ugam Michelen'),540,362);
  const n=list.length,big=n<=4,w=big?456:386,ph=big?430:300,bot=big?84:66,h=ph+bot+26,gy=big?566:404,y0=big?410:396;
  for(let i=0;i<n;i++){const im=await img(list[i].p),lone=n%2&&i===n-1,X=lone?540:i%2?540+w/2+18:540-w/2-18,Y=y0+(i>>1)*gy+h/2;x.save();x.translate(X,Y);x.rotate([-2.6,2.1,1.7,-2.3,-1.6,2.2][i]*PI/180);x.shadowColor='#3a143066';x.shadowBlur=22;x.shadowOffsetX=12;x.shadowOffsetY=16;x.fillStyle='#fff3dd';x.beginPath();x.roundRect?x.roundRect(-w/2,-h/2,w,h,12):x.rect(-w/2,-h/2,w,h);x.fill();x.shadowColor='transparent';cover(x,im,-w/2+26,-h/2+26,w-52,ph);x.strokeStyle='#3a143040';x.lineWidth=4;x.strokeRect(-w/2+26,-h/2+26,w-52,ph);x.fillStyle='#3b2a3f';x.font=`${big?42:34}px Forum, serif`;x.fillText(TR(list[i].t),0,h/2-(big?28:22));x.restore()}
  const b=await img('img/dmb.webp'),t=await img('img/dmt.webp'),K=1.45,A2=DMS;x.shadowColor='transparent';x.drawImage(b,200-A2.b[2]*K*1,1880-A2.b[3]*K,A2.b[0]*K,A2.b[1]*K);x.drawImage(t,200-A2.t[2]*K,1880-A2.t[3]*K,A2.t[0]*K,A2.t[1]*K);
  x.fillStyle='#b9322b';x.beginPath();x.roundRect?x.roundRect(352,1742,440,84,26):x.rect(352,1742,440,84);x.fill();x.fillStyle='#fff3dd';x.font='500 42px Jost, sans-serif';x.fillText('@ugam_michelen',572,1799);return c}
let shotF=null;
async function card2(){const l=Object.keys(G.ph).map(i=>({p:G.ph[i],t:SPOT[i].t}));sheet(`<h3>Ваша открытка</h3><p>Выложите её в историю и отметьте @ugam_michelen</p><div class="pc wait"></div>${gb('Поделиться','shr')}<div class="two">${gb('Скопировать отметку','cpm','lt')}${gb('Сохранить','sav','lt')}</div>${gb('История готова, к сундуку','tch')}<p class="mn">Если кнопка «Поделиться» не сработала, подержите палец на картинке и сохраните её.</p>`,'wide');
  $('#cpm').onclick=e=>copy('@ugam_michelen',e.target);$('#tch').onclick=()=>{closeSheet();glide(CHY);setTimeout(()=>G.win?ticket():openChest(),1100)};
  try{const c=await postcard(l),b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)),u=URL.createObjectURL(b);shotF=new File([b],'ugam-michelen.jpg',{type:'image/jpeg'});const w=SI.querySelector('.wait');if(w)w.outerHTML=`<img class="pc" src="${u}" alt="Открытка с вашими фотографиями">`;
    const save=()=>{const a=document.createElement('a');a.href=u;a.download='ugam-michelen.jpg';a.click()};$('#sav').onclick=save;$('#shr').onclick=async()=>{if(navigator.canShare?.({files:[shotF]})){try{await navigator.share({files:[shotF]})}catch(e){}}else save()}}catch(e){const w=SI.querySelector('.wait');if(w)w.textContent=TR('Открытка не собралась. Закройте лист и попробуйте ещё раз.')}}
// сундук: закрыт, пока нет четырёх фото; потом крышка откидывается и вылетает билет
const GIFT=HT.gifts.map(g=>[g.t,g.s,g.t.length<5?44:g.t.length<9?28:24,g.w]);let busy=0;
const gift=g=>fly.innerHTML=TR(`<b style="font:400 ${GIFT[g][2]}px/1 Forum,serif">${GIFT[g][0]}</b><span>${GIFT[g][1]}</span>`),replay=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
chest.onclick=()=>{if(busy)return;if(G.win)return ticket();const l=HT.need-count();if(l>0){replay(chest,'no');navigator.vibrate?.([15,40,15]);say(l===HT.need?'Нужны 4 фото!':`Ещё ${l} фото!`);return}openChest()};
function openChest(){if(busy||G.win||count()<HT.need)return;busy=1;
  // подарок записывается до анимации: перезагрузка страницы ничего не меняет
  let z=Math.random()*GIFT.reduce((s,g)=>s+g[3],0),w=0;while((z-=GIFT[w][3])>0)w++;const d=nowD();G.win=w+1;G.no=Math.random().toString(36).slice(2,6).toUpperCase();G.day=String(d.getUTCDate()).padStart(2,'0')+'.'+String(d.getUTCMonth()+1).padStart(2,'0')+'.'+d.getUTCFullYear();keep();
  const end=()=>{busy=0;game();ticket()};if(calm||!fly.animate)return end();
  replay(chest,'no');navigator.vibrate?.([20,60,20]);setTimeout(()=>{chest.classList.remove('ready');chest.classList.add('open');DM.fl=1;say('С Новым годом!')},520);
  setTimeout(()=>{let k=w+1;gift(k%GIFT.length);const N=7,T=2300,A=[];for(let i=0;i<=N*2;i++){const p=i/(N*2),e=1-Math.pow(1-p,2.2);A.push({offset:p,transform:`translate(${(e*104).toFixed(0)}px,${(34-e*118+Math.sin(p*PI)*-26).toFixed(0)}px) rotate(${((1-p)*-14).toFixed(0)}deg) scale(${(.16+e*.98).toFixed(2)}) scaleX(${i%2?.04:1})`,opacity:i?1:0})}
    // текст меняется, когда билет повёрнут ребром
    for(let i=0;i<N;i++)setTimeout(()=>{k++;gift(i===N-1?w:k%GIFT.length);navigator.vibrate?.(5)},T*(i*2+1)/(N*2));
    fly.animate(A,{duration:T,easing:'linear',fill:'forwards'}).onfinish=()=>setTimeout(()=>{end();setTimeout(()=>fly.getAnimations().forEach(x=>x.cancel()),600)},750)},980)}
function ticket(){const g=HT.gifts[G.win-1]||HT.gifts[0];sheet(`<h3>Ваш подарок</h3><p>Покажите билет и свою историю на ресепшн. Один подарок на номер.</p><div class="tkt${G.used?' used':''}"><b>${esc(g.t)}</b><span>${esc(g.s)}</span><dl><dt>Дата</dt><dt>Билет</dt><dd>${G.day}</dd><dd>${G.no}</dd></dl></div>${G.used?'':`${gb('Приз выдан','give')}<p class="mn">Для сотрудника: запишите комнату и номер билета, затем удерживайте кнопку две секунды</p>`}`);
  const b=$('#give');if(b){let h;const st=()=>{b.classList.add('hold');h=setTimeout(()=>{G.used=1;keep();navigator.vibrate?.(80);ticket()},1800)},en=()=>{clearTimeout(h);b.classList.remove('hold')};b.onpointerdown=st;b.onpointerup=b.onpointerleave=b.onpointercancel=en;b.oncontextmenu=e=>e.preventDefault()}}
if(HT.test&&/[?&]test/.test(location.search))add(`<button class="t tx snowtx" style="left:0;right:0;top:1692px;padding:4px;margin:0;font-size:16px" id="rst">Для проверки: начать игру заново</button>`),$('#rst').onclick=()=>{G={ph:{},win:0,no:'',day:'',used:0};keep();game();glide(830)};

/* ---------- Дед Мороз снимает ---------- */
const DM={t:0,dir:1,r:0,v:0,n:0,y:0,tgt:8,fl:0,bt:0},LINES=['Улыбочку!','А теперь набережную!','Ёлочку, поближе!','Замрите на секунду','Какой кадр!','Мне нужны 4 фото','Ваша очередь снимать','Рыбка, смотри сюда'];
function say(t){bub.lastElementChild.textContent=TR(t);bub.classList.add('on');DM.bt=3}
function developed(i){const c=cells[i];c.classList.remove('fresh');void c.offsetWidth;c.classList.add('fresh');swing[i].v+=90;navigator.vibrate?.(30)}
function shootPic(){DM.fl=1;const i=[0,4,2,3,1,5][DM.n%6];DM.n++;const c=cells[i];swing[i].v+=26*(DM.n%2?1:-1);if(G.ph[i])return;c.classList.remove('dev');void c.offsetWidth;c.classList.add('dev')}
function moroz(dt,t){if(DM.bt>0){DM.bt-=dt;if(DM.bt<=0)bub.classList.remove('on')}
  DM.t+=dt;const P=5.6,k=DM.t%P;if(DM.t>=P&&k<dt){DM.dir=-DM.dir;DM.tgt=5+Math.random()*7;DM.sh=0;if(DM.n%3===1&&DM.bt<=0)say(LINES[(DM.n/3|0)%LINES.length])}
  if(k>2.35&&!DM.sh){DM.sh=1;shootPic()}
  const aim=k>.5&&k<3.1,cr=k>1.3&&k<2.9?1:0;DM.v+=(60*((aim?DM.dir*DM.tgt:0)-DM.r)-9*DM.v)*dt;DM.r+=DM.v*dt;DM.y+=(cr*7-DM.y)*(1-Math.exp(-dt*7));DM.fx=(DM.fx??1)+((DM.dir>0?1:-1)-(DM.fx??1))*(1-Math.exp(-dt*6));
  DM.fl=Math.max(0,DM.fl-dt*2.6);const f=DM.fl,e=f*f,nod=sin(t*1.6)*.8;dmT.style.transform=`translateY(${DM.y.toFixed(2)}px) rotate(${(DM.r+nod*.6).toFixed(2)}deg) scaleX(${(Math.abs(DM.fx)<.08?.08*Math.sign(DM.fx||1):DM.fx).toFixed(3)})`;dmB.style.transform=`scale(${(1+DM.y*.004).toFixed(3)},${(1-DM.y*.006).toFixed(3)})`;
  flash.style.opacity=Math.min(1,f*1.6).toFixed(2);flash.style.transform=`scale(${(.4+1.1*(1-f)).toFixed(2)}) rotate(${(40*(1-f)).toFixed(0)}deg)`;glow.style.opacity=(e*.55).toFixed(2)}

/* ---------- внутренние страницы ---------- */
let q='';const HH_=a=>`${HM(a[0])}–${HM(a[1])}`,isOpen=a=>{const h=hour();return h>=a[0]&&h<a[1]};
const chip=a=>`<span class="st ${isOpen(a)?'op':''}">${HH_(a)}</span>`;
const PAGE={
 menu:()=>food('restaurant','Меню ресторана','hd_rest'),bar:()=>food('bar','Меню бара','hd_bar'),
 spa:()=>['hd_spa',`<h1>Бассейн и SPA</h1><p class="ld">Бассейн, сауна и хамам входят в стоимость номера.</p>${ph(['pool','sauna','hammam'])}
  <section><h2>Крытый бассейн</h2>${row('Открыт каждый день',chip([11,22]))}</section>
  <section><h2>Сауна и хамам</h2>${row('Открыты каждый день',chip([11,22]))}<div class="wm"><div><span>Женское время</span><b>${HT.women}</b></div><div><span>Мужское время</span><b>${HT.men}</b></div></div><p>Хотите прийти в другое время или только своей компанией? Предупредите ресепшн заранее.</p></section>
  <section><h2>Массаж и SPA-услуги</h2><p>По предварительной записи. Время и стоимость подскажут на ресепшн.</p></section>${ring('Записаться по телефону')}`],
 hotel:()=>['hd_hotel',`<h1>Об отеле</h1><p class="ld">Ресепшн работает круглые сутки.</p>${ph(['view','room','room2'])}
  <div class="wm"><div><span>Заезд</span><b>14:00</b></div><div><span>Выезд</span><b>12:00</b></div></div>
  <section><h2>Питание</h2>${row('Заказ по меню',chip(HT.restaurant))}${row('Завтрак',chip([8,11]))}${row('Обед',chip([13,15]))}${row('Ужин',chip([19,21]))}${row('Бар',chip(HT.bar))}<p>Завтрак, обед и ужин накрываем для номеров с питанием. Что входит в ваш номер, подскажут на ресепшн.</p></section>
  <section><h2>Отдых</h2>${ph(['kar','pc','ps','kids','Настольный теннис','Тренажёрный зал'])}${HT.services.map(s=>row(s.t,s.h?chip(s.h):'',!s.h?s.note:s.k==='kar'?'Бесплатно, по брони на ресепшн':s.k==='sau'||s.k==='ham'?'Женское время '+HT.women+', мужское '+HT.men:'')).join('')}</section>
  <section><h2>Вернётся летом</h2><p>${HT.summer.map((s,i)=>i?s[0].toLowerCase()+s.slice(1):s).join(', ')}.</p>${ph(['terrace','play','football','jump'])}</section>
  <section><h2>Полезное</h2>${row('Wi‑Fi','<button class="lk" data-wifi>Показать пароль</button>')}${row('Уборка по запросу','','Если вы живёте у нас две ночи и больше')}${row('Утюг','','Попросите на ресепшн')}${row('Детская коляска','','Попросите на ресепшн')}${row('Трансфер','','Цена договорная, закажите заранее на ресепшн')}${row('Зарядка электромобиля','','7 кВт, через ресепшн')}${row('Мини-бар','','Оплачивается отдельно')}${row('Массаж','','По записи на ресепшн')}</section>
  <section><h2>Просим вас</h2><p>Не курить в отеле и не привозить с собой животных.</p></section><section><h2>Как проходит ваш отдых?</h2><p>Напишите, что понравилось, а что нет.</p><a class="gb" href="${BOT}" target="_blank" rel="noopener">Оставить отзыв в Telegram</a><a class="gb lt" href="tel:${PHONE}">Позвонить на ресепшн</a></section>
  <section><h2>Как нас найти</h2><p>Чарвак, ул. А. Тоджиев, 41</p><p><a href="${HT.map}" target="_blank" rel="noopener">Открыть на карте</a> <a href="${HT.instagram}" target="_blank" rel="noopener">Instagram</a></p></section>`]};
const row=(t,v,s='')=>`<div class="rw"><div>${t}${s?`<small>${s}</small>`:''}</div>${v}</div>`,ring=t=>`<a class="gb" href="tel:${PHONE}">${t}</a>`;
const PH=HT.photos,ph=l=>!l.some(k=>PH[k])?'':`<div class="phs2">${l.filter(k=>PH[k]).map(k=>`<button data-ph="${k}"><img src="ph/${PH[k][0]}" alt="" loading="lazy"><span>${PH[k][1]}</span></button>`).join('')}</div>`;
addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(b){const p=PH[b.dataset.ph];sheet(`<h3>${p[1]}</h3><img class="big" src="ph/${p[0]}" alt="${p[1]}">`)}});
function svc(k){const s=HT.services.find(s=>s.k===k),p=s.ph&&PH[s.ph];sheet(`<h3>${s.t}</h3>${s.h?`<p class="bigh">${HM(s.h[0])}–${HM(s.h[1])}</p>`:''}${p?`<img class="big" src="ph/${p[0]}" alt="">`:''}<p>${s.note}.</p>${/ресепшн/.test(s.note)?ring('Позвонить на ресепшн'):''}`)}
const TXT={ru:{s:'Найти блюдо',n:'Ничего не нашлось. Попробуйте другое слово.',c:'сум',o:'Заказы по меню с 11:00 до 22:00. Цены указаны в сумах.',b:'Бар открыт до 22:00. Цены указаны в сумах.',to:['Меню бара','Меню ресторана']},en:{s:'Find a dish',n:'Nothing found. Try another word.',c:'UZS',o:'Order from 11:00 to 22:00. Prices are in Uzbek soum.',b:'The bar is open until 22:00. Prices are in Uzbek soum.',to:['Bar menu','Restaurant menu']}};
function food(k,t,hd){const en=lang==='en',T_=TXT[en?'en':'ru'],w=q.trim().toLowerCase();const C=MENU[k].map((c,i)=>({i,c,l:c.items.filter(x=>!w||x.slice(0,4).join(' ').toLowerCase().includes(w))})).filter(o=>o.l.length);
  return[hd,`<h1>${en?(k==='bar'?'Bar menu':'Restaurant menu'):t}</h1><p class="ld">${k==='bar'?T_.b:T_.o}</p>${w?'':ph(k==='bar'?['bar']:['rest','rest2'])}${lang==='uz'?'<p class="uz">Oʻzbekcha menyu tez orada. Hozircha ruscha koʻrsatilmoqda.</p>':''}
  <input id="mq" type="search" placeholder="${T_.s}" aria-label="${T_.s}" value="${esc(q)}"><nav class="cats" aria-label="Разделы">${C.map(o=>`<a href="#c${o.i}" data-c="${o.i}">${esc(en?o.c.en:o.c.ru)}</a>`).join('')}</nav><div id="ml">${C.map(o=>`<section id="c${o.i}"><h2>${esc(en?o.c.en:o.c.ru)}</h2>${o.l.map(x=>`<div class="ds"><div><b>${esc(x[en?2:0])}</b>${x[en?3:1]?`<small>${esc(x[en?3:1])}</small>`:''}</div><span>${x[4].toLocaleString('ru-RU')}</span></div>`).join('')}</section>`).join('')||`<p>${T_.n}</p>`}</div><button class="gb" data-go="${k==='bar'?'menu':'bar'}">${T_.to[k==='bar'?1:0]}</button>`]}
function page(h,keepQ){if(!keepQ)q='';const[hd,html]=PAGE[h]();$('#phead').src=`img/${hd}.webp`;PB.innerHTML=TR(html);PB.className=h==='menu'||h==='bar'?'food':'';
  PB.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>b.dataset.lang!==lang&&setLang(b.dataset.lang));PB.querySelectorAll('[data-wifi]').forEach(b=>b.onclick=wifi);
  const i=$('#mq');if(i)i.oninput=()=>{q=i.value;const d=document.createElement('div');d.innerHTML=TR(PAGE[h]()[1]);$('#ml').innerHTML=d.querySelector('#ml').innerHTML;PB.querySelector('.cats').innerHTML=d.querySelector('.cats').innerHTML};
  const cs=PB.querySelector('.cats');if(cs){cs.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const s=$('#c'+a.dataset.c);if(s)PV.scrollTo({top:s.offsetTop-58,behavior:calm?'auto':'smooth'})}}}
let catOn='';PV.addEventListener('scroll',()=>{const cs=PB.querySelector('.cats');if(!cs)return;let on='';for(const s of PB.querySelectorAll('#ml section'))if(s.offsetTop-80<=PV.scrollTop)on=s.id;if(on!==catOn){catOn=on;for(const a of cs.children){const c='c'+a.dataset.c===on;a.classList.toggle('on',c);if(c)cs.scrollTo({left:a.offsetLeft-60,behavior:calm?'auto':'smooth'})}}},{passive:true});
let shown=-1;function tint(){skyBody();if(Math.abs(shown-tod)<.002)return;shown=tod;const a=cl(tod,0,1),b=cl(tod-1,0,1);
  for(const q of MINI?[...ORD,MINI]:ORD){if(q.one)continue;const z={style:{},classList:{toggle(){}}},d=q.im[0]||z,s=q.im[1]||z,n=q.im[2]||z;if(q.cross){d.style.opacity=1-a;s.style.opacity=a*(1-b);n.style.opacity=b}else{s.style.opacity=a;n.style.opacity=b}
    d.classList.toggle('off',a>=.999);s.classList.toggle('off',a<=.001||b>=.999);n.classList.toggle('off',b<=.001)}
  $('#dim').style.opacity=b*.34}
/* ---------- загрузка: сначала то, что на экране ---------- */
function feed(){const need=Math.round(tod),n2=tod>need?need+1:need-1,frac=Math.abs(tod-need)>.001;for(const q of MINI?[...ORD,MINI]:ORD){const near=q.vw?view||idle:q.free||(q.y<scr+vh*2.2&&q.y+q.h>scr-vh*1.2);if(!near)continue;if(q.one)load(q.im[1]);else{load(q.im[need]);if(frac)load(q.im[n2]);if(idle||dr){load(q.im[0]);load(q.im[1]);load(q.im[2])}}}}let idle=0;
// другое время суток догружаем, только когда всё видимое уже на месте
const heroOk=()=>{const i=Math.round(tod);return[L.sky,L.mnt,L.ha,L.hb,L.hc,L.hotel,L.snow].every(q=>q.im[i]&&q.im[i].complete&&q.im[i].naturalWidth)};
const boot=setInterval(()=>{feed();if(!heroOk())return;clearInterval(boot);$('#poster')?.classList.add('gone');setTimeout(()=>$('#poster')?.remove(),900);setTimeout(()=>{idle=1},navigator.connection?.saveData?1e9:5000);setInterval(feed,350)},200);
/* ---------- снег из бумажных кружков и снежинок ---------- */
const sc=$('#snowfall'),sx=sc.getContext('2d'),dots=[pic('dot'),pic('flake')],fl=[...Array(30)].map((_,i)=>({x:Math.random(),y:Math.random(),z:.5+Math.random()*.7,k:i%6===0?1:0,p:Math.random()*9}));function pic(n){const i=new Image;i.src=`img/${n}-sunset.webp`;return i}
function snow(dt,t){const a=view===2?0:view?1:cl(1-(scr-(2180+SH))/380,0,1);sc.style.opacity=a;if(a<=0)return;const w=sc.width,h=sc.height,r=w/390;sx.clearRect(0,0,w,h);for(const f of fl){f.y+=dt*(.030+.042*f.z);if(f.y>1.04){f.y=-.04;f.x=Math.random()}if(f.y<-.06)f.y=1.03;const im=dots[f.k];if(!im.width)continue;const s=(f.k?17:6.4)*f.z*r,x=(f.x+sin(t*.6+f.p)*.03)*w,y=f.y*h;sx.globalAlpha=(!view&&f.y<.24&&f.x>.1&&f.x<.9&&scr-U<60?.35:.9);if(f.k){sx.save();sx.translate(x,y);sx.rotate(t*.3*f.z+f.p);sx.drawImage(im,-s/2,-s/2,s,s);sx.restore()}else sx.drawImage(im,x-s/2,y-s/2,s,s)}}
/* ---------- кадр ---------- */
function size(){const w=Math.min(document.documentElement.clientWidth,460);S=w/W;vh=innerHeight/S;U=cl(844-vh,0,96);document.body.style.setProperty('--u',U);wrap.style.width=w+'px';wrap.style.height=(H-U)*S+'px';world.style.transform=`scale(${S}) translateY(${-U}px)`;HV.style.width=PV.style.width=w+'px';HV.style.marginLeft=PV.style.marginLeft=-w/2+'px';HW.style.transform=`scale(${S})`;$('#hwrap').style.height=HH*S+'px';wipe.style.width=w+'px';wipe.style.marginLeft=-w/2+'px';$('#bar').style.transform=`scale(${S})`;sc.style.width=w+'px';sc.style.height=innerHeight+'px';sc.style.marginLeft=-w/2+'px';const d=Math.min(devicePixelRatio||1,2);sc.width=w*d;sc.height=innerHeight*d}
addEventListener('resize',size);size();
// браузер не должен сдвигать сцену вбок, когда сам подкручивает страницу к кнопке
for(const e of[wrap,$('#hwrap'),HV,PV])e.addEventListener('scroll',()=>{if(e.scrollLeft)e.scrollLeft=0;if(e===wrap&&e.scrollTop)e.scrollTop=0},{passive:true});
const off=q=>q.hero?Math.max(0,scr-U)*q.k:((q.vw?HV.scrollTop/S:scr)+vh/2-(q.ay??(q.y+q.h/2)))*q.k;
// люди и набережная держатся вместе
for(const n of['p1','p1a','p2','p2a','snowman','ball','puff0','puff1','puff2','puff3','puff4'])L[n].ay=L.hill2.y+90;for(const n of['angler','stones'])L[n].ay=L.bank.y+90;L.bank.ay=L.bank.y+90;L.hill2.ay=L.hill2.y+90;for(const n of['singer'])L[n].ay=L.yard.y+L.yard.h/2;for(const n of['swing','fball'])L[n].ay=L.yard2.y+L.yard2.h/2;L.fr0.ay=L.fr1.ay=L.fr2.ay=L.rope0.ay=930+A;L.fr3.ay=L.fr4.ay=L.fr5.ay=L.rope1.ay=1100+A;
let t0=performance.now();
function frame(n){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min((n-t0)/1000,.04);t0=n;if(!calm)T+=dt;const s=Math.max(0,scrollY/S)+U;sv=mix(sv,(s-scr)/Math.max(dt,.004),.25);scr=s;
  if(!moved)goal=hour();hr+=(goal-hr)*(1-Math.exp(-dt*(dr?12:5)));tod=toneOf(hr);tint();words();cardMove(dt);wiping(dt);const hs=view?HV.scrollTop/S:0;
  if(scr>600&&scr<1700||swing.some(w=>Math.abs(w.a)>.05))swing.forEach((w,i)=>{const g=cl(-sv*.0045*(1+i%3*.2)*(i%2?1:-1),-11,11);w.v+=((g-w.a)*46-5.2*w.v)*dt;w.a+=w.v*dt});
  for(const q of ORD){const sc0=q.vw?hs:scr;let o=q.hero||q.k?off(q):0,v=q.vw===view&&(q.free||(q.y+o<sc0+vh+90&&q.y+q.h+o>sc0-90));if(!v){if(!q.hid){q.hid=1;q.e.classList.add('off')}continue}
    const m=q.f?q.f(T):0;let op=1,x=q.free?-q.w/2:q.x,y=q.free?-q.h/2:q.y;if(q.free){if(m.y<scr-120||m.y>scr+vh+120){if(!q.hid){q.hid=1;q.e.classList.add('off')}continue}}
    if(q.hid){q.hid=0;q.e.classList.remove('off')}if(m&&m.o!=null)q.e.style.opacity=m.o.toFixed(2);
    q.e.style.transform=`translate3d(${(x+(m.x||0)).toFixed(2)}px,${(y+o+(m.y||0)).toFixed(2)}px,0)`+(m?(m.r?` rotate(${m.r.toFixed(2)}deg)`:'')+(m.k?` skewX(${m.k.toFixed(2)}deg)`:'')+(m.s!=null&&m.s!==1||m.fx!=null&&m.fx!==1?` scale(${((m.s??1)*(m.fx??1)).toFixed(3)},${(m.s??1).toFixed(3)})`:''):'');
    if(q.lb)for(const b of q.lb)b.style.transform=`translateY(${o.toFixed(2)}px)`}
  if(!view&&scr+vh>980&&scr<1640)moroz(dt,T);snow(dt,T);
  if(scr+vh>cy(-140)&&scr<cy(-222))swim(dt,T);fishing(dt);
  if(scr+vh>cy(-40)&&scr<cy(-182)){const ay=cy(-39.7)+off(L.angler)+sin(T*.9)*.9,hy=HY+tag.y,b=sin(T*.8)*6+tag.r*2;rope.setAttribute('d',`M${LXp} ${ay.toFixed(1)}Q${(LXp+b).toFixed(1)} ${((ay+hy)/2).toFixed(1)} ${HX} ${(hy-12).toFixed(1)}`)}}
const LXp=332;
tod=toneOf(hr);scr=U;wrap.style.background=['#eef1f2','#fbe7d3','#5869a4'][Math.round(tod)];swim(0,0);words();feed();requestAnimationFrame(frame);showIdea(0);game();setTimeout(()=>{const h=location.hash.slice(1);if(VIEWS[h])show(h)},50);setInterval(()=>{if(!moved&&!document.hidden)slot()},60000);

/* ---------- где упомянут ресепшн, там и его номер ---------- */
(()=>{const RE=/ресепшн|reception/i,TEL=`<a class="tl" href="tel:${PHONE}">${HT.phone}</a>`;
function telify(r){for(const e of r.querySelectorAll('p,small,li,.ld')){if(!RE.test(e.textContent)||e.querySelector('a[href^="tel:"]')||e.closest('a,button,h1,h2,h3,#bar'))continue;e.insertAdjacentHTML('beforeend',' '+TEL)}}
for(const r of[$('#hv'),$('#pv'),$('#sheet'),world]){if(!r)continue;telify(r);new MutationObserver(()=>telify(r)).observe(r,{childList:true,subtree:true})}})();
