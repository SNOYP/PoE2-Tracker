'use strict';
for(const k in CL)CL[k][0]=tr(CL[k][0]);
const Z=[],B=[],ACT=RAW.map(([town,note,t],a)=>({town,note,zs:t.split('\n').map(r=>{const [ru,en,l,boss,o,bs]=r.split('|'),z={i:Z.length,a,ru,en,l:+l,boss,o:!!o,b:[]};Z.push(z);if(bs)bs.split(';;').forEach(x=>{const [n,h]=x.split('::'),b={i:B.length,z,n,h};B.push(b);z.b.push(b)});return z})}));
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KEY='sns-poe2';
const newId=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');
const DEF={name:'',cls:'ranger',lvl:1,z:[],b:[],v:[],am:[],g:{},pas:[],at:-1,ch:'',upd:0,eq:{},fid:'',fr:[],req:[],no:[],hist:[],asc:'',gd:'',fv:[],cs:{},nc:[],sw:0};
const PER=['cls','lvl','z','b','v','am','g','pas','at','ch','eq','hist','asc','gd'],per=o=>Object.fromEntries(PER.map(k=>[k,o[k]]));
let S={...DEF},act=0,only=false,bcls='',selSlot='',pend=null,found=[],openF=null,view='now',netKey='';
const has=(a,i)=>a.includes(i),tog=(a,i,on)=>on?(has(a,i)?a:[...a,i]):a.filter(x=>x!==i),next=s=>Z.find(z=>!z.o&&!has(s.z,z.i));
const gear=()=>{const o={};for(const s in SLOT)if(S.eq[s]){const i=parseItem(S.eq[s]);if(i)o[s]=i}return o};
const f1=x=>x.toFixed(1).replace('.',LANG==='en'?'.':','),ic=k=>`<svg class="i" viewBox="0 0 512 512" aria-hidden="true">${ICO[k]||''}</svg>`,gem=en=>`<span class="gem">${GEMI[en]?`<img src="${CDN+GEMI[en]}" alt="" loading="lazy" data-fb="gem" referrerpolicy="no-referrer">`:ic('gem')}</span>`,sub=i=>i.dps?f1(i.dps)+(" "+tr("ур/с")):[i.arm&&(tr("броня")+" ")+i.arm,i.ev&&(tr("уклонение")+" ")+i.ev,i.es&&(tr("щит")+" ")+i.es].filter(Boolean).join(', ')||(i.mods[0]||'').slice(0,60);
function save(touch=true){if(touch)S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{$('smsg').textContent=tr("Браузер не даёт сохранять данные. Скачай копию.")}if(touch)Net.cast()}
function change(f){f();save();render()}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?tr("только что"):m<60?m+(" "+tr("мин назад")):m<1440?Math.round(m/60)+(" "+tr("ч назад")):Math.round(m/1440)+(" "+tr("дн назад"))};
const gems=c=>CL[c][3].split('\n').map(r=>{const [l,en,ru,to]=r.split('|');return{l:+l,en,ru,to,k:c+':'+en+(to||'')}});
const gemRow=(g,lv)=>`<label class="item ${g.l>lv?'off':''}">${gem(g.en)}<div><b>${esc(tr(g.ru))}</b><small>${tr("{0}с {1} уровня",LANG==='en'?'':esc(g.en)+', ',g.l)}</small></div><input type="checkbox" data-g="${esc(g.k)}" ${S.g[g.k]?'checked':''} aria-label="${tr("{0}: взял",esc(tr(g.ru)))}"></label>`;
const recRow=x=>`<button class="item" data-slot="${x.s}"><span class="gem">${ic(x.s)}</span><div><b>${esc(x.t)}</b><small>${esc(x.why)}</small></div></button>`;
const missing=s=>{const n=next(s),far=Math.max(-1,...s.z,n?n.i-1:Z.length-1);return B.filter(b=>b.z.i<=far&&!has(s.b,b.i))};
const empty=t=>`<p class="fine">${t}</p>`;

const ROM=['I','II','III','IV','V','VI'];
// Картинки вещей подгружаются при первой надобности
let ITI=null,itiAsk=false;
const itemPic=(bn,s)=>{if(!ITI&&!itiAsk){itiAsk=true;fetch('item-icons.json?v=2').then(r=>r.json()).then(j=>{ITI=j;render()}).catch(()=>{})}const k=ITI?.n[bn];return k!=null?`<img src="${CDN+ITI.u[k]}" alt="" loading="lazy" data-fb="${s}" referrerpolicy="no-referrer">`:`<span class="g">${ic(s)}</span>`};
const mirror=u=>{try{const p=JSON.parse(atob(u.match(/gen\/image\/([^/]+)/)[1]));return'https://repoe-fork.github.io/poe2/Art/'+p[2].f+'.webp'}catch{return''}};
const por=(c,x)=>`<img src="${CDNP}portraits/${PORT[x]?x:c}.webp?key=${PORT[x]||PORT[c]}" alt="" data-fb="${c}" referrerpolicy="no-referrer">`;
const who=n=>{n=String(n).toLowerCase().trim();for(const c in CLN)for(const [x,l] of Object.entries(CLN[c]))if(l.includes(n))return{cls:c,asc:x===c?'':x};return null};
const cn=(c,x)=>x&&CLN[c][x]?CLN[c][x][{ru:0,en:1,de:2}[LANG]+3]:CL[c][0];
document.addEventListener('error',e=>{const f=e.target.dataset?.fb;if(f&&!e.target.dataset.m){const m=mirror(e.target.src);if(m){e.target.dataset.m=1;e.target.src=m;return}}if(f==='none')e.target.remove();else if(f)e.target.outerHTML=f==='gem'?ic('gem'):`<span class="g">${ic(f)}</span>`},true);
const ask=()=>{const n=next(S),far=Math.max(-1,...S.z,n?n.i-1:Z.length-1);return B.filter(b=>!has(S.b,b.i)&&(b.z.i<=far||has(S.v,b.z.i)))};

