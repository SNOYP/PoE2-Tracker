'use strict';
const Z=[],B=[],ACT=RAW.map(([town,note,t],a)=>({town,note,zs:t.split('\n').map(r=>{const [ru,en,l,boss,o,bs]=r.split('|'),z={i:Z.length,a,ru,en,l:+l,boss,o:!!o,b:[]};Z.push(z);if(bs)bs.split(';;').forEach(x=>{const [n,h]=x.split('::'),b={i:B.length,z,n,h};B.push(b);z.b.push(b)});return z})}));
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KEY='sns-poe2';
const newId=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');
const DEF={name:'',cls:'ranger',lvl:1,z:[],b:[],v:[],am:[],g:{},pas:[],at:-1,ch:'',upd:0,eq:{},fid:'',fr:[],req:[],no:[],hist:[]};
let S={...DEF},act=0,only=false,bcls='',selSlot='',pend=null,openF=null,view='now',netKey='';
const has=(a,i)=>a.includes(i),tog=(a,i,on)=>on?(has(a,i)?a:[...a,i]):a.filter(x=>x!==i),next=s=>Z.find(z=>!z.o&&!has(s.z,z.i));
const gear=()=>{const o={};for(const s in SLOT)if(S.eq[s]){const i=parseItem(S.eq[s]);if(i)o[s]=i}return o};
const f1=x=>x.toFixed(1).replace('.',','),ic=k=>`<svg class="i" viewBox="0 0 512 512" aria-hidden="true">${ICO[k]||''}</svg>`,gem=en=>`<span class="gem">${GEMI[en]?`<img src="${CDN+GEMI[en]}" alt="" loading="lazy" data-fb="gem">`:ic('gem')}</span>`,sub=i=>i.dps?f1(i.dps)+' ур/с':[i.arm&&'броня '+i.arm,i.ev&&'уклонение '+i.ev,i.es&&'щит '+i.es].filter(Boolean).join(', ')||(i.mods[0]||'').slice(0,60);
function save(touch=true){if(touch)S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{$('smsg').textContent='Браузер не даёт сохранять данные. Скачай копию.'}if(touch)Net.cast()}
function change(f){f();save();render()}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?'только что':m<60?m+' мин назад':m<1440?Math.round(m/60)+' ч назад':Math.round(m/1440)+' дн назад'};
const gems=c=>CL[c][3].split('\n').map(r=>{const [l,en,ru,to]=r.split('|');return{l:+l,en,ru,to,k:c+':'+en+(to||'')}});
const gemRow=(g,lv)=>`<label class="item ${g.l>lv?'off':''}">${gem(g.en)}<div><b>${esc(g.ru)}</b><small>${esc(g.en)}, с ${g.l} уровня</small></div><input type="checkbox" data-g="${esc(g.k)}" ${S.g[g.k]?'checked':''} aria-label="${esc(g.ru)}: взял"></label>`;
const recRow=x=>`<button class="item" data-slot="${x.s}"><span class="gem">${ic(x.s)}</span><div><b>${esc(x.t)}</b><small>${esc(x.why)}</small></div></button>`;
const missing=s=>{const n=next(s),far=Math.max(-1,...s.z,n?n.i-1:Z.length-1);return B.filter(b=>b.z.i<=far&&!has(s.b,b.i))};
const empty=t=>`<p class="fine">${t}</p>`;

const ROM=['I','II','III','IV','V','VI'];
// Картинки вещей подгружаются при первой надобности
let ITI=null,itiAsk=false;
const itemPic=(bn,s)=>{if(!ITI&&!itiAsk){itiAsk=true;fetch('item-icons.json?v=2').then(r=>r.json()).then(j=>{ITI=j;render()}).catch(()=>{})}const k=ITI?.n[bn];return k!=null?`<img src="${CDN+ITI.u[k]}" alt="" loading="lazy" data-fb="${s}">`:`<span class="g">${ic(s)}</span>`};
document.addEventListener('error',e=>{const f=e.target.dataset?.fb;if(f)e.target.outerHTML=f==='gem'?ic('gem'):`<span class="g">${ic(f)}</span>`},true);
const ask=()=>{const n=next(S),far=Math.max(-1,...S.z,n?n.i-1:Z.length-1);return B.filter(b=>!has(S.b,b.i)&&(b.z.i<=far||has(S.v,b.z.i)))};

