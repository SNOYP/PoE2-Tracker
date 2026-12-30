'use strict';
// Разбор предметов, скопированных из игры через Ctrl+C (русский и английский клиент), и советы по ним
const SLOT={weapon:tr("Оружие"),offhand:tr("Вторая рука"),helmet:tr("Шлем"),body:tr("Доспех"),gloves:tr("Перчатки"),boots:tr("Сапоги"),belt:tr("Пояс"),amulet:tr("Амулет"),ring1:tr("Кольцо"),ring2:tr("Кольцо"),flask1:tr("Флакон здоровья"),flask2:tr("Флакон маны")};
const OFF=['Quiver','Shield','Buckler','Focus','Targe','CrestShield'],C2S={Helmet:'helmet','Body Armour':'body',Gloves:'gloves',Boots:'boots',Belt:'belt',Amulet:'amulet',Ring:'ring1',Flask:'flask1'};
const CATRU={Bow:tr("лук"),Quiver:tr("колчан"),Crossbow:tr("самострел"),'One Hand Mace':tr("булава"),'Two Hand Mace':tr("двуручная булава"),Shield:tr("щит"),Targe:tr("щит"),CrestShield:tr("щит"),Buckler:tr("баклер"),Sceptre:tr("скипетр"),Focus:tr("фокус"),Wand:tr("жезл"),Staff:tr("посох"),Warstaff:tr("боевой посох"),Spear:tr("копьё"),TrapTool:tr("ловушка"),Dagger:tr("кинжал"),Talisman:tr("талисман"),'One Hand Sword':tr("меч"),'Two Hand Sword':tr("двуручный меч"),'One Hand Axe':tr("топор"),'Two Hand Axe':tr("двуручный топор"),Flail:tr("кистень")};
const SH=['Shield','Targe','CrestShield'];
// w оружие, o вторая рука, d защита, want что искать
const NEED={
ranger:{w:['Bow'],o:['Quiver'],d:tr("уклонение"),want:tr("урон от молнии и скорость атаки"),atk:1},
mercenary:{w:['Crossbow'],o:null,d:tr("броня и уклонение"),want:tr("физический урон и урон от холода"),atk:1},
warrior:{w:['One Hand Mace'],o:SH,d:tr("броня"),want:tr("броня на щите и физический урон"),atk:1},
witch:{w:['Sceptre','Wand','Staff'],o:['Focus',...SH],d:tr("энергетический щит"),want:tr("дух и уровень умений приспешников")},
shadow:{w:['TrapTool','Dagger'],o:null,d:tr("уклонение и энергетический щит"),want:tr("урон от холода и урон ловушек")},
huntress:{w:['Spear'],o:['Buckler'],d:tr("уклонение"),want:tr("меткость и урон от молнии"),atk:1},
monk:{w:['Warstaff'],o:null,d:tr("уклонение и энергетический щит"),want:tr("урон от холода и скорость атаки"),atk:1},
sorceress:{w:['Wand','Staff'],o:['Focus'],d:tr("энергетический щит"),want:tr("урон от чар и уровень умений молнии")},
druid:{w:['Staff','Wand','Talisman'],o:null,d:tr("броня и энергетический щит"),want:tr("урон от чар и урон от огня")},
duelist:{w:['One Hand Sword','Two Hand Sword','One Hand Axe','Two Hand Axe'],o:null,d:tr("броня и уклонение"),want:tr("физический урон и скорость атаки"),atk:1}};