function render(){
  const C=CL[S.cls],eq=gear(),tot=totals(eq,B.filter(b=>has(S.b,b.i))),rec=advise(eq,S.cls,S.lvl,tot),n=next(S);
  // сейчас
  const ha=n?n.a:5,hz=ACT[ha].zs,hd=hz.filter(z=>has(S.z,z.i)).length,all=Math.round(Z.filter(z=>has(S.z,z.i)).length/Z.length*100);
  $('hero').style.setProperty('--l',(n?90-hd/hz.length*48:-15)+'%');document.querySelectorAll('#hero .pic').forEach(p=>p.style.backgroundImage=`url(img/act${ha+1}.jpg)`);
  $('soul').textContent=`${tr("Путь пройден на {0}%",all)}`;$('emb').innerHTML=por(S.cls,S.asc);rosterView();
  $('who').textContent=S.ch||S.name||tr("Безымянный изгнанник");$('whoSub').textContent=`${tr("{0}, {1} уровень. {2}",cn(S.cls,S.asc),S.lvl,S.at>=0?(tr("Последняя зона:")+" ")+tr(Z[S.at].ru):'')}`;$('cls').value=S.cls;if(document.activeElement!==$('lvl'))$('lvl').value=S.lvl;if(document.activeElement!==$('name'))$('name').value=S.name;
  if(n){const d=n.l-S.lvl;$('nowk').textContent=`${tr("Акт {0}, зона {1} уровня",ROM[n.a],n.l)}`;$('nowt').textContent=tr(n.ru);$('nowd').textContent=(n.boss?`${tr("Тебя ждёт {0}.",tr(n.boss))} `:'')+n.b.map(b=>`${tr("Награда: {0}. {1}.",tr(b.n),tr(b.h))} `).join('')+(d>=4?`${tr("Зона выше тебя на {0}, сначала подкачайся.",d)}`:d<=-6?tr("Ты заметно сильнее зоны, иди дальше."):tr("По уровню зона тебе подходит."))}
  else{$('nowk').textContent=tr("Конец пути");$('nowt').textContent=tr("Зверь повержен");$('nowd').textContent=tr("Сюжет пройден. Проверь, не остались ли бонусы.")}
  $('nowb').hidden=!n;
  $('nowGear').innerHTML=Object.keys(eq).length?rec.slice(0,4).map(recRow).join('')||empty(tr("Всё в порядке для твоего уровня.")):`<a class="item" href="#gear"><span class="gem">${ic('gear')}</span><div><b>${tr("Добавь свои вещи")}</b><small>${tr("Скопируй предмет в игре и вставь на сайт. Появятся советы.")}</small></div></a>`;
  $('miss').innerHTML=ask().slice(0,6).map(b=>`<label class="item"><span class="gem">${ic('bonus')}</span><div><b>${esc(tr(b.n))}</b><small>${tr("{0}, акт {1}. {2}",esc(tr(b.z.ru)),ROM[b.z.a],esc(tr(b.h)))}</small></div><input type="checkbox" data-b="${b.i}" aria-label="${tr("{0}: взял",esc(tr(b.n)))}"></label>`).join('')||empty(tr("Ничего не пропущено."));
  $('nowGems').innerHTML=gems(S.cls).filter(g=>g.l<=S.lvl&&!S.g[g.k]).slice(0,5).map(g=>`<label class="item">${gem(g.en)}<div><b>${esc(tr(g.ru))}</b><small>${LANG==='en'?'':esc(g.en)+'. '}${g.to?(tr("Вставь в:")+" ")+esc(tr(g.to)):''}</small></div><input type="checkbox" data-g="${esc(g.k)}" aria-label="${tr("{0}: взял",esc(tr(g.ru)))}"></label>`).join('')||empty(tr("Всё для твоего уровня уже взято."));
  // маршрут
  const A=ACT[act];$('actt').textContent=`${tr("Акт {0}",ROM[act])}`;$('actn').textContent=`${tr("Город: {0}. {1}",tr(A.town),tr(A.note))}`;$('only').setAttribute('aria-pressed',only);
  $('acts').innerHTML=ACT.map((A,i)=>{const d=A.zs.filter(z=>has(S.z,z.i)).length;return`<button data-a="${i}" aria-pressed="${i===act}" style="background-image:url(img/act${i+1}.jpg)"><b>${ROM[i]}</b><span>${tr("{0} из {1}",d,A.zs.length)}</span><i style="width:${d/A.zs.length*100}%"></i></button>`}).join('');
  $('zones').innerHTML=A.zs.filter(z=>!only||z.b.length).map(z=>`<div class="z ${has(S.z,z.i)?'done':''} ${n&&n.i===z.i?'cur':''}"><input type="checkbox" data-z="${z.i}" ${has(S.z,z.i)?'checked':''} aria-label="${tr("{0} пройдена",esc(tr(z.ru)))}"><div><h3>${esc(tr(z.ru))}</h3><small>${tr("{0}{1} уровень{2}{3}",LANG==='en'?'':esc(z.en)+', ',z.l,z.o?tr(", по желанию"):'',S.at===z.i?tr(". Ты здесь"):has(S.v,z.i)?tr(". Ты здесь был"):'')}</small>${z.boss?`<div class="boss">${ic('skull')}${esc(tr(z.boss))}</div>`:''}</div><div>${z.b.map(b=>`<label class="bon"><input type="checkbox" data-b="${b.i}" ${has(S.b,b.i)?'checked':''}><span><b>${esc(tr(b.n))}</b><small>${esc(tr(b.h))}</small></span></label>`).join('')}</div>${n&&n.i===z.i?'':`<button class="btn" data-here="${z.i}">${tr("Я здесь")}</button>`}</div>`).join('');
  // вещи
  const warn=new Set(rec.filter(r=>r.p>=40).map(r=>r.s));
  $('doll').innerHTML=Object.keys(SLOT).map(s=>{const i=eq[s];return`<button class="slot ${i&&warn.has(s)?'warn':''} ${selSlot===s?'sel':''}" style="grid-area:${s}" data-slot="${s}">${i?`${itemPic(i.bn,s)}<b class="r${i.r}">${esc(i.name)}</b><small>${esc(i.dps||i.arm||i.ev||i.es?sub(i):'')}</small>`:`<span class="g">${ic(s)}</span><small>${SLOT[s]}</small>`}</button>`}).join('');
  $('recs').innerHTML=rec.slice(0,6).map(recRow).join('')||empty(tr("Для твоего уровня всё в порядке."));
  $('tot').innerHTML=[['fire',tr("Огонь")],['cold',tr("Холод")],['light',tr("Молния")],['chaos',tr("Хаос")]].map(([k,nm])=>`<div class="res"><span>${nm}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,tot[k]/75*100))}%"></i></div><span>${tot[k]}%</span></div>`).join('')+`<p class="fine">${tr("Полоска полная при 75%. Штрафы за акты и пассивки не учтены.")}</p><div class="tags" style="margin-top:12px"><span class="tag">${tr("здоровье +{0}",tot.life)}</span><span class="tag">${tr("мана +{0}",tot.mana)}</span><span class="tag">${tr("дух +{0}",tot.spirit)}</span><span class="tag">${tr("скорость +{0}%",tot.ms)}</span></div>`;
  itemView(eq);pendView(eq);buildView();chronView();friendsView()}