function render(){
  const C=CL[S.cls],eq=gear(),tot=totals(eq,B.filter(b=>has(S.b,b.i))),rec=advise(eq,S.cls,S.lvl,tot),n=next(S);
  // сейчас
  const ha=n?n.a:5,hz=ACT[ha].zs,hd=hz.filter(z=>has(S.z,z.i)).length,all=Math.round(Z.filter(z=>has(S.z,z.i)).length/Z.length*100);
  $('hero').style.setProperty('--l',(n?90-hd/hz.length*48:-15)+'%');document.querySelectorAll('#hero .pic').forEach(p=>p.style.backgroundImage=`url(img/act${ha+1}.jpg)`);
  $('soul').textContent=`Путь пройден на ${all}%`;$('emb').innerHTML=ic(S.cls);
  $('who').textContent=S.name||'Безымянный изгнанник';$('whoSub').textContent=`${C[0]}, ${S.lvl} уровень. ${S.at>=0?'Последняя зона: '+Z[S.at].ru:''}`;$('cls').value=S.cls;if(document.activeElement!==$('lvl'))$('lvl').value=S.lvl;if(document.activeElement!==$('name'))$('name').value=S.name;
  if(n){const d=n.l-S.lvl;$('nowk').textContent=`Акт ${ROM[n.a]}, зона ${n.l} уровня`;$('nowt').textContent=n.ru;$('nowd').textContent=(n.boss?`Тебя ждёт ${n.boss}. `:'')+n.b.map(b=>`Награда: ${b.n}. ${b.h}. `).join('')+(d>=4?`Зона выше тебя на ${d}, сначала подкачайся.`:d<=-6?'Ты заметно сильнее зоны, иди дальше.':'По уровню зона тебе подходит.')}
  else{$('nowk').textContent='Конец пути';$('nowt').textContent='Зверь повержен';$('nowd').textContent='Сюжет пройден. Проверь, не остались ли бонусы.'}
  $('nowb').hidden=!n;
  $('nowGear').innerHTML=Object.keys(eq).length?rec.slice(0,4).map(recRow).join('')||empty('Всё в порядке для твоего уровня.'):`<a class="item" href="#gear"><span class="gem">${ic('gear')}</span><div><b>Добавь свои вещи</b><small>Скопируй предмет в игре и вставь на сайт. Появятся советы.</small></div></a>`;
  $('miss').innerHTML=ask().slice(0,6).map(b=>`<label class="item"><span class="gem">${ic('bonus')}</span><div><b>${esc(b.n)}</b><small>${esc(b.z.ru)}, акт ${ROM[b.z.a]}. ${esc(b.h)}</small></div><input type="checkbox" data-b="${b.i}" aria-label="${esc(b.n)}: взял"></label>`).join('')||empty('Ничего не пропущено.');
  $('nowGems').innerHTML=gems(S.cls).filter(g=>g.l<=S.lvl&&!S.g[g.k]).slice(0,5).map(g=>`<label class="item">${gem(g.en)}<div><b>${esc(g.ru)}</b><small>${esc(g.en)}${g.to?'. Вставь в: '+esc(g.to):''}</small></div><input type="checkbox" data-g="${esc(g.k)}" aria-label="${esc(g.ru)}: взял"></label>`).join('')||empty('Всё для твоего уровня уже взято.');
  // маршрут
  const A=ACT[act];$('actt').textContent=`Акт ${ROM[act]}`;$('actn').textContent=`Город: ${A.town}. ${A.note}`;$('only').setAttribute('aria-pressed',only);
  $('acts').innerHTML=ACT.map((A,i)=>{const d=A.zs.filter(z=>has(S.z,z.i)).length;return`<button data-a="${i}" aria-pressed="${i===act}" style="background-image:url(img/act${i+1}.jpg)"><b>${ROM[i]}</b><span>${d} из ${A.zs.length}</span><i style="width:${d/A.zs.length*100}%"></i></button>`}).join('');
  $('zones').innerHTML=A.zs.filter(z=>!only||z.b.length).map(z=>`<div class="z ${has(S.z,z.i)?'done':''} ${n&&n.i===z.i?'cur':''}"><input type="checkbox" data-z="${z.i}" ${has(S.z,z.i)?'checked':''} aria-label="${esc(z.ru)} пройдена"><div><h3>${esc(z.ru)}</h3><small>${esc(z.en)}, ${z.l} уровень${z.o?', по желанию':''}${S.at===z.i?'. Ты здесь':has(S.v,z.i)?'. Ты здесь был':''}</small>${z.boss?`<div class="boss">${ic('skull')}${esc(z.boss)}</div>`:''}</div><div>${z.b.map(b=>`<label class="bon"><input type="checkbox" data-b="${b.i}" ${has(S.b,b.i)?'checked':''}><span><b>${esc(b.n)}</b><small>${esc(b.h)}</small></span></label>`).join('')}</div>${n&&n.i===z.i?'':`<button class="btn" data-here="${z.i}">Я здесь</button>`}</div>`).join('');
  // вещи
  const warn=new Set(rec.filter(r=>r.p>=40).map(r=>r.s));
  $('doll').innerHTML=Object.keys(SLOT).map(s=>{const i=eq[s];return`<button class="slot ${i&&warn.has(s)?'warn':''} ${selSlot===s?'sel':''}" style="grid-area:${s}" data-slot="${s}">${i?`${itemPic(i.bn,s)}<b class="r${i.r}">${esc(i.name)}</b><small>${esc(i.dps||i.arm||i.ev||i.es?sub(i):'')}</small>`:`<span class="g">${ic(s)}</span><small>${SLOT[s]}</small>`}</button>`}).join('');
  $('recs').innerHTML=rec.slice(0,6).map(recRow).join('')||empty('Для твоего уровня всё в порядке.');
  $('tot').innerHTML=[['fire','Огонь'],['cold','Холод'],['light','Молния'],['chaos','Хаос']].map(([k,t])=>`<div class="res"><span>${t}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,tot[k]/75*100))}%"></i></div><span>${tot[k]}%</span></div>`).join('')+`<p class="fine">Полоска полная при 75%. Штрафы за акты и пассивки не учтены.</p><div class="tags" style="margin-top:12px"><span class="tag">здоровье +${tot.life}</span><span class="tag">мана +${tot.mana}</span><span class="tag">дух +${tot.spirit}</span><span class="tag">скорость +${tot.ms}%</span></div>`;
  itemView(eq);pendView(eq);buildView();chronView();friendsView()}

