'use strict';
const Z=[],B=[],ACT=RAW.map(([town,note,t],a)=>({town,note,zs:t.split('\n').map(r=>{const [ru,en,l,boss,o,bs]=r.split('|'),z={i:Z.length,a,ru,en,l:+l,boss,o:!!o,b:[]};Z.push(z);if(bs)bs.split(';;').forEach(x=>{const [n,h]=x.split('::'),b={i:B.length,z,n,h};B.push(b);z.b.push(b)});return z})}));
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KEY='sns-poe2';
const newId=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');
const DEF={name:'',cls:'ranger',lvl:1,z:[],b:[],v:[],am:[],g:{},pas:[],at:-1,ch:'',upd:0,eq:{},fid:'',fr:[],req:[],no:[]};
let S={...DEF},act=0,only=false,bcls='',selSlot='',pend=null,openF=null,view='now',netKey='';
const has=(a,i)=>a.includes(i),tog=(a,i,on)=>on?(has(a,i)?a:[...a,i]):a.filter(x=>x!==i),next=s=>Z.find(z=>!z.o&&!has(s.z,z.i));
const gear=()=>{const o={};for(const s in SLOT)if(S.eq[s]){const i=parseItem(S.eq[s]);if(i)o[s]=i}return o};
const f1=x=>x.toFixed(1).replace('.',','),sub=i=>i.dps?f1(i.dps)+' ур/с':[i.arm&&'броня '+i.arm,i.ev&&'уклонение '+i.ev,i.es&&'щит '+i.es].filter(Boolean).join(', ')||(i.mods[0]||'').slice(0,60);
function save(touch=true){if(touch)S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{$('smsg').textContent='Браузер не даёт сохранять данные. Скачай копию.'}if(touch)Net.cast()}
function change(f){f();save();render()}
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?'только что':m<60?m+' мин назад':m<1440?Math.round(m/60)+' ч назад':Math.round(m/1440)+' дн назад'};
const gems=c=>CL[c][3].split('\n').map(r=>{const [l,en,ru,to]=r.split('|');return{l:+l,en,ru,to,k:c+':'+en+(to||'')}});
const gemRow=(g,lv)=>`<label class="item ${g.l>lv?'off':''}"><input type="checkbox" data-g="${esc(g.k)}" ${S.g[g.k]?'checked':''}><div><b>${esc(g.ru)}</b><small>${esc(g.en)}, с ${g.l} ур.</small></div></label>`;
const recRow=x=>`<button class="item" data-slot="${x.s}"><div><b>${esc(x.t)}</b><small>${esc(x.why)}</small></div></button>`;
const missing=s=>{const n=next(s),far=Math.max(-1,...s.z,n?n.i-1:Z.length-1);return B.filter(b=>b.z.i<=far&&!has(s.b,b.i))};
const empty=t=>`<p class="muted">${t}</p>`;