const pct=o=>Math.round((o.z||[]).length/Z.length*100);
function rosterView(){const cur=S.ch||S.name,L=[[cur||tr("Безымянный изгнанник"),S,1],...Object.entries(S.cs)];
  $('roster').innerHTML=L.map(([n,o,on])=>`<div class="hero-card ${on?'on':''}"><button class="hc" ${on?'aria-current="true"':`data-sw="${esc(n)}"`}><span class="pt">${por(o.cls,o.asc)}</span><span><b>${esc(n)}</b><small>${tr("{0}, {1} уровень",esc(cn(o.cls,o.asc)),o.lvl)}</small><span class="bar"><i style="width:${pct(o)}%"></i></span></span></button>${on?'':`<button class="x" data-rm="${esc(n)}" aria-label="${tr("Удалить {0}",esc(n))}">×</button>`}</div>`).join('')
   +found.map(f=>`<div class="hero-card new"><div class="hc"><span class="pt">${por(f.cls,f.asc)}</span><span><b>${esc(f.n)}</b><small>${tr("{0}, {1} уровень. Это твой персонаж?",esc(cn(f.cls,f.asc)),f.lvl)}</small><span class="row"><button class="btn red" data-my="${esc(f.n)}">${tr("Мой")}</button><button class="btn" data-nm="${esc(f.n)}">${tr("Не мой")}</button></span></span></div></div>`).join('')
   +`<button class="hero-card add" data-add="1"><b>+</b><span>${tr("Добавить персонажа")}</span></button>`}
function swTo(n,auto){const o=S.cs[n];if(!o)return;change(()=>{const cs={...S.cs,[S.ch||S.name||tr("Безымянный изгнанник")]:per(S)};delete cs[n];Object.assign(S,per(DEF),o,{cs,ch:n,sw:auto?S.sw:Date.now()})});act=next(S)?.a??5;pend=null;selSlot='';if(text)useLog(text,!!handle);render()}
function mine(f){change(()=>{const o={...per(DEF),cls:f.cls,asc:f.asc,lvl:f.lvl,ch:f.n};if(!S.ch){Object.assign(S,{ch:f.n,cls:f.cls,asc:f.asc,lvl:f.lvl})}else S.cs={...S.cs,[f.n]:o};S.nc=S.nc.filter(x=>x!==f.n);found=found.filter(x=>x!==f)});if(text)useLog(text,!!handle)}