function buildView(){const c=bcls||S.cls,K=CL[c],N=NEED[c],T=TIPS[c],G=gems(c),lv=c===S.cls?S.lvl:100,ru=en=>G.find(g=>g.en===en)?.ru||en;
  $('btabs').innerHTML=Object.entries(CL).map(([k,x])=>`<button data-bc="${k}" aria-pressed="${k===c}">${ic(k)}${x[0]}</button>`).join('');
  const st=a=>`<ol class="steps2">${a.map(([en,t])=>`<li>${gem(en)}<div><b>${esc(ru(en))}</b>${esc(t)}</div></li>`).join('')}</ol>`,ul=(a,k)=>`<ul class="ul ${k==='skull'?'bad':''}">${a.map(t=>`<li>${ic(k)}<span>${esc(t)}</span></li>`).join('')}</ul>`;
  $('bbody').innerHTML=`<div class="hero bh frame"><div class="pic" style="background-image:url(img/act${T.art}.jpg);filter:sepia(.35) saturate(1.2) brightness(.75)"></div><div class="veil" style="--l:-20%"></div><div class="bigi">${ic(c)}</div><div class="txt"><p class="k">${esc(K[1])}</p><h1>${esc(K[0])}</h1><div class="stars" role="img" aria-label="Простота ${T.e} из 5">${[1,2,3,4,5].map(i=>`<span class="${i>T.e?'no':''}">${ic('skull')}</span>`).join('')}<small>простота для новичка</small></div><p>${esc(T.asc)}</p>${c===S.cls?'':'<button class="btn red" data-mine="1">Играю этим</button>'}</div></div>
  <div class="pm"><div><h3>Сила</h3><p>${esc(T.plus)}</p></div><div><h3>Слабость</h3><p>${esc(T.minus)}</p></div></div>
  <div class="cols two"><div><h2>Против толпы</h2>${st(T.pack)}</div><div><h2>Против босса</h2>${st(T.boss)}</div></div>
  <h2>Что носить</h2><div class="cols"><div class="item"><span class="gem">${ic('weapon')}</span><div><b>Оружие</b><small>${N.w.map(x=>CATRU[x]).join(', ')}${N.o?' и '+[...new Set(N.o.map(x=>CATRU[x]))].join(' или '):''}</small></div></div><div class="item"><span class="gem">${ic('body')}</span><div><b>Защита</b><small>${N.d}, здоровье, сопротивления до 75%</small></div></div><div class="item"><span class="gem">${ic('amulet')}</span><div><b>Что искать</b><small>${N.want}</small></div></div></div><p style="margin-top:12px">${esc(T.gear)}</p>
  <h2>Умения и поддержки</h2><div class="sk">${G.filter(g=>!g.to).map(m=>{const su=G.filter(g=>g.to===m.ru);return`<div class="skc">${gemRow(m,lv)}${su.length?`<div class="sup">${su.map(g=>gemRow(g,lv)).join('')}</div>`:''}</div>`}).join('')}</div>
  <div class="cols two"><div><h2>Советы</h2>${ul(T.tip,'now')}</div><div><h2>Частые ошибки</h2>${ul(T.bad,'skull')}</div></div><p style="margin-top:24px"><a href="${K[2]}" target="_blank" rel="noopener">Полный гайд с деревом пассивок</a></p>`}