function render(){
  const C=CL[S.cls],eq=gear(),tot=totals(eq,B.filter(b=>has(S.b,b.i))),rec=advise(eq,S.cls,S.lvl,tot),n=next(S);
  // сейчас
  $('who').textContent=S.name||'Твой персонаж';$('whoSub').textContent=`${C[0]}, ${S.lvl} ур. ${S.at>=0?'Последняя зона: '+Z[S.at].ru:''}`;$('cls').value=S.cls;if(document.activeElement!==$('lvl'))$('lvl').value=S.lvl;if(document.activeElement!==$('name'))$('name').value=S.name;
  if(n){const d=n.l-S.lvl;$('nowk').textContent=`Следующий шаг: акт ${n.a+1}, уровень зоны ${n.l}`;$('nowt').textContent=n.ru;$('nowd').textContent=(n.boss?`Босс: ${n.boss}. `:'')+n.b.map(b=>`Бонус ${b.n}: ${b.h[0].toLowerCase()+b.h.slice(1)}. `).join('')+(d>=4?`Зона выше тебя на ${d}, лучше сначала подкачаться.`:d<=-6?'Ты заметно сильнее зоны, иди дальше.':'По уровню зона тебе подходит.')}
  else{$('nowk').textContent='Сюжет';$('nowt').textContent='Кампания пройдена';$('nowd').textContent='Проверь, не остались ли пропущенные бонусы.'}
  $('nowb').hidden=!n;
  $('nowGear').innerHTML=Object.keys(eq).length?rec.slice(0,3).map(recRow).join('')||empty('Всё в порядке для твоего уровня.'):`<a class="item" href="#gear"><div><b>Добавь свои вещи</b><small>Скопируй предмет в игре и вставь на сайт. Появятся советы.</small></div></a>`;
  $('miss').innerHTML=missing(S).map(b=>`<label class="item"><input type="checkbox" data-b="${b.i}"><div><b>${esc(b.n)}</b><small>${esc(b.z.ru)}, акт ${b.z.a+1}. ${esc(b.h)}</small></div></label>`).join('')||empty('Пока ничего не пропущено.');
  $('nowGems').innerHTML=gems(S.cls).filter(g=>g.l<=S.lvl&&!S.g[g.k]).slice(0,5).map(g=>`<label class="item"><input type="checkbox" data-g="${esc(g.k)}"><div><b>${esc(g.ru)}</b><small>${esc(g.en)}${g.to?'. Вставь в: '+esc(g.to):'. Само умение'}</small></div></label>`).join('')||empty('Всё для твоего уровня уже взято.');
  // маршрут
  const A=ACT[act];$('actt').textContent=`Акт ${act+1}`;$('actn').textContent=`Город: ${A.town}. ${A.note}`;$('only').setAttribute('aria-pressed',only);
  $('acts').innerHTML=ACT.map((A,i)=>`<button data-a="${i}" aria-pressed="${i===act}">Акт ${i+1} <span class="small">${A.zs.filter(z=>has(S.z,z.i)).length}/${A.zs.length}</span></button>`).join('');
  $('zones').innerHTML=A.zs.filter(z=>!only||z.b.length).map(z=>`<div class="item ${has(S.z,z.i)?'done':''} ${n&&n.i===z.i?'cur':''}"><input type="checkbox" data-z="${z.i}" ${has(S.z,z.i)?'checked':''} aria-label="${esc(z.ru)} пройдена"><div><b>${esc(z.ru)}</b><small>${esc(z.en)}, ур. ${z.l}${z.o?', по желанию':''}${z.boss?'. Босс: '+esc(z.boss):''}${S.at===z.i?'. Ты был здесь последний раз':''}</small>${z.b.map(b=>`<label class="bon"><input type="checkbox" data-b="${b.i}" ${has(S.b,b.i)?'checked':''}><span><b>${esc(b.n)}</b><small>${esc(b.h)}</small></span></label>`).join('')}</div>${n&&n.i===z.i?'':`<button class="btn" data-here="${z.i}">Я здесь</button>`}</div>`).join('');
  // вещи
  const warn=new Set(rec.filter(r=>r.p>=40).map(r=>r.s));
  $('doll').innerHTML=Object.keys(SLOT).map(s=>{const i=eq[s];return`<button class="slot ${i?'':'empty'} ${i&&warn.has(s)?'warn':''} ${selSlot===s?'sel':''}" style="grid-area:${s}" data-slot="${s}"><small>${SLOT[s]}</small>${i?`<b class="r${i.r}">${esc(i.name)}</b><small>${esc(sub(i))}</small>`:'<b>не добавлено</b>'}</button>`}).join('');
  $('recs').innerHTML=rec.slice(0,6).map(recRow).join('')||empty('Для твоего уровня всё в порядке.');
  $('tot').innerHTML=[['fire','Огонь'],['cold','Холод'],['light','Молния'],['chaos','Хаос']].map(([k,t])=>`<div class="res"><span>${t}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,tot[k]/75*100))}%"></i></div><span>${tot[k]}%</span></div>`).join('')+`<p class="muted small">Полоска полная при 75%. Штрафы за акты и пассивки не учтены.</p><div class="tags"><span class="tag">здоровье +${tot.life}</span><span class="tag">мана +${tot.mana}</span><span class="tag">дух +${tot.spirit}</span><span class="tag">скорость +${tot.ms}%</span></div>`;
  itemView(eq);pendView(eq);
  // билды
  const c=bcls||S.cls,K=CL[c],N=NEED[c],G=gems(c),lv=c===S.cls?S.lvl:100;$('bt').textContent=K[0];$('bs').textContent=K[1];$('bmine').hidden=c===S.cls;
  $('btabs').innerHTML=Object.entries(CL).map(([k,x])=>`<button data-bc="${k}" aria-pressed="${k===c}">${x[0]}${k===S.cls?' (твой)':''}</button>`).join('');
  const mains=G.filter(g=>!g.to);
  $('bbody').innerHTML=`<div class="cols"><div class="card"><h3>Оружие</h3><span>${N.w.map(x=>CATRU[x]).join(', ')}${N.o?' + '+[...new Set(N.o.map(x=>CATRU[x]))].join(' или '):''}</span></div><div class="card"><h3>Защита</h3><span>${N.d}, здоровье, сопротивления до 75%</span></div><div class="card"><h3>Что искать на оружии</h3><span>${N.want}</span></div></div><h2>Умения и поддержки</h2><div class="cols">${mains.map(m=>`<div class="list" style="margin-bottom:14px">${gemRow(m,lv)}${G.filter(g=>g.to===m.ru).map(g=>`<div style="margin-left:22px">${gemRow(g,lv)}</div>`).join('')}</div>`).join('')}</div><p><a href="${K[2]}" target="_blank" rel="noopener">Полный гайд с деревом пассивок</a></p>`;
  // игра
  $('paw').hidden=!S.pas.length;$('pas').innerHTML=S.pas.map(p=>`<span class="tag">${esc(p)}</span>`).join('');
  friendsView()}

