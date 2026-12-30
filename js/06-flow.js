/* 06-flow.js - Alur game: mulai, bidding, aksi, jual, ekonomi */
async function start(){$('#su').style.display='none';document.body.classList.add('ing');pdClose();const PA=assignAv();$('#pb').style.display=NET?'none':'';debt=6;rev=[];tray=[];shown=0;cur=-1;rd=0;ctl.innerHTML='';tr();P=[...Array(np)].map((_,i)=>({n:i<nh?`Pemain ${i+1}`:`Bot ${i+1}`,bot:i>=nh,pr:R(4),mem:{},av:PA[i],c:15,s:[0,0,0,0,0],d:0}));ord=P.map((_,i)=>i);if(NET&&NET.mode=='host'&&NET.seats)NET.seats.forEach((s,i)=>{if(s.id)P[i].remote=s.id;if(s.nick)P[i].nick=s.nick});
const a=sh([0,1,2,3]);pos=[a[0],a[1],4,a[2],a[3]];price=[5,5,5,5];const e=eDeck().slice(0,24);eco=[0,1,2,3].map(s=>e.slice(s*6,s*6+6));deck=mkDeck();board();render();
await say('Selamat datang di StockLab! Enam ronde, tiap pemain mulai dengan 15 koin, harga awal semua saham 5.');
await say(`Urutan pasar: ${pos.map(s=>SEC[s].n).join(', ')}.`);
await runFrom(1)}
async function bidding(){hi(-1);const b={},pr=[],loc=[],nm=new Set();
const wl=()=>{if(!loc.length)ctl.innerHTML=nm.size?`<div class="ct bot"><b>Semua pemain menawar bersamaan</b><p class="ex">⏳ Menunggu: ${[...nm].join(', ')}</p></div>`:''};
$('#bk').textContent='Semua pemain menawar bersamaan!';
for(const i of ord){const p=P[i],m=Math.min(p.c,10);if(m<1){b[i]=0;continue}
const op=[...Array(m)].map((_,k)=>[k+1,k+1]),ti=`${p.n}: tawaran rahasiamu (tutup layar dari lawan)`;
if(p.bot)b[i]=botPick(p,op,{secs:5,nd:1},ti);
else if(p.remote){nm.add(dn(p));pr.push(ask(p,ti,op,{secs:5,nd:1,no:0,quiet:1}).then(v=>{b[i]=v;nm.delete(dn(p));wl()}))}
else loc.push([i,p,ti,op])}
if(loc.length)pr.push((async()=>{for(const[i,p,ti,op]of loc){hi(i);b[i]=await ask(p,ti,op,{secs:5,nd:1,no:0})}hi(-1)})());
wl();await Promise.all(pr);ctl.innerHTML='';
hi(-1);await say('Semua tawaran masuk. Kita buka!');const o=[...ord].sort((x,y)=>b[y]-b[x]);
for(let k=0;k<o.length;k++){const p=P[o[k]];p.c-=b[o[k]];render();await say(`Urutan ke-${k+1}: ${p.n}, menawar ${b[o[k]]} koin.`)}ord=o;render()}
const aku=p=>P.flatMap((q,j)=>q===p?[]:[0,1,2,3].filter(x=>q.s[x]>0&&p.s[x]>=q.s[x]).map(x=>[j,x]));
async function reveal(){await barrier();ph('Bidding');hi(-1);await say(`Ronde ${rd}. Bidding!`);const n=P.length*2;shown=0;P.forEach(q=>q.mem={});await say(`${n} kartu dibuka.`);
for(let k=0;k<n;k++){if(!deck.length)deck=mkDeck();tray.push(deck.pop());tr();await sl(500)}}
async function actions(){await barrier();ph('Aksi');await say('Fase aksi!');
const lk=new Set();while(tray.length){const el=ord.filter(i=>!lk.has(i));if(!el.length)break;let got=0;
for(const i of el){if(!tray.length)break;const p=P[i];hi(i);await say(`Giliran ${p.n}.`);
const k=await ask(p,`${p.n}: pilih satu kartu aksi`,[],{cards:1,no:-1});if(k<0)continue;got=1;const c=tray.splice(k,1)[0];tr();await take(p,i,c,lk)}if(!got)break}
tray=[];shown=0;tr();hi(-1)}
async function take(p,i,c,lk){const[t,s]=c;await say(`${p.n} ambil ${AT[t][0]} ${SEC[s].n}.`);
if(t==2){const f=Math.min(p.c,p.s[s]+1);p.c-=f;render();await say(`Trading Fee! ${p.n} membayar ${f} koin.`)}
const tg=t==3?aku(p):[];const a=await ask(p,`${p.n}: aktifkan atau simpan sebagai saham?`,[['⚡ Aktifkan',1,t==3&&!tg.length],['📥 Simpan sebagai saham',0]],{x:acard(t,s),ex:AX[t],c,no:-1});
if(a===-1){await say(`${p.n} tidak memilih. Kartu dibuang.`);return}if(!a){p.s[s]++;render();return say(`${p.n} menyimpan kartu itu sebagai saham ${SEC[s].n}.`)}
await say(`${p.n} mengaktifkan ${AT[t][0]}!`);
if(t==0){lk.add(i);for(let k=0;k<2&&tray.length;k++){await say(`${p.n}, ambil kartu ke-${k+1} untuk disimpan.`);const j=await ask(p,`Quickbuy: ambil kartu ke-${k+1}`,[],{cards:1,no:-1});if(j<0)break;const d=tray.splice(j,1)[0];tr();p.s[d[1]]++;render();await say(`${p.n} menyimpan saham ${SEC[d[1]].n}.`)}await say(`Giliran ${p.n} berakhir.`)}
if(t==1)for(let u=0;u<2;u++){const o=[];for(let x=0;x<4;x++)for(const d of[1,-1]){const v=price[x]+d;o.push([`${SEC[x].n} ${d>0?'▲':'▼'}`,[x,d],v<1||v>9])}o.push(['Selesai',null]);
const v=await ask(p,`Rumor ${u+1}/2: ubah satu saham sebesar 1 poin`,o,{def:o.length-1,no:null});if(!v)break;setPrice(v[0],price[v[0]]+v[1]);await say(`Rumor! ${SEC[v[0]].n} ${v[1]>0?'naik':'turun'} menjadi ${price[v[0]]}.`)}
if(t==2){const q=p.s[s],g=q*pc(s);p.s[s]=0;p.c+=g;render();await say(q?`${p.n} langsung menjual ${q} saham ${SEC[s].n} seharga ${g} koin.`:`${p.n} tidak punya saham ${SEC[s].n} untuk dijual.`)}
if(t==3){const rr=await ask(p,'Akuisisi: ambil 1 saham dari siapa?',tg.map(([j,x])=>[`${P[j].n} · ${SEC[x].n}`,[j,x]]),{no:null});if(rr){const[j,x]=rr,q=P[j],g=Math.ceil(price[x]/2);q.s[x]--;p.s[x]++;q.c+=g;render();await say(`${p.n} mengakuisisi saham ${SEC[x].n} dari ${q.n}. ${q.n} menerima ${g} koin dari Bank.`)}}
if(t==4){const pk=[];for(let k=0;k<2;k++){const o=[0,1,2,3].filter(x=>!pk.includes(x)&&eco[x].length).map(x=>[SEC[x].n,x]);if(!o.length)break;{const v=await ask(p,`Info Bursa: pilih sektor ke-${k+1} untuk diintip`,o,{no:null});if(v==null)break;pk.push(v)}}
if(!pk.length)return say(`${p.n} tidak memilih sektor.`);p.c+=2;p.mem=p.mem||{};pk.forEach(x=>p.mem[x]=eco[x][0]);render();await ask(p,`${p.n}, ini kartu teratas (rahasia!)`,[['Tutup',0]],{x:`<div class="pk">${pk.map(x=>`<div>${SEC[x].n}${ecard(eco[x][0])}</div>`).join('')}</div>`,secs:15,nd:1,m:1,no:0});await say(`${p.n} mengintip dua kartu ekonomi dan menerima 2 koin.`)}}
async function selling(){await barrier();ph('Jual');$('#bk').textContent='Fase jual!';await sl(900);
for(const i of ord){const p=P[i];hi(i);const ow=[0,1,2,3,4].filter(s=>p.s[s]>0);if(!ow.length){await say(`${p.n} belum punya saham.`);continue}
await say(`${p.n}, mau jual atau hold?`);const o=ow.map(s=>[`Jual ${SEC[s].n} (${p.s[s]}× ${pc(s)})`,s]);o.push(['✋ Hold',-1]);
const s=await ask(p,`${p.n}: jual satu jenis saham atau hold?`,o,{def:o.length-1,no:-1});if(s<0){await say(`${p.n} memilih hold.`);continue}
let q=p.s[s];if(q>1)q=await ask(p,`Berapa lembar ${SEC[s].n} dijual?`,[...Array(q)].map((_,k)=>[k+1,k+1]),{def:q-1,no:0});if(!q){await say(`${p.n} memilih hold.`);continue}
p.s[s]-=q;p.c+=q*pc(s);render();await say(`${p.n} menjual ${q} saham ${SEC[s].n} seharga ${q*pc(s)} koin.`)}hi(-1)}
async function economy(){await barrier();ph('Ekonomi');hi(-1);rev=[];board();await say('Fase ekonomi!');const cs=[];
for(const c of[0,1,3,4]){const s=pos[c],k=eco[s].shift();cs[c]=k;rev[c]=k;fn=k;board();setTimeout(()=>fn=null,900);
await say(`${SEC[s].n}: ${k.nm}. ${k.desc.replace(/ \(letakkan.*\)/,'').replace('sektor ini',SEC[s].n)}`,500)}
await sl(300);const has=k=>cs.findIndex(x=>x&&x.sp==k);
if(has('restr')>=0){for(let s=0;s<4;s++)setPrice(s,5);await say('Restrukturisasi! Semua harga kembali ke harga awal dan efek kartu lain dibatalkan.')}
else{const w=has('wor'),tc=pos.indexOf(3),tx=has('tax')>=0?pos[has('tax')]:-1;
if(w>=0&&w!=tc){[cs[w],cs[tc]]=[cs[tc],cs[w]];rev=cs.slice();board();await say('World Oil Regulation! Kartu ini bertukar tempat dengan kartu di sektor Tambang.')}
if(has('resesi')>=0){for(let s=0;s<4;s++)if(price[s]>5)setPrice(s,price[s]-1);await say('Resesi! Semua saham di atas harga awal turun 1 poin.')}
const mv=async(s,d)=>{if(d>0&&tx>=0&&s!=tx)d++;const v=price[s]+d,n=SEC[s].n;
if(v>=10){P.forEach(p=>p.s[s]*=2);setPrice(s,5);render();await say(`${n} stock split! Harga kembali ke 5 dan semua pemilik sahamnya jadi dua kali lipat.`)}
else if(v<=0){P.forEach(p=>p.s[s]=0);setPrice(s,3);render();await say(`${n} stock crash! Semua pemilik kehilangan sahamnya. Harga dipulihkan ke 3.`)}
else{setPrice(s,v);await say(`${n} ${d>0?'naik':'turun'} ${Math.abs(d)} poin, jadi ${v}.`)}};
const eff=async(k,s)=>{if(k.dv){P.forEach(p=>p.c+=p.s[s]);render();await say(`Dividen! Setiap pemain menerima 1 koin per saham ${SEC[s].n}.`)}else if(k.d)await mv(s,k.d);else if(!k.sp)await say(`${SEC[s].n} tidak bergerak.`)};
for(const c of[0,1,3,4]){const k=cs[c],s=pos[c],n=SEC[s].n;switch(k.sp){
case'resesi':case'restr':case'stim':break;
case'merger':{const nb=cs[c==4?3:c==0?1:c==1?3:4];await say(`Merger! ${n} ikut terpengaruh kartu di sebelahnya.`);if(nb&&!nb.sp)await eff(nb,s);break}
case'extra':P.forEach(p=>p.c-=Math.min(p.c,p.s[s]));render();await say(`Extra Fee! Semua pemain membayar 1 koin per saham ${n}.`);break;
case'tax':await mv(s,1);break;
case'newiss':P.forEach(p=>{if(p.s[s])p.s[s]++});render();await mv(s,-1);break;
case'pajak':ord.forEach((i,j)=>P[i].c-=Math.min(P[i].c,j+1));render();await say('Pajak Jalan! Setiap pemain membayar koin sesuai nomor urutannya.');break;
case'buyback':{const v=Math.min(9,price[s]+1);setPrice(s,v);P.forEach(p=>{p.c+=p.s[s]*v;p.s[s]=0});setPrice(s,5);render();await say(`Buyback! Semua pemilik menjual saham ${n} di harga ${v}, lalu harga kembali ke 5.`);break}
case'wor':await mv(3,1);break;
default:await eff(k,s)}}
if(has('stim')>=0){for(let s=0;s<4;s++)if(price[s]<5)setPrice(s,price[s]+1);await say('Stimulus Ekonomi! Semua saham di bawah harga awal naik 1 poin.')}}
await say(`Reksadana sekarang ${pc(4)}.`);rev=[];board()}