const dur=s=>{const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?`${tr("{0} ч {1} мин",h,m)}`:`${tr("{0} мин",Math.max(1,m))}`};
function chronView(){const H=S.hist,dz={};let sum=0;H.forEach(e=>{if(e.k==='z'&&e.d){sum+=e.d;dz[e.x]=(dz[e.x]||0)+e.d}});const de=H.filter(e=>e.k==='d').length;
  $('nums').innerHTML=[[sum?dur(sum):tr("0 мин"),tr("в игре")],[S.v.length,tr("зон посещено")],[S.lvl,tr("уровень")],[de,tr("смертей записано")]].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('');
  const L={z:['zone',e=>e.z>=0?`${tr("Вошёл в зону: {0}",e.x)}`:`${tr("Побывал: {0}",e.x)}`],l:['lvl',e=>`${tr("Получил {0} уровень",e.x)}`],p:['passive',e=>`${tr("Взял пассивку: {0}",e.x)}`],d:['death',e=>`${tr("Погиб{0}",e.x?': '+e.x:'')}`],b:['bonus',e=>`${tr("Получил бонус: {0}",e.x)}`]};let day='';
  $('tale').innerHTML=H.filter((e,i)=>{if(e.k!=='z')return true;for(let j=i-1;j>=0;j--)if(H[j].k==='z')return H[j].x!==e.x;return true}).sort((a,b)=>b.t-a.t).slice(0,80).map(e=>{const D=new Date(e.t),d=D.toLocaleDateString(LANG,{day:'numeric',month:'long'}),h=d!==day?`<div class="day">${d}</div>`:'';day=d;return`${h}<div class="t ${e.k}">${ic(L[e.k][0])}<span>${esc(L[e.k][1]({...e,x:tr(e.x)}))}</span><time>${D.toLocaleTimeString(LANG,{hour:'2-digit',minute:'2-digit'})}</time></div>`}).join('')||empty(tr("Летопись пуста. Подключи игру, и записи появятся сами."));
  const zs=Object.entries(dz).sort((a,b)=>b[1]-a[1]).slice(0,10),mx=zs[0]?.[1]||1;$('ztime').innerHTML=zs.map(([n,s])=>`<div class="res" style="grid-template-columns:minmax(110px,1fr) 1.2fr 96px"><span>${esc(tr(n))}</span><div class="bar"><i style="width:${s/mx*100}%"></i></div><span>${dur(s)}</span></div>`).join('')||empty(tr("Пока нет данных."));
  $('pas').innerHTML=S.pas.length?S.pas.map(p=>`<span class="tag">${esc(p)}</span>`).join(''):empty(tr("Пока нет данных."))}
const note=(k,x)=>{S.hist=[...S.hist,{t:Date.now(),k,x}].slice(-700)};

function itemView(eq){const i=eq[selSlot];$('itemv').innerHTML=!i?'':`<h2>${SLOT[selSlot]}</h2><div class="card"><h3 class="r${i.r}">${esc(i.name)}</h3>${i.base?`<span class="fine">${esc(i.base)}</span>`:''}<span>${esc(sub(i))}${i.req?`${tr("{0}для {1} уровня",sub(i)?', ':'',i.req)}`:''}</span>${i.mods.length?`<div>${i.mods.map(esc).join('<br>')}</div>`:''}<button class="btn" data-off="${selSlot}">${tr("Убрать")}</button></div>`}
const STN={life:tr("здоровье"),mana:tr("мана"),spirit:tr("дух"),ms:tr("скорость передвижения"),as:tr("скорость атаки"),fire:tr("сопр. огню"),cold:tr("сопр. холоду"),light:tr("сопр. молнии"),chaos:tr("сопр. хаосу"),flat:tr("урон к атакам")};
function pendView(eq){const p=pend;if(!p){$('pend').innerHTML='';return}const o=eq[p.slot],i=p.it;let v='',d=[];
  if(p.slot==='weapon'&&o?.dps&&i.dps){const x=Math.round((i.dps/o.dps-1)*100);v=Math.abs(x)<3?tr("По урону почти одинаковы."):x>0?`<span class="up">${tr("Новое бьёт сильнее на {0}%.",x)}</span>`:`<span class="down">${tr("Новое слабее на {0}%.",-x)}</span>`}
  if(o){for(const k in STN){const x=(i.st[k]||0)-(o.st[k]||0);if(x)d.push([x,STN[k]])}for(const [k,nm] of [['arm',tr("броня")],['ev',tr("уклонение")],['es',tr("щит")]]){const x=i[k]-o[k];if(x)d.push([x,nm])}}
  $('pend').innerHTML=`<div class="card" style="margin-bottom:18px"><h3>${tr("Новый предмет:")} <span class="r${i.r}">${esc(i.name)}</span></h3><span class="fine">${tr("Сейчас надето: {0}",esc(o?.name||tr("ничего")))}</span>${v?`<span>${v}</span>`:''}${d.length?`<div class="tags">${d.map(([x,nm])=>`<span class="tag ${x>0?'up':'down'}">${nm} ${x>0?'+':'−'}${Math.abs(x)}</span>`).join('')}</div>`:''}${i.req>S.lvl?`<span class="down">${tr("Нужен {0} уровень, у тебя {1}.",i.req,S.lvl)}</span>`:''}${i.cat==='Ring'?`<div class="row"><button class="btn" data-ps="ring1" aria-pressed="${p.slot==='ring1'}">${tr("Первое кольцо")}</button><button class="btn" data-ps="ring2" aria-pressed="${p.slot==='ring2'}">${tr("Второе кольцо")}</button></div>`:''}<div class="row"><button class="btn red" data-wear="1">${tr("Надеть")}</button><button class="btn" data-wear="0">${tr("Оставить старое")}</button></div></div>`}
function addItem(t){const it=parseItem(t);if(!it){$('gmsg').textContent=tr("Это не похоже на предмет. Наведи мышь на вещь в игре, нажми Ctrl+C и вставь снова.");return}
  let s=it.slot;if(it.cat==='Ring'&&S.eq.ring1&&!S.eq.ring2)s='ring2';
  if(!S.eq[s]){change(()=>{S.eq={...S.eq,[s]:it.raw};selSlot=s});$('gmsg').textContent=`${tr("{0}: добавлено.",it.name)}`}else if(S.eq[s]===it.raw)$('gmsg').textContent=tr("Этот предмет уже надет.");else{pend={it,slot:s};$('gmsg').textContent='';render();$('pend').scrollIntoView({block:'center'})}}