function itemView(eq){const i=eq[selSlot];$('itemv').innerHTML=!i?'':`<h2>${SLOT[selSlot]}</h2><div class="card"><b class="r${i.r}">${esc(i.name)}</b>${i.base?`<span class="muted">${esc(i.base)}</span>`:''}<span>${esc(sub(i))}${i.req?`${sub(i)?', ':''}для ${i.req} уровня`:''}</span>${i.mods.length?`<div>${i.mods.map(esc).join('<br>')}</div>`:''}<button class="btn" data-off="${selSlot}">Убрать</button></div>`}
const STN={life:'здоровье',mana:'мана',spirit:'дух',ms:'скорость передвижения',as:'скорость атаки',fire:'сопр. огню',cold:'сопр. холоду',light:'сопр. молнии',chaos:'сопр. хаосу',flat:'урон к атакам'};
function pendView(eq){const p=pend;if(!p){$('pend').innerHTML='';return}const o=eq[p.slot],i=p.it;let v='',d=[];
  if(p.slot==='weapon'&&o?.dps&&i.dps){const x=Math.round((i.dps/o.dps-1)*100);v=Math.abs(x)<3?'По урону почти одинаковы.':x>0?`<span class="up">Новое бьёт сильнее на ${x}%.</span>`:`<span class="down">Новое слабее на ${-x}%.</span>`}
  if(o){for(const k in STN){const x=(i.st[k]||0)-(o.st[k]||0);if(x)d.push([x,STN[k]])}for(const [k,t] of [['arm','броня'],['ev','уклонение'],['es','щит']]){const x=i[k]-o[k];if(x)d.push([x,t])}}
  $('pend').innerHTML=`<div class="card" style="margin-bottom:14px"><h3>Новый предмет: <span class="r${i.r}">${esc(i.name)}</span></h3><span class="muted">Сейчас надето: ${esc(o?.name||'ничего')}</span>${v?`<span>${v}</span>`:''}${d.length?`<div class="tags">${d.map(([x,t])=>`<span class="tag ${x>0?'up':'down'}">${t} ${x>0?'+':'−'}${Math.abs(x)}</span>`).join('')}</div>`:''}${i.req>S.lvl?`<span class="down">Нужен ${i.req} уровень, у тебя ${S.lvl}.</span>`:''}${i.cat==='Ring'?`<div class="row"><button class="btn" data-ps="ring1" aria-pressed="${p.slot==='ring1'}">Первое кольцо</button><button class="btn" data-ps="ring2" aria-pressed="${p.slot==='ring2'}">Второе кольцо</button></div>`:''}<div class="row"><button class="btn primary" data-wear="1">Надеть</button><button class="btn" data-wear="0">Оставить старое</button></div></div>`}
function addItem(t){const it=parseItem(t);if(!it){$('gmsg').textContent='Это не похоже на предмет. Наведи мышь на вещь в игре, нажми Ctrl+C и вставь снова.';return}
  let s=it.slot;if(it.cat==='Ring'&&S.eq.ring1&&!S.eq.ring2)s='ring2';
  if(!S.eq[s]){change(()=>{S.eq={...S.eq,[s]:it.raw};selSlot=s});$('gmsg').textContent=`${it.name}: добавлено.`}else if(S.eq[s]===it.raw)$('gmsg').textContent='Этот предмет уже надет.';else{pend={it,slot:s};$('gmsg').textContent='';render();$('pend').scrollIntoView({block:'center'})}}

