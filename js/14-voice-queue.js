/* 14-voice-queue.js - Antrean suara bank di klien */
/* ===== antrean suara bank di klien ===== */
let cQ=[],cBusy=0;
function cAck(it){it&&it.sid&&netH({t:'ack',s:it.sid})}
function cSay(t,sid){cQ.push({t,ts:Date.now(),sid});while(cQ.length>5)cAck(cQ.shift());if(!cBusy)cPump()}
async function cPump(){cBusy=1;while(cQ.length){let it=cQ.shift();while(cQ.length&&Date.now()-it.ts>15000){cAck(it);it=cQ.shift()}try{await say(it.t)}catch(e){}cAck(it)}cBusy=0}
let sayId=0;
function ackWait(sid,lag=0){const N=NET;if(!N||N.mode!='host')return;const ids=N.pl.map(p=>p.id).filter(id=>id!='H'&&N.last[id]&&Date.now()-N.last[id]<10000);if(!ids.length)return;return new Promise(r=>{const t0=Date.now(),iv=setInterval(()=>{if(paused)return;if(ids.every(id=>((N.ack||{})[id]||0)>=sid-lag)||Date.now()-t0>3500){clearInterval(iv);r()}},80)})}
const barrier=()=>ackWait(sayId,0);

