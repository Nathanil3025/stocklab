/* 05-bots.js - Otak bot */
const botDebt=p=>debt>0&&rd<=4&&!(p.pr==1&&p.c>0)&&(p.c<=1||(p.pr==0&&p.c<=4&&R(3)==0)||(p.pr==2&&p.c<=3&&R(4)==0));
async function botGo(p,opts,o,title,done,bs,dbtn,tk){await sl(400);
if(dbtn&&debt>0&&botDebt(p)){dbtn.classList.add('pick');await sl(450);tk();await sl(300)}
const v=botPick(p,opts,o,title);
if(o.cards){if(!tray.length)return done(0);hl=v;tr();{const e=document.querySelector('#tray .hl');e&&e.scrollIntoView&&e.scrollIntoView({inline:'center',block:'nearest'})}await sl(550);hl=-1;return done(v)}
if(!o.nd){const i=opts.findIndex(x=>x[1]===v);bs.children[i]&&bs.children[i].classList.add('pick');await sl(550)}
done(v)}
const PN=['Agresif','Hati-hati','Kolektor','Analis'],sc=q=>q.c+q.s.reduce((a,n,s)=>a+n*pc(s),0)-13*q.d,mx=()=>Math.max(...P.map(sc)),fl=()=>[pos[1],pos[3]];
const fcd=(p,s)=>{const f=x=>{const k=p.mem&&p.mem[x];return!k?0:k.d||(k.dv?.3:0)||({tax:1,newiss:-1})[k.sp]||0};return s==4?(f(pos[1])+f(pos[3]))/2:f(s)};
const ev=(p,s)=>pc(s)+fcd(p,s)*1.2+(p.pr==2&&p.s[s]>1?.8:0);
function bw(p,c,rest){const[t,s]=c,cost=t==2?p.s[s]+1:0,st=ev(p,s)-cost;let ac=-9;
if(t==0){const r=rest.map(x=>ev(p,x[1])).sort((a,b)=>b-a);if(r.length>1)ac=(r[0]+r[1])*.55}
else if(t==1){let b=0;for(let x=0;x<4;x++)for(const d of[1,-1]){const m=p.s[x]+(fl().includes(x)?p.s[4]/2:0),o=P.reduce((a,q)=>a+(q===p?0:q.s[x]),0);b=Math.max(b,d*m+(d<0?o*.4:-o*.15))}ac=b*1.8}
else if(t==2){const n=p.s[s];ac=n*Math.max(0,-fcd(p,s))*1.2+(pc(s)>=8?n*.5:0)-cost}
else if(t==3){const g=aku(p);if(g.length)ac=Math.max(...g.map(([j,x])=>pc(x)+(sc(P[j])>=mx()?2:0)))}
else ac=4.5+(p.pr==3?1.5:0);
ac-=[.3,.9,.5,.2][p.pr]+R(10)/10-.5;return[Math.max(st,ac),ac>st]}
function botPick(p,opts,o,title){const ok=opts.filter(x=>!x[2]),lead=sc(p)>=mx(),beh=sc(p)<mx()-8;
if(o.cards){let b=-99,bi=0;tray.forEach((c,i)=>{const v=/Quickbuy/.test(title)?ev(p,c[1])+R(10)/10:bw(p,c,tray.filter((_,k)=>k!=i))[0]+R(12)/10+(p.pr==3&&(c[0]==1||c[0]==4)?.8:0);if(v>b){b=v;bi=i}});return bi}
if(/tawaran/.test(title)){const b=Math.round(p.c*([.38,.14,.26,.2][p.pr]+R(14)/100)*(rd==6?.4:1))+(beh?1:0);return Math.max(1,Math.min(opts.length,b))}
if(/aktifkan/.test(title))return ok.some(x=>x[1]===1)&&bw(p,o.c,tray)[1]?1:0;
if(/Rumor/.test(title)){let b=p.pr==3?.3:.9,v=null;ok.forEach(x=>{if(!x[1])return;const[s,d]=x[1],m=p.s[s]+(fl().includes(s)?p.s[4]/2:0),ot=P.reduce((a,q)=>a+(q===p?0:q.s[s]),0),g=d*m+(d<0?ot*.4*(beh?1.4:1):-ot*.15)+R(6)/10;if(g>b){b=g;v=x[1]}});return v}
if(/Akuisisi/.test(title)){let b=-9,v=ok[0][1];ok.forEach(x=>{const[j,s]=x[1],g=pc(s)+(sc(P[j])>=mx()?2:0)+p.s[s]*.4+R(10)/10;if(g>b){b=g;v=x[1]}});return v}
if(/Info Bursa/.test(title)){let b=-9,v=ok[0][1];ok.forEach(x=>{const g=p.s[x[1]]+R(10)/10;if(g>b){b=g;v=x[1]}});return v}
if(/jual satu jenis/.test(title)){let b=1.5+R(10)/10,v=-1;ok.forEach(x=>{const s=x[1];if(s<0)return;const n=p.s[s],f=fcd(p,s),pr=pc(s),u=(f<=-1?3+n*-f:0)+(pr>=8?2+n*.3:0)+(pr>=7&&lead?1+n*.2:0)+(p.c<3&&pr>=5?2:0)+(p.pr==1&&pr>=6?1.2:0)+(rd==6&&f<0?1:0)-(f>=1?4:0);if(u>b){b=u;v=s}});return v}
if(/Berapa lembar/.test(title))return opts[opts.length-1][1];
return ok[R(ok.length)][1]}
function botPickOld(p,opts,o,title){const ok=opts.filter(x=>!x[2]);
if(o.cards){let b=-9,bi=0;tray.forEach((c,i)=>{const[t,s]=c;let v=pc(s)-3+R(15)/10;if(/Quickbuy/.test(title))v=pc(s)+p.s[s]*.3+R(10)/10;else{if(t==0)v+=2;if(t==4)v+=2.5;if(t==1)v+=p.s.some((n,k)=>k<4&&n)?2:.5;if(t==2)v+=p.s[s]>0?2.5:-3;if(t==3)v+=aku(p).length?4:0}if(v>b){b=v;bi=i}});return bi}
if(/tawaran/.test(title))return Math.max(1,Math.min(opts.length,Math.round(p.c*(.12+R(30)/100))));
if(/aktifkan/.test(title)){const[t,s]=o.c;if(!ok.some(x=>x[1]===1))return 0;if(t>=3)return 1;if(t==1)return p.s.some((n,k)=>k<4&&n)?1:0;if(t==0)return tray.length>=2?1:0;return p.s[s]>=2&&pc(s)>=5?1:0}
if(/Rumor/.test(title)){let b=0,v=null;ok.forEach(x=>{if(!x[1])return;const[s,d]=x[1],mine=p.s[s]+(s==pos[1]||s==pos[3]?p.s[4]/2:0),oth=P.reduce((a,q)=>a+(q===p?0:q.s[s]),0),g=d*mine+(d<0?oth*.4:-oth*.2);if(g>b){b=g;v=x[1]}});return v}
if(/Akuisisi|Info Bursa/.test(title)){const ak=/Akuisisi/.test(title);let b=-9,v=ok[0][1];ok.forEach(x=>{const s=ak?x[1][1]:x[1],g=(ak?pc(s):0)+p.s[s]+R(10)/10;if(g>b){b=g;v=x[1]}});return v}
if(/jual satu jenis/.test(title)){let b=0,v=-1;ok.forEach(x=>{const s=x[1];if(s<0)return;const val=pc(s)*p.s[s];if((pc(s)>=7||(pc(s)>=6&&R(2))||rd>=6||(p.c<4&&pc(s)>=5))&&val>b){b=val;v=s}});return v}
if(/Berapa lembar/.test(title))return opts[opts.length-1][1];
return ok[R(ok.length)][1]}