function friendsView(){
  $('fid').textContent=S.fid.slice(0,5)+'-'+S.fid.slice(5);
  const all=[{...S,me:1},...S.fr.filter(f=>f.d).map(f=>f.d)],low=all.map(next).filter(Boolean).sort((a,b)=>a.i-b.i)[0];
  $('together').textContent=all.length<2?'Добавь друга, и тут появится, куда вам идти вместе.':low?`Идите вместе: ${low.ru}, акт ${low.a+1}. Её прошли ещё не все.`:'Все прошли сюжет.';
  $('reqs').innerHTML=S.req.length?'<h2>Заявки</h2><div class="list">'+S.req.map(r=>`<div class="item"><div><b>${esc(r.name)}</b><small>${r.id.slice(0,5)}-${r.id.slice(5)}. Увидит твой прогресс, если примешь.</small></div><button class="btn primary" data-acc="${r.id}">Принять</button><button class="btn" data-dec="${r.id}">Отклонить</button></div>`).join('')+'</div>':'';
  $('flist').innerHTML=S.fr.map((f,i)=>{const d=f.d,n=d&&next(d),on=f.id&&Net.online(f.id);return`<div class="item ${openF===i?'cur':''}"><i class="lamp ${on?'ok':''}" style="margin-top:7px"></i><div><b>${esc(f.name||'Новый друг')}</b><small>${d?`${CL[d.cls][0]}, ${d.lvl} ур. ${n?`Акт ${n.a+1}, ${esc(n.ru)}`:'Сюжет пройден'}. Бонусы ${d.b.length}/${B.length}. ${on?'В сети':'Был '+ago(f.seen||d.upd)}`:'Ждём подтверждения. Попроси друга открыть сайт и принять заявку.'}</small>${d?`<div class="bar" style="margin-top:8px"><i style="width:${Math.round(d.z.length/Z.length*100)}%"></i></div>`:''}</div>${d?`<button class="btn" data-fo="${i}" aria-pressed="${openF===i}">Подробнее</button>`:''}<button class="btn" data-fd="${i}">Убрать</button></div>`}).join('')||empty('Друзей пока нет. Отправь приглашение, друг откроет ссылку и нажмёт «Добавить».');
  const f=S.fr[openF],d=f?.d;$('fview').innerHTML=!d?'':`<h2>${esc(f.name)}</h2><div class="cols two"><div><h3>Вещи</h3><div class="list" style="margin-top:8px">${d.eq.map(e=>`<div class="item"><div><b class="r${e[2]}">${esc(e[1])}</b><small>${SLOT[e[0]]}${e[3]?'. '+esc(e[3]):''}</small></div></div>`).join('')||empty('Друг ещё не добавил вещи.')}</div></div><div><h3>Пропущенные бонусы</h3><div class="list" style="margin-top:8px">${missing(d).map(b=>`<div class="item"><div><b>${esc(b.n)}</b><small>${esc(b.z.ru)}, акт ${b.z.a+1}</small></div></div>`).join('')||empty('Ничего не пропущено.')}</div></div></div>`}
function onNet(){const on=S.fr.filter(f=>f.id&&Net.online(f.id)).length,st=Net.state;$('netLamp').className='lamp '+(on?'ok':st==='on'?'on':'');$('netTxt').textContent=S.req.length?`заявки: ${S.req.length}`:on?`в сети: ${on}`:st==='dup'?'открыто в другой вкладке':st==='none'?'связь недоступна':st==='on'?'друзья':'подключаюсь';friendsView()}
function addFriend(t){t=String(t).trim();const snap=decSnap(t);if(snap){change(()=>S.fr=[...S.fr.filter(f=>f.id||f.name!==snap.name),{id:'',name:snap.name,d:snap,seen:snap.upd}]);$('amsg').textContent=`${snap.name}: добавлен снимок прогресса.`;return}
  const id=(t.match(/add-([A-Za-z2-9-]+)/)?.[1]||t).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!/^[A-Z2-9]{10}$/.test(id)){$('amsg').textContent='Код не подошёл. В нём 10 букв и цифр, например ABCDE-FGH23.';return}
  if(id===S.fid){$('amsg').textContent='Это твой собственный код.';return}if(S.fr.some(f=>f.id===id)){$('amsg').textContent='Этот друг уже в списке.';return}
  const r=S.req.find(r=>r.id===id);change(()=>{S.fr=[...S.fr,{id,name:r?.name||'',wait:true}];S.req=S.req.filter(x=>x.id!==id);S.no=S.no.filter(x=>x!==id)});Net.tell(id);$('addI').value='';$('amsg').textContent='Заявка отправлена. Она дойдёт, когда друг откроет сайт.'}

