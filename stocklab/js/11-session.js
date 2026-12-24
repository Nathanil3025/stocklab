/* 11-session.js - Gabung kembali sesi online setelah refresh */
/* ===== sesi online: gabung lagi setelah refresh / keluar ===== */
const SK=x=>{try{return JSON.parse(localStorage.getItem(x)||'null')}catch(e){return null}};
function saveS(){const N=NET;if(!N)return;try{localStorage.setItem('slsess',JSON.stringify({code:N.code,id:N.id,nick:OV.nick||'',comp:COMP?1:0,role:N.role||'pl',t:Date.now()}))}catch(e){}}
function clrS(){try{localStorage.removeItem('slsess');localStorage.removeItem('slhost')}catch(e){}}
function saveH(){const N=NET;if(!N||N.mode!='host')return;try{localStorage.setItem('slhost',JSON.stringify({code:N.code,max:N.max,pub:N.pub,fill:N.fill,comp:N.comp,sv:N.sv,hsv:N.hsv,hn:N.hn,pl:N.pl,seats:N.seats,np,nh,P,price,eco,deck,debt,pos,ord,rd,t:Date.now()}))}catch(e){}}
async function runFrom(r0){for(rd=r0;rd<=6;rd++){saveH();await reveal();await bidding();await actions();await selling();await economy()}await finish()}
function rj(){const S=SK('slsess');if(!S)return;OV.nick=S.nick||'';OV.comp=!!S.comp;OV.role=S.role||'pl';joinRoom(S.code,m=>title(m),S.id)}
async function hostResume(){const S=SK('slhost');if(!S)return;let c;try{c=await mq(S.pub?{topic:NT+'pub/'+S.code,payload:'',retain:true}:undefined)}catch(e){return title(netErr(e))}
NET={mode:'host',code:S.code,id:'H',c,max:S.max,pub:S.pub,fill:S.fill,comp:S.comp,sv:S.sv||[],hsv:S.hsv,hn:S.hn,pl:S.pl,go:true,rid:0,pend:null,last:{},seats:S.seats};NET.pl.forEach(p=>{if(p.id!='H')NET.last[p.id]=Date.now()});
c.subscribe(NT+`r/${S.code}/h`);c.on('message',(t,b)=>{try{hMsg(JSON.parse(b.toString()))}catch(e){}});NET.hb=setInterval(hBeat,4000);
COMP=!!S.comp;document.body.classList.toggle('comp',COMP);document.body.classList.toggle('sv',!!S.hsv);np=S.np;nh=S.nh;P=S.P;price=S.price;eco=S.eco;deck=S.deck;debt=S.debt;pos=S.pos;ord=S.ord;rev=[];tray=[];shown=0;cur=-1;
$('#su').style.display='none';document.body.classList.add('ing');ctl.innerHTML='';$('#pb').style.display='none';board();render();tr();advert();runFrom(S.rd)}
function rejoinUI(){const w=$('#su .sw');if(!w||$('#su').style.display=='none')return;const S=SK('slsess'),H=SK('slhost'),ok=x=>x&&Date.now()-x.t<72e5;let b='';
if(ok(H))b=`<button class="go" onclick="hostResume()">↩ Lanjutkan game (host, ronde ${H.rd})</button>`;else if(ok(S))b=`<button class="go" onclick="rj()">↩ Gabung kembali · ${S.code}</button>`;
if(b)w.insertAdjacentHTML('beforeend',b+'<button class="gh2" onclick="clrS();title()">Lupakan sesi lama</button>')}
{const _t=title;title=function(m){_t(m);rejoinUI()}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NET&&NET.mode=='client'&&NET.joined)netH({t:'join',nick:nk(),role:NET.role=='sv'?'sv':'pl'})});