const dur=s=>{const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?`${h} ч ${m} мин`:`${Math.max(1,m)} мин`};
function chronView(){const H=S.hist,dz={};let sum=0;H.forEach(e=>{if(e.k==='z'&&e.d){sum+=e.d;dz[e.x]=(dz[e.x]||0)+e.d}});const de=H.filter(e=>e.k==='d').length;
  $('nums').innerHTML=[[sum?dur(sum):'0 мин','в игре'],[S.v.length,'зон посещено'],[S.lvl,'уровень'],[de,'смертей записано']].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('');
  const L={z:['zone',e=>e.z>=0?`Вошёл в зону: ${e.x}`:`Побывал: ${e.x}`],l:['lvl',e=>`Получил ${e.x} уровень`],p:['passive',e=>`Взял пассивку: ${e.x}`],d:['death',e=>`Погиб${e.x?': '+e.x:''}`],b:['bonus',e=>`Получил бонус: ${e.x}`]};let day='';
  $('tale').innerHTML=H.filter((e,i)=>{if(e.k!=='z')return true;for(let j=i-1;j>=0;j--)if(H[j].k==='z')return H[j].x!==e.x;return true}).sort((a,b)=>b.t-a.t).slice(0,80).map(e=>{const D=new Date(e.t),d=D.toLocaleDateString('ru',{day:'numeric',month:'long'}),h=d!==day?`<div class="day">${d}</div>`:'';day=d;return`${h}<div class="t ${e.k}">${ic(L[e.k][0])}<span>${esc(L[e.k][1](e))}</span><time>${D.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})}</time></div>`}).join('')||empty('Летопись пуста. Подключи игру, и записи появятся сами.');
  const zs=Object.entries(dz).sort((a,b)=>b[1]-a[1]).slice(0,10),mx=zs[0]?.[1]||1;$('ztime').innerHTML=zs.map(([n,s])=>`<div class="res" style="grid-template-columns:minmax(110px,1fr) 1.2fr 96px"><span>${esc(n)}</span><div class="bar"><i style="width:${s/mx*100}%"></i></div><span>${dur(s)}</span></div>`).join('')||empty('Пока нет данных.');
  $('pas').innerHTML=S.pas.length?S.pas.map(p=>`<span class="tag">${esc(p)}</span>`).join(''):empty('Пока нет данных.')}
const note=(k,x)=>{S.hist=[...S.hist,{t:Date.now(),k,x}].slice(-700)};

function itemView(eq){const i=eq[selSlot];$('itemv').innerHTML=!i?'':`<h2>${SLOT[selSlot]}</h2><div class="card"><h3 class="r${i.r}">${esc(i.name)}</h3>${i.base?`<span class="fine">${esc(i.base)}</span>`:''}<span>${esc(sub(i))}${i.req?`${sub(i)?', ':''}для ${i.req} уровня`:''}</span>${i.mods.length?`<div>${i.mods.map(esc).join('<br>')}</div>`:''}<button class="btn" data-off="${selSlot}">Убрать</button></div>`}
const STN={life:'здоровье',mana:'мана',spirit:'дух',ms:'скорость передвижения',as:'скорость атаки',fire:'сопр. огню',cold:'сопр. холоду',light:'сопр. молнии',chaos:'сопр. хаосу',flat:'урон к атакам'};
function pendView(eq){const p=pend;if(!p){$('pend').innerHTML='';return}const o=eq[p.slot],i=p.it;let v='',d=[];
  if(p.slot==='weapon'&&o?.dps&&i.dps){const x=Math.round((i.dps/o.dps-1)*100);v=Math.abs(x)<3?'По урону почти одинаковы.':x>0?`<span class="up">Новое бьёт сильнее на ${x}%.</span>`:`<span class="down">Новое слабее на ${-x}%.</span>`}
  if(o){for(const k in STN){const x=(i.st[k]||0)-(o.st[k]||0);if(x)d.push([x,STN[k]])}for(const [k,t] of [['arm','броня'],['ev','уклонение'],['es','щит']]){const x=i[k]-o[k];if(x)d.push([x,t])}}
  $('pend').innerHTML=`<div class="card" style="margin-bottom:18px"><h3>Новый предмет: <span class="r${i.r}">${esc(i.name)}</span></h3><span class="fine">Сейчас надето: ${esc(o?.name||'ничего')}</span>${v?`<span>${v}</span>`:''}${d.length?`<div class="tags">${d.map(([x,t])=>`<span class="tag ${x>0?'up':'down'}">${t} ${x>0?'+':'−'}${Math.abs(x)}</span>`).join('')}</div>`:''}${i.req>S.lvl?`<span class="down">Нужен ${i.req} уровень, у тебя ${S.lvl}.</span>`:''}${i.cat==='Ring'?`<div class="row"><button class="btn" data-ps="ring1" aria-pressed="${p.slot==='ring1'}">Первое кольцо</button><button class="btn" data-ps="ring2" aria-pressed="${p.slot==='ring2'}">Второе кольцо</button></div>`:''}<div class="row"><button class="btn red" data-wear="1">Надеть</button><button class="btn" data-wear="0">Оставить старое</button></div></div>`}