function friendsView(){
  $('fid').textContent=S.fid.slice(0,5)+'-'+S.fid.slice(5);
  const all=[{...S,me:1},...S.fr.filter(f=>f.d).map(f=>f.d)],low=all.map(next).filter(Boolean).sort((a,b)=>a.i-b.i)[0];
  $('together').textContent=all.length<2?tr("Добавь друга, и тут появится, куда вам идти вместе."):low?`${tr("Идите вместе: {0}, акт {1}. Её прошли ещё не все.",tr(low.ru),low.a+1)}`:tr("Все прошли сюжет.");
  $('reqs').innerHTML=S.req.length?tr("<h2>Заявки</h2><div class=\"list\">")+S.req.map(r=>`<div class="item"><div><b>${esc(r.name)}</b><small>${tr("{0}-{1}. Увидит твой прогресс, если примешь.",r.id.slice(0,5),r.id.slice(5))}</small></div><button class="btn red" data-acc="${r.id}">${tr("Принять")}</button><button class="btn" data-dec="${r.id}">${tr("Отклонить")}</button></div>`).join('')+'</div>':'';
  $('flist').innerHTML=S.fr.map((f,i)=>{const d=f.d,n=d&&next(d),on=f.id&&Net.online(f.id);return`<div class="item ${openF===i?'cur':''}"><i class="lamp ${on?'ok':''}"></i>${d?`<span class="pt">${por(d.cls)}</span>`:''}<div><b>${esc(f.name||tr("Новый друг"))}</b><small>${d?`${tr("{0}, {1} ур. {2}. Бонусы {3}/{4}. {5}",CL[d.cls][0],d.lvl,n?`${tr("Акт {0}, {1}",n.a+1,esc(tr(n.ru)))}`:tr("Сюжет пройден"),d.b.length,B.length,on?tr("В сети"):(tr("Был")+" ")+ago(f.seen||d.upd))}`:tr("Ждём подтверждения. Попроси друга открыть сайт и принять заявку.")}</small>${d?`<div class="bar" style="margin-top:8px"><i style="width:${Math.round(d.z.length/Z.length*100)}%"></i></div>`:''}</div>${d?`<button class="btn" data-fo="${i}" aria-pressed="${openF===i}">${tr("Подробнее")}</button>`:''}<button class="btn" data-fd="${i}">${tr("Убрать")}</button></div>`}).join('')||empty(tr("Друзей пока нет. Отправь приглашение, друг откроет ссылку и нажмёт «Добавить»."));
  const f=S.fr[openF],d=f?.d;$('fview').innerHTML=!d?'':`<h2>${esc(f.name)}</h2><div class="cols two"><div><h3>${tr("Вещи")}</h3><div class="list" style="margin-top:10px">${d.eq.map(e=>`<div class="item"><span class="gem">${e[4]?itemPic(e[4],e[0]):ic(e[0])}</span><div><b class="r${e[2]}">${esc(e[1])}</b><small>${SLOT[e[0]]}${e[3]?'. '+esc(e[3]):''}</small></div></div>`).join('')||empty(tr("Друг ещё не добавил вещи."))}</div></div><div><h3>${tr("Пропущенные бонусы")}</h3><div class="list" style="margin-top:8px">${missing(d).map(b=>`<div class="item"><div><b>${esc(tr(b.n))}</b><small>${tr("{0}, акт {1}",esc(tr(b.z.ru)),b.z.a+1)}</small></div></div>`).join('')||empty(tr("Ничего не пропущено."))}</div></div></div>`}
function onNet(){const on=S.fr.filter(f=>f.id&&Net.online(f.id)).length,st=Net.state;$('netLamp').className='lamp '+(on?'ok':st==='on'?'on':'');$('netTxt').textContent=S.req.length?`${tr("заявки: {0}",S.req.length)}`:on?`${tr("в сети: {0}",on)}`:st==='dup'?tr("открыто в другой вкладке"):st==='none'?tr("связь недоступна"):st==='on'?tr("друзья"):tr("подключаюсь");friendsView()}
function addFriend(t){t=String(t).trim();const snap=decSnap(t);if(snap){change(()=>S.fr=[...S.fr.filter(f=>f.id||f.name!==snap.name),{id:'',name:snap.name,d:snap,seen:snap.upd}]);$('amsg').textContent=`${tr("{0}: добавлен снимок прогресса.",snap.name)}`;return}
  const id=(t.match(/add-([A-Za-z2-9-]+)/)?.[1]||t).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!/^[A-Z2-9]{10}$/.test(id)){$('amsg').textContent=tr("Код не подошёл. В нём 10 букв и цифр, например ABCDE-FGH23.");return}
  if(id===S.fid){$('amsg').textContent=tr("Это твой собственный код.");return}if(S.fr.some(f=>f.id===id)){$('amsg').textContent=tr("Этот друг уже в списке.");return}
  const r=S.req.find(r=>r.id===id);change(()=>{S.fr=[...S.fr,{id,name:r?.name||'',wait:true}];S.req=S.req.filter(x=>x.id!==id);S.no=S.no.filter(x=>x!==id)});Net.tell(id);$('addI').value='';$('amsg').textContent=tr("Заявка отправлена. Она дойдёт, когда друг откроет сайт.")}

