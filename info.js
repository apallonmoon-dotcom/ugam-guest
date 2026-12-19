/* Информационный лист: всё самое нужное сразу под отелем. Тексты берутся из hotel.js */
(()=>{
const SV=k=>HT.services.find(s=>s.k===k)||{h:[8,22]},IC=n=>`<img src="img/ic${n}.webp" alt="">`,TEL=`<a class="tl" href="tel:${PHONE}">${HT.phone}</a>`;
const SEC=(id,ic,t,b)=>`<section class="ib" id="${id}"><div class="hd">${IC(ic)}<h2>${t}</h2></div>${b}</section>`;
const pr=t=>`<span class="st pr">${t}</span>`;
const sauna=`Женское время ${HT.women}, мужское ${HT.men}. Своё время бронируйте на ресепшн`;

/* ---------- что открыто прямо сейчас ---------- */
function opened(){const h=hour(),it=[],W=[16,18],M=[18.5,20.5];
  if(h>=8&&h<11)it.push(['Завтрак',8,11,'для номеров с питанием']);else if(h>=13&&h<15)it.push(['Обед',13,15,'для номеров с питанием']);else if(h>=19&&h<21)it.push(['Ужин',19,21,'для номеров с питанием']);
  else if(h>=21||h<8)it.push(['Завтрак',8,11,'для номеров с питанием']);
  it.push(['Ресторан, заказ по меню',...HT.restaurant],['Крытый бассейн',...SV('pool').h]);
  if(h>=W[0]&&h<W[1])it.push(['Сауна и хамам',...W,'женское время']);else if(h>=M[0]&&h<M[1])it.push(['Сауна и хамам',...M,'мужское время']);else it.push(['Сауна и хамам',...SV('sau').h]);
  it.push(['Бар',...HT.bar],['Детская комната',...SV('kids').h],['Тренажёрный зал',...SV('gym').h]);
  const op=it.filter(x=>h>=x[1]&&h<x[2]),li=(x,o)=>`<li class="${o?'':'cl'}"><i></i><span>${x[0]}${x[3]?`<small>${x[3]}</small>`:''}</span><b>${o?(EN?'until ':'до ')+HM(x[2]):(h>=x[2]?(EN?'tomorrow from ':'завтра с '):(EN?'from ':'с '))+HM(x[1])}</b></li>`;
  let rows;if(op.length>=2)rows=op.slice(0,4).map(x=>li(x,1));
  else{const nx=it.filter(x=>!op.includes(x)).sort((a,b)=>((a[1]-h+24)%24)-((b[1]-h+24)%24));rows=[`<li><i></i><span>Ресепшн</span><b>круглосуточно</b></li>`,...op.map(x=>li(x,1)),...nx.slice(0,3-op.length).map(x=>li(x,0))]}
  return`<div class="tp"><h2>Сейчас открыто</h2></div><ul>${rows.join('')}</ul>`}

/* ---------- услуги: коротко на кнопке, подробно по нажатию ---------- */
const hs=k=>HH_(SV(k).h);
// ключ: [название, подпись на кнопке, подробности, бесплатно?]
const XS={pool:['Крытый бассейн',hs('pool')],sau:['Финская сауна',hs('sau')],ham:['Турецкий хамам',hs('ham')],gym:['Тренажёрный зал',hs('gym')],ten:['Настольный теннис',hs('ten')],pc:['Компьютерный клуб',hs('pc')],ps:['PlayStation',hs('ps')],kar:['Караоке-комнаты','бесплатно, по записи',0,1],
 mas:['Массаж','по записи','Массаж по предварительной записи на ресепшн. Оплачивается отдельно.'],tr:['Трансфер','цена договорная','Цена договорная. Закажите трансфер заранее на ресепшн.'],ev:['Зарядка электромобиля','через ресепшн','Мощность 7 кВт. Оплачивается отдельно, подключиться помогут на ресепшн.'],mb:['Мини-бар','платно','Мини-бар в номере оплачивается отдельно.'],
 iron:['Утюг','на ресепшн','Утюг можно попросить на ресепшн.'],clean:['Уборка номера','по запросу','Уборка по запросу, если вы живёте у нас две ночи и больше. Скажите на ресепшн, когда удобно.'],pram:['Детская коляска','на ресепшн','Коляску можно попросить на ресепшн.']};
const SVG=[['Входит в стоимость номера',['pool','sau','ham','gym','ten','pc','ps','kar']],['Оплачивается отдельно',['mas','tr','ev','mb']],['По просьбе',['iron','clean','pram']]];
function more(k){if(HT.services.some(s=>s.k===k))return svc(k);const x=XS[k];sheet(`<h3>${x[0]}</h3><p>${x[2]}</p>${/ресепшн/.test(x[2])?ring('Позвонить на ресепшн'):''}`)}
/* ---------- лист ---------- */
const kidsH=SV('kids').h,pdel=a=>a.map(([t,v,s])=>row(t,v,s)).join('');
INFO.firstElementChild.innerHTML=TR(`<div class="card" id="opn">${opened()}</div>
<div class="tiles">
 <button class="card tile wf" id="wcp" aria-label="Wi‑Fi: скопировать пароль">${IC(4)}<span>Wi‑Fi</span><span class="pw">${esc(HT.wifi.pass)}</span><small id="wst">скопировать пароль</small></button>
 <button class="card tile" data-to="menu">${IC(0)}Меню ресторана<small>${EN?'Orders ':'Заказ '}${HH_(HT.restaurant)}</small></button>
 <button class="card tile" data-to="bar">${IC(1)}Меню бара<small>${HH_(HT.bar)}</small></button>
 <button class="card tile" data-to="spa">${IC(2)}Бассейн и SPA<small>${HH_(SV('pool').h)}</small></button>
 <button class="card tile" data-to="house">${IC(3)}Чем заняться<small>Караоке, игры, зал</small></button>
 <a class="card tile tl2" href="tel:${PHONE}">${IC(5)}Ресепшн<small>${HT.phone}</small></a>
</div>
${SEC('in_check',6,'Заезд и выезд',`<div class="wm"><div><span>Заезд</span><b>с 14:00</b></div><div><span>Выезд</span><b>до 12:00</b></div></div><p>Ресепшн работает круглые сутки.</p>`)}
${SEC('in_food',0,'Питание',pdel([['Завтрак',chip([8,11]),'Для номеров с питанием'],['Обед',chip([13,15]),'Для номеров с питанием'],['Ужин',chip([19,21]),'Для номеров с питанием'],['Заказ по меню',chip(HT.restaurant),'Любые блюда из меню ресторана'],['Бар',chip(HT.bar)]])+`<p>Что входит в ваш номер, подскажут на ресепшн. Доставки еды в номер нет.</p><div class="two"><button class="gb" data-to="menu">Меню ресторана</button><button class="gb lt" data-to="bar">Меню бара</button></div>`)}
${SEC('in_svc',5,'Услуги и цены',`<p>Нажмите на услугу, чтобы узнать подробнее.</p>`+SVG.map(([h,l])=>`<h3>${h}</h3><div class="sv">${l.map(k=>{const x=XS[k];return`<button class="card" data-sv="${k}">${x[0]}<small class="${x[3]?'f':''}">${x[1]}</small></button>`}).join('')}</div>`).join('')+`<h3>Вернётся летом</h3><p>${HT.summer.map((s,i)=>i?s[0].toLowerCase()+s.slice(1):s).join(', ')}.</p>`)}
${SEC('in_kids',7,'Для детей',ph(['kids'])+pdel([['Детская комната',chip(kidsH),SV('kids').note],['PlayStation и теннис',chip(SV('ps').h)],['Детская коляска','','Попросите на ресепшн']])+`<p>Ещё есть игра с подарком: сделайте фото в четырёх местах отеля и откройте сундук. <button class="lk" data-to="game">Показать игру</button></p><p>Летом во дворе работают детская площадка и батут.</p>`)}
${SEC('in_way',8,'Как добраться',`<p>Чарвак, ул. А. Тоджиев, 41</p>`+pdel([['Трансфер',pr('договорная'),'Закажите заранее на ресепшн']])+`<a class="gb" href="${HT.map}" target="_blank" rel="noopener">Открыть на карте</a>`)}
${SEC('in_rules',9,'Правила',`<ul><li>В отеле не курят</li><li>С животными к нам нельзя</li><li>Доставки еды в номер нет</li><li>Прачечной нет</li><li>Уборка номера по запросу, если вы живёте у нас две ночи и больше</li></ul>`)}
<div id="fun"><h2>Отдых и игры</h2><p>Ниже идея на каждый час и игра с подарком от Деда Мороза. А в самом низу рыбак вытащит бутылку, в которой можно оставить отзыв.</p></div>`);
$('#wcp').onclick=async()=>{const w=$('#wst');try{await navigator.clipboard.writeText(HT.wifi.pass);w.textContent=TR('пароль скопирован')}catch(e){w.textContent=(EN?'network ':'сеть ')+HT.wifi.name}setTimeout(()=>w.textContent=TR('скопировать пароль'),3000)};
setInterval(()=>{if(!document.hidden)$('#opn').innerHTML=TR(opened())},30000);

/* где что на странице: y листа и y нижней части */
const sheetY=el=>{let y=0;for(let e=el;e&&e!==INFO;e=e.offsetParent)y+=e.offsetTop;return CUT+y};
const toA=y=>scrollTo({top:y*S,behavior:calm?'auto':'smooth'});
function to(d,qv){if(d==='wifi')return wifi();if(d==='tel')return location.href='tel:'+PHONE;if(d==='map'||d==='bot'||d==='insta')return open(d==='map'?HT.map:d==='bot'?BOT:HT.instagram,'_blank','noopener');
  if(d==='game')return glide(800);if(d[0]==='#')return toA(sheetY($(d))-14);if(qv!=null){q=qv;window.KEEPQ=1}go(d)}
INFO.addEventListener('click',e=>{const b=e.target.closest('[data-to]');if(b){to(b.dataset.to,b.dataset.q);return}const v=e.target.closest('[data-sv]');if(v)more(v.dataset.sv)});
/* ---------- где упомянут ресепшн, там и его номер ---------- */
const RE=/ресепшн|reception/i;
function telify(r){for(const e of r.querySelectorAll('p,small,li,.ld')){if(!RE.test(e.textContent)||e.querySelector('a[href^="tel:"]')||e.closest('a,button,h1,h2,h3,#bar,.tile'))continue;e.insertAdjacentHTML('beforeend',' '+TEL)}}
window.telify=telify;
for(const r of[INFO,$('#hv'),$('#pv'),$('#sheet'),PARTB]){if(!r)continue;telify(r);new MutationObserver(()=>telify(r)).observe(r,{childList:true,subtree:true})}
relayout();
})();
