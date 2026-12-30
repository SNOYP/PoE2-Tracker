'use strict';
// Искры над полом зала
{const c=document.getElementById('embers'),x=c.getContext('2d');let w,h,p=[],on=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight},mk=y=>({x:Math.random()*w,y:y??h+10,r:.6+Math.random()*1.9,v:.25+Math.random()*.7,s:Math.random()*6.3,l:.35+Math.random()*.65});size();addEventListener('resize',size);
if(on){p=Array.from({length:Math.min(60,w/22)},()=>mk(Math.random()*h));let last=0;const f=t=>{requestAnimationFrame(f);if(document.hidden||t-last<32)return;last=t;x.clearRect(0,0,w,h);for(let i=0;i<p.length;i++){const e=p[i];e.y-=e.v*2;e.x+=Math.sin(t/900+e.s)*.5;const a=e.l*Math.max(0,Math.min(1,e.y/h*1.3))*(.6+.4*Math.sin(t/160+e.s*9));if(e.y<-5)p[i]=mk();x.fillStyle=`rgba(255,${120+e.r*40|0},50,${a})`;x.beginPath();x.arc(e.x,e.y,e.r,0,6.3);x.fill();x.fillStyle=`rgba(230,60,20,${a*.18})`;x.beginPath();x.arc(e.x,e.y,e.r*4,0,6.3);x.fill()}};requestAnimationFrame(f)}}
