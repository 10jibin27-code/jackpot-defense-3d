// 잭팟 디펜스 사운드 엔진: 실시간 합성 효과음 + 생성형 라운지 재즈 배경음악 (외부 음원 없음)
window.JPDAudio=(()=>{
let ctx=null,master,sfxBus,musBus,nbuf,sfxOn=true,musOn=true,muted=false;
try{const s=JSON.parse(localStorage.getItem('jpd3-audio')||'null');if(s){sfxOn=s.sfx!==false;musOn=s.mus!==false;muted=s.mute===true}}catch(e){}
const last={};const th=(k,ms)=>{const n=performance.now();if(last[k]&&n-last[k]<ms)return false;last[k]=n;return true};
const N=m=>440*Math.pow(2,(m-69)/12),vr=()=>1+(Math.random()-.5)*.08,now=()=>ctx.currentTime;
function impulse(sec,decay){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)}return b}
function init(){if(ctx){if(ctx.state==='suspended')ctx.resume();return}
  try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ctx=null;return}
  master=ctx.createGain();master.gain.value=muted?0:.85;const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.2;master.connect(comp);comp.connect(ctx.destination);
  const conv=ctx.createConvolver();conv.buffer=impulse(2.4,2.6);conv.connect(master);
  sfxBus=ctx.createGain();sfxBus.gain.value=sfxOn?1:0;sfxBus.connect(master);const s1=ctx.createGain();s1.gain.value=.16;sfxBus.connect(s1);s1.connect(conv);
  musBus=ctx.createGain();musBus.gain.value=musOn?.34:0;musBus.connect(master);const s2=ctx.createGain();s2.gain.value=.3;musBus.connect(s2);s2.connect(conv);
  nbuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  startMusic()}
function env(g,t,a,d,v){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(o){const t=o.t!=null?o.t:now(),a=o.a||.005,s=ctx.createOscillator();s.type=o.type||'sine';s.frequency.setValueAtTime(o.f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+a+o.d);if(o.det)s.detune.value=o.det;
  const g=ctx.createGain();env(g,t,a,o.d,o.v);let n=s;if(o.lp){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;f.Q.value=o.q||.7;s.connect(f);n=f}
  if(o.vib){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=o.vib;lg.gain.value=18;l.connect(lg);lg.connect(s.detune);l.start(t);l.stop(t+a+o.d+.05)}
  n.connect(g);g.connect(o.bus||sfxBus);s.start(t);s.stop(t+a+o.d+.05)}
function noise(o){const t=o.t!=null?o.t:now(),a=o.a||.002,s=ctx.createBufferSource();s.buffer=nbuf;const f=ctx.createBiquadFilter();f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||2000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+a+o.d);f.Q.value=o.q||1;
  const g=ctx.createGain();env(g,t,a,o.d,o.v);s.connect(f);f.connect(g);g.connect(o.bus||sfxBus);s.start(t,Math.random()*.8);s.stop(t+a+o.d+.05)}
function fm(o){const t=o.t!=null?o.t:now(),c=ctx.createOscillator(),m=ctx.createOscillator(),mg=ctx.createGain(),g=ctx.createGain();c.frequency.value=o.f;m.frequency.value=o.f*(o.ratio||3.5);
  mg.gain.setValueAtTime(o.f*(o.index||3),t);mg.gain.exponentialRampToValueAtTime(o.f*.02+1,t+o.d*.7);m.connect(mg);mg.connect(c.frequency);env(g,t,o.a||.003,o.d,o.v);c.connect(g);g.connect(o.bus||sfxBus);c.start(t);m.start(t);c.stop(t+o.d+.1);m.stop(t+o.d+.1)}
