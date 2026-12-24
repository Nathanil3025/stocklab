/* 09-sfx.js - Efek suara sintetis */
/* ===== SFX (sintetis, tanpa file) ===== */
function sfx(n,ix=0){if(!snd||paused)return;const a=ctxA();if(!a||a.state!='running')return;const t=a.currentTime+.01,V=.5,
o=(ty,f0,f1,d,v,dl=0)=>{const s=a.createOscillator(),g=a.createGain();s.type=ty;s.frequency.setValueAtTime(f0,t+dl);f1&&s.frequency.exponentialRampToValueAtTime(f1,t+dl+d);g.gain.setValueAtTime(0,t+dl);g.gain.linearRampToValueAtTime(v*V,t+dl+.01);g.gain.exponentialRampToValueAtTime(.001,t+dl+d);s.connect(g);g.connect(a.destination);s.start(t+dl);s.stop(t+dl+d+.02)},
z=(d,f0,f1,v,dl=0)=>{const k=Math.ceil(a.sampleRate*d),b=a.createBuffer(1,k,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<k;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f0,t+dl);f.frequency.exponentialRampToValueAtTime(f1,t+dl+d);g.gain.setValueAtTime(v*V,t+dl);g.gain.exponentialRampToValueAtTime(.001,t+dl+d);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t+dl)};
if(n=='deal'){const f=[523,587,659,784,880,1047,1175,1319,1568,1760][ix%10];o('sine',f*.75,f*1.25,.09,.9);o('triangle',f*1.5,0,.07,.25,.02)}
else if(n=='flip'){o('sine',700,1400,.08,.8);o('sine',1400,2100,.12,.5,.07)}
else if(n=='pop')o('sine',300,750,.1,.9);
else if(n=='coin'){o('square',988,0,.07,.25);o('square',1319,0,.28,.25,.07)}
else if(n=='up')o('triangle',300,900,.22,.8);
else if(n=='down'){o('sawtooth',420,120,.45,.35);o('sawtooth',400,110,.45,.25,.02)}
else if(n=='crash'){z(.5,1200,100,1);o('sine',160,40,.5,1.2)}
else if(n=='win')[523,659,784,1047].forEach((f,i)=>o('square',f,0,.16,.25,i*.09));
else if(n=='bonk')o('sine',220,80,.2,1.1);
else if(n=='drum'){for(let i=0;i<26;i++){const dl=1.7*Math.pow(i/26,.75),v=.25+.75*i/26;z(.07,260,110,v,dl);o('sine',120,60,.12,v*.8,dl)}z(.5,200,60,1,1.75);o('sine',90,40,.5,1,1.75)}
else if(n=='fan'){[[523,0,.13],[659,.14,.13],[784,.28,.13],[1047,.42,.8]].forEach(([f,dl,d])=>{o('square',f,0,d,.22,dl);o('sawtooth',f/2,0,d,.15,dl)});[392,523,659].forEach(f=>o('sawtooth',f,0,.8,.12,.42));[1568,1976,2637,3136].forEach((f,i)=>o('sine',f,0,.25,.18,.9+i*.09))}
else if(n=='clap'){for(let i=0;i<22;i++)z(.05,1500+R(1500),700,.35,Math.random()*1.5)}
else if(n=='rise')o('sine',180+ix*120,360+ix*260,.28,.7);
else if(n=='fire'){o('sine',500,1700,.3,.25);z(.25,3500,300,.9,.3);o('sine',110,40,.22,1,.3)}
else if(n=='turn'){o('sine',880,0,.18,.6);o('sine',1320,0,.3,.6,.12)}
else if(n=='tick')o('square',1000,0,.05,.3);
else if(n=='reveal'){o('triangle',392,0,.12,.6);o('triangle',523,0,.12,.6,.1);o('triangle',784,0,.35,.7,.2)}
else if(n=='whoosh'){o('sine',250,900,.3,.5);o('triangle',500,1500,.3,.2,.04)}}
function sfxT(t){if(/dividen/i.test(t))return;const k=/^Urutan ke/i.test(t)?'reveal':/stock crash/i.test(t)?'crash':/stock split/i.test(t)?'win':/dividen|menerima|seharga/i.test(t)?'coin':/naik/i.test(t)?'up':/turun|anjlok|terjun/i.test(t)?'down':/ ambil /i.test(t)?'pop':'';k&&sfx(k)}