function addItem(t){const it=parseItem(t);if(!it){$('gmsg').textContent='Это не похоже на предмет. Наведи мышь на вещь в игре, нажми Ctrl+C и вставь снова.';return}
  let s=it.slot;if(it.cat==='Ring'&&S.eq.ring1&&!S.eq.ring2)s='ring2';
  if(!S.eq[s]){change(()=>{S.eq={...S.eq,[s]:it.raw};selSlot=s});$('gmsg').textContent=`${it.name}: добавлено.`}else if(S.eq[s]===it.raw)$('gmsg').textContent='Этот предмет уже надет.';else{pend={it,slot:s};$('gmsg').textContent='';render();$('pend').scrollIntoView({block:'center'})}}

function friendsView(){
  $('fid').textContent=S.fid.slice(0,5)+'-'+S.fid.slice(5);
  const all=[{...S,me:1},...S.fr.filter(f=>f.d).map(f=>f.d)],low=all.map(next).filter(Boolean).sort((a,b)=>a.i-b.i)[0];
  $('together').textContent=all.length<2?'Добавь друга, и тут появится, куда вам идти вместе.':low?`Идите вместе: ${low.ru}, акт ${low.a+1}. Её прошли ещё не все.`:'Все прошли сюжет.';
  $('reqs').innerHTML=S.req.length?'<h2>Заявки</h2><div class="list">'+S.req.map(r=>`<div class="item"><div><b>${esc(r.name)}</b><small>${r.id.slice(0,5)}-${r.id.slice(5)}. Увидит твой прогресс, если примешь.</small></div><button class="btn red" data-acc="${r.id}">Принять</button><button class="btn" data-dec="${r.id}">Отклонить</button></div>`).join('')+'</div>':'';
  $('flist').innerHTML=S.fr.map((f,i)=>{const d=f.d,n=d&&next(d),on=f.id&&Net.online(f.id);return`<div class="item ${openF===i?'cur':''}"><i class="lamp ${on?'ok':''}"></i>${d?`<span class="gem">${ic(d.cls)}</span>`:''}<div><b>${esc(f.name||'Новый друг')}</b><small>${d?`${CL[d.cls][0]}, ${d.lvl} ур. ${n?`Акт ${n.a+1}, ${esc(n.ru)}`:'Сюжет пройден'}. Бонусы ${d.b.length}/${B.length}. ${on?'В сети':'Был '+ago(f.seen||d.upd)}`:'Ждём подтверждения. Попроси друга открыть сайт и принять заявку.'}</small>${d?`<div class="bar" style="margin-top:8px"><i style="width:${Math.round(d.z.length/Z.length*100)}%"></i></div>`:''}</div>${d?`<button class="btn" data-fo="${i}" aria-pressed="${openF===i}">Подробнее</button>`:''}<button class="btn" data-fd="${i}">Убрать</button></div>`}).join('')||empty('Друзей пока нет. Отправь приглашение, друг откроет ссылку и нажмёт «Добавить».');
  const f=S.fr[openF],d=f?.d;$('fview').innerHTML=!d?'':`<h2>${esc(f.name)}</h2><div class="cols two"><div><h3>Вещи</h3><div class="list" style="margin-top:10px">${d.eq.map(e=>`<div class="item"><span class="gem">${e[4]?itemPic(e[4],e[0]):ic(e[0])}</span><div><b class="r${e[2]}">${esc(e[1])}</b><small>${SLOT[e[0]]}${e[3]?'. '+esc(e[3]):''}</small></div></div>`).join('')||empty('Друг ещё не добавил вещи.')}</div></div><div><h3>Пропущенные бонусы</h3><div class="list" style="margin-top:8px">${missing(d).map(b=>`<div class="item"><div><b>${esc(b.n)}</b><small>${esc(b.z.ru)}, акт ${b.z.a+1}</small></div></div>`).join('')||empty('Ничего не пропущено.')}</div></div></div>`}
function onNet(){const on=S.fr.filter(f=>f.id&&Net.online(f.id)).length,st=Net.state;$('netLamp').className='lamp '+(on?'ok':st==='on'?'on':'');$('netTxt').textContent=S.req.length?`заявки: ${S.req.length}`:on?`в сети: ${on}`:st==='dup'?'открыто в другой вкладке':st==='none'?'связь недоступна':st==='on'?'друзья':'подключаюсь';friendsView()}
function addFriend(t){t=String(t).trim();const snap=decSnap(t);if(snap){change(()=>S.fr=[...S.fr.filter(f=>f.id||f.name!==snap.name),{id:'',name:snap.name,d:snap,seen:snap.upd}]);$('amsg').textContent=`${snap.name}: добавлен снимок прогресса.`;return}
  const id=(t.match(/add-([A-Za-z2-9-]+)/)?.[1]||t).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!/^[A-Z2-9]{10}$/.test(id)){$('amsg').textContent='Код не подошёл. В нём 10 букв и цифр, например ABCDE-FGH23.';return}
  if(id===S.fid){$('amsg').textContent='Это твой собственный код.';return}if(S.fr.some(f=>f.id===id)){$('amsg').textContent='Этот друг уже в списке.';return}
  const r=S.req.find(r=>r.id===id);change(()=>{S.fr=[...S.fr,{id,name:r?.name||'',wait:true}];S.req=S.req.filter(x=>x.id!==id);S.no=S.no.filter(x=>x!==id)});Net.tell(id);$('addI').value='';$('amsg').textContent='Заявка отправлена. Она дойдёт, когда друг откроет сайт.'}