// Лог игры
let text='',poll,handle;
function parseLog(t){const ch={},ev=[];let sc=false,last=0,open=null;const T=l=>{const m=l.match(/^(\d{4})\/(\d\d)\/(\d\d) (\d\d):(\d\d):(\d\d)/);return m?+new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]):0},end=()=>{if(open){open.d=Math.min(10800,Math.max(0,Math.round((last-open.t)/1e3)));open=null}};
  t.split(/\r?\n/).forEach((l,i)=>{let m,c;const tm=T(l);if(/LOG FILE OPENING/.test(l)){end();return}if(tm)last=tm;
  if((m=l.match(/Client \d+\] : (\S+) \(([^)]+)\)\D*(\d+)/))&&(c=who(m[2]))){const L=+m[3];Object.assign(ch[m[1]]??={first:i},{l:L,...c});ev.push({i,t:tm,who:m[1],l:L})}
  else if(m=l.match(/Client \d+\] : (.+?) (?:has been slain|(?:был[аи]?|был\(а\)) убит|погиб)/))ev.push({i,t:tm,who:m[1],dead:1});
  else if(/Client \d+\] Generating level \d+ area "/.test(l)){end();sc=true}
  else if(sc&&(m=l.match(/Client \d+\] \[SCENE\] Set Source \[(.+)\]/))&&!/^\((null|unknown)\)$/.test(m[1])){sc=false;const z=Z.find(z=>z.ru===m[1]||z.en===m[1]);open={i,t:tm,z:z?z.i:-1,n:m[1],d:0};ev.push(open)}
  else if(m=l.match(/Client \d+\] Successfully (un)?allocated passive skill id: (\S+), name: (.+)$/))ev.push({i,t:tm,p:m[2],n:m[3],un:!!m[1]})});end();return{ch,ev}}
function chron(ev,me){const H=new Map(S.hist.map(e=>[e.t+e.k+(e.k==='z'?'':e.x),e]));let ch=false;ev.forEach(e=>{const r=e.z!=null?{t:e.t,k:'z',x:e.n,z:e.z,d:e.d}:e.l?(e.who===me&&{t:e.t,k:'l',x:e.l}):e.dead?(e.who===me&&{t:e.t,k:'d',x:''}):e.un?null:{t:e.t,k:'p',x:e.n};if(!r)return;const k=r.t+r.k+(r.k==='z'?'':r.x),o=H.get(k);if(!o||(r.d||0)>(o.d||0)){H.set(k,r);ch=true}});if(ch)S.hist=[...H.values()].sort((a,b)=>a.t-b.t).slice(-700);return ch}
// Чьё событие: если своих персонажей несколько, зоны до первого уровня относятся к тому, кто этот уровень получил
function owners(ev,my){let cur='',seg=[];ev.forEach(e=>{if(e.z===0){cur='';seg=[]}if(e.l&&my.includes(e.who)){if(!cur)seg.forEach(x=>x.o=e.who);cur=e.who;seg=[]}e.o=cur;if(!cur)seg.push(e)});seg.forEach(e=>e.o=S.ch)}
function useLog(t,live){text=t;const {ch,ev}=parseLog(t),names=Object.keys(ch),msg=x=>$('lmsg').textContent=x;
  if(!ev.length&&!names.length)return msg(tr("В файле пока нет событий игры. Нужен LatestClient.txt или Client.txt из папки logs."));
  if(!S.ch&&names.length===1)S.ch=names[0];
  const my=[S.ch,...Object.keys(S.cs)].filter(Boolean);
  found=names.filter(n=>!my.includes(n)&&!has(S.nc,n)).map(n=>({n,cls:ch[n].cls,asc:ch[n].asc,lvl:ch[n].l}));
  let up=false;for(const n of Object.keys(S.cs)){const c=ch[n],o=S.cs[n];if(c&&c.l>o.lvl){S.cs={...S.cs,[n]:{...o,lvl:c.l,cls:c.cls,asc:c.asc||o.asc}};up=true}}if(up)save(false);
  const ll=ev.filter(e=>e.l&&my.includes(e.who)).at(-1);if(live&&ll&&ll.who!==S.ch&&S.cs[ll.who]&&ll.t>S.sw)return swTo(ll.who,true);
  if(!S.ch){render();return msg(tr("В логе несколько персонажей. Отметь своих на главной странице."))}
  owners(ev,my);const one=my.length<2,c=ch[S.ch],from=c?c.first:0,E=one?ev:ev.filter(e=>e.o===S.ch||e.who===S.ch),nh=chron(E,S.ch),vis=E.filter(e=>e.z>=0&&(!one||e.i>=from||e.z===0)).map(e=>e.z),pas=new Map();E.filter(e=>e.p&&(!one||e.i>=from)).forEach(e=>e.un?pas.delete(e.p):pas.set(e.p,e.n));
  const lvl=live?c?.l||S.lvl:Math.max(c?.l||0,S.lvl),v=[...new Set([...S.v,...vis])],at=vis.at(-1)??S.at,top=Math.max(-1,...v),done=v.filter(i=>i<top&&!has(S.am,i)),np=[...new Set([...S.pas,...pas.values()])].filter(n=>![...E].some(e=>e.un&&e.n===n)||[...pas.values()].includes(n));
  const k=c||{cls:S.cls,asc:S.asc};
  if(nh||lvl!==S.lvl||v.length!==S.v.length||at!==S.at||done.length||np.join()!==S.pas.join()||k.cls!==S.cls||(k.asc&&k.asc!==S.asc))change(()=>{const oa=next(S)?.a;Object.assign(S,{lvl,v,at,pas:np,cls:k.cls,asc:k.asc||S.asc,am:[...S.am,...done],z:[...new Set([...S.z,...done])]});if(!S.name)S.name=S.ch;if(act===oa)act=next(S)?.a??5});else render();
  msg(`${tr("{0}{1} уровень. {2}{3}",S.ch?S.ch+', ':'',lvl,at>=0?(tr("Последняя зона:")+" ")+tr(Z[at].ru)+'. ':'',live?tr("Обновляется само."):tr("Чтобы обновить, выбери файл ещё раз."))}`);if(live){$('gameLamp').className='lamp ok';$('gameTxt').textContent=`${tr("{0}, {1} уровень",S.ch||tr("игра"),lvl)}`}}
