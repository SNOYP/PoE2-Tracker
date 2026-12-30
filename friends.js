'use strict';
// Друзья: прямое соединение между браузерами через PeerJS. Прогресс получает только тот, кого ты подтвердил.
const Net={peer:null,conns:{},state:'off',timer:0,
  pid:id=>'snspoe2-'+id,
  start(){if(!window.Peer||!window.RTCPeerConnection){this.set('none');return}
    this.set('wait');const p=this.peer=new Peer(this.pid(S.fid),{...CFG.peer,debug:0});
    p.on('open',()=>{this.set('on');this.dial();clearInterval(this.timer);this.timer=setInterval(()=>this.dial(),15000)});
    p.on('connection',c=>this.wire(c));
    p.on('disconnected',()=>{this.set('wait');setTimeout(()=>{if(!p.destroyed&&p.disconnected)try{p.reconnect()}catch{}},5000)});
    p.on('error',e=>{if(e.type==='peer-unavailable')return;if(e.type==='unavailable-id'){this.set('dup');p.destroy();setTimeout(()=>this.start(),20000)}else if(['network','server-error','socket-error','socket-closed'].includes(e.type)){this.set('wait');if(p.destroyed)setTimeout(()=>this.start(),20000)}})},
  set(s){this.state=s;onNet()},
  online(id){return!!this.conns[id]?.open},
  dial(){for(const c of Object.values(this.conns))if(Date.now()-c.last>45000)c.close();else if(c.open)c.send({t:'ping'});
    if(!this.peer?.open)return;S.fr.forEach(f=>{if(f.id&&!this.online(f.id)){const c=this.peer.connect(this.pid(f.id),{reliable:true});if(c)this.wire(c)}})},
  wire(c){const id=String(c.peer).replace(/^snspoe2-/,'');if(!/^[A-Z2-9]{10}$/.test(id)){c.close();return}
    const hi=()=>{this.conns[id]=c;c.last=Date.now();c.send({t:'hi',name:S.name||tr("Без имени")});if(S.fr.some(f=>f.id===id))c.send({t:'data',d:pack()});onNet()};
    c.open?hi():c.on('open',hi);
    c.on('data',m=>{if(!m||typeof m!=='object')return;c.last=Date.now();const f=S.fr.find(f=>f.id===id);
      if(m.t==='hi'){if(!f&&!S.req.some(r=>r.id===id)&&!S.no.includes(id)&&S.req.length<20){S.req=[...S.req,{id,name:String(m.name||'').slice(0,24)||tr("Без имени")}];save(false);onNet()}}
      else if(m.t==='data'&&f){const d=clean(m.d);if(d){if(f.wait)c.send({t:'data',d:pack()});f.d=d;f.name=d.name;f.seen=Date.now();f.wait=false;save(false);onNet()}}});
    const off=()=>{if(this.conns[id]===c){delete this.conns[id];onNet()}};c.on('close',off);c.on('error',off)},
  tell(id){const c=this.conns[id];if(c?.open)c.send({t:'data',d:pack()});else this.dial()},
  cast(){clearTimeout(this.ct);this.ct=setTimeout(()=>S.fr.forEach(f=>{if(f.id&&this.online(f.id))this.tell(f.id)}),800)}};

const bits=(a,n)=>{let o='';for(let i=0;i<n;i+=4){let v=0;for(let j=0;j<4;j++)if(a.includes(i+j))v|=1<<j;o+=v.toString(16)}return o};
const unbits=(h,n)=>[...String(h).slice(0,80)].flatMap((c,i)=>[0,1,2,3].filter(j=>parseInt(c,16)>>j&1).map(j=>i*4+j)).filter(i=>i<n);
function pack(){const eq=gear();return{name:S.name||tr("Без имени"),cls:S.cls,lvl:S.lvl,z:bits(S.z,Z.length),b:bits(S.b,B.length),at:S.at,upd:S.upd,eq:Object.entries(eq).map(([s,i])=>[s,i.name,i.r,sub(i),i.bn])}}
function clean(d){if(!d||!CL[d.cls])return null;return{name:String(d.name||tr("Без имени")).slice(0,24),cls:d.cls,lvl:Math.min(100,Math.max(1,parseInt(d.lvl)||1)),z:unbits(d.z,Z.length),b:unbits(d.b,B.length),at:Z[d.at]?+d.at:-1,upd:+d.upd||0,eq:(Array.isArray(d.eq)?d.eq:[]).slice(0,12).filter(e=>Array.isArray(e)&&SLOT[e[0]]).map(e=>[e[0],String(e[1]).slice(0,60),[0,1,2,3].includes(e[2])?e[2]:0,String(e[3]).slice(0,60),String(e[4]||'').slice(0,60)])}}
// Снимок прогресса из первой версии трекера (код POE1...)
function decSnap(t){const m=String(t).match(/POE1\.([A-Za-z0-9+/=]+)/);if(!m)return null;try{const [name,cls,lvl,z,b,upd]=JSON.parse(decodeURIComponent(atob(m[1])));return clean({name,cls,lvl,z,b,upd,at:-1,eq:[]})}catch{return null}}