// Лог игры
let text='',poll,handle;
function parseLog(t){const ch={},ev=[];let sc=false;t.split(/\r?\n/).forEach((l,i)=>{let m;
  if(m=l.match(/Client \d+\] : (.+?) \((.+?)\) (?:достигает (\d+)|is now level (\d+))/))(ch[m[1]]??={first:i,l:0,cls:m[2]}).l=+(m[3]||m[4]);
  else if(/Client \d+\] Generating level \d+ area "/.test(l))sc=true;
  else if(sc&&(m=l.match(/Client \d+\] \[SCENE\] Set Source \[(.+)\]/))&&!/^\((null|unknown)\)$/.test(m[1])){sc=false;const z=Z.find(z=>z.ru===m[1]||z.en===m[1]);if(z)ev.push({i,z:z.i})}
  else if(m=l.match(/Client \d+\] Successfully (un)?allocated passive skill id: (\S+), name: (.+)$/))ev.push({i,p:m[2],n:m[3],un:!!m[1]})});return{ch,ev}}
function useLog(t,live){text=t;const {ch,ev}=parseLog(t),names=Object.keys(ch),msg=x=>$('lmsg').textContent=x;
  if(!ev.length&&!names.length)return msg('В файле пока нет событий игры. Нужен LatestClient.txt или Client.txt из папки logs.');
  if(!ch[S.ch]&&names.length===1)S.ch=names[0];
  $('chw').hidden=names.length<2;$('ch').innerHTML='<option value="">Выбери</option>'+names.map(n=>`<option ${n===S.ch?'selected':''}>${esc(n)}</option>`).join('');
  if(names.length&&!ch[S.ch])return msg('В логе несколько персонажей. Выбери своего.');
  const c=ch[S.ch],from=c?c.first:0,vis=ev.filter(e=>e.z!=null&&(e.i>=from||e.z===0)).map(e=>e.z),pas=new Map();ev.filter(e=>e.p&&e.i>=from).forEach(e=>e.un?pas.delete(e.p):pas.set(e.p,e.n));
  const lvl=c?.l||S.lvl,v=[...new Set([...S.v,...vis])],at=vis.at(-1)??S.at,top=Math.max(-1,...v),done=v.filter(i=>i<top&&!has(S.am,i)),np=[...pas.values()];
  if(lvl!==S.lvl||v.length!==S.v.length||at!==S.at||done.length||np.join()!==S.pas.join())change(()=>{const oa=next(S)?.a;Object.assign(S,{lvl,v,at,pas:np.length?np:S.pas,am:[...S.am,...done],z:[...new Set([...S.z,...done])]});if(!S.name&&S.ch)S.name=S.ch;const k=c&&Object.keys(CL).find(k=>CL[k][0]===c.cls||k===c.cls.toLowerCase());if(k)S.cls=k;if(act===oa)act=next(S)?.a??5});
  msg(`${S.ch?S.ch+', ':''}${lvl} уровень. ${at>=0?'Последняя зона: '+Z[at].ru+'. ':''}${live?'Обновляется само.':'Чтобы обновить, выбери файл ещё раз.'}`);if(live){$('gameLamp').className='lamp ok';$('gameTxt').textContent=`${S.ch||'игра'}, ${lvl} ур.`}}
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
$('cls').onchange=e=>change(()=>{S.cls=e.target.value;bcls=''});$('lvl').onchange=e=>setL(+e.target.value);$('dn').onclick=()=>setL(S.lvl-1);$('up').onclick=()=>setL(S.lvl+1);$('name').oninput=e=>{S.name=e.target.value;save();$('who').textContent=S.name||'Твой персонаж'};
$('nowb').onclick=()=>change(()=>{S.z=tog(S.z,next(S).i,true);act=next(S)?.a??5});$('only').onclick=()=>{only=!only;render()};$('bmine').onclick=()=>change(()=>{S.cls=bcls;bcls=''});
$('addB').onclick=()=>addFriend($('addI').value);$('addI').onkeydown=e=>{if(e.key==='Enter')addFriend(e.target.value)};
const copy=async(b,t)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Скопировано'}catch{b.textContent='Не вышло'}setTimeout(()=>b.textContent=o,1800)};
$('cpId').onclick=e=>copy(e.target,$('fid').textContent);$('cpLink').onclick=e=>copy(e.target,location.href.split('#')[0]+'#add-'+S.fid);
$('pasteB').onclick=async()=>{try{addItem(await navigator.clipboard.readText())}catch{$('gmsg').textContent='Браузер не дал прочитать буфер. Нажми Ctrl+V.'}};
document.addEventListener('paste',e=>{if(e.target.closest?.('input,textarea'))return;const t=e.clipboardData.getData('text');if(!t)return;e.preventDefault();if(view!=='gear')location.hash='gear';setTimeout(()=>addItem(t),50)});
document.addEventListener('change',e=>{const d=e.target.dataset,on=e.target.checked;if(d.z)change(()=>S.z=tog(S.z,+d.z,on));else if(d.b)change(()=>S.b=tog(S.b,+d.b,on));else if(d.g)change(()=>{S.g={...S.g};on?S.g[d.g]=1:delete S.g[d.g]})});
document.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
  if(d.a){act=+d.a;render()}else if(d.here)change(()=>{const i=+d.here;S.z=[...new Set([...S.z.filter(x=>x!==i),...Z.filter(z=>z.i<i&&!z.o).map(z=>z.i)])]});
  else if(d.slot){selSlot=selSlot===d.slot&&view==='gear'?'':d.slot;if(view!=='gear')location.hash='gear';render()}else if(d.off)change(()=>{S.eq={...S.eq};delete S.eq[d.off]});
  else if(d.ps){pend.slot=d.ps;render()}else if(d.wear)change(()=>{if(d.wear==='1'){S.eq={...S.eq,[pend.slot]:pend.it.raw};selSlot=pend.slot}pend=null});
  else if(d.bc){bcls=d.bc;render()}else if(d.acc)addFriend(d.acc);else if(d.dec)change(()=>{S.req=S.req.filter(r=>r.id!==d.dec);S.no=[...S.no,d.dec].slice(-100)});
  else if(d.fo){openF=openF===+d.fo?null:+d.fo;friendsView()}else if(d.fd)change(()=>{const f=S.fr[+d.fd];if(f.id){Net.conns[f.id]?.close();S.no=[...S.no,f.id].slice(-100)}S.fr=S.fr.filter(x=>x!==f);openF=null})});
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='sns-poe2.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('imp').onclick=()=>$('impF').click();$('impF').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(!CL[o.cls]||!Array.isArray(o.z))throw 0;localStorage.setItem(KEY,JSON.stringify(norm(o)));location.reload()}catch{$('smsg').textContent='Это не копия прогресса трекера.'}};
function norm(o){const n={...DEF};for(const k in DEF)if(o&&k in o&&typeof o[k]===typeof DEF[k]&&Array.isArray(o[k])===Array.isArray(DEF[k]))n[k]=o[k];if(!CL[n.cls])n.cls='ranger';if(!Z[n.at])n.at=-1;if(!/^[A-Z2-9]{10}$/.test(n.fid))n.fid=newId();n.fr=n.fr.map(f=>({...f,d:f.d&&CL[f.d.cls]?f.d:null}));n.req=n.req.filter(r=>/^[A-Z2-9]{10}$/.test(r.id));return n}
function route(){let h=location.hash.slice(1);if(h.startsWith('add-')){$('addI').value=h.slice(4);$('amsg').textContent='Тебя пригласили в друзья. Нажми «Добавить».';h='friends';history.replaceState(null,'','#friends')}
  view=document.querySelector(`[data-v="${CSS.escape(h)}"]`)?h:'now';document.querySelectorAll('[data-v]').forEach(s=>{s.hidden=s.dataset.v!==view;s.classList.toggle('swap',s.dataset.v===view)});document.querySelectorAll('.nav-btn').forEach(a=>a.classList.toggle('active',a.hash==='#'+view));scrollTo(0,0)}
addEventListener('hashchange',route);
try{S=norm(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{S=norm(null)}
act=next(S)?.a??5;$('repo').href=CFG.repo;save(false);render();route();$('view').classList.add('boot');Net.start();resume();