// Лог игры
let text='',poll,handle;
function parseLog(t){const ch={},ev=[];let sc=false,last=0,open=null;const T=l=>{const m=l.match(/^(\d{4})\/(\d\d)\/(\d\d) (\d\d):(\d\d):(\d\d)/);return m?+new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]):0},end=()=>{if(open){open.d=Math.min(10800,Math.max(0,Math.round((last-open.t)/1e3)));open=null}};
  t.split(/\r?\n/).forEach((l,i)=>{let m;const tm=T(l);if(/LOG FILE OPENING/.test(l)){end();return}if(tm)last=tm;
  if(m=l.match(/Client \d+\] : (.+?) \((.+?)\) (?:достигает (\d+)|is now level (\d+))/)){const L=+(m[3]||m[4]);(ch[m[1]]??={first:i,l:0,cls:m[2]}).l=L;ev.push({i,t:tm,who:m[1],l:L})}
  else if(m=l.match(/Client \d+\] : (.+?) (?:has been slain|(?:был[аи]?|был\(а\)) убит|погиб)/))ev.push({i,t:tm,who:m[1],dead:1});
  else if(/Client \d+\] Generating level \d+ area "/.test(l)){end();sc=true}
  else if(sc&&(m=l.match(/Client \d+\] \[SCENE\] Set Source \[(.+)\]/))&&!/^\((null|unknown)\)$/.test(m[1])){sc=false;const z=Z.find(z=>z.ru===m[1]||z.en===m[1]);open={i,t:tm,z:z?z.i:-1,n:m[1],d:0};ev.push(open)}
  else if(m=l.match(/Client \d+\] Successfully (un)?allocated passive skill id: (\S+), name: (.+)$/))ev.push({i,t:tm,p:m[2],n:m[3],un:!!m[1]})});end();return{ch,ev}}
function chron(ev,me){const H=new Map(S.hist.map(e=>[e.t+e.k+(e.k==='z'?'':e.x),e]));let ch=false;ev.forEach(e=>{const r=e.z!=null?{t:e.t,k:'z',x:e.n,z:e.z,d:e.d}:e.l?(e.who===me&&{t:e.t,k:'l',x:e.l}):e.dead?(e.who===me&&{t:e.t,k:'d',x:''}):e.un?null:{t:e.t,k:'p',x:e.n};if(!r)return;const k=r.t+r.k+(r.k==='z'?'':r.x),o=H.get(k);if(!o||(r.d||0)>(o.d||0)){H.set(k,r);ch=true}});if(ch)S.hist=[...H.values()].sort((a,b)=>a.t-b.t).slice(-700);return ch}
function useLog(t,live){text=t;const {ch,ev}=parseLog(t),names=Object.keys(ch),msg=x=>$('lmsg').textContent=x;
  if(!ev.length&&!names.length)return msg('В файле пока нет событий игры. Нужен LatestClient.txt или Client.txt из папки logs.');
  if(!ch[S.ch]&&names.length===1)S.ch=names[0];
  $('chw').hidden=names.length<2;$('ch').innerHTML='<option value="">Выбери</option>'+names.map(n=>`<option ${n===S.ch?'selected':''}>${esc(n)}</option>`).join('');
  if(names.length&&!ch[S.ch])return msg('В логе несколько персонажей. Выбери своего.');
  const c=ch[S.ch],from=c?c.first:0,nh=chron(ev,S.ch),vis=ev.filter(e=>e.z>=0&&(e.i>=from||e.z===0)).map(e=>e.z),pas=new Map();ev.filter(e=>e.p&&e.i>=from).forEach(e=>e.un?pas.delete(e.p):pas.set(e.p,e.n));
  const lvl=c?.l||S.lvl,v=[...new Set([...S.v,...vis])],at=vis.at(-1)??S.at,top=Math.max(-1,...v),done=v.filter(i=>i<top&&!has(S.am,i)),np=[...pas.values()];
  if(nh||lvl!==S.lvl||v.length!==S.v.length||at!==S.at||done.length||np.join()!==S.pas.join())change(()=>{const oa=next(S)?.a;Object.assign(S,{lvl,v,at,pas:np.length?np:S.pas,am:[...S.am,...done],z:[...new Set([...S.z,...done])]});if(!S.name&&S.ch)S.name=S.ch;const k=c&&Object.keys(CL).find(k=>CL[k][0]===c.cls||k===c.cls.toLowerCase());if(k)S.cls=k;if(act===oa)act=next(S)?.a??5});
  msg(`${S.ch?S.ch+', ':''}${lvl} уровень. ${at>=0?'Последняя зона: '+Z[at].ru+'. ':''}${live?'Обновляется само.':'Чтобы обновить, выбери файл ещё раз.'}`);if(live){$('gameLamp').className='lamp ok';$('gameTxt').textContent=`${S.ch||'игра'}, ${lvl} уровень`}}