const bell=(f,t,d,v)=>fm({f,t,d,v,ratio:3.5,index:2.2});
const coinS=(k,t)=>{fm({f:988*k,t,d:.07,v:.11,ratio:2,index:1.4});fm({f:1319*k,t:t+.065,d:.38,v:.13,ratio:2,index:1.4})};
const SX={
  click(){if(th('click',40))osc({f:1500,f2:1000,d:.03,v:.04})},
  spin(){noise({ft:'lowpass',f:900,f2:180,d:.28,v:.18});osc({type:'square',f:160,f2:110,d:.06,v:.05,lp:900})},
  tick(){if(!th('tick',45))return;noise({f:3800,q:5,d:.014,v:.16});osc({type:'square',f:2300,d:.007,v:.015})},
  reelStop(i){osc({f:160-i*12,f2:50,d:.15,v:.4});noise({ft:'lowpass',f:1100,d:.07,v:.28});noise({f:4200,q:3,d:.012,v:.2})},
  hold(){osc({type:'square',f:320,f2:210,d:.05,v:.05,lp:1400});noise({f:2600,q:2,d:.025,v:.12})},
  nudge(){noise({f:3200,q:3,d:.012,v:.16});osc({type:'triangle',f:880,f2:1320,d:.07,v:.07})},
  pair(){const t=now();bell(N(79),t,.35,.08);bell(N(84),t+.09,.5,.09);coinS(1,t+.15)},
  lose(){osc({type:'triangle',f:330,f2:220,d:.22,v:.07,lp:1200})},
  coin(step=0){if(th('coin',45))coinS(Math.pow(2,step/12),now())},
  kill(c=0){if(!th('kill',28))return;const sc=[0,2,4,5,7,9,11,12,14,16,17,19,21,24][Math.min(13,c)],f=N(72+sc);osc({type:'triangle',f:f*.7,f2:f,d:.07,v:.1});fm({f:f*2,d:.14,v:.05,ratio:3,index:1});noise({f:1900,q:1.4,d:.04,v:.07})},
  boom(big){osc({f:big?95:130,f2:32,d:big?.7:.35,v:.5});noise({ft:'lowpass',f:big?700:1000,f2:70,d:big?.8:.4,v:.45})},
  shot(k){switch(k){
    case'cherry':if(th('cherry',55))osc({type:'square',f:1150*vr(),f2:700,d:.025,v:.022,lp:3200});break;
    case'lemon':if(th('lemon',60)){osc({type:'triangle',f:720*vr(),f2:330,d:.07,v:.06});noise({f:5000,q:2,d:.01,v:.05})}break;
    case'bell':if(th('bell',110))bell([523,659,784][Math.random()*3|0],now(),1,.06);break;
    case'dia':if(th('dia',80)){osc({type:'sawtooth',f:2400,f2:450,d:.15,v:.035,lp:3800,q:5});osc({f:1300,f2:300,d:.12,v:.04})}break;
    case'seven':if(th('seven',60))osc({type:'square',f:660*vr(),f2:1320,d:.05,v:.03,lp:2600});break;
    case'cannon':if(th('cannon',120)){osc({f:200,f2:60,d:.12,v:.3});noise({ft:'lowpass',f:1500,d:.1,v:.2})}break;
    case'storm':if(th('storm',70)){noise({f:6500,q:.8,d:.02,v:.07});osc({type:'square',f:1500*vr(),d:.012,v:.012})}break;
    case'card':if(th('card',70))noise({f:2200,f2:6500,q:.9,d:.08,v:.08});break}},
  hit(){if(th('hit',45))noise({f:1300,q:2,d:.025,v:.05})},
  shield(){fm({f:1760,d:.35,v:.08,ratio:1.41,index:2});noise({f:6000,q:1,d:.16,v:.06})},
  leak(){osc({type:'sawtooth',f:220,f2:90,d:.35,v:.11,lp:900});osc({f:70,f2:40,d:.3,v:.4})},
  alarm(){const t=now();for(let i=0;i<3;i++)osc({type:'square',f:880,t:t+i*.16,d:.1,v:.05,lp:2000})},
  place(){osc({f:210,f2:110,d:.12,v:.3});noise({ft:'lowpass',f:700,d:.06,v:.2})},
  merge(){const t=now();bell(N(76),t,.4,.08);bell(N(83),t+.08,.6,.09);noise({f:7000,q:.7,d:.3,v:.04,a:.05})},
  equip(){const t=now();osc({type:'square',f:600,f2:1200,d:.08,v:.04,lp:3000});bell(N(88),t+.06,.5,.07)},
  buy(){const t=now();bell(1568,t,.2,.1);bell(2093,t+.08,.5,.1);noise({f:5200,q:1,d:.09,v:.08})},
  tease(k=0){const t=now();osc({f:62,f2:40,t,d:.13,v:.38});osc({f:58,f2:38,t:t+.09,d:.1,v:.22});osc({type:'square',f:N(64+Math.min(k,18)),t,d:.07,v:.03,lp:2800})},
  nearMiss(){const t=now();osc({type:'triangle',f:N(67),f2:N(63),t,d:.16,v:.09});osc({type:'triangle',f:N(63),f2:N(55),t:t+.15,d:.38,v:.09,lp:1600})},
  fever(){const t=now();[60,64,67,71,72,76,79,83,84,88].forEach((n,i)=>osc({type:'sawtooth',f:N(n),t:t+i*.042,d:.15,v:.04,lp:3800}));noise({f:6400,q:.6,a:.1,d:.5,v:.07,t:t+.2});[48,55,60,64].forEach(n=>osc({type:'square',f:N(n),t:t+.46,a:.02,d:1,v:.035,lp:1500}))},
  bossWarn(){const t=now();for(let i=0;i<4;i++){osc({type:'sawtooth',f:520,f2:980,t:t+i*.45,a:.02,d:.38,v:.055,lp:2400});osc({type:'square',f:880,t:t+i*.45+.22,d:.1,v:.03,lp:2000})}osc({f:58,f2:34,t,d:1.6,v:.45})},
  bossKill(){const t=now();this.boom(true);[48,55,60,64,67,72].forEach((n,i)=>bell(N(n+12),t+.25+i*.06,.9,.08));for(let i=0;i<12;i++)coinS(Math.pow(2,[0,4,7,12][i%4]/12),t+.4+i*.07)},
  victory(){const t=now();[60,64,67,72,67,72,76,79,84].forEach((n,i)=>osc({type:'square',f:N(n),t:t+i*.09,d:i===8?.9:.14,v:.045,lp:3400}));[48,55,60,64].forEach(n=>osc({type:'sawtooth',f:N(n),t:t+.8,a:.05,d:1.6,v:.035,lp:1800,det:(Math.random()-.5)*12}));for(let i=0;i<16;i++)coinS(Math.pow(2,[0,4,7,12][i%4]/12),t+.9+i*.06)},
  defeat(){this.gameOver()},
  levelUp(){const t=now();[60,64,67,72,76,79].forEach((n,i)=>osc({type:'square',f:N(n),t:t+i*.055,d:.12,v:.04,lp:3200}))},
  charm(){const t=now();for(let i=0;i<10;i++)bell(N(84+[0,4,7,11,12,16][i%6]),t+i*.07+Math.random()*.03,.8,.05);[60,64,67,71].forEach(n=>osc({type:'sawtooth',f:N(n),t:t+.1,a:.25,d:1.2,v:.03,lp:1800,det:(Math.random()-.5)*14}))},
  mythic(){this.charm();this.boom(true)},
  jackpot(mega){const t=now();[60,64,67,72,76,79,84,88].forEach((n,i)=>bell(N(n),t+i*.07,.9,.1));
    [60,64,67,72].forEach(n=>osc({type:'sawtooth',f:N(n),t:t+.56,a:.04,d:1.4,v:.045,lp:2400,det:(Math.random()-.5)*14}));
    for(let i=0;i<24;i++)coinS(Math.pow(2,[0,3,5,7,12][i%5]/12),t+.3+Math.random()*1.8);if(mega)this.boom(true)},
  waveStart(boss){const t=now();for(let i=0;i<10;i++)noise({f:1900,q:.8,t:t+i*(.07-i*.004),d:.06,v:.04+i*.012});
    (boss?[45,52,57,60,63]:[55,62,67,71,74]).forEach(n=>osc({type:'sawtooth',f:N(n),t:t+.55,a:.02,d:.55,v:.055,lp:boss?900:2600,det:(Math.random()-.5)*14}));osc({f:boss?55:98,f2:boss?38:70,t:t+.55,d:.5,v:.45})},
  waveClear(){const t=now();[67,71,74,79,83].forEach((n,i)=>bell(N(n),t+i*.08,.8,.09));coinS(1,t+.4)},
  skill(i){if(i===0)this.boom(true);else if(i===1){const t=now();for(let k=0;k<16;k++)coinS(Math.pow(2,(k%8)/12),t+k*.06)}else{osc({f:900,f2:90,d:1,v:.12});noise({f:4000,f2:300,q:2,d:.9,v:.08})}},
  gameOver(){const t=now();[55,54,53].forEach((n,i)=>osc({type:'sawtooth',f:N(n),t:t+i*.42,a:.03,d:.36,v:.09,lp:1100}));osc({type:'sawtooth',f:N(52),t:t+1.26,a:.03,d:1.3,v:.09,lp:1100,vib:6})},
  // v12 · 로그라이크 무기·카드
  rlOffer(){const t=now();[72,76,79].forEach((n,i)=>bell(N(n),t+i*.06,.5,.06));noise({f:5200,q:.8,a:.02,d:.3,v:.04})},
  rlPick(){const t=now();[60,64,67,72].forEach((n,i)=>osc({type:'square',f:N(n),t:t+i*.055,d:.13,v:.04,lp:3200}));bell(N(84),t+.2,.7,.09);coinS(1,t+.26)},
  flame(){if(!th('flame',110))return;noise({ft:'lowpass',f:1300,f2:420,d:.42,v:.13});noise({f:3400,q:.6,d:.22,v:.05})},
  chain(){if(!th('chain',90))return;noise({f:7200,q:1.4,d:.08,v:.11});osc({type:'sawtooth',f:1900,f2:280,d:.2,v:.05,lp:4200,q:4});osc({f:120,f2:60,d:.12,v:.14})},
  laser(){if(!th('laser',120))return;osc({type:'sawtooth',f:3200,f2:520,d:.24,v:.045,lp:5200,q:5});osc({f:880,f2:180,d:.22,v:.06});noise({f:5000,q:.7,d:.16,v:.05})}};