const idb=(m,v)=>new Promise((ok,no)=>{const r=indexedDB.open('sns-poe2',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('h',m==='get'?'readonly':'readwrite').objectStore('h'),q=m==='get'?t.get('log'):m==='put'?t.put(v,'log'):t.delete('log');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}});
function stopLog(t){clearInterval(poll);$('gameLamp').className='lamp';$('gameTxt').textContent=tr("игра не подключена");if(t)$('lmsg').textContent=t}
async function follow(h){clearInterval(poll);handle=h;let mod=-1;const tick=async()=>{const f=await h.getFile();if(f.lastModified!==mod){mod=f.lastModified;useLog(await f.text(),true)}};await tick();$('link').textContent=tr("Выбрать другой файл");$('unlink').hidden=false;poll=setInterval(()=>tick().catch(()=>stopLog(tr("Связь с файлом прервалась. Подключи игру снова."))),5000)}
$('link').onclick=async()=>{if(handle&&!$('link').dataset.new&&$('link').dataset.re){try{if(await handle.requestPermission({mode:'read'})==='granted'){delete $('link').dataset.re;return follow(handle)}}catch{}delete $('link').dataset.re}
  if(!window.showOpenFilePicker)return $('file').click();let h;try{[h]=await showOpenFilePicker({types:[{description:tr("Лог игры"),accept:{'text/plain':['.txt']}}]})}catch{return}try{await follow(h);await idb('put',h)}catch{$('lmsg').textContent=tr("Файл не читается. Попробуй ещё раз.")}};
$('unlink').onclick=async()=>{handle=null;stopLog(tr("Игра отключена. Прогресс остался."));$('unlink').hidden=true;$('link').textContent=tr("Подключить игру");try{await idb('del')}catch{}};
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)useLog(await f.text())};
$('old').onclick=()=>$('file').click();
const dz=$('drop');dz.ondragover=e=>{e.preventDefault();dz.classList.add('on-drag')};dz.ondragleave=()=>dz.classList.remove('on-drag');
dz.ondrop=async e=>{e.preventDefault();dz.classList.remove('on-drag');const f=e.dataTransfer.files[0],p=e.dataTransfer.items?.[0]?.getAsFileSystemHandle?.();let h=null;try{h=await p}catch{}try{if(h?.kind==='file'){await follow(h);await idb('put',h);return}}catch{}if(f)useLog(await f.text())};
async function resume(){try{const h=await idb('get');if(!h)return;handle=h;if(await h.queryPermission({mode:'read'})==='granted')await follow(h);else{$('link').textContent=tr("Продолжить слежение");$('link').dataset.re=1;$('unlink').hidden=false;$('gameTxt').textContent=tr("нажми, чтобы продолжить")}}catch{}}