const idb=(m,v)=>new Promise((ok,no)=>{const r=indexedDB.open('sns-poe2',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('h',m==='get'?'readonly':'readwrite').objectStore('h'),q=m==='get'?t.get('log'):m==='put'?t.put(v,'log'):t.delete('log');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}});
function stopLog(t){clearInterval(poll);$('gameLamp').className='lamp';$('gameTxt').textContent='игра не подключена';if(t)$('lmsg').textContent=t}
async function follow(h){clearInterval(poll);handle=h;let mod=-1;const tick=async()=>{const f=await h.getFile();if(f.lastModified!==mod){mod=f.lastModified;useLog(await f.text(),true)}};await tick();$('link').textContent='Выбрать другой файл';$('unlink').hidden=false;poll=setInterval(()=>tick().catch(()=>stopLog('Связь с файлом прервалась. Подключи игру снова.')),5000)}
$('link').onclick=async()=>{if(handle&&!$('link').dataset.new&&$('link').dataset.re){try{if(await handle.requestPermission({mode:'read'})==='granted'){delete $('link').dataset.re;return follow(handle)}}catch{}delete $('link').dataset.re}
  if(!window.showOpenFilePicker)return $('file').click();let h;try{[h]=await showOpenFilePicker({types:[{description:'Лог игры',accept:{'text/plain':['.txt']}}]})}catch{return}try{await follow(h);await idb('put',h)}catch{$('lmsg').textContent='Файл не читается. Попробуй ещё раз.'}};
$('unlink').onclick=async()=>{handle=null;stopLog('Игра отключена. Прогресс остался.');$('unlink').hidden=true;$('link').textContent='Подключить игру';try{await idb('del')}catch{}};
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)useLog(await f.text())};
$('ch').onchange=e=>{S.ch=e.target.value;save(false);if(S.ch)useLog(text,!!handle)};
const dz=$('drop');dz.ondragover=e=>{e.preventDefault();dz.classList.add('on-drag')};dz.ondragleave=()=>dz.classList.remove('on-drag');
dz.ondrop=async e=>{e.preventDefault();dz.classList.remove('on-drag');const f=e.dataTransfer.files[0],p=e.dataTransfer.items?.[0]?.getAsFileSystemHandle?.();let h=null;try{h=await p}catch{}try{if(h?.kind==='file'){await follow(h);await idb('put',h);return}}catch{}if(f)useLog(await f.text())};
async function resume(){try{const h=await idb('get');if(!h)return;handle=h;if(await h.queryPermission({mode:'read'})==='granted')await follow(h);else{$('link').textContent='Продолжить слежение';$('link').dataset.re=1;$('unlink').hidden=false;$('gameTxt').textContent='нажми, чтобы продолжить'}}catch{}}