const sfx={};for(const k of Object.keys(SX))sfx[k]=(...a)=>{if(!ctx||!sfxOn||muted)return;try{SX[k](...a)}catch(e){}};
// ---- 생성형 라운지 재즈 ----
const MUS={tempo:96,step:0,next:0,level:0,timer:null};
const PROG=[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,61,64,67]],PROGB=[[57,60,64,67],[50,53,57,60],[52,56,59,62],[57,60,64,69]];
function startMusic(){if(MUS.timer)return;MUS.next=now()+.15;MUS.timer=setInterval(sched,25)}
function sched(){if(!ctx||muted){if(ctx)MUS.next=Math.max(MUS.next,now());return}const e8=60/MUS.tempo/2;while(MUS.next<now()+.15){if(musOn)play(MUS.step,MUS.next);MUS.next+=MUS.step%2===0?e8*1.25:e8*.75;MUS.step=(MUS.step+1)%32}}
function play(s,t){const L=MUS.level,P=L===2?PROGB:PROG,b=Math.floor(s/8),c=P[b],nx=P[(b+1)%4],B=musBus,p=s%8;
  if(p%2===0){const beat=p/2,n=[c[0],c[1],c[2],nx[0]-1][beat]-24;osc({type:'triangle',f:N(n),t,a:.01,d:.38,v:.2,lp:700,bus:B});osc({f:N(n),t,a:.01,d:.3,v:.12,bus:B})}
  noise({ft:'highpass',f:8000,q:.5,t,d:.035,v:(p%2?.025:.04)*(L?1.2:.7),bus:B});
  if(L>=1&&(p===0||p===4))osc({f:115,f2:45,t,d:.2,v:.45,bus:B});
  if(L>=1&&(p===2||p===6))noise({f:1800,q:.6,t,d:.17,v:.07,bus:B});
  if(L===2&&s%16===15)for(let i=0;i<3;i++)noise({f:1500,q:.8,t:t+i*.05,d:.06,v:.06,bus:B});
  if(p===0||p===3)c.forEach(n=>fm({f:N(n),t:t+Math.random()*.012,d:p===0?.28:.55,v:.032,ratio:1,index:1.1,bus:B}));
  if(s%2===1&&Math.random()<(L?.3:.2)){const n=c[Math.random()*4|0]+12;fm({f:N(n),t,d:.9,v:.04,ratio:3.5,index:1.6,bus:B})}}
function setLevel(l){MUS.level=l;MUS.tempo=l===2?118:l===1?106:96}
function save(){try{localStorage.setItem('jpd3-audio',JSON.stringify({sfx:sfxOn,mus:musOn,mute:muted}))}catch(e){}}
function setMute(on){muted=!!on;save();if(ctx){master.gain.setTargetAtTime(muted?0:.85,now(),.03);if(!muted&&ctx.state==='suspended')ctx.resume()}}
function setSfx(on){sfxOn=on;save();if(ctx)sfxBus.gain.setTargetAtTime(on?1:0,now(),.05)}
function setMusic(on){musOn=on;save();if(ctx)musBus.gain.setTargetAtTime(on?.34:0,now(),.1)}
const unlock=()=>init();for(const ev of['pointerdown','touchstart','keydown'])addEventListener(ev,unlock,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(!muted)ctx.resume().catch(()=>{})});
return{init,sfx,setLevel,setSfx,setMusic,setMute,get sfxOn(){return sfxOn},get musOn(){return musOn},get muted(){return muted},get state(){return ctx?ctx.state:'none'}}})();
