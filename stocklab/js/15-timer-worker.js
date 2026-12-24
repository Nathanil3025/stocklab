/* 15-timer-worker.js - Timer anti-throttle (Web Worker) */
/* ===== timer anti-throttle (Worker) ===== */
(()=>{try{const w=new Worker(URL.createObjectURL(new Blob([`const t={};onmessage=e=>{const d=e.data;if(d.a==='s'){const f=()=>postMessage(d.i);t[d.i]=d.r?setInterval(f,d.ms):setTimeout(f,d.ms)}else{d.r?clearInterval(t[d.i]):clearTimeout(t[d.i]);delete t[d.i]}}`])));
const cb={},oS=window.setTimeout.bind(window),oI=window.setInterval.bind(window),oC=window.clearTimeout.bind(window),oCI=window.clearInterval.bind(window);let n=1e9;
w.onmessage=e=>{const i=e.data,c=cb[i];if(!c)return;if(!c.r)delete cb[i];try{c.f(...c.a)}catch(x){oS(()=>{throw x})}};
const mk=r=>(f,ms,...a)=>{if(typeof f!=='function')return(r?oI:oS)(f,ms,...a);const i=++n;cb[i]={f,a,r};w.postMessage({a:'s',i,ms:Math.max(0,+ms||0),r});return i};
const cl=i=>{const c=cb[i];if(c){delete cb[i];w.postMessage({a:'c',i,r:c.r})}else{oC(i);oCI(i)}};
window.setTimeout=mk(0);window.setInterval=mk(1);window.clearTimeout=cl;window.clearInterval=cl}catch(e){}})();