// Управление
$('nc').innerHTML=$('cls').innerHTML=Object.entries(CL).map(([k,c])=>`<option value="${k}">${c[0]}</option>`).join('');
const setL=v=>change(()=>S.lvl=Math.min(100,Math.max(1,Math.round(v)||1)));
$('cls').onchange=e=>change(()=>{S.cls=e.target.value;S.asc='';bcls=''});$('lvl').onchange=e=>setL(+e.target.value);$('dn').onclick=()=>setL(S.lvl-1);$('up').onclick=()=>setL(S.lvl+1);$('name').oninput=e=>{S.name=e.target.value;save();$('who').textContent=S.ch||S.name||tr("Безымянный изгнанник")};
$('nowb').onclick=()=>change(()=>{S.z=tog(S.z,next(S).i,true);act=next(S)?.a??5});$('only').onclick=()=>{only=!only;render()};
$('nf').onsubmit=e=>{const n=$('nn').value.trim().slice(0,30);if(e.submitter?.value==='no'||!n)return;if(n===S.ch||S.cs[n]){e.preventDefault();$('nm').textContent=tr("Такой персонаж уже есть.");return}mine({n,cls:$('nc').value,asc:'',lvl:Math.min(100,Math.max(1,+$('nl').value||1))});$('nf').reset();$('nm').textContent=''};
$('addB').onclick=()=>addFriend($('addI').value);$('addI').onkeydown=e=>{if(e.key==='Enter')addFriend(e.target.value)};
const copy=async(b,t)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent=tr("Скопировано")}catch{b.textContent=tr("Не вышло")}setTimeout(()=>b.textContent=o,1800)};
$('cpId').onclick=e=>copy(e.target,$('fid').textContent);$('cpLink').onclick=e=>copy(e.target,location.href.split('#')[0]+'#add-'+S.fid);
$('pasteB').onclick=async()=>{try{addItem(await navigator.clipboard.readText())}catch{$('gmsg').textContent=tr("Браузер не дал прочитать буфер. Нажми Ctrl+V.")}};
document.addEventListener('paste',e=>{if(e.target.closest?.('input,textarea'))return;const t=e.clipboardData.getData('text');if(!t)return;e.preventDefault();if(view!=='gear')location.hash='gear';setTimeout(()=>addItem(t),50)});
document.addEventListener('change',e=>{const d=e.target.dataset,on=e.target.checked;if(d.z)change(()=>S.z=tog(S.z,+d.z,on));else if(d.b)change(()=>{S.b=tog(S.b,+d.b,on);if(on)note('b',B[+d.b].n)});else if(d.g)change(()=>{S.g={...S.g};on?S.g[d.g]=1:delete S.g[d.g]})});
document.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
  if(d.a){act=+d.a;render()}else if(d.here)change(()=>{const i=+d.here;S.z=[...new Set([...S.z.filter(x=>x!==i),...Z.filter(z=>z.i<i&&!z.o).map(z=>z.i)])]});
  else if(d.slot){selSlot=selSlot===d.slot&&view==='gear'?'':d.slot;if(view!=='gear')location.hash='gear';render()}else if(d.off)change(()=>{S.eq={...S.eq};delete S.eq[d.off]});
  else if(d.ps){pend.slot=d.ps;render()}else if(d.wear)change(()=>{if(d.wear==='1'){S.eq={...S.eq,[pend.slot]:pend.it.raw};selSlot=pend.slot}pend=null});
  else if(d.bc){bcls=d.bc;render()}else if(d.mine)change(()=>{S.cls=bcls;S.asc='';bcls=''});else if(d.acc)addFriend(d.acc);else if(d.sw)swTo(d.sw);else if(d.my)mine(found.find(f=>f.n===d.my));else if(d.nm)change(()=>{S.nc=[...S.nc,d.nm].slice(-200);found=found.filter(f=>f.n!==d.nm)});
  else if(d.rm){if(confirm(`${tr("Удалить {0} из списка?",d.rm)}`))change(()=>{S.cs={...S.cs};delete S.cs[d.rm];S.nc=[...S.nc,d.rm]})}
  else if(d.add){$('dlg').showModal();$('nn').focus()}else if(d.lang){localStorage.setItem('sns-poe2-l',d.lang);location.reload()}else if(d.dec)change(()=>{S.req=S.req.filter(r=>r.id!==d.dec);S.no=[...S.no,d.dec].slice(-100)});
  else if(d.fo){openF=openF===+d.fo?null:+d.fo;friendsView()}else if(d.fd)change(()=>{const f=S.fr[+d.fd];if(f.id){Net.conns[f.id]?.close();S.no=[...S.no,f.id].slice(-100)}S.fr=S.fr.filter(x=>x!==f);openF=null})});
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='sns-poe2.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('imp').onclick=()=>$('impF').click();$('impF').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(!CL[o.cls]||!Array.isArray(o.z))throw 0;localStorage.setItem(KEY,JSON.stringify(norm(o)));location.reload()}catch{$('smsg').textContent=tr("Это не копия прогресса трекера.")}};
function norm(o){const n={...DEF,cs:{}};for(const k in DEF)if(o&&k in o&&typeof o[k]===typeof DEF[k]&&Array.isArray(o[k])===Array.isArray(DEF[k]))n[k]=o[k];if(!CL[n.cls])n.cls='ranger';const cs={};for(const k in n.cs){const c=n.cs[k],q=per(DEF);if(!c||!CL[c.cls])continue;for(const f of PER)if(typeof c[f]===typeof DEF[f]&&Array.isArray(c[f])===Array.isArray(DEF[f]))q[f]=c[f];cs[k]=q}n.cs=cs;if(!Z[n.at])n.at=-1;if(!/^[A-Z2-9]{10}$/.test(n.fid))n.fid=newId();n.fr=n.fr.map(f=>({...f,d:f.d&&CL[f.d.cls]?f.d:null}));n.req=n.req.filter(r=>/^[A-Z2-9]{10}$/.test(r.id));return n}
function route(){let h=location.hash.slice(1);if(h.startsWith('add-')){$('addI').value=h.slice(4);$('amsg').textContent=tr("Тебя пригласили в друзья. Нажми «Добавить».");h='friends';history.replaceState(null,'','#friends')}
  if(h.startsWith('builds/')){deep=h.split('/').slice(1);h='builds';history.replaceState(null,'','#builds')}
  view=document.querySelector(`[data-v="${CSS.escape(h)}"]`)?h:'now';document.querySelectorAll('[data-v]').forEach(s=>{s.hidden=s.dataset.v!==view;s.classList.toggle('swap',s.dataset.v===view)});document.querySelectorAll('.cloth a').forEach(a=>a.classList.toggle('active',a.hash==='#'+view));buildView();wikiView();scrollTo(0,0)}
addEventListener('hashchange',route);
try{S=norm(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{S=norm(null)}
act=next(S)?.a??5;$('repo').href=CFG.repo;save(false);render();route();document.querySelectorAll('.cloth a').forEach(a=>a.insertAdjacentHTML('afterbegin',ic(a.dataset.i)));document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===LANG));
const big=()=>innerWidth>900,flag=o=>{document.body.classList.toggle('flag',o);$('crest').setAttribute('aria-expanded',o);$('flag').inert=!o};$('flag').inert=!big();setTimeout(()=>flag(big()),250);$('crest').onclick=()=>flag(!document.body.classList.contains('flag'));$('shade').onclick=()=>flag(false);document.querySelectorAll('.cloth a').forEach(a=>a.addEventListener('click',()=>big()||flag(false)));const fy=()=>document.body.style.setProperty('--fy',Math.max(12,104-scrollY)+'px');addEventListener('scroll',fy,{passive:true});fy();addEventListener('keydown',e=>{if(e.key==='Escape'&&!big())flag(false)});
Net.start();resume();