// Управление
$('cls').innerHTML=Object.entries(CL).map(([k,c])=>`<option value="${k}">${c[0]}</option>`).join('');
const setL=v=>change(()=>S.lvl=Math.min(100,Math.max(1,Math.round(v)||1)));
$('cls').onchange=e=>change(()=>{S.cls=e.target.value;bcls=''});$('lvl').onchange=e=>setL(+e.target.value);$('dn').onclick=()=>setL(S.lvl-1);$('up').onclick=()=>setL(S.lvl+1);$('name').oninput=e=>{S.name=e.target.value;save();$('who').textContent=S.name||'Безымянный изгнанник'};
$('nowb').onclick=()=>change(()=>{S.z=tog(S.z,next(S).i,true);act=next(S)?.a??5});$('only').onclick=()=>{only=!only;render()};
$('addB').onclick=()=>addFriend($('addI').value);$('addI').onkeydown=e=>{if(e.key==='Enter')addFriend(e.target.value)};
const copy=async(b,t)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Скопировано'}catch{b.textContent='Не вышло'}setTimeout(()=>b.textContent=o,1800)};
$('cpId').onclick=e=>copy(e.target,$('fid').textContent);$('cpLink').onclick=e=>copy(e.target,location.href.split('#')[0]+'#add-'+S.fid);
$('pasteB').onclick=async()=>{try{addItem(await navigator.clipboard.readText())}catch{$('gmsg').textContent='Браузер не дал прочитать буфер. Нажми Ctrl+V.'}};
document.addEventListener('paste',e=>{if(e.target.closest?.('input,textarea'))return;const t=e.clipboardData.getData('text');if(!t)return;e.preventDefault();if(view!=='gear')location.hash='gear';setTimeout(()=>addItem(t),50)});
document.addEventListener('change',e=>{const d=e.target.dataset,on=e.target.checked;if(d.z)change(()=>S.z=tog(S.z,+d.z,on));else if(d.b)change(()=>{S.b=tog(S.b,+d.b,on);if(on)note('b',B[+d.b].n)});else if(d.g)change(()=>{S.g={...S.g};on?S.g[d.g]=1:delete S.g[d.g]})});
document.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
  if(d.a){act=+d.a;render()}else if(d.here)change(()=>{const i=+d.here;S.z=[...new Set([...S.z.filter(x=>x!==i),...Z.filter(z=>z.i<i&&!z.o).map(z=>z.i)])]});
  else if(d.slot){selSlot=selSlot===d.slot&&view==='gear'?'':d.slot;if(view!=='gear')location.hash='gear';render()}else if(d.off)change(()=>{S.eq={...S.eq};delete S.eq[d.off]});
  else if(d.ps){pend.slot=d.ps;render()}else if(d.wear)change(()=>{if(d.wear==='1'){S.eq={...S.eq,[pend.slot]:pend.it.raw};selSlot=pend.slot}pend=null});
  else if(d.bc){bcls=d.bc;render()}else if(d.mine)change(()=>{S.cls=bcls;bcls=''});else if(d.acc)addFriend(d.acc);else if(d.dec)change(()=>{S.req=S.req.filter(r=>r.id!==d.dec);S.no=[...S.no,d.dec].slice(-100)});
  else if(d.fo){openF=openF===+d.fo?null:+d.fo;friendsView()}else if(d.fd)change(()=>{const f=S.fr[+d.fd];if(f.id){Net.conns[f.id]?.close();S.no=[...S.no,f.id].slice(-100)}S.fr=S.fr.filter(x=>x!==f);openF=null})});
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='sns-poe2.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('imp').onclick=()=>$('impF').click();$('impF').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(!CL[o.cls]||!Array.isArray(o.z))throw 0;localStorage.setItem(KEY,JSON.stringify(norm(o)));location.reload()}catch{$('smsg').textContent='Это не копия прогресса трекера.'}};
function norm(o){const n={...DEF};for(const k in DEF)if(o&&k in o&&typeof o[k]===typeof DEF[k]&&Array.isArray(o[k])===Array.isArray(DEF[k]))n[k]=o[k];if(!CL[n.cls])n.cls='ranger';if(!Z[n.at])n.at=-1;if(!/^[A-Z2-9]{10}$/.test(n.fid))n.fid=newId();n.fr=n.fr.map(f=>({...f,d:f.d&&CL[f.d.cls]?f.d:null}));n.req=n.req.filter(r=>/^[A-Z2-9]{10}$/.test(r.id));return n}
function route(){let h=location.hash.slice(1);if(h.startsWith('add-')){$('addI').value=h.slice(4);$('amsg').textContent='Тебя пригласили в друзья. Нажми «Добавить».';h='friends';history.replaceState(null,'','#friends')}
  view=document.querySelector(`[data-v="${CSS.escape(h)}"]`)?h:'now';document.querySelectorAll('[data-v]').forEach(s=>{s.hidden=s.dataset.v!==view;s.classList.toggle('swap',s.dataset.v===view)});document.querySelectorAll('.cloth a').forEach(a=>a.classList.toggle('active',a.hash==='#'+view));scrollTo(0,0)}
addEventListener('hashchange',route);
try{S=norm(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{S=norm(null)}
act=next(S)?.a??5;$('repo').href=CFG.repo;save(false);render();route();document.querySelectorAll('.cloth a').forEach(a=>a.insertAdjacentHTML('afterbegin',ic(a.dataset.i)));$('sigil').innerHTML=ic('crown');
const big=()=>innerWidth>900,flag=o=>{document.body.classList.toggle('flag',o);$('crest').setAttribute('aria-expanded',o);$('flag').inert=!o};$('flag').inert=!big();setTimeout(()=>flag(big()),250);$('crest').onclick=()=>flag(!document.body.classList.contains('flag'));$('shade').onclick=()=>flag(false);document.querySelectorAll('.cloth a').forEach(a=>a.addEventListener('click',()=>big()||flag(false)));const fy=()=>document.body.style.setProperty('--fy',Math.max(12,104-scrollY)+'px');addEventListener('scroll',fy,{passive:true});fy();addEventListener('keydown',e=>{if(e.key==='Escape'&&!big())flag(false)});
Net.start();resume();