function parseItem(raw){
  const L=String(raw).slice(0,6000).split(/\r?\n/).map(s=>s.trim()),secs=[[]];
  L.forEach(l=>/^-{4,}$/.test(l)?secs.push([]):l&&secs.at(-1).push(l));
  const h=secs[0],ri=h.findIndex(l=>/^(Редкость|Rarity|Seltenheit): /.test(l));if(ri<0)return null;
  const rt=h[ri].split(': ')[1],r=/Уник|Uniq|Einzig/i.test(rt)?3:/Редк|Rare|Selten/i.test(rt)?2:/Волш|Magi/i.test(rt)?1:/Обыч|Normal/i.test(rt)?0:-1;if(r<0)return null;
  const names=h.slice(ri+1).filter(l=>!/не можете использовать|cannot use|kannst diesen Gegenstand nicht/i.test(l)),full=names.join(' ').toLowerCase();
  let cat='',best=0,bn='';for(const c in BASES)for(const b of BASES[c])if(b.length>best&&full.includes(b)){cat=c;best=b.length;bn=b}
  if(!cat)return null;
  const it={raw:L.join('\n'),r,cat,bn,name:names[0]||tr("Предмет"),base:names[1]||'',ph:0,el:0,aps:0,crit:0,arm:0,ev:0,es:0,req:0,il:0,mods:[],st:{life:0,mana:0,spirit:0,ms:0,as:0,fire:0,cold:0,light:0,chaos:0,flat:0},un:false};
  let after=false;const n=s=>+String(s).replace(',','.');
  secs.slice(1).forEach(sec=>{let got=false;sec.forEach(l=>{let m;
    if(m=l.match(/^(?:Физический урон|Physical Damage|Physischer Schaden): (.+)/))it.ph+=rng(m[1]);
    else if(m=l.match(/^(?:Урон от (?:стихий|огня|холода|молнии)|(?:Elemental|Fire|Cold|Lightning) Damage|(?:Elementar|Feuer|Kälte|Blitz)schaden): (.+)/))it.el+=rng(m[1]);
    else if(m=l.match(/^(?:Атак в секунду|Attacks per Second|Angriffe pro Sekunde): ([\d.,]+)/))it.aps=n(m[1]);
    else if(m=l.match(/^(?:Шанс крит\. попадания|Critical Hit Chance|Kritische Trefferchance): ([\d.,]+)/))it.crit=n(m[1]);
    else if(m=l.match(/^(?:Броня|Armour|Rüstung): (\d+)/))it.arm=+m[1];
    else if(m=l.match(/^(?:Уклонение|Evasion Rating|Evasion|Ausweichwert): (\d+)/))it.ev=+m[1];
    else if(m=l.match(/^(?:Энергетический щит|Energy Shield|Energieschild): (\d+)/))it.es=+m[1];
    else if(m=l.match(/^(?:Уровень предмета|Item Level|Gegenstandsstufe): (\d+)/)){it.il=+m[1];got=true}
    else if(/^(Требуется|Requires|Требования|Requirements|Erfordert|Anforderungen)/.test(l)){if(m=l.match(/(?:Уровень|Level|Stufe)\D*(\d+)/))it.req=+m[1]}
    else if(!after&&(m=l.match(/^(?:Уровень|Level|Stufe): (\d+)/)))it.req=+m[1];
    else if(/^(Неопознано|Unidentified|Nicht identifiziert)/.test(l))it.un=true;
    else if(after&&!/^[{(]/.test(l)&&!/^(Осквернено|Corrupted|Verderbt|Отражено|Mirrored|Gespiegelt|Примечание|Note|Hinweis)/.test(l)&&/\d/.test(l)){it.mods.push(l);stat(it.st,l)}
  });if(got)after=true});
  it.expl=it.mods.filter(l=>!/\((implicit|rune|enchant|руна|собственное)/i.test(l)).length;
  it.dps=(it.ph+it.el)/2*it.aps;it.slot=OFF.includes(cat)?'offhand':C2S[cat]||'weapon';if(cat==='Flask'&&/ман|mana/.test(full))it.slot='flask2';return it}
const rng=s=>[...s.matchAll(/(\d+)\s*[-–]\s*(\d+)/g)].reduce((a,m)=>a+ +m[1]+ +m[2],0);
function stat(s,l){let m;const v=(re)=>(m=l.match(re))?+m[1]:0;
  s.life+=v(/^\+?(\d+) (?:к максимуму здоровья|to maximum Life|zu maximalem Leben)/);s.mana+=v(/^\+?(\d+) (?:к максимуму маны|to maximum Mana|zu maximalem Mana)/);s.spirit+=v(/^\+?(\d+) (?:к духу|to Spirit|zu Wille)/);
  s.ms+=v(/^(\d+)% (?:повышение скорости передвижения|increased Movement Speed|erhöhte Bewegungsgeschwindigkeit)/);s.as+=v(/^(\d+)% (?:повышение скорости атаки|increased Attack Speed|erhöhte Angriffsgeschwindigkeit)/);
  if((m=l.match(/^(?:Добавляет от|Adds) (\d+) (?:до|to) (\d+) .*(?:к атакам|to Attacks)/)||l.match(/^Fügt Angriffen (\d+) bis (\d+) /)))s.flat+=(+m[1]+ +m[2])/2;
  if((m=l.match(/^([+-]?\d+)% (?:к сопротивлени|to |zu )/))&&/сопротивлени|Resistance|widerst/i.test(l)&&!/максимал|Maximum|maximal/i.test(l)){const x=+m[1],a=/стихиям|Element/.test(l);if(a||/огню|Fire|Feuer/.test(l))s.fire+=x;if(a||/холоду|Cold|Kälte/.test(l))s.cold+=x;if(a||/молнии|Lightning|Blitz/.test(l))s.light+=x;if(/хаосу|Chaos/.test(l))s.chaos+=x}}

// Советы: чем больше p, тем важнее
function advise(eq,cls,lvl,tot){const N=NEED[cls],out=[],add=(s,p,t,why)=>out.push({s,p,t,why});
  const arm=['helmet','body','gloves','boots'],low=[['fire',tr("огню")],['cold',tr("холоду")],['light',tr("молнии")]].filter(x=>tot[x[0]]<75).sort((a,b)=>tot[a[0]]-tot[b[0]])[0];
  for(const s in SLOT){const it=eq[s],nm=(LANG==='de'?SLOT[s]:SLOT[s].toLowerCase());
    if(!it){if(s==='offhand'&&!N.o)continue;const w=s==='weapon'?`${tr("Нужно: {0}. Ищи {1}.",N.w.map(c=>CATRU[c]).join((" "+tr("или")+" ")),N.want)}`:s==='offhand'?`${tr("Нужно: {0}.",[...new Set(N.o.map(c=>CATRU[c]))].join((" "+tr("или")+" ")))}`:s==='boots'?tr("Ищи скорость передвижения, она полезнее всего."):s.startsWith('flask')?tr("Флакон должен быть всегда."):arm.includes(s)?`${tr("Надень любую вещь на {0}, лучше со здоровьем.",N.d)}`:tr("Подойдёт любая вещь со здоровьем или сопротивлениями.");
      add(s,s==='weapon'?100:s==='offhand'?80:s==='boots'?70:55,`${tr("Не добавлено: {0}",nm)}`,w);continue}
    if(it.un){add(s,60,`${tr("Опознай: {0}",nm)}`,tr("Свиток мудрости покажет свойства предмета."));continue}
    if(s==='weapon'&&!N.w.includes(it.cat))add(s,95,tr("Оружие не под этот билд"),`${tr("У тебя {0}, а нужно: {1}.",CATRU[it.cat]||tr("другое"),N.w.map(c=>CATRU[c]).join((" "+tr("или")+" ")))}`);
    if(s==='offhand'&&N.o&&!N.o.includes(it.cat))add(s,75,tr("Вторая рука не под этот билд"),`${tr("Нужно: {0}.",[...new Set(N.o.map(c=>CATRU[c]))].join((" "+tr("или")+" ")))}`);
    const base=Math.max(it.req,1),gap=lvl-base;
    if(!s.startsWith('flask')||gap>=12)if(gap>=(s==='weapon'?6:12)&&it.r<3)add(s,s==='weapon'?90:45+Math.min(gap,20),`${tr("Устарело: {0}",nm)}`,`${tr("Вещь для {0} уровня, а у тебя {1}. {2}",base,lvl,s==='weapon'?`${tr("Ищи {0}.",N.want)}`:tr("Проверь торговца и новые находки."))}`);
    if(it.r===0&&!s.startsWith('flask'))add(s,s==='weapon'?65:40,`${tr("Улучши сферой: {0}",nm)}`,tr("Вещь обычная. Сфера превращения сделает её волшебной."));
    else if(it.r===1&&it.expl===1&&!s.startsWith('flask'))add(s,s==='weapon'?60:35,`${tr("Добавь свойство: {0}",nm)}`,tr("На вещи одно свойство. Сфера усиления может добавить второе."));
    else if(it.r===1&&lvl>=20&&!s.startsWith('flask'))add(s,s==='weapon'?50:30,`${tr("Пора на редкую вещь: {0}",nm)}`,tr("У редких вещей больше свойств. Сфера царей делает волшебную вещь редкой."));
    if(s==='boots'&&!it.st.ms&&lvl>=8)add(s,58,tr("Сапоги без скорости"),tr("Замени на сапоги со скоростью передвижения."));
    if(low&&lvl>=15&&(arm.includes(s)||s.startsWith('ring')||s==='belt'||s==='amulet')&&!it.st.fire&&!it.st.cold&&!it.st.light)add(s,42,`${tr("Нет сопротивлений: {0}",nm)}`,`${tr("Сейчас нужнее всего сопротивление {0}.",low[1])}`)}
  const seen={};return out.sort((a,b)=>b.p-a.p).filter(x=>!seen[x.s]&&(seen[x.s]=1))}
function totals(eq,bon){const t={life:0,mana:0,spirit:0,ms:0,fire:0,cold:0,light:0,chaos:0,flat:0};Object.values(eq).forEach(i=>{for(const k in t)t[k]+=i.st[k]||0});
  bon.forEach(b=>{let m;if(m=b.n.match(/^\+(\d+)% к сопротивлению (холоду|молнии|огню)/))t[{холоду:'cold',молнии:'light',огню:'fire'}[m[2]]]+=+m[1];if(m=b.n.match(/^\+(\d+) духа/))t.spirit+=+m[1];if(m=b.n.match(/^\+(\d+) к максимуму здоровья/))t.life+=+m[1]});return t}
