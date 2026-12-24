/* 12-fx.js - Partikel, kembang api, banner fase, notifikasi koin */
/* ===== FX: partikel, kembang api, hujan koin, layar juara ===== */
const fxc=document.createElement('canvas');fxc.id='fxc';document.body.append(fxc);const fxg=fxc.getContext('2d');let ps=[],fxr=0,pdFW=0;
const fxs=()=>{fxc.width=innerWidth;fxc.height=innerHeight};addEventListener('resize',fxs);fxs();
function fxl(){fxg.clearRect(0,0,fxc.width,fxc.height);ps=ps.filter(p=>p.l>0);for(const p of ps){p.l--;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=p.f;fxg.globalAlpha=Math.max(0,Math.min(1,p.l/p.m));if(p.t=='r'){fxg.save();fxg.translate(p.x,p.y);fxg.rotate(p.a+=p.w);fxg.fillStyle=p.c;fxg.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);fxg.restore()}else if(p.t=='e'){fxg.font=p.s+'px serif';fxg.fillText(p.e,p.x,p.y)}else{fxg.fillStyle=p.c;fxg.beginPath();fxg.arc(p.x,p.y,p.s,0,7);fxg.fill()}}fxg.globalAlpha=1;fxr=ps.length?requestAnimationFrame(fxl):0}
const fxa=a=>{if(ps.length>900)return;ps.push(...a);if(!fxr)fxr=requestAnimationFrame(fxl)};
const burst=(x,y,n,h)=>fxa(Array.from({length:n},()=>{const a=Math.random()*6.283,s=2+Math.random()*6;return{t:'c',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.07,f:.985,l:70+R(40),m:90,s:1.6+Math.random()*2,c:`hsl(${h+R(50)} 95% 62%)`}}));
const confShower=n=>fxa(Array.from({length:n},()=>({t:'r',x:Math.random()*innerWidth,y:-20-Math.random()*300,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,g:.02,f:.99,l:260,m:200,s:8+Math.random()*6,a:Math.random()*6,w:(Math.random()-.5)*.3,c:`hsl(${R(360)} 85% 60%)`})));
const coinRain=()=>fxa(Array.from({length:18},()=>({t:'e',e:'🪙',x:Math.random()*innerWidth,y:-30-Math.random()*200,vx:(Math.random()-.5)*1.5,vy:2+Math.random()*3,g:.07,f:1,l:140,m:140,s:22+Math.random()*14})));
const shkB=e=>{if(e){e.classList.add('shake');setTimeout(()=>e.classList.remove('shake'),500)}};
const bkA=()=>{const e=$('#bk');e.classList.remove('bki');void e.offsetWidth;e.classList.add('bki')};
function fxT(t){if(/stock crash/i.test(t)){shkB($("#bd"));burst(innerWidth/2,innerHeight*.45,60,0)}else if(/stock split/i.test(t))burst(innerWidth/2,innerHeight*.4,80,48)}
function cnt(e,v,ms=900){const t0=performance.now(),f=x=>{const k=Math.min(1,(x-t0)/ms);e.textContent=Math.round(v*(1-Math.pow(1-k,3)))+' skor';if(k<1&&!pdS)requestAnimationFrame(f)};requestAnimationFrame(f)}
function finale(){clearInterval(pdFW);let k=0;const go=()=>{if(pdS||$('#pd').style.display=='none'){clearInterval(pdFW);return}burst(innerWidth*(.15+.7*Math.random()),innerHeight*(.15+.35*Math.random()),70,R(360));if(k++%2==0)sfx('fire')};confShower(130);go();pdFW=setInterval(go,650);setTimeout(()=>clearInterval(pdFW),9000)}
let ppx={};function priceFx(){const T=document.querySelectorAll('#bd .sp');pos.forEach((s,c)=>{const v=pc(s);if(ppx[s]!=null&&ppx[s]!=v&&T[c]){T[c].classList.add(v>ppx[s]?'pu':'pdn')}ppx[s]=v})}
{const _b2=board;board=function(){_b2();priceFx()}}

/* ===== banner fase, notifikasi perubahan koin ===== */
const phE=document.createElement('div');phE.id='phb';document.body.append(phE);let phL='';
new MutationObserver(()=>{const t=$('#ph').textContent;if(!t||t==phL)return;phL=t;const m=t.match(/Ronde (\d+)\/6 · (.+)/);if(!m||m[1]=='0'||m[2]=='Selesai')return;phE.innerHTML=`<small>RONDE ${m[1]} / 6</small><b>${m[2].toUpperCase()}</b>`;phE.classList.remove('show');void phE.offsetWidth;phE.classList.add('show');sfx('whoosh')}).observe($('#ph'),{childList:true,characterData:true,subtree:true});
let cpv=[];function dlt(){if(P.every(p=>p.c===15&&!p.d))cpv=[];const E=document.querySelectorAll('#pl .pp');P.forEach((p,i)=>{const o=cpv[i];if(o!=null&&p.c!==o&&E[i]){const r=E[i].getBoundingClientRect(),d=p.c-o,e=document.createElement('div');e.className='dlt '+(d>0?'up':'dn');e.textContent=(d>0?'+':'−')+Math.abs(d);e.style.cssText=`left:${Math.max(4,r.right-74)}px;top:${r.top+4}px`;document.body.append(e);setTimeout(()=>e.remove(),1400);const q=E[i];q.classList.add(d>0?'gu':'gd');setTimeout(()=>q.classList.remove('gu','gd'),900)}cpv[i]=p.c})}
{const _r2=render;render=function(){_r2();dlt()}}

