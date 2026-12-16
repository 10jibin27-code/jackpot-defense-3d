{
'use strict';
const $=id=>document.getElementById(id);
const COLS=12,ROWS=8;

// ================= 데이터 =================
const TYPES={
  cherry:{n:'체리',d:'빠른 연사',range:2.2,rate:.32,dmg:5,col:'#ff4d5e'},
  lemon:{n:'레몬',d:'적 감속',range:2.4,rate:.85,dmg:5,slow:1.6,col:'#ffe14d'},
  bell:{n:'벨',d:'광역 충격파',range:1.6,rate:1.3,dmg:11,col:'#f3c34a'},
  dia:{n:'다이아',d:'관통 레이저',range:3.6,rate:1.5,dmg:26,col:'#6fe7ff'},
  seven:{n:'세븐',d:'코인 드롭',range:2.5,rate:.8,dmg:9,col:'#ff3b3b'},
  cannon:{n:'황금 잭팟 캐논',d:'광역 폭발 + 코인',range:3.2,rate:1.1,dmg:150,col:'#e9b949',myth:1,splash:1.3},
  storm:{n:'과일 폭풍',d:'초고속 연사 + 감속',range:2.8,rate:.09,dmg:16,col:'#ff8a3d',myth:1,slow:1},
  crystal:{n:'크리스탈 벨',d:'충격파 + 레이저',range:2.6,rate:.9,dmg:75,col:'#b8f6ff',myth:1}};
const BASE=['cherry','lemon','bell','dia','seven'];
const GEAR={
  fire:{n:'화염 탄환',d:'맞은 적이 2초간 불탐',col:'#ff7a1a'},
  frost:{n:'서리 코어',d:'맞은 적 감속',col:'#8fe3ff'},
  chain:{n:'체인 번개',d:'주변 2명에게 전이',col:'#b98bff'},
  scope:{n:'망원 조준경',d:'사거리 +35%',col:'#7ee081'},
  gold:{n:'황금 탄창',d:'처치 시 코인 +2',col:'#e9b949'},
  crit:{n:'크리티컬 칩',d:'25% 확률 2.5배',col:'#ff4d6d'}};
const GK=Object.keys(GEAR);
const KINDS={
  norm:{hp:20,spd:1.1,r:.26,rew:3,c:'#f6ecd6',rim:'#c8102e'},
  fast:{hp:11,spd:2,r:.2,rew:3,c:'#ffb3b3',rim:'#e03a3a'},
  tank:{hp:65,spd:.65,r:.34,rew:6,armor:3,c:'#2a2a2e',rim:'#e9b949'},
  shield:{hp:30,spd:1,r:.27,rew:5,sh:.6,c:'#cfe8ff',rim:'#2f6fd6'},
  split:{hp:34,spd:.9,r:.3,rew:4,c:'#e3ccff',rim:'#6b2fb3'},
  mini:{hp:9,spd:1.8,r:.17,rew:1,c:'#e3ccff',rim:'#6b2fb3'},
  gold:{hp:40,spd:2.3,r:.24,rew:35,c:'#ffe9a8',rim:'#b8860b'},
  boss:{hp:420,spd:.5,r:.46,rew:45,c:'#e9b949',rim:'#7a4a12'},
  raid:{hp:1e12,spd:.33,r:.66,rew:0,c:'#ffe28a',rim:'#7a0a14'}};
const EVENTS={lucky:'럭키 웨이브 · 코인 2배',rush:'러시 · 적 속도 +30%',goldrush:'골드 러시 · 황금 칩 출현'};
const RULES={
  immune:{n:'감속 면역',d:'보스가 감속·빙결을 무시'},
  high:{n:'하이 롤러',d:'이번 웨이브 스핀 비용 2배'},
  aoe:{n:'광역 저항',d:'보스가 광역 피해를 절반만 받음'},
  regen:{n:'재생',d:'보스가 초당 2%씩 회복'},
  clone:{n:'분신술',d:'보스 체력 절반에서 분신 4개'},
  house:{n:'하우스 엣지',d:'이번 웨이브 3개 일치가 2개로 취급'}};
const CHARMS={
  wild:{n:'와일드 체리',d:'체리가 와일드 심볼이 돼요'},
  loser:{n:'패자의 행운',d:'꽝이면 코인 15 환급'},
  pairup:{n:'페어 업',d:'2개 일치 시 35% 확률로 Lv2'},
  magnet:{n:'코인 자석',d:'적 처치 코인 +1'},
  long:{n:'긴 총열',d:'모든 타워 사거리 +10%'},
  rapid:{n:'속사 장치',d:'모든 타워 공격 속도 +12%'},
  acidbell:{n:'산성 종',d:'벨 충격파가 적을 감속'},
  lemon:{n:'레몬 트위스트',d:'레몬 피해 +50%, 감속 2배 길게'},
  prism:{n:'광채 다이아',d:'다이아 피해 +40%'},
  heaven:{n:'세븐 헤븐',d:'세븐이 더 자주 나오고 코인 드롭 2배'},
  freespin:{n:'공짜 스핀',d:'스핀이 20% 확률로 무료'},
  freehold:{n:'고정 장인',d:'HOLD 비용 무료'},
  nudger:{n:'넛지 마스터',d:'넛지 토큰 +2, 최대치 +2'},
  vital:{n:'두둑한 칩',d:'라이프 +8'},
  bounty:{n:'현상금',d:'보스 처치 코인 +60'},
  merger:{n:'합성 보너스',d:'합성할 때마다 코인 +10'},
  critall:{n:'행운의 일격',d:'모든 타워 8% 치명타'}};
const PATHS={
  cherry:[{n:'산탄',d:'3발 동시 발사 (각 70%)'},{n:'저격',d:'사거리 +60%, 피해 2배, 느린 연사'}],
  lemon:[{n:'산성',d:'맞은 적에게 3초 산성 피해'},{n:'빙결',d:'20% 확률로 1초 얼림'}],
  bell:[{n:'대종',d:'사거리 +40%, 피해 +30%'},{n:'연타',d:'속도 1.8배, 피해 -30%'}],
  dia:[{n:'프리즘',d:'레이저 3갈래'},{n:'과충전',d:'피해 2.2배, 느린 발사'}],
  seven:[{n:'잭팟 탄환',d:'10% 확률 5배 피해 + 코인 3'},{n:'행운 오라',d:'인접 타워 피해 +20%'}]};
const SYN={basket:'과일 바구니 · 체리·레몬 공속 +15%',metal:'귀금속 · 벨·다이아 피해 +20%',lucky:'럭키 라인 · 세븐 3개, 처치 코인 +1',full:'풀하우스 · 5종, 전체 피해 +15%'};
const RECIPES=[
  {to:'cannon',need:[['seven',3],['dia',3],['bell',3]]},
  {to:'storm',need:[['cherry',3],['lemon',3],['cherry',2]]},
  {to:'crystal',need:[['bell',4],['dia',2]]}];
const MAPS=[
  {id:'classic',n:'클래식 테이블',goal:15,need:0,wp:[[-1,1],[10,1],[10,4],[1,4],[1,6],[12,6]]},
  {id:'spiral',n:'룰렛 나선',goal:20,need:2,wp:[[-1,0],[11,0],[11,7],[0,7],[0,2],[9,2],[9,5],[3,5],[3,3]]},
  {id:'zigzag',n:'지그재그 딜러즈',goal:25,need:5,wp:[[1,-1],[1,6],[4,6],[4,1],[7,1],[7,6],[10,6],[10,1],[12,1]]}];
const PERKS=[{need:3,k:'coin',n:'시작 코인 +30'},{need:6,k:'gear',n:'시작 장비 1개'},{need:9,k:'life',n:'시작 라이프 +5'},{need:12,k:'charm',n:'시작 럭키 참 1개'},{need:15,k:'hero',n:'딜러 Lv3 시작'}];
const SHOP=[
  {k:'luck',n:'행운 부적',d:'슬롯에서 다이아·세븐이 더 자주 나와요',max:5,cost:l=>40+l*30},
  {k:'power',n:'황금 엔진',d:'모든 타워·딜러 공격력 +12%',max:5,cost:l=>50+l*40},
  {k:'disc',n:'VIP 카드',d:'스핀 비용 -1 코인',max:3,cost:l=>60+l*50},
  {k:'vault',n:'이자 금고',d:'웨이브 클리어 때 보유 코인의 5% 이자 (레벨당)',max:3,cost:l=>80+l*60},
  {k:'ticket',n:'골든 티켓',d:'다음 스핀은 최소 2개 일치 보장',cost:()=>35},
  {k:'nudge',n:'넛지 토큰 묶음',d:'넛지 토큰 +2',cost:()=>25},
  {k:'crate',n:'무기 상자',d:'무작위 장비 1개',cost:()=>45},
  {k:'heal',n:'칩 수혈',d:'라이프 +5',cost:()=>30}];
const SK=[{n:'칩 폭탄',cd:20,lv:1},{n:'코인 샤워',cd:40,lv:3},{n:'타임 스톱',cd:55,lv:5}];

// ================= 난수 (오늘의 도전은 시드 고정) =================
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const dailyMap=hashStr(today)%MAPS.length;
let RS=Math.random,RC=Math.random,RL=Math.random,RW=Math.random;
const pick=(a,r)=>a[Math.floor(r()*a.length)];

// ================= 영구 진행 =================
const DEALERS={
  classic:{n:'클래식 딜러',d:'균형형 · 카드 투척',hat:0x111111,band:0xe9b949,dmg:1,rate:1,range:1,cost:0,line:'자, 오늘도 한판 벌여볼까요?'},
  roulette:{n:'룰렛 딜러',d:'공격 30% 화염·서리·번개 · 슬롯 행운 +1',hat:0x7a0a14,band:0xffffff,dmg:.9,rate:.85,range:1,cost:300,line:'운명의 바퀴가 돌아갑니다!'},
  poker:{n:'포커 딜러',d:'공격력 2배 · 느린 공격 · 15% 로열 플러시',hat:0x1f6b4a,band:0xe9b949,dmg:2,rate:1.8,range:1.1,cost:600,line:'로열 플러시, 보여드리죠.'},
  magician:{n:'마술사 딜러',d:'웨이브마다 넛지 +1 · 스킬 쿨타임 -30%',hat:0x22103a,band:0xb98bff,dmg:1,rate:1,range:1,cost:-1,cd:.7,line:'눈 깜짝할 사이에!'}};
const FELTS={green:{n:'클래식 그린',c:['#17624a','#0a2f24']},blue:{n:'로열 블루',c:['#1b4584','#0b1b3c']},burgundy:{n:'버건디',c:['#77192c','#30080f']},purple:{n:'퍼플 나이트',c:['#4c2874','#1c0d31']},black:{n:'블랙잭',c:['#26262d','#0a0a0e']},gold:{n:'골드 테이블',c:['#a37924','#3f2b07']}};
const TITLES={highroller:'하이 롤러',hunter:'잭팟 헌터',master:'칩 마스터',killer:'하우스 킬러',legend:'카지노 레전드'};
const SEASON_RW=[['chips',100],['felt','blue'],['chips',150],['title','highroller'],['chips',200],['felt','burgundy'],['chips',250],['title','hunter'],['chips',300],['felt','purple'],
  ['chips',300],['title','master'],['chips',400],['felt','black'],['chips',400],['title','killer'],['chips',500],['felt','gold'],['chips',500],['title','legend']];
const TIER_XP=150;
const MISS={kill:{n:'칩 몬스터 {n}마리 처치',g:[150,250,400]},wave:{n:'웨이브 {n}개 클리어',g:[10,20,30]},jackpot:{n:'잭팟 {n}회 터뜨리기',g:[1,2]},merge:{n:'타워 합성 {n}회',g:[3,6]},
  equip:{n:'장비 장착 {n}회',g:[2,4]},charm:{n:'럭키 참 {n}개 획득',g:[2,3]},skill:{n:'딜러 스킬 {n}회 사용',g:[3,6]},spin:{n:'스핀 {n}회',g:[20,40]},raid:{n:'주간 레이드 {n}회 참여',g:[1]},daily:{n:'오늘의 도전 {n}회 플레이',g:[1]},mythic:{n:'신화 타워 {n}개 조합',g:[1]}};
const ATT=[50,80,100,150,200,250,500];
const EVENTS_LT=[
  {id:'bf26',n:'블랙 프라이데이',from:'2026-11-27',to:'2026-11-30',d:'럭키 상점 전 품목 30% 할인',fx:{shop:.7}},
  {id:'winter26',n:'윈터 카지노',from:'2026-12-01',to:'2026-12-31',d:'눈 내리는 테이블 · 시즌 경험치 2배',fx:{snow:1,xp:2}},
  {id:'ny27',n:'새해 잭팟',from:'2027-01-01',to:'2027-01-07',d:'잭팟 확률 업 · 골드 칩 2배',fx:{luck:1,chips:2}},
  {id:'seol27',n:'설날 복주머니',from:'2027-02-05',to:'2027-02-09',d:'웨이브 클리어 때 복주머니 코인 +20',fx:{pouch:1}}];
const EVT=EVENTS_LT.find(e=>today>=e.from&&today<=e.to)||null;
const weekId=(()=>{const d=new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();return y+'-W'+String(Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7)).padStart(2,'0')})();
const RAID_NAMES=['하우스 마스터','골든 바론','룰렛 퀸','다이스 킹'],raidMap=hashStr(weekId)%MAPS.length,raidBoss=RAID_NAMES[hashStr(weekId+'b')%4];
Object.assign(FELTS,{emerald:{n:'에메랄드',c:['#1f9a6a','#06301f']},ocean:{n:'오션',c:['#1f7a9a','#062a3a']},royalred:{n:'로열 레드',c:['#b3122a','#3a0408']},galaxy:{n:'갤럭시',c:['#4a3a9a','#08061a']},snow:{n:'스노우',c:['#6f9ab8','#1c2f45']}});
const RAR={c:{n:'일반',ref:30},r:{n:'희귀',ref:100},l:{n:'전설',ref:400},e:{n:'이벤트',ref:0}};
const COS={
  'felt:emerald':{cat:'felt',key:'emerald',n:'에메랄드 테이블',rar:'c',sw:'radial-gradient(#1f9a6a,#06301f)'},'felt:ocean':{cat:'felt',key:'ocean',n:'오션 테이블',rar:'c',sw:'radial-gradient(#1f7a9a,#062a3a)'},
  'felt:royalred':{cat:'felt',key:'royalred',n:'로열 레드 테이블',rar:'r',sw:'radial-gradient(#b3122a,#3a0408)'},'felt:galaxy':{cat:'felt',key:'galaxy',n:'갤럭시 테이블',rar:'l',sw:'radial-gradient(#8a6aff,#4a3a9a 40%,#08061a)'},
  'felt:snow':{cat:'felt',key:'snow',n:'스노우 테이블',rar:'e',ev:'winter26',cost:20,sw:'radial-gradient(#dfefff,#6f9ab8 50%,#1c2f45)'},
  'chip:neon':{cat:'chip',n:'네온 칩',rar:'c',c:'#141428',dash:'#00e5ff',eye:'#00e5ff',sw:'radial-gradient(#141428 50%,#00e5ff 52%)'},'chip:candy':{cat:'chip',n:'캔디 칩',rar:'c',c:'#ffd6e8',dash:'#ff7eb6',eye:'#5a1030',sw:'radial-gradient(#ffd6e8 50%,#ff7eb6 52%)'},
  'chip:mint':{cat:'chip',n:'민트 칩',rar:'r',c:'#d9fff4',dash:'#2ec4b6',eye:'#0b3a2b',sw:'radial-gradient(#d9fff4 50%,#2ec4b6 52%)'},'chip:gold':{cat:'chip',n:'순금 칩',rar:'l',c:'#ffe28a',dash:'#fff6c4',eye:'#5a3a00',sw:'radial-gradient(#fff6c4,#ffe28a 50%,#b8860b 52%)'},
  'chip:bf':{cat:'chip',n:'블랙 프라이데이 칩',rar:'e',ev:'bf26',cost:15,c:'#111111',dash:'#e9b949',eye:'#e9b949',sw:'radial-gradient(#111 50%,#e9b949 52%)'},'chip:santa':{cat:'chip',n:'산타 칩',rar:'e',ev:'winter26',cost:15,c:'#ffffff',dash:'#d7263d',eye:'#1a0d08',sw:'radial-gradient(#fff 50%,#d7263d 52%)'},
  'reel:neon':{cat:'reel',n:'네온 릴',rar:'c',sw:'linear-gradient(#0a1a3a,#00e5ff)'},'reel:ruby':{cat:'reel',n:'루비 릴',rar:'c',sw:'linear-gradient(#3a0610,#ff4d6d)'},'reel:jade':{cat:'reel',n:'비취 릴',rar:'r',sw:'linear-gradient(#06301f,#2ec4b6)'},
  'reel:noir':{cat:'reel',n:'누아르 릴',rar:'r',sw:'linear-gradient(#050505,#d9d9d9)'},'reel:diamond':{cat:'reel',n:'다이아몬드 릴',rar:'l',sw:'linear-gradient(135deg,#e8fbff,#6fe7ff,#fff)'},
  'reel:bf':{cat:'reel',n:'블랙 세일 릴',rar:'e',ev:'bf26',cost:25,sw:'linear-gradient(#000,#e9b949)'},'reel:ny':{cat:'reel',n:'새해 불꽃 릴',rar:'e',ev:'ny27',cost:25,sw:'linear-gradient(#d7263d,#ffd23f)'},
  'card:red':{cat:'card',n:'레드 카드',rar:'c',col:0xd7263d,sw:'#d7263d'},'card:blue':{cat:'card',n:'블루 카드',rar:'c',col:0x2f6fd6,sw:'#2f6fd6'},'card:gold':{cat:'card',n:'골드 카드',rar:'r',col:0xe9b949,sw:'linear-gradient(#fff6c4,#e9b949)'},
  'card:holo':{cat:'card',n:'홀로그램 카드',rar:'l',col:0x6fe7ff,em:1,sw:'linear-gradient(135deg,#ff8af0,#6fe7ff,#fff6a8)'},'card:bf':{cat:'card',n:'블랙 카드',rar:'e',ev:'bf26',cost:10,col:0x18181e,sw:'linear-gradient(#333,#000)'},
  'base:marble':{cat:'base',n:'대리석 받침',rar:'c',col:0xeeeae0,sw:'radial-gradient(#fff,#cfc8b8)'},'base:obsidian':{cat:'base',n:'흑요석 받침',rar:'c',col:0x1b1b22,sw:'radial-gradient(#444,#0b0b10)'},
  'base:ruby':{cat:'base',n:'루비 받침',rar:'r',col:0x9a1030,sw:'radial-gradient(#ff6b85,#6b0c1a)'},'base:gold':{cat:'base',n:'황금 받침',rar:'l',col:0xe9b949,metal:1,sw:'radial-gradient(#fff6c4,#e9b949,#8a5a10)'},
  'outfit:white':{cat:'outfit',n:'화이트 턱시도',rar:'c',col:0xf2efe6,sw:'#f2efe6'},'outfit:red':{cat:'outfit',n:'레드 수트',rar:'c',col:0x8a1020,sw:'#8a1020'},'outfit:purple':{cat:'outfit',n:'퍼플 벨벳',rar:'r',col:0x4a2070,sw:'#4a2070'},
  'outfit:gold':{cat:'outfit',n:'골드 라메',rar:'l',col:0xc9a030,metal:1,sw:'linear-gradient(135deg,#fff6c4,#c9a030,#7a5a10)'},'outfit:hanbok':{cat:'outfit',n:'설빔 딜러',rar:'e',ev:'seol27',cost:20,col:0x2f6fd6,sw:'linear-gradient(#ff6b85 50%,#2f6fd6 50%)'}};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PERM_MAX={dmg:12,rate:12,coin:12}; // 영구 강화 상한 (cleanMeta에서도 쓰므로 데이터 블록에 둔다)
function defMeta(){return{stars:{},best:0,chips:0,att:{day:0,last:''},miss:{date:'',list:[],claimed:[],bonus:false},season:{id:'',xp:0,claimed:[]},own:{dealers:['classic'],felts:['green'],titles:[],cos:[]},sel:{dealer:'classic',felt:'green',title:'',cos:{chip:'',reel:'',card:'',base:'',outfit:''}},club:'',lastSeen:0,myMaps:[],ts:0,prog:0,tutDone:false,stakes:{},codex:[],ach:[],tot:{kills:0,jackpots:0,megas:0,games:0,mythics:0,maps:0,raids:0,bosses:0},streak:{n:0,last:''},lang:'ko',runs:[],up:{inv:0,gear:0},cap:{n:0,l:0,t:0},tok:{},cg:{week:'',claimed:[]},comeback:'',mutw:'',sv:7,war:{army:{g:0,s:0,t:0,a:0},own:[58],hq:[],cd:{},lastCA:0,shield:0,log:[]},city:{funds:600,g:[],ring:6,t:0,first:true},stg:{s:{},ch:[],sel:'1-1'},est:{b:{bank:0,lab:0,forge:0,vip:0},rs:{coin:0,crit:0,jp:0,fv:0},fg:{fruit:0,metal:0,seven:0},zones:[],bankT:0,taxT:0,bonus:{gear:0,nudge:0}},bank:0,perm:{dmg:0,rate:0,coin:0}}}
function cleanMeta(x){const d=defMeta();if(!x||typeof x!=='object')return d;const num=(v,a=0,b=1e15)=>Math.max(a,Math.min(b,Number(v)||0)),str=(v,n=40)=>typeof v==='string'?v.slice(0,n):'';
  for(const m of MAPS)d.stars[m.id]=num(x.stars&&x.stars[m.id],0,3);d.best=num(x.best);d.chips=Math.floor(num(x.chips));
  if(x.att){d.att.day=Math.floor(num(x.att.day,0,7));d.att.last=str(x.att.last,10)}
  if(x.miss&&typeof x.miss==='object'){d.miss.date=str(x.miss.date,10);d.miss.list=(Array.isArray(x.miss.list)?x.miss.list:[]).filter(o=>o&&MISS[o.k]).slice(0,3).map(o=>({k:o.k,g:Math.max(1,num(o.g,1,1e6)),p:num(o.p)}));
    d.miss.claimed=(Array.isArray(x.miss.claimed)?x.miss.claimed:[]).filter(i=>[0,1,2].includes(i));d.miss.bonus=x.miss.bonus===true}
  if(x.season){d.season.id=str(x.season.id,7);d.season.xp=num(x.season.xp);d.season.claimed=(Array.isArray(x.season.claimed)?x.season.claimed:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<SEASON_RW.length)}
  if(x.own){const f=(a,o)=>(Array.isArray(a)?a:[]).filter(k=>typeof k==='string'&&o[k]);d.own.dealers=[...new Set(['classic',...f(x.own.dealers,DEALERS)])];d.own.felts=[...new Set(['green',...f(x.own.felts,FELTS)])];d.own.titles=[...new Set(f(x.own.titles,TITLES))];d.own.cos=[...new Set(f(x.own.cos,COS))].filter(k=>COS[k].cat!=='felt')}
  if(x.sel){if(d.own.dealers.includes(x.sel.dealer))d.sel.dealer=x.sel.dealer;if(d.own.felts.includes(x.sel.felt))d.sel.felt=x.sel.felt;if(d.own.titles.includes(x.sel.title))d.sel.title=x.sel.title}
  d.club=cleanClub(x.club);d.lastSeen=num(x.lastSeen);d.ts=num(x.ts);d.bank=Math.floor(num(x.bank,0,1e12));
  if(x.perm&&typeof x.perm==='object')for(const k of Object.keys(d.perm))d.perm[k]=Math.min(PERM_MAX[k]||0,Math.floor(num(x.perm[k],0,99)));
  d.myMaps=(Array.isArray(x.myMaps)?x.myMaps:[]).filter(m=>m&&decMap(m.code)).slice(0,6).map(m=>({n:str(m.n,16)||'내 맵',code:str(m.code,40)}));extMeta(x,d);return d}
function extMeta(x,d){const num=v=>Math.max(0,Number(v)||0);d.prog=Math.min(999,Math.floor(num(x.prog)));d.tutDone=x.tutDone===true;
  if(x.stakes&&typeof x.stakes==='object')for(const m of MAPS){const v=x.stakes[m.id];if(Number.isInteger(v)&&v>=0&&v<=8)d.stakes[m.id]=v}
  d.codex=(Array.isArray(x.codex)?x.codex:[]).filter(k=>typeof k==='string'&&/^[tgced]:[a-z]{2,12}$/.test(k)).slice(0,80);
  d.ach=(Array.isArray(x.ach)?x.ach:[]).filter(k=>typeof k==='string'&&/^[a-z0-9]{2,10}$/.test(k)).slice(0,40);
  if(x.tot&&typeof x.tot==='object')for(const k of Object.keys(d.tot))d.tot[k]=num(x.tot[k]);
  if(x.streak&&typeof x.streak==='object'){d.streak.n=Math.floor(num(x.streak.n));d.streak.last=typeof x.streak.last==='string'?x.streak.last.slice(0,10):''}
  d.lang=x.lang==='en'?'en':'ko';
  d.runs=(Array.isArray(x.runs)?x.runs:[]).filter(r=>r&&typeof r==='object').slice(0,30).map(r=>({d:String(r.d||'').slice(0,10),m:['normal','daily','raid'].includes(r.m)?r.m:'normal',map:String(r.map||'').slice(0,10),st:Math.min(8,Math.floor(num(r.st))),w:Math.floor(num(r.w)),sc:num(r.sc),
    dl:typeof r.dl==='string'&&/^[a-z]{3,10}$/.test(r.dl)?r.dl:'classic',lk:num(r.lk),du:num(r.du),tw:Object.fromEntries(Object.entries(r.tw&&typeof r.tw==='object'?r.tw:{}).filter(([k])=>/^[a-z]{3,8}$/.test(k)).slice(0,10).map(([k,v])=>[k,num(v)]))}));
  if(x.sel&&x.sel.cos&&typeof x.sel.cos==='object')for(const c of Object.keys(d.sel.cos)){const v=x.sel.cos[c];if(typeof v==='string'&&COS[v]&&COS[v].cat===c&&d.own.cos.includes(v))d.sel.cos[c]=v}
  if(x.up&&typeof x.up==='object'){d.up.inv=Math.min(4,Math.floor(num(x.up.inv)));d.up.gear=Math.min(2,Math.floor(num(x.up.gear)))}
  if(x.cap&&typeof x.cap==='object'){d.cap.n=Math.min(9,Math.floor(num(x.cap.n)));d.cap.l=Math.min(49,Math.floor(num(x.cap.l)));d.cap.t=Math.floor(num(x.cap.t))}
  if(x.tok&&typeof x.tok==='object')for(const e of EVENTS_LT)d.tok[e.id]=Math.floor(num(x.tok[e.id]));
  if(x.cg&&typeof x.cg==='object'){d.cg.week=typeof x.cg.week==='string'?x.cg.week.slice(0,9):'';d.cg.claimed=(Array.isArray(x.cg.claimed)?x.cg.claimed:[]).filter(i=>[0,1,2].includes(i))}
  d.comeback=typeof x.comeback==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.comeback)?x.comeback:'';d.mutw=typeof x.mutw==='string'?x.mutw.slice(0,9):'';
  if(d.best>0||Object.values(d.stars).some(v=>v>0)){d.prog=Math.max(d.prog,10);d.tutDone=true}extMeta2(x,d)}
function cleanClub(v){return typeof v==='string'?v.replace(/[^0-9A-Za-z가-힣 _-]/g,'').trim().slice(0,12):''}
function validPts(pts){if(!Array.isArray(pts)||!pts.length)return{ok:false,msg:'가장자리 칸을 눌러 시작하세요',seen:new Set()};const [c0,r0]=pts[0];const seen=new Set([c0+','+r0]);
  if(!(c0===0||c0===COLS-1||r0===0||r0===ROWS-1))return{ok:false,msg:'시작점은 가장자리여야 해요',seen};let c=c0,r=r0;
  for(let i=1;i<pts.length;i++){const[c2,r2]=pts[i];if((c2===c)===(r2===r))return{ok:false,msg:'같은 줄이나 같은 열로만 이어져요',seen};const sx=Math.sign(c2-c),sy=Math.sign(r2-r);
    while(c!==c2||r!==r2){c+=sx;r+=sy;const k=c+','+r;if(seen.has(k))return{ok:false,msg:'길이 겹쳐요',seen};seen.add(k)}}
  const n=seen.size;return{ok:n>=14&&pts.length>=2,msg:n>=14?`길 ${n}칸 · 플레이 가능`:`길 ${n}칸 · 14칸 이상 필요`,seen}}
const encMap=pts=>'JPD1-'+pts.map(([c,r])=>c.toString(36)+r.toString(36)).join('');
function decMap(code){const t=String(code||'').trim();if(!/^JPD1-(?:[0-9ab][0-7]){2,16}$/i.test(t))return null;const q=t.slice(5).toLowerCase(),pts=[];for(let i=0;i<q.length;i+=2)pts.push([parseInt(q[i],36),parseInt(q[i+1],36)]);return validPts(pts).ok?pts:null}
function mapFromPts(pts,name){const[c,r]=pts[0],e=c===0?[-1,r]:c===COLS-1?[COLS,r]:r===0?[c,-1]:[c,ROWS];return{id:'custom',custom:true,n:name||'커스텀 맵',goal:20,need:0,wp:[e,...pts]}}
// 저장 키 버전 관리 — 파싱 실패·구버전·손상된 값은 기본값으로 복구하고, 직전 정상본을 .bak에 남긴다
const SAVE_KEY='jpd3-meta',SAVE_BAK='jpd3-meta.bak',SAVE_VER=7;
function readSave(k){try{const raw=localStorage.getItem(k);if(!raw)return null;const o=JSON.parse(raw);return o&&typeof o==='object'?o:null}catch(e){return null}}
function loadMeta(){let raw=readSave(SAVE_KEY),from='main';if(!raw){raw=readSave(SAVE_BAK);from='bak'}
  if(!raw){try{const bad=localStorage.getItem(SAVE_KEY);if(bad)localStorage.setItem(SAVE_KEY+'.corrupt',bad.slice(0,4000))}catch(e){}return defMeta()}
  let d;try{d=cleanMeta(raw)}catch(e){d=defMeta();from='reset';try{console.warn('[jpd] save reset:',e&&e.message)}catch(_e){}}
  if(from==='bak'){try{localStorage.setItem(SAVE_KEY,JSON.stringify(d))}catch(e){}}
  return d}
let P=loadMeta();
const totalStars=()=>MAPS.reduce((a,m)=>a+(Math.min(3,+P.stars[m.id]||0)),0);
const perk=k=>totalStars()>=PERKS.find(p=>p.k===k).need;
let USER=null,DB=null,ROOM=null,UID=null;
function saveMeta(){P.ts=Date.now();P.sv=SAVE_VER;let s='';try{s=JSON.stringify(P);const prev=localStorage.getItem(SAVE_KEY);if(prev&&prev!==s)localStorage.setItem(SAVE_BAK,prev);localStorage.setItem(SAVE_KEY,s)}catch(e){}
  if(DB&&UID)DB.doc('data/users/'+UID+'/meta').set(JSON.parse(JSON.stringify(P))).catch(()=>{})}
let svT=0;function saveSoon(){clearTimeout(svT);svT=setTimeout(saveMeta,1500)}

// ================= 2D 아이콘 =================
function sym(x,t,cx,cy,s){
  x.save();x.translate(cx,cy);x.scale(s/100,s/100);x.lineJoin='round';x.shadowColor='rgba(40,15,5,.35)';x.shadowBlur=8;x.shadowOffsetY=4;
  if(t==='cherry'){x.strokeStyle='#2f8f3a';x.lineWidth=6;x.beginPath();x.moveTo(-18,10);x.quadraticCurveTo(-8,-30,12,-38);x.moveTo(20,16);x.quadraticCurveTo(18,-14,12,-38);x.stroke();
    x.fillStyle='#3fb34f';x.beginPath();x.ellipse(24,-36,14,7,-.4,0,7);x.fill();
    for(const[px,py]of[[-20,22],[20,26]]){const gr=x.createRadialGradient(px-7,py-8,2,px,py,22);gr.addColorStop(0,'#ff9aa5');gr.addColorStop(.35,'#e5243b');gr.addColorStop(1,'#7d0a1a');x.fillStyle=gr;x.beginPath();x.arc(px,py,21,0,7);x.fill()}}
  else if(t==='lemon'){const gr=x.createRadialGradient(-12,-12,4,0,0,46);gr.addColorStop(0,'#fff6a8');gr.addColorStop(.5,'#ffd918');gr.addColorStop(1,'#c99400');x.fillStyle=gr;x.beginPath();x.ellipse(0,0,42,30,-.35,0,7);x.fill();
    x.beginPath();x.arc(-38,15,7,0,7);x.arc(38,-15,7,0,7);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-12,-12,12,5,-.5,0,7);x.fill()}
  else if(t==='bell'){const gr=x.createLinearGradient(-36,0,36,0);gr.addColorStop(0,'#a8700f');gr.addColorStop(.35,'#ffe28a');gr.addColorStop(1,'#9a6408');x.fillStyle=gr;
    x.beginPath();x.moveTo(0,-38);x.bezierCurveTo(26,-38,28,-8,30,12);x.quadraticCurveTo(32,24,42,28);x.lineTo(-42,28);x.quadraticCurveTo(-32,24,-30,12);x.bezierCurveTo(-28,-8,-26,-38,0,-38);x.fill();
    x.fillStyle='#7a4a12';x.beginPath();x.arc(0,34,8,0,7);x.fill();x.beginPath();x.arc(0,-40,6,0,7);x.fill()}
  else if(t==='dia'){x.fillStyle='#b8f6ff';x.beginPath();x.moveTo(-40,-12);x.lineTo(-22,-34);x.lineTo(22,-34);x.lineTo(40,-12);x.lineTo(0,40);x.closePath();x.fill();
    x.fillStyle='#4cc9e8';x.beginPath();x.moveTo(-40,-12);x.lineTo(40,-12);x.lineTo(0,40);x.closePath();x.fill();
    x.fillStyle='#1d8fb5';x.beginPath();x.moveTo(-14,-12);x.lineTo(14,-12);x.lineTo(0,40);x.closePath();x.fill();
    x.fillStyle='#fff';x.beginPath();x.moveTo(-22,-34);x.lineTo(-8,-34);x.lineTo(-18,-12);x.lineTo(-30,-12);x.closePath();x.fill()}
  else{x.font='900 96px "Black Han Sans",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#c9922a';x.strokeText('7',0,6);x.shadowColor='transparent';x.lineWidth=8;x.strokeStyle='#5a0610';x.strokeText('7',0,6);
    const gr=x.createLinearGradient(0,-40,0,44);gr.addColorStop(0,'#ff8a8a');gr.addColorStop(.5,'#e5172f');gr.addColorStop(1,'#8a0716');x.fillStyle=gr;x.fillText('7',0,6)}
  x.restore()}
function gearIcon(x,k){const c=GEAR[k].col;x.save();x.translate(60,60);
  const gr=x.createRadialGradient(-14,-14,4,0,0,48);gr.addColorStop(0,'#fff');gr.addColorStop(.25,c);gr.addColorStop(1,'#1a0d08');x.fillStyle=gr;x.beginPath();x.arc(0,0,46,0,7);x.fill();
  x.strokeStyle='#e9b949';x.lineWidth=4;x.stroke();x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=7;x.lineCap='round';x.beginPath();
  if(k==='fire'){x.moveTo(0,-30);x.bezierCurveTo(22,-6,24,10,16,22);x.quadraticCurveTo(0,34,-16,22);x.bezierCurveTo(-24,8,-12,-4,-6,-10);x.quadraticCurveTo(-4,4,4,6);x.quadraticCurveTo(10,-10,0,-30);x.fill()}
  else if(k==='frost'){for(let i=0;i<3;i++){const a=i*Math.PI/3;x.moveTo(Math.cos(a)*28,Math.sin(a)*28);x.lineTo(-Math.cos(a)*28,-Math.sin(a)*28)}x.stroke()}
  else if(k==='chain'){x.moveTo(8,-32);x.lineTo(-12,4);x.lineTo(6,4);x.lineTo(-8,32);x.lineTo(16,-6);x.lineTo(-2,-6);x.closePath();x.fill()}
  else if(k==='scope'){x.lineWidth=5;x.arc(0,0,20,0,7);x.moveTo(0,-32);x.lineTo(0,32);x.moveTo(-32,0);x.lineTo(32,0);x.stroke()}
  else if(k==='gold'){x.font='900 52px "Black Han Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,4)}
  else{for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?12:32;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill()}
  x.restore()}
function mythIcon(x,k){const gr=x.createRadialGradient(50,40,6,60,60,60);gr.addColorStop(0,'#fff3c4');gr.addColorStop(1,'#6b2fb3');x.fillStyle=gr;x.beginPath();x.arc(60,60,56,0,7);x.fill();
  if(k==='cannon'){sym(x,'dia',40,72,55);sym(x,'seven',74,54,70)}else if(k==='storm'){sym(x,'lemon',72,70,60);sym(x,'cherry',44,50,62)}else{sym(x,'bell',54,70,66);sym(x,'dia',80,38,40)}}
const IMG={},GIMG={};
function mkImgs(){const c=document.createElement('canvas');c.width=c.height=120;const x=c.getContext('2d');
  for(const k of BASE){x.clearRect(0,0,120,120);sym(x,k,60,60,100);IMG[k]=c.toDataURL()}
  for(const k of['cannon','storm','crystal']){x.clearRect(0,0,120,120);mythIcon(x,k);IMG[k]=c.toDataURL()}
  for(const k of GK){x.clearRect(0,0,120,120);gearIcon(x,k);GIMG[k]=c.toDataURL()}}

// ================= 사운드 =================
const AU=window.JPDAudio,SX=AU.sfx;

// ================= 3D 장면 =================
const cv=$('map'),stage=$('stage');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
// ================= v11 · A. 절차적 텍스처 팩토리 =================
// 캐시 키 규칙: '<종류>.<채널>:<파라미터...>'  예) 'felt.a:#0e5a3b:512x352', 'gold.r:256'
// 같은 키 = 같은 THREE.Texture 인스턴스 (타워 20개·적 100마리가 공유 → 업로드 1회)
const VTEXC=new Map();
const VTEXCFG={srgb:false,aniso:4}; // R 생성 직후: VTEXCFG.srgb=R.outputEncoding===THREE.sRGBEncoding; VTEXCFG.aniso=Math.min(8,R.capabilities.getMaxAnisotropy())
function vtcache(key,make){let t=VTEXC.get(key);if(!t){t=make();VTEXC.set(key,t)}return t}
function vcnv(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function vrng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// color=true → sRGB 인코딩(알베도·발광), false → 리니어(노멀·러프니스)
function vctex(c,{rep=[1,1],color=true,wrap=true}={}){const t=new THREE.CanvasTexture(c);
  if(wrap){t.wrapS=t.wrapT=THREE.RepeatWrapping}t.repeat.set(rep[0],rep[1]);if(color&&VTEXCFG.srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=VTEXCFG.aniso;return t}
// 높이 캔버스(그레이) → 탄젠트 노멀맵 (Sobel, 가장자리 랩 → 타일링 유지). three 규약: +Y 위
function vh2n(hc,strength=2){const w=hc.width,h=hc.height,src=hc.getContext('2d').getImageData(0,0,w,h).data,H=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)H[i]=src[i*4]/255;const o=vcnv(w,h),ox=o.getContext('2d'),img=ox.createImageData(w,h),d=img.data,at=(x,y)=>H[((y+h)%h)*w+((x+w)%w)];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=(at(x+1,y-1)+2*at(x+1,y)+at(x+1,y+1))-(at(x-1,y-1)+2*at(x-1,y)+at(x-1,y+1)),
          dy=(at(x-1,y+1)+2*at(x,y+1)+at(x+1,y+1))-(at(x-1,y-1)+2*at(x,y-1)+at(x+1,y-1));
    let nx=-dx*strength,ny=dy*strength,nz=1;const l=1/Math.hypot(nx,ny,nz);nx*=l;ny*=l;nz*=l;const k=(y*w+x)*4;
    d[k]=(nx*.5+.5)*255;d[k+1]=(ny*.5+.5)*255;d[k+2]=(nz*.5+.5)*255;d[k+3]=255}
  ox.putImageData(img,0,0);return o}
// 타일링 가능한 셀 노이즈(Worley F1·F2) — 가죽 그레인용. g=셀 개수
function vworley(w,g,seed){const R=vrng(seed),P=[];for(let j=0;j<g;j++)for(let i=0;i<g;i++)P.push([(i+R())/g,(j+R())/g]);
  const F1=new Float32Array(w*w),F2=new Float32Array(w*w);
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){const u=x/w,v=y/w,ci=Math.floor(u*g),cj=Math.floor(v*g);let a=9,b=9;
    for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ii=(ci+di+g)%g,jj=(cj+dj+g)%g,p=P[jj*g+ii];
      let px=p[0]+Math.floor((ci+di)/g),py=p[1]+Math.floor((cj+dj)/g);if(ci+di<0)px=p[0]-1;if(cj+dj<0)py=p[1]-1;
      const dd=(px-u)*(px-u)+(py-v)*(py-v);if(dd<a){b=a;a=dd}else if(dd<b)b=dd}
    F1[y*w+x]=Math.sqrt(a)*g;F2[y*w+x]=Math.sqrt(b)*g}return{F1,F2}}
// 타일링되는 섬유 스트로크 (가장자리 넘으면 반대편에 한 번 더 그림)
function vstrokeWrap(x,w,h,x0,y0,x1,y1){const m=8,ex=x0<m||x0>w-m||x1<m||x1>w-m,ey=y0<m||y0>h-m||y1<m||y1>h-m;
  for(const ox of ex?[-w,0,w]:[0])for(const oy of ey?[-h,0,h]:[0]){x.beginPath();x.moveTo(x0+ox,y0+oy);x.lineTo(x1+ox,y1+oy);x.stroke()}}

const VTF={
  // ① 펠트 알베도 — 보드 1장용(타일링 X, 비네트 O). 캔버스를 반환 → F의 paintFelt가 그 위에 프린트
  feltCanvas(col='#0e5a3b',w=512,h=352){const c=vcnv(w,h),x=c.getContext('2d'),R=vrng(11);
    x.fillStyle=col;x.fillRect(0,0,w,h);
    const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(0,0,0,.08)');x.fillStyle=g;x.fillRect(0,0,w,h); // 파일 방향 명암
    x.lineWidth=1;for(let i=0;i<5200;i++){const px=R()*w,py=R()*h,L=2+R()*5,a=-.35+R()*.25,lt=R()<.5;
      x.strokeStyle=lt?`rgba(190,255,215,${.03+R()*.05})`:`rgba(0,20,10,${.05+R()*.07})`;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()} // 섬유
    for(let i=0;i<900;i++){x.fillStyle=`rgba(0,0,0,${R()*.06})`;x.fillRect(R()*w,R()*h,1.5,1.5)} // 보풀
    const v=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.hypot(w,h)*.55);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.42)');x.fillStyle=v;x.fillRect(0,0,w,h); // 비네트
    return c},
  feltMap(col='#0e5a3b',w=512,h=352){return vtcache(`felt.a:${col}:${w}x${h}`,()=>vctex(VTF.feltCanvas(col,w,h),{wrap:false}))},
  // ② 펠트 노멀 — 타일링 256, 권장 repeat 6×4 (Plane 12×8 기준), normalScale 0.35
  feltNormal(){return vtcache('felt.n:256',()=>{const w=256,c=vcnv(w),x=c.getContext('2d'),R=vrng(23);
    x.fillStyle='#808080';x.fillRect(0,0,w,w);x.lineWidth=1;
    for(let i=0;i<4200;i++){const px=R()*w,py=R()*w,L=2+R()*4,a=-.35+R()*.3,b=R()*90+80|0;x.strokeStyle=`rgba(${b},${b},${b},.5)`;vstrokeWrap(x,w,w,px,py,px+Math.cos(a)*L,py+Math.sin(a)*L)}
    return vctex(vh2n(c,1.6),{rep:[6,4],color:false})})},
  // ③ 브러시드 골드 — 알베도+러프니스(G채널). 머티리얼 roughness=1로 두고 맵 값이 실제 러프니스(0.2~0.38)
  gold(){return vtcache('gold:256',()=>{const w=256,a=vcnv(w),r=vcnv(w),ax=a.getContext('2d'),rx=r.getContext('2d'),R=vrng(37);
    ax.fillStyle='#e8b64a';ax.fillRect(0,0,w,w);rx.fillStyle='rgb(74,74,74)';rx.fillRect(0,0,w,w);
    for(let y=0;y<w;y++){const k=R(),b=R();ax.fillStyle=k<.5?`rgba(255,240,190,${b*.12})`:`rgba(90,50,0,${b*.12})`;ax.fillRect(0,y,w,1);
      const rv=50+R()*48|0;rx.fillStyle=`rgba(${rv},${rv},${rv},.55)`;rx.fillRect(0,y,w,1)}
    for(let i=0;i<260;i++){const y=R()*w,L=20+R()*120,x0=R()*w;rx.fillStyle='rgba(120,120,120,.35)';rx.fillRect(x0,y,L,1);if(x0+L>w)rx.fillRect(x0-w,y,L,1)} // 긴 헤어라인
    return{map:vctex(a),roughnessMap:vctex(r,{color:false})}})},
  // ④ 크롬 스머지 러프니스 — 기본 0.06, 지문·얼룩 0.3까지
  chromeRough(){return vtcache('chrome.r:256',()=>{const w=256,c=vcnv(w),x=c.getContext('2d'),R=vrng(41);
    x.fillStyle='rgb(16,16,16)';x.fillRect(0,0,w,w);
    for(let i=0;i<34;i++){const px=R()*w,py=R()*w,rr=8+R()*34;for(const ox of[-w,0,w])for(const oy of[-w,0,w]){const g=x.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,rr);g.addColorStop(0,`rgba(80,80,80,${.25+R()*.35})`);g.addColorStop(1,'rgba(80,80,80,0)');x.fillStyle=g;x.fillRect(px+ox-rr,py+oy-rr,rr*2,rr*2)}}
    x.strokeStyle='rgba(70,70,70,.35)';x.lineWidth=1.2;for(let i=0;i<10;i++){const px=R()*w,py=R()*w;for(let k=0;k<7;k++){x.beginPath();x.ellipse(px,py,4+k*2.2,3+k*1.6,R()*3,0,Math.PI*1.6);x.stroke()}} // 지문
    return vctex(c,{color:false})})},
  // ⑤ 가죽 — 알베도+노멀. 권장 repeat(레일 둘레 기준) 24×2, normalScale 0.6
  _lh(){return vtcache('leather.h:256',()=>{const w=256,{F1,F2}=vworley(w,22,53),H=new Float32Array(w*w),R=vrng(59),hc=vcnv(w),hx=hc.getContext('2d'),hi=hx.createImageData(w,w);
    for(let i=0;i<w*w;i++){const v=Math.min(1,(F2[i]-F1[i])*4.2)*(1-F1[i]*.55)*(.9+R()*.1),k=i*4;H[i]=v;hi.data[k]=hi.data[k+1]=hi.data[k+2]=v*255;hi.data[k+3]=255}
    hx.putImageData(hi,0,0);return{H,n:vctex(vh2n(hc,3.2),{color:false})}})},
  leather(col='#5a0f1e'){return vtcache(`leather:${col}:256`,()=>{const w=256,{H,n}=VTF._lh(),a=vcnv(w),ax=a.getContext('2d'),ai=ax.createImageData(w,w),c=new THREE.Color(col),r=c.r*255,g=c.g*255,b=c.b*255;
    for(let i=0;i<w*w;i++){const s=.55+H[i]*.5,k=i*4;ai.data[k]=r*s;ai.data[k+1]=g*s;ai.data[k+2]=b*s;ai.data[k+3]=255}
    ax.putImageData(ai,0,0);return{map:vctex(a),normalMap:n}})}, // 노멀맵은 색과 무관 → 공유
  // ⑥ 월넛 결 — 512×256, 나이테 4줄(넓은 결 = 축소 시 모아레 없음). 긴 프레임은 repeat (길이/4)×1
  walnut(){return vtcache('walnut:512x256',()=>{const w=512,h=256,c=vcnv(w,h),x=c.getContext('2d'),R=vrng(67),img=x.createImageData(w,h),d=img.data,
    c0=[46,24,12],c1=[132,82,44],ph=[...Array(5)].map(()=>R()*6.28),WA=new Float32Array(w),WB=new Float32Array(w);
    for(let xx=0;xx<w;xx++){const u=xx/w*6.2832;WA[xx]=Math.sin(u*2+ph[0])*.07+Math.sin(u*7+ph[1])*.025+Math.sin(u+ph[2])*.14;WB[xx]=Math.sin(u*37+ph[3])*.04}
    for(let y=0;y<h;y++){const v=y/h*4;for(let xx=0;xx<w;xx++){const f=v+WA[xx]+Math.sin(y*.05+ph[4])*.04;let t=f-Math.floor(f); // 나이테 톱니
      t=1-Math.pow(t,3)*.85;t=Math.min(1,Math.max(0,t*.85+WB[xx]+.08));const k=(y*w+xx)*4;
      d[k]=c0[0]+(c1[0]-c0[0])*t;d[k+1]=c0[1]+(c1[1]-c0[1])*t;d[k+2]=c0[2]+(c1[2]-c0[2])*t;d[k+3]=255}}
    x.putImageData(img,0,0);x.fillStyle='rgba(20,8,2,.5)';for(let i=0;i<900;i++)x.fillRect(R()*w,R()*h,2+R()*6,1); // 도관
    return vctex(c,{rep:[1,1]})})},
  // ⑦ 카지노 카펫 — 256 타일링(버건디+골드 다이아+틸 꽃). 권장 repeat 바닥 크기/3
  carpet(){return vtcache('carpet:256',()=>{const w=256,c=vcnv(w),x=c.getContext('2d'),R=vrng(71);
    x.fillStyle='#3a0a16';x.fillRect(0,0,w,w);const q=w/2;
    for(const[cx,cy]of[[0,0],[q,q],[w,0],[0,w],[w,w]]){x.save();x.translate(cx,cy);x.rotate(Math.PI/4);x.strokeStyle='#c9952e';x.lineWidth=5;x.strokeRect(-46,-46,92,92);x.strokeStyle='#5a1a28';x.lineWidth=2;x.strokeRect(-34,-34,68,68);x.restore()}
    const flower=(cx,cy,col)=>{x.fillStyle=col;for(let k=0;k<8;k++){x.beginPath();x.ellipse(cx+Math.cos(k*.785)*11,cy+Math.sin(k*.785)*11,9,4,k*.785,0,7);x.fill()}x.fillStyle='#e8b64a';x.beginPath();x.arc(cx,cy,5,0,7);x.fill()};
    flower(q,0,'#167a7a');flower(0,q,'#167a7a');flower(w,q,'#167a7a');flower(q,w,'#167a7a');flower(q,q,'#8a2a4a');flower(0,0,'#8a2a4a');flower(w,0,'#8a2a4a');flower(0,w,'#8a2a4a');flower(w,w,'#8a2a4a');
    for(let i=0;i<6000;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.18)':'rgba(255,220,200,.05)';x.fillRect(R()*w,R()*w,1,1)} // 파일
    return vctex(c,{rep:[6,6]})})},
  // ⑧ 네온 간판 — 발광맵(emissiveMap)과 알베도 겸용. 글로우는 캔버스+블룸이 함께 만듦
  neon(text,col='#ff3df2',w=512,h=128){return vtcache(`neon:${text}:${col}:${w}x${h}`,()=>{const c=vcnv(w,h),x=c.getContext('2d');
    x.fillStyle='#050208';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=2;x.strokeRect(6,6,w-12,h-12);
    const fs=Math.min(h*.62,w*1.5/Math.max(3,text.length));x.font=`900 ${fs}px "Black Han Sans","Arial Black",sans-serif`;x.textAlign='center';x.textBaseline='middle';
    x.shadowColor=col;for(const[b,lw,st]of[[28,6,col],[14,4,col],[4,2,'#ffffff']]){x.shadowBlur=b;x.lineWidth=lw;x.strokeStyle=st;x.strokeText(text,w/2,h/2+fs*.04)}
    x.shadowBlur=0;x.fillStyle='rgba(255,255,255,.9)';x.globalAlpha=.25;x.fillText(text,w/2,h/2+fs*.04);x.globalAlpha=1;
    return vctex(c,{wrap:false})})},
  // 프레임 분산 예열: 텍스처 1장/아이들 프레임 → 로딩 중 끊김 0. done(ms) 콜백
  preloadIdle(done){const q=[()=>VTF.feltMap(),()=>VTF.feltNormal(),()=>VTF.gold(),()=>VTF.chromeRough(),()=>VTF.leather(),()=>VTF.leather('#141012'),()=>VTF.walnut(),()=>VTF.carpet(),()=>VTF.neon('JACKPOT','#ff3df2')],t=performance.now(),ric=window.requestIdleCallback||(f=>setTimeout(f,16));
    const step=()=>{const f=q.shift();if(!f)return done&&done(performance.now()-t);f();ric(step)};ric(step)},
  // 동기 예열(테스트용). 반환값 = 소요 ms
  preload(){const t=performance.now();VTF.feltMap();VTF.feltNormal();VTF.gold();VTF.chromeRough();VTF.leather();VTF.leather('#141012');VTF.walnut();VTF.carpet();VTF.neon('JACKPOT','#ff3df2');return performance.now()-t}
};

// ================= v11 · B. VPBR 프리셋 =================
// roughnessMap이 있으면 roughness=1 (맵 G채널이 실제 값). clearcoat 있는 것만 Physical(셰이더 비용↑)
const VPBR={
  gold:      {phys:0,color:0xffd27a,metalness:1,roughness:1,  tex:'gold',  envMapIntensity:1.25},
  roseGold:  {phys:0,color:0xf0a890,metalness:1,roughness:1.1,tex:'gold',  envMapIntensity:1.15},
  chrome:    {phys:0,color:0xf4f6fa,metalness:1,roughness:1,  tex:'chrome',envMapIntensity:1.4},
  blackLeather:{phys:1,color:0xffffff,metalness:0,roughness:.58,tex:'leatherBk',normalScale:.6,clearcoat:.35,clearcoatRoughness:.45,envMapIntensity:.8},
  redLeather:{phys:1,color:0xffffff,metalness:0,roughness:.55,tex:'leather',normalScale:.6,clearcoat:.4,clearcoatRoughness:.4,envMapIntensity:.85},
  felt:      {phys:0,color:0xffffff,metalness:0,roughness:.96,tex:'felt',normalScale:.35,envMapIntensity:.35},
  darkWood:  {phys:1,color:0xffffff,metalness:0,roughness:.42,tex:'walnut',clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:.9},
  neon:      {phys:0,color:0x000000,metalness:0,roughness:.4, emissive:0xff3df2,emissiveIntensity:1.8,envMapIntensity:0,toneMapped:false},
  glassChip: {phys:1,color:0xe0303f,metalness:0,roughness:.2, clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.0},
  carpet:    {phys:0,color:0xffffff,metalness:0,roughness:1,  tex:'carpet',envMapIntensity:.4},
};
const VMATC=new Map();
// vpbr('gold') / vpbr('neon',{emissive:0x00e5ff}) / vpbr('glassChip',{color:0x1f6fd6,map:faceTex})
// 같은 (이름+오버라이드) = 같은 머티리얼 → 드로우콜 병합·셰이더 재사용
function vpbr(name,ov={}){const key=name+'|'+Object.keys(ov).sort().map(k=>k+'='+(ov[k]&&ov[k].uuid||ov[k])).join(',');
  let m=VMATC.get(key);if(m)return m;const p=Object.assign({},VPBR[name],ov),o={color:p.color,metalness:p.metalness,roughness:p.roughness,envMapIntensity:p.envMapIntensity};
  if(p.tex==='gold'){const g=VTF.gold();o.map=g.map;o.roughnessMap=g.roughnessMap}
  else if(p.tex==='chrome')o.roughnessMap=VTF.chromeRough();
  else if(p.tex==='leather'||p.tex==='leatherBk'){const l=VTF.leather(p.tex==='leatherBk'?'#141012':'#5a0f1e');o.map=l.map;o.normalMap=l.normalMap}
  else if(p.tex==='felt'){o.map=VTF.feltMap();o.normalMap=VTF.feltNormal()}
  else if(p.tex==='walnut')o.map=VTF.walnut();else if(p.tex==='carpet')o.map=VTF.carpet();
  if(p.map)o.map=p.map;if(p.normalMap)o.normalMap=p.normalMap;
  if(o.normalMap)o.normalScale=new THREE.Vector2(p.normalScale||1,p.normalScale||1);
  if(p.emissive!=null){o.emissive=p.emissive;o.emissiveIntensity=p.emissiveIntensity||1;if(p.emissiveMap)o.emissiveMap=p.emissiveMap}
  if(p.phys){o.clearcoat=p.clearcoat||0;o.clearcoatRoughness=p.clearcoatRoughness||0}
  m=p.phys?new THREE.MeshPhysicalMaterial(o):new THREE.MeshStandardMaterial(o);if(p.toneMapped===false)m.toneMapped=false;
  if(VGFXQ()==='low'){m.normalMap=null;if(m.isMeshPhysicalMaterial){m.clearcoat=0}} // 저사양: 노멀·클리어코트 제거
  VMATC.set(key,m);return m}
// 저사양 판정 — 기존 GFX 전역과 연결 (없으면 'high')
function VGFXQ(){try{return typeof GFX==='string'?GFX:'high'}catch(e){return'high'}}

// ================= v11 · C. 스튜디오 환경맵 (RoomEnvironment 대체) =================
// 천장 소프트박스1 + 측면 스트립2(웜/쿨) + 마젠타·시안 림2 + 바닥 반사판. 결과 텍스처는 인게임·로비 공유
const VENV={rts:new WeakMap(), // 렌더러(GL 컨텍스트)별 캐시 — 로비가 별도 렌더러여도 안전
  build(R){const hit=VENV.rts.get(R);if(hit)return hit.texture;const s=new THREE.Scene(),box=new THREE.BoxGeometry(1,1,1),pl=new THREE.PlaneGeometry(1,1);
    const lum=(hex,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(hex).multiplyScalar(k),side:THREE.DoubleSide}); // k>1 = HDR 발광 (PMREM은 HalfFloat)
    const room=new THREE.Mesh(box,new THREE.MeshBasicMaterial({color:0x0c0a10,side:THREE.BackSide}));room.scale.set(24,14,24);room.position.y=3;s.add(room);
    const add=(m,sx,sy,x,y,z,rx=0,ry=0)=>{const o=new THREE.Mesh(pl,m);o.scale.set(sx,sy,1);o.position.set(x,y,z);o.rotation.set(rx,ry,0);s.add(o);return o};
    add(lum(0xffffff,1.9),9,6,0,9.8,0,Math.PI/2);          // 천장 소프트박스 (메인 하이라이트)
    add(lum(0xffe2b8,1.1),2,9,-11.5,4,0,0,Math.PI/2);       // 좌 웜 스트립
    add(lum(0xcfe0ff,1.0),2,9,11.5,4,0,0,-Math.PI/2);       // 우 쿨 스트립
    add(lum(0xff3df2,2.0),2.4,7,-9,3,-9,0,Math.PI/4);      // 마젠타 림 (뒤-좌 45°) — 정면 반사에 안 잡힘
    add(lum(0x00e5ff,2.0),2.4,7,9,3,-9,0,-Math.PI/4);      // 시안 림 (뒤-우 45°)
    add(lum(0x3a2a20,.35),20,20,0,-3.8,0,-Math.PI/2);        // 바닥 반사판 (따뜻한 바운스)
    const pm=new THREE.PMREMGenerator(R),rt=pm.fromScene(s,.035,.1,100);pm.dispose();VENV.rts.set(R,rt); // sigma .035 = 하이라이트 형태 유지+살짝 소프트
    s.traverse(o=>{if(o.material)o.material.dispose()});box.dispose();pl.dispose();return rt.texture},
  // 노출 권장값: 인게임 .95(펠트 녹색 보존·블룸 과포화 방지) / 로비 1.05(쇼룸 느낌)
  apply(R,scene,kind='game'){scene.environment=VENV.build(R);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=kind==='lobby'?1.08:1.0}
};

VTEXCFG.aniso=Math.min(8,R.capabilities.getMaxAnisotropy());
/* v10 · 시네마틱 톤: ACES 필름 톤맵 + 어두운 잉크 배경 + 따뜻한 키 / 차가운 필 / 마젠타 림 */
if(THREE.ACESFilmicToneMapping){R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0}
const scene=new THREE.Scene();scene.background=new THREE.Color(0x08060b);scene.fog=new THREE.Fog(0x08060b,17,34);
const cam=new THREE.PerspectiveCamera(40,1.5,.1,100);
scene.add(new THREE.HemisphereLight(0xffe8c2,0x1a0d10,.34));
const sun=new THREE.DirectionalLight(0xffe2b0,.98);sun.position.set(-6,12,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:1,far:32});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;scene.add(sun);
const rim=new THREE.DirectionalLight(0xff5f9a,.8);rim.position.set(2,5,-10);scene.add(rim);
const fillL=new THREE.DirectionalLight(0x8fb4ff,.42);fillL.position.set(8,6,-5);scene.add(fillL);
const lamp=new THREE.PointLight(0xffcf8a,.5,20);lamp.position.set(0,6.2,0);scene.add(lamp);
const RLL=new THREE.PointLight(0xffffff,0,13,2);RLL.position.set(0,1,0);scene.add(RLL); // v12 로그라이크 무기 플래시(처음부터 존재 → 셰이더 재컴파일 없음)
{ // 테이블 위 펜던트 램프 3개 + 빛 웅덩이
  for(const lx of[-3.6,0,3.6]){
    const sp=new THREE.SpotLight(0xffe0b0,.5,16,.85,.6,1);sp.position.set(lx,5.2,0);sp.target.position.set(lx,0,0);scene.add(sp);scene.add(sp.target);
  }
}
let GFX=(()=>{try{return localStorage.getItem('jpd3-gfx')||'high'}catch(e){return'high'}})();
{const es=new THREE.Scene();es.background=new THREE.Color(0x120804);const L=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
  L(0xffd9a0,2.2,0,10,0,7,7);L(0xff9a40,1,-12,4,0,5,2.5);L(0xff9a40,1,12,4,0,5,2.5);L(0xffe0b0,.7,0,4,12,8,2.5);L(0xd7263d,.8,0,3,-12,8,2);
  try{const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(es,.04).texture}catch(e){}}
/* v11 · 스튜디오 환경맵(소프트박스+웜/쿨 스트립+림) */try{VENV.apply(R,scene,'game')}catch(e){}
let composer=null,bloom=null;
try{if(THREE.EffectComposer&&THREE.UnrealBloomPass){composer=new THREE.EffectComposer(R,bloomTarget(R));composer.addPass(new THREE.RenderPass(scene,cam));bloom=new THREE.UnrealBloomPass(new THREE.Vector2(512,512),.5,.4,.93);composer.addPass(bloom)}}catch(e){composer=null}
function applyGfx(){R.setPixelRatio(GFX==='high'?Math.min(2,devicePixelRatio||1):1);if(composer)composer.setPixelRatio(R.getPixelRatio());const w=cv.clientWidth,h=cv.clientHeight;if(w&&h){R.setSize(w,h,false);if(composer)composer.setSize(w,h)}dust.visible=GFX==='high'}
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.1,envMapIntensity:.5},o));
const MAT={wood:M(0x6b3a22,{roughness:.75}),wood2:M(0x3b1f14,{roughness:.85}),track:M(0x2b1911,{roughness:.85}),gold:M(0xe9b949,{metalness:.85,roughness:.3}),
  red:M(0xd7263d,{roughness:.35}),green:M(0x2f8f3a),yellow:M(0xffd918,{roughness:.35}),cyan:M(0x6fe7ff,{roughness:.05,metalness:.3,flatShading:true,emissive:0x0a4a5a}),
  myth:M(0xb98bff,{emissive:0x6b2fb3,emissiveIntensity:.8,metalness:.6,roughness:.3}),mark:M(0xffe28a,{emissive:0xe9b949,emissiveIntensity:.9}),
  black:M(0x18181e,{roughness:.6}),white:M(0xf6ecd6),skin:M(0xf1c9a0),card:M(0xffffff,{emissive:0x444444}),
  hover:new THREE.MeshBasicMaterial({color:0xe9b949,transparent:true,opacity:.35,depthWrite:false}),
  bub:new THREE.MeshStandardMaterial({color:0x6fb4ff,transparent:true,opacity:.28,emissive:0x1a4fa0,depthWrite:false}),
  ice:new THREE.MeshStandardMaterial({color:0xbdf3ff,transparent:true,opacity:.45,emissive:0x3aa0c0,depthWrite:false}),
  barBg:new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.6,depthTest:false}),
  barG:new THREE.MeshBasicMaterial({color:0x5ee07a,depthTest:false}),barR:new THREE.MeshBasicMaterial({color:0xff5b5b,depthTest:false})};
for(const k of['wood','wood2','track','green','black','white','skin'])MAT[k].envMapIntensity=.25;MAT.red.envMapIntensity=.6;MAT.yellow.envMapIntensity=.6;MAT.gold.envMapIntensity=1.1;MAT.cyan.envMapIntensity=1.3;MAT.myth.envMapIntensity=1;
MAT.red=new THREE.MeshPhysicalMaterial({color:0xd7263d,roughness:.26,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.9});MAT.yellow=new THREE.MeshPhysicalMaterial({color:0xffd23a,roughness:.32,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:.8});
MAT.gold.roughness=1;MAT.gold.metalness=1;MAT.gold.envMapIntensity=.8;MAT.gold.color.set(0xffc46a);
try{const g=VTF.gold();MAT.gold.map=g.map;MAT.gold.roughnessMap=g.roughnessMap;MAT.gold.needsUpdate=true}catch(e){}MAT.cyan.envMapIntensity=1;MAT.cyan.emissive.set(0x06303a);
const MAT_EYE=new THREE.MeshPhysicalMaterial({color:0xe8e2d6,roughness:.2,clearcoat:.8,envMapIntensity:.3}),EYE_G=new THREE.SphereGeometry(1,14,10);
const LV_COL=[0xcd7f32,0xd9d9e6,0xffd23f,0xe0115f,0x9ff0ff],LV_MAT=LV_COL.map(c=>new THREE.MeshPhysicalMaterial({color:c,metalness:.7,roughness:.18,clearcoat:1,emissive:c,emissiveIntensity:.15,envMapIntensity:.9}));
const PED=new THREE.LatheGeometry([[0,0],[.45,0],[.45,.06],[.41,.08],[.41,.12],[.35,.14],[.31,.2],[.31,.24],[.37,.26],[.37,.3],[.22,.32],[.15,.36],[.12,.58],[.17,.62],[.21,.66],[0,.66]].map(q=>new THREE.Vector2(q[0],q[1])),40),TRIM1=new THREE.TorusGeometry(.43,.018,8,48),TRIM2=new THREE.TorusGeometry(.37,.016,8,48),GEM=new THREE.OctahedronGeometry(.042);
const add=(geo,mat,x=0,y=0,z=0,p=scene)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const wx=c=>c-5.5,wz=r=>r-3.5;let FELT=null;
{const t=document.createElement('canvas');t.width=1200;t.height=800;
  const tex=new THREE.CanvasTexture(t);FELT={c:t,tex};paintFelt('green');tex.anisotropy=4;const felt=add(new THREE.PlaneGeometry(12,8),new THREE.MeshStandardMaterial({map:tex,roughness:.95,normalMap:VTF.feltNormal(),normalScale:new THREE.Vector2(.10,.10),roughness:.95,envMapIntensity:.18,color:0x9a9a9a}));felt.rotation.x=-Math.PI/2;felt.castShadow=false;
  try{buildTableFrame(scene)}catch(e){}
  add(new THREE.BoxGeometry(13.6,.04,.08),MAT.gold,0,.28,-4.02);add(new THREE.BoxGeometry(13.6,.04,.08),MAT.gold,0,.28,4.02);
  const cp=document.createElement('canvas');cp.width=cp.height=256;const y=cp.getContext('2d');y.fillStyle='#150a0f';y.fillRect(0,0,256,256);y.lineWidth=2;
  for(const[a,b]of[[0,0],[128,128],[256,0],[0,256],[256,256]]){y.beginPath();y.moveTo(a,b-52);y.lineTo(a+52,b);y.lineTo(a,b+52);y.lineTo(a-52,b);y.closePath();y.fillStyle='#1a0e14';y.fill();y.strokeStyle='rgba(160,122,46,.35)';y.stroke();y.fillStyle='rgba(233,185,73,.12)';y.beginPath();y.arc(a,b,4,0,7);y.fill()}
  y.fillStyle='rgba(233,185,73,.10)';for(const[a,b]of[[128,0],[0,128],[256,128],[128,256]]){y.beginPath();y.arc(a,b,7,0,7);y.fill()}
  const ct=new THREE.CanvasTexture(cp);ct.wrapS=ct.wrapT=THREE.RepeatWrapping;ct.repeat.set(22,22);ct.anisotropy=4;const fl=add(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({map:ct,roughness:1,envMapIntensity:.06,color:0xb8a898}),0,-.62,0);fl.rotation.x=-Math.PI/2}
{const pts=[],ax=6.35,az=4.35,cr=.55;const corner=(cx,cz,a0)=>{for(let i=0;i<=12;i++){const a=a0+i/12*Math.PI/2;pts.push(new THREE.Vector3(cx+Math.cos(a)*cr,0,cz+Math.sin(a)*cr))}};
  corner(ax-cr,az-cr,0);corner(-ax+cr,az-cr,Math.PI/2);corner(-ax+cr,-az+cr,Math.PI);corner(ax-cr,-az+cr,Math.PI*1.5);
  const cv_=new THREE.CatmullRomCurve3(pts,true,'centripetal');const leather=(()=>{try{const m=vpbr('redLeather',{color:0x3d0c16});m.normalMap.repeat.set(10,2);m.normalScale.set(.16,.16);m.clearcoatRoughness=.42;return m}catch(e){return new THREE.MeshPhysicalMaterial({color:0x2e0810,roughness:.5,clearcoat:.5,clearcoatRoughness:.35,envMapIntensity:.4})}})();
  const rail=new THREE.Mesh(new THREE.TubeGeometry(cv_,240,.34,18,true),leather);rail.position.y=.5;rail.castShadow=rail.receiveShadow=true;scene.add(rail);
  const pts2=pts.map(v=>new THREE.Vector3(v.x*.955,0,v.z*.935)),tr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2,true,'centripetal'),240,.035,8,true),MAT.gold);tr.position.y=.3;scene.add(tr)}
// v10 · 테이블 소품 (레일 위 · 플레이 영역 밖)
{const CC=[0xd7263d,0x2f6fdf,0x1c7a58,0xe8b84a,0x8a2be2,0xc9c2b4];
  const chipM=c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.42,metalness:.05,clearcoat:.5,clearcoatRoughness:.3,envMapIntensity:.7});
  const stack=(x,z,n,ci,sc=1)=>{const g=new THREE.Group();for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.18*sc,.18*sc,.055,18),chipM(CC[(ci+i)%CC.length]));m.position.y=.4+i*.058;m.castShadow=true;g.add(m)}g.position.set(x,0,z);scene.add(g);return g};
  stack(-6.05,-4.02,6,0);stack(-5.62,-4.08,3,2);stack(6.02,4.02,7,1);stack(5.6,4.06,4,3);stack(-6.1,4.0,4,4);stack(6.06,-4.0,3,5);
  const shoe=new THREE.Mesh(new THREE.BoxGeometry(.66,.34,.46),new THREE.MeshStandardMaterial({color:0x191920,roughness:.45,metalness:.25,envMapIntensity:.6}));
  shoe.position.set(6.02,.46,.6);shoe.rotation.y=-.5;shoe.castShadow=true;scene.add(shoe);
  for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.3,.008,.2),MAT.white);c.position.set(5.98,.66+i*.014,.55);c.rotation.y=-.5;scene.add(c)}
  const tray=new THREE.Mesh(new THREE.BoxGeometry(.9,.07,.6),new THREE.MeshStandardMaterial({color:0x3a1f16,roughness:.6}));tray.position.set(-6.0,.45,.8);tray.rotation.y=.4;scene.add(tray);
}
// v13 · A-8 마퀴 전구 112개 → InstancedMesh 1드로우 (위치·초기화는 bulbInit, 색은 bulbs()에서 setColorAt)
const BULB_N=112,BULB_POS=[];let BULBS_IM=null,BULB_C_ON=null,BULB_C_OFF=null,BULB_C_RED=null;
{for(let x=-6.4;x<=6.41;x+=.4){BULB_POS.push([x,-.2,-4.73]);BULB_POS.push([-x,-.2,4.73])}for(let z=-4.4;z<=4.41;z+=.4){BULB_POS.push([6.73,-.2,z]);BULB_POS.push([-6.73,-.2,-z])}}
const dust=(()=>{const n=260,g=new THREE.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*15;p[i*3+1]=.5+Math.random()*6;p[i*3+2]=(Math.random()-.5)*10}
  g.setAttribute('position',new THREE.BufferAttribute(p,3));const pt=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd9a0,size:.05,transparent:true,opacity:.45,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(pt);return pt})();
const mapG=new THREE.Group();scene.add(mapG);
const CHEV=new THREE.ShapeGeometry(new THREE.Shape([[-.15,-.07],[0,.07],[.15,-.07],[.15,.01],[0,.15],[-.15,.01]].map(q=>new THREE.Vector2(q[0],q[1])))),CHEVM=new THREE.MeshBasicMaterial({color:0xe9b949,transparent:true,opacity:.45,depthWrite:false});
var FELTKEY='green';
function paintFelt(k){if(!FELT)return;FELTKEY=k;const F=FELTS[k]||FELTS.green;
  try{paintFeltV11(FELT.c,{col:F.c[0],logo:'JACKPOT',path:PATH&&PATH.size?[...PATH].map(t=>t.split(',').map(Number)):null});FELT.tex.needsUpdate=true}
  catch(e){/* 실패 시 기존 그리기로 폴백 */const x=FELT.c.getContext('2d'),gr=x.createRadialGradient(600,380,60,600,400,760);gr.addColorStop(0,F.c[0]);gr.addColorStop(1,F.c[1]);x.fillStyle=gr;x.fillRect(0,0,1200,800);FELT.tex.needsUpdate=true}}
let MAP=MAPS[0],PTS=[],PATH=new Set();
function setMap(i){MAP=typeof i==='object'?i:MAPS[i];const wp=MAP.wp;PTS=wp.map(([c,r])=>[wx(c),wz(r)]);PATH=new Set();
  for(let k=0;k<wp.length-1;k++){let[a,b]=wp[k];const[c,d]=wp[k+1],sx=Math.sign(c-a),sy=Math.sign(d-b);while(a!==c||b!==d){if(a>=0&&a<COLS&&b>=0&&b<ROWS)PATH.add(a+','+b);a+=sx;b+=sy}if(c>=0&&c<COLS&&d>=0&&d<ROWS)PATH.add(c+','+d)}
  while(mapG.children.length)mapG.remove(mapG.children[0]);
  for(let k=0;k<PTS.length-1;k++){const[a,b]=PTS[k],[c,d]=PTS[k+1],L=Math.hypot(c-a,d-b),vert=a===c;const sx=vert?.9:L+.9,sz=vert?L+.9:.9;
    add(new THREE.BoxGeometry(sx,.05,sz),MAT.gold,(a+c)/2,.02,(b+d)/2,mapG).castShadow=false;add(new THREE.BoxGeometry(sx-.1,.07,sz-.1),MAT.track,(a+c)/2,.04,(b+d)/2,mapG).castShadow=false}
  for(let k=0;k<PTS.length-1;k++){const[a,b]=PTS[k],[c,d]=PTS[k+1],L=Math.hypot(c-a,d-b),dx=(c-a)/L,dz=(d-b)/L;for(let q=.5;q<L;q+=1){const px=a+dx*q,pz=b+dz*q;if(Math.abs(px)>5.9||Math.abs(pz)>3.9)continue;
    const gq=new THREE.Group(),m=new THREE.Mesh(CHEV,CHEVM);m.rotation.x=-Math.PI/2;gq.add(m);gq.rotation.y=Math.atan2(-dx,-dz);gq.position.set(px,.085,pz);mapG.add(gq)}}
  const inB=(x,z)=>Math.abs(x)<6&&Math.abs(z)<4;
  const disc=(p,q,col)=>{let[x,z]=p;if(!inB(x,z)){const dx=q[0]-x,dz=q[1]-z,L=Math.hypot(dx,dz);x+=dx/L*.8;z+=dz/L*.8}add(new THREE.CylinderGeometry(.35,.35,.1,24),M(col,{emissive:col,emissiveIntensity:.6}),x,.07,z,mapG)};
  disc(PTS[0],PTS[1],0x5ee07a);disc(PTS[PTS.length-1],PTS[PTS.length-2],0xff4d5e)
  try{paintFelt(FELTKEY)}catch(e){}
  try{if(window.__v11inlay){scene.remove(window.__v11inlay)}window.__v11inlay=buildTrackInlay(scene,PTS.map(p=>({x:p[0],z:p[1]})),{y:.058,width:.22})}catch(e){}
}
const hov=add(new THREE.PlaneGeometry(.96,.96),MAT.hover,0,.09,0);hov.rotation.x=-Math.PI/2;hov.visible=false;hov.castShadow=hov.receiveShadow=false;
const rng=add(new THREE.RingGeometry(.97,1,72),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}),0,.1,0);rng.rotation.x=-Math.PI/2;rng.visible=false;rng.castShadow=false;

function stick(a,b,r,mat,p){const v=new THREE.Vector3().subVectors(b,a),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,v.length(),8),mat);m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize());m.castShadow=true;p.add(m)}
const SEVEN=(()=>{const s=new THREE.Shape();[[-.24,.3],[.24,.3],[.24,.2],[0,-.3],[-.13,-.3],[.1,.2],[-.24,.2]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});g.center();return g})();
const BELL=new THREE.LatheGeometry([[0,.24],[.05,.24],[.09,.2],[.12,.06],[.14,-.06],[.2,-.13],[.21,-.17],[0,-.17]].map(p=>new THREE.Vector2(p[0],p[1])),28);
function symMesh(t){const g=new THREE.Group();
  if(t==='cherry'){const s=new THREE.SphereGeometry(.14,20,14);add(s,MAT.red,-.11,-.05,0,g);add(s,MAT.red,.12,-.08,.04,g);const top=new THREE.Vector3(.02,.28,0);
    stick(new THREE.Vector3(-.11,.07,0),top,.018,MAT.green,g);stick(new THREE.Vector3(.12,.04,.04),top,.018,MAT.green,g);const lf=add(new THREE.SphereGeometry(.08,12,8),MAT.green,.12,.28,0,g);lf.scale.set(1.4,.4,.7)}
  else if(t==='lemon'){const m=add(new THREE.SphereGeometry(.18,24,16),MAT.yellow,0,0,0,g);m.scale.set(1.4,1,1);add(new THREE.SphereGeometry(.05,10,8),MAT.yellow,.26,0,0,g);add(new THREE.SphereGeometry(.05,10,8),MAT.yellow,-.26,0,0,g)}
  else if(t==='bell'){add(BELL,MAT.gold,0,0,0,g).material.side=THREE.DoubleSide;add(new THREE.SphereGeometry(.05,10,8),MAT.wood2,0,-.19,0,g);add(new THREE.TorusGeometry(.04,.015,8,16),MAT.gold,0,.27,0,g)}
  else if(t==='dia'){const m=add(new THREE.OctahedronGeometry(.22),MAT.cyan,0,0,0,g);m.scale.y=1.3}
  else if(t==='cannon'){const b=add(new THREE.CylinderGeometry(.09,.14,.55,16),MAT.gold,0,-.05,0,g);b.rotation.z=Math.PI/2;const s=add(SEVEN,MAT.red,0,.24,0,g);s.scale.setScalar(.7)}
  else if(t==='storm'){const a=symMesh('cherry');a.position.set(-.13,0,0);a.scale.setScalar(.85);g.add(a);const b=symMesh('lemon');b.position.set(.16,.06,0);b.scale.setScalar(.75);g.add(b)}
  else if(t==='crystal'){g.add(symMesh('bell'));const d=symMesh('dia');d.scale.setScalar(.6);d.position.y=.45;g.add(d)}
  else{add(SEVEN,MAT.red,0,0,.02,g);const bp=add(SEVEN,MAT.gold,0,-.005,-.03,g);bp.scale.set(1.14,1.1,.6)}
  return g}
const GEO={base:new THREE.CylinderGeometry(.36,.42,.26,28),ring:new THREE.TorusGeometry(.38,.03,8,40),post:new THREE.CylinderGeometry(.1,.15,.32,16),pip:new THREE.SphereGeometry(.045,10,8),orb:new THREE.SphereGeometry(.07,14,10),
  halo:new THREE.TorusGeometry(.42,.02,8,48),mark:new THREE.ConeGeometry(.09,.2,12),shot:new THREE.SphereGeometry(.08,12,8),big:new THREE.SphereGeometry(.14,14,10),card:new THREE.BoxGeometry(.16,.02,.22),
  part:new THREE.BoxGeometry(.07,.07,.07),bar:new THREE.PlaneGeometry(1,.07),bub:new THREE.SphereGeometry(1,24,16),crown:new THREE.CylinderGeometry(.22,.28,.2,8,1,true),chips:{}};
const colMat={};const CM=c=>colMat[c]||(colMat[c]=M(c,{emissive:c,emissiveIntensity:.6}));
function buildTower(t){if(t.g)scene.remove(t.g);const g=new THREE.Group();g.position.set(t.x,0,t.z);const myth=TYPES[t.t].myth;
  add(PED,myth?MAT.wood2:BASEMAT,0,0,0,g);const trim=myth?MAT.myth:MAT.gold;for(const[gg,y]of[[TRIM1,.07],[TRIM2,.28]]){const r_=add(gg,trim,0,y,0,g);r_.rotation.x=Math.PI/2;r_.castShadow=false}
  if(!myth)for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/2,gm=add(GEM,i<t.l?LV_MAT[t.l-1]:MAT.wood2,Math.cos(a)*.385,.13,Math.sin(a)*.385,g);gm.scale.set(1,1.4,1)}
  add(new THREE.CylinderGeometry(.21,.21,.02,32),trim,0,.67,0,g);
  const s=symMesh(t.t);s.position.y=.94;t.bs=myth?1.25:1+.1*(t.l-1);s.scale.setScalar(t.bs);g.add(s);t.sym=s;
  if(t.l>=5||myth){const h=add(GEO.halo,myth?MAT.myth:LV_MAT[4],0,1.32,0,g);h.rotation.x=Math.PI/2;t.halo=h}else t.halo=null;
  if(!myth&&t.l>=3&&t.path==null){const mk=add(GEO.mark,MAT.mark,0,1.62,0,g);mk.rotation.x=Math.PI;t.mark=mk}else t.mark=null;
  t.orbs=t.gear.map(k=>add(GEO.orb,CM(GEAR[k].col),0,.9,0,g));
  t.g=g;g.userData.tw=t;scene.add(g);disc('t:'+t.t)}
// v13 · A-5 딜러 4종 멀티파츠 + 피벗 리그 (v10 잔재 청산) — 정면은 로컬 +Z
function buildHero(){const h=S.hero,D=DEALERS[h.dealer]||DEALERS.classic;if(h.g)scene.remove(h.g);
  const g=new THREE.Group(),coat=OUTMAT,skin=tmat('heroSkin',()=>M(0xf1c9a0,{roughness:.6,metalness:0,envMapIntensity:.4})),shirt=MAT.white,black=MAT.black;
  const hm=tmat('heroHat:'+h.dealer,()=>M(D.hat,{roughness:.45,metalness:.1,envMapIntensity:.5})),bm=tmat('heroBand:'+h.dealer,()=>M(D.band,{roughness:.28,metalness:.7,emissive:D.band,emissiveIntensity:.25,envMapIntensity:.9}));
  // 0) 받침
  add(new THREE.CylinderGeometry(.3,.34,.12,24),MAT.gold,0,.06,0,g);
  // 1) hips → torso 피벗
  const hips=new THREE.Group();hips.position.y=.12;g.add(hips);
  const torso=new THREE.Group();hips.add(torso);
  add(new THREE.CylinderGeometry(.17,.21,.42,20),coat,0,.24,0,torso);        // 코트 몸통
  add(new THREE.CylinderGeometry(.21,.26,.16,20,1,true),coat,0,.02,0,torso);  // 코트 자락
  add(new THREE.BoxGeometry(.12,.26,.05),shirt,0,.27,.165,torso);             // 셔츠
  add(new THREE.BoxGeometry(.13,.045,.04),bm,0,.40,.19,torso);                // 보타이
  for(let i=0;i<2;i++)add(new THREE.SphereGeometry(.016,8,6),MAT.gold,0,.31-i*.08,.195,torso); // 단추 2
  // 2) head 피벗
  const head=new THREE.Group();head.position.y=.50;torso.add(head);
  add(new THREE.CylinderGeometry(.06,.07,.06,14),skin,0,-.01,0,head);         // 목
  add(new THREE.SphereGeometry(.14,20,14),skin,0,.12,.01,head);               // 머리
  add(new THREE.SphereGeometry(.028,10,8),skin,0,.11,.15,head);               // 코
  for(const sd of[-1,1]){add(new THREE.SphereGeometry(.022,10,8),black,sd*.055,.15,.125,head);add(new THREE.BoxGeometry(.05,.012,.01),black,sd*.055,.195,.122,head).rotation.z=-sd*.15}
  add(new THREE.TorusGeometry(.038,.008,6,14,Math.PI),black,0,.075,.125,head).rotation.z=Math.PI; // 콧수염
  // 3) hat 피벗 (딜러별)
  const hat=new THREE.Group();hat.position.y=.235;head.add(hat);
  if(h.dealer==='roulette'){add(new THREE.TorusGeometry(.16,.035,10,26),bm,0,0,0,hat).rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.2,.2,.04,24),hm,0,.02,0,hat)}
  else if(h.dealer==='poker'){add(new THREE.BoxGeometry(.32,.03,.24),hm,0,0,.08,hat);add(new THREE.CylinderGeometry(.14,.14,.11,18),hm,0,.07,0,hat);add(new THREE.CylinderGeometry(.145,.145,.04,18),bm,0,.03,0,hat)}
  else if(h.dealer==='magician'){add(new THREE.CylinderGeometry(.26,.26,.02,24),hm,0,0,0,hat);add(new THREE.CylinderGeometry(.135,.15,.40,20),hm,0,.2,0,hat);add(new THREE.CylinderGeometry(.15,.15,.045,20),bm,0,.06,0,hat)}
  else{add(new THREE.CylinderGeometry(.24,.24,.02,24),hm,0,0,0,hat);add(new THREE.CylinderGeometry(.13,.14,.26,20),hm,0,.13,0,hat);add(new THREE.CylinderGeometry(.14,.14,.05,20),bm,0,.05,0,hat)}
  // 4) 팔 피벗 2 (어깨) — 오른팔은 카드 부채
  const armR=new THREE.Group();armR.position.set(.20,.42,0);torso.add(armR);
  add(new THREE.CylinderGeometry(.045,.052,.28,12),coat,0,-.13,.02,armR).rotation.z=-.22;
  add(new THREE.SphereGeometry(.055,14,10),shirt,0,-.28,.05,armR);
  const armL=new THREE.Group();armL.position.set(-.20,.42,0);torso.add(armL);
  add(new THREE.CylinderGeometry(.045,.052,.28,12),coat,0,-.13,.02,armL).rotation.z=.22;
  add(new THREE.SphereGeometry(.055,14,10),shirt,0,-.28,.05,armL);
  const cards=new THREE.Group();cards.position.set(0,-.3,.1);armR.add(cards);
  for(let i=0;i<3;i++){const c=add(new THREE.BoxGeometry(.085,.13,.006),MAT.card,0,0,0,cards);c.rotation.set(-.25,0,-.35+i*.32)}
  // 5) 배치·등록
  g.position.set(h.x,0,h.z);g.userData.hero=true;h.g=g;h.rig={hips,torso,head,hat,armR,armL,cards,baseY:hips.position.y};scene.add(g)}
// 딜러 절차 모션 — 숨쉬기·둘러보기·카드 투척(anticipation)·잭팟 모자 들기. 새 객체 0
function heroAnim(now,dt,h){if(!h)return;const r=h.rig;if(!r)return;
  r.hips.position.y=r.baseY+Math.sin(now*2.2)*.012;
  r.head.rotation.y=Math.sin(now*.7)*.12;r.head.rotation.z=Math.sin(now*1.1)*.03;
  h.atk=Math.max(0,(h.atk||0)-dt);const ka=1-h.atk/.22;
  if(h.atk>0){r.armR.rotation.x=-Math.sin(ka*Math.PI)*1.35;r.armR.rotation.z=-.15;r.torso.rotation.x=Math.sin(ka*Math.PI)*.08}
  else{r.armR.rotation.x=-.15+Math.sin(now*2.2)*.04;r.armR.rotation.z=0;r.torso.rotation.x=0}
  r.armL.rotation.x=.1+Math.sin(now*2.2+1)*.04;
  h.tip=Math.max(0,(h.tip||0)-dt);
  r.hat.rotation.x=h.tip>0?-.32*Math.sin(Math.min(1,1-h.tip/.7)*Math.PI):0}
const DENOM={norm:'5',fast:'10',tank:'25',shield:'50',split:'100',mini:'1',gold:'500',boss:'1K',raid:'MAX'},SUIT={norm:'♠',fast:'♦',tank:'♣',shield:'♥',split:'♠',mini:'♦',gold:'★',boss:'★',raid:'★'};
function faceTex(k){const K=KINDS[k],c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),SK_=(k==='boss'||k==='raid'||k==='gold')?null:chipSkin(),ins=SK_?SK_.dash:'#f6ecd6',mid=SK_?SK_.c:K.c;
  x.fillStyle=K.rim;x.beginPath();x.arc(128,128,128,0,7);x.fill();
  x.save();x.translate(128,128);for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.fillStyle=ins;x.beginPath();x.moveTo(-13,-127);x.lineTo(13,-127);x.lineTo(9,-102);x.lineTo(-9,-102);x.closePath();x.fill()}x.restore();
  x.strokeStyle=ins;x.globalAlpha=.85;x.lineWidth=3;x.setLineDash([5,7]);x.beginPath();x.arc(128,128,94,0,7);x.stroke();x.setLineDash([]);x.globalAlpha=1;
  const g=x.createRadialGradient(100,96,8,128,128,88);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.35,mid);g.addColorStop(1,mid);x.fillStyle=g;x.beginPath();x.arc(128,128,86,0,7);x.fill();
  x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.stroke();
  const dark=SK_?SK_.eye:(k==='tank'?'#f6ecd6':'#2b160e');x.fillStyle=dark;x.textAlign='center';x.textBaseline='middle';
  x.font='400 '+(DENOM[k].length>2?54:70)+'px "Black Han Sans",sans-serif';x.fillText(DENOM[k],128,138);x.font='30px serif';x.globalAlpha=.8;x.fillText(SUIT[k],128,78);x.fillText(SUIT[k],128,196);x.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function sideTex(k){const K=KINDS[k],c=document.createElement('canvas');c.width=256;c.height=16;const x=c.getContext('2d');x.fillStyle=K.rim;x.fillRect(0,0,256,16);x.fillStyle=k==='gold'||k==='boss'||k==='raid'?'#fff3c4':'#f6ecd6';for(let i=0;i<8;i++)x.fillRect(i*32+9,0,14,16);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,256,2);x.fillRect(0,14,256,2);return new THREE.CanvasTexture(c)}
const chipMat={};function CHIP(k){if(!chipMat[k]){const K=KINDS[k],mt=k==='gold'||k==='boss',side=new THREE.MeshPhysicalMaterial({map:sideTex(k),roughness:.36,metalness:mt?.5:.05,clearcoat:.4,clearcoatRoughness:.3,envMapIntensity:.4}),top=new THREE.MeshPhysicalMaterial({map:faceTex(k),color:0xc9bfac,roughness:.5,metalness:mt?.35:0,clearcoat:.3,clearcoatRoughness:.3,envMapIntensity:.3});chipMat[k]=[side,top,side]}return chipMat[k]}

// ================= 상태 =================
let S=null,started=false,AUTO=false,SCR='lobby',MHL=-1;
const camS={th:0,ph:.80,r:11.9,tth:0,tph:.80,tr:11.9};
const ch=k=>!!S&&S.charms.includes(k);
const has=(t,k)=>t.gear.includes(k);
const slots=t=>TYPES[t.t].myth||t.l>=4?2:1;
const occupied=(c,r)=>S.towers.some(t=>t.c===c&&t.r===r)||(S.hero&&S.hero.c===c&&S.hero.r===r);
function clearScene(){if(!S)return;for(const t of S.towers)scene.remove(t.g);for(const e of S.enemies){scene.remove(e.g);scene.remove(e.bar)}for(const s of S.shots)shotRelease(s.m);
  for(const f of S.fx){scene.remove(f.m);if(f.own){f.m.material.dispose();f.m.geometry.dispose()}}if(S.hero&&S.hero.g)scene.remove(S.hero.g);$('fl').innerHTML='';try{if(DECAL&&DECAL.inited)for(const d of DECAL.pool){d.t=-1;d.m.visible=false}}catch(_e){}}
function newRun(mode,mapIdx){clearScene();const daily=mode==='daily',raid=mode==='raid';if(daily)mapIdx=dailyMap;if(raid)mapIdx=raidMap;if(mode==='mut')mapIdx=mutMap;
  const seed=daily?hashStr('jpd-'+today):raid?hashStr('raid-'+weekId):(Math.random()*4294967296)>>>0;
  RS=mulberry(seed^0x51);RC=mulberry(seed^0xC4);RL=mulberry(seed^0x77);
  setMap(mapIdx);
  S={mode,daily,raid,mut:mode==='mut'?MUT.id:null,raidT:120,raidDmg:0,mt:1,stats:{kills:0,jackpots:0,megas:0,mythics:0,maxCombo:0},mapIdx,seed,coins:(raid?250:70)+(perk('coin')?30:0)+permLv('coin')*5,life:20+(perk('life')?5:0),wave:0,score:0,leaks:0,cleared:false,runStars:0,towers:[],enemies:[],shots:[],fx:[],fl:[],inv:[],ginv:[],sel:null,pick:null,
    slot:'idle',reels:['seven','bell','cherry'],hold:[false,false,false],canHold:false,tokens:2,maxTok:5,
    q:[],qt:0,on:false,paused:false,speed:1,over:false,hover:null,shake:0,mega:0,ev:null,rule:null,freeze:0,
    up:{luck:0,power:0,disc:0,vault:0},ticket:false,combo:0,comboT:0,hitstop:0,bulbFlash:0,lastLife:0,charms:[],syn:{},pendingAtk:[],hero:null,cds:[0,0,0],fever:{m:0,t:0,ready:false},mythRdy:[],
    rl:{flame:0,chain:0,laser:0,crit:0,power:0,rapid:0},rlT:{flame:0,chain:0,laser:0},rlPick:false,rlOpts:[],rlBuild:[],banked:false,bankedN:0};
  S.stake=(mode==='normal'&&typeof mapIdx!=='object')?Math.min(8,startStake):0;if(S.stake>=2)S.coins-=20;if(S.stake>=7)S.life=10;S.t0=performance.now();S.picks={};if(S.mut==='rich')S.coins+=100;if(S.mut==='glass')S.life=10;
  $('rl').hidden=true;
  let hc=null;for(let d=0;d<8&&!hc;d++)for(let r=0;r<ROWS&&!hc;r++)for(let c=0;c<COLS&&!hc;c++)if(Math.abs(c-5.5)+Math.abs(r-3.5)<=d+1&&!PATH.has(c+','+r))hc={c,r};
  S.hero={c:hc.c,r:hc.r,x:wx(hc.c),z:wz(hc.r),lv:perk('hero')?3:1,xp:0,cd:0,ang:0,g:null,dealer:P.sel.dealer};buildHero();
  if(perk('gear'))S.ginv.push(pick(GK,RL));estStart();
  AU.setLevel(0);started=true;$('over').hidden=true;document.body.classList.remove('fever');showScreen('game');stage.classList.remove('menu');$('pz').hidden=true;$('pauseB').textContent='일시정지';$('speedB').textContent='속도 1배';
  $('marq').textContent='SPIN TO WIN';$('modeL').textContent=raid?`주간 레이드 · ${raidBoss} · ${MAP.n}`:mode==='mut'?`주간 변형 · ${MUT.n} · ${MAP.n}`:daily?`오늘의 도전 · ${today} · ${MAP.n}${dailyBuffs().length?' · 영지 버프 적용':''}`:`${MAP.n} · 목표 ${MAP.goal}웨이브${MAP.custom?' (커스텀)':''}`;
  recalcSyn();ui();invUI();infoUI();slotUI();heroUI();
  toast(DEALERS[S.hero.dealer].line);if(daily)mission('daily');disc('d:'+S.hero.dealer);if(TS>=0)endTut(false);if(!P.tutDone&&(mode==='stage'||mode==='normal'&&typeof mapIdx!=='object'))startTut();
  if(raid){S.on=true;spawn('raid');AU.setLevel(2);stamp('RAID!','wave');ui()}else if(perk('charm'))setTimeout(()=>offerCharm(),400);mpPresence(true);feverUI();S.coin0=S.coins}

// ================= UI =================
function toast(m){const t=SCR==='lobby'?$('ltoast'):$('toast'),o=t.id==='toast'?$('ltoast'):$('toast');o.classList.remove('on');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)}
function ui(){if(!S)return;if(S.life<S.lastLife)pop('sLife','hurt');S.lastLife=S.life;stage.classList.toggle('boss',!!(S.rule&&S.on));$('sCoin').textContent=S.coins;$('sLife').textContent=S.raid?'∞':S.life;$('sWave').textContent=S.raid?Math.max(0,Math.ceil(S.raidT))+'초':S.stg?dw(S.wave)+'/'+S.stg.goal:S.cleared?S.wave+' (무한)':S.wave+'/'+MAP.goal;$('sChip').textContent=P.chips;$('sScore').textContent=S.score;$('sBest').textContent=Math.max(P.best,S.score);
  $('waveB').disabled=S.on||S.over||!started;$('shopB').disabled=S.on||S.over||!started||!unl('shop');
  $('shopB').classList.toggle('glow',!S.on&&S.wave>0&&!S.over&&unl('shop'));ecoKey='';$('waveB').classList.toggle('bossnext',!S.on&&!S.over&&!S.raid&&bossW(S.wave+1));
  $('waveB').textContent=S.raid?L('레이드 진행 중','Raid in progress'):S.on?L(`웨이브 ${dw(S.wave)} 진행 중`,`Wave ${dw(S.wave)} running`):L(`웨이브 ${dw(S.wave+1)} 시작${bossW(S.wave+1)?' · 보스':''}`,`Start wave ${dw(S.wave+1)}${bossW(S.wave+1)?' · boss':''}`);
  $('ruleB').hidden=!(S.rule&&S.on);$('ruleB').textContent=S.rule?`보스 규칙 · ${RULES[S.rule].n}: ${RULES[S.rule].d}`:'';
  $('evB').hidden=!((S.ev||S.raid)&&S.on);$('evB').textContent=S.raid?raidText():S.ev?EVENTS[S.ev]:'';
  slotUI();applyLocks();mpPresence()}
function spinCost(){let c=10+Math.floor(S.wave*.6)-S.up.disc+(S.stake>=5?2:0)+(S.mut==='rich'?3:0)+S.hold.filter(Boolean).length*(ch('freehold')?0:4);c=Math.max(2,c-vipDisc()-2*modN('oil')-cperk('spin'));if(S.rule==='high'&&S.on)c*=2;return c}
function slotUI(){if(!S)return;const pend=S.slot==='pending',idle=S.slot==='idle';
  for(let i=0;i<3;i++){const r=$('r'+i);if(S.slot!=='spinning')r.firstChild.src=IMG[S.reels[i]];r.classList.toggle('held',S.hold[i]);const b=$('hn').children[i];
    if(pend){b.textContent='NUDGE';b.className='nd';b.disabled=S.tokens<=0}else{b.textContent=S.hold[i]?'HOLD 중':'HOLD';b.className=S.hold[i]?'on':'';b.disabled=!idle||!S.canHold||S.over||!unl('nudge')}}
  $('tokL').textContent=S.tokens+' / '+S.maxTok;$('holdL').textContent=ch('freehold')?L('HOLD 무료','HOLD free'):L('HOLD 릴당 4코인','HOLD 4c/reel');
  const sb=$('spinB');if(pend){sb.classList.add('collect');sb.innerHTML=L('받기','COLLECT')+' <small>· '+L('스페이스','Space')+'</small>';sb.disabled=false}
  else{sb.classList.remove('collect');sb.innerHTML=`SPIN <small>· ${L('코인','coins')} ${spinCost()}${S.ticket?' · '+L('티켓','ticket'):''}</small>`;sb.disabled=!idle||S.coins<spinCost()||S.over||S.inv.length>=INVMAX();{const FM=L('인벤토리 가득! 합성·배치하세요','Inventory full! Merge or place'),mq=$('marq');if(idle&&!S.over&&S.inv.length>=INVMAX())mq.textContent=FM;else if(mq.textContent===FM)mq.textContent='SPIN TO WIN'}}}
function invUI(){let h='';for(let i=0;i<INVMAX();i++){const it=S.inv[i],sel=S.sel&&S.sel.k==='t'&&S.sel.i===i;h+=it?`<button class="${sel?'sel':''} ${canMergeAny(it)?'mg':''}" data-mgl="${L('합성','MERGE')}" data-k="t" data-i="${i}" aria-label="${TYPES[it.t].n} ${it.l}레벨"><img src="${IMG[it.t]}" alt=""><em>Lv${it.l}</em></button>`:'<div class="empty"></div>'}$('inv').innerHTML=h;
  h='';for(let i=0;i<GMAX();i++){const k=S.ginv[i],sel=S.sel&&S.sel.k==='g'&&S.sel.i===i;h+=k?`<button class="${sel?'sel':''}" data-k="g" data-i="${i}" aria-label="${GEAR[k].n}" title="${GEAR[k].n}: ${GEAR[k].d}"><img src="${GIMG[k]}" alt=""></button>`:'<div class="empty"></div>'}$('ginv').innerHTML=h;invHead()}
const adj=t=>S.towers.filter(o=>o!==t&&Math.abs(o.c-t.c)+Math.abs(o.r-t.r)===1);
const adjHas=(t,k,p)=>adj(t).some(o=>o.t===k&&(p==null||o.path===p));
function stat(t){const T=TYPES[t.t],myth=T.myth,l=t.l||1,g=t.gear||[],p=t.path;
  let dmg=myth?T.dmg*(1+S.wave*.03):T.dmg*Math.pow(1.85,l-1),range=myth?T.range:T.range+.18*(l-1),rate=myth?T.rate:T.rate*Math.pow(.92,l-1);
  dmg*=(1+.12*S.up.power)*(S.mut==='glass'?1.5:1)*(1+.05*permLv('dmg'))*rlBoost('power',.12);if(g.includes('scope'))range*=1.35;if(ch('long'))range*=1.1;if(ch('rapid'))rate/=1.12;
  rate/=(1+.03*permLv('rate'))*rlBoost('rapid',.10);
  if(t.t==='cherry'&&p===1){range*=1.6;dmg*=2;rate*=1.6}
  if(t.t==='bell'&&p===0){range*=1.4;dmg*=1.3}if(t.t==='bell'&&p===1){rate/=1.8;dmg*=.7}
  if(t.t==='dia'&&p===1){dmg*=2.2;rate*=1.5}if(t.t==='dia'&&ch('prism'))dmg*=1.4;if(t.t==='lemon'&&ch('lemon'))dmg*=1.5;
  const sy=S.syn;if(sy.basket&&(t.t==='cherry'||t.t==='lemon'))rate/=1.15;if(sy.metal&&(t.t==='bell'||t.t==='dia'))dmg*=1.2;if(sy.full)dmg*=1.15;
  if(S.towers.includes(t)){const nb=adj(t);rate/=1+.1*Math.min(3,nb.filter(n=>n.t==='bell').length);if(nb.some(n=>n.t==='seven'&&n.path===1))dmg*=1.2}
  if(S.fever&&S.fever.t>0)rate/=1.5;if(S.od>0){rate/=1.6;dmg*=1.5}dmg*=forgeMul(t.t)*(1+.05*warMedals());return{dmg,range,rate}}
const sellVal=t=>TYPES[t.t].myth?60:5*Math.pow(2,t.l-1);
function heroStat(){const h=S.hero,D=DEALERS[h.dealer];return{dmg:10*(1+.3*(h.lv-1))*(1+.12*S.up.power)*D.dmg*(1+.05*permLv('dmg'))*rlBoost('power',.12),range:(2.6+.05*h.lv)*D.range,rate:.7*D.rate/((1+.03*permLv('rate'))*rlBoost('rapid',.10))}}
function infoUI(){const el=$('info'),sel=S.sel;$('infoW').hidden=false;
  if(sel&&sel.k==='t'){const it=S.inv[sel.i],st=stat(it);el.innerHTML=`<b>${TYPES[it.t].n} 타워 Lv${it.l}</b> · ${TYPES[it.t].d}<br>공격력 ${st.dmg.toFixed(0)} · 사거리 ${st.range.toFixed(1)}칸<br>빛나는 빈칸에 배치 · 초록 칸의 같은 타워에 놓으면 합성<div class="row"><button data-autop="1">${L('자동 배치','Auto place')} (A)</button>${imergeN(it)?`<button data-imerge="1" class="mgb">${L('바로 합성','Quick merge')} (${imergeN(it)})</button>`:''}</div>`;return}
  if(sel&&sel.k==='g'){const g=GEAR[S.ginv[sel.i]];el.innerHTML=`<b>${g.n}</b> · ${g.d}<br>장착할 타워를 테이블에서 누르세요`;return}
  if(sel&&sel.k==='hero'){el.innerHTML='<b>딜러 이동</b><br>길이 아닌 빈칸을 누르세요';return}
  if(sel&&sel.k==='merge'){el.innerHTML=`<b>${TYPES[sel.tw.t].n} Lv${sel.tw.l} 합치기</b><br>같은 종류·같은 레벨 타워를 누르세요 (노란 칸). 다른 곳을 누르면 취소돼요.`;return}
  if(sel&&sel.k==='move'){el.innerHTML=`<b>${TYPES[sel.tw.t].n} 이동</b><br>길이 아닌 빈칸을 누르세요`;return}
  const p=S.pick;if(!p){el.textContent='';$('infoW').hidden=true;return}
  if(p==='hero'){const h=S.hero,st=heroStat();el.innerHTML=`<b>${DEALERS[h.dealer].n} Lv${h.lv}</b> · ${DEALERS[h.dealer].d}<br>공격력 ${st.dmg.toFixed(0)} · 사거리 ${st.range.toFixed(1)}칸 · 경험치 ${h.xp}/${h.lv*8}<div class="row"><button data-move="1">딜러 이동</button></div>`;return}
  const T=TYPES[p.t],st=stat(p),buffs=[];const nb=adj(p);const bn=nb.filter(n=>n.t==='bell').length;if(bn)buffs.push(`벨 인접 공속 +${Math.min(3,bn)*10}%`);
  if(p.t==='seven'&&nb.some(n=>n.t==='dia'))buffs.push('다이아 인접 코인 2배');if(p.t==='cherry'&&nb.some(n=>n.t==='lemon'))buffs.push('레몬 인접 감속 탄');if(nb.some(n=>n.t==='seven'&&n.path===1))buffs.push('행운 오라 피해 +20%');
  let h=`<b>${T.n}${T.myth?' (신화)':` 타워 Lv${p.l}`}</b> · ${T.d}${p.path!=null?` · <b>${PATHS[p.t][p.path].n}</b>`:''}<br>공격력 ${st.dmg.toFixed(0)} · 사거리 ${st.range.toFixed(1)}칸 · 처치 ${p.kills}${buffs.length?'<br>'+buffs.join(' · '):''}<br>장비 ${p.gear.length}/${slots(p)}`;
  if(!T.myth&&p.l>=3&&p.path==null)h+=`<div class="row">${PATHS[p.t].map((x,i)=>`<button class="path" data-path="${i}"><b>${x.n}</b>${x.d}</button>`).join('')}</div>`;
  {const mates=S.towers.filter(o=>o!==p&&canMerge(p,o)).length;h+=`<div class="row">${!T.myth&&p.l<5?`<button data-mergeb="1">합치기${mates?` (${mates}곳 가능)`:''}</button>`:''}${!T.myth&&p.l<5&&(mates||invMateIdx(p)>=0)?`<button data-qmerge="1" class="mgb">${L('바로 합성','Quick merge')}</button>`:''}<button data-moveb="1">이동</button></div>`;if(mates)h+=`<br>같은 ${T.n} Lv${p.l}을 누르면 바로 합쳐져요`}
  h+=`<div class="row">${p.gear.map((k,i)=>`<button data-un="${i}" title="해제"><img src="${GIMG[k]}" alt="">${GEAR[k].n} 해제</button>`).join('')}<button class="sell" data-sell="1">판매 +${sellVal(p)}</button></div>`;el.innerHTML=h}
function recalcSyn(){const ts=S.towers.map(t=>t.t),hs=k=>ts.includes(k);S.syn={basket:hs('cherry')&&hs('lemon'),metal:hs('bell')&&hs('dia'),lucky:ts.filter(k=>k==='seven').length>=3,full:BASE.every(hs)};chipsUI();recipesUI()}
function chipsUI(){const live=S&&started,ts=live?S.towers.map(t=>t.t):[],hs=k=>ts.includes(k);
  const prog={basket:[['cherry','lemon'].filter(hs).length,2],metal:[['bell','dia'].filter(hs).length,2],lucky:[Math.min(3,ts.filter(k=>k==='seven').length),3],full:[BASE.filter(hs).length,5]};
  $('chips').innerHTML=`<span class="lbl">${L('시너지','Synergy')}</span>`+Object.keys(SYN).map(k=>{const on=!!(live&&S.syn&&S.syn[k]),[a,b]=prog[k],[nm,ef]=SYN[k].split(' · ');return`<span class="chip ${on?'on':a?'part':''}" title="${SYN[k]}">${on?'✓ ':''}${nm} <em>${on?ef:a+'/'+b}</em></span>`}).join('')+
    (live&&S.charms.length?`<span class="lbl">${L('럭키 참','Charms')}</span>`+S.charms.map(k=>`<span class="chip ch" title="${CHARMS[k].d}">${CHARMS[k].n}</span>`).join(''):'')+
    (live&&S.rl?Object.keys(RLCARDS).filter(k=>S.rl[k]>0).map(k=>`<span class="chip rlc" style="--rc:${RLCARDS[k].col}" title="${RLCARDS[k].n} Lv${S.rl[k]} · ${RLCARDS[k].up(S.rl[k])}">${RLCARDS[k].ico} ${RLCARDS[k].n} <em>Lv${S.rl[k]}</em></span>`).join(''):'')+
    (live&&S.fever&&S.fever.t>0?`<span class="chip fv">FEVER · ${L('공속','ATK SPD')} +50%</span>`:'')}
function findRecipe(rc){const used=[];for(const[k,l]of [...rc.need].sort((a,b)=>b[1]-a[1])){const c=S.towers.filter(t=>t.t===k&&t.l>=l&&!used.includes(t)).sort((a,b)=>a.l-b.l)[0];if(!c)return null;used.push(c)}return used}
function recipesUI(){const live=!!(S&&started&&!S.over);let ready=0;
  const html=RECIPES.map((rc,i)=>{const T=TYPES[rc.to],used=[],st=[];
    for(const[nd,j]of rc.need.map((n,j)=>[n,j]).sort((a,b)=>b[0][1]-a[0][1])){const[k,l]=nd,c=live?S.towers.filter(t=>t.t===k&&t.l>=l&&!used.includes(t)).sort((a,b)=>a.l-b.l)[0]:null;if(c)used.push(c);st[j]=c?'ok':live&&S.inv.some(o=>o.t===k&&o.l>=l)?'inv':'miss'}
    const got=st.filter(x=>x==='ok').length,n=rc.need.length,ok=live&&got===n;if(ok)ready++;
    const mats=rc.need.map(([k,l],j)=>`<span class="mat ${st[j]}" title="${st[j]==='inv'?L('인벤토리에 있어요 · 테이블에 배치하면 채워져요','In inventory: place it on the table'):st[j]==='miss'?L('부족한 재료','Missing'):L('준비됨','Ready')}">${st[j]==='ok'?'✓':st[j]==='inv'?'▲':'✕'} ${TYPES[k].n} Lv${l}+</span>`).join('');
    return`<div class="myth ${ok?'ready':''}" data-ri="${i}"><img src="${IMG[rc.to]||''}" alt=""><span class="mn" title="${T.n} · ${T.d}">${T.n}</span><button data-craft="${i}" ${ok?'':'disabled'} aria-label="${T.n} ${ok?L('조합하기','fuse'):got+'/'+n}">${ok?L('신화 조합!','FUSE!'):`${got}/${n}`}</button><span class="mp"><i style="width:${got/n*100}%"></i></span><div class="mats">${mats}</div></div>`}).join('');
  $('recipes').innerHTML=html;const ms=$('mythSum');if(ms){ms.textContent=ready?L(`조합 가능 ${ready}개 · R키`,`${ready} ready · R`):L('재료 타워를 테이블에 모으세요','Gather materials on the table');ms.classList.toggle('rdy',!!ready)}
  if(live){const nowR=RECIPES.map((rc,i)=>findRecipe(rc)?i:-1).filter(i=>i>=0);for(const i of nowR)if(!(S.mythRdy||[]).includes(i)){toast(L(`신화 조합 가능! ${TYPES[RECIPES[i].to].n} · 빛나는 버튼을 누르세요`,`Mythic ready: ${TYPES[RECIPES[i].to].n}`));SX.charm()}S.mythRdy=nowR}}
function heroUI(){if(!S||!S.hero)return;const h=S.hero;$('heroI').innerHTML=`<b>${DEALERS[h.dealer].n} Lv${h.lv}</b><br>${DEALERS[h.dealer].d}<div class="xp"><i style="width:${h.lv>=10?100:Math.round(h.xp/(h.lv*8)*100)}%"></i></div>`}
let lastSk='';function skillUI(){if(!S)return;const s=S.cds.map((c,i)=>S.hero&&S.hero.lv<SK[i].lv?'Lv'+SK[i].lv:c>0?Math.ceil(c)+'s':'').join('|');if(s===lastSk)return;lastSk=s;s.split('|').forEach((v,i)=>{$('sk'+i).lastChild.textContent=v})}

// ================= 슬롯 =================
function weights(){return modW(weights0())}
function weights0(){const L=S.up.luck+(S.hero&&S.hero.dealer==='roulette'?1:0)+(EVT&&EVT.fx.luck?1:0),h=ch('heaven')?4:0;return{cherry:(30-4*L)*(S.mut==='cherry'?3:1),lemon:25-2*L,bell:20+L,dia:15+2*L,seven:10+3*L+h}}
function roll(){const W=weights(),tot=BASE.reduce((a,k)=>a+W[k],0);let r=RS()*tot;for(const k of BASE){r-=W[k];if(r<0)return k}return'cherry'}
function evalReels(res){const cnt={};res.forEach(k=>cnt[k]=(cnt[k]||0)+1);let out=null;
  if(ch('wild')&&cnt.cherry&&cnt.cherry<3){const o=Object.keys(cnt).filter(k=>k!=='cherry');if(o.length===1)out={t:o[0],n:3};else out={t:o.sort((a,b)=>BASE.indexOf(b)-BASE.indexOf(a))[0],n:2}}
  if(!out){const top=Object.keys(cnt).find(k=>cnt[k]>=2);out=top?{t:top,n:cnt[top]}:null}
  if(out&&out.n===3&&S.rule==='house'&&S.on)out.n=2;return out}
function toggleHold(i){if(!S||S.slot!=='idle'||!S.canHold||S.over)return;if(!unl('nudge'))return toast('HOLD·NUDGE는 웨이브 1을 깨면 열려요');if(!S.hold[i]&&S.hold.filter(Boolean).length>=2)return toast('HOLD는 최대 2개까지');S.hold[i]=!S.hold[i];SX.hold();slotUI()}
function spin(){if(!S||!started||S.rlPick)return;if(S.slot==='pending')return collect();if($('spinB').disabled)return;
  let c=spinCost();if(ch('freespin')&&RS()<.2){c=0;toast('공짜 스핀!')}S.coins-=c;S.slot='spinning';mission('spin');
  const res=S.reels.map((k,i)=>S.hold[i]?k:roll());
  if(S.ticket){if(!evalReels(res)){const a=S.hold.indexOf(true),tg=a>=0?res[a]:res[0];const j=[0,1,2].find(i=>!S.hold[i]&&i!==(a>=0?a:0));res[j]=tg}S.ticket=false}
  spinBoost(res);const gold=goldenRoll();$('r2').classList.remove('goldr');const mq=$('marq'),rb=document.querySelector('.reels');mq.textContent='굴러가는 중…';mq.classList.remove('win','tense');rb.classList.remove('near');ui();
  const spinIdx=[0,1,2].filter(i=>!S.hold[i]),last=spinIdx[spinIdx.length-1],oth=[0,1,2].filter(i=>i!==last).map(i=>res[i]),tease=oth[0]===oth[1];
  SX.spin();for(const i of[0,1,2])$('r'+i).classList.remove('win','tease');
  const durs=spinIdx.map((i,n)=>.75+n*.35+(tease&&i===last?1.5:0));
  spinIdx.forEach((i,n)=>reelStrip(i,res[i],durs[n],tease&&i===last));const iv=setInterval(()=>SX.tick(),60);let tiv=0;
  if(tease){const at=spinIdx.length>=2?durs[spinIdx.length-2]:.25;setTimeout(()=>{if(!S||S.slot!=='spinning')return;$('r'+last).classList.add('tease');rb.classList.add('tense');mq.textContent=L(`${TYPES[oth[0]].n} 2개! 마지막 릴…`,`Two ${TYPES[oth[0]].n}! Last reel…`);mq.classList.add('tense');S.bulbFlash=Math.max(S.bulbFlash,1.6);let k=0;tiv=setInterval(()=>SX.tease(k++),190)},at*1000)}
  spinIdx.forEach((i,n)=>setTimeout(()=>{const r=$('r'+i);r.innerHTML=`<img src="${IMG[res[i]]}" alt="">`;SX.reelStop(n);
    if(n===spinIdx.length-1){clearInterval(iv);clearInterval(tiv);r.classList.remove('tease');rb.classList.remove('tense');mq.classList.remove('tense');S.reels=res;S.hold=[false,false,false];S.canHold=true;if(S.over)return;if(gold)goldPay(c);
      if(tease){const ev=evalReels(res);if(!(ev&&ev.n===3))nearMiss()}
      if(S.tokens<=0||!unl('nudge'))collect();else{S.slot='pending';preview();slotUI()}}},durs[n]*1000))}
function reelStrip(i,fin,dur,slow){const r=$('r'+i),n=14+i*3+(slow?12:0),rnd=()=>`<img src="${IMG[visPick()]}" alt="">`;let h=rnd()+`<img src="${IMG[fin]}" alt="">`;for(let k=0;k<n;k++)h+=rnd();
  r.innerHTML=`<div class="strip" style="transform:translateY(${-(n+1)/(n+2)*100}%)">${h}</div>`;const st=r.firstChild;void st.offsetHeight;
  st.style.transition=`transform ${dur}s ${slow?'cubic-bezier(.12,.62,.1,1)':'cubic-bezier(.3,.05,.3,1.18)'}`;st.style.transform=`translateY(${-1/(n+2)*100}%)`;setTimeout(()=>st.classList.add('sharp'),dur*(slow?880:650))}
function preview(){const r=evalReels(S.reels);$('marq').textContent=(r?`${TYPES[r.t].n} ${r.n}개 → ${r.n===3?(r.t==='seven'?'메가 잭팟':'JACKPOT Lv3'):'Lv1'}`:'꽝 · 코인 환급')+' · 넛지 또는 받기'}
function nudge(i){if(S.slot!=='pending'||S.tokens<=0)return;S.tokens--;S.reels[i]=BASE[(BASE.indexOf(S.reels[i])+1)%5];SX.nudge();const ne=$('r'+i);ne.classList.remove('nudge');void ne.offsetWidth;ne.classList.add('nudge');preview();slotUI()}
function collect(){S.slot='idle';resolve(S.reels);slotUI()}
function giveGear(k,why){k=k||pick(GK,RL);if(S.ginv.length>=GMAX()){S.coins+=20;toast('장비칸이 가득 차서 코인 20으로 바꿨어요');return}S.ginv.push(k);disc('g:'+k);toast(`${why||'장비 획득'}: ${GEAR[k].n}`);invUI()}
function resolve(res){const r=evalReels(res),m=$('marq');m.classList.remove('win');
  if(r&&r.n===3){m.textContent=r.t==='seven'?'MEGA JACKPOT!!':'JACKPOT!';m.classList.add('win');SX.jackpot(r.t==='seven');jackpotFx(r.t==='seven');S.inv.push({t:r.t,l:3});S.stats.jackpots++;if(r.t==='seven')S.stats.megas++;P.tot.jackpots++;if(r.t==='seven')P.tot.megas++;mission('jackpot');
    $('cab').classList.remove('shake');void $('cab').offsetWidth;$('cab').classList.add('shake');burst(0,1,0,50,'#e9b949');
    if(r.t==='seven'){S.mega=1;const d=150*Math.pow(1.22,S.wave);for(const e of [...S.enemies])hurt(e,d,null,{proc:false,aoe:1});toast('메가 잭팟! 모든 적에게 '+d.toFixed(0)+' 피해')}else toast(TYPES[r.t].n+' 타워 3레벨 획득!');
    mpSend('attack',{n:3,kind:'fast'});mpSend('gift',{coins:15})}
  else if(r){const l=(ch('pairup')&&RS()<.35)||Math.random()<.2*modN('pairlv')?2:1;m.textContent=`${TYPES[r.t].n} 2개 · Lv${l} 획득`;S.inv.push({t:r.t,l});SX.pair()}
  else{const c=(ch('loser')?15:5)+10*modN('refund');m.textContent=`꽝 · 코인 ${c} 환급`;S.coins+=c;SX.lose();if(RL()<.15)giveGear(null,'꽝 보너스 장비')}
  if(r)[0,1,2].forEach(i=>{if(res[i]===r.t||(ch('wild')&&res[i]==='cherry'))$('r'+i).classList.add('win')});
  feverAdd(r?(r.n===3?(r.t==='seven'?100:55):12):3);if(!S.sel&&S.inv.length)S.sel={k:'t',i:S.inv.length-1};ui();invUI();infoUI()}

// ================= 상점 / 럭키 참 =================
const shopD=$('shopD'),charmD=$('charmD');
function shopUI(){$('shopCoin').textContent=S.coins+(EVT&&EVT.fx.shop?` · ${EVT.n} ${Math.round((1-EVT.fx.shop)*100)}% 할인 중`:'');$('items').innerHTML=SHOP.map(it=>{const lv=it.max?S.up[it.k]:0,maxed=it.max&&lv>=it.max,c=Math.ceil(it.cost(lv)*shopMul()),
  dis=maxed||S.coins<c||(it.k==='ticket'&&S.ticket)||(it.k==='crate'&&S.ginv.length>=GMAX())||(it.k==='nudge'&&S.tokens>=S.maxTok);
  return`<div class="item"><div><b>${it.n}</b>${it.max?`<span class="pips">${'●'.repeat(lv)}${'○'.repeat(it.max-lv)}</span>`:''}</div><p>${it.d}</p><button data-buy="${it.k}" ${dis?'disabled':''}>${maxed?'최대':(it.k==='ticket'&&S.ticket)?'보유 중':c+' 코인'}</button></div>`}).join('')}
function buy(k){const it=SHOP.find(s=>s.k===k),c=Math.ceil(it.cost(it.max?S.up[k]:0)*shopMul());if(S.coins<c)return;S.coins-=c;
  if(it.max)S.up[k]++;else if(k==='ticket')S.ticket=true;else if(k==='crate')giveGear(null,'무기 상자');else if(k==='heal')S.life+=5;else if(k==='nudge')S.tokens=Math.min(S.maxTok,S.tokens+2);
  SX.buy();ui();shopUI();infoUI()}
function offerCharm(){if(!unl('charm'))return false;const pool=Object.keys(CHARMS).filter(k=>!S.charms.includes(k));if(!pool.length)return false;const opts=[];while(opts.length<3&&pool.length)opts.push(pool.splice(Math.floor(RC()*pool.length),1)[0]);
  $('choices').innerHTML=opts.map(k=>`<button data-c="${k}"><b>${CHARMS[k].n}</b><span>${CHARMS[k].d}</span></button>`).join('');if(shopD.open)shopD.close();charmD.showModal();SX.equip();return true}
function takeCharm(k){if(!CHARMS[k]||S.charms.includes(k))return;S.charms.push(k);disc('c:'+k);if(k==='nudger'){S.maxTok+=2;S.tokens+=2}if(k==='vital')S.life+=8;
  charmD.close();toast(`럭키 참 획득: ${CHARMS[k].n}`);SX.charm();mission('charm');chipsUI();ui();infoUI();if(AUTO)setTimeout(autoGo,1200)}
const autoGo=()=>{if(S&&AUTO&&!S.over&&!S.on&&!charmD.open&&!S.rlPick)startWave()};

// ================= v12 · A안 ① 웨이브 3택 로그라이크 무기·강화 =================
// 무기 4종(화염방사·체인 낙뢰·관통 레이저·잭팟 크리티컬) + 보조 강화 2종. 최대 5중첩.
const RLCARDS={
  flame:{n:'화염방사',ico:'🔥',col:'#ff7a1a',max:5,d:'딜러 주변에 화염 파동 · 지속 화상',up:l=>`파동 ${(1.9+.35*l).toFixed(1)}칸 · 화상 ${4+2*l}/초`},
  chain:{n:'체인 낙뢰',ico:'⚡',col:'#b98bff',max:5,d:'적 사이를 튀는 연쇄 번개',up:l=>`${1+l}연쇄 · 피해 ${20+10*l}`},
  laser:{n:'관통 레이저',ico:'🔷',col:'#6fe7ff',max:5,d:'테이블을 가로지르는 직선 빔',up:l=>`피해 ${28+14*l} · 폭 .7칸`},
  crit:{n:'잭팟 크리티컬',ico:'🎰',col:'#ffd23f',max:5,d:'치명타 확률과 코인 배수',up:l=>`치명타 +${7*l}% · ${(2.2+.12*l).toFixed(1)}배 · 코인 +${l}`},
  power:{n:'황금 압력',ico:'⚙️',col:'#e9b949',max:5,d:'모든 타워·딜러 공격력',up:l=>`공격력 +${12*l}%`},
  rapid:{n:'릴 스피드',ico:'💨',col:'#5fd39a',max:5,d:'모든 타워·딜러 공격 속도',up:l=>`공격 속도 +${10*l}%`}
};
const RLWEAPON=['flame','chain','laser','crit'],RLSUP=['power','rapid'];
const rlLv=k=>S&&S.rl?(S.rl[k]||0):0;
const rlBoost=(k,per)=>S&&S.rl?1+per*rlLv(k):1;
// 3장 제시: 무기 2 + 보조 1 (무기가 다 찼으면 남은 풀에서). 첫 웨이브엔 무기 1장 보장
function rlOffer(){if(!S)return[];const pool=k=>rlLv(k)<RLCARDS[k].max;
  const w=RLWEAPON.filter(pool),s=RLSUP.filter(pool),out=[];
  const take=(arr,n)=>{const a=arr.slice();while(a.length&&out.length<3&&n-->0)out.push(a.splice(Math.floor(Math.random()*a.length),1)[0])};
  take(w,2);take(s,1);if(out.length<3){const rest=Object.keys(RLCARDS).filter(k=>pool(k)&&!out.includes(k));take(rest,3-out.length)}
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
  return out.slice(0,3)}
function rlShow(){if(!S||S.over||!started)return false;const opts=rlOffer();if(!opts.length)return false;
  S.rlOpts=opts;S.rlPick=true;$('rlCards').innerHTML=opts.map(k=>{const C=RLCARDS[k],lv=rlLv(k);
    return`<button class="rlc" data-rc="${k}" style="--rc:${C.col}"><span class="i">${C.ico}</span><b>${C.n}</b><em>${lv?`Lv${lv} → Lv${lv+1}`:'NEW'}</em><p>${C.up(lv+1)}</p><div class="pips">${'●'.repeat(lv)}${'○'.repeat(Math.max(0,C.max-lv))}</div></button>`}).join('');
  $('rlLv').textContent=(S.rlBuild||[]).length?`이번 판 강화 ${S.rlBuild.length}장 · 웨이브 ${dw(S.wave)}`:'';
  $('rl').hidden=false;SX.rlOffer();if(AUTO)setTimeout(()=>{if(S&&S.rlPick)rlTake(S.rlOpts[0])},1500);return true}
function rlAfter(){if(S&&S.wave%2===0&&offerCharm())return;if(AUTO)setTimeout(autoGo,900)}
function rlTake(k){if(!S||!S.rlPick)return;const C=RLCARDS[k];if(!C||rlLv(k)>=C.max)return;
  S.rl[k]=rlLv(k)+1;S.rlPick=false;$('rl').hidden=true;S.rlBuild=(S.rlBuild||[]).concat(k);
  const h=S.hero;burst(h.x,.9,h.z,20,C.col);if(h.g){h.g.scale.setScalar(1.18);setTimeout(()=>{if(h.g)h.g.scale.setScalar(1)},180)}
  toast(`강화 획득: ${C.n} Lv${S.rl[k]} · ${C.up(S.rl[k])}${S.rl[k]===C.max?' (최대)':''}`);SX.rlPick();chipsUI();rlAfter()}
function rlSkip(){if(!S||!S.rlPick)return;S.rlPick=false;$('rl').hidden=true;rlAfter()}
// ---- 무기 발동 ----
function rlFlash(x,y,z,col,pw){RLL.color.set(col);RLL.position.set(x,y,z);RLL.intensity=pw}
function flameFx(h,rad,any){try{const c=pcol(0xff7a1a,1.5),c2=pcol(0xffd23f,1.3),n=LOW()?6:14;
  for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=rad*(.3+Math.random()*.7);pfxEmit(h.x+Math.cos(a)*rr*.45,.28,h.z+Math.sin(a)*rr*.45,Math.cos(a)*1.3,.7+Math.random()*1.5,Math.sin(a)*1.3,.38+Math.random()*.3,.15+Math.random()*.1,i%3?c:c2,2,.6)}
  if(any)fxRing(h.x,h.z,rad,0xff7a1a);rlFlash(h.x,.6,h.z,0xff7a1a,any?2.6:1)}catch(e){}}
function chainStrike(){const r=S.rl,list=S.enemies.filter(e=>!e.dead);if(!list.length)return;
  let cur=list[Math.floor(Math.random()*list.length)],dmg=(20+10*r.chain)*(1+S.wave*.16);const used=[],pts=[];
  for(let i=0;i<=r.chain;i++){if(!cur||cur.dead)break;
    if(pts.length){const p=pts[pts.length-1];fxBolt({x:p.x,z:p.z},{x:cur.x,z:cur.z});try{for(let q=0;q<3;q++)pfxEmit(cur.x+(Math.random()-.5)*.3,.45+Math.random()*.4,cur.z+(Math.random()-.5)*.3,0,1.2,0,.25,.12,pcol(0xc9a6ff,2),3,1)}catch(e){}}
    if(i>0)dmg*=.75;hurt(cur,dmg,null,{proc:false,aoe:1});if(!cur.dead){cur.frz=Math.max(cur.frz,.2);used.push(cur);pts.push({x:cur.x,z:cur.z})}
    cur=list.filter(e=>!e.dead&&!used.includes(e)).sort((a,b)=>Math.hypot(a.x-cur.x,a.z-cur.z)-Math.hypot(b.x-cur.x,b.z-cur.z))[0]}
  if(pts.length){rlFlash(pts[0].x,.9,pts[0].z,0xb98bff,3.2);SX.chain()}}
function laserStrike(){const r=S.rl,list=S.enemies.filter(e=>!e.dead);if(!list.length)return;
  let best=list[0],bn=-1;for(const e of list){const n=list.filter(o=>Math.abs(o.z-e.z)<.8).length;if(n>bn){bn=n;best=e}}
  const z=best.z,dmg=(28+14*r.laser)*(1+S.wave*.18);
  fxBeam(new THREE.Vector3(-6.5,.52,z),new THREE.Vector3(6.5,.52,z),0x6fe7ff,.10,.26);
  fxBeam(new THREE.Vector3(-6.5,.52,z),new THREE.Vector3(6.5,.52,z),0xd8fbff,.035,.32);
  for(const e of [...list])if(Math.abs(e.z-z)<.7+e.r)hurt(e,dmg,null,{proc:false,aoe:1});
  try{for(let i=0;i<(LOW()?4:10);i++){const x=(Math.random()-.5)*12;pfxEmit(x,.5,z+(Math.random()-.5)*.2,(Math.random()-.5)*2,1+Math.random(),0,.3,.14,pcol(0x6fe7ff,2),0,1)}}catch(e){}
  rlFlash(0,1,z,0x6fe7ff,3.4);SX.laser()}
function rlTick(dt){const r=S.rl;if(!r||!S||S.over)return;
  const t=S.rlT||(S.rlT={flame:0,chain:0,laser:0}),live=S.enemies.filter(e=>!e.dead);
  if(RLL&&RLL.intensity>0)RLL.intensity=Math.max(0,RLL.intensity-dt*15);
  if(r.flame>0){t.flame-=dt;if(t.flame<=0){t.flame=.65;const h=S.hero,rad=1.9+.35*r.flame;let any=false;
    for(const e of live.slice()){if(Math.hypot(e.x-h.x,e.z-h.z)>rad+e.r)continue;any=true;
      e.burn={t:1.4,dps:(4+2*r.flame)*(1+S.wave*.15),tw:null};hurt(e,(3+2*r.flame)*(1+S.wave*.12),null,{proc:false,aoe:1})}
    flameFx(h,rad,any)}}
  if(r.chain>0){t.chain-=dt;if(t.chain<=0){t.chain=Math.max(1,2.6-.22*r.chain);if(live.length)chainStrike()}}
  if(r.laser>0){t.laser-=dt;if(t.laser<=0){t.laser=Math.max(1.5,3.4-.3*r.laser);if(live.length)laserStrike()}}}
$('rlCards').addEventListener('click',ev=>{const b=ev.target.closest('[data-rc]');if(b)rlTake(b.dataset.rc)});
$('rlSkip').onclick=rlSkip;

// ================= v12 · A안 ② 로비 영구 코인 강화 (메타 성장) =================
const PERMUP=[
  {k:'dmg',n:'기본 공격력',max:PERM_MAX.dmg,note:l=>`모든 타워·딜러 공격력 +${5*l}%`},
  {k:'rate',n:'공격 속도',max:PERM_MAX.rate,note:l=>`모든 타워·딜러 공격 속도 +${3*l}%`},
  {k:'coin',n:'시작 코인·배율',max:PERM_MAX.coin,note:l=>`시작 코인 +${5*l} · 처치 코인 +${2*l}%`}];
const permLv=k=>P&&P.perm?(P.perm[k]||0):0;
const permCost=(k,l)=>{const base={dmg:120,rate:150,coin:180}[k]||150;return Math.round(base*Math.pow(1.55,l)/10)*10};
const permMul=(k,per)=>1+per*permLv(k);
function permUI(){const box=$('permC');if(!box)return;if($('pBank'))$('pBank').textContent=fmt(P.bank||0);
  box.innerHTML=PERMUP.map(P_=>{const l=permLv(P_.k),max=l>=P_.max,c=max?'max':permCost(P_.k,l),dis=max||(P.bank||0)<permCost(P_.k,l);
    return`<div class="pmRow" data-pk="${P_.k}"><div class="pi"><b>${P_.n}<em>Lv ${l}/${P_.max}</em></b><span>${P_.note(l)}${max?'':' → '+P_.note(l+1)}</span><i>${'●'.repeat(l)}${'○'.repeat(P_.max-l)}</i></div><button data-perm="${P_.k}" ${dis?'disabled':''}>${max?'최대':fmt(c)+' 💎'}</button></div>`}).join('')
    +`<p class="note2" style="margin:8px 0 0">영구 코인은 판이 끝날 때 남은 코인의 50%가 쌓여요 (보유 ${fmt(P.bank||0)})</p>`}
function permBuy(k){const C=PERMUP.find(p=>p.k===k);if(!C)return;const l=permLv(k);if(l>=C.max)return;const c=permCost(k,l);if((P.bank||0)<c)return toast(`영구 코인이 ${fmt(c-(P.bank||0))} 부족해요 · 판을 더 플레이하세요`);
  P.bank-=c;P.perm[k]=l+1;SX.buy();toast(`영구 강화: ${C.n} Lv${l+1} · ${C.note(l+1)}`);saveMeta();permUI();renderStart()}
$('permC').addEventListener('click',ev=>{const b=ev.target.closest('[data-perm]');if(b)permBuy(b.dataset.perm)});
function bankRun(){if(!S||S.banked)return 0;S.banked=true;const n=Math.max(0,Math.floor((S.coins||0)*.5));S.bankedN=n;if(n>0){P.bank=(P.bank||0)+n;saveMeta();permUI();pop('sChip')}return n}

// ================= 웨이브 / 전투 =================
function startWave(){if(!S||S.on||S.over||!started||S.rlPick)return;if(shopD.open)shopD.close();if(charmD.open)return;S.wave++;S.on=true;const w=S.wave,n=6+w*2;
  RW=mulberry(S.seed+w*7919);S.q=[];S.ev=w>=3&&RW()<.35?pick(Object.keys(EVENTS),RW):null;S.rule=bossW(w)?pick(Object.keys(RULES),RW):null;
  for(let i=0;i<n;i++){const r=RW();let k='norm';if(w>=6&&r<.12)k='split';else if(w>=4&&r<.26)k='shield';else if(w>=3&&r<.42)k='tank';else if(w>=2&&r<.62)k='fast';S.q.push(k)}
  if(S.ev==='goldrush')for(let i=0;i<3;i++)S.q.splice(2+i*3,0,'gold');else if(RW()<.1)S.q.push('gold');
  if(bossW(w)){if(S.stg){S.q.push('boss');if(S.stg.boss)S.q.push('boss')}else{S.q.splice(n>>1,0,'boss');if(w>=15)S.q.push('boss')}}
  S.q.push(...S.pendingAtk);S.pendingAtk=[];
  S.qt=.3;toast(bossW(w)?`웨이브 ${dw(w)} — 보스 등장! 규칙: ${RULES[S.rule].n}`:S.ev?EVENTS[S.ev]:`웨이브 ${dw(w)} 시작`);SX.waveStart(bossW(w));AU.setLevel(bossW(w)?2:1);if(bossW(w))bossWarn(w);else stamp('WAVE '+dw(w),'wave');if(S.fever&&S.fever.ready)setTimeout(()=>{if(S&&S.on&&S.fever.ready)feverStart()},bossW(w)?1400:300);ui()}
function spawn(item,from){const atk=item.startsWith('atk:'),k=atk?item.slice(4):item,K=KINDS[k],sc=Math.pow(1.19,Math.max(0,S.wave-1))*(1+S.wave*.04),hp=K.hp*sc*stakeHp(k);
  const g=new THREE.Group(),_M=enemyModel(k,K),chip=_M.chip;g.add(_M.root);
  if(k==='boss'||k==='raid'){const sc=k==='raid'?1.6:1;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,j=add(GEM,LV_MAT[i%2?3:4],Math.cos(a)*.24*sc,.3+.08*sc,Math.sin(a)*.24*sc,g);j.scale.setScalar(sc*.8)}}
  let bub=null;if(K.sh){bub=add(GEO.bub,MAT.bub,0,.12,0,g);bub.scale.setScalar(K.r*1.45);bub.castShadow=false}
  const ice=add(GEO.bub,MAT.ice,0,.12,0,g);ice.scale.set(K.r*1.3,K.r*.9,K.r*1.3);ice.visible=false;ice.castShadow=false;
  const bar=new THREE.Group(),bg=new THREE.Mesh(GEO.bar,MAT.barBg),fg=new THREE.Mesh(GEO.bar,MAT.barG);bg.renderOrder=fg.renderOrder=10;fg.position.z=.002;bar.add(bg,fg);const bw=Math.max(.45,K.r*2);bg.scale.x=bw;scene.add(bar);
  const e={k,atk,m:_M,x:PTS[0][0],z:PTS[0][1],seg:0,d:0,hp,max:hp,sh:K.sh?hp*K.sh:0,armor:K.armor?K.armor*(1+S.wave*.08):0,spd:K.spd*(S.ev==='rush'?1.3:1)*(S.stake>=3?1.1:1)*(S.mut==='speedy'?1.25:1),slow:0,frz:0,burn:null,acid:null,r:K.r,rew:atk?1:Math.round((K.rew+(S.wave>>3))*(S.mut==='speedy'?1.3:1)),wob:Math.random()*6,sp:0,g,chip,bub,ice,bar,fg,bw};
  if(from)Object.assign(e,{x:from.x+(Math.random()-.5)*.3,z:from.z+(Math.random()-.5)*.3,seg:from.seg,d:from.d});
  g.position.set(e.x,0,e.z);scene.add(g);S.enemies.push(e);disc('e:'+k);if(k==='boss'&&!atk)ddOffer(e);if(k==='boss'||k==='raid'||k==='gold')fxRing(e.x,e.z,k==='boss'?1.5:k==='raid'?2:.7,k==='gold'?0xffd23f:0xff6b7a)}
function removeEnemy(e){e.dead=true;const i=S.enemies.indexOf(e);if(i>=0)S.enemies.splice(i,1);try{enemyShatter(e,scene)}catch(_e){}try{pfxDie({x:e.x,z:e.z},KINDS[e.k]?KINDS[e.k].c:0xffffff)}catch(_e){}scene.remove(e.g);scene.remove(e.bar);try{enemyRelease(e)}catch(_e){}}
const slowE=(e,t)=>{if(e.k==='boss'&&S.rule==='immune')return;e.slow=Math.max(e.slow,t)};
const freezeE=(e,t)=>{if(e.k==='boss'&&S.rule==='immune')return;e.frz=Math.max(e.frz,t)};
function hurt(e,d,tw,o={}){if(e.dead)return;const proc=o.proc!==false&&!!tw,raw=d;
  const gc=S.rl?S.rl.crit:0;if(gc&&Math.random()<gc*.07){d*=2.2+gc*.12;float(e.x,.95,e.z,'크리티컬!','#ffd23f');if(Math.random()<.5){const c=1+Math.floor(gc/2);S.coins+=c;float(e.x,1.25,e.z,'+'+c,'#e9b949')}}
  if(proc){const cc=(has(tw,'crit')?.25:0)+(ch('critall')?.08:0)+rsv('crit')/100;if(cc&&Math.random()<cc){d*=2.5;float(e.x,.9,e.z,'치명타!','#ff4d6d')}
    if(tw.t==='seven'&&tw.path===0&&Math.random()<.1){d*=5;S.coins+=3;float(e.x,1.1,e.z,'잭팟 탄환!','#e9b949')}}
  if(o.aoe&&e.k==='boss'&&S.rule==='aoe')d*=.5;
  if(e.armor)d=Math.max(d*.35,d-e.armor);
  if(e.sh>0){const a=Math.min(e.sh,d);e.sh-=a;d-=a;if(e.sh<=0&&e.bub){e.bub.visible=false;SX.shield();burst(e.x,.2,e.z,10,'#6fb4ff')}}
  e.hp-=d;e.punch=.5;if(e.k==='raid'){S.raidDmg+=d;e.hp=e.max}
  if(e.k==='boss'&&S.rule==='clone'&&!e.cloned&&e.hp>0&&e.hp<e.max/2){e.cloned=true;for(let i=0;i<4;i++)spawn('fast',e);toast('보스 분신술!')}
  if(proc){if(has(tw,'fire'))e.burn={t:2,dps:raw*.4,tw};if(has(tw,'frost'))slowE(e,1.4);
    if(tw.t==='lemon'){if(tw.path===0)e.acid={t:3,dps:raw*.6,tw};if(tw.path===1&&Math.random()<.2)freezeE(e,1)}
    if(tw.t==='seven'){let p=.08;if(ch('heaven'))p*=2;if(adjHas(tw,'dia'))p*=2;if(Math.random()<p){S.coins++;float(e.x,.8,e.z,'+1','#e9b949');SX.coin(3);ui()}}
    if(has(tw,'chain')){const near=S.enemies.filter(x=>x!==e&&!x.dead&&Math.hypot(x.x-e.x,x.z-e.z)<1.7).slice(0,2);for(const x of near){fxBolt(e,x);hurt(x,raw*.5,tw,{proc:false,aoe:1})}}}
  try{if(Math.random()<.35)pfxHit(new THREE.Vector3(e.x,.3,e.z),(e.rim||0xffd23f),6)}catch(_x){}
  if(e.hp<=0)kill(e,tw)}
function kill(e,tw){if(e.dead)return;removeEnemy(e);if(S.dd&&S.dd.e===e)ddWin();S.hitstop=Math.max(S.hitstop,.02);dieFx(e);const tn=performance.now();S.combo=tn-S.comboT<700?Math.min(13,S.combo+1):0;S.comboT=tn;coinFly(e.x,.3,e.z);S.stats.kills++;S.stats.maxCombo=Math.max(S.stats.maxCombo,S.combo);mission('kill');addXp(1);let rew=e.rew*(S.ev==='lucky'?2:1)+(tw&&has(tw,'gold')?2:0)+(ch('magnet')?1:0)+(S.syn.lucky?1:0)+(e.k==='boss'&&ch('bounty')?60:0);
  if(S.fever&&S.fever.t>0)rew=Math.ceil(rew*1.5);rew=Math.ceil(rew*(1+.02*permLv('coin')));S.coins+=rew;if(S.combo>=4)feverAdd(1.2,true);S.score+=Math.round(e.rew*10*(1+.25*(S.stake||0)));P.tot.kills++;if(tw)tw.kills++;heroXp();
  float(e.x,.6,e.z,'+'+rew,'#e9b949');burst(e.x,.2,e.z,e.k==='boss'?40:16,KINDS[e.k].rim);SX.kill(S.combo);if(e.k==='boss'){SX.bossKill();S.shake=.35}
  if(e.k==='split'){spawn('mini',e);spawn('mini',e)}if(S.mut==='gear'&&Math.random()<.03)giveGear(null,'장비 비');
  if(e.k==='boss'){bossChips(e);giveGear(pick(GK,RL),'보스 전리품')}if(e.k==='gold')SX.coin(7);ui()}
function heroXp(){const h=S.hero;if(!h||h.lv>=10)return;h.xp++;if(h.xp>=h.lv*8){h.xp=0;h.lv++;toast(`딜러 레벨 업! Lv${h.lv}${h.lv===3?' · 코인 샤워 해금':h.lv===5?' · 타임 스톱 해금':''}`);SX.levelUp();burst(h.x,1,h.z,20,'#e9b949')}heroUI();if(S.pick==='hero')infoUI()}
function float(x,y,z,t,c){if(S.fl.length>40)return;const el=document.createElement('span');el.textContent=t;el.style.color=c;$('fl').appendChild(el);S.fl.push({el,v:new THREE.Vector3(x,y,z),life:.9})}
function burst(x,y,z,n,c){const mt=CM(c);for(let i=0;i<n;i++){const m=new THREE.Mesh(GEO.part,mt);m.position.set(x,y,z);scene.add(m);const a=Math.random()*7,v=1+Math.random()*3;S.fx.push({m,life:.7+Math.random()*.4,max:1,vx:Math.cos(a)*v,vy:1+Math.random()*3,vz:Math.sin(a)*v,ty:'p'})}}
// v13 · A-6 사망 연출: 칩을 통째로 던지는 대신 앞면 데칼 팝 (풀 12, 머티리얼은 종류별 공유 → GC 0)
const DECAL={n:12,pool:[],inited:false};
function decalInit(){if(DECAL.inited)return;DECAL.inited=true;const geo=new THREE.PlaneGeometry(.52,.52);
  for(let i=0;i<DECAL.n;i++){const m=new THREE.Mesh(geo,MAT.card);m.visible=false;m.frustumCulled=false;scene.add(m);DECAL.pool.push({m,t:-1,life:.36,vx:0,vy:0,vz:0,rx:0,rz:0,sz:1})}}
function decalMat(k){return tmat('decal:'+k,()=>{let tm=null;try{const c=CHIP(k);if(Array.isArray(c))tm=c[1]||c[0];else if(c&&c.isMaterial)tm=c}catch(e){}
  return new THREE.MeshBasicMaterial({map:tm&&tm.map?tm.map:null,color:tm&&tm.map?0xffffff:0xffe9c0,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false})})}
function dieFx(e){try{decalInit();const k=e.k;let best=null;
    for(const d of DECAL.pool){if(d.t<0){best=d;break}if(!best||d.t>best.t)best=d}
    if(best){const d=best;d.t=0;d.life=k==='boss'?0.55:0.36;d.sz=k==='boss'?1.5:k==='raid'?2.2:k==='mini'?.55:k==='tank'?1.25:1;
      const dm=decalMat(k);try{const c=CHIP(k),tm=Array.isArray(c)?c[1]:null;if(tm&&tm.map&&dm.map!==tm.map){dm.map=tm.map;dm.needsUpdate=true}}catch(_m){}
      d.m.material=dm;d.m.visible=true;d.m.position.set(e.x,.36,e.z);d.m.rotation.set(-.3,Math.random()*6.28,0);
      d.vx=(Math.random()-.5)*.8;d.vy=2.4;d.vz=(Math.random()-.5)*.8;d.rx=3+Math.random()*4;d.rz=(Math.random()-.5)*6;d.m.scale.setScalar(d.sz)}}catch(_e){pfxDie({x:e.x,z:e.z},KINDS[e.k]?KINDS[e.k].c:0xffffff)}}
function decalFx(dt){if(!DECAL.inited)return;for(const d of DECAL.pool){if(d.t<0)continue;d.t+=dt;const k=Math.min(1,d.t/d.life),m=d.m;
  d.vy-=7*dt;m.position.x+=d.vx*dt;m.position.y+=d.vy*dt;m.position.z+=d.vz*dt;m.rotation.x+=d.rx*dt;m.rotation.z+=d.rz*dt;
  const s=d.sz*(k<.25?easeBack(k/.25):1)*(1-k*k*.85);m.scale.setScalar(Math.max(.001,s));if(k>=1){d.t=-1;m.visible=false}}}
const coinGeo=new THREE.CylinderGeometry(.11,.11,.025,18),coinMat=M(0xffd04a,{metalness:.9,roughness:.25,emissive:0x6a4200,emissiveIntensity:.8,envMapIntensity:1.4});
function coinRain(n){if(GFX!=='high')n=Math.floor(n/2);for(let i=0;i<n;i++){const m=new THREE.Mesh(coinGeo,coinMat);m.castShadow=true;m.position.set((Math.random()-.5)*10,4+Math.random()*5,(Math.random()-.5)*7);m.rotation.set(Math.random()*6,0,Math.random()*6);scene.add(m);S.fx.push({m,ty:'coin',life:2.2+Math.random()*.6,max:2.8,vy:-Math.random()*2,sp:6+Math.random()*10})}}
function stamp(t,cls){const el=$('stamp');el.textContent=t;el.className='';void el.offsetWidth;el.className='go '+(cls||'')}
function jackpotFx(mega){S.hitstop=.16;S.bulbFlash=2.6;S.zoomPulse=.35;if(S.hero)S.hero.tip=.7;stamp(mega?'MEGA JACKPOT':'JACKPOT!',mega?'mega':'');coinRain(mega?90:50);try{pfxJackpot(new THREE.Vector3(0,.4,.6),mega?90:60)}catch(e){}}
let flyN=0;function coinFly(x,y,z){if(flyN>12||!S)return;const p=new THREE.Vector3(x,y,z).project(cam),b=cv.getBoundingClientRect(),tg=$('sCoin').getBoundingClientRect(),sx=b.left+(p.x+1)/2*b.width,sy=b.top+(1-p.y)/2*b.height;
  const el=document.createElement('i');el.className='cfly';el.style.left=sx+'px';el.style.top=sy+'px';document.body.appendChild(el);flyN++;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transform=`translate(${tg.left+tg.width/2-sx}px,${tg.top+tg.height/2-sy}px) scale(.6)`;el.style.opacity='.3'}));
  setTimeout(()=>{el.remove();flyN--;pop('sCoin');SX.coin(S?S.combo:0)},640)}
function pop(id,cls='pop'){const el=$(id).parentElement;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function fxRing(x,z,Rr,col=0xffe28a){const mt=new THREE.MeshBasicMaterial({color:col,transparent:true,side:THREE.DoubleSide,depthWrite:false}),m=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),mt);m.rotation.x=-Math.PI/2;m.position.set(x,.15,z);scene.add(m);S.fx.push({m,life:.35,max:.35,ty:'ring',R:Rr,own:1})}
function fxBeam(a,b,col,w,life){const mt=new THREE.MeshBasicMaterial({color:col,transparent:true,depthWrite:false}),v=new THREE.Vector3().subVectors(b,a),m=new THREE.Mesh(new THREE.CylinderGeometry(w,w,v.length(),8,1,true),mt);
  m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());scene.add(m);S.fx.push({m,life,max:life,ty:'beam',own:1})}
const fxBolt=(a,b)=>fxBeam(new THREE.Vector3(a.x,.25,a.z),new THREE.Vector3(b.x,.25,b.z),0xc9a6ff,.03,.2);
function beam(t,ang,Rr,dmg){const ex=t.x+Math.cos(ang)*Rr,ez=t.z+Math.sin(ang)*Rr;fxBeam(new THREE.Vector3(t.x,.82,t.z),new THREE.Vector3(ex,.2,ez),0x6fe7ff,.06,.18);
  for(const e of [...S.enemies]){const vx=ex-t.x,vz=ez-t.z,u=Math.max(0,Math.min(1,((e.x-t.x)*vx+(e.z-t.z)*vz)/(vx*vx+vz*vz)));if(Math.hypot(t.x+vx*u-e.x,t.z+vz*u-e.z)<e.r+.12)hurt(e,dmg,t)}}
const SPOOL=new Map(); // v13 · A-8 투사체 풀 (지오메트리+머티리얼 조합별 재사용)
function shotAcquire(geo,mat){const k=geo.uuid+'|'+mat.uuid;let a=SPOOL.get(k);if(!a){a=[];SPOOL.set(k,a)}let m=a.pop();
  if(!m){m=new THREE.Mesh(geo,mat);m.frustumCulled=false}
  m.visible=true;m.rotation.set(0,0,0);m.scale.set(1,1,1);scene.add(m);return m}
function shotRelease(m){if(!m)return;scene.remove(m);const k=m.geometry.uuid+'|'+m.material.uuid;let a=SPOOL.get(k);if(!a){a=[];SPOOL.set(k,a)}if(a.length<48)a.push(m)}
function fireShot(o,tg,dmg,col,extra){const m=shotAcquire(extra.big?GEO.big:extra.card?GEO.card:GEO.shot,extra.card?MAT.card:CM(col));m.position.copy(o);S.shots.push(Object.assign({m,tg,dmg,col},extra))}

function waveClear(){S.on=false;progUp(S.wave);evtToken(1);if(S.mut&&S.wave>=10&&P.mutw!==weekId){P.mutw=weekId;gainChips(300,true);setTimeout(()=>toast('주간 변형 달성! 골드 칩 +300'),2400)}const b=Math.floor((10+S.wave*2)*(S.stake>=6?.5:1)*(1+cperk('wave'))),it=Math.floor(S.coins*.05*S.up.vault);S.coins+=b+it;S.score+=S.wave*50;S.ev=null;S.rule=null;S.tokens=Math.min(S.maxTok,S.tokens+1+(S.hero.dealer==='magician'?1:0));mission('wave');addXp(10);if(EVT&&EVT.fx.pouch){S.coins+=20;float(0,1.5,0,'복주머니 +20','#ff8a8a')}
  let msg=`웨이브 ${dw(S.wave)} 클리어! +${b}${it?` · 이자 +${it}`:''} · 넛지 +1`;{const wc=waveChips(S.wave);if(wc)msg+=` · 골드 칩 +${wc}`}
  if(!S.cleared&&S.wave>=MAP.goal){S.cleared=true;if(!S.daily&&!MAP.custom)P.stakes[MAP.id]=Math.max(P.stakes[MAP.id]==null?-1:P.stakes[MAP.id],S.stake);const st=S.leaks===0?3:S.leaks<=5?2:1;S.runStars=st;if(!S.daily&&!MAP.custom&&st>(+P.stars[MAP.id]||0)){P.stars[MAP.id]=st;saveMeta()}
    msg=`맵 클리어! ${'★'.repeat(st)}${'☆'.repeat(3-st)} · 무한 모드로 계속`;$('marq').textContent='MAP CLEAR!';$('marq').classList.add('win')}
  if(!S.raid&&bossW(S.wave+1))msg+=L(' · 다음은 보스 웨이브!',' · Boss next!');toast(msg);SX.waveClear();AU.setLevel(0);mpSend('attack',{n:1+Math.floor(S.wave/5),kind:'norm'});mpSend('gift',{coins:5});ui();infoUI();
  if(S.stg&&dw(S.wave)>=S.stg.goal)return stageClear();rlShow()}
function useSkill(i){if(!S||!started||S.over||!S.hero)return;const s=SK[i];if(S.hero.lv<s.lv)return toast(`딜러 Lv${s.lv}에 열려요`);if(S.cds[i]>0)return;
  if(i!==1&&!S.enemies.length)return toast('테이블에 적이 없어요');S.cds[i]=s.cd*(DEALERS[S.hero.dealer].cd||1);mission('skill');
  if(i===0){let best=null,bn=-1;for(const e of S.enemies){const n=S.enemies.filter(o=>Math.hypot(o.x-e.x,o.z-e.z)<1.5).length;if(n>bn){bn=n;best=e}}const d=60*(1+S.wave*.25),bx=best.x,bz=best.z;
    fxRing(bx,bz,1.5,0xff7a1a);burst(bx,.3,bz,30,'#ff7a1a');for(const e of [...S.enemies])if(Math.hypot(e.x-bx,e.z-bz)<1.5)hurt(e,d,null,{proc:false,aoe:1});SX.skill(0);S.shake=.25}
  else if(i===1){const c=10+S.wave*2;S.coins+=c;for(const e of [...S.enemies])hurt(e,25*(1+S.wave*.2),null,{proc:false,aoe:1});burst(0,2,0,60,'#e9b949');toast(`코인 샤워! +${c}`);SX.skill(1);coinRain(40)}
  else{S.freeze=3;S.mega=.4;toast('타임 스톱! 3초');SX.skill(2)}
  ui();skillUI()}

function update(dt){feverTick(dt);odTick(dt);rlTick(dt);
  if(S.raid&&S.on){S.raidT-=dt;S.mt-=dt;S.wave=1+Math.floor((120-S.raidT)/12);if(S.mt<=0){S.mt=Math.max(.5,2-(120-S.raidT)/90);spawn(Math.random()<.3?'fast':'norm')}if(S.raidT<=0)return raidEnd()}
  if(S.on&&!S.raid){S.qt-=dt;if(S.q.length&&S.qt<=0){spawn(S.q.shift());S.qt=S.wave>8?.5:.7}if(!S.q.length&&!S.enemies.length)waveClear()}
  S.cds=S.cds.map(c=>Math.max(0,c-dt));S.freeze=Math.max(0,S.freeze-dt);
  const now=performance.now()/1000;
  for(const e of [...S.enemies]){if(e.dead)continue;
    for(const k of['burn','acid'])if(e[k]){const b=e[k];b.t-=dt;hurt(e,b.dps*dt,b.tw,{proc:false});if(e.dead)break;if(Math.random()<dt*8)burst(e.x,.25,e.z,1,k==='burn'?'#ff7a1a':'#b6ff3a');if(b.t<=0)e[k]=null}
    if(e.dead)continue;
    if(e.k==='boss'&&S.rule==='regen')e.hp=Math.min(e.max,e.hp+e.max*.02*dt);
    e.frz=Math.max(0,e.frz-dt);e.ice.visible=e.frz>0||S.freeze>0;
    let mv=(S.freeze>0||e.frz>0)?0:e.spd*(e.slow>0?.5:1)*dt;e.slow-=dt;let dx=0,dz=0;
    while(mv>0&&e.seg<PTS.length-1){const[tx,tz]=PTS[e.seg+1];dx=tx-e.x;dz=tz-e.z;const L=Math.hypot(dx,dz);if(L<=mv){e.x=tx;e.z=tz;mv-=L;e.d+=L;e.seg++}else{e.x+=dx/L*mv;e.z+=dz/L*mv;e.d+=mv;mv=0}}
    if(e.seg>=PTS.length-1&&e.k==='raid'){e.seg=0;e.d=0;e.x=PTS[0][0];e.z=PTS[0][1];continue}
    if(e.seg>=PTS.length-1){removeEnemy(e);if(S.raid)continue;const dmg=e.k==='boss'?5:1;S.life-=dmg;S.leaks+=dmg;SX.leak();S.shake=.3;ui();if(S.life<=0)return gameOver();continue}
    e.g.position.set(e.x,0,e.z);if(dx||dz)e.g.rotation.y=Math.atan2(dx,dz)+Math.PI/2;const hp_=(S.freeze>0||e.frz>0)?0:Math.abs(Math.sin(now*8+e.wob)),sy=.72+.42*hp_;e.chip.position.y=.07+hp_*.09;{const ey=e.chip.userData.eyes;if(ey)ey.scale.y=Math.sin(now*1.7+e.wob*5)>.985?.12:1}e.chip.scale.set(1/Math.sqrt(sy),sy,1/Math.sqrt(sy));try{enemyAnim(e,now,dt)}catch(_e){}
    const r=Math.max(0,e.hp/e.max);e.fg.scale.x=e.bw*r;e.fg.position.x=-(e.bw-e.bw*r)/2;e.fg.material=r>.4?MAT.barG:MAT.barR;e.bar.position.set(e.x,e.r+.5,e.z);e.bar.quaternion.copy(cam.quaternion);e.punch=Math.max(0,(e.punch||0)-dt*4);e.sp=Math.min(1,(e.sp||0)+dt*4.5);const spk=e.sp<1?Math.max(.01,easeBack(e.sp)):1;e.g.scale.setScalar((e.slow>0?.9:1)*(1+e.punch*.5)*spk)}
  for(const t of S.towers){t.cd-=dt;if(t.cd>0)continue;const st=stat(t),Rr=st.range,k=t.t;
    const inR=S.enemies.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<=Rr+e.r);if(!inR.length)continue;inR.sort((a,b)=>b.d-a.d);const tg=inR[0];t.cd=st.rate;t.kick=.15;t.aim=Math.atan2(tg.z-t.z,tg.x-t.x);
    const ang=Math.atan2(tg.z-t.z,tg.x-t.x),o=new THREE.Vector3(t.x,.76,t.z);
    if(k==='bell'||k==='crystal'){fxRing(t.x,t.z,Rr);for(const e of inR){hurt(e,st.dmg,t,{aoe:1});if(k==='bell'&&ch('acidbell')&&!e.dead)slowE(e,1)}SX.shot('bell')}
    if(k==='dia'||k==='crystal'){const angs=k==='dia'&&t.path===0?[ang-.35,ang,ang+.35]:[ang];for(const a of angs)beam(t,a,Rr,st.dmg);SX.shot('dia')}
    if(k==='cherry'||k==='lemon'||k==='seven'||k==='cannon'||k==='storm'){const n=k==='cherry'&&t.path===0?3:1,T=TYPES[k];
      let sl=T.slow||0;if(k==='lemon'&&ch('lemon'))sl*=2;if(k==='cherry'&&adjHas(t,'lemon'))sl=.6;
      for(let i=0;i<n;i++)fireShot(o,inR[i]||tg,n>1?st.dmg*.7:st.dmg,has(t,'fire')?'#ff7a1a':T.col,{tw:t,slow:sl,splash:T.splash||0,big:k==='cannon'});
      SX.shot(k)}}
  const h=S.hero;if(h){h.cd-=dt;const hs=heroStat();if(h.cd<=0){let tg=null;for(const e of S.enemies)if(Math.hypot(e.x-h.x,e.z-h.z)<=hs.range+e.r&&(!tg||e.d>tg.d))tg=e;
    if(tg){h.cd=hs.rate;h.ang=Math.atan2(tg.x-h.x,tg.z-h.z);h.atk=.22;fireShot(new THREE.Vector3(h.x,.7,h.z),tg,hs.dmg,'#ffffff',{tw:null,card:true,slow:0,splash:0});SX.shot('card')}}}
  for(const s of [...S.shots]){const p=s.m.position;if(s.tg.dead){shotRelease(s.m);S.shots.splice(S.shots.indexOf(s),1);continue}
    const tv=new THREE.Vector3(s.tg.x,.15,s.tg.z).sub(p),L=tv.length(),v=9*dt;if(s.card)s.m.rotation.y+=dt*20;
    if(L<=v+.1){shotRelease(s.m);S.shots.splice(S.shots.indexOf(s),1);const tg=s.tg;
      if(s.splash){SX.boom(false);fxRing(tg.x,tg.z,s.splash,0xffb347);burst(tg.x,.2,tg.z,8,'#e9b949');const cx=tg.x,cz=tg.z;for(const e of [...S.enemies])if(Math.hypot(e.x-cx,e.z-cz)<=s.splash+e.r)hurt(e,s.dmg,s.tw,{aoe:1});if(Math.random()<.3){S.coins++;float(cx,.8,cz,'+1','#e9b949');ui()}}
      else{if(s.slow)slowE(tg,s.slow);if(s.card)heroHit(tg,s.dmg);else hurt(tg,s.dmg,s.tw)}}
    else p.addScaledVector(tv,v/L)}
    for(const _s of S.shots)try{pfxTrail(_s.m.position,_s.col||0xffd23f)}catch(e){}
  for(const f of [...S.fx]){f.life-=dt;const a=Math.max(0,f.life/f.max);
    if(f.ty==='p'){f.vy-=9*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.04,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.rotation.x+=dt*8;f.m.scale.setScalar(a)}
    else if(f.ty==='ring'){f.m.scale.setScalar(f.R*(1-a*.75));f.m.material.opacity=a}
    else if(f.ty==='die'){f.vy-=14*dt;f.m.position.y+=f.vy*dt;f.m.position.x+=f.vx*dt;f.m.rotation.x+=dt*16;f.m.scale.setScalar(Math.max(.01,a))}
    else if(f.ty==='coin'){f.vy-=12*dt;const P_=f.m.position;P_.y+=f.vy*dt;if(P_.y<.04){P_.y=.04;f.vy=-f.vy*.45}f.m.rotation.x+=f.sp*dt;f.m.rotation.z+=f.sp*.7*dt;if(f.life<.4)f.m.scale.setScalar(Math.max(.01,f.life/.4))}
    else f.m.material.opacity=a;
    if(f.life<=0){scene.remove(f.m);if(f.own){f.m.material.dispose();f.m.geometry.dispose()}S.fx.splice(S.fx.indexOf(f),1)}}
  for(const f of [...S.fl]){f.life-=dt;f.v.y+=dt*.8;if(f.life<=0){f.el.remove();S.fl.splice(S.fl.indexOf(f),1)}}
  S.shake=Math.max(0,S.shake-dt);S.mega=Math.max(0,S.mega-dt)}

function render(){const now=performance.now()/1000;hudFrame(now);const _dt=_v11dt(performance.now());
  camS.th+=(camS.tth-camS.th)*.15;camS.ph+=(camS.tph-camS.ph)*.15;camS.r+=(camS.tr-camS.r)*.15;
  cam.position.set(Math.sin(camS.ph)*Math.sin(camS.th)*camS.r,Math.cos(camS.ph)*camS.r,Math.sin(camS.ph)*Math.cos(camS.th)*camS.r);
  if(S&&S.zoomPulse>0){S.zoomPulse=Math.max(0,S.zoomPulse-_dt);const zk=Math.min(1,1-S.zoomPulse/.35);cam.position.multiplyScalar(1-Math.sin(zk*Math.PI)*.045)}
  if(S&&S.shake>0)cam.position.add(new THREE.Vector3((Math.random()-.5),(Math.random()-.5),0).multiplyScalar(S.shake));cam.lookAt(0,0,.3);
  if(S){towerAnim(now,_dt,S.towers);enemyFx(_dt);try{pfxTick(_dt);trackInlayTick(_dt);envTick(V11ENV,now,_dt);decalFx(_dt)}catch(e){}
    if(S.hero&&S.hero.g)S.hero.g.rotation.y+=(S.hero.ang-S.hero.g.rotation.y)*.2;
    heroAnim(now,_dt,S.hero);blobTick();
    const h=S.hover,sel=S.sel;let showR=null;
    if(h&&sel&&!S.over){hov.visible=true;hov.position.set(wx(h.c),.09,wz(h.r));const tw=S.towers.find(t=>t.c===h.c&&t.r===h.r);
      const ok=sel.k==='g'?!!tw:sel.k==='merge'?!!(tw&&tw!==sel.tw&&canMerge(sel.tw,tw)):!PATH.has(h.c+','+h.r)&&(sel.k==='hero'||sel.k==='move'?!occupied(h.c,h.r):!(S.hero.c===h.c&&S.hero.r===h.r));hov.material.color.set(ok?0xe9b949:0xd7263d);
      if(sel.k==='t'&&ok){const it=S.inv[sel.i];if(it)showR=[wx(h.c),wz(h.r),stat(it).range]}}else hov.visible=false;
    if(!showR&&S.pick)showR=S.pick==='hero'?[S.hero.x,S.hero.z,heroStat().range]:[S.pick.x,S.pick.z,stat(S.pick).range];
    rng.visible=!!showR;if(showR){rng.position.set(showR[0],.1,showR[1]);rng.scale.setScalar(showR[2])}
    $('flash').style.opacity=S.mega*.6}
  if(composer&&GFX==='high')composer.render();else R.render(scene,cam);if(EVT&&EVT.fx.snow){const a=dust.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-.012;if(y<0)y=6.5;a.setY(i,y)}a.needsUpdate=true}else{dust.rotation.y=now*.01;dust.position.y=Math.sin(now*.3)*.15}
  if(S){const w=cv.clientWidth,hh=cv.clientHeight;for(const f of S.fl){const p=f.v.clone().project(cam);f.el.style.transform=`translate(${(p.x+1)/2*w}px,${(1-p.y)/2*hh}px) translate(-50%,-50%)`;f.el.style.opacity=Math.min(1,f.life*2)}}}
let last=performance.now(),skT=0,atT=0,bPh=-1;const RB=[];
function bulbs(t){const fl=S&&S.bulbFlash>0,boss=S&&S.rule&&S.on,ph=Math.floor(t*(fl?14:7));if(ph===bPh)return;bPh=ph;
  if(BULBS_IM){for(let i=0;i<BULB_POS.length;i++){const c=fl?(ph%2?BULB_C_ON:BULB_C_OFF):(i+ph)%3===0?(boss?BULB_C_RED:BULB_C_ON):BULB_C_OFF;BULBS_IM.setColorAt(i,c)}if(BULBS_IM.instanceColor)BULBS_IM.instanceColor.needsUpdate=true}
  RB.forEach((b,i)=>b.classList.toggle('on',fl?ph%2===0:(i+ph)%3===0))}
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;if(S&&S.hitstop>0)S.hitstop-=dt;else if(S&&started&&!S.paused&&!S.over&&!charmD.open&&!S.rlPick&&!ecoPause())for(let i=0;i<S.speed;i++)update(dt);if(S){S.bulbFlash=Math.max(0,S.bulbFlash-dt);ddTick(dt)}bulbs(n/1000);if(SCR==='game')render();skT+=dt;if(skT>.2){skT=0;skillUI();tutTick();if(S&&S.raid&&S.on&&!S.over){$('evB').textContent=raidText();$('sWave').textContent=Math.max(0,Math.ceil(S.raidT))+'초'}}atT+=dt;if(atT>.45){atT=0;autoTick()}requestAnimationFrame(loop)}
new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);if(composer)composer.setSize(w,h);cam.aspect=w/h;cam.fov=w/h<1.3?50:40;cam.updateProjectionMatrix()}).observe(stage);

// ================= 시작 / 종료 화면 =================
let startMode='stage',startMap=0;
function mapSvg(m){return`<svg viewBox="-1 -1 14 10" aria-hidden="true"><polyline points="${m.wp.map(([c,r])=>(c+.5)+','+(r+.5)).join(' ')}" fill="none" stroke="#c99a3a" stroke-width=".8" stroke-linejoin="round"/></svg>`}
function renderStart(){const ts=totalStars();if(startMode==='normal'&&ts<MAPS[startMap].need)startMap=0;if(startMode!=='normal'&&startMode!=='daily'&&!unl(startMode))startMode='normal';const fixed=startMode==='daily'?dailyMap:startMode==='raid'?raidMap:startMode==='mut'?mutMap:-1;
  const cards=MAPS.map((m,i)=>{const lock=fixed<0&&ts<m.need,on=fixed>=0?i===fixed:i===startMap,st=Math.min(3,+P.stars[m.id]||0);
    return`<button class="mapc ${on?'on':''}" data-i="${i}" ${lock||fixed>=0?'disabled':''}>${mapSvg(m)}<b>${m.n}</b><span class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span><small>${lock?`잠김 · 별 ${m.need}개 필요`:fixed>=0&&on?(startMode==='raid'?'이번 주 레이드 맵':startMode==='mut'?'이번 주 변형 맵':'오늘의 맵'):`목표 ${m.goal}웨이브`}</small></button>`}).join('');
  const dl=Object.keys(DEALERS).map(k=>{const D=DEALERS[k],own=P.own.dealers.includes(k),on=P.sel.dealer===k;return`<button class="dealer ${on?'on':''}" data-dealer="${k}"><b>${D.n}</b><small>${D.d}</small><em>${own?(on?'선택됨':'선택'):D.cost>0?`골드 칩 ${D.cost}으로 해금`:'출석 7일째 보상'}</em></button>`}).join('');
  const desc={stage:L('챕터 3개 · 스테이지 30개. 짧은 스테이지를 깨고 별 3개와 챕터 상자를 모으세요.','3 chapters, 30 short stages. Earn 3 stars and chapter chests.'),normal:L('슬롯으로 타워를 뽑고, 럭키 참과 시너지로 조합을 터뜨리세요.','Spin for towers, then chain lucky charms and synergies into jackpots.'),daily:`모두 같은 맵·웨이브·슬롯 순서로 겨뤄요 · ${today} · 점수 산식은 모두 같고, 각자의 영지·연구 버프가 실제 플레이 수치에 반영돼요`,raid:`${raidBoss}에게 120초 동안 최대한 많은 피해를 입히세요 · ${weekId}`,mut:`이번 주 변형 「${MUT.n}」: ${MUT.d} · 웨이브 10 도달 시 골드 칩 300`}[startMode];
  const live=!!(S&&started&&!S.over),D=DEALERS[P.sel.dealer]||DEALERS.classic;
  // ---- v10 히어로 (텍스트 최소화 · CTA 1개) ----
  const st=stgInfo(P.stg.sel),c0=STGC||st.c,chN=CHAP[c0-1];
  const modeLbl={stage:L('스테이지','Stages'),normal:L('무한','Endless'),daily:L('도전','Daily'),raid:L('레이드','Raid'),mut:L('변형','Mutator')};
  const eyebrow=startMode==='stage'?`${L('챕터','Chapter')} ${c0} · ${chN.n}`:startMode==='daily'?L('오늘의 도전','Daily challenge'):startMode==='raid'?`${raidBoss} · ${weekId}`:startMode==='mut'?`${L('주간 변형','Mutator')} · ${MUT.n}`:L('무한 모드','Endless');
  const title=startMode==='stage'?`${L('스테이지','Stage')} ${st.key}`:startMode==='daily'?today.replace(/-/g,'.'):startMode==='raid'?L('주간 레이드','Weekly raid'):startMode==='mut'?MUT.n:L('무한 모드','Endless');
  const sub=startMode==='stage'?`★ <b>${chapStars(c0)}/30</b> · ${st.goal}${L('웨이브',' waves')} · ${L('시작 코인','coins')} ${st.coins}${st.boss?' · '+L('챕터 보스','chapter boss'):''}`
    :startMode==='daily'?`${L('모두 같은 맵·순서','same map, same order')} · ${L('웨이브','wave')} ${MAPS[dailyMap].goal}`
    :startMode==='raid'?`${raidBoss} · 120${L('초','s')}`
    :startMode==='mut'?MUT.d:`${L('웨이브','wave')} ${MAPS[startMap].goal} · ${L('보유 별','stars')} ${ts}`
  const goLbl=live?L('새 게임','New game'):startMode==='stage'?`${st.key} ${L('플레이','Play')}`:startMode==='daily'?L('도전 시작','Start daily'):L('게임 시작','Start');
  const modes=`
    <div class="hModes">${[['stage',modeLbl.stage],['normal',modeLbl.normal],['daily',modeLbl.daily],['raid',modeLbl.raid],['mut',modeLbl.mut]].map(([k,n])=>{
      const lockd=k!=='normal'&&k!=='daily'&&!unl(k),dailyLock=k==='daily'&&!unl(k);
      return`<button data-m="${k}" class="${startMode===k?'on':''}" ${lockd?'disabled':''} title="${lockd?`${L('웨이브','Wave')} ${UNL_NEED[k]} ${L('달성 시 해금','to unlock')}`:dailyLock?`${L('잠김 · 설명은 볼 수 있어요','Locked · preview')}`:''}">${n}${lockd?' 🔒':''}</button>`}).join('')}</div>`;
  $('playC').innerHTML=`${live?`<div class="resume"><span><b>${L('진행 중인 판','Run in progress')}</b> · ${esc(MAP.n)} · ${L('웨이브','Wave')} ${S.wave} · ${L('점수','Score')} ${S.score}</span><button class="big" id="resumeB">${L('이어하기','Resume')}</button></div>`:''}
    <div class="hTop"><p class="hEyebrow">${EVT?`${EVT.n} · ${EVT.to.slice(5).replace('-','/')}까지`:`7 7 7 · ${L('잭팟을 터뜨려라','hit the jackpot')}`}</p><h2 class="hTitle">${title}</h2><p class="hSub">${sub}</p></div>
    <div class="hBot">${modes}<div class="hCtaRow"><button class="big cta" id="goB" ${startMode==='daily'&&!unl('daily')?'disabled':''}>${startMode==='daily'&&!unl('daily')?L(`웨이브 ${UNL_NEED.daily} 클리어 시 해금`,`Clear wave ${UNL_NEED.daily}`):goLbl}</button>${live?`<span class="hEvt">${L('새 게임을 시작하면 진행 중인 판은 끝나요','A new game ends the current run')}</span>`:''}</div></div>`;
  if($('playD'))$('playD').innerHTML=`${startMode==='stage'?stageHtml():`<div class="maps">${cards}</div>${startMode==='normal'?stakeRow():''}${startMode==='daily'?dailyHtml():''}`}
    <div class="hMeta"><span class="perks">${PERKS.map(p=>`<span class="${ts>=p.need?'on':''}">★${p.need} ${p.n}</span>`).join('')}</span>
      <span class="dsel">💎 ${L('영구 코인','Meta coins')} <b>${fmt(P.bank||0)}</b></span><button class="ghost" data-tab="shop">${L('영구 강화','Permanent upgrades')}</button>
      <span class="dsel">${L('딜러','Dealer')} <b>${D.n}</b> · ${D.d}</span><button class="ghost" data-tab="dealer">${L('딜러 바꾸기','Change')}</button></div>`;
  $('dealerC').innerHTML=`<p class="note2">${L('보유 골드 칩','Gold chips')} <b>${P.chips}</b> · ${L('고른 딜러는 다음 판부터 테이블에 나와요','Your pick joins from the next run')}</p><div class="dealers">${dl}</div>`}
function gameOver(){feverEnd(true);ecoEnd();bankRun();S.res={win:false};S.over=true;S.on=false;S.slot='idle';if(TS>=0)endTut(false);recordRun();gainChips(5+S.wave,true);if(S.score>P.best){P.best=S.score;saveMeta()}submitScore();
  $('over').innerHTML=S.stg?stageFailHtml():`<h2>GAME OVER</h2><p>${S.daily?'오늘의 도전 · ':''}${MAP.n} · 웨이브 ${S.wave}까지 버텼어요</p><p style="font-size:22px;color:var(--ink)">점수 ${S.score}${S.runStars?` · <span class="stars">${'★'.repeat(S.runStars)}</span>`:''}</p><p>최고 점수 ${P.best} · 보유 별 ${totalStars()}개 · 골드 칩 ${P.chips}</p><div class="row2"><button class="big" id="cardB">공유 카드</button><button class="big alt" id="shareB">도전장 공유</button><button class="big alt" id="homeB">메인으로</button></div>`;
  depLine();$('over').hidden=false;stage.classList.add('menu');SX.gameOver();AU.setLevel(0);ui();recipesUI();mpPresence(true)}
const onStartClick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='resumeB')return showScreen('game');if(b.dataset.ch){STGC=+b.dataset.ch;return renderStart()}if(b.dataset.sg){P.stg.sel=b.dataset.sg;saveSoon();SX.click();return renderStart()}if(b.dataset.chest)return claimChest(b.dataset.chest);
  if(b.dataset.next)return startStage(b.dataset.next);if(b.dataset.retry)return startStage(b.dataset.retry);if(b.id==='stagesB'){startMode='stage';STGC=stgInfo(P.stg.sel).c;renderStart();showScreen('lobby');return lobbyTab('play')}if(b.dataset.tab)return lobbyTab(b.dataset.tab);
  if(b.dataset.m){startMode=b.dataset.m;renderStart()}else if(b.dataset.i){startMap=+b.dataset.i;renderStart()}else if(b.id==='goB'){if(startMode==='stage')startStage(P.stg.sel);else newRun(startMode,startMap)}else if(b.id==='homeB'){renderStart();showScreen('lobby')}else if(b.id==='shareB')return shareResult();else if(b.dataset.stake){startStake+=+b.dataset.stake;renderStart()}else if(b.dataset.dealer)pickDealer(b.dataset.dealer);else if(b.id==='cardB')openCard()};$('over').addEventListener('click',onStartClick);$('playC').addEventListener('click',onStartClick);$('dealerC').addEventListener('click',onStartClick);

// ================= 입력 =================
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),ground=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3();
function cellAt(ev){const b=cv.getBoundingClientRect();ndc.set((ev.clientX-b.left)/b.width*2-1,-(ev.clientY-b.top)/b.height*2+1);ray.setFromCamera(ndc,cam);
  const objs=S.towers.map(t=>t.g);if(S.hero&&S.hero.g)objs.push(S.hero.g);const th=ray.intersectObjects(objs,true)[0];
  if(th){let o=th.object;while(o&&!o.userData.tw&&!o.userData.hero)o=o.parent;if(o)return o.userData.hero?{c:S.hero.c,r:S.hero.r}:{c:o.userData.tw.c,r:o.userData.tw.r}}
  if(!ray.ray.intersectPlane(ground,hit))return null;const c=Math.floor(hit.x+6),r=Math.floor(hit.z+4);return c>=0&&r>=0&&c<COLS&&r<ROWS?{c,r}:null}
let drag=null;
cv.addEventListener('pointerdown',ev=>{drag={x:ev.clientX,y:ev.clientY,moved:false};cv.setPointerCapture(ev.pointerId)});
cv.addEventListener('pointermove',ev=>{if(drag){const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>7)drag.moved=true;
    if(drag.moved){camS.tth-=dx*.008;camS.tph=Math.max(.25,Math.min(1.2,camS.tph-dy*.006));drag.x=ev.clientX;drag.y=ev.clientY;if(S)S.hover=null;return}}
  if(ev.pointerType==='mouse'&&S&&started)S.hover=cellAt(ev)});
cv.addEventListener('pointerup',ev=>{const d=drag;drag=null;if(d&&!d.moved&&S&&started)onCell(cellAt(ev))});
cv.addEventListener('pointerleave',()=>{if(S)S.hover=null});
cv.addEventListener('wheel',ev=>{ev.preventDefault();camS.tr=Math.max(7,Math.min(24,camS.tr*(1+ev.deltaY*.001)))},{passive:false});
$('zin').onclick=()=>{camS.tr=Math.max(7,camS.tr*.85)};$('zout').onclick=()=>{camS.tr=Math.min(24,camS.tr*1.18)};$('cres').onclick=()=>{camS.tth=0;camS.tph=.80;camS.tr=11.9};
function afterTowersChanged(){recalcSyn();invUI();infoUI();ui()}
function onCell(h){if(!h||S.over)return;const{c,r}=h,tw=S.towers.find(t=>t.c===c&&t.r===r),sel=S.sel,isHero=S.hero.c===c&&S.hero.r===r;
  if(sel&&sel.k==='hero'){if(PATH.has(c+','+r)||occupied(c,r))return toast('빈칸에만 이동할 수 있어요');const hr=S.hero;Object.assign(hr,{c,r,x:wx(c),z:wz(r)});hr.g.position.set(hr.x,0,hr.z);S.sel=null;S.pick='hero';burst(hr.x,.4,hr.z,10,'#e9b949');infoUI();return}
  if(sel&&sel.k==='t'){const it=S.inv[sel.i];
    if(PATH.has(c+','+r))return toast('길 위에는 놓을 수 없어요');if(isHero)return toast('딜러가 서 있는 칸이에요');
    if(tw){if(!TYPES[tw.t].myth&&tw.t===it.t&&tw.l===it.l&&tw.l<5){tw.l++;S.inv.splice(sel.i,1);buildTower(tw);burst(tw.x,.8,tw.z,24,TYPES[tw.t].col);
        toast(`합성 성공! ${TYPES[tw.t].n} Lv${tw.l}${tw.l===3?' · 업그레이드 분기 선택 가능':tw.l===4?' · 장비 슬롯 +1':''}`);if(ch('merger')){S.coins+=10;float(tw.x,1,tw.z,'+10','#e9b949')}SX.merge();mission('merge');S.pick=tw}
      else return toast(TYPES[tw.t].myth?'신화 타워는 합성할 수 없어요':tw.l>=5?'이미 최대 레벨이에요':'같은 종류·같은 레벨만 합성돼요')}
    else{const t={t:it.t,l:it.l,c,r,x:wx(c),z:wz(r),cd:0,kills:0,gear:[],path:null};buildTower(t);S.towers.push(t);S.inv.splice(sel.i,1);S.picks[t.t]=(S.picks[t.t]||0)+1;SX.place();burst(t.x,.3,t.z,10,'#e9b949');S.pick=t.l>=3?t:null}
    S.sel=null;afterTowersChanged();return}
  if(sel&&sel.k==='g'){if(!tw)return toast('장비는 타워 위에 장착해요');if(tw.gear.length>=slots(tw))return toast(tw.l<4&&!TYPES[tw.t].myth?'슬롯이 가득 찼어요 (Lv4부터 2칸)':'슬롯이 가득 찼어요');
    const k=S.ginv[sel.i];if(has(tw,k))return toast('같은 장비는 중복 장착할 수 없어요');tw.gear.push(k);S.ginv.splice(sel.i,1);buildTower(tw);toast(`${TYPES[tw.t].n}에 ${GEAR[k].n} 장착!`);SX.equip();mission('equip');S.sel=null;S.pick=tw;invUI();infoUI();return}
  if(sel&&sel.k==='move'){const src=sel.tw;if(PATH.has(c+','+r)||occupied(c,r))return toast('길이 아닌 빈칸으로만 옮길 수 있어요');Object.assign(src,{c,r,x:wx(c),z:wz(r)});buildTower(src);S.sel=null;S.pick=src;SX.place();burst(src.x,.4,src.z,10,'#e9b949');afterTowersChanged();return}
  const src=sel&&sel.k==='merge'?sel.tw:(S.pick&&S.pick!=='hero'?S.pick:null);
  if(src&&tw&&tw!==src&&canMerge(src,tw)){boardMerge(src,tw);return}
  if(sel&&sel.k==='merge'){S.sel=null;if(!tw||tw===src){infoUI();return toast('합치기를 취소했어요')}return toast('같은 종류·같은 레벨 타워끼리만 합쳐져요')}
  S.pick=isHero?'hero':tw||null;infoUI()}
const canMerge=(a,b)=>!TYPES[a.t].myth&&a.t===b.t&&a.l===b.l&&b.l<5;
function boardMerge(src,dst){dst.l++;for(const k of src.gear){if(dst.gear.length<slots(dst)&&!has(dst,k))dst.gear.push(k);else if(S.ginv.length<GMAX())S.ginv.push(k)}
  if(dst.path==null&&src.path!=null)dst.path=src.path;dst.kills+=src.kills;scene.remove(src.g);S.towers.splice(S.towers.indexOf(src),1);buildTower(dst);S.sel=null;S.pick=dst;
  burst(dst.x,.8,dst.z,24,TYPES[dst.t].col);SX.merge();mission('merge');if(ch('merger')){S.coins+=10;float(dst.x,1,dst.z,'+10','#e9b949')}
  toast(`합성 성공! ${TYPES[dst.t].n} Lv${dst.l}${dst.l===3?' · 업그레이드 분기 선택 가능':dst.l===4?' · 장비 슬롯 +1':''}`);afterTowersChanged()}
function onInv(ev){const b=ev.target.closest('button');if(!b||!S)return;const k=b.dataset.k,i=+b.dataset.i;
  if(k==='t'&&S.sel&&S.sel.k==='t'&&S.sel.i!==i){const a=S.inv[S.sel.i],c=S.inv[i];if(a&&c&&a.t===c.t&&a.l===c.l&&a.l<5){c.l++;S.inv.splice(S.sel.i,1);S.sel={k:'t',i:S.inv.indexOf(c)};SX.merge();mission('merge');if(ch('merger'))S.coins+=10;toast(`인벤토리 합성! ${TYPES[c.t].n} Lv${c.l}`);invUI();infoUI();ui();return}}
S.sel=S.sel&&S.sel.k===k&&S.sel.i===i&&TS<0?null:{k,i};S.pick=null;invUI();infoUI()}
$('inv').addEventListener('click',onInv);$('ginv').addEventListener('click',onInv);
$('info').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!S)return;const p=S.pick;if(b.dataset.autop)return autoPlaceSel();if(b.dataset.imerge)return invQuickMerge();if(b.dataset.qmerge&&p&&p!=='hero')return boardQuickMerge(p);
  if(b.dataset.move){S.sel={k:'hero'};infoUI();return}
  if(b.dataset.mergeb&&p&&p!=='hero'){S.sel={k:'merge',tw:p};infoUI();return}if(b.dataset.moveb&&p&&p!=='hero'){S.sel={k:'move',tw:p};infoUI();return}if(!p||p==='hero')return;
  if(b.dataset.path){p.path=+b.dataset.path;buildTower(p);toast(`${TYPES[p.t].n}: ${PATHS[p.t][p.path].n} 선택!`);SX.levelUp();burst(p.x,1,p.z,20,'#b98bff')}
  else if(b.dataset.sell){for(const k of p.gear)if(S.ginv.length<GMAX())S.ginv.push(k);S.coins+=sellVal(p);scene.remove(p.g);S.towers.splice(S.towers.indexOf(p),1);S.pick=null;toast('타워 판매 완료 · 장비는 돌려받았어요');recalcSyn();invUI()}
  else if(b.dataset.un){if(S.ginv.length>=GMAX())return toast('장비칸이 가득 찼어요');S.ginv.push(p.gear.splice(+b.dataset.un,1)[0]);buildTower(p);invUI()}
  infoUI();ui()});
$('recipes').addEventListener('click',ev=>{const b=ev.target.closest('[data-craft]');if(b)craft(+b.dataset.craft)});
function craft(ci){if(!S||S.over)return;const rc=RECIPES[ci],used=findRecipe(rc);if(!used)return;
  const at=used[0];for(const t of used){for(const k of t.gear)if(S.ginv.length<GMAX())S.ginv.push(k);scene.remove(t.g);S.towers.splice(S.towers.indexOf(t),1)}
  const t={t:rc.to,l:1,c:at.c,r:at.r,x:at.x,z:at.z,cd:0,kills:0,gear:[],path:null};buildTower(t);S.towers.push(t);S.pick=t;
  burst(t.x,1,t.z,60,'#b98bff');SX.mythic();mission('mythic');S.stats.mythics++;feverAdd(35);P.tot.mythics++;stamp('MYTHIC!');S.hitstop=.15;toast(`신화 타워 탄생! ${TYPES[rc.to].n}`);$('marq').textContent='MYTHIC!';$('marq').classList.add('win');mpSend('attack',{n:5,kind:'tank'});afterTowersChanged()}
$('hn').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!S)return;const i=+b.dataset.r;if(S.slot==='pending')nudge(i);else toggleHold(i)});
$('spinB').onclick=spin;$('waveB').onclick=startWave;
$('sk0').onclick=()=>useSkill(0);$('sk1').onclick=()=>useSkill(1);$('sk2').onclick=()=>useSkill(2);
$('shopB').onclick=()=>{if(!S||S.on)return;shopUI();shopD.showModal()};$('shopX').onclick=()=>shopD.close();$('items').addEventListener('click',ev=>{const b=ev.target.closest('[data-buy]');if(b)buy(b.dataset.buy)});
$('choices').addEventListener('click',ev=>{const b=ev.target.closest('[data-c]');if(b)takeCharm(b.dataset.c)});charmD.addEventListener('cancel',ev=>ev.preventDefault());
$('pauseB').onclick=()=>{if(!S)return;S.paused=!S.paused;$('pauseB').textContent=S.paused?L('계속하기','Resume'):L('일시정지','Pause');$('pz').hidden=!S.paused};
$('speedB').onclick=()=>{if(!S)return;S.speed=S.speed%3+1;$('speedB').textContent=L(`속도 ${S.speed}배`,`Speed x${S.speed}`)};
$('autoB').onclick=()=>{AUTO=!AUTO;audUI();$('autoB').classList.toggle('on',AUTO);if(AUTO)toast('방치 모드: 스핀·배치·장착·웨이브를 자동으로 진행해요')};
const audUI=()=>{const o=v=>v?L('켬','On'):L('끔','Off');$('sfxB').textContent=`${L('효과음','SFX')}: ${o(AU.sfxOn)}`;$('musB').textContent=`${L('음악','Music')}: ${o(AU.musOn)}`;$('gfxB').textContent=`${L('그래픽','Graphics')}: ${GFX==='high'?L('고화질','High'):L('절전','Saver')}`;$('autoB').textContent=`${L('방치 모드','Idle mode')}: ${o(AUTO)}`;$('waveB').textContent=$('waveB').textContent};
$('sfxB').onclick=()=>{AU.setSfx(!AU.sfxOn);audUI()};$('musB').onclick=()=>{AU.setMusic(!AU.musOn);audUI()};$('gfxB').onclick=()=>{GFX=GFX==='high'?'low':'high';try{localStorage.setItem('jpd3-gfx',GFX)}catch(e){}applyGfx();audUI()};
document.addEventListener('click',ev=>{if(ev.target.closest('button'))SX.click()},true);
addEventListener('keydown',ev=>{if(SCR!=='game'||!S||!started||S.over)return;const tg=ev.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;
  if(S.rlPick){if(/^Digit[123]$/.test(ev.code)){const b=$('rlCards').children[+ev.code.slice(5)-1];if(b)rlTake(b.dataset.rc)}else if(ev.code==='Escape')rlSkip();return}
  if(shopD.open||charmD.open)return;if(tg==='BUTTON'&&(ev.code==='Space'||ev.code==='Enter'))return;
  if(ev.code==='Space'){ev.preventDefault();spin()}else if(ev.code==='Enter')startWave();else if(ev.code==='KeyQ')useSkill(0);else if(ev.code==='KeyW')useSkill(1);else if(ev.code==='KeyE')useSkill(2);else if(ev.code==='KeyA')autoPlaceSel();else if(ev.code==='KeyM')mergeAll();else if(ev.code==='KeyR')craftReady();
  else if(/^Digit[123]$/.test(ev.code)){const i=+ev.code.slice(5)-1;if(S.slot==='pending')nudge(i);else toggleHold(i)}});

// ================= 랭킹 (공유 저장소) =================
const LB={all:[],daily:[],tab:'all'};let MYS=null;
function lbNote(t){$('lbN').textContent=t}
async function renderLB(){const list=LB[LB.tab],ol=$('lb');
  let names={};if(USER&&list.length){try{names=await USER.profiles(list.map(d=>d.id))}catch(e){}}
  ol.textContent='';list.forEach((d,i)=>{const li=document.createElement('li');if(d.id===UID||d.local)li.className='me';
    const sc=LB.tab==='all'?Number(d.best)||0:Number(d.dScore)||0,wv=LB.tab==='all'?Number(d.bestWave)||0:Number(d.dWave)||0;
    const cells=[['rk',String(i+1)],['nm',((names[d.id]&&names[d.id].name)||d.nm||'플레이어')+(typeof d.title==='string'&&TITLES[d.title]?' · '+TITLES[d.title]:'')],['sc',sc.toLocaleString('ko-KR')],['wv','W'+wv]];
    for(const[c,t]of cells){const s=document.createElement('span');s.className=c;s.textContent=t;li.appendChild(s)}ol.appendChild(li)});
  if(DB)lbNote(list.length?(LB.tab==='daily'?`${today} 기록 · 게임이 끝나면 자동 등록돼요`:'게임이 끝나면 최고 기록이 자동 등록돼요'):'아직 기록이 없어요. 첫 기록의 주인공이 되어 보세요!')}
function lbInit(){if(!DB){localLB();return}
  const tm=setTimeout(()=>lbNote('랭킹 서버에 아직 연결하지 못했어요.'),10000);
  DB.collection('scores').orderBy('best','desc').limit(20).onSnapshot(s=>{clearTimeout(tm);LB.all=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));renderLB()},()=>{clearTimeout(tm);lbNote('랭킹을 불러오지 못했어요.')});
  DB.collection('scores').where('dDate','==',today).orderBy('dScore','desc').limit(20).onSnapshot(s=>{LB.daily=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));if(LB.tab==='daily')renderLB()},()=>{});
  if(UID){DB.doc('scores/'+UID).onSnapshot(s=>{MYS=s.exists?s.data():null},()=>{});
    DB.doc('data/users/'+UID+'/meta').get().then(s=>{if(!s.exists){saveMeta();return}const d=cleanMeta(s.data());
      for(const m of MAPS)d.stars[m.id]=Math.max(d.stars[m.id],+P.stars[m.id]||0);d.best=Math.max(d.best,P.best);
      if(d.ts>P.ts){const keepSeen=P.lastSeen;P=d;P.lastSeen=Math.max(keepSeen,d.lastSeen);try{localStorage.setItem('jpd3-meta',JSON.stringify(P))}catch(e){}applyCos();metaUI();if(!started||(S&&S.over&&$('goB')))renderStart()}else saveMeta()}).catch(()=>{});
    DB.collection('raid').where('week','==',weekId).limit(500).onSnapshot(s=>{RAIDS=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));MYR=RAIDS.find(r=>r.id===UID)||null;renderRaid()},()=>{});
    DB.collection('maps').orderBy('at','desc').limit(12).onSnapshot(s=>{CMAPS=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));renderMaps()},()=>{})}
  else{DB.collection('raid').where('week','==',weekId).limit(500).onSnapshot(s=>{RAIDS=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));renderRaid()},()=>{});
    DB.collection('maps').orderBy('at','desc').limit(12).onSnapshot(s=>{CMAPS=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));renderMaps()},()=>{})}}
function submitScore(){if(!DB||!UID||S.mut)return;const cur=MYS||{},s=S.score;const body={best:Math.max(Number(cur.best)||0,s),bestWave:(Number(cur.best)||0)>=s?Number(cur.bestWave)||0:S.wave,
    dDate:typeof cur.dDate==='string'?cur.dDate:'',dScore:Number(cur.dScore)||0,dWave:Number(cur.dWave)||0,title:TITLES[P.sel.title]?P.sel.title:'',at:Date.now()};
  if(S.daily&&(body.dDate!==today||s>body.dScore)){body.dDate=today;body.dScore=s;body.dWave=S.wave}
  if(body.best===(Number(cur.best)||0)&&body.dScore===(Number(cur.dScore)||0)&&body.dDate===cur.dDate&&body.title===cur.title)return;
  DB.doc('scores/'+UID).set(body).catch(e=>{lbNote(e&&e.code==='invalid_argument'?'랭킹 등록은 아티팩트 기여자 이상만 할 수 있어요.':'기록을 저장하지 못했어요.')})}
$('lbTabs').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;LB.tab=b.dataset.t;for(const x of $('lbTabs').children)x.classList.toggle('on',x===b);renderLB()});

// ================= 멀티플레이 (실시간 룸) =================
const MP={room:null,mode:'pvp',code:'',last:'',offs:[]};
function mpNote(t){$('mpN').textContent=t}
function mpPresence(force){if(!MP.room)return;const st={mode:MP.mode,wave:S?S.wave:0,life:S?Math.max(0,S.life):0,score:S?S.score:0,alive:!!(S&&started&&!S.over),uid:UID||null};
  const js=JSON.stringify(st);if(!force&&js===MP.last)return;MP.last=js;MP.room.presence({st}).catch(()=>{})}
setInterval(()=>mpPresence(),800);
async function renderPeers(peers){let names={};const ids=peers.map(p=>p.by||(p.presence&&p.presence.st&&typeof p.presence.st.uid==='string'?p.presence.st.uid:null)).filter(Boolean);
  if(USER&&ids.length){try{names=await USER.profiles(ids)}catch(e){}}
  const box=$('peers');box.textContent='';
  const head=document.createElement('div');head.className='peer';const hs=document.createElement('span');hs.textContent=`방 ${MP.code} · ${peers.length}명`;const lv=document.createElement('button');lv.className='leave';lv.textContent='나가기';lv.onclick=mpLeave;head.append(hs,lv);box.appendChild(head);
  for(const p of peers){const st=(p.presence&&p.presence.st)||{},id=p.by||(typeof st.uid==='string'?st.uid:null);
    const row=document.createElement('div');row.className='peer'+(st.alive===false&&st.wave?' out':'');
    const a=document.createElement('span');a.textContent=((id&&names[id]&&names[id].name)||'플레이어')+(p.sameTab?' (나)':'')+(st.mode&&st.mode!==MP.mode?' · 다른 모드':'');
    const b=document.createElement('span');b.className='st';b.textContent=st.alive===false&&st.wave?`탈락 · W${Number(st.wave)||0} · ${Number(st.score)||0}점`:`W${Number(st.wave)||0} · 라이프 ${Number(st.life)||0} · ${Number(st.score)||0}점`;
    row.append(a,b);box.appendChild(row)}}
function onAttack(msg){if(msg.isMe)return;const d=msg.data||{};if(d.mode!=='pvp'||MP.mode!=='pvp'||!S||!started||S.over)return;
  const n=Math.max(1,Math.min(8,Math.floor(Number(d.n))||1)),kind=['fast','norm','tank'].includes(d.kind)?d.kind:'fast',items=Array(n).fill('atk:'+kind);
  if(S.on)S.q.push(...items);else S.pendingAtk.push(...items);toast(`상대가 칩 ${n}개를 보냈어요!${S.on?'':' (다음 웨이브)'}`);SX.alarm()}
function onGift(msg){if(msg.isMe)return;const d=msg.data||{};if(d.mode!=='coop'||MP.mode!=='coop'||!S||!started||S.over)return;const c=Math.max(1,Math.min(30,Math.floor(Number(d.coins))||1));S.coins+=c;toast(`팀원이 코인 ${c}개를 보냈어요!`);SX.coin(5);ui()}
function mpSend(topic,data){if(!MP.room)return;if(topic==='attack'&&MP.mode!=='pvp')return;if(topic==='gift'&&MP.mode!=='coop')return;
  MP.room.emit(topic,Object.assign({},data,{mode:MP.mode})).catch(e=>{if(e&&e.code==='not_permitted')mpNote('공격·선물을 보내려면 아티팩트 기여자 이상 권한이 필요해요. 상태 공유는 계속돼요.')})}
async function mpJoin(code){if(!ROOM)return mpNote('실시간 멀티플레이 서버에 연결되지 않았어요. 혼자서는 모든 모드를 플레이할 수 있어요.');
  code=code.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);if(code.length<3)return mpNote('방 코드는 영문·숫자 3자 이상이에요.');
  await mpLeave();mpNote('입장 중…');try{const r=await ROOM.join('jpd-'+code);MP.room=r;MP.code=code;MP.last='';
    MP.offs=[r.onPeers(c=>renderPeers(c.peers)),r.on('attack',onAttack),r.on('gift',onGift),r.on('emote',onEmote)];$('emoT').hidden=false;mpPresence(true);mpNote(MP.mode==='pvp'?'대전 모드: 같은 코드의 친구에게 링크를 보내세요.':'협동 모드: 잭팟과 웨이브 클리어 때 팀원에게 코인을 보내요.')}
  catch(e){mpNote('입장하지 못했어요'+(e&&e.code==='not_permitted'?' (이 화면에서는 방을 쓸 수 없어요)':'. 잠시 뒤 다시 시도해 주세요.'))}}
async function mpLeave(){if(!MP.room)return;MP.offs.forEach(f=>{try{f()}catch(e){}});const r=MP.room;MP.room=null;try{await r.leave()}catch(e){}$('peers').textContent='';$('emoT').hidden=true;$('emoG').hidden=true;mpNote('방에서 나왔어요.')}
$('mpF').addEventListener('submit',ev=>{ev.preventDefault();mpJoin($('mpC').value)});
$('mpMode').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;MP.mode=b.dataset.m;for(const x of $('mpMode').children)x.classList.toggle('on',x===b);mpPresence(true)});

// ================= 시작 =================
function init(){const rb=document.querySelector('.reels');const pos=[];for(let k=0;k<10;k++)pos.push([3+k*94/9,0]);for(let k=1;k<5;k++)pos.push([100,k*20]);for(let k=0;k<10;k++)pos.push([97-k*94/9,100]);for(let k=1;k<5;k++)pos.push([0,100-k*20]);
  for(const[x,y]of pos){const b=document.createElement('span');b.className='bulb';b.style.left=`calc(${x}% + ${x===0?7:x===100?-7:0}px)`;b.style.top=`calc(${y}% + ${y===0?7:y===100?-7:0}px)`;rb.appendChild(b);RB.push(b)}
  applyGfx();audUI();mkImgs();try{citySeed()}catch(e){}setMap(0);for(let i=0;i<3;i++)$('r'+i).firstChild.src=IMG.seven;
  $('legend').innerHTML=BASE.map(k=>`<span><img src="${IMG[k]}" alt="">${TYPES[k].n} · ${TYPES[k].d}</span>`).join('');
  $('glegend').innerHTML=GK.map(k=>`<span><img src="${GIMG[k]}" alt="">${GEAR[k].n} · ${GEAR[k].d}</span>`).join('');
  chipsUI();recipesUI();applyCos();if(EVT&&EVT.fx.snow){dust.material.color.set(0xffffff);dust.material.size=.08}metaUI();renderStart();showScreen('lobby');$('sBest').textContent=P.best;requestAnimationFrame(loop);offlineVault();
  const c=window.claude;if(c&&typeof c.use==='function'){Promise.all([c.use('user'),c.use('db'),c.use('room'),c.use('downloads'),c.use('desktop')]).then(async([u,d,r,dl,dk])=>{USER=u;DB=d;ROOM=r;DLS=dl;DESK=dk;if(USER)UID=await USER.id();lbInit();deskInit();statsInit()}).catch(()=>lbInit())}else lbInit()}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(init,init);

// ================= 라이브 운영 기능: 출석·미션·방치·공유·레이드·딜러·시즌·이벤트·맵 에디터 =================
let RAIDS=[],MYR=null,CMAPS=[],DLS=null;
const shopMul=()=>(EVT&&EVT.fx.shop?EVT.fx.shop:1)*(S&&started?1+S.wave*.05:1);
const chipMul=()=>(EVT&&EVT.fx.chips?EVT.fx.chips:1)*(P.comeback>=today?2:1);
function gainChips(n,quiet){n=Math.floor(n*chipMul());P.chips+=n;if(!quiet)toast(`골드 칩 +${n}`);pop('sChip');saveSoon();metaSoon();return n}
function addXp(n){ensureSeason();const before=seasonTier();P.season.xp+=n*(EVT&&EVT.fx.xp?EVT.fx.xp:1);const after=seasonTier();if(after>before){toast(`시즌 패스 티어 ${after} 달성! 보상을 받으세요`);SX.levelUp()}saveSoon();metaSoon()}
function ensureSeason(){const id=today.slice(0,7);if(P.season.id!==id)P.season={id,xp:0,claimed:[]}}
const seasonTier=()=>Math.min(SEASON_RW.length,Math.floor(P.season.xp/TIER_XP));
function ensureMissions(){if(P.miss.date===today&&P.miss.list.length)return;const r=mulberry(hashStr('miss-'+today)),keys=Object.keys(MISS),list=[];
  while(list.length<3){const k=keys.splice(Math.floor(r()*keys.length),1)[0],g=MISS[k].g;list.push({k,g:g[Math.floor(r()*g.length)],p:0})}P.miss={date:today,list,claimed:[],bonus:false}}
function mission(k,n=1){ensureMissions();for(const m of P.miss.list){if(m.k!==k||m.p>=m.g)continue;m.p=Math.min(m.g,m.p+n);if(m.p>=m.g){toast(`미션 완료: ${MISS[k].n.replace('{n}',m.g)} · 보상 받기`);SX.equip()}}saveSoon();metaSoon()}
function claimMission(i){const m=P.miss.list[i];if(!m||m.p<m.g||P.miss.claimed.includes(i))return;P.miss.claimed.push(i);gainChips(60);addXp(60);SX.buy();metaUI()}
function claimBonus(){if(P.miss.bonus||P.miss.claimed.length<3)return;P.miss.bonus=true;gainChips(100);SX.charm();metaUI()}
function claimAtt(){if(P.att.last===today)return;P.att.day=P.att.day>=7?1:P.att.day+1;P.att.last=today;streakUp();const d=P.att.day;
  if(d===7&&!P.own.dealers.includes('magician')){P.own.dealers.push('magician');toast('출석 7일째: 마술사 딜러 해금!');SX.mythic()}else gainChips(ATT[d-1]);SX.buy();saveMeta();metaUI();if(!started||(S&&S.over&&$('goB')))renderStart()}
function claimSeason(){ensureSeason();const t=seasonTier();let got=0;for(let i=0;i<t;i++){if(P.season.claimed.includes(i))continue;P.season.claimed.push(i);const[k,v]=SEASON_RW[i];got++;
    if(k==='chips')P.chips+=Math.floor(v*chipMul());else if(k==='felt'&&!P.own.felts.includes(v))P.own.felts.push(v);else if(k==='title'&&!P.own.titles.includes(v))P.own.titles.push(v)}
  if(got){toast(`시즌 보상 ${got}개 받음!`);SX.charm();saveMeta();metaUI()}}
function pickDealer(k){const D=DEALERS[k];if(!D)return;if(P.own.dealers.includes(k)){P.sel.dealer=k;toast(`${D.n}: “${D.line}”`)}
  else if(D.cost>0){if(P.chips<D.cost)return toast(`골드 칩이 ${D.cost-P.chips}개 부족해요`);P.chips-=D.cost;P.own.dealers.push(k);P.sel.dealer=k;toast(`${D.n} 해금!`);SX.mythic()}
  else return toast('출석 체크 7일째에 해금돼요');saveMeta();metaUI();renderStart()}
let muT=0;function metaSoon(){if(muT)return;muT=setTimeout(()=>{muT=0;metaUI()},600)}
function metaUI(){CVER++;achCheck();if($('permC'))permUI();$('sChip').textContent=P.chips;if($('sStar'))$('sStar').textContent=totalStars();$('titleL').textContent=TITLES[P.sel.title]?`[${TITLES[P.sel.title]}]`:'';renderAtt();renderSeason();renderRaid();renderMaps();renderCodex();renderStats();renderShopC();renderCap();renderEvt();renderEstate();if(LTAB==='city')renderCity();applyLang();lobbyDots()}
function renderAtt(){ensureMissions();const shown=P.att.day>=7&&P.att.last!==today?0:P.att.day,can=P.att.last!==today;
  const days=ATT.map((v,i)=>{const d=i+1,lab=d===7?(P.own.dealers.includes('magician')?`${v}칩`:'마술사 딜러'):`${v}칩`;return`<div class="day ${d<=shown?'done':can&&d===shown+1?'next':''}"><b>${d}일</b>${d<=shown?'받음':lab}</div>`}).join('');
  const ms=P.miss.list.map((m,i)=>{const done=m.p>=m.g,cl=P.miss.claimed.includes(i);return`<div class="mis"><span>${MISS[m.k].n.replace('{n}',m.g)} <small>(${Math.floor(m.p)}/${m.g})</small></span>
    <button class="btn2 ${done&&!cl?'':'sec'}" data-mis="${i}" ${done&&!cl?'':'disabled'}>${cl?'완료':done?'+60칩':'진행 중'}</button><div class="bar"><i style="width:${Math.min(100,m.p/m.g*100)}%"></i></div></div>`}).join('');
  $('attC').innerHTML=`<p class="streak">연속 출석 <b>${P.streak.n}</b>일${P.streak.last===today||P.streak.last===yday()?'':' · 오늘 출석하면 1일부터 다시 시작'} · 3·7·14·30일째 보너스</p><div class="days">${days}</div><button class="btn2" id="attB" ${can?'':'disabled'}>${can?'오늘 출석하기':'오늘 출석 완료 · 내일 또 만나요'}</button>
    <p class="note2">오늘의 미션 · 매일 자정에 바뀌어요</p>${ms}<button class="btn2 ${P.miss.claimed.length>=3&&!P.miss.bonus?'':'sec'}" id="misB" ${P.miss.claimed.length>=3&&!P.miss.bonus?'':'disabled'}>${P.miss.bonus?'올클리어 보너스 받음':'3개 모두 완료 보너스 +100칩'}</button>
    <p class="note2 bankn">${bankNote()} <button class="btn2 sec" id="goEstB" style="min-height:32px;padding:2px 10px;font-size:12px">카지노 영지로</button>${EVT?` · 이벤트: ${EVT.n} (${EVT.d})`:''}</p>`}
function renderSeason(){ensureSeason();const t=seasonTier(),xp=P.season.xp,inT=t>=SEASON_RW.length?TIER_XP:xp-t*TIER_XP,can=Array.from({length:t},(_,i)=>i).filter(i=>!P.season.claimed.includes(i)).length;
  const lab=([k,v])=>k==='chips'?`골드 칩 ${v}`:k==='felt'?`테이블: ${FELTS[v].n}`:`칭호: ${TITLES[v]}`;
  const tiers=SEASON_RW.map((r,i)=>`<div class="tier ${P.season.claimed.includes(i)?'got':i<t?'can':''}"><b>${i+1}</b>${lab(r)}</div>`).join('');
  $('seasonC').innerHTML=`<p class="note2">${P.season.id.slice(5)}월 시즌 · 무료 보상 20단계 · 티어 ${t}/${SEASON_RW.length}${EVT&&EVT.fx.xp?` · 경험치 ${EVT.fx.xp}배 이벤트`:''}</p>
    <div class="xpb"><i style="width:${Math.min(100,inT/TIER_XP*100)}%"></i></div><p class="note2">다음 티어까지 ${t>=SEASON_RW.length?'완료!':Math.ceil(TIER_XP-inT)+' XP'} · 처치 1, 웨이브 10, 미션 60, 레이드 50</p>
    <div class="tiers">${tiers}</div><button class="btn2 ${can?'':'sec'}" id="seasonB" ${can?'':'disabled'}>${can?`보상 ${can}개 받기`:'받을 보상이 없어요'}</button>
    <p class="note2">테이블 색</p><div class="sws">${P.own.felts.map(k=>`<button class="sw ${P.sel.felt===k?'on':''}" data-felt="${k}" title="${FELTS[k].n}" aria-label="${FELTS[k].n}" style="background:radial-gradient(${FELTS[k].c[0]},${FELTS[k].c[1]})"></button>`).join('')}</div>
    <p class="note2">칭호</p><div class="sws"><button class="chipb ${P.sel.title?'':'on'}" data-title="">없음</button>${P.own.titles.map(k=>`<button class="chipb ${P.sel.title===k?'on':''}" data-title="${k}">${TITLES[k]}</button>`).join('')}</div>`}
function raidText(){return`${raidBoss} · 남은 ${Math.max(0,Math.ceil(S.raidT))}초 · 누적 피해 ${Math.round(S.raidDmg).toLocaleString('ko-KR')}`}
async function renderRaid(){const el=$('raidC');if(!el)return;const list=RAIDS.filter(r=>r.week===weekId).map(r=>({id:r.id,dmg:Math.max(0,Number(r.dmg)||0),club:cleanClub(r.club)}));
  const total=list.reduce((a,r)=>a+r.dmg,0),top=[...list].sort((a,b)=>b.dmg-a.dmg).slice(0,5),clubs={};for(const r of list)if(r.club)clubs[r.club]=(clubs[r.club]||0)+r.dmg;
  const ctop=Object.entries(clubs).sort((a,b)=>b[1]-a[1]).slice(0,5);let names={};if(USER&&top.length){try{names=await USER.profiles(top.map(r=>r.id))}catch(e){}}
  const my=MYR&&MYR.week===weekId?Math.max(0,Number(MYR.dmg)||0):localRaidBest(),f=n=>Math.round(n).toLocaleString('ko-KR');
  el.innerHTML=`<p class="note2">${weekId} · 보스 <b>${raidBoss}</b> · 맵 ${MAPS[raidMap].n} · 120초 동안 입힌 피해로 겨뤄요</p>
    <p class="note2">전체 누적 피해 <b>${f(total)}</b> · 참가 ${list.length}명 · 내 최고 ${f(my)}</p>
    <button class="btn2" id="raidGo">레이드 도전</button>${cgHtml(total)}
    <form class="inrow" id="clubF"><input id="clubI" maxlength="12" placeholder="카지노 클럽 이름" value="${esc(P.club)}" aria-label="카지노 클럽 이름"><button class="btn2">클럽 가입</button></form>
    <p class="note2">클럽 순위 (클럽원 피해 합계)</p><ol class="rl">${ctop.length?ctop.map(([c,v],i)=>`<li class="${c===P.club?'me':''}"><span>${i+1}</span><span class="nm">${esc(c)}</span><span class="sc">${f(v)}</span></li>`).join(''):'<li><span></span><span class="nm">아직 클럽 기록이 없어요</span><span></span></li>'}</ol>
    <p class="note2">개인 순위</p><ol class="rl">${top.length?top.map((r,i)=>`<li class="${r.id===UID?'me':''}"><span>${i+1}</span><span class="nm">${esc((names[r.id]&&names[r.id].name)||'플레이어')}${r.club?' · '+esc(r.club):''}</span><span class="sc">${f(r.dmg)}</span></li>`).join(''):'<li><span></span><span class="nm">이번 주 첫 도전자가 되어 보세요</span><span></span></li>'}</ol>
    ${DB?'':'<p class="note2">온라인 순위 서버에 연결되지 않아 이 기기의 내 기록만 보여요.</p>'}`}
function submitRaid(dmg){if(!DB||!UID)return;const cur=MYR&&MYR.week===weekId?Math.max(0,Number(MYR.dmg)||0):0;
  DB.doc('raid/'+UID).set({week:weekId,dmg:Math.max(cur,dmg),club:P.club,at:Date.now()}).catch(e=>toast(e&&e.code==='invalid_argument'?'레이드 기록은 아티팩트 기여자 이상만 올릴 수 있어요':'레이드 기록을 저장하지 못했어요'))}
function raidEnd(){feverEnd(true);ecoEnd();S.res={raid:true};S.over=true;S.on=false;S.slot='idle';for(const e of [...S.enemies])removeEnemy(e);const dmg=Math.round(S.raidDmg),cur=MYR&&MYR.week===weekId?Number(MYR.dmg)||0:0,reward=gainChips(Math.min(600,50+Math.floor(dmg/1500)),true);
  mission('raid');addXp(50);evtToken(3);P.tot.raids++;recordRun();submitRaid(dmg);
  $('over').innerHTML=`<h2>레이드 종료</h2><p>${raidBoss}에게 입힌 피해</p><p class="bigv">${dmg.toLocaleString('ko-KR')}</p><p>골드 칩 +${reward} · 이번 주 내 최고 ${Math.max(dmg,cur).toLocaleString('ko-KR')}${P.club?` · 클럽 ${esc(P.club)}`:''}</p>
    <div class="row2"><button class="big" id="cardB">공유 카드</button><button class="big alt" id="shareB">도전장 공유</button><button class="big alt" id="homeB">메인으로</button></div>`;
  depLine();$('over').hidden=false;stage.classList.add('menu');SX.waveClear();AU.setLevel(0);ui();mpPresence(true);metaUI()}
function heroHit(e,d){const k=S.hero.dealer;if(k==='poker'&&Math.random()<.15){d*=5;float(e.x,1.1,e.z,'ROYAL FLUSH','#6fe7ff');SX.coin(9)}hurt(e,d,null);
  if(k==='roulette'&&!e.dead&&Math.random()<.3){const r=Math.random()*3|0;if(r===0){e.burn={t:2,dps:d*.4,tw:null};burst(e.x,.3,e.z,6,'#ff7a1a')}else if(r===1)slowE(e,1.4);
    else for(const o of S.enemies.filter(o=>o!==e&&Math.hypot(o.x-e.x,o.z-e.z)<1.7).slice(0,2)){fxBolt(e,o);hurt(o,d*.5,null,{proc:false,aoe:1})}}}
// ---- 칩 은행 복귀 팝업 ----
function showMsg(t,p,v,btn,cb){$('msgT').textContent=t;$('msgP').textContent=p;$('msgV').textContent=v;$('msgB').textContent=btn;$('msgB').onclick=()=>{$('msgD').close();cb&&cb()};$('msgD').showModal()}
function offlineVault(){const now=Date.now(),away=P.lastSeen?now-P.lastSeen:0;P.lastSeen=now;saveSoon();if(away>=7*864e5){const d=new Date(now+3*864e5);P.comeback=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');setTimeout(()=>toast('돌아온 걸 환영해요! 3일 동안 골드 칩 2배'),2500)}if(away<5*60000)return;const amt=bankPool();if(amt<1)return;
  showMsg('칩 은행',`자리를 비운 동안 칩 은행이 골드 칩을 모았어요 (시간당 ${fmt(bankRate())} · 저장 한도 ${fmt(bankCap())}칩, 약 ${fmt1(bankCapH())}시간분). 카지노 영지에서 은행을 키우면 더 많이 쌓여요.`,`골드 칩 +${fmt(Math.floor(amt*chipMul()))}`,'받기',()=>claimBank())}
setInterval(()=>{P.lastSeen=Date.now();saveSoon()},60000);
addEventListener('pagehide',()=>{P.lastSeen=Date.now();P.ts=Date.now();try{localStorage.setItem('jpd3-meta',JSON.stringify(P))}catch(e){}});
// ---- 방치 모드 (자동 진행) ----
function autoPlace(){autoPlaceIdx(0,false)}
function autoTick(){if(!AUTO||!S||!started||S.over)return;if($('msgD').open||$('edD').open||$('cardD').open)return;
  if(charmD.open){const b=$('choices').querySelector('button');if(b)takeCharm(b.dataset.c);return}if(shopD.open)return;
  if(S.slot==='pending')return collect();if(S.slot==='spinning')return;
  if(S.inv.length&&(!S.sel||S.sel.k==='t'))return autoPlace();
  if(S.ginv.length){const tw=[...S.towers].sort((a,b)=>b.l-a.l).find(t=>t.gear.length<slots(t)&&!has(t,S.ginv[0]));if(tw){S.sel={k:'g',i:0};return onCell({c:tw.c,r:tw.r})}}
  for(const a of S.towers){const b2=S.towers.find(o=>o!==a&&canMerge(a,o));if(b2){boardMerge(a.l>=b2.l&&a.kills<b2.kills?a:a,b2);return}}
  const pt=S.towers.find(t=>!TYPES[t.t].myth&&t.l>=3&&t.path==null);if(pt){pt.path=Math.random()<.5?0:1;buildTower(pt);return infoUI()}
  for(let i=0;i<RECIPES.length;i++)if(findRecipe(RECIPES[i]))return craft(i);
  if(!S.on&&!S.raid&&S.towers.length)return startWave();
  if(S.slot==='idle'&&S.inv.length<INVMAX()&&S.coins>=spinCost())return spin();
  if(!S.on&&!S.raid)startWave()}
// ---- 공유 카드 ----
let CARD=null;
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cardFacts(){const st=S.stats,secs=Math.round((performance.now()-S.t0)/1000),myth=S.towers.filter(t=>TYPES[t.t].myth).sort((a,b)=>b.kills-a.kills)[0],top=[...S.towers].sort((a,b)=>(b.l-a.l)||(b.kills-a.kills))[0];
  const res=S.res||{},buffs=typeof dailyBuffs==='function'?dailyBuffs().length:0;
  return{head:S.raid?'RAID RESULT':res.win?(S.stg&&S.stg.boss?'CHAPTER CLEAR':'STAGE CLEAR'):S.stg?'STAGE FAILED':'GAME OVER',win:!!res.win,stars:res.stars||0,
    mode:S.raid?`주간 레이드 · ${raidBoss}`:S.stg?`${S.stg.c}장 ${CHAP[S.stg.c-1].n} · 스테이지 ${S.stg.key}`:S.daily?`오늘의 도전 · ${MAP.n}`:`무한 모드 · ${MAP.n}${MAP.custom?' (커스텀)':''}`,
    reach:S.raid?'120초':S.stg?`${S.stg.key} · 웨이브 ${dw(S.wave)}/${S.stg.goal}`:`웨이브 ${S.wave}`,
    myth:myth?TYPES[myth.t].n:top?`없음 · 최고 ${TYPES[top.t].n} Lv${top.l}`:'없음',combo:`×${st.maxCombo+1}`,fever:`${st.fevers||0}회 · 공속 ×1.5`,
    estate:buffs?`적용 · ${buffs}개`:'미적용',time:`${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}`,score:S.raid?Math.round(S.raidDmg):S.score,scoreL:S.raid?'레이드 피해':'점수'}}
function makeCard(){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),F=cardFacts(),font=(w,px,fam)=>`${w} ${px}px ${fam==='h'?'"Black Han Sans",sans-serif':'"Gowun Dodum",sans-serif'}`;
  let g=x.createRadialGradient(W/2,380,60,W/2,700,1000);g.addColorStop(0,'#4a0f2a');g.addColorStop(.55,'#1c0714');g.addColorStop(1,'#0a0308');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,61,242,.07)';x.lineWidth=2;for(let i=-H;i<W;i+=70){x.beginPath();x.moveTo(i,H);x.lineTo(i+H*.6,0);x.stroke()}
  rr(x,40,40,W-80,H-80,44);x.lineWidth=10;x.strokeStyle='#e9b949';x.shadowColor='#ffc94a';x.shadowBlur=24;x.stroke();x.shadowBlur=0;rr(x,58,58,W-116,H-116,32);x.lineWidth=2;x.strokeStyle='rgba(255,61,242,.6)';x.stroke();
  for(let i=0;i<48;i++){const t=i/48,per=2*(W-80)+2*(H-80);let d=t*per,px,py;if(d<W-80){px=40+d;py=40}else if((d-=W-80)<H-80){px=W-40;py=40+d}else if((d-=H-80)<W-80){px=W-40-d;py=H-40}else{d-=W-80;px=40;py=H-40-d}
    x.beginPath();x.arc(px,py,7,0,7);x.fillStyle=i%2?'#fff3c4':'#a0701a';x.shadowColor='#ffc94a';x.shadowBlur=i%2?14:0;x.fill()}x.shadowBlur=0;
  x.textAlign='center';x.textBaseline='alphabetic';
  x.font=font(400,84,'h');g=x.createLinearGradient(0,110,0,200);g.addColorStop(0,'#fff6c4');g.addColorStop(.5,'#ffd23f');g.addColorStop(1,'#c47a10');x.lineWidth=8;x.strokeStyle='#3a1404';x.strokeText('잭팟 디펜스 3D',W/2,180);x.fillStyle=g;x.fillText('잭팟 디펜스 3D',W/2,180);
  x.font=font(400,34,'b');x.fillStyle='#f6ecd6';x.fillText(F.mode,W/2,236);
  x.font=font(400,46,'h');const bw=x.measureText(F.head).width+90;rr(x,W/2-bw/2,262,bw,72,36);
  g=x.createLinearGradient(0,262,0,334);if(F.win){g.addColorStop(0,'#fff6c4');g.addColorStop(1,'#e9b949')}else{g.addColorStop(0,'#ff8a9a');g.addColorStop(1,'#a8142a')}x.fillStyle=g;x.fill();x.fillStyle=F.win?'#2b1204':'#fff';x.fillText(F.head,W/2,314);
  if(F.stars){x.font=font(400,84,'h');for(let i=0;i<3;i++){x.fillStyle=i<F.stars?'#ffd23f':'#3a2a2a';x.shadowColor='#ffc94a';x.shadowBlur=i<F.stars?20:0;x.fillText('★',W/2+(i-1)*110,430)}x.shadowBlur=0}
  const ry=F.stars?458:378,reels=S.stats.megas?['seven','seven','seven']:S.reels;for(let i=0;i<3;i++){const rx=W/2-285+i*200;rr(x,rx,ry,170,170,22);g=x.createLinearGradient(0,ry,0,ry+170);g.addColorStop(0,'#fff');g.addColorStop(.5,'#e8dcc3');g.addColorStop(1,'#d9c9a6');x.fillStyle=g;x.fill();x.lineWidth=6;x.strokeStyle='#e9b949';x.stroke();sym(x,reels[i],rx+85,ry+85,122)}
  const sy=ry+228;x.font=font(400,36,'b');x.fillStyle='#c9b99a';x.fillText(F.scoreL,W/2,sy);
  x.font=font(400,118,'h');const big=F.score.toLocaleString('ko-KR');x.lineWidth=10;x.strokeStyle='#3a1404';x.strokeText(big,W/2,sy+118);g=x.createLinearGradient(0,sy+10,0,sy+118);g.addColorStop(0,'#fff6c4');g.addColorStop(1,'#e9b949');x.fillStyle=g;x.fillText(big,W/2,sy+118);
  const items=[['도달',F.reach],['최고 신화 타워',F.myth],['최대 콤보',F.combo],['피버',F.fever],['영지 버프',F.estate],['플레이 시간',F.time]],gy=sy+150;
  items.forEach(([l,v],i)=>{const cx=110+(i%3)*290,cy=gy+Math.floor(i/3)*146;rr(x,cx,cy,270,132,20);x.fillStyle='rgba(20,8,16,.85)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(233,185,73,.55)';x.stroke();
    x.font=font(400,28,'b');x.fillStyle='#c9b99a';x.fillText(l,cx+135,cy+44);let fs=46;x.font=font(400,fs,'h');while(x.measureText(v).width>246&&fs>22){fs-=2;x.font=font(400,fs,'h')}x.fillStyle='#fff';x.fillText(v,cx+135,cy+104)});
  x.font=font(400,30,'b');x.fillStyle='#f6ecd6';x.fillText(`${DEALERS[S.hero.dealer].n}${TITLES[P.sel.title]?' · '+TITLES[P.sel.title]:''} · ${today}`,W/2,H-128);
  x.font=font(400,40,'h');x.fillStyle='#ffd23f';x.shadowColor='#ff3df2';x.shadowBlur=16;x.fillText('잭팟 디펜스 3D · trendtopichub.com',W/2,H-78);x.shadowBlur=0;return c}
function openCard(){if(!S)return;const c=makeCard();CARD={c,url:c.toDataURL('image/png'),blob:null};c.toBlob(b=>{if(CARD)CARD.blob=b});$('cardI').src=CARD.url;$('cardN').textContent='';
  $('cardShare').hidden=!(navigator.share);$('cardCopy').hidden=!(navigator.clipboard&&window.ClipboardItem);$('cardD').showModal()}
const cardText=()=>{const tail=' · 잭팟 디펜스 3D · trendtopichub.com';if(S.raid)return`주간 레이드에서 ${raidBoss}에게 ${Math.round(S.raidDmg).toLocaleString('ko-KR')} 피해!${tail}`;
  if(S.stg)return`스테이지 ${S.stg.key} ${S.res&&S.res.win?`클리어 ${'★'.repeat(S.res.stars)}`:'도전'} · 점수 ${S.score.toLocaleString('ko-KR')} · 잭팟 ${S.stats.jackpots}회!${tail}`;
  return`${S.daily?'오늘의 도전':MAP.n} · 웨이브 ${S.wave} · 점수 ${S.score.toLocaleString('ko-KR')} · 잭팟 ${S.stats.jackpots}회! 나도 도전해 볼래?${tail}`};
const cardBlob=()=>new Promise(res=>{if(CARD.blob)return res(CARD.blob);CARD.c.toBlob(b=>{CARD.blob=b;res(b)},'image/png')});
$('cardCopy').onclick=()=>{try{navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(res=>CARD.c.toBlob(res))})]).then(()=>$('cardN').textContent='이미지를 복사했어요. SNS나 메신저에 붙여넣으세요.',()=>$('cardN').textContent='이 브라우저에서는 이미지 복사가 안 돼요. 이미지 저장을 써 보세요.')}catch(e){$('cardN').textContent='이 브라우저에서는 이미지 복사가 안 돼요.'}};
$('cardSave').onclick=async()=>{if(!CARD)return;const b=await cardBlob(),fn=`jackpot-defense-${today}.png`;
  if(DLS&&DLS.save){try{await DLS.save({filename:fn,data:b});$('cardN').textContent='저장했어요.';return}catch(e){}}
  try{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);$('cardN').textContent='이미지를 저장했어요. 다운로드 폴더를 확인하세요.'}catch(e){$('cardN').textContent='이 브라우저에서는 저장이 안 돼요. 이미지를 길게 눌러 저장해 보세요.'}};
$('cardShare').onclick=async()=>{if(!CARD||!navigator.share)return;const b=await cardBlob(),f=new File([b],`jackpot-defense-${today}.png`,{type:'image/png'}),url=/^https?:/.test(location.href)&&!/claude\.ai|claudeusercontent/.test(location.href)?location.href:'';
  try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'잭팟 디펜스 3D',text:cardText()});else await navigator.share({title:'잭팟 디펜스 3D',text:cardText(),...(url?{url}:{})});$('cardN').textContent='공유했어요!'}
  catch(e){$('cardN').textContent=e&&e.name==='AbortError'?'공유를 취소했어요.':'공유하지 못했어요. 이미지 저장을 써 보세요.'}};
$('cardText').onclick=()=>{try{navigator.clipboard.writeText(cardText()).then(()=>$('cardN').textContent='자랑 문구를 복사했어요.',()=>$('cardN').textContent=cardText())}catch(e){$('cardN').textContent=cardText()}};
$('cardX').onclick=()=>$('cardD').close();
// ---- 도전장 공유 (텍스트 공유/복사) ----
function resultShareText(){const url='https://game.trendtopichub.com/',sc=((S&&S.score)||0).toLocaleString('ko-KR');
  if(S&&S.stg){const st=S.stg,win=S.res&&S.res.win;return`${win?`잭팟 디펜스 3D 스테이지 ${st.key} 클리어 ${'★'.repeat(S.res.stars||1)}`:`잭팟 디펜스 3D 스테이지 ${st.key} 도전`} · 웨이브 ${dw(S.wave)} · 점수 ${sc} — 나도 해볼래? ${url}`}
  if(S&&S.raid)return`잭팟 디펜스 3D 주간 레이드 · ${raidBoss}에게 ${Math.round(S.raidDmg).toLocaleString('ko-KR')} 피해! — 나도 해볼래? ${url}`;
  return`잭팟 디펜스 3D · ${S&&S.daily?'오늘의 도전 · ':''}웨이브 ${S?S.wave:0}까지 · 점수 ${sc} — 나도 해볼래? ${url}`}
async function shareResult(){const url='https://game.trendtopichub.com/',text=resultShareText();
  if(navigator.share){try{await navigator.share({title:'잭팟 디펜스 3D',text,url});toast('공유했어요');return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text);toast('결과 문구를 복사했어요 · 붙여넣기로 공유하세요')}catch(e){toast(text)}}
// ---- 맵 에디터 / 커뮤니티 맵 ----
const ED={pts:[]};
function edRender(){const v=validPts(ED.pts),wp=new Map(ED.pts.map((p,i)=>[p[0]+','+p[1],i]));let h='';
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const k=c+','+r,edge=c===0||c===COLS-1||r===0||r===ROWS-1,i=wp.get(k);let cl=!ED.pts.length&&edge?'edge':'';
    if(v.seen.has(k))cl='p';if(i!=null)cl=i===0?'s':i===ED.pts.length-1?'e':'w';h+=`<button class="${cl}" data-c="${c}" data-r="${r}" aria-label="${c+1}열 ${r+1}행">${i!=null?i+1:''}</button>`}
  $('edG').innerHTML=h;$('edS').textContent=v.msg+(ED.pts.length?` · 꺾는 점 ${ED.pts.length}/16`:'');for(const id of['edP','edCopy','edPub'])$(id).disabled=!v.ok;$('edPub').hidden=!DB}
function edClick(c,r){const P_=ED.pts;if(P_.length>=16)return toast('꺾는 점은 16개까지예요');const nx=[...P_,[c,r]],v=validPts(nx);
  if(!P_.length&&!(c===0||c===COLS-1||r===0||r===ROWS-1))return toast('가장자리 칸에서 시작하세요');if(P_.length&&v.msg.startsWith('같은'))return toast('같은 줄이나 같은 열의 칸을 누르세요');if(v.msg.startsWith('길이 겹'))return toast('길이 겹쳐요');
  ED.pts=nx;SX.place();edRender()}
function openEditor(pts,name){ED.pts=pts?pts.map(p=>[...p]):[];$('edN').value=name||'';edRender();$('edD').showModal()}
function saveMyMap(name,code){P.myMaps=[{n:name,code},...P.myMaps.filter(m=>m.code!==code)].slice(0,6);saveMeta();renderMaps()}
function playMap(code,name){const pts=decMap(code);if(!pts)return toast('맵 코드가 올바르지 않아요');if($('edD').open)$('edD').close();newRun('normal',mapFromPts(pts,String(name||'커스텀 맵').slice(0,16)))}
$('edG').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)edClick(+b.dataset.c,+b.dataset.r)});
$('edU').onclick=()=>{ED.pts.pop();edRender()};$('edC').onclick=()=>{ED.pts=[];edRender()};$('edX').onclick=()=>$('edD').close();
const edName=()=>($('edN').value||'').replace(/[<>]/g,'').trim().slice(0,16)||'내 맵';
$('edP').onclick=()=>{const code=encMap(ED.pts);saveMyMap(edName(),code);P.tot.maps++;playMap(code,edName())};
$('edCopy').onclick=()=>{const code=encMap(ED.pts);saveMyMap(edName(),code);try{navigator.clipboard.writeText(code).then(()=>toast('공유 코드를 복사했어요: '+code),()=>toast(code))}catch(e){toast(code)}};
$('edPub').onclick=()=>{if(!DB||!UID)return toast('온라인에 연결된 버전에서 올릴 수 있어요');const code=encMap(ED.pts);saveMyMap(edName(),code);
  DB.doc('maps/'+UID).set({n:edName(),code,at:Date.now()}).then(()=>toast('커뮤니티에 올렸어요!'),e=>toast(e&&e.code==='invalid_argument'?'맵 공유는 아티팩트 기여자 이상만 할 수 있어요':'올리지 못했어요'))};
$('edImp').addEventListener('submit',ev=>{ev.preventDefault();const pts=decMap($('edCode').value);if(!pts)return toast('코드가 올바르지 않아요 (JPD1-로 시작해요)');ED.pts=pts;edRender();toast('맵을 불러왔어요')});
async function renderMaps(){const el=$('mapsC');if(!el)return;const list=CMAPS.map(m=>({id:m.id,n:typeof m.n==='string'?m.n.slice(0,16):'맵',code:typeof m.code==='string'?m.code:''})).filter(m=>decMap(m.code));
  let names={};if(USER&&list.length){try{names=await USER.profiles(list.map(m=>m.id))}catch(e){}}
  el.innerHTML=`<p class="note2">길을 직접 그려 나만의 맵을 만들고, 코드로 친구와 공유하세요. (목표 20웨이브, 별 보상 없음)</p><button class="btn2" id="edOpen">맵 에디터 열기</button>
    <p class="note2">내 맵</p>${P.myMaps.length?P.myMaps.map((m,i)=>`<div class="maprow"><span>${esc(m.n)}</span><button class="btn2" data-play="my${i}">플레이</button><button class="btn2 sec" data-edit="${i}">편집</button></div>`).join(''):'<p class="note2">아직 만든 맵이 없어요.</p>'}
    <p class="note2">커뮤니티 맵${DB?'':' · 온라인에 연결된 버전에서 보여요'}</p>${list.map((m,i)=>`<div class="maprow"><span>${esc(m.n)} · ${esc((names[m.id]&&names[m.id].name)||'플레이어')}</span><button class="btn2" data-play="c${i}">플레이</button><span></span></div>`).join('')||(DB?'<p class="note2">첫 번째 커뮤니티 맵을 올려 보세요!</p>':'')}`;
  el.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='edOpen')return openEditor();if(b.dataset.edit){const m=P.myMaps[+b.dataset.edit];return openEditor(decMap(m.code),m.n)}
    const pv=b.dataset.play;if(pv){const m=pv.startsWith('my')?P.myMaps[+pv.slice(2)]:list[+pv.slice(1)];if(m)playMap(m.code,m.n)}}}
// ---- 패널 이벤트 ----
$('attC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='attB')claimAtt();else if(b.id==='misB')claimBonus();else if(b.dataset.mis)claimMission(+b.dataset.mis)});
$('seasonC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='seasonB')return claimSeason();
  if(b.dataset.felt&&P.own.felts.includes(b.dataset.felt)){P.sel.felt=b.dataset.felt;paintFelt(P.sel.felt);saveMeta();metaUI()}
  else if(b.dataset.title!=null&&(b.dataset.title===''||P.own.titles.includes(b.dataset.title))){P.sel.title=b.dataset.title;saveMeta();metaUI()}});
$('raidC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&b.id==='raidGo'){startMode='raid';newRun('raid')}});
$('raidC').addEventListener('submit',ev=>{ev.preventDefault();const c=cleanClub($('clubI').value);P.club=c;saveMeta();toast(c?`카지노 클럽 「${c}」에 가입했어요`:'클럽에서 나왔어요');
  if(DB&&UID&&MYR&&MYR.week===weekId)DB.doc('raid/'+UID).set({week:weekId,dmg:Math.max(0,Number(MYR.dmg)||0),club:c,at:Date.now()}).catch(()=>{});renderRaid()});


// ================= 온보딩·장기 목표·소셜·분석 =================
const L=(ko,en)=>P.lang==='en'?en:ko;
// ---- 단계적 해금 ----
const UNL_NEED={stage:0,nudge:1,shop:2,daily:3,charm:4,raid:5,mut:5},UNL_NAME={nudge:'HOLD · NUDGE',shop:'럭키 상점',daily:'오늘의 도전',charm:'럭키 참',raid:'주간 레이드 · 주간 변형',mut:''};
const unl=k=>P.prog>=UNL_NEED[k];
function progUp(w){const old=P.prog;if(w<=old)return;P.prog=w;for(const k of Object.keys(UNL_NEED))if(UNL_NAME[k]&&old<UNL_NEED[k]&&w>=UNL_NEED[k]){setTimeout(()=>{toast(`새 기능 해금: ${UNL_NAME[k]}!`);SX.mythic()},900)}saveSoon()}
function applyLocks(){if(!S)return;const sh=$('shopB');sh.textContent=unl('shop')?L('럭키 상점','Lucky Shop'):L('상점 · W2 해금','Shop · W2');sh.title=unl('shop')?'':L('웨이브 2를 클리어하면 럭키 상점이 열려요','Clear wave 2 to unlock the Lucky Shop');
  if(!unl('nudge'))$('holdL').textContent=L('HOLD·NUDGE: W1 해금','HOLD/NUDGE: W1')}
// ---- 튜토리얼 ----
const TUT=[{el:'#spinB',t:'1/4 · SPIN을 눌러 슬롯을 돌려요. 같은 그림이 2개면 타워를 얻어요!',done:()=>S.inv.length>0||S.towers.length>0},
  {el:'.invs',t:'2/4 · 뽑은 타워가 선택돼 있어요. 테이블에서 빛나는 빈칸을 누르거나 「자동 배치」를 누르세요!',done:()=>S.towers.length>0},
  {el:'#waveB',t:'3/4 · 웨이브 시작을 눌러 굴러오는 칩 몬스터를 막아요!',done:()=>S.on},
  {el:'#stage',t:'4/4 · 처치하면 코인이 들어와요. 코인으로 계속 스핀하고, 같은 타워를 겹쳐 합성해 강해지세요!',done:()=>S.wave>=1&&!S.on}];
let TS=-1,tutEl=null;
function startTut(){TS=0;S.ticket=true;S.tokens=0;showTut()}
function showTut(){if(tutEl)tutEl.classList.remove('tut-hl');const st=TUT[TS];tutEl=document.querySelector(st.el);tutEl.classList.add('tut-hl');$('coachT').textContent=st.t;$('coach').hidden=false;posCoach();try{tutEl.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
function posCoach(){const c=$('coach');if(TS<0||!tutEl)return;if(SCR!=='game'){c.hidden=true;return}c.hidden=false;const r=tutEl.getBoundingClientRect(),w=Math.min(300,innerWidth-20);c.style.width=w+'px';const h=c.offsetHeight,slot=tutEl.closest('.slot');let x,y,side='b';
  if(slot&&innerWidth>860){const sr=slot.getBoundingClientRect();x=Math.max(10,sr.left-w-18);y=Math.min(innerHeight-h-10,Math.max(10,r.top+r.height/2-h/2));side='l';c.style.setProperty('--ay',Math.max(16,Math.min(h-16,r.top+r.height/2-y))+'px')}
  else if(tutEl.id==='stage'){x=r.left+12;y=r.top+56;side='n'}
  else{x=Math.min(innerWidth-w-10,Math.max(10,r.left+r.width/2-w/2));y=r.bottom+12;if(y+h+10>innerHeight){y=Math.max(10,r.top-h-12);side='t'}}
  c.className='side-'+side;c.style.left=x+'px';c.style.top=y+'px'}
function tutTick(){if(TS<0||!S)return;posCoach();if(TUT[TS].done()){TS++;SX.equip();if(TS>=TUT.length)return endTut(true);showTut()}}
function endTut(done){if(tutEl)tutEl.classList.remove('tut-hl');tutEl=null;TS=-1;$('coach').hidden=true;P.tutDone=true;if(S&&S.tokens<2)S.tokens=2;if(done){gainChips(100,true);toast('튜토리얼 완료! 골드 칩 +100')}saveMeta();if(S)slotUI()}
$('coachSkip').onclick=()=>endTut(false);addEventListener('resize',posCoach);addEventListener('scroll',posCoach,{passive:true});
// ---- 하이 스테이크 ----
let startStake=0;
const STAKES=['기본 규칙','적 체력 +20%','시작 코인 -20','적 속도 +10%','보스 체력 +50%','스핀 비용 +2','웨이브 보너스 절반','라이프 10으로 시작','적 체력 +50% 추가'];
const stakeHp=k=>(S.stake>=1?1.2:1)*(S.stake>=8?1.5:1)*(k==='boss'&&S.stake>=4?1.5:1);
function stakeMax(){const v=P.stakes[MAPS[startMap].id];return v==null?0:Math.min(8,v+1)}
function stakeRow(){const mx=stakeMax();startStake=Math.max(0,Math.min(startStake,mx));
  return`<div class="stake"><button data-stake="-1" ${startStake<=0?'disabled':''} aria-label="난이도 낮추기">−</button><span><b>${L('하이 스테이크','High stake')} ${startStake}</b> · ${startStake?STAKES[startStake]+(startStake>1?` 외 ${startStake-1}개`:''):STAKES[0]} · ${L('점수','score')} x${(1+.25*startStake).toFixed(2)}</span><button data-stake="1" ${startStake>=mx?'disabled':''} aria-label="난이도 올리기">+</button></div>${mx===0?`<p class="lbl2">${L('이 맵을 클리어하면 하이 스테이크가 열려요','Clear this map to unlock high stakes')}</p>`:''}`}
// ---- 도감 ----
const KNAMES={norm:'기본 칩',fast:'빠른 칩',tank:'장갑 칩',shield:'방패 칩',split:'분열 칩',mini:'꼬마 칩',gold:'황금 칩',boss:'보스 칩'};
const codexAll=()=>[...BASE,'cannon','storm','crystal'].map(k=>'t:'+k).concat(GK.map(k=>'g:'+k),Object.keys(CHARMS).map(k=>'c:'+k),Object.keys(KNAMES).map(k=>'e:'+k),Object.keys(DEALERS).map(k=>'d:'+k));
function codexName(k){const[t,id]=k.split(':');return t==='t'?TYPES[id].n:t==='g'?GEAR[id].n:t==='c'?CHARMS[id].n:t==='e'?KNAMES[id]:DEALERS[id].n}
function disc(k){if(P.codex.includes(k)||!codexAll().includes(k))return;P.codex.push(k);P.chips+=10;if(started)toast(`도감 등록: ${codexName(k)} · 골드 칩 +10`);saveSoon();metaSoon()}
// ---- 업적 ----
const ACH=[['j1','첫 잭팟','잭팟 1회',()=>P.tot.jackpots>=1,50],['mega','메가 잭팟','7 7 7 달성',()=>P.tot.megas>=1,150],['j25','잭팟 중독','잭팟 누적 25회',()=>P.tot.jackpots>=25,300],
  ['k1k','칩 사냥꾼','누적 1,000마리 처치',()=>P.tot.kills>=1000,150],['k10k','칩 학살자','누적 10,000마리 처치',()=>P.tot.kills>=10000,500],
  ['w10','10웨이브 생존','한 판에서 웨이브 10',()=>P.prog>=10,100],['w30','30웨이브 생존','한 판에서 웨이브 30',()=>P.prog>=30,300],['myth','신화 탄생','신화 타워 조합',()=>P.tot.mythics>=1,150],
  ['star3','퍼펙트 테이블','맵에서 별 3개',()=>MAPS.some(m=>(P.stars[m.id]||0)>=3),150],['allmap','테이블 정복','모든 맵 클리어',()=>MAPS.every(m=>(P.stars[m.id]||0)>=1),300],
  ['st4','하이 스테이크','스테이크 4 클리어',()=>Object.values(P.stakes).some(v=>v>=4),300],['st8','하우스의 적','스테이크 8 클리어',()=>Object.values(P.stakes).some(v=>v>=8),1000],
  ['combo','콤보 마스터','한 판에서 콤보 10',()=>!!(S&&S.stats&&S.stats.maxCombo>=9),100],['raid','레이드 참가','주간 레이드 참여',()=>P.tot.raids>=1,100],
  ['maker','맵 메이커','맵 에디터로 맵 만들기',()=>P.myMaps.length>=1,100],['streak7','개근상','7일 연속 출석',()=>P.streak.n>=7,300],
  ['dealers','딜러 컬렉터','딜러 4명 모두 보유',()=>P.own.dealers.length>=4,300],['codex','도감 완성','도감 모두 채우기',()=>codexAll().every(k=>P.codex.includes(k)),1000]];
function achCheck(){for(const[id,n,,cond,rw]of ACH){if(P.ach.includes(id))continue;let ok=false;try{ok=cond()}catch(e){}if(ok){P.ach.push(id);P.chips+=rw;toast(`업적 달성: ${n} · 골드 칩 +${rw}`);SX.charm();saveSoon()}}}
function renderCodex(){const el=$('codexC');if(!el)return;const all=codexAll(),got=all.filter(k=>P.codex.includes(k)).length;
  const icon=k=>{const[t,id]=k.split(':');if(!P.codex.includes(k))return'<span class="cx no" title="미발견">?</span>';const nm=codexName(k);
    if(t==='t')return`<span class="cx" title="${nm}"><img src="${IMG[id]}" alt="${nm}"></span>`;if(t==='g')return`<span class="cx" title="${nm}"><img src="${GIMG[id]}" alt="${nm}"></span>`;return`<span class="cx txt" title="${nm}">${nm}</span>`};
  const grp=(lab,p)=>`<p class="note2">${lab}</p><div class="cxg">${all.filter(k=>k.startsWith(p)).map(icon).join('')}</div>`;
  el.innerHTML=`<p class="note2">도감 ${got}/${all.length} · 처음 발견할 때마다 골드 칩 +10 · 업적 ${P.ach.length}/${ACH.length}</p>${grp('타워','t:')}${grp('장비','g:')}${grp('적','e:')}${grp('딜러','d:')}${grp('럭키 참','c:')}
    <p class="note2">업적</p><div class="achs">${ACH.map(([id,n,d,,rw])=>`<div class="ach ${P.ach.includes(id)?'ok':''}"><span><b>${P.ach.includes(id)?'✓ ':''}${n}</b> · ${d}</span><span>${rw}칩</span></div>`).join('')}</div>`}
// ---- 연속 출석 ----
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function streakUp(){if(P.streak.last===today)return;P.streak.n=P.streak.last===yday()?P.streak.n+1:1;P.streak.last=today;const bonus={3:100,7:300,14:600,30:1500}[P.streak.n];if(bonus)setTimeout(()=>{gainChips(bonus,true);toast(`연속 출석 ${P.streak.n}일 보너스! 골드 칩 +${bonus}`);SX.jackpot(false)},1200)}
// ---- 감정 표현 ----
const EMOTES=['잭팟!','살려줘!','GG','나이스!','한 판 더?','럭키~'];let lastEmo=0;
$('emos').innerHTML=EMOTES.map((e,i)=>`<button data-emo="${i}">${e}</button>`).join('');
$('emos').addEventListener('click',ev=>{const b=ev.target.closest('[data-emo]');if(b)sendEmote(+b.dataset.emo)});
function sendEmote(i){if(Date.now()-lastEmo<1500)return;lastEmo=Date.now();showEmote(L('나','Me'),i);if(MP.room)MP.room.emit('emote',{i}).catch(e=>{if(e&&e.code==='not_permitted')mpNote('감정 표현을 보내려면 기여자 이상 권한이 필요해요.')})}
async function onEmote(msg){if(msg.isMe)return;const i=Math.floor(Number(msg.data&&msg.data.i));if(!(i>=0&&i<EMOTES.length))return;let n='플레이어';if(USER&&msg.by){try{const ps=await USER.profiles([msg.by]);n=(ps[msg.by]&&ps[msg.by].name)||n}catch(e){}}showEmote(n,i)}
function showEmote(who,i){const box=$('emoBox');if(box.children.length>4)box.firstChild.remove();const el=document.createElement('div');el.className='emo';el.textContent=`${who}: ${EMOTES[i]}`;box.appendChild(el);SX.click();setTimeout(()=>el.remove(),2600)}
// ---- 기록·분석 ----
let GST=null;
function recordRun(){if(!S||S.recorded)return;S.recorded=true;const r={d:today,m:S.mode==='daily'?'daily':S.raid?'raid':'normal',map:MAP.custom?'custom':MAP.id,st:S.stake||0,w:S.wave,sc:S.raid?Math.round(S.raidDmg):S.score,dl:S.hero.dealer,lk:S.leaks,du:Math.round((performance.now()-S.t0)/1000),tw:Object.assign({},S.picks)};
  P.runs=[r,...P.runs].slice(0,30);if(!DB)setTimeout(localLB,0);P.tot.games++;saveMeta();if(DB&&UID)DB.doc('stats/'+UID).set({runs:P.runs.slice(0,20),at:Date.now()}).catch(()=>{});metaUI()}
function agg(runs){const a={n:runs.length,w:0,best:0,du:0,hist:[0,0,0,0,0],tw:{},dl:{},lk:0};for(const r of runs){if(r.m==='raid')continue;a.w+=r.w;a.best=Math.max(a.best,r.w);a.du+=r.du;a.lk+=r.lk;a.hist[Math.min(4,Math.floor(Math.max(0,r.w-1)/5))]++;
    for(const[k,v]of Object.entries(r.tw||{}))if(TYPES[k])a.tw[k]=(a.tw[k]||0)+Number(v||0);if(DEALERS[r.dl])a.dl[r.dl]=(a.dl[r.dl]||0)+1}const nn=runs.filter(r=>r.m!=='raid').length||1;a.avgW=a.w/nn;a.avgDu=a.du/nn;return a}
function bars(obj,lab){const tot=Object.values(obj).reduce((x,y)=>x+y,0)||1,mx=Math.max(1,...Object.values(obj));return`<div class="bars">${Object.entries(obj).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="brow"><span>${esc(lab(k))}</span><i style="width:${v/mx*100}%"></i><em>${Math.round(v/tot*100)}%</em></div>`).join('')||'<p class="note2">데이터가 아직 없어요</p>'}</div>`}
function statBlock(a,title){const hl=['1~5','6~10','11~15','16~20','21+'],hmx=Math.max(1,...a.hist),worst=a.hist.indexOf(Math.max(...a.hist));
  return`<p class="note2"><b>${title}</b></p><div class="kpis"><div class="kpi"><b>${a.n}</b><span>판 수</span></div><div class="kpi"><b>${a.avgW.toFixed(1)}</b><span>평균 도달 웨이브</span></div><div class="kpi"><b>${Math.round(a.avgDu/60)}분</b><span>평균 플레이 시간</span></div></div>
  <p class="note2">게임이 끝난 웨이브 구간${a.n?` · 가장 많이 지는 구간: 웨이브 ${hl[worst]}`:''}</p><div class="bars">${a.hist.map((v,i)=>`<div class="brow"><span>웨이브 ${hl[i]}</span><i style="width:${v/hmx*100}%"></i><em>${v}판</em></div>`).join('')}</div>
  <p class="note2">배치한 타워 비율</p>${bars(a.tw,k=>TYPES[k].n)}<p class="note2">딜러 사용</p>${bars(a.dl,k=>DEALERS[k].n)}`}
function renderStats(){const el=$('statsC');if(!el)return;el.innerHTML=statBlock(agg(P.runs),'내 최근 30판')+(GST?statBlock(agg(GST),`전체 플레이어 ${GST.p}명 (주인만 보여요)`):'')+'<p class="note2">이 데이터로 어느 구간이 어렵고 어떤 타워가 인기 있는지 보고 밸런스를 조정해요.</p>'}
async function statsInit(){if(!DB||!USER)return;let own=false;try{own=await USER.isOwner()}catch(e){}if(!own)return;
  DB.collection('stats').limit(300).onSnapshot(s=>{const runs=[];for(const d of s.docs){const x=cleanMeta({runs:(d.data()||{}).runs}).runs;runs.push(...x)}GST=runs;GST.p=s.size;renderStats()},()=>{})}
// ---- 데스크톱 앱 ----
let DESK=null;async function deskInit(){if(!DESK||!DESK.install)return;try{if(await DESK.install.state()==='available'){$('deskB').hidden=false;$('deskB').onclick=()=>DESK.install.request().catch(()=>{})}}catch(e){}}
// ---- 언어 ----
const EN={'골드 칩':'Gold chips','코인':'Coins','라이프':'Life','웨이브':'Wave','점수':'Score','최고 점수':'Best','확대':'Zoom in','축소':'Zoom out','시점 초기화':'Reset view',
  '타워 — 고른 뒤 테이블 빈칸을 누르세요':'Towers — pick one, then tap an empty cell','장비 — 고른 뒤 타워를 누르면 장착':'Gear — pick one, then tap a tower','출석 체크 · 일일 미션':'Check-in · Daily missions','시즌 패스':'Season pass',
  '주간 레이드':'Weekly raid','커뮤니티 맵':'Community maps','신화 조합':'Mythic fusion','랭킹':'Leaderboard','멀티플레이':'Multiplayer','도감 · 업적':'Collection · Achievements','플레이 분석':'Play analytics','게임 방법':'How to play',
  '전체':'All time','오늘의 도전':'Daily challenge','대전':'Versus','협동':'Co-op','데스크톱 앱 설치':'Install desktop app','튜토리얼 건너뛰기':'Skip tutorial','입장':'Join','골드 칩 상점':'Gold chip shop','럭키 캡슐':'Lucky capsule','이벤트':'Events','플레이':'Play','상점·캡슐':'Shop · Capsule','딜러·도감':'Dealers · Codex','레이드·패스':'Raid · Pass','멀티':'Multi','딜러 선택':'Dealers','설정':'Settings','감정 표현':'Emotes','멀티 안내':'How multiplayer works','카지노 영지':'Casino Estate','결과 카드':'Result card','잭팟 시티':'Jackpot City'};
function applyLang(){for(const el of document.querySelectorAll('.stat span,.cam button,.slot .lbl,.card h3,.rules summary,#lbTabs button,#mpMode button,#deskB,#coachSkip,#mpF button,.ltabs span,#setB,#emoT')){if(!el.dataset.ko)el.dataset.ko=el.textContent;el.textContent=P.lang==='en'?(EN[el.dataset.ko]||el.dataset.ko):el.dataset.ko}
  $('langB').textContent=P.lang==='en'?'한국어':'English';document.documentElement.lang=P.lang;if(typeof audUI==='function')audUI()}
$('langB').onclick=()=>{P.lang=P.lang==='en'?'ko':'en';saveMeta();applyLang();if(S)ui();renderStart();updLobbyB();toast(P.lang==='en'?'English: main screens and buttons (details stay in Korean for now)':'한국어로 바꿨어요')};


// ================= 경제: 골드 칩 상점 · 럭키 캡슐 · 외형 · 이벤트 교환소 · 주간 변형 =================
const INVMAX=()=>8+(P.up?P.up.inv:0),GMAX=()=>6+(P.up?P.up.gear:0);
const INV_COST=[500,1000,2000,4000],GEAR_COST=[800,1600],COMMON_PRICE=300,CAP1=150,CAP10=1350;
const CAT_N={felt:'테이블',chip:'칩 몬스터',reel:'릴 테마',card:'카드 뒷면',base:'타워 받침',outfit:'딜러 의상'};
function cosOwned(id){const C=COS[id];return C.cat==='felt'?P.own.felts.includes(C.key):P.own.cos.includes(id)}
function cosGrant(id){const C=COS[id];if(C.cat==='felt'){if(!P.own.felts.includes(C.key))P.own.felts.push(C.key)}else if(!P.own.cos.includes(id))P.own.cos.push(id)}
function cosSel(id){const C=COS[id];return C.cat==='felt'?P.sel.felt===C.key:P.sel.cos[C.cat]===id}
function cosEquip(id){const C=COS[id];if(!C||!cosOwned(id))return;if(C.cat==='felt')P.sel.felt=P.sel.felt===C.key?'green':C.key;else P.sel.cos[C.cat]=P.sel.cos[C.cat]===id?'':id;applyCos();saveMeta();metaUI()}
const swc=(id)=>{const C=COS[id];return`<span class="swc ${C.cat}" style="background:${C.sw}"></span>`};
function cosTile(id,extra=''){const C=COS[id];return`<button class="cos ${cosSel(id)?'on':''} ${extra}" data-cos="${id}" title="${CAT_N[C.cat]} · ${C.n}">${swc(id)}<span>${C.n}</span><small class="rar-${C.rar}">${C.rar==='e'?'이벤트':RAR[C.rar].n}</small></button>`}
// ---- 외형 적용 ----
const BASEMAT=M(0x3e1c10,{roughness:.45,envMapIntensity:.35}),OUTMAT=M(0x18181e,{roughness:.6,envMapIntensity:.25});
const chipSkin=()=>{const id=P.sel.cos.chip;return id&&COS[id]?COS[id]:null};
function applyCos(){const rl=document.querySelector('.reels');if(rl){rl.className='reels';const r=P.sel.cos.reel;if(r)rl.classList.add('rt-'+r.split(':')[1])}
  const cd=COS[P.sel.cos.card];MAT.card.color.set(cd?cd.col:0xffffff);MAT.card.emissive.set(cd&&cd.em?cd.col:0x444444);
  const bs=COS[P.sel.cos.base];BASEMAT.color.set(bs?bs.col:0x3e1c10);BASEMAT.metalness=bs&&bs.metal?.85:.1;BASEMAT.roughness=bs&&bs.metal?.3:.45;BASEMAT.envMapIntensity=bs&&bs.metal?1.1:.3;
  const of=COS[P.sel.cos.outfit];OUTMAT.color.set(of?of.col:0x18181e);OUTMAT.metalness=of&&of.metal?.7:.1;OUTMAT.envMapIntensity=of&&of.metal?1:.25;
  for(const k of Object.keys(chipMat)){if(k==='boss'||k==='raid'||k==='gold')continue;const t=chipMat[k][1];t.map.dispose();t.map=faceTex(k);t.needsUpdate=true}
  paintFelt(P.sel.felt)}
// ---- 골드 칩 상점 ----
function buyUp(k){const lv=P.up[k],cost=(k==='inv'?INV_COST:GEAR_COST)[lv];if(cost==null)return;if(P.chips<cost)return toast(`골드 칩이 ${cost-P.chips}개 부족해요`);
  P.chips-=cost;P.up[k]++;SX.buy();toast(k==='inv'?`타워 인벤토리 ${INVMAX()}칸으로 확장!`:`장비칸 ${GMAX()}칸으로 확장!`);saveMeta();metaUI();if(S){invUI();slotUI()}}
function buyCommon(id){const C=COS[id];if(!C||C.rar!=='c'||cosOwned(id))return;if(P.chips<COMMON_PRICE)return toast('골드 칩이 부족해요');P.chips-=COMMON_PRICE;cosGrant(id);SX.buy();toast(`${C.n} 구매! 눌러서 장착하세요`);saveMeta();metaUI()}
function renderShopC(){const el=$('shopC');if(!el)return;const il=P.up.inv,gl=P.up.gear,commons=Object.keys(COS).filter(id=>COS[id].rar==='c');
  el.innerHTML=`<p class="note2">보유 골드 칩 <b>${P.chips}</b> · 출석·미션·칩 은행·스트리트 세금·레이드로 모아요</p>
    <div class="srow"><span><b>타워 인벤토리 확장</b> · 지금 ${INVMAX()}칸 (최대 12)</span><button class="btn2" data-up="inv" ${il>=4?'disabled':''}>${il>=4?'최대':INV_COST[il]+'칩 · +1칸'}</button><small>칸이 많을수록 여유롭지만, 합칠지 놓을지 고민하는 재미도 있어요</small></div>
    <div class="srow"><span><b>장비칸 확장</b> · 지금 ${GMAX()}칸 (최대 8)</span><button class="btn2" data-up="gear" ${gl>=2?'disabled':''}>${gl>=2?'최대':GEAR_COST[gl]+'칩 · +1칸'}</button><small>장비를 더 많이 모아 둘 수 있어요</small></div>
    <p class="note2">일반 외형 바로 구매 · 각 ${COMMON_PRICE}칩 (희귀·전설은 럭키 캡슐에서만)</p><div class="cosg">${commons.map(id=>cosOwned(id)?cosTile(id):`<button class="cos" data-buyc="${id}">${swc(id)}<span>${COS[id].n}</span><small>${COMMON_PRICE}칩</small></button>`).join('')}</div>`}
// ---- 럭키 캡슐 (외형 전용, 확률 공개, 천장) ----
const CAP_ODDS={c:70,r:25,l:5};
function pull1(){const cap=P.cap;let rar;cap.n++;cap.l++;cap.t++;
  if(cap.l>=50)rar='l';else if(cap.n>=10){rar=Math.random()<5/30?'l':'r'}else{const x=Math.random()*100;rar=x<CAP_ODDS.l?'l':x<CAP_ODDS.l+CAP_ODDS.r?'r':'c'}
  if(rar!=='c')cap.n=0;if(rar==='l')cap.l=0;const pool=Object.keys(COS).filter(id=>COS[id].rar===rar),id=pool[Math.floor(Math.random()*pool.length)],dup=cosOwned(id);
  if(dup)P.chips+=RAR[rar].ref;else cosGrant(id);return{id,rar,dup}}
function pullCap(n){const cost=n===10?CAP10:CAP1;if(P.chips<cost)return toast(`골드 칩이 ${cost-P.chips}개 부족해요`);P.chips-=cost;const res=[];for(let i=0;i<n;i++)res.push(pull1());saveMeta();
  const best=res.some(r=>r.rar==='l')?'l':res.some(r=>r.rar==='r')?'r':'c';SX.spin();setTimeout(()=>best==='l'?SX.jackpot(false):best==='r'?SX.charm():SX.pair(),350);
  $('capR').innerHTML=res.map((r,i)=>`<div class="cos ${r.rar}" style="animation-delay:${i*.08}s">${swc(r.id)}<span>${COS[r.id].n}</span><small class="rar-${r.rar}">${RAR[r.rar].n}${r.dup?` · 중복 +${RAR[r.rar].ref}칩`:' · NEW'}</small></div>`).join('');
  $('capN').textContent=`${CAT_N[COS[res[0].id].cat]} 등 ${n}개 · 받은 외형은 럭키 캡슐 카드의 "내 외형"에서 눌러 장착해요`;$('capD').showModal();metaUI()}
function renderCap(){const el=$('capC');if(!el)return;const cap=P.cap;const mine=Object.keys(COS).filter(cosOwned);
  el.innerHTML=`<p class="note2">외형만 나와요 · 성능에 영향 없음 · 골드 칩으로만 뽑아요</p>
    <p class="note2">확률: <span class="rar-c">일반 ${CAP_ODDS.c}%</span> · <span class="rar-r">희귀 ${CAP_ODDS.r}%</span> · <span class="rar-l">전설 ${CAP_ODDS.l}%</span> · 중복이면 골드 칩 환급 (일반 30, 희귀 100, 전설 400)</p>
    <div class="pity"><span>희귀 이상 천장</span><span><i style="width:${cap.n/10*100}%"></i></span><span>${cap.n}/10</span></div>
    <div class="pity"><span>전설 천장</span><span><i style="width:${cap.l/50*100}%"></i></span><span>${cap.l}/50</span></div>
    <div class="row2" style="justify-content:flex-start"><button class="btn2" data-cap="1">1회 · ${CAP1}칩</button><button class="btn2" data-cap="10">10회 · ${CAP10}칩</button></div>
    <p class="note2">내 외형 ${mine.length}/${Object.keys(COS).length} · 눌러서 장착/해제</p>${Object.keys(CAT_N).map(cat=>{const ids=Object.keys(COS).filter(id=>COS[id].cat===cat);return`<p class="note2">${CAT_N[cat]}</p><div class="cosg">${ids.map(id=>cosOwned(id)?cosTile(id):cosTile(id,'lock')).join('')}</div>`}).join('')}`}
// ---- 이벤트 · 복귀 · 교환소 ----
function renderEvt(){const el=$('evtC');if(!el)return;let h='';
  if(P.comeback>=today)h+=`<div class="evban"><b>돌아온 걸 환영해요!</b> ${P.comeback.slice(5).replace('-','/')}까지 골드 칩 2배</div>`;
  h+=`<div class="evban"><b>주간 변형 · ${MUT.n}</b><br>${MUT.d} · 맵 ${MAPS[mutMap].n}<br>이번 주 웨이브 10 도달 보상 300칩 ${P.mutw===weekId?'(받음)':''}</div>`;
  if(EVT){const tok=P.tok[EVT.id]||0,items=Object.keys(COS).filter(id=>COS[id].ev===EVT.id);
    h+=`<div class="evban"><b>${EVT.n}</b> · ${EVT.to.slice(5).replace('-','/')}까지<br>${EVT.d}</div><p class="note2">이벤트 토큰 <b>${tok}</b>개 · 웨이브 클리어 +1, 레이드 +3 · 이벤트가 끝나면 토큰은 사라져요</p>
      <div class="cosg">${items.map(id=>cosOwned(id)?cosTile(id):`<button class="cos" data-tok="${id}" ${tok<COS[id].cost?'disabled':''}>${swc(id)}<span>${COS[id].n}</span><small class="rar-e">토큰 ${COS[id].cost}</small></button>`).join('')||'<p class="note2">이번 이벤트 교환 아이템이 없어요</p>'}</div>`}
  else h+='<p class="note2">진행 중인 한정 이벤트가 없어요. 다음 이벤트: '+(EVENTS_LT.find(e=>e.from>today)||{n:'준비 중'}).n+'</p>';
  el.innerHTML=h}
function buyTok(id){const C=COS[id];if(!C||!EVT||C.ev!==EVT.id||cosOwned(id))return;const t=P.tok[EVT.id]||0;if(t<C.cost)return;P.tok[EVT.id]=t-C.cost;cosGrant(id);SX.buy();toast(`${C.n} 교환 완료! 눌러서 장착하세요`);saveMeta();metaUI()}
function evtToken(n){if(!EVT)return;P.tok[EVT.id]=(P.tok[EVT.id]||0)+n;saveSoon();metaSoon()}
// ---- 주간 변형 ----
const MUTS=[{id:'cherry',n:'체리 축제',d:'슬롯에서 체리가 3배 자주 나와요'},{id:'speedy',n:'스피드 칩',d:'적 속도 +25%, 처치 코인 +30%'},{id:'gear',n:'장비 비',d:'적 처치 시 3% 확률로 장비 드롭'},
  {id:'boss',n:'보스 러시',d:'3웨이브마다 보스 등장'},{id:'rich',n:'부자 테이블',d:'시작 코인 +100, 스핀 비용 +3'},{id:'glass',n:'유리 대포',d:'타워 공격력 +50%, 라이프 10'}];
const MUT=MUTS[hashStr(weekId+'m')%MUTS.length],mutMap=hashStr(weekId+'mm')%MAPS.length;
const bossW=w=>S&&S.stg?dw(w)===S.stg.goal:S&&S.mut==='boss'?w%3===0:w%5===0;
// ---- 커뮤니티 목표 ----
const CG=[[1e6,200],[5e6,400],[2e7,800]];
function cgHtml(total){if(P.cg.week!==weekId)P.cg={week:weekId,claimed:[]};const f=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+'백만':Math.round(n).toLocaleString('ko-KR');
  return`<p class="note2"><b>커뮤니티 목표</b> · 모든 플레이어의 이번 주 레이드 피해 합계</p>${CG.map(([g,rw],i)=>`<div class="srow"><span>${f(g)} 피해 달성 <small>(${Math.min(100,Math.floor(total/g*100))}%)</small></span><button class="btn2 ${total>=g&&!P.cg.claimed.includes(i)?'':'sec'}" data-cg="${i}" ${total>=g&&!P.cg.claimed.includes(i)?'':'disabled'}>${P.cg.claimed.includes(i)?'받음':total>=g?`+${rw}칩`:'진행 중'}</button><div class="bar" style="grid-column:1;height:6px;background:#3b1f14;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;width:${Math.min(100,total/g*100)}%;background:var(--green)"></i></div></div>`).join('')}`}
function claimCg(i){const tot=RAIDS.filter(r=>r.week===weekId).reduce((a,r)=>a+Math.max(0,Number(r.dmg)||0),0);if(P.cg.week!==weekId)P.cg={week:weekId,claimed:[]};if(tot<CG[i][0]||P.cg.claimed.includes(i))return;P.cg.claimed.push(i);gainChips(CG[i][1]);SX.charm();saveMeta();metaUI()}
// ---- 패널 이벤트 ----
$('shopC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.up)buyUp(b.dataset.up);else if(b.dataset.buyc)buyCommon(b.dataset.buyc);else if(b.dataset.cos)cosEquip(b.dataset.cos)});
$('capC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.cap)pullCap(+b.dataset.cap);else if(b.dataset.cos&&!b.classList.contains('lock'))cosEquip(b.dataset.cos)});
$('evtC').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.tok)buyTok(b.dataset.tok);else if(b.dataset.cos)cosEquip(b.dataset.cos)});
$('raidC').addEventListener('click',ev=>{const b=ev.target.closest('[data-cg]');if(b)claimCg(+b.dataset.cg)});
$('capX').onclick=()=>$('capD').close();

function canMergeAny(it){if(it.l>=5)return false;return S.inv.filter(o=>o.t===it.t&&o.l===it.l).length>1||S.towers.some(t=>!TYPES[t.t].myth&&t.t===it.t&&t.l===it.l)}



// ================= v2 · 로비/인게임 화면 · HUD · 합성 손맛 · 피버 · 보스 =================
// ---- 화면 전환 ----
function updLobbyB(){const live=!!(S&&started&&!S.over),b=$('lobbyB');b.hidden=SCR==='lobby'&&!live;b.textContent=SCR==='lobby'?L('게임으로','Back to game'):L('로비','Lobby')}
function showScreen(s){SCR=s;document.body.classList.toggle('scr-lobby',s==='lobby');document.body.classList.toggle('scr-game',s==='game');const live=!!(S&&started&&!S.over);
  if(s==='lobby'){if(live&&!S.paused){S.paused=true;S.lobbyP=true;$('pz').hidden=false;$('pauseB').textContent=L('계속하기','Resume')}$('coach').hidden=true;renderStart();lobbyDots();nbGuide();try{pvKick()}catch(e){}}
  else{if(S&&S.lobbyP){S.lobbyP=false;S.paused=false;$('pz').hidden=true;$('pauseB').textContent=L('일시정지','Pause')}if(TS>=0)posCoach()}
  $('setP').hidden=true;$('setB').setAttribute('aria-expanded','false');updLobbyB();try{scrollTo(0,0)}catch(e){}if(s==='game')try{pvStop()}catch(e){}}
let LTAB='play';
// v10 · 5탭 도킹: 레이드·멀티·영지는 '더보기' 시트에서 연다
const DOCKG={raid:'more',multi:'more',estate:'more'};
function moreSheet(open){const w=$('moreSheet');if(!w)return;w.classList.toggle('on',!!open);if(open&&$('moreX'))$('moreX').focus()}
function lobbyTab(t){
  if(t==='more'){moreSheet(true);return}
  LTAB=t;
  const act=DOCKG[t]||t;
  for(const b of $('ltabs').children){const on=b.dataset.tab===act;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)}
  for(const p of document.querySelectorAll('.lpane'))p.classList.toggle('on',p.dataset.pane===t);
  if(t==='play')nbGuide();
  try{scrollTo({top:0})}catch(e){}
}
$('ltabs').addEventListener('click',ev=>{const b=ev.target.closest('button[data-tab]');if(b)lobbyTab(b.dataset.tab)});
// 더보기 시트
if($('moreBd'))$('moreBd').onclick=()=>moreSheet(false);
if($('moreX'))$('moreX').onclick=()=>moreSheet(false);
if($('moreSheet'))$('moreSheet').addEventListener('click',ev=>{const b=ev.target.closest('button[data-tab]');if(!b)return;moreSheet(false);lobbyTab(b.dataset.tab);if(b.dataset.tab==='estate')renderEstate();if(b.dataset.tab==='multi')mpNote&&mpNote('같은 방 코드로 들어온 사람과 실시간으로 겨뤄요.');});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('moreSheet')&&$('moreSheet').classList.contains('on'))moreSheet(false)});
document.addEventListener('click',ev=>{const w=$('moreSheet');if(w&&w.classList.contains('on')&&!ev.target.closest('#moreSheet,.dock'))moreSheet(false)});
function lobbyDots(){const d=(t,on)=>{const el=$('ltabs').querySelector(`[data-tab="${t}"] .dot`);if(el)el.hidden=!on};ensureMissions();ensureSeason();
  d('play',P.att.last!==today||P.miss.list.some((m,i)=>m.p>=m.g&&!P.miss.claimed.includes(i))||(P.miss.claimed.length>=3&&!P.miss.bonus));
  const t=seasonTier();d('raid',Array.from({length:t},(_,i)=>i).some(i=>!P.season.claimed.includes(i)));estTabDots();stgDot();cityDot()}
$('lobbyB').onclick=()=>showScreen(SCR==='lobby'?'game':'lobby');
$('setB').onclick=ev=>{ev.stopPropagation();const p=$('setP');p.hidden=!p.hidden;$('setB').setAttribute('aria-expanded',String(!p.hidden))};
document.addEventListener('click',ev=>{const p=$('setP');if(!p.hidden&&!ev.target.closest('#setP,#setB')){p.hidden=true;$('setB').setAttribute('aria-expanded','false')}});
$('infoX').onclick=()=>{if(!S)return;S.sel=null;S.pick=null;infoUI();invUI()};
// ---- 감정 표현 (게임 화면) ----
$('emoG').innerHTML=EMOTES.map((e,i)=>`<button data-emo="${i}">${e}</button>`).join('');
$('emoG').addEventListener('click',ev=>{const b=ev.target.closest('[data-emo]');if(b){sendEmote(+b.dataset.emo);$('emoG').hidden=true;$('emoT').setAttribute('aria-expanded','false')}});
$('emoT').onclick=()=>{const g=$('emoG');g.hidden=!g.hidden;$('emoT').setAttribute('aria-expanded',String(!g.hidden))};

// ---- 배치 · 합성 ----
const towerKey=()=>S.towers.reduce((a,t)=>a+t.c*13+t.r*7+t.l,0)+'|'+S.towers.length+'|'+S.hero.c+','+S.hero.r;
const PATHL=()=>{if(PATHL.m!==MAP){PATHL.m=MAP;PATHL.v=[...PATH].map(k=>k.split(',').map(Number))}return PATHL.v};
function cellScore(c,r,Rr){let sc=0;for(const[pc,pr]of PATHL())if(Math.hypot(pc-c,pr-r)<=Rr+.3)sc++;return sc}
let BC={k:'',v:null};
function bestCell(it){const key=it.t+it.l+'|'+towerKey();if(BC.k===key)return BC.v;const Rr=stat(it).range;let best=null,bs=-1;
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(PATH.has(c+','+r)||occupied(c,r))continue;const sc=cellScore(c,r,Rr)-.01*(Math.abs(c-5.5)+Math.abs(r-3.5));if(sc>bs){bs=sc;best={c,r}}}
  BC={k:key,v:best};return best}
function autoPlaceIdx(i,manual){const it=S.inv[i];if(!it)return false;const tw=S.towers.find(t=>!TYPES[t.t].myth&&t.t===it.t&&t.l===it.l&&t.l<5);S.sel={k:'t',i};
  if(tw){onCell({c:tw.c,r:tw.r});return true}const best=bestCell(it);if(best){onCell(best);return true}
  S.sel=null;if(!manual){S.inv.splice(i,1);S.coins+=5;invUI()}else{toast(L('놓을 빈칸이 없어요','No empty cell left'));invUI();infoUI()}return false}
function autoPlaceSel(){if(!S||!started||S.over||!S.inv.length)return;if(S.sel&&S.sel.k==='t'&&S.inv[S.sel.i])return autoPlaceIdx(S.sel.i,true);
  let n=0;while(S.inv.length&&n<24){if(!autoPlaceIdx(0,true))break;n++}if(n>1)toast(L(`자동 배치 ${n}개 완료`,`Placed ${n} towers`))}
const invMateIdx=tw=>TYPES[tw.t].myth||tw.l>=5?-1:S.inv.findIndex(o=>o.t===tw.t&&o.l===tw.l);
const imergeN=it=>it.l>=5?0:S.inv.filter(o=>o!==it&&o.t===it.t&&o.l===it.l).length+S.towers.filter(t=>!TYPES[t.t].myth&&t.t===it.t&&t.l===it.l).length;
function invQuickMerge(){const sel=S.sel;if(!sel||sel.k!=='t')return;const it=S.inv[sel.i];if(!it||it.l>=5)return;
  const tw=S.towers.find(t=>!TYPES[t.t].myth&&t.t===it.t&&t.l===it.l);if(tw)return onCell({c:tw.c,r:tw.r});
  const c=S.inv.find(o=>o!==it&&o.t===it.t&&o.l===it.l);if(!c)return;c.l++;S.inv.splice(sel.i,1);S.sel={k:'t',i:S.inv.indexOf(c)};SX.merge();mission('merge');if(ch('merger'))S.coins+=10;
  toast(`인벤토리 합성! ${TYPES[c.t].n} Lv${c.l}`);invUI();infoUI();ui()}
function boardQuickMerge(p){const o=S.towers.find(x=>x!==p&&canMerge(x,p));if(o)return boardMerge(o,p);const j=invMateIdx(p);if(j>=0){S.sel={k:'t',i:j};onCell({c:p.c,r:p.r})}}
function mergeSilent(src,dst){dst.l++;for(const k of src.gear){if(dst.gear.length<slots(dst)&&!has(dst,k))dst.gear.push(k);else if(S.ginv.length<GMAX())S.ginv.push(k)}
  if(dst.path==null&&src.path!=null)dst.path=src.path;dst.kills+=src.kills;scene.remove(src.g);S.towers.splice(S.towers.indexOf(src),1);buildTower(dst);burst(dst.x,.8,dst.z,18,TYPES[dst.t].col)}
function mergeAll(){if(!S||!started||S.over)return;let n=0,guard=0,top=null;
  while(guard++<80){let did=false;
    for(let i=0;i<S.inv.length&&!did;i++){const it=S.inv[i],tw=S.towers.find(t=>!TYPES[t.t].myth&&t.t===it.t&&t.l===it.l&&t.l<5);if(tw){tw.l++;S.inv.splice(i,1);buildTower(tw);burst(tw.x,.8,tw.z,18,TYPES[tw.t].col);did=true;top=tw}}
    for(let i=0;i<S.inv.length&&!did;i++)for(let j=i+1;j<S.inv.length&&!did;j++){const a=S.inv[i],b=S.inv[j];if(a.t===b.t&&a.l===b.l&&a.l<5){a.l++;S.inv.splice(j,1);did=true}}
    if(!did)for(const a of S.towers){const b=S.towers.find(o=>o!==a&&canMerge(a,o));if(b){const sa=cellScore(a.c,a.r,stat(a).range),sb=cellScore(b.c,b.r,stat(b).range),[src,dst]=sa>=sb?[b,a]:[a,b];mergeSilent(src,dst);did=true;top=dst;break}}
    if(!did)break;n++;mission('merge');if(ch('merger'))S.coins+=10}
  if(!n)return toast(L('지금은 합성할 타워가 없어요','Nothing to merge right now'));
  S.sel=null;S.pick=top||null;SX.merge();if(n>=3){stamp(`MERGE ×${n}`,'wave');S.shake=.15}toast(L(`원클릭 합성 ${n}회!`,`Merged ×${n}!`));feverAdd(Math.min(10,n*2));afterTowersChanged()}
function mergeCount(){if(!S)return 0;const g={};let n=0;for(const it of S.inv)if(it.l<5){const k=it.t+'|'+it.l;g[k]=(g[k]||0)+1}
  for(const t of S.towers)if(!TYPES[t.t].myth&&t.l<5){const k=t.t+'|'+t.l;g[k]=(g[k]||0)+1}for(const k in g)n+=Math.floor(g[k]/2);return n}
function invHead(){if(!S)return;const mc=mergeCount(),sel=S.sel&&S.sel.k==='t';$('invL').textContent=L(`타워 ${S.inv.length}/${INVMAX()}`,`Towers ${S.inv.length}/${INVMAX()}`);
  const mb=$('mergeAllB');mb.disabled=!mc||S.over;mb.textContent=mc?L(`합성 ×${mc}`,`Merge ×${mc}`):L('합성','Merge');mb.title=L('같은 타워·같은 레벨을 한 번에 합쳐요 (M)','Merge every matching pair (M)');
  const ab=$('autoPB');ab.disabled=!S.inv.length||S.over;ab.textContent=sel?L('자동 배치','Auto place'):L('전부 배치','Place all');ab.title=L('사거리 안에 길이 가장 많이 들어오는 칸에 놓아요 (A)','Places on the cell covering the most path (A)')}
$('autoPB').onclick=()=>autoPlaceSel();$('mergeAllB').onclick=()=>mergeAll();
function craftReady(){if(!S||S.over)return;for(let i=0;i<RECIPES.length;i++)if(findRecipe(RECIPES[i]))return craft(i)}
$('recipes').addEventListener('pointerover',ev=>{const m=ev.target.closest('.myth');MHL=m?+m.dataset.ri:-1});
$('recipes').addEventListener('pointerleave',()=>{MHL=-1});

// ---- 3D 보드 하이라이트 · 합성 표시 ----
const HLG=new THREE.PlaneGeometry(.9,.9),hm=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,depthWrite:false});
const HLM={place:hm(0xffd23f),best:hm(0xfff6c4),merge:hm(0x5fd39a),gear:hm(0x6fb4ff),myth:hm(0xb98bff)};
const HL=[];for(let i=0;i<COLS*ROWS;i++){const m=new THREE.Mesh(HLG,HLM.place);m.rotation.x=-Math.PI/2;m.visible=false;m.renderOrder=2;scene.add(m);HL.push(m)}
const MKM=new THREE.MeshBasicMaterial({color:0x5fd39a,transparent:true,opacity:.85,depthWrite:false}),MKG=new THREE.TorusGeometry(.47,.035,8,40),MKC=new THREE.ConeGeometry(.1,.22,12);
const MK=[];for(let i=0;i<40;i++){const g=new THREE.Group(),r=new THREE.Mesh(MKG,MKM),c=new THREE.Mesh(MKC,MKM);r.rotation.x=Math.PI/2;r.position.y=.12;c.rotation.x=Math.PI;c.position.y=1.9;g.add(r,c);g.visible=false;scene.add(g);MK.push({g,r,c})}
let hlN=0,mkN=0,lampFx=false;const BLOOM0=bloom?bloom.strength:0;
function hudFrame(now){const pulse=.5+.5*Math.sin(now*5);HLM.place.opacity=.14+.16*pulse;HLM.best.opacity=.35+.35*pulse;HLM.merge.opacity=.32+.32*pulse;HLM.gear.opacity=.25+.25*pulse;HLM.myth.opacity=.35+.35*pulse;MKM.opacity=.5+.4*pulse;
  let hi=0;const put=(c,r,mat)=>{if(hi>=HL.length)return;const m=HL[hi++];m.position.set(wx(c),.095,wz(r));m.material=mat;m.visible=true};
  const live=!!(S&&started&&!S.over);
  if(live){const sel=S.sel,TM=new Map(S.towers.map(t=>[t.c+','+t.r,t])),isH=(c,r)=>S.hero.c===c&&S.hero.r===r;
    if(sel&&sel.k==='t'&&S.inv[sel.i]){const it=S.inv[sel.i],bc=bestCell(it);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(PATH.has(c+','+r)||isH(c,r))continue;const tw=TM.get(c+','+r);
        if(tw){if(!TYPES[tw.t].myth&&tw.t===it.t&&tw.l===it.l&&tw.l<5)put(c,r,HLM.merge)}else put(c,r,bc&&bc.c===c&&bc.r===r?HLM.best:HLM.place)}}
    else if(sel&&(sel.k==='move'||sel.k==='hero')){for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(!PATH.has(c+','+r)&&!occupied(c,r))put(c,r,HLM.place)}
    else if(sel&&sel.k==='merge'){for(const t of S.towers)if(t!==sel.tw&&canMerge(sel.tw,t))put(t.c,t.r,HLM.merge)}
    else if(sel&&sel.k==='g'){const k=S.ginv[sel.i];for(const t of S.towers)if(t.gear.length<slots(t)&&!has(t,k))put(t.c,t.r,HLM.gear)}
    if(MHL>=0&&RECIPES[MHL]){const u=findRecipe(RECIPES[MHL]);if(u)for(const t of u)put(t.c,t.r,HLM.myth)}}
  for(let i=hi;i<hlN;i++)HL[i].visible=false;hlN=hi;
  let mi=0;if(live&&!(S.sel&&S.sel.k==='t')){for(const t of S.towers){if(mi>=MK.length)break;if(TYPES[t.t].myth||t.l>=5)continue;
      if(!(S.towers.some(o=>o!==t&&canMerge(o,t))||S.inv.some(o=>o.t===t.t&&o.l===t.l)))continue;const k=MK[mi++];k.g.visible=true;k.g.position.set(t.x,0,t.z);k.c.position.y=1.9+Math.sin(now*5+t.c)*.08;k.r.scale.setScalar(1+.07*Math.sin(now*6+t.r))}}
  for(let i=mi;i<mkN;i++)MK[i].g.visible=false;mkN=mi;
  bossFrame();
  if(live&&S.fever&&S.fever.t>0){lampFx=true;lamp.color.setHSL((now*.35)%1,1,.62);lamp.intensity=1.5;if(bloom)bloom.strength=BLOOM0+.35;S.bulbFlash=Math.max(S.bulbFlash,.3);$('fevT').textContent=S.fever.t.toFixed(1);$('fevBar').style.width=S.fever.m+'%';$('fevN').textContent=S.fever.t.toFixed(1)+'s'}
  else if(lampFx){lampFx=false;lamp.color.set(0xffb347);lamp.intensity=.5;if(bloom)bloom.strength=BLOOM0}econHud()}

// ---- 보스 경고 · 체력바 ----
let bossLag=1,bossRef=null;
function bossWarn(w){const el=$('bossWarn');$('bossWarnT').textContent=L(`${S.stg&&S.stg.boss?'챕터 보스 · ':''}웨이브 ${dw(w)} · 보스 등장`,`Wave ${w} · Boss incoming`)+(S.rule?` · ${RULES[S.rule].n}: ${RULES[S.rule].d}`:'');
  el.hidden=true;void el.offsetWidth;el.hidden=false;SX.bossWarn();S.shake=.3;clearTimeout(bossWarn.h);bossWarn.h=setTimeout(()=>{el.hidden=true},2800)}
function bossFrame(){const bb=$('bossBar'),hide=()=>{if(!bb.hidden){bb.hidden=true;stage.classList.remove('hasboss')}bossRef=null};
  if(!S||!started||S.over||S.raid)return hide();const bs=S.enemies.filter(e=>e.k==='boss'&&!e.dead);if(!bs.length)return hide();
  const e=bs.reduce((a,b)=>b.hp>a.hp?b:a),r=Math.max(0,Math.min(1,e.hp/e.max));
  if(bb.hidden||bossRef!==e){bb.hidden=false;stage.classList.add('hasboss');if(bossRef!==e)bossLag=r;bossRef=e;$('bossN').textContent=L(`웨이브 ${dw(S.wave)} 보스`,`Wave ${S.wave} boss`)}
  bossLag=bossLag>r?Math.max(r,bossLag-.004-(bossLag-r)*.03):r;
  $('bossHp').style.width=(r*100).toFixed(1)+'%';$('bossLag').style.width=(bossLag*100).toFixed(1)+'%';$('bossPct').textContent=Math.ceil(r*100)+'%';
  $('bossR').textContent=(S.rule?RULES[S.rule].n:'')+(bs.length>1?` · ×${bs.length}`:'');bb.classList.toggle('low',r<.3)}

// ---- 니어 미스 · 피버 ----
function nearMiss(){const rb=document.querySelector('.reels');rb.classList.remove('near');void rb.offsetWidth;rb.classList.add('near');SX.nearMiss();
  toast(L('아깝다! 니어 미스 · 피버 +10','So close! Near miss · Fever +10')+(S.tokens>0&&unl('nudge')?L(' · 넛지로 잭팟을 노려 보세요',' · try a nudge'):''));feverAdd(10)}
function feverUI(){const el=$('fever');if(!el)return;const f=S&&S.fever,m=f?f.m:0,on=!!(f&&f.t>0);$('fevBar').style.width=m+'%';el.classList.toggle('ready',!!(f&&f.ready));el.classList.toggle('on',on);
  $('fevN').textContent=on?f.t.toFixed(1)+'s':f&&f.ready?L('준비!','READY'):Math.floor(m)+'%';$('fevTag').hidden=!on}
function feverAdd(n,quiet){if(!S||S.over||!started||!S.fever)return;const f=S.fever;if(f.t>0||f.ready)return;f.m=Math.min(100,f.m+n);
  if(!quiet){const el=$('fever');el.classList.remove('gain');void el.offsetWidth;el.classList.add('gain')}
  if(f.m>=100){if(S.on)feverStart();else{f.ready=true;toast(L('FEVER 준비 완료! 다음 웨이브가 시작되면 바로 발동해요','FEVER ready! It fires when the next wave starts'));SX.charm()}}feverUI()}
function feverStart(){const f=S.fever;S.stats.fevers=(S.stats.fevers||0)+1;f.dur=10+rsv('fv')+cperk('fever');f.t=f.dur;f.m=100;f.ready=false;document.body.classList.add('fever');stamp('FEVER TIME!','fev');SX.fever();coinRain(36);S.bulbFlash=3;
  toast(L(`FEVER TIME! ${fmt1(f.dur)}초간 전체 타워 공속 +50% · 처치 코인 +50%`,`FEVER TIME! ${fmt1(f.dur)}s of +50% attack speed and +50% coins`));AU.setLevel(2);feverUI();chipsUI();if(S.pick&&S.pick!=='hero')infoUI()}
function feverTick(dt){const f=S.fever;if(!f||f.t<=0||!S.on)return;f.t-=dt;f.m=Math.max(0,f.t/(f.dur||10)*100);if(f.t<=0)feverEnd()}
function feverEnd(quiet){if(!S||!S.fever)return;const was=S.fever.t>0;S.fever.t=0;if(was)S.fever.m=0;document.body.classList.remove('fever');feverUI();chipsUI();
  if(was&&!quiet){toast(L('피버 종료 · 잭팟과 콤보로 게이지를 다시 채우세요','Fever over · refill it with jackpots and combos'));AU.setLevel(S.on?(S.rule?2:1):0)}}



// ================= v3 · 장기 성장 루프: 카지노 영지 · 스트리트 점령전 · 릴 개조 · 올인 베팅 · 더블 다운 =================
// ---- 세이브 마이그레이션 (cleanMeta 안에서 스크립트 로드 시점에 호출됨: 여기서는 리터럴만 사용) ----
function extMeta2(x,d){const num=(v,a,b)=>Math.max(a,Math.min(b,Math.floor(Number(v)||0))),e=x&&x.est&&typeof x.est==='object'?x.est:{},de=d.est;
  for(const k of['bank','lab','forge','vip'])de.b[k]=num(e.b&&e.b[k],0,20);
  for(const k of['coin','crit','jp','fv'])de.rs[k]=num(e.rs&&e.rs[k],0,10);
  for(const k of['fruit','metal','seven'])de.fg[k]=Math.min(de.b.forge,num(e.fg&&e.fg[k],0,20));
  const zs=(Array.isArray(e.zones)?e.zones:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<4);let n=0;while(zs.includes(n))n++;de.zones=Array.from({length:n},(_,i)=>i);
  de.bankT=num(e.bankT,0,1e15);de.taxT=num(e.taxT,0,1e15);de.bonus.gear=num(e.bonus&&e.bonus.gear,0,20);de.bonus.nudge=num(e.bonus&&e.bonus.nudge,0,30);
  if((Number(x&&x.sv)||1)<2){de.bankT=num(x&&x.lastSeen,0,1e15);d.tot.bosses=Math.max(d.tot.bosses,Math.floor(d.prog/5))}
  const so=x&&x.stg&&typeof x.stg==='object'?x.stg:{};
  if(so.s&&typeof so.s==='object')for(const k of Object.keys(so.s))if(/^[1-3]-([1-9]|10)$/.test(k))d.stg.s[k]=num(so.s[k],0,3);
  d.stg.ch=[...new Set((Array.isArray(so.ch)?so.ch:[]).filter(k=>typeof k==='string'&&/^[1-3]-(10|20|30)$/.test(k)))];d.stg.sel=typeof so.sel==='string'&&/^[1-3]-([1-9]|10)$/.test(so.sel)?so.sel:'1-1';
  const co=x&&x.city&&typeof x.city==='object'?x.city:null,okc=['','r','h1','h2','h3','s','f','p','w','L','B'];const old6=!(x&&x.sv>=6),src=co&&Array.isArray(co.g)?co.g:[];d.city.g=Array.from({length:900},()=>'');if(old6&&src.length<=100){for(let i=0;i<100;i++){const v=src[i];if(okc.includes(v))d.city.g[(Math.floor(i/10)+10)*30+(i%10)+10]=v}}else for(let i=0;i<900;i++){const v=src[i];if(okc.includes(v))d.city.g[i]=v}
  if(co){d.city.funds=num(co.funds,0,1e12);d.city.ring=[6,8,10,14,18,22,26,30].includes(co.ring)?co.ring:6;d.city.t=num(co.t,0,1e15);d.city.first=co.first!==false;if(d.city.g.filter(v=>v==='L').length>1){let k=0;d.city.g=d.city.g.map(v=>v==='L'&&k++?'':v)}}
  const wo=x&&x.war&&typeof x.war==='object'?x.war:{},ar=wo.army&&typeof wo.army==='object'?wo.army:{};for(const k of['g','s','t','a'])d.war.army[k]=num(ar[k],0,99999);
  const wmv=i=>old6?(Math.floor(i/7)+2)*13+(i%7)+3:i;d.war.own=[...new Set((Array.isArray(wo.own)?wo.own:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<(old6?35:117)).map(wmv))];if(!d.war.own.includes(58))d.war.own.unshift(58);
  d.war.hq=[...new Set((Array.isArray(wo.hq)?wo.hq:[]).filter(i=>[0,1,2,3,4,5].includes(i)))];d.war.cd={};if(wo.cd&&typeof wo.cd==='object')for(const k of Object.keys(wo.cd))if(/^\d{1,3}$/.test(k)&&+k<(old6?35:117))d.war.cd[wmv(+k)]=num(wo.cd[k],0,1e15);
  d.war.lastCA=num(wo.lastCA,0,1e15);d.war.shield=num(wo.shield,0,1e15);d.war.log=(Array.isArray(wo.log)?wo.log:[]).filter(v=>typeof v==='string').slice(0,12).map(v=>v.slice(0,120));
  d.sv=6}

// ---- 데이터 ----
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
const EB={bank:{n:'칩 은행',ic:'🏦',base:150,col:'#ffd23f',tag:'BANK'},lab:{n:'전략 연구소',ic:'🔬',base:200,col:'#00e5ff',tag:'LAB'},forge:{n:'타워 대장간',ic:'🔨',base:200,col:'#ff7a1a',tag:'FORGE'},vip:{n:'VIP 라운지',ic:'👑',base:250,col:'#ff3df2',tag:'VIP'}};
const EBK=Object.keys(EB),EMAX=20;
const bCost=(k,lv)=>Math.round(EB[k].base*Math.pow(1.38,lv)/10)*10;
const RSR={coin:{n:'시작 자금',d:'시작 코인',u:5,unit:'코인',need:1},crit:{n:'급소 분석',d:'모든 타워 치명타 확률',u:1,unit:'%p',need:1},jp:{n:'잭팟 확률 이론',d:'페어가 잭팟으로 승격될 확률',u:1,unit:'%',need:3},fv:{n:'피버 연장',d:'FEVER 지속 시간',u:.4,unit:'초',need:5}};
const RMAX=10,rCap=()=>Math.min(RMAX,Math.ceil(P.est.b.lab/2)),rCost=lv=>Math.round(250*Math.pow(1.5,lv)/10)*10;
const FG={fruit:{n:'과일 계열',d:'체리·레몬·과일 폭풍',ic:'cherry',ts:['cherry','lemon','storm']},metal:{n:'귀금속 계열',d:'벨·다이아·크리스탈 벨',ic:'bell',ts:['bell','dia','crystal']},seven:{n:'세븐 계열',d:'세븐·황금 잭팟 캐논',ic:'seven',ts:['seven','cannon']}};
const FGU=4,fCost=lv=>Math.round(120*Math.pow(1.35,lv)/10)*10;
const forgeMul=t=>{for(const k in FG)if(FG[k].ts.includes(t))return 1+FGU/100*P.est.fg[k];return 1};
const bankRateAt=lv=>(40+20*lv)*(1+totalStars()*.05),bankCapAt=lv=>Math.floor(bankRateAt(lv)*(6+.3*lv));
const bankRate=()=>bankRateAt(P.est.b.bank),bankCap=()=>bankCapAt(P.est.b.bank),bankCapH=()=>6+.3*P.est.b.bank;
function bankPool(){const e=P.est;if(!e.bankT)e.bankT=Date.now();return Math.max(0,Math.min(bankCap(),Math.floor(bankRate()*(Date.now()-e.bankT)/36e5)))}
const vipBonus=()=>.05*P.est.b.vip,vipDisc=()=>Math.floor(P.est.b.vip/5);
const rsv=k=>P.est.rs[k]*RSR[k].u;
function power(){const e=P.est;let p=0;for(const k of EBK)p+=e.b[k]*120;for(const k in RSR)p+=e.rs[k]*50;for(const k in FG)p+=e.fg[k]*30;return p}
const ZONES=[{n:'뒷골목 하우스',sub:'1구역',pw:600,req:{prog:8},tax:30,rw:{chips:400,gear:1,nudge:2},col:'#ff8a3d'},
  {n:'네온 아케이드',sub:'2구역',pw:2500,req:{prog:15,bosses:5},tax:70,rw:{chips:1200,gear:2,nudge:3},col:'#00e5ff'},
  {n:'로얄 카지노',sub:'3구역',pw:6000,req:{prog:25,bosses:15,stars:5},tax:150,rw:{chips:3000,gear:3,nudge:4},col:'#ff3df2'},
  {n:'그랜드 팰리스',sub:'4구역',pw:10000,req:{prog:35,bosses:40,myth:10},tax:300,rw:{chips:8000,gear:4,nudge:5},col:'#ffd23f'}];
const REQN={prog:['최고 클리어 웨이브',()=>P.prog],bosses:['누적 보스 처치',()=>P.tot.bosses],stars:['보유 별',()=>totalStars()],myth:['누적 신화 조합',()=>P.tot.mythics]};
const TAXH=12,taxRate=()=>P.est.zones.reduce((a,i)=>a+ZONES[i].tax,0);
function taxPool(){const e=P.est,r=taxRate();if(!r)return 0;if(!e.taxT)e.taxT=Date.now();return Math.max(0,Math.min(Math.floor(r*TAXH),Math.floor(r*(Date.now()-e.taxT)/36e5)))}
function zoneReqs(i){const z=ZONES[i],out=[{n:'영지 전투력',cur:power(),need:z.pw}];for(const k in z.req)out.push({n:REQN[k][0],cur:REQN[k][1](),need:z.req[k]});for(const r of out)r.ok=r.cur>=r.need;return out}
function zoneState(i){if(P.est.zones.includes(i))return'done';const prev=i===0||P.est.zones.includes(i-1),ok=zoneReqs(i).every(r=>r.ok);return ok&&prev?'can':ok?'met':'lock'}
const ZST={lock:'잠김',met:'조건 달성',can:'점령 가능',done:'점령됨'};
// 풀을 유지한 채 생산 속도만 바꿀 때(레벨업·점령) 기준 시각을 다시 잡아요
function keepPool(key,pool,rate){P.est[key]=rate>0?Date.now()-pool/rate*36e5:Date.now()}

// ---- 영지 행동 ----
function upBuild(k){const lv=P.est.b[k];if(lv>=EMAX)return;const c=bCost(k,lv);if(P.chips<c)return toast(`골드 칩이 ${fmt(c-P.chips)}개 부족해요`);
  const pool=bankPool();P.chips-=c;P.est.b[k]++;if(k==='bank')keepPool('bankT',pool,bankRate());if(k==='forge')for(const f in FG)P.est.fg[f]=Math.min(P.est.fg[f],P.est.b.forge);
  SX.levelUp();toast(`${EB[k].n} Lv${lv+1} ${lv?'레벨업':'건설'} 완료!`);saveMeta();metaUI();efx(`[data-bcard="${k}"]`,`Lv ${lv+1}`,EB[k].col);bpop(k)}
function upRs(k){const R=RSR[k],lv=P.est.rs[k];if(P.est.b.lab<R.need)return toast(`전략 연구소 Lv${R.need}에 열려요`);if(lv>=rCap())return toast(lv>=RMAX?'최대 연구 단계예요':`연구소를 올리면 상한이 늘어나요 (지금 Lv${rCap()})`);
  const c=rCost(lv);if(P.chips<c)return toast(`골드 칩이 ${fmt(c-P.chips)}개 부족해요`);P.chips-=c;P.est.rs[k]++;SX.equip();toast(`연구 완료: ${R.n} Lv${lv+1}`);saveMeta();metaUI();efx(`[data-rsrow="${k}"]`,`+${R.u}${R.unit}`,'#00e5ff');bpop('lab')}
function upFg(k){const lv=P.est.fg[k];if(lv>=P.est.b.forge)return toast(P.est.b.forge>=EMAX?'최대 강화예요':'대장간 레벨이 강화 상한이에요');const c=fCost(lv);if(P.chips<c)return toast(`골드 칩이 ${fmt(c-P.chips)}개 부족해요`);
  P.chips-=c;P.est.fg[k]++;SX.merge();toast(`${FG[k].n} 공격력 +${P.est.fg[k]*FGU}%`);saveMeta();metaUI();efx(`[data-fgrow="${k}"]`,`+${FGU}%`,'#ff7a1a');bpop('forge')}
function claimBank(){const n=bankPool();if(n<1)return toast('아직 모인 칩이 없어요');P.est.bankT=Date.now();const got=gainChips(n,true);SX.jackpot(false);toast(`칩 은행 수령 · 골드 칩 +${fmt(got)}`);saveMeta();metaUI();efx('#bankBox',`+${fmt(got)}`,'#ffd23f')}
function claimTax(){const n=taxPool();if(n<1)return toast('아직 걷힌 세금이 없어요');P.est.taxT=Date.now();const got=gainChips(n,true);SX.coin(7);SX.buy();toast(`스트리트 세금 수령 · 골드 칩 +${fmt(got)}`);saveMeta();metaUI();efx('#taxBox',`+${fmt(got)}`,'#ff8af0')}
function capture(i){if(zoneState(i)!=='can')return;const z=ZONES[i],pool=taxPool();P.est.zones.push(i);keepPool('taxT',pool,taxRate());
  const got=gainChips(z.rw.chips,true);P.est.bonus.gear=Math.min(20,P.est.bonus.gear+z.rw.gear);P.est.bonus.nudge=Math.min(30,P.est.bonus.nudge+z.rw.nudge);
  SX.mythic();toast(`${z.n} 점령! 골드 칩 +${fmt(got)} · 세금 +${z.tax}/h`);saveMeta();metaUI();efx(`[data-zcard="${i}"]`,'점령!',z.col)}
function efx(sel,txt,col){const el=document.querySelector(sel);if(!el)return;el.classList.remove('built');void el.offsetWidth;el.classList.add('built');
  if(txt){const f=document.createElement('span');f.className='efloat';f.textContent=txt;f.style.color=col||'#ffd23f';el.appendChild(f);setTimeout(()=>f.remove(),1300)}}
function bpop(k){const g=document.querySelector(`.ebld[data-b="${k}"]`);if(g){g.classList.remove('pop');void g.getBoundingClientRect();g.classList.add('pop')}}

// ---- 영지 화면 ----
let ESUB='estate';
function bEffect(k,lv){if(k==='bank')return`${fmt(bankRateAt(lv))}칩/h · 저장 ${fmt(bankCapAt(lv))}`;if(k==='lab')return`연구 상한 Lv${Math.min(RMAX,Math.ceil(lv/2))} · 트랙 ${Object.values(RSR).filter(r=>lv>=r.need).length}/4`;
  if(k==='forge')return`계열 강화 상한 Lv${lv} (+${lv*FGU}%)`;return`칩 보상 +${lv*5}% · 스핀 -${Math.floor(lv/5)}`}
function estSvg(){const W=780,pos={bank:110,lab:300,forge:490,vip:680};let s=`<svg viewBox="0 0 ${W} 300" role="img" aria-label="카지노 영지 건물 4동"><defs><filter id="eglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14061f"/><stop offset="1" stop-color="#2a0b1a"/></linearGradient></defs><rect width="${W}" height="300" fill="url(#esky)"/>`;
  for(let i=0;i<40;i++)s+=`<circle cx="${(i*97)%W}" cy="${(i*53)%120}" r="${i%3?1:1.6}" fill="#fff" opacity="${.15+(i%5)*.08}"/>`;
  s+=`<polygon points="0,262 ${W/2},230 ${W},262 ${W/2},296" fill="#1a0a10" stroke="#e9b94933"/>`;for(let x=-400;x<W+400;x+=60)s+=`<line x1="${x}" y1="300" x2="${x+300}" y2="150" stroke="#ff3df2" stroke-opacity=".06"/>`;
  for(const k of EBK)s+=isoB(k,pos[k],258);return s+'</svg>'}
function isoB(k,cx,by){const B=EB[k],lv=P.est.b[k],a=60,b=30;let s=`<g class="ebld${lv>=EMAX?' max':''}" data-b="${k}" style="--bc:${B.col}" tabindex="-1">`;
  s+=`<polygon class="plot" points="${cx},${by+6} ${cx+a+10},${by-b+1} ${cx},${by-2*b-4} ${cx-a-10},${by-b+1}"/>`;
  if(!lv){s+=`<polygon class="site" points="${cx},${by} ${cx+a},${by-b} ${cx},${by-2*b} ${cx-a},${by-b}"/><line class="crane" x1="${cx+18}" y1="${by-b}" x2="${cx+18}" y2="${by-b-80}"/><line class="crane" x1="${cx-30}" y1="${by-b-76}" x2="${cx+46}" y2="${by-b-76}"/><line class="crane" x1="${cx-20}" y1="${by-b-76}" x2="${cx-20}" y2="${by-b-50}"/><text class="stxt" x="${cx}" y="${by-b+4}">건설 예정</text><text class="bl" x="${cx}" y="${by+26}">${B.n}</text></g>`;return s}
  const fl=Math.min(7,1+Math.floor(lv/3)),fh=19,H=fl*fh,lit=.25+lv/26;
  s+=`<polygon class="fl" points="${cx-a},${by-b} ${cx},${by} ${cx},${by-H} ${cx-a},${by-b-H}"/><polygon class="fr" points="${cx},${by} ${cx+a},${by-b} ${cx+a},${by-b-H} ${cx},${by-H}"/><polygon class="ft" points="${cx},${by-H} ${cx+a},${by-b-H} ${cx},${by-2*b-H} ${cx-a},${by-b-H}"/>`;
  for(let i=0;i<fl;i++){const oy=i*fh;s+=`<polyline class="fln" points="${cx-a},${by-b-oy} ${cx},${by-oy} ${cx+a},${by-b-oy}"/>`;
    for(let j=0;j<3;j++){const t0=(j+.22)/3,t1=(j+.78)/3,on=((i*7+j*5+k.length)%10)/10<lit;
      const L=(t,dy)=>`${cx-a+t*a},${by-b+t*b-oy-dy}`,R=(t,dy)=>`${cx+t*a},${by-t*b-oy-dy}`;
      s+=`<polygon class="win${on?' on':''}" points="${L(t0,5)} ${L(t1,5)} ${L(t1,14)} ${L(t0,14)}"/><polygon class="win r${on?' on':''}" points="${R(t0,5)} ${R(t1,5)} ${R(t1,14)} ${R(t0,14)}"/>`}}
  s+=`<polyline class="edge" style="stroke-width:${1+lv/7}" ${lv>=5?'filter="url(#eglow)"':''} points="${cx-a},${by-b-H} ${cx},${by-H} ${cx+a},${by-b-H} ${cx},${by-2*b-H} ${cx-a},${by-b-H}"/><line class="edge" style="stroke-width:${.6+lv/12}" x1="${cx}" y1="${by}" x2="${cx}" y2="${by-H}"/>`;
  const ty=by-2*b-H,sw=46+lv*1.6;
  if(lv>=15)s+=`<g class="beams"><polygon points="${cx-6},${ty} ${cx-60},${ty-120} ${cx-36},${ty-124}"/><polygon points="${cx+6},${ty} ${cx+60},${ty-120} ${cx+36},${ty-124}"/></g>`;
  s+=`<g ${lv>=5?'filter="url(#eglow)"':''}><rect class="sign" x="${cx-sw/2}" y="${ty-26}" width="${sw}" height="20" rx="5" style="stroke-width:${1+lv/10}"/><text class="stag" x="${cx}" y="${ty-11.5}" style="font-size:${11+lv*.25}px">${B.tag}</text></g>`;
  if(lv>=10)s+=`<g class="banner"><polygon points="${cx+a-16},${by-b-H+8} ${cx+a-4},${by-b-H+2} ${cx+a-4},${by-b-H+46} ${cx+a-10},${by-b-H+40} ${cx+a-16},${by-b-H+52}"/><text x="${cx+a-10}" y="${by-b-H+30}">${lv}</text></g>`;
  if(lv>=EMAX)s+=`<g class="crown"><polygon points="${cx-14},${ty-30} ${cx-8},${ty-44} ${cx},${ty-34} ${cx+8},${ty-44} ${cx+14},${ty-30}"/><circle class="spk" cx="${cx-30}" cy="${ty-40}" r="2.5"/><circle class="spk s2" cx="${cx+34}" cy="${ty-50}" r="2"/><circle class="spk s3" cx="${cx+4}" cy="${ty-62}" r="2.2"/></g>`;
  return s+`<text class="bl" x="${cx}" y="${by+26}">${B.n} · Lv${lv}</text></g>`}
function bCard(k){const B=EB[k],lv=P.est.b[k],mx=lv>=EMAX,c=mx?0:bCost(k,lv),can=!mx&&P.chips>=c;let extra='';
  if(k==='bank'){const pool=bankPool();extra=`<p class="note2">미수령 ${fmt(pool)} / ${fmt(bankCap())}칩 · 저장 한도 = 시간당 생산 × ${fmt1(bankCapH())}시간 (레벨당 +0.3시간) · 상단 「방치 보상 수령」으로 받아요 · 보유 별 1개당 생산 +5%</p>`}
  if(k==='lab')extra=`<div class="erows">${Object.keys(RSR).map(r=>{const R=RSR[r],l=P.est.rs[r],cap=rCap(),lock=P.est.b.lab<R.need,m=l>=RMAX,cc=rCost(l),ok=!lock&&!m&&l<cap&&P.chips>=cc;
    return`<div class="erow" data-rsrow="${r}"><span><b>${R.n}</b> <small>Lv${l}/${lock?'—':cap}</small><br><small>${R.d} ${fmt1(l*R.u)}${R.unit}${m?'':` → ${fmt1((l+1)*R.u)}${R.unit}`} · 최대 ${fmt1(RMAX*R.u)}${R.unit}</small></span>
      <button class="btn2 ${ok?'':'sec'}" data-rs="${r}" ${ok?'':'disabled'}>${lock?`연구소 Lv${R.need}`:m?'최대':l>=cap?'상한':`${fmt(cc)}칩`}</button></div>`}).join('')}</div>`;
  if(k==='forge')extra=`<div class="erows">${Object.keys(FG).map(f=>{const F=FG[f],l=P.est.fg[f],m=l>=EMAX,cap=lv,cc=fCost(l),ok=!m&&l<cap&&P.chips>=cc;
    return`<div class="erow" data-fgrow="${f}"><span><img src="${IMG[F.ic]||''}" alt=""><b>${F.n}</b> <small>Lv${l}/${cap}</small><br><small>${F.d} 공격력 +${l*FGU}%${m?'':` → +${(l+1)*FGU}%`} · 최대 +${EMAX*FGU}%</small></span>
      <button class="btn2 ${ok?'':'sec'}" data-fg="${f}" ${ok?'':'disabled'}>${m?'최대':l>=cap?(lv?'상한':'건설 필요'):`${fmt(cc)}칩`}</button></div>`}).join('')}</div>`;
  if(k==='vip')extra=`<p class="note2">웨이브 클리어마다 골드 칩 2+⌊웨이브/5⌋, 보스 처치마다 15+웨이브에 VIP 보너스가 붙어요. 스핀 할인은 5레벨마다 -1코인.</p>`;
  return`<div class="ecard" data-bcard="${k}" style="--bc:${B.col}"><div class="eh"><span class="ei" aria-hidden="true">${B.ic}</span><b>${B.n}</b><span class="elv">Lv ${lv}/${EMAX}</span></div><div class="ebar"><i style="width:${lv/EMAX*100}%"></i></div>
    <div class="eff"><div><small>현재</small><b>${lv?bEffect(k,lv):'미건설'}</b></div><div><small>${mx?'다음':`다음 Lv${lv+1}`}</small><b class="nx">${mx?'최대 레벨':bEffect(k,lv+1)}</b></div><div><small>최대 Lv${EMAX}</small><b>${bEffect(k,EMAX)}</b></div></div>
    ${extra}<button class="btn2 ebtn ${can?'':'sec'}" data-eup="${k}" ${can?'':'disabled'}>${mx?'최대 레벨 달성':`${lv?'레벨업':'건설'} · ${fmt(c)}칩`}${!mx&&!can?` <small>(${fmt(c-P.chips)} 부족)</small>`:''}</button></div>`}
const fmt1=n=>Number.isInteger(n)?String(n):n.toFixed(1);
function renderEstSum(){const el=$('estSum');if(!el)return;const bp=bankPool(),bc=bankCap(),tp=taxPool(),tr=taxRate();
  el.innerHTML=`<div class="kp"><small>영지 전투력</small><b>${fmt(power())}</b></div><div class="kp"><small>시간당 칩 생산</small><b>${fmt(bankRate()+tr)}<span>/h</span></b><small>은행 ${fmt(bankRate())} + 세금 ${fmt(tr)}</small></div><div class="kp"><small>보유 골드 칩</small><b class="gc">${fmt(P.chips)}</b></div>
    <div class="kp claim" id="bankBox"><small>칩 은행 미수령 ${fmt(bp)} / ${fmt(bc)}</small><div class="ebar"><i style="width:${Math.min(100,bp/Math.max(1,bc)*100)}%"></i></div><button class="btn2 ${bp>=1?'':'sec'}" id="bankB" ${bp>=1?'':'disabled'}>방치 보상 수령 +${fmt(bp)}</button></div>`}
function renderEstate(){if(!$('estC'))return;renderEstSum();
  $('estC').innerHTML=`<div class="escene">${estSvg()}</div><div class="egrid">${EBK.map(bCard).join('')}</div>`;renderStreet();
  for(const b of $('esub').querySelectorAll('button'))b.classList.toggle('on',b.dataset.esub===ESUB);$('estC').hidden=ESUB!=='estate';$('streetC').hidden=ESUB!=='street'}
function streetSvg(){const W=780,pts=[[105,140],[295,70],[485,140],[675,70]];let s=`<svg viewBox="0 0 ${W} 250" role="img" aria-label="카지노 스트리트 지도"><defs><filter id="zglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="${W}" height="250" fill="#0d0614"/>`;
  for(let x=0;x<W;x+=40)s+=`<line x1="${x}" y1="0" x2="${x}" y2="250" stroke="#00e5ff" stroke-opacity=".05"/>`;
  s+=`<path class="road" d="M10,175 ${pts.map(p=>`L${p[0]},${p[1]+40}`).join(' ')} L770,120"/>`;
  pts.forEach(([x,y],i)=>{const z=ZONES[i],st=zoneState(i),c=st==='done'||st==='can'?z.col:'#5a4a5a';
    s+=`<g class="zn z-${st}" data-z="${i}" style="--zc:${c}">${[[-34,10,30],[0,0,48],[34,12,24]].map(([dx,dy,h])=>`<polygon points="${x+dx-14},${y+dy+30} ${x+dx},${y+dy+37} ${x+dx},${y+dy+37-h} ${x+dx-14},${y+dy+30-h}" class="zl"/><polygon points="${x+dx},${y+dy+37} ${x+dx+14},${y+dy+30} ${x+dx+14},${y+dy+30-h} ${x+dx},${y+dy+37-h}" class="zr"/><polygon points="${x+dx},${y+dy+37-h} ${x+dx+14},${y+dy+30-h} ${x+dx},${y+dy+23-h} ${x+dx-14},${y+dy+30-h}" class="zt"/>`).join('')}
      <circle class="zring" cx="${x}" cy="${y+46}" r="26"/><text class="zno" x="${x}" y="${y+51}">${i+1}</text>
      ${st==='done'?`<g filter="url(#zglow)"><line x1="${x+10}" y1="${y-14}" x2="${x+10}" y2="${y-44}" class="pole"/><polygon points="${x+10},${y-44} ${x+34},${y-38} ${x+10},${y-30}" class="flag"/></g>`:st==='lock'||st==='met'?`<text class="zlock" x="${x}" y="${y-18}">🔒</text>`:''}
      <text class="zname" x="${x}" y="${y+88}">${z.n}</text></g>`});return s+'</svg>'}
function renderStreet(){const el=$('streetC');if(!el)return;const tp=taxPool(),tr=taxRate(),nx=ZONES.findIndex((_,i)=>!P.est.zones.includes(i));
  const prev=nx<0?'<b>모든 구역을 점령했어요!</b> 세금을 꾸준히 수령해 영지를 키우세요.':`다음 목표 <b>${ZONES[nx].sub} ${ZONES[nx].n}</b> · ${zoneReqs(nx).map(r=>`<span class="${r.ok?'ok':'no'}">${r.n} ${fmt(Math.min(r.cur,r.need))}/${fmt(r.need)}</span>`).join(' · ')} · 점령 시 세금 +${ZONES[nx].tax}/h`;
  el.innerHTML=`<div class="zsum"><div class="kp"><small>점령 구역</small><b>${P.est.zones.length}/4</b></div><div class="kp"><small>전체 세금</small><b>${fmt(tr)}<span>/h</span></b><small>최대 ${TAXH}시간분 누적</small></div>
    <div class="kp claim" id="taxBox"><small>세금 미수령 ${fmt(tp)} / ${fmt(tr*TAXH)}</small><div class="ebar"><i style="width:${tr?Math.min(100,tp/(tr*TAXH)*100):0}%"></i></div><button class="btn2 ${tp>=1?'':'sec'}" id="taxB" ${tp>=1?'':'disabled'}>세금 수령 +${fmt(tp)}</button></div></div>
    <p class="note2 znext">${prev}</p><div class="escene street">${streetSvg()}</div>
    <div class="zgrid">${ZONES.map((z,i)=>{const st=zoneState(i),rq=zoneReqs(i);return`<div class="zcard z-${st}" data-zcard="${i}" style="--zc:${z.col}"><div class="eh"><span class="zb">${z.sub}</span><b>${z.n}</b><span class="zst s-${st}">${ZST[st]}</span></div>
      <ul class="zreq">${rq.map(r=>`<li class="${r.ok?'ok':'no'}"><span>${r.ok?'✓':'✕'} ${r.n}</span><b>${fmt(r.cur)} / ${fmt(r.need)}</b></li>`).join('')}${i?`<li class="${P.est.zones.includes(i-1)?'ok':'no'}"><span>${P.est.zones.includes(i-1)?'✓':'✕'} 이전 구역 점령</span><b>${ZONES[i-1].n}</b></li>`:''}</ul>
      <p class="note2">점령 보상: 골드 칩 ${fmt(z.rw.chips)} · 장비 ${z.rw.gear} · 넛지 토큰 ${z.rw.nudge} <small>(장비·넛지는 다음 판 시작 때 지급)</small><br>세금 <b>+${z.tax}칩/h</b> 영구</p>
      <button class="btn2 ${st==='can'?'':'sec'}" data-cap="${i}" ${st==='can'?'':'disabled'}>${st==='done'?`점령 완료 · 세금 +${z.tax}/h`:st==='can'?'점령하기':st==='met'?'이전 구역부터 점령하세요':'조건 미달'}</button></div>`}).join('')}</div>`}
function estDots(){const bp=bankPool(),canB=bp>=Math.max(20,bankCap()*.1),canT=taxPool()>=20;
  const aff=EBK.some(k=>P.est.b[k]<EMAX&&P.chips>=bCost(k,P.est.b[k]))||Object.keys(RSR).some(r=>P.est.b.lab>=RSR[r].need&&P.est.rs[r]<rCap()&&P.chips>=rCost(P.est.rs[r]))||Object.keys(FG).some(f=>P.est.fg[f]<P.est.b.forge&&P.chips>=fCost(P.est.fg[f]));
  const cap=ZONES.some((_,i)=>zoneState(i)==='can');return{estate:canB||aff,street:canT||cap}}
function estTabDots(){const d=estDots(),set=(sel,on)=>{const el=document.querySelector(sel);if(el)el.hidden=!on};set('#ltabs [data-tab="estate"] .dot',d.estate||d.street);set('#esub [data-esub="estate"] .dot',d.estate);set('#esub [data-esub="street"] .dot',d.street)}
$('esub').addEventListener('click',ev=>{const b=ev.target.closest('[data-esub]');if(!b)return;ESUB=b.dataset.esub;renderEstate()});
$('estPane').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='bankB')return claimBank();if(b.id==='taxB')return claimTax();if(b.dataset.eup)return upBuild(b.dataset.eup);if(b.dataset.rs)return upRs(b.dataset.rs);if(b.dataset.fg)return upFg(b.dataset.fg);if(b.dataset.cap!=null)return capture(+b.dataset.cap)});
$('estPane').addEventListener('click',ev=>{const g=ev.target.closest('.ebld');if(g){const c=document.querySelector(`[data-bcard="${g.dataset.b}"]`);if(c){c.scrollIntoView({block:'center',behavior:'smooth'});efx(`[data-bcard="${g.dataset.b}"]`)}}
  const z=ev.target.closest('.zn');if(z){const c=document.querySelector(`[data-zcard="${z.dataset.z}"]`);if(c){c.scrollIntoView({block:'center',behavior:'smooth'});efx(`[data-zcard="${z.dataset.z}"]`)}}});
$('ltabs').addEventListener('click',ev=>{const b=ev.target.closest('[data-tab="estate"]');if(b)renderEstate()});
setInterval(()=>{if(SCR!=='lobby')return;lobbyDots();if(LTAB==='estate'){renderEstSum();if(ESUB==='street'){const tb=$('taxBox');if(tb){const tp=taxPool(),tr=taxRate();tb.querySelector('small').textContent=`세금 미수령 ${fmt(tp)} / ${fmt(tr*TAXH)}`;tb.querySelector('i').style.width=(tr?Math.min(100,tp/(tr*TAXH)*100):0)+'%';const bt=$('taxB');bt.textContent=`세금 수령 +${fmt(tp)}`;bt.disabled=tp<1;bt.classList.toggle('sec',tp<1)}}}},10000);

// ---- 전투 연결: 시작 보너스 · 웨이브/보스 칩 · 잭팟 연구 ----
function estStart(){const e=P.est,c=rsv('coin');if(c)S.coins+=c;{const cc=cperk('coin');if(cc)S.coins+=cc;const cn=cperk('nudge');if(cn){S.tokens+=cn;S.maxTok=Math.max(S.maxTok,S.tokens)}if(cperk('tower')&&!S.raid)S.inv.push({t:pick(BASE,RL),l:2})}S.mods=[];S.modOff=null;S.modRr=0;S.od=0;S.dd=null;S.ddW=0;
  if(S.raid)return;const g=Math.min(e.bonus.gear,Math.max(0,GMAX()-S.ginv.length)),n=e.bonus.nudge;for(let i=0;i<g;i++)S.ginv.push(pick(GK,RL));if(n){S.tokens+=n;S.maxTok=Math.max(S.maxTok,S.tokens)}
  if(g||n){e.bonus.gear-=g;e.bonus.nudge=0;saveSoon();setTimeout(()=>toast(`스트리트 보급품 도착 · 장비 ${g} · 넛지 토큰 ${n}`),1500)}}
function waveChips(w){if(S.raid)return 0;return gainChips(Math.round((2+Math.floor(w/5))*(1+vipBonus())),true)}
function bossChips(e){if(S.raid)return;P.tot.bosses++;const got=gainChips(Math.round((15+S.wave)*(1+vipBonus())),true);float(e.x,1.5,e.z,`+${got} 골드 칩`,'#ffd0a0');saveSoon()}
function spinBoost(res){const p=rsv('jp')/100;let ev=evalReels(res);
  if(p&&ev&&ev.n===2&&RS()<p){const j=[0,1,2].find(i=>res[i]!==ev.t&&!S.hold[i]);if(j!=null){res[j]=ev.t;ev=evalReels(res)}}
  const nl=modN('nolose');if(nl&&!ev&&Math.random()<.25*nl){const j=[2,1,0].find(i=>!S.hold[i]);if(j!=null)res[j]=res[j===0?1:0]}}

// ---- 릴 개조 (판 한정 덱빌딩) ----
const MODS={seven2:{n:'세븐 카드 +2',d:'세븐 가중치 +2 · 릴 덱에 7 카드 2장 추가',c:60,w:{seven:2}},dia2:{n:'다이아 카드 +2',d:'다이아 가중치 +2',c:45,w:{dia:2}},bell2:{n:'벨 카드 +2',d:'벨 가중치 +2',c:35,w:{bell:2}},
  c2d:{n:'체리→다이아',d:'체리 카드 2장을 다이아로 업그레이드',c:65,w:{cherry:-2,dia:2}},l2s:{n:'레몬→세븐',d:'레몬 카드 2장을 세븐으로 업그레이드',c:80,w:{lemon:-2,seven:2}},
  golden:{n:'황금 릴',d:'스핀마다 25% 확률로 3번째 릴이 황금 · 황금이면 스핀 비용의 2배 코인 환급',c:90},nolose:{n:'꽝 가중치 -1',d:'꽝이 나오면 25% 확률로 페어로 바뀌어요',c:55},
  pairlv:{n:'페어 승급',d:'2개 일치 시 20% 확률로 Lv2 타워',c:75},oil:{n:'슬롯 기름칠',d:'스핀 비용 -2 코인',c:70},refund:{n:'위로금',d:'꽝 환급 +10 코인',c:40}};
const MODK=Object.keys(MODS),MSLOT=3,MCARD=5;
const modN=k=>S&&S.mods?S.mods.filter(m=>m.k===k).length:0;
function modW(W,extra){for(const m of[...(S&&S.mods?S.mods.map(x=>x.k):[]),...(extra?[extra]:[])]){const w=MODS[m].w;if(w)for(const s in w)W[s]+=w[s]*MCARD}for(const k of BASE)W[k]=Math.max(1,W[k]);return W}
const modCost=k=>Math.round(MODS[k].c*(1+S.wave*.08)),rrCost=()=>10+5*S.modRr;
function visPick(){if(!S)return BASE[Math.random()*5|0];const W=weights(),t=BASE.reduce((a,k)=>a+W[k],0);let r=Math.random()*t;for(const k of BASE){r-=W[k];if(r<0)return k}return'cherry'}
function probs(extra){const W=modW(weights0(),extra),t=BASE.reduce((a,k)=>a+W[k],0),p={};for(const k of BASE)p[k]=W[k]/t;
  let p3=0,dif=0;for(const k of BASE)p3+=p[k]**3;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let l=j+1;l<5;l++)dif+=6*p[BASE[i]]*p[BASE[j]]*p[BASE[l]];return{p,W,t,jp:p3,pair:1-p3-dif,lose:dif}}
function stripCards(p){const raw=BASE.map(k=>[k,p[k]*20]),out=raw.map(([k,v])=>[k,Math.floor(v),v-Math.floor(v)]);let left=20-out.reduce((a,x)=>a+x[1],0);out.sort((a,b)=>b[2]-a[2]);for(const o of out)if(left>0){o[1]++;left--}
  return BASE.flatMap(k=>{const o=out.find(x=>x[0]===k);return Array(o[1]).fill(k)})}
const modD=$('modD');let MPREV=null;
function newOffers(){const pool=[...MODK],o=[];while(o.length<3)o.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);S.modOff=o}
const pct=v=>(v*100).toFixed(1)+'%';
function renderMod(){if(!S)return;const base=probs(),pv=MPREV?probs(MPREV):null;
  $('modCoin').textContent=fmt(S.coins);
  $('modSlots').innerHTML=Array.from({length:MSLOT},(_,i)=>{const m=S.mods[i];return m?`<div class="mslot"><b>${MODS[m.k].n}</b><small>${MODS[m.k].d}</small><button class="btn2 sec" data-sell="${i}">판매 +${Math.floor(m.paid/2)}</button></div>`:'<div class="mslot empty">빈 모드 슬롯</div>'}).join('');
  $('modOff').innerHTML=S.modOff.map((k,i)=>{if(!k)return'<div class="moff sold">구매 완료</div>';const M=MODS[k],c=modCost(k),ok=S.coins>=c&&S.mods.length<MSLOT,after=probs(k);
    const dl=M.w?Object.keys(M.w).map(s=>`${TYPES[s].n} ${pct(base.p[s])}→<b>${pct(after.p[s])}</b>`).join(' · ')+` · 잭팟 ${pct(base.jp)}→<b>${pct(after.jp)}</b>`:'확률표 변화 없음 · 특수 효과';
    return`<div class="moff" data-mi="${i}"><b>${M.n}</b><small>${M.d}</small><span class="mdl">${dl}</span><button class="btn2 ${ok?'':'sec'}" data-buy="${i}" ${ok?'':'disabled'}>${S.mods.length>=MSLOT?'슬롯 가득':`${c}코인`}</button></div>`}).join('');
  $('modRr').textContent=`리롤 · ${rrCost()}코인`;$('modRr').disabled=S.coins<rrCost();
  renderModProb()}
function renderModProb(){const base=probs(),pv=MPREV?probs(MPREV):null;
  $('modProb').innerHTML=BASE.map(k=>{const a=base.p[k],b=pv?pv.p[k]:a,d=b-a;return`<div class="prow"><img src="${IMG[k]}" alt=""><span>${TYPES[k].n} <small>${Math.round(base.W[k]/MCARD)}장</small></span><i><em style="width:${b*100}%"></em></i><b>${pct(b)}${Math.abs(d)>.0005?`<small class="${d>0?'up':'dn'}">${d>0?'+':''}${(d*100).toFixed(1)}</small>`:''}</b></div>`}).join('')+
    `<div class="podds"><span>잭팟(3개) <b>${pct((pv||base).jp)}</b></span><span>페어 <b>${pct((pv||base).pair)}</b></span><span>꽝 <b>${pct((pv||base).lose)}</b></span></div>`;
  $('modStrip').innerHTML=stripCards((pv||base).p).map(k=>`<img src="${IMG[k]}" alt="${TYPES[k].n}">`).join('');
  $('modN').textContent=`${S.mods.length}/${MSLOT}`}
function openMod(){if(!S||!started||S.over)return;if(!S.modOff)newOffers();MPREV=null;renderMod();modD.showModal();SX.equip()}
function buyMod(i){const k=S.modOff[i];if(!k||S.mods.length>=MSLOT)return;const c=modCost(k);if(S.coins<c)return;S.coins-=c;S.mods.push({k,paid:c});S.modOff[i]=null;MPREV=null;SX.buy();renderMod();ui();
  const pb=$('modProb');pb.classList.remove('flash');void pb.offsetWidth;pb.classList.add('flash');toast(`릴 개조: ${MODS[k].n}`)}
function sellMod(i){const m=S.mods[i];if(!m)return;S.coins+=Math.floor(m.paid/2);S.mods.splice(i,1);SX.coin(2);renderMod();ui()}
$('modB').onclick=openMod;$('modX').onclick=()=>modD.close();
$('modRr').onclick=()=>{if(S.coins<rrCost())return;S.coins-=rrCost();S.modRr++;newOffers();MPREV=null;SX.spin();renderMod();ui()};
modD.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.buy!=null)buyMod(+b.dataset.buy);else if(b.dataset.sell!=null)sellMod(+b.dataset.sell)});
$('modOff').addEventListener('pointerover',ev=>{const c=ev.target.closest('.moff[data-mi]'),k=c?S.modOff[+c.dataset.mi]:null;if(k!==MPREV){MPREV=k&&MODS[k].w?k:null;renderModProbOnly()}});
$('modOff').addEventListener('pointerleave',()=>{if(MPREV){MPREV=null;renderModProbOnly()}});
const renderModProbOnly=()=>renderModProb();

function goldenRoll(){const n=modN('golden');return n>0&&Math.random()<1-Math.pow(.75,n)}
function goldPay(c){const g=Math.max(2,c)*2;S.coins+=g;$('r2').classList.add('goldr');toast(`황금 릴! +${g}코인`);SX.coin(9);ui()}

// ---- 올인: 오버드라이브 · 하이롤러 룰렛 ----
const OD_T=12,odCost=()=>50+(S?S.wave:0)*5,rlCost=()=>100+(S?S.wave:0)*6,rlMul=()=>rlCost()/100,rlName=s=>s.k==='c'?`골드 칩 ${fmt(s.v*rlMul())}`:s.n;
function overdrive(){if(!S||!started||S.over)return;if(S.od>0)return toast('오버드라이브가 이미 가동 중이에요');if(!S.on)return toast('웨이브 진행 중에만 발동할 수 있어요');if(S.coins<odCost())return toast(`코인이 ${odCost()-S.coins}개 부족해요`);
  S.coins-=odCost();S.od=OD_T;stamp('OVERDRIVE!','fev');SX.skill(2);S.shake=.2;S.bulbFlash=2;toast('오버드라이브! 12초간 전체 타워 공속 +60% · 공격력 +50%');ui();if(S.pick&&S.pick!=='hero')infoUI()}
function odTick(dt){if(S.od>0){S.od=Math.max(0,S.od-dt);if(!S.od){toast('오버드라이브 종료');if(S.pick&&S.pick!=='hero')infoUI()}}}
const ROUL=[{n:'',k:'c',v:20,p:38,col:'#7a4a12'},{n:'장비 1개',k:'g',p:18,col:'#1f4f9a'},{n:'',k:'c',v:50,p:20,col:'#b8801e'},{n:'넛지 +2',k:'n',v:2,p:14,col:'#5a2f86'},{n:'',k:'c',v:120,p:8,col:'#c84a10'},{n:'',k:'c',v:600,p:2,col:'#d7263d'}];
const rlD=$('rlD');let rlRot=0,rlBusy=false;
function rlSegs(){let a=0;return ROUL.map(s=>{const o=Object.assign({},s,{a0:a,a1:a+s.p*3.6});a+=s.p*3.6;return o})}
function renderRl(){const sg=rlSegs();$('wheel').style.background=`conic-gradient(${sg.map(s=>`${s.col} ${s.a0}deg ${s.a1}deg`).join(',')})`;
  $('wheelL').innerHTML=sg.map(s=>`<span style="transform:rotate(${(s.a0+s.a1)/2}deg)"><b>${rlName(s)}</b></span>`).join('');
  $('rlOdds').innerHTML=ROUL.map(s=>`<li><i style="background:${s.col}"></i><span>${rlName(s)}${s.v===600?' · 잭팟':''}</span><b>${s.p}%</b></li>`).join('')+`<li class="ev"><span>골드 칩 기대값</span><b>${ROUL.reduce((a,s)=>a+(s.k==='c'?s.v*rlMul()*s.p/100:0),0).toFixed(1)}칩 + 장비·넛지</b></li>`;rlUI()}
function rlUI(){$('rlCoin').textContent=fmt(S?S.coins:0);const b=$('rlGo');b.disabled=rlBusy||!S||S.over||S.coins<rlCost();b.textContent=rlBusy?'돌아가는 중…':`SPIN · ${rlCost()}코인`}
function openRl(){if(!S||!started||S.over)return;renderRl();$('rlRes').textContent=`코인 ${rlCost()}개로 골드 칩·장비·넛지 토큰 중 하나를 받아요. 웨이브가 오를수록 비용과 칩 보상이 함께 커져요.`;rlD.showModal();SX.equip()}
function rlSpin(){if(rlBusy||!S||S.coins<rlCost())return;S.coins-=rlCost();rlBusy=true;ui();let r=Math.random()*100,i=0;for(;i<ROUL.length-1;i++){r-=ROUL[i].p;if(r<0)break}
  const sg=rlSegs()[i],mid=(sg.a0+sg.a1)/2+(Math.random()-.5)*(sg.a1-sg.a0)*.6;rlRot+=360*5+((360-mid-(rlRot%360))%360+360)%360;
  $('wheel').style.transform=`rotate(${rlRot}deg)`;$('wheelL').style.transform=`rotate(${rlRot}deg)`;$('rlRes').textContent='두근두근…';SX.spin();const iv=setInterval(()=>SX.tick(),90);rlUI();
  setTimeout(()=>{clearInterval(iv);rlBusy=false;const s=ROUL[i];let txt='';
    if(s.k==='c'){const got=gainChips(Math.round(s.v*rlMul()),true);txt=`골드 칩 +${fmt(got)}`;if(s.v>=120)SX.jackpot(s.v>=600);else SX.pair()}else if(s.k==='g'){giveGear(null,'룰렛 보상');txt='랜덤 장비 획득';SX.equip()}else{S.tokens+=s.v;S.maxTok=Math.max(S.maxTok,S.tokens);txt=`넛지 토큰 +${s.v}`;SX.charm();slotUI()}
    $('rlRes').innerHTML=`<b>${rlName(s)}!</b> ${txt}`;const w=$('wheelW');w.classList.remove('win');void w.offsetWidth;w.classList.add('win');if(s.v>=600){stamp('HIGH ROLLER!','mega');coinRain(60)}toast(`하이롤러 룰렛 · ${txt}`);ui();rlUI()},2900)}
$('odB').onclick=overdrive;$('rlB').onclick=openRl;$('rlGo').onclick=rlSpin;$('rlX').onclick=()=>{if(!rlBusy)rlD.close()};rlD.addEventListener('cancel',ev=>{if(rlBusy)ev.preventDefault()});

// ---- 보스 더블 다운 ----
const DD_ASK=6,DD_T=15;
function ddOffer(e){if(!S||S.raid||S.over||S.ddW===S.wave)return;S.ddW=S.wave;const stake=Math.floor(S.coins/2);if(stake<10||AUTO)return;
  S.dd={state:'ask',e,stake,ask:DD_ASK,t:DD_T};$('ddStake').textContent=fmt(stake);$('ddBox').hidden=false;SX.alarm()}
function ddAccept(){const d=S&&S.dd;if(!d||d.state!=='ask')return;d.stake=Math.floor(S.coins/2);S.coins-=d.stake;d.state='run';d.t=DD_T;$('ddBox').hidden=true;$('ddTag').hidden=false;$('ddS').textContent=` · 베팅 ${fmt(d.stake)}`;
  SX.charm();S.shake=.2;toast(`더블 다운! ${fmt(d.stake)}코인 에스크로 · 15초 안에 보스를 처치하세요`);ui()}
function ddSkip(auto){const d=S&&S.dd;if(!d||d.state!=='ask')return;S.dd=null;$('ddBox').hidden=true;if(auto)toast('더블 다운을 건너뛰었어요')}
function ddWin(){const d=S.dd;if(!d||d.state!=='run')return;const pay=d.stake*2;S.coins+=pay;d.state='done';$('ddTag').hidden=true;stamp('DOUBLE!','mega');coinRain(70);SX.jackpot(true);S.hitstop=.12;
  float(d.e.x,1.8,d.e.z,`+${fmt(pay)}`,'#ffd23f');toast(`더블 다운 성공! ${fmt(pay)}코인 환급`);feverAdd(20);ui()}
function ddFail(why){const d=S.dd;d.state='done';$('ddTag').hidden=true;SX.lose();toast(`더블 다운 실패 · ${why} · ${fmt(d.stake)}코인 몰수`);ui()}
function ddTick(){const now=performance.now(),dt=Math.min(.25,(now-(ddTick.l||now))/1000);ddTick.l=now;const d=S.dd;if(!d||S.over||SCR!=='game')return;
  if(d.state==='ask'){d.ask-=dt;$('ddAskBar').style.width=Math.max(0,d.ask/DD_ASK*100)+'%';$('ddAskT').textContent=`${Math.ceil(Math.max(0,d.ask))}초 후 자동으로 건너뛰어요 · 결정할 때까지 일시정지`;if(d.ask<=0)ddSkip(true);return}
  if(d.state!=='run'||S.paused)return;d.t-=dt;$('ddT').textContent=Math.max(0,d.t).toFixed(1);$('ddTag').classList.toggle('low',d.t<5);
  if(d.e.dead)return ddFail('보스가 빠져나갔어요');if(d.t<=0)ddFail('시간 초과')}
$('ddYes').onclick=ddAccept;$('ddNo').onclick=()=>ddSkip(false);
const ecoPause=()=>!!(S&&S.dd&&S.dd.state==='ask')||modD.open||rlD.open;
function ecoEnd(){if(!S)return;S.od=0;if(S.dd&&S.dd.state==='ask')S.dd=null;$('ddBox').hidden=true;$('ddTag').hidden=true;if(modD.open)modD.close();if(rlD.open&&!rlBusy)rlD.close()}

// ---- 인게임 HUD 갱신 ----
let ecoKey='';
function econHud(){if(!S||!started)return;const od=S.od>0,k=[od?Math.ceil(S.od*10):0,S.wave,S.coins>=odCost(),S.coins>=rlCost(),S.on,S.over,S.mods?S.mods.length:0].join('|');
  if(od){$('odB').style.setProperty('--p',(S.od/OD_T*100).toFixed(1));$('odT').textContent=S.od.toFixed(1)}
  if(k===ecoKey)return;ecoKey=k;$('odTag').hidden=!od;const ob=$('odB');ob.classList.toggle('on',od);ob.disabled=S.over||(!od&&(!S.on||S.coins<odCost()));
  ob.querySelector('.bc').textContent=od?`${S.od.toFixed(1)}초`:`${odCost()}코인`;ob.title=od?'오버드라이브 가동 중':S.on?'12초간 전체 타워 공속·공격력 대폭 상승':'웨이브 진행 중에만 발동';
  $('rlB').disabled=S.over||S.coins<rlCost();$('rlB').querySelector('.bc').textContent=`${rlCost()}코인`;$('modB').disabled=S.over;$('modN').textContent=`${S.mods?S.mods.length:0}/${MSLOT}`}



// ================= v4 · 챕터 스테이지 모드 · 결산 · 챕터 상자 =================
const CHAP=[{n:'뒷골목 테이블',map:0,col:'#ff8a3d'},{n:'룰렛 홀',map:1,col:'#00e5ff'},{n:'하이롤러 스위트',map:2,col:'#ff3df2'}];
const CHEST=[10,20,30],chestRw=(c,i)=>[200,400,800][i]*c;
function stgInfo(key){const[c,n]=String(key).split('-').map(Number),g=(c-1)*10+n;return{c,n,g,key:c+'-'+n,goal:n===10?8:5+Math.floor((n-1)/3),off:Math.floor((g-1)*.6),coins:70+g*12,first:30+g*10,star:10+g*2,boss:n===10}}
const stgStars=k=>+(P.stg.s[k]||0);
const stgOpen=k=>{const i=stgInfo(k);return i.n===1?(i.c===1||stgStars((i.c-1)+'-10')>0):stgStars(i.c+'-'+(i.n-1))>0};
const chapStars=c=>{let t=0;for(let n=1;n<=10;n++)t+=stgStars(c+'-'+n);return t};
const dw=w=>S&&S.stg?w-S.stg.off:w;
let STGC=1;
function stageHtml(){const sel=stgInfo(P.stg.sel),c=STGC||sel.c;STGC=c;const ch=CHAP[c-1],cs=chapStars(c);
  const pos=n=>{const i=n-1,row=i<5?0:1,col=row?4-(i-5):i;return[10+col*20,row?74:26]};
  const pts=Array.from({length:10},(_,i)=>pos(i+1).join(',')).join(' ');
  const nodes=Array.from({length:10},(_,i)=>{const n=i+1,k=c+'-'+n,st=stgStars(k),op=stgOpen(k),[x,y]=pos(n),cur=op&&!st;
    return`<button class="sgn${st?' done':''}${op?'':' lock'}${cur?' cur':''}${n===10?' boss':''}${k===P.stg.sel?' sel':''}" data-sg="${k}" style="left:${x}%;top:${y}%" ${op?'':'disabled'} aria-label="스테이지 ${k}${op?'':' 잠김'}">${n===10?'<i class="cr">👑</i>':''}<b>${op?k:'🔒'}</b><span class="ss">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span></button>`}).join('');
  const tabs=CHAP.map((h,i)=>{const cc=i+1,open=cc===1||stgStars(i+'-10')>0;return`<button class="cht${cc===c?' on':''}" data-ch="${cc}" ${open?'':'disabled'} style="--cc:${h.col}">${open?'':'🔒 '}${cc}장 · ${h.n}<small>★${chapStars(cc)}/30</small></button>`}).join('');
  const chests=CHEST.map((need,i)=>{const id=c+'-'+need,got=P.stg.ch.includes(id),can=cs>=need&&!got;return`<button class="chest${got?' got':can?' can':''}" data-chest="${id}" ${can?'':'disabled'}><b>${got?'✓':'🎁'} ★${need}</b><small>${fmt(chestRw(c,i))}칩</small></button>`}).join('');
  const s=sel,best=stgStars(s.key);
  return`<div class="stg" style="--cc:${ch.col}"><div class="chtabs">${tabs}</div>
    <div class="chbar"><span>${c}장 별 <b>${cs}</b>/30</span><div class="ebar"><i style="width:${cs/30*100}%"></i></div><div class="chests">${chests}</div></div>
    <div class="sgmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>${nodes}</div>
    <div class="sgd"><div><b class="sgk">${s.boss?'👑 챕터 보스 · ':''}스테이지 ${s.key}</b><span>${s.goal}웨이브 · 마지막 웨이브 ${s.boss?'챕터 보스 2마리':'보스'} · 시작 코인 ${s.coins} · 난이도 웨이브 ${s.off+1}~${s.off+s.goal}</span></div>
      <div class="sgr"><span class="${best>=1?'ok':''}">★ 클리어</span><span class="${best>=2?'ok':''}">★★ 놓친 칩 3개 이하</span><span class="${best>=3?'ok':''}">★★★ 하나도 안 놓치기</span></div>
      <div class="sgw">${best?`반복 클리어 ${5+s.g}칩 · 남은 별 1개당 ${s.star}칩`:`첫 클리어 <b>${s.first}칩</b> · 별 1개당 ${s.star}칩${s.boss?` · 챕터 보스 보너스 ${200*s.c}칩 + 장비 1 · 넛지 2`:''}`}</div></div></div>`}
function startStage(key){if(!stgOpen(key))return toast('이전 스테이지를 먼저 깨세요');const st=stgInfo(key),ch=CHAP[st.c-1];P.stg.sel=st.key;STGC=st.c;
  newRun('stage',Object.assign({},MAPS[ch.map],{id:'stage',n:`${ch.n} ${st.key}`,goal:999,custom:true}));
  S.stg=st;S.wave=st.off;S.coins+=st.coins-70;S.coin0=S.coins;$('modeL').textContent=`${st.c}장 ${ch.n} · 스테이지 ${st.key} · ${st.goal}웨이브${st.boss?' · 챕터 보스':''}`;ui();stamp(`STAGE ${st.key}`,'wave')}
function stageClear(){feverEnd(true);ecoEnd();bankRun();S.over=true;S.on=false;S.slot='idle';if(TS>=0)endTut(false);const st=S.stg,prev=stgStars(st.key),stars=S.leaks===0?3:S.leaks<=3?2:1;
  P.stg.s[st.key]=Math.max(prev,stars);S.res={win:true,stars};let first=0,starC=0,boss=0,rep=0;
  if(!prev){first=st.first;if(st.boss){boss=200*st.c;P.est.bonus.gear=Math.min(20,P.est.bonus.gear+1);P.est.bonus.nudge=Math.min(30,P.est.bonus.nudge+2)}}else rep=5+st.g;
  starC=Math.max(0,stars-prev)*st.star;const tot=gainChips(first+starC+boss+rep,true);recordRun();if(S.score>P.best)P.best=S.score;submitScore();
  const nx=st.n<10?st.c+'-'+(st.n+1):st.c<3?(st.c+1)+'-1':null;if(nx&&stgOpen(nx))P.stg.sel=nx;saveMeta();
  const secs=Math.round((performance.now()-S.t0)/1000),rw=[[first,'첫 클리어'],[starC,'새 별 보상'],[boss,'챕터 보스'],[rep,'반복 클리어']].filter(x=>x[0]);
  $('over').innerHTML=`<div class="sclr"><div class="scb">${st.boss?'CHAPTER CLEAR':'STAGE CLEAR'}</div><h2>스테이지 ${st.key} 클리어!</h2>
    <div class="sstars">${[1,2,3].map(i=>`<i class="sst" data-i="${i}">★</i>`).join('')}</div>
    <p class="scond">${stars===3?'퍼펙트! 하나도 놓치지 않았어요':stars===2?`놓친 칩 ${S.leaks}개 · ★★★은 하나도 안 놓치면`:`놓친 칩 ${S.leaks}개 · ★★는 3개 이하로`}</p>
    <div class="sstat"><span>처치 <b>${S.stats.kills}</b></span><span>잭팟 <b>${S.stats.jackpots}</b></span><span>최대 콤보 <b>${S.stats.maxCombo+1}</b></span><span>시간 <b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}</b></span></div>
    <div class="srew">${rw.map(([v,l])=>`<div><small>${l}</small><b data-cnt="${v}">0</b></div>`).join('')}<div class="tot"><small>골드 칩 합계${tot!==first+starC+boss+rep?' (이벤트 보너스 포함)':''}</small><b data-cnt="${tot}">0</b></div></div>
    ${st.boss&&!prev?'<p class="scond">챕터 보스 보급품: 장비 1 · 넛지 토큰 2 (다음 판 시작 때 지급)</p>':''}
    <div class="row2">${nx&&stgOpen(nx)?`<button class="big" id="nextB" data-next="${nx}">다음 스테이지 ${nx} ▶</button>`:''}<button class="big alt" id="retryB" data-retry="${st.key}">다시 하기</button><button class="big alt" id="stagesB">스테이지 맵</button><button class="big alt" id="shareB">도전장 공유</button><button class="big alt" id="cardB">결과 카드</button></div></div>`;
  depLine();$('over').hidden=false;stage.classList.add('menu');AU.setLevel(0);stamp(st.boss?'CHAPTER CLEAR!':'STAGE CLEAR!','mega');coinRain(stars*25);SX.victory();
  [...$('over').querySelectorAll('.sst')].forEach((el,i)=>{if(i<stars)setTimeout(()=>{el.classList.add('on');i===2?SX.jackpot(false):SX.pair()},700+i*450)});
  setTimeout(()=>{for(const el of $('over').querySelectorAll('[data-cnt]')){const to=+el.dataset.cnt,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/700);el.textContent='+'+fmt(to*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}SX.coin(5)},700+stars*450);
  ui();mpPresence(true);metaUI()}
function stageFailHtml(){const st=S.stg;return`<div class="sclr fail"><div class="scb">STAGE FAILED</div><h2>스테이지 ${st.key} 실패</h2><p>웨이브 ${dw(S.wave)}/${st.goal}까지 버텼어요 · 놓친 칩 ${S.leaks}개</p>
  <p class="scond">팁: 영지의 타워 대장간·전략 연구소를 올리거나, 릴 개조로 세븐·다이아 확률을 높여 보세요.</p>
  <div class="row2"><button class="big" id="retryB" data-retry="${st.key}">다시 도전</button><button class="big alt" id="stagesB">스테이지 맵</button><button class="big alt" id="shareB">도전장 공유</button><button class="big alt" id="cardB">공유 카드</button></div></div>`}
function claimChest(id){const[c,need]=id.split('-').map(Number),i=CHEST.indexOf(need);if(i<0||P.stg.ch.includes(id)||chapStars(c)<need)return;P.stg.ch.push(id);const got=gainChips(chestRw(c,i),true);SX.jackpot(false);toast(`${c}장 ★${need} 상자 · 골드 칩 +${fmt(got)}`);saveMeta();metaUI();renderStart()}
function stgDot(){const can=CHAP.some((_,i)=>CHEST.some(n=>chapStars(i+1)>=n&&!P.stg.ch.includes((i+1)+'-'+n)));if(can){const el=document.querySelector('#ltabs [data-tab="play"] .dot');if(el)el.hidden=false}}
// ---- v9.1 · 첫 진입 가이드: 처음 온 사람에게만 작게 안내 ----
function nbSeen(){try{return localStorage.getItem('jpd-nb')==='1'}catch(e){return false}}
function nbGuide(){const el=$('nbGuide');if(!el)return;el.hidden=nbSeen()||Object.keys(P.stg.s||{}).length>0}
$('nbGo').onclick=()=>{try{localStorage.setItem('jpd-nb','1')}catch(e){}const el=$('nbGuide');if(el)el.hidden=true;startStage('1-1')};
$('nbX').onclick=()=>{try{localStorage.setItem('jpd-nb','1')}catch(e){}const el=$('nbGuide');if(el)el.hidden=true};
// ---- 판 안 재화 소모 강화 · 일회성 칩 보상 축소 ----
for(const a of ACH)a[4]=Math.round(a[4]/2);ATT.splice(0,ATT.length,40,60,80,100,150,200,300);



// ================= v4.1 · 오늘의 도전 영지 버프 표시 · 칩 은행 안내 =================
function dailyBuffs(){const e=P.est,o=[];for(const k in FG)if(e.fg[k])o.push(['🔨',`타워 대장간 · ${FG[k].n}`,`공격력 +${e.fg[k]*FGU}%`]);
  if(e.b.vip){o.push(['👑','VIP 라운지 · 골드 칩 보상',`웨이브·보스 칩 +${e.b.vip*5}%`]);if(vipDisc())o.push(['👑','VIP 라운지 · 스핀 할인',`스핀 비용 -${vipDisc()}코인`])}
  for(const k in RSR)if(e.rs[k])o.push(['🔬',`전략 연구 · ${RSR[k].n}`,k==='coin'?`시작 코인 +${fmt1(rsv(k))}`:k==='crit'?`치명타 +${fmt1(rsv(k))}%p`:k==='jp'?`페어→잭팟 승격 ${fmt1(rsv(k))}%`:`피버 +${fmt1(rsv(k))}초`]);
  for(const cp of CPERK)if(cityPop()>=cp.pop)o.push(['🏙️',`잭팟 시티 · 인구 ${fmt(cp.pop)}`,cp.n]);
  if(warMedals())o.push(['🎖️',`정복 훈장 ${warMedals()}개`,`타워 공격력 +${warMedals()*5}%`]);
  return o}
function dailyHtml(){const b=dailyBuffs(),lock=!unl('daily'),bank=P.est.b.bank;
  return`<div class="dbuf"><div class="dbh"><b>이번 도전에 적용되는 영지·연구 버프</b>${b.length?`<span class="dbn">${b.length}개 적용</span>`:''}</div>
    ${b.length?`<ul>${b.map(([i,n,v])=>`<li><span>${i} ${n}</span><b>${v}</b></li>`).join('')}</ul>`:'<p class="dbe">적용 중인 영지 버프 없음 — 영지를 키우면 도전이 유리해져요</p>'}
    <p class="note2">🏙️ 잭팟 시티 인구 ${fmt(cityPop())} · 인구 혜택도 이 도전에 적용돼요</p>
    <p class="note2">🏦 칩 은행 Lv${bank}: 도전하는 동안에도 시간당 ${fmt(bankRate())}칩씩 쌓여요 (저장 한도 ${fmt(bankCap())}칩) · VIP 보너스는 도전 중 웨이브·보스 칩에 붙어요</p>
    <p class="note2">랭킹 점수 산식은 모두 같아요. 영지 버프는 타워 공격력·코인 같은 실제 플레이 수치에만 들어가니, 영지를 키울수록 같은 산식으로 더 높은 점수를 노릴 수 있어요.</p>
    ${lock?`<p class="dlock">🔒 해금 조건: 한 판에서 웨이브 ${UNL_NEED.daily} 클리어 · 지금 최고 웨이브 ${P.prog}</p>`:''}
    <button class="btn2 sec" data-tab="estate">카지노 영지로 가기</button></div>`}
function bankNote(){return`🏦 칩 은행 Lv${P.est.b.bank}: 게임을 켜 두든 꺼 두든 시간당 ${fmt(bankRate())}칩씩 쌓이고, 저장 한도 ${fmt(bankCap())}칩(약 ${fmt1(bankCapH())}시간분)까지 모여요 · 지금 미수령 ${fmt(bankPool())}칩 · 카지노 영지 「방치 보상 수령」으로 받아요`}
$('attC').addEventListener('click',ev=>{if(ev.target.closest('#goEstB')){lobbyTab('estate');renderEstate()}});



// ================= v5 · 독립 배포 폴백 · 음소거 토글 =================
function localLB(){const runs=P.runs.filter(r=>r.m!=='raid'),fm=r=>({id:'local-'+r.d+r.sc,local:true,nm:`나 · ${r.d.slice(5).replace('-','/')}${r.m==='daily'?' · 도전':''}`,best:r.sc,bestWave:r.w,dScore:r.sc,dWave:r.w});
  LB.all=[...runs].sort((a,b)=>b.sc-a.sc).slice(0,10).map(fm);LB.daily=runs.filter(r=>r.m==='daily'&&r.d===today).sort((a,b)=>b.sc-a.sc).slice(0,10).map(fm);renderLB();
  lbNote(LB[LB.tab].length?'온라인 랭킹 서버에 연결되지 않아 이 기기의 내 기록 TOP 10을 보여줘요.':'아직 기록이 없어요. 한 판 끝내면 이 기기에 기록돼요.')}
function localRaidBest(){const wk=Date.now()-7*864e5;return P.runs.filter(r=>r.m==='raid'&&Date.parse(r.d)>=wk).reduce((a,r)=>Math.max(a,r.sc),0)}
function muteUI(){const b=$('muteB'),m=AU.muted;b.textContent=m?'🔇':'🔊';b.setAttribute('aria-pressed',String(m));b.setAttribute('aria-label',m?'소리 켜기':'소리 끄기');b.title=m?'소리 꺼짐 · 눌러서 켜기':'소리 켜짐 · 눌러서 끄기';b.classList.toggle('off',m)}
$('muteB').onclick=()=>{AU.init();AU.setMute(!AU.muted);muteUI();if(!AU.muted)SX.click();toast(AU.muted?'소리를 껐어요':'소리를 켰어요')};muteUI();


// ---- 모바일 접기 토글 ----
function foldSet(id,btn,on,open,closed){const el=$(id);el.classList.toggle('fold',on);const b=$(btn);b.textContent=on?closed:open;b.setAttribute('aria-expanded',String(!on))}
{let F={};try{F=JSON.parse(localStorage.getItem('jpd3-fold')||'{}')||{}}catch(e){}
  const save=()=>{try{localStorage.setItem('jpd3-fold',JSON.stringify(F))}catch(e){}};
  foldSet('slotP','slotFold',!!F.slot,'릴 접기 ▲','릴 펼치기 ▼');foldSet('trk','trkFold',!!F.trk,'접기 ▲','펼치기 ▼');
  $('slotFold').onclick=()=>{F.slot=!F.slot;save();foldSet('slotP','slotFold',F.slot,'릴 접기 ▲','릴 펼치기 ▼')};
  $('trkFold').onclick=()=>{F.trk=!F.trk;save();foldSet('trk','trkFold',F.trk,'접기 ▲','펼치기 ▼')}}



// ================= v6 · 잭팟 시티 (도시 건설) =================
const CN=30,CB={
  road:{n:'도로',ic:'🛣️',cost:10,d:'모든 건물은 도로에 붙어 있어야 가동돼요'},
  house:{n:'주택',ic:'🏠',cost:80,d:'인구를 늘려요 · 행복도가 높으면 빌라·아파트로 업그레이드',tiers:[{n:'오두막',pop:4},{n:'빌라',pop:12,up:250,hap:55},{n:'아파트',pop:40,up:900,hap:70}]},
  shop:{n:'상가',ic:'🏪',cost:200,jobs:6,d:'일자리 6 · 주민이 일하면 세금이 들어와요'},
  factory:{n:'칩 공장',ic:'🏭',cost:350,jobs:10,d:'일자리 10 · 시간당 골드 칩 생산 · 주변 2칸 행복도 -20'},
  park:{n:'공원',ic:'🌳',cost:120,d:'주변 2칸 주택 행복도 +15'},
  fountain:{n:'분수 광장',ic:'⛲',cost:400,need:100,d:'주변 3칸 행복도 +25 · 인구 100 필요'},
  barracks:{n:'병영',ic:'🏰',cost:500,need:50,jobs:8,d:'군대 병력 한도 +25 · 일자리 8 · 인구 50 필요'},
  land:{n:'잭팟 타워',ic:'🎰',cost:3000,need:300,uniq:1,jobs:20,d:'랜드마크 · 일자리 20 · 도시 수입 +20% · 전체 행복도 +10 · 인구 300 필요'}};
const CPERK=[{pop:50,k:'coin',v:15,n:'시작 코인 +15'},{pop:150,k:'wave',v:.1,n:'웨이브 클리어 코인 +10%'},{pop:300,k:'spin',v:1,n:'스핀 비용 -1'},{pop:600,k:'nudge',v:1,n:'시작 넛지 토큰 +1'},{pop:1000,k:'fever',v:1,n:'피버 지속 +1초'},{pop:1600,k:'tower',v:1,n:'시작할 때 Lv2 타워 1개'},{pop:2500,k:'coin',v:25,n:'시작 코인 +25'},{pop:4000,k:'wave',v:.1,n:'웨이브 클리어 코인 +10%'}];
const RING={6:{next:8,cost:2000,pop:100},8:{next:10,cost:6000,pop:400},10:{next:14,cost:10000,pop:700},14:{next:18,cost:25000,pop:1200},18:{next:22,cost:50000,pop:2000},22:{next:26,cost:90000,pop:3000},26:{next:30,cost:150000,pop:4200}},CITYH=8;
let CTOOL='inspect',CSEL=null,CVER=0,CSIM=null,CHEAT=false,CZOOM=false;
const cTile=(c,r)=>P.city.g[r*CN+c]||'',cSet=(c,r,v)=>{P.city.g[r*CN+c]=v;CVER++},cOpen=(c,r)=>{const o=(CN-P.city.ring)/2;return c>=o&&r>=o&&c<CN-o&&r<CN-o};
const cType=v=>v==='r'?'road':v[0]==='h'?'house':v==='s'?'shop':v==='f'?'factory':v==='p'?'park':v==='w'?'fountain':v==='L'?'land':v==='B'?'barracks':'';
function citySim(){if(CSIM&&CSIM.v===CVER)return CSIM;const T=[],at=(c,r)=>c<0||r<0||c>=CN||r>=CN?'':cTile(c,r);let land=false;
  for(let r=0;r<CN;r++)for(let c=0;c<CN;c++){const v=cTile(c,r);if(v==='L')land=true;T.push({c,r,v,ty:cType(v)})}
  const near=(t,ty,R)=>T.filter(o=>o.ty===ty&&Math.max(Math.abs(o.c-t.c),Math.abs(o.r-t.r))<=R&&o!==t).length;
  let pop=0,jobs=0,hapSum=0,hn=0,fac=0,shopJ=0,facJ=0;
  for(const t of T){if(!t.ty||t.ty==='road')continue;t.on=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>at(t.c+dx,t.r+dy)==='r');
    if(t.ty==='house'){const pk=Math.min(3,near(t,'park',2)),fo=Math.min(2,near(t,'fountain',3)),fa=near(t,'factory',2);t.hb={base:50,park:pk*15,fount:fo*25,land:land?10:0,fac:-fa*20,road:t.on?0:-30};
      t.hap=Math.max(0,Math.min(100,Object.values(t.hb).reduce((a,b)=>a+b,0)));t.tier=+t.v[1]||1;t.pop=t.on?CB.house.tiers[t.tier-1].pop:0;pop+=t.pop;hapSum+=t.hap;hn++}
    if(t.on&&CB[t.ty].jobs){jobs+=CB[t.ty].jobs;if(t.ty==='shop')shopJ+=6;if(t.ty==='factory'){facJ+=10;fac++}}}
  const hap=hn?hapSum/hn:0,emp=Math.min(pop,jobs),empR=jobs?emp/jobs:0,hapF=.5+hap/100;
  const income=Math.round(12*Math.sqrt(emp)*hapF*(land?1.2:1))+warTax(),chips=Math.round(3*fac*empR*10)/10;
  const dm=(want,have)=>Math.max(-1,Math.min(1,(want-have)/Math.max(8,want)));
  CSIM={v:CVER,T,pop,jobs,emp,hap,income,chips,land,demand:{R:dm(jobs+8,pop),C:dm(pop*.5,shopJ),I:dm(pop*.35,facJ)}};return CSIM}
const cityPop=()=>citySim().pop;
const cperk=k=>{const p=cityPop();return CPERK.filter(x=>x.k===k&&p>=x.pop).reduce((a,x)=>a+x.v,0)};
function cityPool(){const C=P.city,s=citySim();if(!C.t)C.t=Date.now();const h=Math.min(CITYH,(Date.now()-C.t)/36e5);return{f:Math.floor(s.income*h),ch:Math.floor(s.chips*h),full:h>=CITYH}}
function cityKeep(fn){const before=cityPool(),s0=citySim();fn();const s=citySim();if(s.income>0&&before.f>0)P.city.t=Date.now()-before.f/s.income*36e5;else if(!s0.income)P.city.t=Date.now()}
function cityClaim(){const p=cityPool();if(p.f<1&&p.ch<1)return toast('아직 걷을 세금이 없어요');P.city.funds+=p.f;let got=0;if(p.ch>=1)got=gainChips(p.ch,true);P.city.t=Date.now();SX.coin(7);SX.buy();
  toast(`세금 징수 · 도시 자금 +${fmt(p.f)}${got?` · 골드 칩 +${fmt(got)}`:''}`);saveMeta();renderCity();efx('#cityClaimBox',`+${fmt(p.f)}`,'#7ff0b4')}
function cityCanPlace(k,c,r){const B=CB[k];if(!cOpen(c,r))return'잠긴 땅이에요 · 토지를 확장하세요';if(cTile(c,r))return'이미 건물이 있어요';if(B.need&&cityPop()<B.need)return`인구 ${B.need} 필요`;
  if(B.uniq&&P.city.g.includes('L'))return'랜드마크는 하나만 지을 수 있어요';if(P.city.funds<B.cost)return`도시 자금이 ${fmt(B.cost-P.city.funds)} 부족해요`;return''}
function cityBuild(k,c,r){const why=cityCanPlace(k,c,r);if(why)return toast(why);const code={road:'r',house:'h1',shop:'s',factory:'f',park:'p',fountain:'w',land:'L',barracks:'B'}[k],popB=cityPop();
  cityKeep(()=>{P.city.funds-=CB[k].cost;cSet(c,r,code)});P.city.first=false;k==='road'?SX.place():SX.merge();cityAfter(popB,`${CB[k].n} 건설`,c,r)}
function cityUpgrade(c,r){const v=cTile(c,r);if(v[0]!=='h')return;const t=+v[1],nx=CB.house.tiers[t],s=citySim(),cell=s.T[r*CN+c];if(!nx)return;
  if(!cell.on)return toast('도로에 연결해야 업그레이드할 수 있어요');if(cell.hap<nx.hap)return toast(`행복도 ${nx.hap} 이상 필요 (지금 ${Math.round(cell.hap)}) · 공원·분수를 가까이 지으세요`);
  if(P.city.funds<nx.up)return toast(`도시 자금이 ${fmt(nx.up-P.city.funds)} 부족해요`);const popB=cityPop();cityKeep(()=>{P.city.funds-=nx.up;cSet(c,r,'h'+(t+1))});SX.levelUp();cityAfter(popB,`${nx.n}로 업그레이드`,c,r)}
function cityDemolish(c,r){const v=cTile(c,r);if(!v)return;const k=cType(v);let paid=CB[k].cost;if(k==='house')for(let i=1;i<+v[1];i++)paid+=CB.house.tiers[i].up;const back=Math.floor(paid/2),popB=cityPop();
  cityKeep(()=>{cSet(c,r,'');P.city.funds+=back});SX.coin(2);CSEL=null;cityAfter(popB,`철거 · 도시 자금 +${fmt(back)} 환급`)}
function cityExpand(){const R=RING[P.city.ring];if(!R)return;if(cityPop()<R.pop)return toast(`인구 ${R.pop} 필요`);if(P.city.funds<R.cost)return toast(`도시 자금이 ${fmt(R.cost-P.city.funds)} 부족해요`);
  P.city.funds-=R.cost;P.city.ring=R.next;CVER++;SX.mythic();toast(`토지 확장! ${R.next}×${R.next} 부지가 열렸어요`);saveMeta();renderCity()}
function cityAfter(popB,msg,c,r){const popA=cityPop();saveMeta();for(const p of CPERK)if(popB<p.pop&&popA>=p.pop){setTimeout(()=>{toast(`도시 혜택 달성! 인구 ${p.pop} · ${p.n}`);SX.charm()},300)}toast(msg);renderCity();metaSoon();
  if(c!=null){const g=document.querySelector(`#cityMap .cb[data-k="${c},${r}"]`);if(g){g.classList.remove('pop');void g.getBoundingClientRect();g.classList.add('pop')}}}
// ---- 판 종료 송금 ----
function cityDeposit(){if(!S||S.deposited)return 0;S.deposited=true;const n=Math.max(0,Math.floor(S.coins-(S.coin0||0)));if(n){P.city.funds+=n;saveMeta()}S.dep=n;return n}
function depLine(){const n=cityDeposit(),row=$('over').querySelector('.row2');if(!row)return;
  const b=S&&S.bankedN>0?`<span class="perm"> · 💎 영구 코인 <b>+${fmt(S.bankedN)}</b> <small>남은 코인의 50% 정산 · 보유 ${fmt(P.bank||0)}</small></span>`:'';
  row.insertAdjacentHTML('beforebegin',`<p class="depl">🏙️ 잭팟 시티 송금 <b>+${fmt(n)} 🪙</b> <small>${n?'(남은 코인 − 시작 코인)':'(남은 코인이 시작 코인보다 적어 송금 없음)'} · 도시 자금 ${fmt(P.city.funds)}</small>${b}</p>`)}
// ---- 그리기 ----
const CW=32,CH=16,CX0=CN*CW,CY0=110;
const cpt=(c,r)=>[CX0+(c-r)*CW,CY0+(c+r)*CH+CH];
function cBox(x,y,a,b,h,top,l,rr,cls=''){return`<g class="${cls}"><polygon points="${x-a},${y-b} ${x},${y} ${x},${y-h} ${x-a},${y-b-h}" fill="${l}"/><polygon points="${x},${y} ${x+a},${y-b} ${x+a},${y-b-h} ${x},${y-h}" fill="${rr}"/><polygon points="${x},${y-h} ${x+a},${y-b-h} ${x},${y-2*b-h} ${x-a},${y-b-h}" fill="${top}"/></g>`}
function cWins(x,y,a,b,h,fl,col,seed){let s='';for(let i=0;i<fl;i++)for(let j=0;j<2;j++){const t=(j+.3)/2,on=((i*3+j+seed)%4)!==0,yy=y-b+t*b-i*(h/fl)-(h/fl)*.35;s+=`<rect x="${x-a+t*a-3}" y="${yy-4}" width="5" height="5" fill="${on?col:'#1a0d1e'}" opacity="${on?.9:1}" transform="skewY(26.6)" transform-origin="${x-a+t*a} ${yy}"/>`;const yr=y-t*b-i*(h/fl)-(h/fl)*.35;s+=`<rect x="${x+t*a-2}" y="${yr-4}" width="5" height="5" fill="${on?col:'#1a0d1e'}" opacity="${on?.7:1}" transform="skewY(-26.6)" transform-origin="${x+t*a} ${yr}"/>`}return s}
function cBuilding(t){const[x,y0]=cpt(t.c,t.r),y=y0+CH-2,v=t.v,k=t.ty,seed=t.c*7+t.r;let s='';
  if(k==='road'){const at=(c,r)=>c>=0&&r>=0&&c<CN&&r<CN&&cTile(c,r)==='r';const cx=x,cy=y0;for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(t.c+dc,t.r+dr)){const[ex,ey]=[cx+(dc-dr)*CW/2,cy+(dc+dr)*CH/2];s+=`<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" class="lane"/>`}return`<g class="cb croad" data-k="${t.c},${t.r}">${s}<circle cx="${cx}" cy="${cy}" r="1.6" fill="#ffd23f"/></g>`}
  if(k==='house'){const tr=+v[1];if(tr===1)s=cBox(x,y,16,8,12,'#7a2a3a','#4a1a2a','#5a2232')+`<polygon points="${x-16},${y-20} ${x},${y-12} ${x+16},${y-20} ${x},${y-34}" fill="#d7263d"/><polygon points="${x},${y-12} ${x+16},${y-20} ${x},${y-34}" fill="#a8142a"/>`+`<rect x="${x+5}" y="${y-14}" width="4" height="5" fill="#ffe39a" transform="skewY(-26.6)" transform-origin="${x+5} ${y-14}"/>`;
    else if(tr===2)s=cBox(x,y,20,10,28,'#3a5a8a','#1f3456','#2a4470')+cWins(x,y,20,10,28,2,'#ffe39a',seed)+`<polygon points="${x-20},${y-38} ${x},${y-28} ${x+20},${y-38} ${x},${y-50}" fill="#6fb4ff"/>`;
    else s=cBox(x,y,22,11,64,'#2a1a4a','#140a2a','#1f1238')+cWins(x,y,22,11,64,5,'#00e5ff',seed)+`<polyline points="${x-22},${y-11-64} ${x},${y-64} ${x+22},${y-11-64}" fill="none" stroke="#00e5ff" stroke-width="2" class="neon"/>`}
  else if(k==='shop')s=cBox(x,y,22,11,20,'#5a1a4a','#3a0a30','#4a1240')+`<polygon points="${x},${y-6} ${x+22},${y-17} ${x+24},${y-13} ${x+2},${y-2}" fill="#ff3df2"/><rect x="${x-14}" y="${y-44}" width="28" height="11" rx="3" fill="#0b0412" stroke="#ff3df2" class="neon"/><text x="${x}" y="${y-36}" class="ctag">SHOP</text>`;
  else if(k==='factory')s=cBox(x,y,24,12,22,'#4a4a52','#2a2a32','#3a3a42')+`<rect x="${x+8}" y="${y-58}" width="7" height="34" fill="#5a5a62"/><rect x="${x+8}" y="${y-58}" width="7" height="4" fill="#d7263d"/><circle class="smoke" cx="${x+12}" cy="${y-64}" r="5"/><circle class="smoke s2" cx="${x+12}" cy="${y-64}" r="4"/>`;
  else if(k==='park')s=`<polygon points="${x-CW+4},${y0} ${x},${y0-CH+2} ${x+CW-4},${y0} ${x},${y0+CH-2}" fill="#1f7a4f"/>`+[[-10,2],[9,-3],[2,6]].map(([dx,dy],i)=>`<rect x="${x+dx-1.5}" y="${y0+dy-8}" width="3" height="8" fill="#5a3020"/><circle cx="${x+dx}" cy="${y0+dy-12}" r="${7-i}" fill="${i%2?'#3fb34f':'#2f8f3a'}"/>`).join('');
  else if(k==='fountain')s=`<polygon points="${x-CW+3},${y0} ${x},${y0-CH+2} ${x+CW-3},${y0} ${x},${y0+CH-2}" fill="#c9b99a"/><ellipse cx="${x}" cy="${y0}" rx="16" ry="8" fill="#1f6fd6" stroke="#e9b949" stroke-width="2"/><path class="jet" d="M${x},${y0} q-6,-22 0,-26 q6,4 0,26" fill="#8fe3ff" opacity=".85"/>`;
  else if(k==='barracks')s=cBox(x,y,24,12,20,'#3a4a2a','#1f2a14','#2a3a1c')+[0,1,2,3].map(i=>`<rect x="${x-22+i*7}" y="${y-36+i*3.5}" width="4" height="5" fill="#4a5a34"/>`).join('')+`<line x1="${x}" y1="${y-32}" x2="${x}" y2="${y-58}" stroke="#c9b99a" stroke-width="2"/><polygon points="${x},${y-58} ${x+16},${y-53} ${x},${y-47}" fill="#d7263d" class="flagw"/>`;
  else if(k==='land')s=cBox(x,y,22,11,110,'#7a5a10','#4a3408','#6a4a0c')+cWins(x,y,22,11,110,8,'#ffd23f',seed)+`<polyline points="${x-22},${y-121} ${x},${y-110} ${x+22},${y-121} ${x},${y-132} ${x-22},${y-121}" fill="none" stroke="#ffd23f" stroke-width="2.5" class="neon"/><rect x="${x-18}" y="${y-152}" width="36" height="14" rx="4" fill="#0b0412" stroke="#ffd23f"/><text x="${x}" y="${y-141}" class="ctag" fill="#ffd23f">777</text><circle class="beacon" cx="${x}" cy="${y-158}" r="4"/>`;
  const warn=k!=='park'&&k!=='fountain'&&!t.on?`<g class="cwarn"><circle cx="${x}" cy="${y-(k==='house'&&+v[1]===3?84:k==='land'?170:56)}" r="8" fill="#d7263d" stroke="#fff"/><text x="${x}" y="${y-(k==='house'&&+v[1]===3?80:k==='land'?166:52)}" class="ctag">!</text></g>`:'';
  return`<g class="cb${t.on||k==='park'||k==='fountain'?'':' off'}" data-k="${t.c},${t.r}">${s}${warn}</g>`}
function citySvg(){const s=citySim(),W=CN*CW*2,H=CY0+CN*CH*2+30;let tiles='',blds='';
  const o=(CN-P.city.ring)/2,cn=CN-2*o,mid=CN/2;
  // 열린 구역만 프레임에 담는다 (빈 잠금 타일이 화면을 지배하지 않도록)
  const vw=cn*2*CW*1.02, vh=cn*2*CH*1.45+150, vcx=CX0+(mid-mid)*CW, vcy=CY0+(mid+mid)*CH+CH-CH*2;
  const vx=vcx-vw/2, vy=vcy-vh/2;
  const ord=[...s.T].sort((a,b)=>(a.c+a.r)-(b.c+b.r)||a.c-b.c);
  for(const t of ord){const[x,y]=cpt(t.c,t.r),open=cOpen(t.c,t.r),sel=CSEL&&CSEL[0]===t.c&&CSEL[1]===t.r;let fill=open?((t.c+t.r)%2?'#163a2c':'#1a4433'):'#120a14';
    if(CHEAT&&open&&t.ty==='house'){const h=t.hap/100;fill=`hsl(${Math.round(h*120)},70%,${28+h*14}%)`}else if(t.ty==='road')fill='#2a2630';
    tiles+=`<polygon class="tl${open?'':' lk'}${sel?' sel':''}" data-c="${t.c}" data-r="${t.r}" points="${x-CW},${y} ${x},${y-CH} ${x+CW},${y} ${x},${y+CH}" fill="${fill}"/>`;
    if(t.ty)blds+=cBuilding(t)}
  return`<svg viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="잭팟 시티 지도">${tiles}<g class="blds">${blds}</g></svg>`}
function bar(v){const p=Math.round(Math.abs(v)*50);return`<i style="${v>=0?`left:50%;width:${p}%`:`right:50%;width:${p}%`}"></i>`}
// v10 · 첫 진입에 빈 격자 대신 '개장 기념 구역'을 미리 지어 둔다 (무료)
function citySeed(){const C=P.city;if(!C||!Array.isArray(C.g))return false;
  if(C.g.some(v=>v))return false;
  const m=Math.floor(CN/2),put=(c,r,v)=>{if(c>=0&&r>=0&&c<CN&&r<CN)C.g[r*CN+c]=v};
  put(m,m-1,'r');put(m,m,'r');put(m,m+1,'r');put(m-1,m,'r');put(m+1,m,'r');
  put(m-1,m-1,'h1');put(m+1,m+1,'h1');put(m+1,m-1,'s');put(m-1,m+1,'p');
  CVER++;return true}
function renderCity(){const el=$('cityPane');if(!el)return;const s=citySim(),C=P.city,pool=cityPool(),R=RING[C.ring],pop=s.pop;
  $('citySum').innerHTML=`<div class="kp"><small>도시 자금</small><b class="cf">${fmt(C.funds)} 🪙</b><small>판이 끝나면 남은 코인 순이익이 송금돼요</small></div>
    <div class="kp"><small>인구 · 행복도</small><b>${fmt(pop)}<span> 명</span></b><small>평균 행복도 ${Math.round(s.hap)}% · 일자리 ${fmt(s.emp)}/${fmt(s.jobs)}</small></div>
    <div class="kp"><small>시간당 수입</small><b>+${fmt(s.income)}<span>🪙/h</span></b><small>칩 공장 +${s.chips} 칩/h${s.land?' · 랜드마크 +20%':''}</small></div>
    <div class="kp claim" id="cityClaimBox"><small>미수령 (최대 ${CITYH}시간분)${pool.full?' · 가득 참':''}</small><div class="ebar" style="--bc:#5fd39a"><i style="width:${Math.min(100,(Date.now()-(C.t||Date.now()))/36e5/CITYH*100)}%"></i></div><button class="btn2 ${pool.f>=1||pool.ch>=1?'':'sec'}" id="cityClaimB" ${pool.f>=1||pool.ch>=1?'':'disabled'}>세금 징수 +${fmt(pool.f)}🪙${pool.ch?` · +${pool.ch}칩`:''}</button></div>`;
  const tools=['inspect','road','house','shop','factory','park','fountain','barracks','land','bulldoze'].map(k=>{const B=CB[k],lock=B&&B.need&&pop<B.need;
    return`<button class="ctool${CTOOL===k?' on':''}" data-tool="${k}" ${lock?'disabled':''} title="${B?B.d:k==='inspect'?'타일을 눌러 정보 보기':'건물을 철거하고 50% 환급'}"><span>${B?B.ic:k==='inspect'?'🔍':'🧹'}</span><b>${B?B.n:k==='inspect'?'살펴보기':'철거'}</b><small>${B?(lock?`인구 ${B.need}`:`${fmt(B.cost)}🪙`):'—'}</small></button>`}).join('');
  $('cityTools').innerHTML=tools+`<button class="ctool${CHEAT?' on':''}" id="cityHeat" title="주택 행복도를 색으로 보기"><span>🌡️</span><b>행복도 지도</b><small>${CHEAT?'켬':'끔'}</small></button><button class="ctool zoom" id="cityZoom"><span>🔎</span><b>${CZOOM?'축소':'확대'}</b><small>지도</small></button>`+v3Btn();
  if(v3On()){$('cityMap').classList.add('v3');if(CSUB==='city')v3MountCity()}else{$('cityMap').classList.remove('v3');$('cityMap').innerHTML=citySvg()}$('cityMap').classList.toggle('zoom',CZOOM);
  $('cityRci').innerHTML=`<b>RCI 수요</b>${[['R','주거','#5fd39a'],['C','상업','#6fb4ff'],['I','산업','#ffd23f']].map(([k,n,c])=>`<div class="rci" style="--rc:${c}"><span>${n}</span><span class="rb">${bar(s.demand[k])}</span><em>${s.demand[k]>.15?'필요':s.demand[k]<-.15?'과잉':'균형'}</em></div>`).join('')}`;
  let info='';if(CSEL){const[c,r]=CSEL,t=s.T[r*CN+c];if(!cOpen(c,r))info=`<b>잠긴 땅</b><p class="note2">토지를 확장하면 지을 수 있어요.</p>`;else if(!t.ty)info=`<b>빈 땅 (${c+1},${r+1})</b><p class="note2">위 도구를 고른 뒤 이 타일을 누르면 지어요.</p>`;
    else{const B=CB[t.ty];info=`<b>${B.ic} ${t.ty==='house'?CB.house.tiers[t.tier-1].n:B.n}</b>${t.ty!=='road'&&t.ty!=='park'&&t.ty!=='fountain'?`<span class="cst ${t.on?'ok':'no'}">${t.on?'가동 중':'도로 미연결'}</span>`:''}<p class="note2">${B.d}</p>`;
      if(t.ty==='house'){const nx=CB.house.tiers[t.tier],hb=t.hb;info+=`<p class="note2">인구 <b>${t.pop}</b> · 행복도 <b>${Math.round(t.hap)}</b> = 기본 50${hb.park?` + 공원 ${hb.park}`:''}${hb.fount?` + 분수 ${hb.fount}`:''}${hb.land?` + 랜드마크 ${hb.land}`:''}${hb.fac?` − 공장 ${-hb.fac}`:''}${hb.road?` − 도로 없음 30`:''}</p>`;
        if(nx)info+=`<button class="btn2 ${P.city.funds>=nx.up&&t.hap>=nx.hap&&t.on?'':'sec'}" data-cup="1">${nx.n}로 업그레이드 · ${fmt(nx.up)}🪙 <small>(행복도 ${nx.hap}+ · 인구 ${nx.pop})</small></button>`;else info+='<p class="note2">최고 단계예요.</p>'}
      if(t.ty!=='road')info+=`<button class="btn2 sec" data-cdel="1">철거 (50% 환급)</button>`;else info+=`<button class="btn2 sec" data-cdel="1">도로 철거 (+5🪙)</button>`}}
  else info=C.first?`<b>시장님, 잭팟 시티에 오신 걸 환영해요!</b><ol class="cguide"><li>🛣️ <b>도로</b>부터 깔아요</li><li>🏠 도로 옆에 <b>주택</b>을 지어 인구를 늘려요</li><li>🏪 <b>상가</b>로 일자리를 만들면 세금이 들어와요</li><li>🌳 <b>공원</b>으로 행복도를 올려 빌라·아파트로 키워요</li></ol><p class="note2">개장 지원금 600🪙을 드렸어요. 이후 자금은 전투에서 남긴 코인과 세금으로 모여요.</p>`:`<b>타일을 눌러 살펴보세요</b><p class="note2">건물이 도로에 닿아 있어야 가동돼요. 빨간 ! 표시는 도로가 없는 건물이에요.</p>`;
  $('cityInfo').innerHTML=info;
  $('cityPerks').innerHTML=`<b>도시 혜택 <small>(인구 달성 시 모든 판에 영구 적용)</small></b>${CPERK.map(p=>`<div class="cperk${pop>=p.pop?' on':''}"><span>${pop>=p.pop?'✓':'🔒'} 인구 ${fmt(p.pop)}</span><b>${p.n}</b><i style="width:${Math.min(100,pop/p.pop*100)}%"></i></div>`).join('')}
    ${R?`<button class="btn2 ${pop>=R.pop&&C.funds>=R.cost?'':'sec'}" id="cityExp">토지 확장 ${C.ring}×${C.ring} → ${R.next}×${R.next} · ${fmt(R.cost)}🪙 <small>(인구 ${R.pop})</small></button>`:'<p class="note2">모든 토지를 열었어요 (30×30).</p>'}`;
  cityDot()}
function cityDot(){const el=document.querySelector('#ltabs [data-tab="city"] .dot');if(!el)return;const p=cityPool();el.hidden=!(p.f>=30||P.city.first)}
// ---- 입력 ----
$('cityPane').addEventListener('click',ev=>{const tb=ev.target.closest('[data-tool]');if(tb){CTOOL=tb.dataset.tool;SX.click();return renderCity()}
  const b=ev.target.closest('button');if(b){if(b.id==='cityClaimB')return cityClaim();if(b.id==='cityExp')return cityExpand();if(b.id==='cityHeat'){CHEAT=!CHEAT;return renderCity()}if(b.id==='cityZoom'){CZOOM=!CZOOM;return renderCity()}if(b.id==='city3d'){v3SetMode(V3MODE==='3d'?'2d':'3d');SX.click();return renderCity()}
    if(b.dataset.cup&&CSEL)return cityUpgrade(CSEL[0],CSEL[1]);if(b.dataset.cdel&&CSEL)return cityDemolish(CSEL[0],CSEL[1])}
  const tl=ev.target.closest('.tl');if(!tl)return;cityTileClick(+tl.dataset.c,+tl.dataset.r)});
$('cityMap').addEventListener('pointerover',ev=>{const tl=ev.target.closest('.tl');document.querySelectorAll('#cityMap .tl.hv').forEach(e=>e.classList.remove('hv','ok','no'));if(!tl||CTOOL==='inspect')return;
  const c=+tl.dataset.c,r=+tl.dataset.r,ok=CTOOL==='bulldoze'?!!cTile(c,r):!cityCanPlace(CTOOL,c,r);tl.classList.add('hv',ok?'ok':'no')});
$('ltabs').addEventListener('click',ev=>{if(ev.target.closest('[data-tab="city"]')){renderCity();showCSub(CSUB)}});
setInterval(()=>{if(SCR==='lobby'&&LTAB==='city'){const p=cityPool(),b=$('cityClaimB');if(b){b.textContent=`세금 징수 +${fmt(p.f)}🪙${p.ch?` · +${p.ch}칩`:''}`;b.disabled=p.f<1&&p.ch<1;b.classList.toggle('sec',b.disabled)}}cityDot()},10000);



// ================= v7 · 군대 · 전쟁 · 약탈 · 땅따먹기 =================
const UNITS={g:{n:'칩 경비병',ic:'🛡️',atk:4,def:6,hp:30,cost:30,slot:1,d:'튼튼한 방어형 · 피해를 줄여 줘요'},s:{n:'딜러 저격수',ic:'🎯',atk:9,def:2,hp:18,cost:55,slot:1,d:'공격형 · 카드를 날려 큰 피해'},
  t:{n:'룰렛 전차',ic:'🛞',atk:14,def:12,hp:70,cost:160,slot:3,need:{bar:2},d:'공방 겸비 · 병영 2개 필요'},a:{n:'잭팟 비행선',ic:'🎈',atk:30,def:6,hp:50,cost:380,slot:5,need:{land:1},d:'최강 화력 · 잭팟 타워 필요'}};
const UK=Object.keys(UNITS),WC=13,WR=9,CAP=58,GANG=[{n:'레드 다이스 패밀리',col:'#ff4d5e',hq:29,rad:1},{n:'블랙잭 카르텔',col:'#6fb4ff',hq:87,rad:1},{n:'골든 룰렛 신디케이트',col:'#ffd23f',hq:81,rad:1},{n:'네온 슬롯 크루',col:'#b98bff',hq:12,rad:2},{n:'하이롤러 연합',col:'#ff8a3d',hq:104,rad:2},{n:'포커페이스 마피아',col:'#c8d0e0',hq:116,rad:2}];
const wxy=i=>[i%WC,Math.floor(i/WC)],wd=i=>{const[c,r]=wxy(i);return Math.max(Math.abs(c-6),Math.abs(r-4))};
const wGangOf=i=>{const[c,r]=wxy(i);for(let g=0;g<GANG.length;g++){const[hc,hr]=wxy(GANG[g].hq);if(Math.max(Math.abs(c-hc),Math.abs(r-hr))<=GANG[g].rad)return g}return -1};
const wOwner=i=>P.war.own.includes(i)?'me':wGangOf(i)>=0?'g'+wGangOf(i):'n',wIsHQ=i=>GANG.some(g=>g.hq===i);
function wDef(i){const d=wd(i),g=wGangOf(i);let v=80*Math.pow(1.7,d-1)*(g>=0?1.6:1)*(wIsHQ(i)?3:1);if(g>=0&&P.war.hq.includes(g))v*=.6;return Math.round(v)}
function wLoot(i,plunder){const d=wd(i),g=wGangOf(i),hq=wIsHQ(i);let f=100*Math.pow(1.55,d-1)*(g>=0?1.5:1)*(hq?4:1),ch=g>=0?15*d*(hq?5:1):0;if(plunder){f*=.35;ch*=.35}return{f:Math.round(f),ch:Math.round(ch)}}
const wTaxOf=i=>i===CAP?0:Math.round(6*wd(i)*(wGangOf(i)>=0?1.5:1));
function warTax(){return P.war?P.war.own.reduce((a,i)=>a+wTaxOf(i),0):0}
const warMedals=()=>P.war?P.war.hq.length:0;
const wAdj=i=>{const[c,r]=wxy(i);return[[1,0],[-1,0],[0,1],[0,-1]].some(([dc,dr])=>{const cc=c+dc,rr=r+dr;return cc>=0&&rr>=0&&cc<WC&&rr<WR&&P.war.own.includes(rr*WC+cc)})};
function armyCap(){return citySim().T.filter(t=>t.ty==='barracks'&&t.on).length*25}
const barN=()=>citySim().T.filter(t=>t.ty==='barracks'&&t.on).length;
const armyUsed=()=>UK.reduce((a,k)=>a+P.war.army[k]*UNITS[k].slot,0);
const armyBonus=()=>1+power()/20000+.05*warMedals()+rsv('crit')/100;
function armyStats(){const A=P.war.army;let atk=0,hp=0,def=0,n=0;for(const k of UK){const u=UNITS[k],c=A[k];atk+=u.atk*c;hp+=u.hp*c;def+=u.def*c;n+=c}atk*=armyBonus();return{atk,hp,mit:n?Math.min(.5,def/n/40):0,n}}
function unitOk(k){const nd=UNITS[k].need;if(!nd)return'';if(nd.bar&&barN()<nd.bar)return`병영 ${nd.bar}개 필요`;if(nd.land&&!P.city.g.includes('L'))return'잭팟 타워 필요';return''}
function train(k,n){const u=UNITS[k],why=unitOk(k);if(why)return toast(why);const cap=armyCap();if(!cap)return toast('먼저 도시에 🏰 병영을 지으세요');
  n=Math.min(n,Math.floor((cap-armyUsed())/u.slot),Math.floor(P.city.funds/u.cost));if(n<1)return toast(armyUsed()+u.slot>cap?'병력 한도가 가득 찼어요 · 병영을 더 지으세요':`도시 자금이 ${fmt(u.cost-P.city.funds)} 부족해요`);
  P.city.funds-=u.cost*n;P.war.army[k]+=n;SX.equip();toast(`${u.n} ${n}명 훈련 완료`);saveMeta();renderArmy();efx(`[data-unit="${k}"]`,`+${n}`,'#bff5d8')}
// ---- 전투 시뮬레이션 ----
function simBattle(D,rnd=Math.random){const me=armyStats();let myHp=me.hp,enHp=D*2.5;const enAtk=D*.35,rounds=[];
  for(let r=0;r<6&&myHp>0&&enHp>0;r++){const dm=me.atk*(0.85+rnd()*.3),de=enAtk*(0.85+rnd()*.3)*(1-me.mit);enHp=Math.max(0,enHp-dm);myHp=Math.max(0,myHp-de);rounds.push({dm,de,myHp,enHp})}
  const win=enHp<=0||(myHp>0&&enHp/(D*2.5)<.15&&myHp/me.hp>.3);return{win,rounds,myHp0:me.hp,enHp0:D*2.5,lossR:me.hp?1-myHp/me.hp:1}}
function winChance(D){if(!armyStats().n)return 0;let w=0;for(let i=0;i<120;i++)if(simBattle(D).win)w++;return Math.round(w/120*100)}
function applyLosses(r){const A=P.war.army,lost={};for(const k of UK){const l=Math.min(A[k],Math.round(A[k]*r*(k==='g'?1.15:k==='a'?.8:1)));A[k]-=l;if(l)lost[k]=l}return lost}
const lostTxt=l=>Object.keys(l).map(k=>`${UNITS[k].ic}${l[k]}`).join(' ')||'없음';
function wLog(s){P.war.log=[`${new Date().toTimeString().slice(0,5)} ${s}`,...P.war.log].slice(0,12)}
let WSEL=null,WBUSY=false;const warD=$('warD');
function attack(i,plunder){if(WBUSY)return;const own=wOwner(i);if(own==='me')return;if(!wAdj(i))return toast('내 영토와 붙어 있는 칸만 공격할 수 있어요');if(plunder&&own==='n')return toast('약탈은 갱단 영토에서만 할 수 있어요');
  if(plunder&&(P.war.cd[i]||0)>Date.now())return toast(`약탈 쿨다운 ${Math.ceil((P.war.cd[i]-Date.now())/6e4)}분 남음`);const st=armyStats();if(!st.n)return toast('출전할 병력이 없어요 · 군대 탭에서 훈련하세요');
  const D=Math.round(wDef(i)*(plunder?.7:1)),res=simBattle(D);WBUSY=true;openBattle(i,D,res,plunder)}
function openBattle(i,D,res,plunder){const g=wGangOf(i),foe=g>=0?GANG[g].n+(wIsHQ(i)?' 본부':''):'무법자 무리';
  $('wbT').textContent=plunder?'약탈 작전':'점령 작전';$('wbFoe').textContent=foe;$('wbRes').innerHTML='';$('wbLog').innerHTML='';$('wbX').disabled=true;
  const set=(id,v,max)=>{$(id).style.width=Math.max(0,v/max*100)+'%'};set('wbMe',res.myHp0,res.myHp0);set('wbEn',res.enHp0,res.enHp0);warD.showModal();SX.alarm();
  let k=0;const step=()=>{const r=res.rounds[k];if(!r)return finish();set('wbMe',r.myHp,res.myHp0);set('wbEn',r.enHp,res.enHp0);SX.boom(false);
    $('wbLog').insertAdjacentHTML('beforeend',`<li>${k+1}라운드 · 공격 <b>${fmt(r.dm)}</b> · 피해 <b>${fmt(r.de)}</b></li>`);const ar=$('warD').querySelector('.wbarena');ar.classList.remove('hit');void ar.offsetWidth;ar.classList.add('hit');k++;setTimeout(step,650)};
  const finish=()=>{const lost=applyLosses(res.win?res.lossR*.6:Math.min(1,res.lossR*.8+.15));let html='';
    if(res.win){const L=wLoot(i,plunder);P.city.funds+=L.f;const ch=L.ch?gainChips(L.ch,true):0;
      if(plunder){P.war.cd[i]=Date.now()+36e5;wLog(`약탈 성공 · ${foe} · +${fmt(L.f)}🪙${ch?` +${ch}칩`:''}`)}
      else{const before=citySim().income;P.war.own.push(i);CVER++;wLog(`점령 성공 · ${foe} 영토 · +${fmt(L.f)}🪙`);if(wIsHQ(i)&&!P.war.hq.includes(g)){P.war.hq.push(g);wLog(`${GANG[g].n} 본부 함락! 정복 훈장 획득`);setTimeout(()=>{stamp('HQ DOWN!','mega');toast(`정복 훈장 획득 · 모든 타워 공격력 +5%`)},400)}}
      html=`<div class="wbv win">VICTORY</div><p>${plunder?'약탈 전리품':'점령 전리품'} <b>+${fmt(L.f)}🪙</b>${ch?` · 골드 칩 <b>+${fmt(ch)}</b>`:''}${plunder?'':` · 영토 세금 <b>+${wTaxOf(i)}🪙/h</b>`}</p>`;SX.victory();coinRainUI()}
    else{wLog(`${plunder?'약탈':'점령'} 실패 · ${foe}`);html=`<div class="wbv lose">DEFEAT</div><p>적 방어력 ${fmt(D)} · 병력을 더 키우거나 전차·비행선을 섞어 보세요</p>`;SX.defeat()}
    html+=`<p class="note2">잃은 병력: ${lostTxt(lost)}</p>`;$('wbRes').innerHTML=html;$('wbX').disabled=false;WBUSY=false;saveMeta();renderWar();renderArmy();metaSoon()};
  setTimeout(step,500)}
function coinRainUI(){const box=$('warD').querySelector('.wbarena');for(let n=0;n<18;n++){const c=document.createElement('i');c.className='wcoin';c.style.left=Math.random()*100+'%';c.style.animationDelay=Math.random()*.6+'s';box.appendChild(c);setTimeout(()=>c.remove(),2200)}}
// ---- 갱단 반격 ----
function counterAttack(){const W=P.war,now=Date.now();if(now<W.shield||now-W.lastCA<6*36e5||W.own.length<2)return;W.lastCA=now;if(Math.random()<.5){saveSoon();return}
  const border=W.own.filter(i=>i!==CAP&&GANG.some((_,g)=>!W.hq.includes(g)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dc,dr])=>{const[c,r]=wxy(i),cc=c+dc,rr=r+dr;return cc>=0&&rr>=0&&cc<WC&&rr<WR&&wGangOf(rr*WC+cc)===g&&!W.own.includes(rr*WC+cc)})));
  if(!border.length){saveSoon();return}const i=border[Math.floor(Math.random()*border.length)],D=Math.round(wDef(i)*.8),r=simBattle(D),lost=applyLosses(r.win?r.lossR*.4:r.lossR*.6);
  if(r.win){const f=Math.round(wLoot(i).f*.2);P.city.funds+=f;wLog(`방어 성공 · 갱단 반격을 막고 +${fmt(f)}🪙 (잃은 병력 ${lostTxt(lost)})`);setTimeout(()=>toast(`갱단 반격을 막아냈어요! +${fmt(f)}🪙`),1800)}
  else{W.own=W.own.filter(x=>x!==i);W.shield=now+8*36e5;CVER++;wLog(`방어 실패 · 영토 1칸을 빼앗김 · 8시간 보호막 (잃은 병력 ${lostTxt(lost)})`);setTimeout(()=>{toast('갱단 반격으로 영토 1칸을 잃었어요 · 8시간 보호막');SX.alarm()},1800)}
  saveMeta()}
// ---- 그리기 ----
let CSUB='city';
function renderArmy(){const el=$('armyV');if(!el)return;const st=armyStats(),cap=armyCap(),used=armyUsed();
  el.innerHTML=`<div class="esum wsum"><div class="kp"><small>도시 자금</small><b class="cf">${fmt(P.city.funds)} 🪙</b></div><div class="kp"><small>병력 한도</small><b>${used}<span>/${cap}</span></b><small>병영 ${barN()}개 × 25</small></div>
    <div class="kp"><small>총 공격력</small><b>${fmt(st.atk)}</b><small>보너스 ×${armyBonus().toFixed(2)} (영지·훈장·연구)</small></div><div class="kp"><small>총 체력 · 피해 감소</small><b>${fmt(st.hp)}</b><small>방어로 피해 -${Math.round(st.mit*100)}%</small></div></div>
    ${cap?'':'<p class="wwarn">🏰 병영이 없어요. 도시 탭에서 병영(500🪙, 인구 50)을 짓고 도로에 연결하세요.</p>'}
    <div class="ugrid">${UK.map(k=>{const u=UNITS[k],why=unitOk(k),c=P.war.army[k];return`<div class="ucard${why?' lock':''}" data-unit="${k}"><div class="eh"><span class="ei">${u.ic}</span><b>${u.n}</b><span class="elv">${c}명</span></div><p class="note2">${u.d}</p>
      <div class="ust"><span>공격 <b>${u.atk}</b></span><span>방어 <b>${u.def}</b></span><span>체력 <b>${u.hp}</b></span><span>칸 <b>${u.slot}</b></span></div>
      <div class="ubtn">${[1,5,10].map(n=>`<button class="btn2 ${why||!cap?'sec':''}" data-train="${k}" data-n="${n}" ${why||!cap?'disabled':''}>+${n} · ${fmt(u.cost*n)}🪙</button>`).join('')}</div>${why?`<small class="ulock">🔒 ${why}</small>`:''}</div>`}).join('')}</div>
    <div class="wlog"><b>전투 기록</b>${P.war.log.length?`<ul>${P.war.log.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:'<p class="note2">아직 전투 기록이 없어요.</p>'}</div>`}
function renderWar(){const el=$('warV');if(!el)return;const W=P.war,own=W.own.length;let cells='';
  for(let i=0;i<WC*WR;i++){const[c,r]=wxy(i),o=wOwner(i),g=wGangOf(i),hq=wIsHQ(i),adj=o!=='me'&&wAdj(i),sel=WSEL===i,x=c*100+50,y=r*80+40,cd=(W.cd[i]||0)>Date.now();
    const col=o==='me'?'#5fd39a':g>=0?GANG[g].col:'#7a6a7a',fall=g>=0&&W.hq.includes(g);
    cells+=`<g class="wt ${o==='me'?'mine':o==='n'?'neu':'gang'}${adj?' adj':''}${sel?' sel':''}" data-w="${i}" style="--wc:${col}"><rect x="${x-46}" y="${y-36}" width="92" height="72" rx="12"/>
      <text class="wi" x="${x}" y="${y-4}">${i===CAP?'🏙️':hq?(fall?'🏳️':'🏴'):o==='me'?'🚩':g>=0?'💀':'🌵'}</text><text class="wn" x="${x}" y="${y+24}">${i===CAP?'수도':o==='me'?`+${wTaxOf(i)}/h`:`방어 ${fmt(wDef(i))}`}</text>${cd?`<text class="wcd" x="${x+34}" y="${y-20}">⏳</text>`:''}</g>`}
  let info='';if(WSEL!=null){const i=WSEL,o=wOwner(i),g=wGangOf(i),D=wDef(i),L=wLoot(i),PL=wLoot(i,true),adj=wAdj(i),wc=o==='me'?0:winChance(D),wp=o!=='me'&&g>=0?winChance(Math.round(D*.7)):0,cd=(W.cd[i]||0)>Date.now();
    info=`<b>${i===CAP?'🏙️ 잭팟 시티 수도':o==='me'?'🚩 내 영토':g>=0?`${wIsHQ(i)?'🏴 ':''}${GANG[g].n}${wIsHQ(i)?' 본부':' 구역'}`:'🌵 무법 지대'}</b>
      ${o==='me'?`<p class="note2">${i===CAP?'모든 군대의 출발점이에요.':`영토 세금 +${wTaxOf(i)}🪙/h가 시티 세금에 합산돼요.`}</p>`:
      `<div class="ust"><span>방어력 <b>${fmt(D)}</b></span><span>거리 <b>${wd(i)}</b></span><span>세금 <b>+${wTaxOf(i)}/h</b></span></div>
      <p class="note2">점령 전리품 ${fmt(L.f)}🪙${L.ch?` · ${L.ch}칩`:''}${wIsHQ(i)&&!W.hq.includes(g)?' · <b>정복 훈장 (타워 공격력 +5%)</b>':''}</p>
      ${adj?`<div class="wch"><span>점령 승률 <b class="${wc>=60?'ok':wc>=30?'mid':'no'}">${wc}%</b></span>${g>=0?`<span>약탈 승률 <b class="${wp>=60?'ok':wp>=30?'mid':'no'}">${wp}%</b></span>`:''}</div>
        <button class="btn2" data-atk="${i}">⚔️ 점령 공격</button>${g>=0?`<button class="btn2 sec" data-plu="${i}" ${cd?'disabled':''}>💰 약탈 (전리품 ${fmt(PL.f)}🪙${PL.ch?` · ${PL.ch}칩`:''})${cd?` · ${Math.ceil((W.cd[i]-Date.now())/6e4)}분 후`:''}</button>`:''}`
      :'<p class="wwarn">내 영토와 붙어 있지 않아요 · 가까운 칸부터 점령하세요</p>'}`}`}
  else info='<b>영토를 눌러 보세요</b><p class="note2">초록 테두리가 깜빡이는 칸이 지금 공격할 수 있는 칸이에요. 갱단 본부(🏴)를 함락하면 정복 훈장으로 디펜스 타워 공격력이 영구히 올라요.</p>';
  el.innerHTML=`<div class="esum wsum"><div class="kp"><small>영토</small><b>${own}<span>/${WC*WR}</span></b><small>영토 세금 +${warTax()}🪙/h</small></div><div class="kp"><small>정복 훈장</small><b>${warMedals()}<span>/${GANG.length}</span></b><small>타워 공격력 +${warMedals()*5}%</small></div>
    <div class="kp"><small>출전 공격력</small><b>${fmt(armyStats().atk)}</b><small>병력 ${armyStats().n}명</small></div><div class="kp"><small>보호막</small><b>${W.shield>Date.now()?Math.ceil((W.shield-Date.now())/36e5)+'시간':'없음'}</b><small>반격에 지면 8시간</small></div></div>
    <div class="cgrid"><div class="wmap">${v3On()?'<div id="w3host" class="w3"></div>':`<svg viewBox="0 0 ${WC*100} ${WR*80}" role="img" aria-label="월드맵">${cells}</svg>`}<div class="wleg">${GANG.map(g=>`<span style="--wc:${g.col}">${g.n}</span>`).join('')}<span style="--wc:#5fd39a">내 영토</span><span style="--wc:#7a6a7a">무법 지대</span>${v3Btn(1)}</div></div>
    <div class="cside"><div class="cinfo">${info}</div></div></div>`;if(v3On())v3MountWar()}
function showCSub(t){CSUB=t;for(const b of $('csub').children)b.classList.toggle('on',b.dataset.csub===t);$('cityV').hidden=t!=='city';$('armyV').hidden=t!=='army';$('warV').hidden=t!=='war';if(t==='city')renderCity();if(t==='army')renderArmy();if(t==='war'){counterAttack();renderWar()}}
$('csub').addEventListener('click',ev=>{const b=ev.target.closest('[data-csub]');if(b){SX.click();showCSub(b.dataset.csub)}});
$('armyV').addEventListener('click',ev=>{const b=ev.target.closest('[data-train]');if(b)train(b.dataset.train,+b.dataset.n)});
$('warV').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b){if(b.dataset.v3){v3SetMode(V3MODE==='3d'?'2d':'3d');SX.click();return renderWar()}if(b.dataset.atk)return attack(+b.dataset.atk,false);if(b.dataset.plu)return attack(+b.dataset.plu,true)}
  const w=ev.target.closest('.wt');if(w){WSEL=+w.dataset.w;SX.click();renderWar()}});
$('wbX').onclick=()=>{if(!WBUSY)warD.close()};warD.addEventListener('cancel',ev=>{if(WBUSY)ev.preventDefault()});


// ================= v8 · 3D 잭팟 시티 · 3D 월드맵 =================
let V3MODE=(()=>{try{return localStorage.getItem('jpd3-view')||'3d'}catch(e){return'3d'}})();
const V3={ok:null,R:null,cv:null,cur:null,raf:0,last:0,ptr:new Map(),down:null,moved:false,pinch:0};
// 저사양 자동 감지: 3D 렌더가 1초 평균 30fps 미만으로 3초 연속 떨어지면 2D로 자동 전환 (세션 1회)
const V3FPS={st:0,n:0,low:0,done:false};
function v3Init(){if(V3.ok!==null)return V3.ok;
  try{const cv=document.createElement('canvas');cv.className='v3cv';cv.setAttribute('aria-label','3D 지도 · 드래그로 회전, 휠로 확대');
    const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
    V3.R=R;V3.cv=cv;V3.ok=true;v3Input()}catch(e){V3.ok=false}return V3.ok}
function v3On(){return!!window.__v3ready&&V3MODE==='3d'&&v3Init()}
function v3Btn(war){if(!window.__v3ready||V3.ok===false)return'';const on=V3MODE==='3d';return war?`<button class="btn2 sec v3t" data-v3="1">${on?'🗺️ 2D 지도':'🧊 3D 지도'}</button>`:`<button class="ctool" id="city3d" title="3D/2D 지도 전환"><span>${on?'🗺️':'🧊'}</span><b>${on?'2D 보기':'3D 보기'}</b><small>시점</small></button>`}
function v3SetMode(m){V3MODE=m;try{localStorage.setItem('jpd3-view',m)}catch(e){}}
function v3Mount(sc,host){if(!host)return;if(V3.cv.parentElement!==host){host.appendChild(V3.cv);if(sc.lab)host.appendChild(sc.lab)}if(sc.ctl&&sc.ctl.parentElement!==host)host.appendChild(sc.ctl);if(V3.cur!==sc){V3.cur=sc;sc.sz=''}v3Kick()}
function v3Kick(){if(!V3.raf){V3.last=0;V3FPS.st=0;V3FPS.n=0;V3.raf=requestAnimationFrame(v3Loop)}}
function v3AutoDown(){V3FPS.done=true;V3FPS.low=0;V3.raf=0;V3MODE='2d';
  try{toast('기기 성능에 맞춰 2D 모드로 전환했어요')}catch(e){}
  try{if(SCR==='lobby'&&LTAB==='city'){if(CSUB==='war')renderWar();else if(CSUB==='city')renderCity()}}catch(e){}}
function v3Loop(now){V3.raf=0;const sc=V3.cur;if(!sc||!V3.cv.isConnected||!V3.cv.offsetParent||SCR!=='lobby')return;
  const gap=V3.last?(now-V3.last)/1000:.016,dt=Math.min(.05,gap);V3.last=now;
  if(gap>.5){V3FPS.st=0;V3FPS.n=0}
  else if(!V3FPS.done){if(!V3FPS.st)V3FPS.st=now;V3FPS.n++;
    if(now-V3FPS.st>=1000){const fps=V3FPS.n*1000/(now-V3FPS.st);V3FPS.st=now;V3FPS.n=0;V3FPS.low=fps<30?V3FPS.low+1:0;
      if(V3FPS.low>=3){v3AutoDown();return}}}
  const R=V3.R,host=V3.cv.parentElement,w=host.clientWidth,h=Math.round(sc.hFor(w)),pr=GFX==='high'?Math.min(2,devicePixelRatio||1):1,key=w+'x'+h+'@'+pr;
  if(w>0&&sc.sz!==key){sc.sz=key;R.setPixelRatio(pr);R.setSize(w,h);sc.cam.aspect=w/h;sc.cam.updateProjectionMatrix();if(sc.comp){sc.comp.setPixelRatio(pr);sc.comp.setSize(w,h)}}
  sc.update(dt,now/1000);sc.sun.castShadow=GFX==='high';
  if(GFX==='high'&&sc.comp)sc.comp.render();else R.render(sc.scene,sc.cam);
  V3.raf=requestAnimationFrame(v3Loop)}
setInterval(()=>{if(V3.ok&&V3.cur&&SCR==='lobby'&&V3.cv.isConnected&&V3.cv.offsetParent)v3Kick()},600);
function v3Ndc(ev){const b=V3.cv.getBoundingClientRect();return new THREE.Vector2((ev.clientX-b.left)/b.width*2-1,-(ev.clientY-b.top)/b.height*2+1)}
function v3Input(){const cv=V3.cv;
  cv.addEventListener('pointerdown',ev=>{V3.ptr.set(ev.pointerId,[ev.clientX,ev.clientY]);if(V3.ptr.size===1){V3.down=[ev.clientX,ev.clientY,ev.pointerType];V3.moved=false;V3.mode=ev.button===2||ev.shiftKey||ev.altKey?'rot':'pan'}
    if(V3.ptr.size===2){const[a,b]=[...V3.ptr.values()];V3.pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);V3.ang=Math.atan2(b[1]-a[1],b[0]-a[0]);V3.moved=true}
    if(ev.pointerType==='mouse')try{cv.setPointerCapture(ev.pointerId)}catch(e){}});
  cv.addEventListener('pointermove',ev=>{const sc=V3.cur;if(!sc)return;const p=V3.ptr.get(ev.pointerId);
    if(V3.ptr.size===2&&p){V3.ptr.set(ev.pointerId,[ev.clientX,ev.clientY]);const[a,b]=[...V3.ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);if(V3.pinch)sc.zoom(V3.pinch/d);let da=an-(V3.ang||an);if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;sc.yaw-=da;V3.pinch=d;V3.ang=an;return}
    if(p&&V3.down){const dx=ev.clientX-p[0],dy=ev.clientY-p[1];if(!V3.moved&&Math.hypot(ev.clientX-V3.down[0],ev.clientY-V3.down[1])>6)V3.moved=true;
      if(V3.moved){if(V3.mode==='rot')sc.rot(dx,dy);else sc.pan(dx,dy);cv.classList.add('drag')}V3.ptr.set(ev.pointerId,[ev.clientX,ev.clientY]);return}
    if(ev.pointerType==='mouse')sc.hover(v3Ndc(ev))});
  const up=ev=>{const had=V3.ptr.has(ev.pointerId);V3.ptr.delete(ev.pointerId);cv.classList.remove('drag');if(!had)return;
    if(ev.type==='pointerup'&&V3.ptr.size===0&&!V3.moved&&V3.cur)V3.cur.click(v3Ndc(ev));if(V3.ptr.size===0){V3.down=null;V3.pinch=0}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse'&&V3.cur)V3.cur.hover(null)});
  cv.addEventListener('contextmenu',ev=>ev.preventDefault());cv.addEventListener('wheel',ev=>{if(!V3.cur)return;ev.preventDefault();V3.cur.zoom(ev.deltaY>0?1.1:1/1.1)},{passive:false})}
// ---- 공용 재료 ----
const V3G={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,14),cone4:new THREE.ConeGeometry(.5,1,4),ico:new THREE.IcosahedronGeometry(.5,0),sph:new THREE.SphereGeometry(.5,12,10),plane:new THREE.PlaneGeometry(1,1)};
const V3M={},v3m=(k,f)=>V3M[k]||(V3M[k]=f());
const vm=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.1},o));
function v3WinTex(rows,cols,col,seed){const c=document.createElement('canvas');c.width=cols*16;c.height=rows*16;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);let s=seed;
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){s=(s*9301+49297)%233280;if(s/233280<.68){x.fillStyle=col;x.globalAlpha=.55+(s%100)/220;x.fillRect(k*16+4,r*16+4,8,9)}}x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return t}
function v3WallMat(key,base,rows,cols,col,seed){return v3m('w'+key,()=>{const t=v3WinTex(rows,cols,col,seed);const side=vm(base,{emissive:0xffffff,emissiveMap:t,emissiveIntensity:1.1,roughness:.55}),top=vm(new THREE.Color(base).multiplyScalar(.75));return[side,side,top,top,side,side]})}
function v3TextTex(txt,fg,bg,w=256,h=96,font='900 64px "Black Han Sans",sans-serif'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillStyle=fg;x.shadowColor=fg;x.shadowBlur=14;x.fillText(txt,w/2,h/2+4);return new THREE.CanvasTexture(c)}
const vmesh=(g,m,sx,sy,sz,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o};
const vbox=(m,w,h,d,x=0,y=0,z=0)=>vmesh(V3G.box,m,w,h,d,x,y+h/2,z);
function v3Base(bg,fogN,fogF){const scene=new THREE.Scene();scene.background=new THREE.Color(bg);scene.fog=new THREE.Fog(bg,fogN,fogF);
  scene.add(new THREE.HemisphereLight(0xb8a8ff,0x1a0c10,.55));const sun=new THREE.DirectionalLight(0xffe6c0,.8);sun.position.set(-6,12,7);sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:70});sun.position.set(-12,24,14);sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;scene.add(sun);const rim=new THREE.DirectionalLight(0xff5fa8,.35);rim.position.set(7,5,-8);scene.add(rim);
  const cam=new THREE.PerspectiveCamera(38,1.4,.1,260);const sc={scene,cam,sun,comp:null,sz:'',yaw:.78,pitch:.95,dist:15,tgt:new THREE.Vector3(),ray:new THREE.Raycaster(),anim:[],minD:6,maxD:24,bx:6,bz:6,curD:15};
  sc.rot=(dx,dy)=>{sc.yaw-=dx*.008;sc.pitch=Math.max(.45,Math.min(1.4,sc.pitch+dy*.006))};
  sc.pan=(dx,dy)=>{const k=sc.curD/Math.max(200,V3.cv.clientHeight)*1.15,cy=Math.cos(sc.yaw),sy=Math.sin(sc.yaw);sc.tgt.x+=(-cy*dx-sy*dy)*k;sc.tgt.z+=(sy*dx-cy*dy)*k;sc.tgt.x=Math.max(-sc.bx,Math.min(sc.bx,sc.tgt.x));sc.tgt.z=Math.max(-sc.bz,Math.min(sc.bz,sc.tgt.z))};
  sc.zoom=f=>{sc.dist=Math.max(sc.minD,Math.min(sc.maxD,sc.dist*f))};
  sc.ctl=document.createElement('div');sc.ctl.className='v3ctl';sc.ctl.innerHTML='<button type="button" data-v3c="l" aria-label="왼쪽 회전">⟲</button><button type="button" data-v3c="r" aria-label="오른쪽 회전">⟳</button><button type="button" data-v3c="i" aria-label="확대">＋</button><button type="button" data-v3c="o" aria-label="축소">－</button><button type="button" data-v3c="h" aria-label="처음 시점">⌂</button>';
  sc.ctl.addEventListener('click',ev=>{const b=ev.target.closest('[data-v3c]');if(!b)return;ev.stopPropagation();const k=b.dataset.v3c;SX.click();if(k==='l')sc.yaw+=Math.PI/4;else if(k==='r')sc.yaw-=Math.PI/4;else if(k==='i')sc.zoom(1/1.3);else if(k==='o')sc.zoom(1.3);else if(sc.home)sc.home()});
  try{if(THREE.EffectComposer&&THREE.UnrealBloomPass){const c=new THREE.EffectComposer(V3.R);c.addPass(new THREE.RenderPass(scene,cam));c.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(512,512),.75,.45,.8));sc.comp=c}}catch(e){sc.comp=null}
  sc.fitA=1.3;sc.place=()=>{const D=sc.curD=sc.dist*Math.max(1,sc.fitA/Math.max(.3,cam.aspect)),cp=Math.cos(sc.pitch);cam.position.set(sc.tgt.x+Math.sin(sc.yaw)*cp*D,sc.tgt.y+Math.sin(sc.pitch)*D,sc.tgt.z+Math.cos(sc.yaw)*cp*D);cam.lookAt(sc.tgt)};
  sc.pick=(ndc,list)=>{const h=sc.pickHit(ndc,list);return h?h.object:null};sc.pickHit=(ndc,list)=>{if(!ndc)return null;sc.ray.setFromCamera(ndc,cam);return sc.ray.intersectObjects(list,false)[0]||null};
  sc.tick=(dt,t)=>{for(let i=sc.anim.length-1;i>=0;i--)if(sc.anim[i](dt,t)===false)sc.anim.splice(i,1)};return sc}
const easeBack=k=>{const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
function v3Burst(sc,x,y,z,col,n=14){const m=new THREE.MeshBasicMaterial({color:col,transparent:true}),g=new THREE.Group();sc.scene.add(g);const ps=[];
  for(let i=0;i<n;i++){const p=new THREE.Mesh(V3G.box,m);p.scale.setScalar(.07+Math.random()*.06);p.position.set(x,y,z);p.userData.v=new THREE.Vector3((Math.random()-.5)*3,2+Math.random()*3,(Math.random()-.5)*3);g.add(p);ps.push(p)}
  let life=0;sc.anim.push(dt=>{life+=dt;for(const p of ps){p.userData.v.y-=9*dt;p.position.addScaledVector(p.userData.v,dt);p.rotation.x+=dt*6}m.opacity=Math.max(0,1-life/1.1);if(life>1.1){sc.scene.remove(g);m.dispose();return false}})}

// ================= 3D 시티 =================
let C3=null;
const CPOS=(c,r)=>[c-(CN-1)/2,(r-(CN-1)/2)];
function c3Make(){const sc=v3Base(0x0b0614,16,34);sc.dist=14.5;sc.hFor=w=>w<600?Math.max(380,w*1.1):Math.max(320,Math.min(680,w*.74));sc.home=()=>{sc.tgt.set(0,0,0);sc.yaw=.78;sc.pitch=.95;sc.dist=c3D(P.city.ring)};
  const {scene}=sc;sc.tiles=[];sc.bld=new Map();sc.cars=[];sc.hv=null;sc.prev=null;sc.sig='';sc.zoomBase=14.5;
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,160),vm(0x0a0710,{roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.2;ground.receiveShadow=true;scene.add(ground);
  const gl=new THREE.GridHelper(160,160,0x3a1f4a,0x1a0f22);gl.position.y=-.19;scene.add(gl);
  // 원경 스카이라인
  const sky=new THREE.Group();for(let i=0;i<90;i++){const a=i/90*Math.PI*2+Math.random()*.05,rad=CN*.75+2+Math.random()*9,h=2+Math.random()*9,w=1+Math.random()*2;
    const m=v3WallMat('sky'+(i%4),[0x1a1030,0x101a30,0x2a1020,0x181818][i%4],8,4,['#ffcf6a','#6fe7ff','#ff6fd8','#ffe39a'][i%4],i*31);sky.add(vbox(m,w,h,w,Math.cos(a)*rad,-.2,Math.sin(a)*rad))}scene.add(sky);
  // 타일
  const tm=new THREE.InstancedMesh(V3G.box,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.92}),CN*CN);tm.receiveShadow=true;sc.tileIM=tm;sc.tiles=[tm];sc.tmp=new THREE.Object3D();
  for(let i=0;i<CN*CN;i++){tm.setMatrixAt(i,new THREE.Matrix4());tm.setColorAt(i,new THREE.Color(0x120a16))}scene.add(tm);
  sc.selM=new THREE.Mesh(new THREE.BoxGeometry(1.02,.06,1.02),new THREE.MeshBasicMaterial({color:0xfff6c4,transparent:true,opacity:.55}));sc.selM.visible=false;scene.add(sc.selM);
  sc.hvM=new THREE.Mesh(new THREE.BoxGeometry(.98,.05,.98),new THREE.MeshBasicMaterial({color:0x5fd39a,transparent:true,opacity:.55}));sc.hvM.visible=false;scene.add(sc.hvM);
  sc.ghost=null;sc.ghostK='';
  const cr=h=>h&&h.instanceId!=null?[h.instanceId%CN,Math.floor(h.instanceId/CN)]:null;
  sc.hover=ndc=>{const t=cr(sc.pickHit(ndc,sc.tiles));sc.hv=t;V3.cv.style.cursor=t?'pointer':'grab'};
  sc.click=ndc=>{const t=cr(sc.pickHit(ndc,sc.tiles));if(t)cityTileClick(t[0],t[1])};
  sc.update=(dt,t)=>{c3Sync(sc);sc.scene.fog.near=sc.curD*.9;sc.scene.fog.far=sc.curD*2.6;sc.place();sc.tick(dt,t);c3Hover(sc);c3Cars(sc,dt)};
  return sc}
const C3COL={};const c3c=(k,f)=>C3COL[k]||(C3COL[k]=f());
function c3TileCol(t,open){if(!open)return c3c('lk',()=>new THREE.Color(0x150c1a));if(t.ty==='road')return c3c('rd',()=>new THREE.Color(0x2a2630));
  if(CHEAT&&t.ty==='house'){const b=Math.round(t.hap/10);return c3c('h'+b,()=>new THREE.Color().setHSL(b/10*.33,.75,.4))}return(t.c+t.r)%2?c3c('g1',()=>new THREE.Color(0x163a2c)):c3c('g2',()=>new THREE.Color(0x1d4a37))}
const c3D=ring=>4+ring*1.05;
function c3Build(sc,t){const g=new THREE.Group(),k=t.ty,v=t.v,seed=t.c*7+t.r,A=fn=>sc.anim.push((dt,tt)=>g.parent?fn(dt,tt):false);let top=.6;
  const M2={red:v3m('mred',()=>vm(0xd7263d,{roughness:.4})),dred:v3m('mdred',()=>vm(0x7a2a3a)),gold:v3m('mgold',()=>vm(0xe9b949,{metalness:.8,roughness:.3})),
    neonC:v3m('ncy',()=>new THREE.MeshBasicMaterial({color:0x00e5ff})),neonP:v3m('npk',()=>new THREE.MeshBasicMaterial({color:0xff3df2})),neonY:v3m('nyl',()=>new THREE.MeshBasicMaterial({color:0xffd23f})),
    lane:v3m('lane',()=>new THREE.MeshBasicMaterial({color:0xffd23f})),wood:v3m('mwd',()=>vm(0x5a3020)),leaf:v3m('mlf',()=>vm(0x2f8f3a,{flatShading:true})),leaf2:v3m('mlf2',()=>vm(0x3fb34f,{flatShading:true})),
    grass:v3m('mgr',()=>vm(0x1f7a4f,{roughness:1})),stone:v3m('mst',()=>vm(0xc9b99a)),water:v3m('mwt',()=>vm(0x1f6fd6,{emissive:0x0a3a8a,roughness:.1,metalness:.2})),
    jet:v3m('mjt',()=>new THREE.MeshBasicMaterial({color:0x8fe3ff,transparent:true,opacity:.8})),grey:v3m('mgy',()=>vm(0x4a4a52)),dgrey:v3m('mdg',()=>vm(0x2a2a32)),smoke:v3m('msm',()=>new THREE.MeshBasicMaterial({color:0x9a9aa8,transparent:true,opacity:.55})),
    olive:v3m('mol',()=>vm(0x3a4a2a)),dolive:v3m('mdo',()=>vm(0x2a3a1c)),white:v3m('mwh',()=>vm(0xf6ecd6))};
  if(k==='road'){const at=(c,r)=>c>=0&&r>=0&&c<CN&&r<CN&&cTile(c,r)==='r';g.add(vbox(M2.lane,.08,.012,.08,0,0,0));
    for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(t.c+dc,t.r+dr)){const l=vbox(M2.lane,dc?.42:.04,.012,dr?.42:.04,dc*.25,0,dr*.25);l.castShadow=false;g.add(l)}
    if(seed%3===0){g.add(vbox(M2.dgrey,.04,.55,.04,.4,0,.4));const lp=vbox(M2.neonY,.12,.05,.12,.4,.55,.4);g.add(lp)}top=.1}
  else if(k==='house'){const tr=+v[1];
    if(tr===1){g.add(vbox(M2.dred,.55,.36,.5));const rf=vmesh(V3G.cone4,M2.red,.58,.34,.52,0,.53,0);rf.rotation.y=Math.PI/4;g.add(rf);g.add(vbox(M2.dgrey,.08,.22,.08,.15,.45,-.1));g.add(vbox(v3m('dwin',()=>new THREE.MeshBasicMaterial({color:0xffe39a})),.12,.12,.01,.1,.1,.251));top=.85}
    else if(tr===2){g.add(vbox(v3WallMat('villa',0x2a4470,4,3,'#ffe39a',seed%5),.72,.8,.72));g.add(vbox(v3m('mbl',()=>vm(0x6fb4ff,{roughness:.3})),.78,.06,.78,0,.8,0));top=1.05}
    else{g.add(vbox(v3WallMat('apt',0x1f1238,12,4,'#00e5ff',seed%7),.74,2.1,.74));for(const[x,z]of[[-.37,-.37],[.37,-.37],[-.37,.37],[.37,.37]])g.add(vbox(M2.neonC,.035,2.12,.035,x,0,z));
      g.add(vbox(M2.dgrey,.03,.5,.03,0,2.1,0));const bl=vbox(v3m('nrd',()=>new THREE.MeshBasicMaterial({color:0xff3355})),.07,.07,.07,0,2.6,0);bl.userData.dyn=1;g.add(bl);A((dt,tt)=>{bl.visible=Math.sin(tt*4+seed)>0});top=2.9}}
  else if(k==='shop'){g.add(vbox(v3WallMat('shop',0x4a1240,2,4,'#ff8ae8',seed%3),.82,.5,.82));const aw=vbox(M2.neonP,.86,.04,.2,0,.3,.48);aw.rotation.x=.35;g.add(aw);
    const sg=new THREE.Mesh(V3G.plane,v3m('shopS',()=>new THREE.MeshBasicMaterial({map:v3TextTex('SHOP','#ff3df2','#0b0412'),transparent:true})));sg.scale.set(.7,.26,1);sg.position.set(0,.72,.2);g.add(sg);top=1}
  else if(k==='factory'){g.add(vbox(M2.grey,.86,.5,.7));for(let i=0;i<3;i++){const s=vmesh(V3G.box,M2.dgrey,.28,.22,.72,-.29+i*.29,.58,0);s.rotation.z=.6;g.add(s)}
    g.add(vmesh(V3G.cyl,M2.grey,.16,1.1,.16,.3,.55,.22));g.add(vmesh(V3G.cyl,M2.red,.17,.08,.17,.3,1.06,.22));
    for(let i=0;i<3;i++){const p=vmesh(V3G.sph,M2.smoke,.2,.2,.2,.3,1.2,.22);p.castShadow=false;p.userData.dyn=1;g.add(p);A((dt,tt)=>{const k2=((tt*.45+i/3)%1);p.position.set(.3+k2*.25,1.15+k2*1.1,.22);p.scale.setScalar(.12+k2*.35)})}top=2.2}
  else if(k==='park'){const p=vbox(M2.grass,.94,.04,.94);p.castShadow=false;g.add(p);[[-.25,-.2,.32],[.22,-.12,.28],[.02,.24,.24]].forEach(([x,z,s],i)=>{g.add(vmesh(V3G.cyl,M2.wood,.06,.25,.06,x,.15,z));g.add(vmesh(V3G.ico,i%2?M2.leaf2:M2.leaf,s*1.4,s*1.6,s*1.4,x,.42,z))});
    g.add(vbox(M2.wood,.3,.05,.1,.25,.1,.3));top=.8}
  else if(k==='fountain'){const p=vbox(M2.stone,.94,.04,.94);p.castShadow=false;g.add(p);g.add(vmesh(V3G.cyl,M2.stone,.72,.18,.72,0,.12,0));g.add(vmesh(V3G.cyl,M2.water,.62,.04,.62,0,.2,0));
    const j=vmesh(V3G.cone4,M2.jet,.16,.7,.16,0,.55,0);j.castShadow=false;j.userData.dyn=1;g.add(j);A((dt,tt)=>{const s=.85+Math.sin(tt*5+seed)*.15;j.scale.set(.16,.7*s,.16);j.position.y=.2+.35*s;j.rotation.y+=dt*2});top=1.1}
  else if(k==='barracks'){g.add(vbox(M2.olive,.86,.42,.76));for(let i=0;i<4;i++)for(const z of[-.36,.36])g.add(vbox(M2.dolive,.12,.12,.06,-.33+i*.22,.42,z));
    g.add(vbox(M2.white,.03,.8,.03,0,.42,0));const f=vmesh(V3G.plane,v3m('flag',()=>new THREE.MeshStandardMaterial({color:0xd7263d,side:THREE.DoubleSide,emissive:0x400008})),.34,.2,1,.17,1.1,0);f.userData.dyn=1;g.add(f);
    A((dt,tt)=>{f.rotation.y=Math.sin(tt*3+seed)*.35});top=1.4}
  else if(k==='land'){const wm=v3WallMat('land',0x6a4a0c,16,4,'#ffd23f',3);g.add(vbox(wm,.82,1.6,.82));g.add(vbox(wm,.66,1.2,.66,0,1.6,0));g.add(vbox(wm,.48,.8,.48,0,2.8,0));
    for(const y of[1.6,2.8,3.6])g.add(vbox(M2.neonY,.86*(y<2?1:y<3?.8:.6),.04,.86*(y<2?1:y<3?.8:.6),0,y-.02,0));
    const sg=new THREE.Mesh(V3G.plane,v3m('l777',()=>new THREE.MeshBasicMaterial({map:v3TextTex('777','#ffd23f','#0b0412'),side:THREE.DoubleSide})));sg.scale.set(.6,.24,1);sg.position.set(0,2.2,.335);g.add(sg);
    const bc=vmesh(V3G.sph,v3m('beac',()=>new THREE.MeshBasicMaterial({color:0xfff1a8})),.22,.22,.22,0,3.85,0);bc.userData.dyn=1;g.add(bc);A((dt,tt)=>{bc.scale.setScalar(.18+Math.abs(Math.sin(tt*2.5))*.14);sg.rotation.y=0});top=4.2}
  if(k!=='road'&&k!=='park'&&k!=='fountain'&&!t.on){const w=new THREE.Sprite(v3m('warnS',()=>new THREE.SpriteMaterial({map:v3TextTex('!','#fff','#d7263d',96,96,'900 72px sans-serif'),depthTest:false})));w.scale.set(.36,.36,1);w.position.y=top+.25;g.add(w);
    A((dt,tt)=>{w.position.y=top+.25+Math.sin(tt*4+seed)*.08});g.userData.off=1}
  return g}
function c3Sync(sc){const s=citySim(),sig=CVER+'|'+CHEAT+'|'+P.city.ring;
  if(sig!==sc.sig){sc.sig=sig;const prev=sc.prev||{};const now={};
    const tm=sc.tileIM,o3=sc.tmp;if(sc.ring!==P.city.ring){const first=sc.ring==null;sc.ring=P.city.ring;const R=P.city.ring;sc.minD=5;sc.maxD=8+R*1.6;sc.bx=sc.bz=R/2+1;if(first||!CZOOM)sc.dist=c3D(R);sc.zm=CZOOM}
    for(const t of s.T){const key=t.r*CN+t.c,open=cOpen(t.c,t.r),[tx,tz]=CPOS(t.c,t.r);o3.position.set(tx,open?-.08:-.16,tz);o3.scale.set(.96,.16,.96);o3.updateMatrix();tm.setMatrixAt(key,o3.matrix);tm.setColorAt(key,c3TileCol(t,open));
      const nb=t.ty==='road'?[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>t.c+a>=0&&t.r+b>=0&&t.c+a<CN&&t.r+b<CN&&cTile(t.c+a,t.r+b)==='r'?1:0).join(''):'';
      const id=t.v+'|'+(t.on?1:0)+'|'+nb;now[key]=id;const old=sc.bld.get(key);
      if(prev[key]!==id||!old&&t.ty){if(old){sc.scene.remove(old)}sc.bld.delete(key);
        if(t.ty){const g=c3Build(sc,t),[x,z]=CPOS(t.c,t.r);g.position.set(x,0,z);sc.scene.add(g);sc.bld.set(key,g);
          if(sc.prev&&(prev[key]||'').split('|')[0]!==t.v){g.scale.setScalar(.01);g.userData.pop=1;let k2=0;sc.anim.push(dt=>{k2=Math.min(1,k2+dt/.55);const e=easeBack(k2);g.scale.set(e,e,e);if(k2>=1){g.userData.pop=0;sc.bakeDirty=true}return k2<1});
            if(t.ty!=='road'){v3Burst(sc,x,.3,z,0xffd23f,12);}}}
        else if(sc.prev&&prev[key]&&prev[key][0]!=='|'){const[x,z]=CPOS(t.c,t.r);v3Burst(sc,x,.2,z,0x9a8a7a,16)}}}
    tm.instanceMatrix.needsUpdate=true;if(tm.instanceColor)tm.instanceColor.needsUpdate=true;sc.prev=now;c3CarReset(sc);c3Bake(sc)}
  if(sc.bakeDirty)c3Bake(sc);
  if(CSEL){const[x,z]=CPOS(CSEL[0],CSEL[1]);sc.selM.position.set(x,.0,z);sc.selM.visible=true;sc.selM.material.opacity=.35+Math.abs(Math.sin(performance.now()/300))*.35}else sc.selM.visible=false}
function c3Hover(sc){const h=sc.hv;if(!h||CTOOL==='inspect'){sc.hvM.visible=false;if(sc.ghost)sc.ghost.visible=false;return}const[c,r]=h,[x,z]=CPOS(c,r);
  const ok=CTOOL==='bulldoze'?!!cTile(c,r):!cityCanPlace(CTOOL,c,r);sc.hvM.visible=true;sc.hvM.position.set(x,.01,z);sc.hvM.material.color.set(CTOOL==='bulldoze'?(ok?0xff8a3d:0xd7263d):ok?0x5fd39a:0xd7263d);
  const gk=CTOOL==='bulldoze'?'':CTOOL+(ok?1:0);if(gk!==sc.ghostK){sc.ghostK=gk;if(sc.ghost)sc.scene.remove(sc.ghost);sc.ghost=null;
    if(gk&&CB[CTOOL]){const code={road:'r',house:'h1',shop:'s',factory:'f',park:'p',fountain:'w',land:'L',barracks:'B'}[CTOOL];const n0=sc.anim.length;
      const g=c3Build(sc,{c:-9,r:-9,v:code,ty:CTOOL,on:true});sc.anim.length=n0;const gm=new THREE.MeshBasicMaterial({color:ok?0x7fffc0:0xff5566,transparent:true,opacity:.42,depthWrite:false});
      g.traverse(o=>{if(o.isMesh){o.material=gm;o.castShadow=false}if(o.isSprite)o.visible=false});sc.ghost=g;sc.scene.add(g)}}
  if(sc.ghost){sc.ghost.visible=!cTile(c,r);sc.ghost.position.set(x,0,z)}}
// 자동차
function c3CarReset(sc){const roads=[];for(let r=0;r<CN;r++)for(let c=0;c<CN;c++)if(cTile(c,r)==='r')roads.push([c,r]);const rk=roads.join(';');if(rk===sc.roadK)return;sc.roadK=rk;for(const cr of sc.cars)sc.scene.remove(cr.m);sc.cars=[];
  const n=Math.min(48,Math.floor(roads.length/2.2));if(n<1)return;const cols=[0xff4d5e,0x6fb4ff,0xffd23f,0xf6ecd6,0x5fd39a,0xff8a3d];
  for(let i=0;i<n;i++){const st=roads[Math.floor(Math.random()*roads.length)],m=new THREE.Group();m.add(vbox(v3m('car'+i%6,()=>vm(cols[i%6],{metalness:.5,roughness:.3})),.22,.09,.13));m.add(vbox(v3m('carT',()=>vm(0x14141a)),.12,.07,.11,-.02,.09,0));
    m.add(vbox(v3m('carL',()=>new THREE.MeshBasicMaterial({color:0xfff6c4})),.02,.03,.1,.115,.03,0));sc.scene.add(m);sc.cars.push({m,a:st,b:st,k:1,sp:.9+Math.random()*.7})}}
function c3Cars(sc,dt){for(const cr of sc.cars){cr.k+=dt*cr.sp;if(cr.k>=1){cr.k=0;const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[cr.b[0]+a,cr.b[1]+b]).filter(([c,r])=>c>=0&&r>=0&&c<CN&&r<CN&&cTile(c,r)==='r');
      const fw=nb.filter(([c,r])=>!(c===cr.a[0]&&r===cr.a[1]));const nx=(fw.length?fw:nb)[Math.floor(Math.random()*Math.max(1,(fw.length?fw:nb).length))]||cr.b;cr.a=cr.b;cr.b=nx}
    const[ax,az]=CPOS(cr.a[0],cr.a[1]),[bx,bz]=CPOS(cr.b[0],cr.b[1]),dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz)||1,ox=-dz/len*.16,oz=dx/len*.16;
    cr.m.position.set(ax+dx*cr.k+ox,.0,az+dz*cr.k+oz);if(len>.01)cr.m.rotation.y=Math.atan2(-dz,dx)}}
function v3MountCity(){if(!C3)C3=c3Make();const host=$('cityMap');if(V3.cv.parentElement!==host){host.innerHTML='';host.appendChild(V3.cv)}
  if(CZOOM!==C3.zm){C3.zm=CZOOM;C3.dist=CZOOM?Math.max(5,c3D(P.city.ring)*.5):c3D(P.city.ring)}v3Mount(C3,host)}
function cityTileClick(c,r){if(CTOOL==='inspect'){CSEL=[c,r];SX.click();return renderCity()}if(CTOOL==='bulldoze'){if(!cTile(c,r))return toast('철거할 건물이 없어요');CSEL=[c,r];return cityDemolish(c,r)}
  CSEL=[c,r];cityBuild(CTOOL,c,r)}

// ================= 3D 월드맵 =================
let W3=null;
const WPOS=i=>{const[c,r]=wxy(i);return[(c-(WC-1)/2)*2,(r-(WR-1)/2)*2]};
function w3Make(){const sc=v3Base(0x07040e,30,70);sc.dist=29;sc.pitch=1.1;sc.fitA=1.6;sc.yaw=0;sc.minD=7;sc.maxD=44;sc.bx=WC;sc.bz=WR;sc.hFor=w=>w<600?Math.max(360,w*1.05):Math.max(320,Math.min(640,w*.68));sc.home=()=>{sc.tgt.set(0,0,0);sc.yaw=0;sc.pitch=1.1;sc.dist=29};sc.cells=[];sc.deco=new Map();sc.prev=null;sc.sig='';sc.hvI=-1;
  const {scene}=sc;const sea=new THREE.Mesh(new THREE.PlaneGeometry(160,160),vm(0x0b1430,{emissive:0x050a24,roughness:.2,metalness:.4}));sea.rotation.x=-Math.PI/2;sea.position.y=-.6;sea.receiveShadow=true;scene.add(sea);
  sc.anim.push((dt,t)=>{sea.material.emissiveIntensity=.8+Math.sin(t*.8)*.2});
  for(let i=0;i<WC*WR;i++){const[x,z]=WPOS(i),m=vbox(vm(0x333333),1.9,.5,1.9,x,-.5,z);m.userData.w=i;scene.add(m);sc.cells.push(m)}
  sc.edge=[];for(let i=0;i<WC*WR;i++){const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.94,.02,1.94)),new THREE.LineBasicMaterial({color:0x5fd39a,transparent:true}));e.visible=false;scene.add(e);sc.edge.push(e)}
  sc.lab=document.createElement('div');sc.lab.className='w3lab';
  sc.hover=ndc=>{const o=sc.pick(ndc,sc.cells);sc.hvI=o?o.userData.w:-1;V3.cv.style.cursor=o?'pointer':'grab'};
  sc.click=ndc=>{const o=sc.pick(ndc,sc.cells);if(o){WSEL=o.userData.w;SX.click();renderWar()}};
  sc.update=(dt,t)=>{w3Sync(sc);sc.scene.fog.near=sc.curD*1.1;sc.scene.fog.far=sc.curD*2.8;sc.place();sc.tick(dt,t);w3Fx(sc,t);w3Labels(sc)};return sc}
const w3H=i=>wOwner(i)==='me'?.62:wGangOf(i)>=0?.5:.34;
function w3Deco(sc,i){const g=new THREE.Group(),o=wOwner(i),gi=wGangOf(i),hq=wIsHQ(i),W=P.war,fall=gi>=0&&W.hq.includes(gi),col=o==='me'?0x5fd39a:gi>=0?new THREE.Color(GANG[gi].col).getHex():0x7a6a7a,seed=i*13,A=fn=>sc.anim.push((dt,tt)=>g.parent?fn(dt,tt):false);
  const cm=v3m('wc'+col,()=>vm(col,{roughness:.5})),dm=v3m('wd'+col,()=>vm(new THREE.Color(col).multiplyScalar(.35))),wh=v3m('mwh',()=>vm(0xf6ecd6));
  const flag=(x,z,c,h=.9)=>{g.add(vbox(wh,.04,h,.04,x,0,z));const f=vmesh(V3G.plane,v3m('wf'+c,()=>new THREE.MeshStandardMaterial({color:c,side:THREE.DoubleSide,emissive:new THREE.Color(c).multiplyScalar(.3)})),.4,.24,1,x+.2,h-.13,z);g.add(f);A((dt,t)=>{f.rotation.y=Math.sin(t*3+seed)*.4});return f};
  if(i===CAP){[[0,0,1.6,0],[-.45,-.3,1,1],[.45,-.25,1.2,2],[-.35,.4,.8,3],[.4,.42,.9,4]].forEach(([x,z,h,k])=>g.add(vbox(v3WallMat('cap'+k%3,[0x1f1238,0x2a4470,0x4a1240][k%3],8,3,['#00e5ff','#ffe39a','#ff8ae8'][k%3],k*7),.42,h,.42,x,0,z)));
    const b=vmesh(V3G.sph,v3m('beac',()=>new THREE.MeshBasicMaterial({color:0xfff1a8})),.16,.16,.16,0,1.75,0);g.add(b);A((dt,t)=>{b.scale.setScalar(.12+Math.abs(Math.sin(t*2.5))*.1)})}
  else if(hq){g.add(vbox(dm,1.1,.6,1.1));for(const[x,z]of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]]){g.add(vmesh(V3G.cyl,dm,.32,.95,.32,x,.475,z));g.add(vmesh(V3G.cone4,cm,.42,.4,.42,x,1.15,z))}
    for(let k=0;k<5;k++)g.add(vbox(cm,.12,.12,.08,-.44+k*.22,.6,-.55));flag(0,0,fall?0xf6ecd6:col,1.3);if(!fall){const sk=new THREE.Sprite(v3m('skull',()=>new THREE.SpriteMaterial({map:v3TextTex('💀','#fff',null,128,128,'84px sans-serif')})));sk.scale.set(.6,.6,1);sk.position.y=1.9;g.add(sk);A((dt,t)=>{sk.position.y=1.9+Math.sin(t*2+seed)*.08})}}
  else if(o==='me'){flag(.45,-.45,0x5fd39a);[[-.4,.3],[.1,.45],[-.1,-.2]].forEach(([x,z],k)=>{g.add(vbox(v3m('wh'+k,()=>vm([0x7a2a3a,0x2a4470,0x5a1a4a][k])),.32,.28,.32,x,0,z));const rf=vmesh(V3G.cone4,v3m('mred',()=>vm(0xd7263d,{roughness:.4})),.36,.22,.36,x,.39,z);rf.rotation.y=Math.PI/4;g.add(rf)})}
  else if(gi>=0){[[-.4,-.3,.7],[.35,.2,.5],[-.1,.45,.4]].forEach(([x,z,h])=>g.add(vbox(dm,.38,h,.38,x,0,z)));const t=vbox(cm,.1,.9,.1,.5,0,-.5);g.add(t);const lt=vbox(v3m('n'+col,()=>new THREE.MeshBasicMaterial({color:col})),.18,.1,.18,.5,.9,-.5);g.add(lt);A((dt,tt)=>{lt.visible=Math.sin(tt*3+seed)>-.3})}
  else{const cac=v3m('cac',()=>vm(0x3f8f4a,{flatShading:true})),rk=v3m('rock',()=>vm(0x6a5a4a,{flatShading:true}));[[-.45,-.3],[.4,.35]].forEach(([x,z],k)=>{g.add(vmesh(V3G.cyl,cac,.14,.55-k*.15,.14,x,.27-k*.07,z));g.add(vmesh(V3G.cyl,cac,.08,.25,.08,x+.12,.35,z))});g.add(vmesh(V3G.ico,rk,.4,.25,.35,.1,.1,-.2))}
  return g}
function w3Sync(sc){const W=P.war,sig=W.own.join(',')+'|'+W.hq.join(',')+'|'+CVER;
  if(sig!==sc.sig){sc.sig=sig;const prev=sc.prev||{},now={};
    for(let i=0;i<WC*WR;i++){const o=wOwner(i),gi=wGangOf(i),col=o==='me'?0x5fd39a:gi>=0?new THREE.Color(GANG[gi].col).getHex():0x7a6a7a,h=w3H(i),c=sc.cells[i],[x,z]=WPOS(i);
      c.material=v3m('wt'+col,()=>[...Array(6)].map((_,k)=>vm(k===2?new THREE.Color(col).lerp(new THREE.Color(0x0b0508),o==='me'?.45:.65):new THREE.Color(col).multiplyScalar(.22),{roughness:.85})));
      c.scale.y=h;c.position.y=-.5+h/2;const id=o+'|'+(wIsHQ(i)&&W.hq.includes(gi)?'f':'');now[i]=id;
      if(prev[i]!==id){const old=sc.deco.get(i);if(old)sc.scene.remove(old);const d=w3Deco(sc,i);d.position.set(x,-.5+h,z);sc.scene.add(d);sc.deco.set(i,d);
        if(sc.prev){d.scale.setScalar(.01);let k=0;sc.anim.push(dt=>{k=Math.min(1,k+dt/.7);const e=easeBack(k);d.scale.set(e,e,e);return k<1});v3Burst(sc,x,-.5+h+.4,z,o==='me'?0x5fd39a:0xffd23f,26)}}}
    sc.prev=now}}
function w3Fx(sc,t){const W=P.war;for(let i=0;i<WC*WR;i++){const e=sc.edge[i],c=sc.cells[i],adj=wOwner(i)!=='me'&&wAdj(i),sel=WSEL===i,hv=sc.hvI===i;
    e.visible=adj||sel||hv;e.position.set(c.position.x,c.position.y+c.scale.y/2+.02+(sel?.05:0),c.position.z);e.material.color.set(sel?0xfff6c4:hv?0xffffff:0x5fd39a);e.material.opacity=sel||hv?1:.45+Math.abs(Math.sin(t*3))*.55;
    const d=sc.deco.get(i);if(d&&!d.userData.anim){const ty=-.5+c.scale.y+(sel?.12:0);d.position.y+=(ty-d.position.y)*.2}const tgt=-.5+c.scale.y/2+(sel?.12:0);c.position.y+=(tgt-c.position.y)*.2}}
function w3Labels(sc){const host=V3.cv.parentElement;if(!host)return;if(!sc.labs){sc.labs=[];for(let i=0;i<WC*WR;i++){const s=document.createElement('span');sc.lab.appendChild(s);sc.labs.push(s)}}
  const w=V3.cv.clientWidth,h=V3.cv.clientHeight,v=new THREE.Vector3(),v2=new THREE.Vector3(),W=P.war,now=Date.now();v.set(-1,0,0).project(sc.cam);v2.set(1,0,0).project(sc.cam);const cellPx=Math.abs(v2.x-v.x)*.5*w,all=cellPx>62;
  for(let i=0;i<WC*WR;i++){const c=sc.cells[i],o=wOwner(i);v.set(c.position.x,c.position.y+c.scale.y/2,c.position.z+.8);v.project(sc.cam);
    const txt=i===CAP?'수도':o==='me'?`+${wTaxOf(i)}/h`:`🛡️${fmt(wDef(i))}${(W.cd[i]||0)>now?' ⏳':''}`,s=sc.labs[i];if(s.textContent!==txt)s.textContent=txt;
    s.className=o==='me'?'me':wGangOf(i)>=0?'gang':'neu';const imp=all||WSEL===i||sc.hvI===i||wIsHQ(i)||i===CAP||(o!=='me'&&wAdj(i));s.style.display=imp&&v.z<1?'':'none';if(!imp)continue;s.style.transform=`translate(${(v.x*.5+.5)*w}px,${(-v.y*.5+.5)*h}px) translate(-50%,-100%)`}}
function v3MountWar(){if(!W3)W3=w3Make();const host=$('w3host');if(!host)return;host.appendChild(V3.cv);host.appendChild(W3.lab);V3.cur=null;v3Mount(W3,host)}

window.__v3ready=true;


// 정적 배칭: 건물의 움직이지 않는 부분을 재질별 1개 메시로 병합 (드로콜 수천 → 수십)
function c3Bake(sc){sc.bakeDirty=false;if(sc.baked){sc.scene.remove(sc.baked);sc.baked.traverse(o=>{if(o.geometry)o.geometry.dispose()});sc.baked=null}
  const buck=new Map(),v=new THREE.Vector3(),nm=new THREE.Matrix3(),NI=V3.ni||(V3.ni=new Map());
  for(const g of sc.bld.values()){if(g.userData.pop)continue;g.updateMatrixWorld(true);
    g.traverse(o=>{if(!o.isMesh||o.userData.dyn)return;const src=o.geometry;let geo=NI.get(src.uuid);if(!geo){geo=src.index?src.toNonIndexed():src;NI.set(src.uuid,geo)}
      const arr=Array.isArray(o.material),mats=arr?o.material:[o.material],groups=arr&&src.groups.length?src.groups:[{start:0,count:geo.attributes.position.count,materialIndex:0}];
      nm.getNormalMatrix(o.matrixWorld);const P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv;
      for(const gr of groups){const m=mats[gr.materialIndex];if(!m)continue;let b=buck.get(m);if(!b){b={p:[],n:[],u:[],sh:o.castShadow};buck.set(m,b)}
        const end=Math.min(P.count,gr.start+gr.count);for(let i=gr.start;i<end;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);b.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();b.n.push(v.x,v.y,v.z);if(U)b.u.push(U.getX(i),U.getY(i));else b.u.push(0,0)}}
      o.visible=false})}
  const grp=new THREE.Group();for(const[m,b]of buck){if(!b.p.length)continue;const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));ge.computeBoundingSphere();
    const me=new THREE.Mesh(ge,m);me.castShadow=b.sh;me.receiveShadow=true;grp.add(me)}sc.scene.add(grp);sc.baked=grp}

// ================= v10 · 로비 3D 디오라마 (히어로 프리뷰) =================
/* 로비 히어로 영역의 작은 카지노 테이블 디오라마.
   - 인게임과 별개의 가벼운 씬(그림자 1개, 후처리 없음) · 30fps 캡
   - 로비가 아니거나 화면 밖이면 렌더 정지
   - 저사양(평균 18fps 미만)이면 픽셀비·그림자를 줄이고, 더 떨어지면 정적 아트로 폴백 */
const PV={ok:null,R:null,sc:null,cam:null,raf:0,last:0,t:0,n:0,fpsT:0,low:0,off:0,hero:null};
function pvCanvasTex(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;
}
function pvBuild(){
  const R=new THREE.WebGLRenderer({canvas:$('pv'),antialias:true,alpha:true});
  R.setPixelRatio(Math.min(2,devicePixelRatio||1));
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setClearColor(0x000000,0);
  if(THREE.ACESFilmicToneMapping){R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.72}
  const sc=new THREE.Scene();sc.background=null;
  try{const es=new THREE.Scene();es.background=new THREE.Color(0x0a0710);
    const L=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
    L(0xffd9a0,2.0,0,9,0,7,7);L(0xff3da5,1.1,-10,3,-3,4,3);L(0x33e1ff,1.0,10,3,-3,4,3);L(0xffb060,.8,0,2,11,7,3);
    const pm=new THREE.PMREMGenerator(R);sc.environment=pm.fromScene(es,.05).texture;try{sc.environment=VENV.build(R)}catch(e){}}catch(e){}
  const cam=new THREE.PerspectiveCamera(36,1.6,.1,80);
  sc.fog=new THREE.Fog(0x0a070c,11,26);
  // 조명: 따뜻한 키 + 차가운 필 + 마젠타 림 (킹샷류의 3점 조명)
  sc.add(new THREE.HemisphereLight(0xffe8c2,0x120a10,.26));
  const key=new THREE.DirectionalLight(0xffd9a0,1.05);key.position.set(5,8.5,6);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:26});key.shadow.bias=-.0006;key.shadow.normalBias=.02;sc.add(key);
  const fill=new THREE.DirectionalLight(0x7fa8ff,.22);fill.position.set(-7,4.5,-2);sc.add(fill);
  const rim=new THREE.DirectionalLight(0xff5fa8,.5);rim.position.set(-1,4.5,-8);sc.add(rim);
  const spot=new THREE.SpotLight(0xffcf8a,.7,18,.85,.6,1);spot.position.set(0,5.2,1.0);spot.target.position.set(0,0,0);sc.add(spot);sc.add(spot.target);
  // 바닥(짙은 잉크) + 부드러운 그림자 받이
  const floor=new THREE.Mesh(new THREE.CircleGeometry(16,48),new THREE.MeshStandardMaterial({color:0x05060a,roughness:1,metalness:0}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.34;floor.receiveShadow=true;sc.add(floor);
  // 팔각 테이블
  const woodM=new THREE.MeshStandardMaterial({color:0x3a1f16,roughness:.72,metalness:.05});
  const table=new THREE.Mesh(new THREE.CylinderGeometry(3.55,3.7,.5,8),woodM);table.rotation.y=Math.PI/8;table.position.y=-.07;table.castShadow=table.receiveShadow=true;sc.add(table);
  const feltTex=pvCanvasTex(512,512,(x,w,h)=>{
    const g=x.createRadialGradient(w*.5,h*.42,20,w*.5,h*.5,w*.62);g.addColorStop(0,'#1c7a58');g.addColorStop(.7,'#136048');g.addColorStop(1,'#0c3b2c');
    x.fillStyle=g;x.fillRect(0,0,w,h);
    for(let i=0;i<4200;i++){x.fillStyle=`rgba(${i%2?'255,255,255':'0,0,0'},${.02+Math.random()*.03})`;x.fillRect(Math.random()*w,Math.random()*h,1.6,1.6)}
    x.strokeStyle='rgba(232,184,74,.5)';x.lineWidth=3;x.strokeRect(18,18,w-36,h-36);
    x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1;
    for(let i=0;i<6;i++){const y=70+i*66;x.beginPath();x.arc(w/2,y+18,120,0,Math.PI);x.stroke()}
  });
  const felt=new THREE.Mesh(new THREE.CylinderGeometry(3.34,3.34,.03,48),new THREE.MeshStandardMaterial({map:feltTex,roughness:.96,metalness:0}));
  felt.position.y=.225;felt.receiveShadow=true;sc.add(felt);
  // 레일(버건디 가죽) + 골드 트림
  const rail=new THREE.Mesh(new THREE.TorusGeometry(3.42,.15,10,8),new THREE.MeshPhysicalMaterial({color:0x4a0f18,roughness:.55,clearcoat:.4,envMapIntensity:.4}));
  rail.rotation.x=-Math.PI/2;rail.rotation.z=Math.PI/8;rail.position.y=.2;rail.castShadow=true;sc.add(rail);
  const trim=new THREE.Mesh(new THREE.TorusGeometry(3.24,.035,8,8),new THREE.MeshStandardMaterial({color:0xe8b84a,metalness:.95,roughness:.28}));
  trim.rotation.x=-Math.PI/2;trim.rotation.z=Math.PI/8;trim.position.y=.255;sc.add(trim);
  // 골드 스터드
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),trim.material);m.position.set(Math.cos(a)*3.42,.36,Math.sin(a)*3.42);sc.add(m)}
  // 칩 스택
  const chipCols=[0xd7263d,0x2f6fdf,0x1c7a58,0xe8b84a,0x8a2be2];
  const stack=(x,z,n,ci)=>{const g=new THREE.Group();for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.055,16),new THREE.MeshPhysicalMaterial({color:chipCols[(ci+i)%5],roughness:.42,metalness:.05,clearcoat:.5}));m.position.set(0,.22+i*.058,0);m.castShadow=true;g.add(m)}g.position.set(x,0,z);sc.add(g);return g};
  stack(-2.55,2.0,7,0);stack(-2.15,2.25,4,2);stack(2.4,2.2,6,1);stack(2.75,1.95,3,3);
  // 카드 슈 + 카드 부채
  const shoe=new THREE.Mesh(new THREE.BoxGeometry(.5,.3,.36),new THREE.MeshStandardMaterial({color:0x1b1b22,roughness:.5,metalness:.2}));shoe.position.set(-2.6,.36,1.6);shoe.rotation.y=.4;shoe.castShadow=true;sc.add(shoe);
  for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.26,.006,.17),new THREE.MeshStandardMaterial({color:0xf6ecd3,roughness:.7}));c.position.set(-2.55+i*.05,.5+i*.012,1.55);c.rotation.set(0,.4+i*.12,.04);sc.add(c)}
  // 타워 3기
  // 슬롯 심볼 타워: 받침 + 포스트 + 3D 심볼(체리·벨·세븐) + 레벨 링
  const tower=(x,z,symIdx,gh=1.0)=>{const g=new THREE.Group();
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.4,.48,.15,20),new THREE.MeshStandardMaterial({color:0x241512,roughness:.55,metalness:.15}));base.position.y=.28;base.castShadow=true;g.add(base);
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.11,.15,.42,12),new THREE.MeshStandardMaterial({color:0xc08a2e,metalness:.9,roughness:.28}));post.position.y=.56;post.castShadow=true;g.add(post);
    const ringM=new THREE.MeshStandardMaterial({color:0xe8b84a,metalness:.9,roughness:.28,emissive:0x3a2408,emissiveIntensity:.6});
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.025,8,26),ringM);ring.rotation.x=-Math.PI/2;ring.position.y=.5;g.add(ring);
    const glowM=new THREE.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false});glowM.toneMapped=false;
    const glow=new THREE.Mesh(new THREE.RingGeometry(.4,.55,26),glowM);glow.rotation.x=-Math.PI/2;glow.position.y=.5;g.add(glow);
    const sym=symMesh(symIdx);sym.scale.setScalar(1.3);sym.position.y=gh;sym.castShadow=true;g.add(sym);
    g.position.set(x,0,z);sc.add(g);return{sym,g,glow};};
  const T3=[tower(-1.5,1.15,'seven',1.0),tower(0,1.6,'bell',1.0),tower(1.5,1.05,'cherry',1.0)];
  // 룰렛 휠
  const wheelTex=pvCanvasTex(256,256,(x,w,h)=>{x.translate(w/2,h/2);for(let i=0;i<24;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,120,i/24*Math.PI*2,(i+1)/24*Math.PI*2);x.closePath();x.fillStyle=i%2?'#5a0f1e':'#12121a';x.fill();x.strokeStyle='rgba(232,184,74,.55)';x.lineWidth=2;x.stroke()}
    x.beginPath();x.arc(0,0,124,0,7);x.strokeStyle='#e8b84a';x.lineWidth=8;x.stroke();x.beginPath();x.arc(0,0,26,0,7);x.fillStyle='#e8b84a';x.fill()});
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.86,.86,.1,32),new THREE.MeshStandardMaterial({map:wheelTex,roughness:.5,metalness:.3}));
  wheel.position.set(2.15,.3,-1.3);wheel.receiveShadow=true;sc.add(wheel);
  // 배경 벽 · 네온 스트립 (깊이감)
  const wallM=new THREE.MeshStandardMaterial({color:0x140d14,roughness:.95,metalness:0});
  const wall=new THREE.Mesh(new THREE.BoxGeometry(16,5.2,.3),wallM);wall.position.set(0,2.2,-6.6);wall.receiveShadow=true;sc.add(wall);
  const neonCols=[0x33e1ff,0xff3da5,0xffd23f];
  for(let i=0;i<7;i++){const nm=new THREE.MeshBasicMaterial({color:neonCols[i%3],transparent:true,opacity:.5});nm.toneMapped=false;
    const strip=new THREE.Mesh(new THREE.BoxGeometry(.045,3.2,.04),nm);strip.position.set(-6+i*2,2.2,-6.43);sc.add(strip)}
  // 펜던트 램프 2개 (테이블 위 빛 웅덩이)
  for(const[lx,lz]of[[-1.9,.7],[2.0,-.5]]){
    const shade=new THREE.Mesh(new THREE.CylinderGeometry(.16,.52,.34,20,1,true),new THREE.MeshStandardMaterial({color:0x1d1a20,roughness:.5,metalness:.4,side:THREE.DoubleSide}));
    shade.position.set(lx,3.15,lz);shade.castShadow=false;sc.add(shade);
    const bulbM=new THREE.MeshBasicMaterial({color:0xffe9c0});bulbM.toneMapped=false;
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),bulbM);bulb.position.set(lx,3.0,lz);sc.add(bulb);
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.6,6),new THREE.MeshStandardMaterial({color:0x0a0a0c}));cord.position.set(lx,4.0,lz);sc.add(cord);
    const pl=new THREE.PointLight(0xffcf8a,.35,7);pl.position.set(lx,2.9,lz);sc.add(pl);
  }
  // 슬롯 머신 (뒤)
  const mach=new THREE.Group();mach.position.set(-.4,0,-4.9);
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.0,.9),new THREE.MeshStandardMaterial({color:0x3a1710,roughness:.55,metalness:.15}));body.position.y=1.0;body.castShadow=true;mach.add(body);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(2.3,.28,1.1),new THREE.MeshStandardMaterial({color:0x7a1a26,roughness:.5}));cap.position.y=2.1;cap.castShadow=true;mach.add(cap);
  const goldBar=new THREE.Mesh(new THREE.BoxGeometry(2.34,.06,1.14),trim.material);goldBar.position.y=2.25;mach.add(goldBar);
  const reelTex=()=>['seven','bell','cherry'].map(k=>{const t=pvCanvasTex(160,160,(x,w,h)=>{x.fillStyle='#f7f2e4';x.fillRect(0,0,w,h);x.strokeStyle='#c9b99a';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6)});return t});
  const reelMats=[0,1,2].map(()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,emissive:0x222222}));
  const reelImgs=[];for(const k of['seven','bell','cherry','dia','lemon']){if(IMG&&IMG[k]){const im=new Image();im.src=IMG[k];reelImgs.push(im)}}
  const reels=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),reelMats[i]);m.position.set(-.56+i*.56,1.35,.46);mach.add(m);return m});
  sc.add(mach);
  // 네온 사인
  const signTex=pvCanvasTex(512,160,(x,w,h)=>{x.fillStyle='#07060a';x.fillRect(0,0,w,h);x.font='900 74px "Black Han Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#33e1ff';x.shadowBlur=26;x.fillStyle='#d9fbff';x.fillText('JACKPOT',w/2,h/2)});
  const signM=new THREE.MeshBasicMaterial({map:signTex,transparent:true});signM.toneMapped=false;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.9),signM);
  sign.position.set(-.4,2.82,-4.78);sc.add(sign);
  // 딜러
  const D=DEALERS[P.sel.dealer]||DEALERS.classic;
  const dealer=new THREE.Group();dealer.position.set(-2.35,0,-3.55);dealer.scale.setScalar(1.15);
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,.62,12),new THREE.MeshStandardMaterial({color:0x17141c,roughness:.6}));torso.position.y=.62;torso.castShadow=true;dealer.add(torso);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),new THREE.MeshStandardMaterial({color:0xf1c9a0,roughness:.6}));head.position.y=1.05;head.castShadow=true;dealer.add(head);
  const hat=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.14,14),new THREE.MeshStandardMaterial({color:D.hat||0x111111,roughness:.6}));hat.position.y=1.2;dealer.add(hat);
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.02,16),new THREE.MeshStandardMaterial({color:D.band||0x222222,roughness:.5}));brim.position.y=1.14;dealer.add(brim);
  sc.add(dealer);
  // 골드 파티클
  const n=70,gp=new Float32Array(n*3);
  for(let i=0;i<n;i++){gp[i*3]=(Math.random()-.5)*9;gp[i*3+1]=.2+Math.random()*3.2;gp[i*3+2]=(Math.random()-.5)*7}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(gp,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffd9a0,size:.045,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));sc.add(pts);
  const B={sc,cam,R,T3,wheel,reels,reelMats,reelImgs,sign,pts,mach,dealer};
  if(!window.__v11off)try{pvV11(B)}catch(e){}
  return B;
}
function pvResize(){
  const P0=PV;if(!P0.R)return;const cv=$('pv');const w=cv.clientWidth||1,h=cv.clientHeight||1;
  P0.R.setSize(w,h,false);P0.cam.aspect=w/h;P0.cam.updateProjectionMatrix();
}
function pvKick(){if(PV.off||PV.raf)return;
  if(PV.ok!==true&&!pvInit())return;if(PV.off)return;
  PV.last=0;PV.fpsT=0;PV.n=0;PV.raf=requestAnimationFrame(pvLoop);
}
function pvStop(){if(PV.raf){cancelAnimationFrame(PV.raf);PV.raf=0}}
function pvInit(){
  if(PV.ok!==null)return PV.ok;
  const cv=$('pv');if(!cv||!window.THREE)return(PV.ok=false);
  try{const b=pvBuild();PV.R=b.R;PV.sc=b.sc;PV.cam=b.cam;PV.b=b;PV.ok=true;PV.off=0;PV.acc=0;pvResize();return true}
  catch(e){PV.ok=false;PV.err=String(e&&e.message||e);const hs=$('heroStage');if(hs)hs.classList.add('noPv');return false}
}
function pvLoop(now){
  PV.raf=0;const cv=$('pv');
  if(!PV.ok||PV.off||SCR!=='lobby'||!cv||!cv.isConnected||!cv.offsetParent||document.body.classList.contains('scr-game'))return;
  const gap=PV.last?(now-PV.last)/1000:.016;PV.last=now;
  if(gap>.5){PV.fpsT=0;PV.n=0}
  // 저사양 감지
  if(!PV.low&&gap<.2){PV.n++;if(!PV.fpsT)PV.fpsT=now;else if(now-PV.fpsT>1800){const fps=PV.n*1000/(now-PV.fpsT);
    if(fps<17){PV.low=1;PV.R.setPixelRatio(1);PV.R.shadowMap.enabled=false}PV.fpsT=now;PV.n=0}}
  const dt=Math.min(.05,gap);PV.t+=dt;const t=PV.t;
  const b=PV.b;
  if(Math.abs(cv.clientWidth-PV.R.domElement.width/PV.R.getPixelRatio())>2||Math.abs(cv.clientHeight-PV.R.domElement.height/PV.R.getPixelRatio())>2)pvResize();
  // 카메라: 천천히 도는 각도 + 호흡 (세로 화면은 뒤로 물러나 테이블 전체를 담는다)
  const port=(cv.clientHeight/Math.max(1,cv.clientWidth))>1.05;
  const yaw=(port?.16:.26)+Math.sin(t*.16)*.11, pitch=(port?.60:.40)+Math.sin(t*.21)*.012, dist=port?18.2:10.9;
  PV.cam.position.set(Math.sin(yaw)*dist*Math.cos(pitch),Math.sin(pitch)*dist+.7,Math.cos(yaw)*dist*Math.cos(pitch));
  PV.cam.lookAt(port?0:-.35,port?.85:.72,0);
  // 타워 부유
  b.T3.forEach((o,i)=>{o.sym.position.y=1.02+Math.sin(t*1.1+i*1.7)*.04;o.sym.rotation.y=Math.sin(t*.35+i)*.45+i*.8;o.glow.material.opacity=.3+Math.sin(t*1.6+i)*.14});
  // 룰렛
  b.wheel.rotation.y=t*.55;
  // 슬롯 릴 (1.4초 회전 → 2.6초 정지)
  const cyc=t%4.2, spin=cyc<1.4;
  b.reels.forEach((r,i)=>{const idx=Math.floor((t*(spin?16:0)+i*2))%b.reelImgs.length;
    if(b.reelImgs.length&&b.reelImgs[idx]&&b.reelImgs[idx].complete){if(r.material.map!==b.reelImgs[idx].__tex){const m=r.material;
      if(!b.reelImgs[idx].__tex)b.reelImgs[idx].__tex=new THREE.CanvasTexture(b.reelImgs[idx]);
      m.map=b.reelImgs[idx].__tex;m.needsUpdate=true}}
    r.position.y=1.35+(spin?Math.sin(t*30+i)*.02:0)});
  // 네온 깜빡임
  b.sign.material.opacity=.86+(Math.sin(t*2.4)>-.85?.14:.02);
  // 파티클
  b.pts.rotation.y=t*.05;try{pvV11Anim(b.sc,t)}catch(e){}
  // 30fps 캡
  PV.acc=(PV.acc||0)+dt;
  if(PV.acc>=1/30){PV.acc=0;PV.R.render(b.sc,PV.cam)}
  PV.raf=requestAnimationFrame(pvLoop);
}
window.addEventListener('resize',()=>{if(PV.ok&&!PV.off)pvResize()},{passive:true});
// ================= v11 · L. 로비 3D 디오라마 디테일링 =================
// 팔각 테이블 베벨 링 + 골드 스터드 48 + 네온 인레이 + 코너 큐빅,
// 3D 슬롯 릴 드럼, 칩 트레이, 배경 스카이라인, 스포트 콘, 부유 골드 모트
function pvV11(b){
  const sc=b.sc;b.reels.forEach(r=>r.visible=false);
  const G=new THREE.Group();sc.add(G);
  const gcache2=(k,f)=>{let g=GC11.get(k);if(!g){g=f();GC11.set(k,g)}return g};
  // --- 1) 테이블 베벨 링 (아래→위 3단 몰딩) ---
  const mold=[new THREE.CylinderGeometry(3.86,3.94,.10,8,1,true),new THREE.CylinderGeometry(3.78,3.86,.07,8,1,true),new THREE.CylinderGeometry(3.70,3.78,.05,8,1,true)];
  mold.forEach((g,i)=>{const m=new THREE.Mesh(g,vpbr('darkWood',{color:0x8a5a34}));m.rotation.y=Math.PI/8;m.position.y=.30+i*.001;m.castShadow=m.receiveShadow=true;G.add(m)});
  // --- 2) 골드 스터드 48 (InstancedMesh 1드로우) ---
  {const n=48,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.034,8,6),vpbr('gold'),n);const Mx=new THREE.Matrix4();
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=3.80;Mx.makeTranslation(Math.cos(a)*r,.395,Math.sin(a)*r);im.setMatrixAt(i,Mx)}
   im.instanceMatrix.needsUpdate=true;G.add(im)}
  // --- 3) 네온 인레이 튜브 + 코너 큐빅 8 ---
  {const tube=new THREE.Mesh(new THREE.TorusGeometry(3.66,.014,6,8),vpbr('neon',{emissive:0xff3df2,emissiveIntensity:.75}));
   tube.rotation.x=-Math.PI/2;tube.rotation.z=Math.PI/8;tube.position.y=.352;G.add(tube);
   for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8,q=new THREE.Mesh(gcache2('pv.gem',()=>new THREE.OctahedronGeometry(.085,0)),vpbr('gold'));
     q.position.set(Math.cos(a)*3.74,.44,Math.sin(a)*3.74);q.scale.y=1.5;q.rotation.y=a;q.castShadow=true;G.add(q)}}
  // --- 4) 칩 트레이 + 스택 (레이 위) ---
  {const tray=new THREE.Mesh(new THREE.BoxGeometry(1.05,.06,.34),vpbr('blackLeather'));tray.position.set(-1.1,.42,-2.55);tray.rotation.y=.18;G.add(tray);
   const C=[0xd7263d,0x2f6fdf,0x1c7a58,0xe8b84a,0x8a2be2];
   for(let i=0;i<5;i++){for(let h=0;h<3+((i*7)%4);h++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.055,18),vpbr('glassChip',{color:C[i]}));
     m.position.set(-1.45+i*.18,.47+h*.058,-2.55);m.castShadow=true;G.add(m)}}}
  // --- 5) 배경 스카이라인 (벽 앞 대형 백드롭 1장) ---
  {const skyTex=vtcache('pv.sky',()=>{const W=1024,H=320,c=vcnv(W,H),x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120a1e');g.addColorStop(.55,'#1b1028');g.addColorStop(1,'#0a0710');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='rgba(255,220,170,.85)';x.beginPath();x.arc(760,60,26,0,7);x.fill();
    const rr=vrng(91);for(let i=0;i<34;i++){const w=18+rr()*46,h=60+rr()*180,bx=i*31-8,by=H-h;x.fillStyle='#0b0714';x.fillRect(bx,by,w,h);
      x.fillStyle='rgba(255,206,130,.75)';for(let yy=by+10;yy<H-8;yy+=12)for(let xx=bx+6;xx<bx+w-6;xx+=10)if(rr()>.45)x.fillRect(xx,yy,3,5)}
    return vctex(c,{wrap:false})});
   const sky=new THREE.Mesh(new THREE.PlaneGeometry(16,5),new THREE.MeshBasicMaterial({map:skyTex,transparent:true}));
   sky.position.set(0,2.2,-6.41);G.add(sky)}
  // --- 6) 스포트 콘 2개 (램프 아래) ---
  {const cm=new THREE.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.04,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
   for(const[lx,lz]of[[-1.9,.7],[2.0,-.5]]){const cone=new THREE.Mesh(new THREE.ConeGeometry(1.15,3.1,20,1,true),cm);cone.position.set(lx,1.55,lz);G.add(cone)}}
  // --- 7) 3D 슬롯 릴 드럼 3개 ---
  {const strip=vtcache('pv.reel',()=>{const c=vcnv(640,128),x=c.getContext('2d');x.fillStyle='#f7f2e4';x.fillRect(0,0,640,128);
    const ks=['seven','bell','cherry','dia','lemon'];ks.forEach((k,i)=>{x.save();x.beginPath();x.rect(i*128,0,128,128);x.clip();x.translate(i*128+64,64);sym(x,k,0,0,150);x.restore();
      x.strokeStyle='#c9b99a';x.lineWidth=3;x.strokeRect(i*128+2,2,124,124)});
    return vctex(c,{rep:[1,1]})});
   const sm=new THREE.MeshPhysicalMaterial({map:strip,roughness:.42,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.7});
   const drums=[];for(let i=0;i<3;i++){const grp=new THREE.Group();grp.position.set(-.4-.31+i*.31,1.45,-4.32);
     const d=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.3,5,1,false),sm);d.rotation.z=Math.PI/2;grp.add(d);
     const bez=new THREE.Mesh(new THREE.TorusGeometry(.2,.022,6,16),vpbr('gold'));bez.rotation.y=Math.PI/2;grp.add(bez);G.add(grp);drums.push(grp)}
   sc.userData.v11drums=drums;sc.userData.v11strip=sm}
  // --- 8) 부유 골드 모트 ---
  {const n=90,g=new THREE.BufferGeometry(),p=new Float32Array(n*3);
   for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*11;p[i*3+1]=.3+Math.random()*3.4;p[i*3+2]=(Math.random()-.5)*9}
   g.setAttribute('position',new THREE.BufferAttribute(p,3));
   const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd9a0,size:.035,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));
   G.add(pts);sc.userData.v11motes=pts}
  return G}
function pvV11Anim(sc,t){
  const d=sc.userData.v11drums;if(d){const cyc=t%4.2,spin=cyc<1.5;
    d.forEach((g,i)=>{g.rotation.x=spin?t*(6+i*1.2):Math.round(t*2)*0+i*.7})}
  const m=sc.userData.v11motes;if(m)m.rotation.y=t*.06;
}

// ==================== v11 · D/E 킷 (Claude Pro 설계·검증) ====================
// ================= v11 · 공용: 지오메트리 병합·캐시 =================
// 병합 지오메트리는 (종류·레벨·경로·GFX) 키로 캐시 → 같은 타워 20개가 GPU 버퍼 공유. 레벨업 시 t.g 제거만, dispose 금지
const GC11=new Map();const gcache=(k,f)=>{let g=GC11.get(k);if(!g){g=f();GC11.set(k,g)}return g};
const _q11=new THREE.Quaternion(),_e11=new THREE.Euler(),_p11=new THREE.Vector3(),_s11=new THREE.Vector3();
function M11(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){return new THREE.Matrix4().compose(_p11.set(x,y,z),_q11.setFromEuler(_e11.set(rx,ry,rz)),_s11.set(sx,sy,sz))}
// parts: [[geometry, Matrix4, Color?], ...] → 비인덱스 단일 BufferGeometry (Color 있으면 vertex color 포함)
function mergeGeo(parts){let n=0;const pre=parts.map(([g,m,c])=>{const x=g.index?g.toNonIndexed():g.clone();x.applyMatrix4(m);n+=x.attributes.position.count;g.dispose();return[x,c]});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=parts.some(p=>p[2])?new Float32Array(n*3):null;let o=0;
  for(const[x,c]of pre){const p=x.attributes.position,cnt=p.count;P.set(p.array,o*3);if(x.attributes.normal)N.set(x.attributes.normal.array,o*3);if(x.attributes.uv)U.set(x.attributes.uv.array,o*2);
    if(C){const r=c?c.r:1,g=c?c.g:1,b=c?c.b:1;for(let i=0;i<cnt;i++){const k=(o+i)*3;C[k]=r;C[k+1]=g;C[k+2]=b}}o+=cnt;x.dispose()}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));
  if(C)g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeBoundingSphere();return g}
const LOW=()=>VGFXQ()==='low';
// r128: Color 헥스는 리니어로 해석됨 → sRGB 출력에서 채도 빠짐. 버텍스/발광 색은 변환해서 사용
const lin=h=>{const c=new THREE.Color(h);if(VTEXCFG.srgb)c.convertSRGBToLinear();return c};
VPBR.gunmetal={phys:0,color:0x9aa2b4,metalness:.9,roughness:1,tex:'chrome',envMapIntensity:1.15};
VPBR.darkMetal={phys:0,color:0x3c3e4a,metalness:.55,roughness:.38,envMapIntensity:1.0};

// ================= v11 · D. 타워 모델 =================
const TCOL={cherry:0xff3355,lemon:0xffe14a,bell:0xffb43a,dia:0x5fe7ff,seven:0xff2e88,cannon:0xff7a1a,storm:0x9b7bff,crystal:0xa8f0ff};
const TMYTH={cannon:1,storm:1,crystal:1};
const TY={neck:.48,turret:.74,core:1.2,mark:1.62}; // 높이 기준(전체 ~1.6)
const TMAT={};const tmat=(k,f)=>TMAT[k]||(TMAT[k]=f());
// 받침(다층 베벨 Lathe) — 일반: 32각 원형 / 신화: 6각. v13 A-3: 타입별 받침 장식(병합 1드로우 유지)
function towerBaseGeo(myth,type){const low=LOW(),seg=myth?6:low?16:32;return gcache(`tw.base:${myth?1:0}:${myth?'':type}:${low?1:0}`,()=>{const P=[];
  const pr=[[0,0],[.47,0],[.49,.02],[.49,.09],[.46,.12],[.41,.12],[.41,.16],[.38,.19],[.33,.2],[.31,.23],[.31,.4],[.34,.42],[.34,.46],[.22,.48],[0,.48]].map(([x,y])=>new THREE.Vector2(x,y));
  P.push([new THREE.LatheGeometry(pr,seg),M11(0,0,0,0,myth?Math.PI/6:0)]);
  P.push([new THREE.CylinderGeometry(.1,.13,TY.turret-TY.neck,12),M11(0,(TY.neck+TY.turret)/2)]);
  if(!myth){
    if(type==='cherry'){P.push([new THREE.BoxGeometry(.56,.05,.5),M11(0,.02,0)],[new THREE.BoxGeometry(.58,.045,.055),M11(0,.055,.245)],[new THREE.BoxGeometry(.58,.045,.055),M11(0,.055,-.245)])} // 과일 상자(크림 스트라이프)
    else if(type==='lemon'){for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P.push([new THREE.BoxGeometry(.035,.085,.1),M11(Math.cos(a)*.47,.075,Math.sin(a)*.47,0,-a)])}} // 즙 짜기 홈 6
    else if(type==='bell'){for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4;P.push([new THREE.CylinderGeometry(.024,.032,.24,8),M11(Math.cos(a)*.40,.3,Math.sin(a)*.40)])}
      P.push([new THREE.ConeGeometry(.36,.16,8,1,true),M11(0,.5,0,0,Math.PI/4)])} // 종탑 기둥 4 + 지붕
    else if(type==='dia'){for(let i=0;i<4;i++){const a=i/4*Math.PI*2;P.push([new THREE.BoxGeometry(.06,.055,.24),M11(Math.cos(a)*.44,.13,Math.sin(a)*.44,0,-a)])}} // 광산 수레 테두리 4
    else if(type==='seven'){P.push([new THREE.BoxGeometry(.5,.15,.05),M11(0,.27,.43)]);for(let i=0;i<3;i++)P.push([new THREE.BoxGeometry(.11,.11,.035),M11(-.14+i*.14,.27,.46)])} // 미니 슬롯 창 3
  }
  return mergeGeo(P)})}
// 골드 트림·리벳 8개·(신화) 스파이크 3개
function towerGoldGeo(myth){const low=LOW();return gcache(`tw.gold:${myth?1:0}:${low?1:0}`,()=>{const P=[];
  P.push([new THREE.TorusGeometry(myth?.47:.44,.016,6,myth?6:40),M11(0,.12,0,Math.PI/2,0,myth?Math.PI/6:0)],[new THREE.TorusGeometry(.335,.014,6,myth?6:36),M11(0,.44,0,Math.PI/2,0,myth?Math.PI/6:0)]);
  if(!low)for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;P.push([new THREE.SphereGeometry(.022,8,6),M11(Math.cos(a)*.475,.055,Math.sin(a)*.475)])}
  if(myth)for(let i=0;i<3;i++){const a=i/3*Math.PI*2+Math.PI/2;P.push([new THREE.ConeGeometry(.045,.22,6),M11(Math.cos(a)*.43,.24,Math.sin(a)*.43,0,0,0)])}
  return mergeGeo(P)})}
// 레벨 링(발광) — 기둥에 l개
function towerRingGeo(l){return gcache(`tw.ring:${l}`,()=>{const P=[];for(let i=0;i<l;i++)P.push([new THREE.TorusGeometry(.318,.011,6,40),M11(0,.255+i*.033,0,Math.PI/2)]);return mergeGeo(P)})}
// 포탑 — 포신은 로컬 +X. 반환 tip = 총구 x. v13 A-3: 8종 모두 다른 실루엣
const TURRET_TIP={cherry:.42,lemon:.34,bell:.33,dia:.38,seven:.44,cannon:.35,storm:.25,crystal:.33};
function towerTurretGeo(type,path,lv){const low=LOW(),myth=!!TMYTH[type],twin=path===1&&!myth,l3=(lv|0)>=3;return gcache(`tw.tur:${type}:${twin?1:0}:${l3?1:0}:${low?1:0}`,()=>{const P=[];
  P.push([new THREE.CylinderGeometry(.15,.19,.13,16),M11(0,0,0,0,Math.PI/16)],[new THREE.CylinderGeometry(.1,.16,.05,16),M11(0,.09,0,0,Math.PI/16)]); // 공용 하우징
  const barrel=(z,len=.3,rad=.04)=>{P.push([new THREE.CylinderGeometry(rad*.8,rad,len,12),M11(.12+len/2,.02,z,0,0,-Math.PI/2)],
    [new THREE.CylinderGeometry(rad*1.35,rad*1.35,.055,12),M11(.12+len-.04,.02,z,0,0,-Math.PI/2)])};
  if(type==='cherry'){twin?(barrel(-.06,.32,.036),barrel(.06,.32,.036)):barrel(0,.32,.04); // 쌍열 체리 포
    for(const z of twin?[-.06,.06]:[0])P.push([new THREE.SphereGeometry(.055,12,10),M11(.42,.02,z)])}
  else if(type==='lemon'){P.push([new THREE.ConeGeometry(.075,.24,14),M11(.2,.02,0,0,0,-Math.PI/2)], // 레몬 산성 분사기
    [new THREE.CylinderGeometry(.07,.07,.18,12),M11(-.06,.13,0,0,0,Math.PI/2)],[new THREE.TorusGeometry(.07,.014,6,14),M11(.02,.13,.02,0,Math.PI/2)]);
    if(l3)P.push([new THREE.SphereGeometry(.04,8,6),M11(.15,.13,.02)])}
  else if(type==='bell'){const bp=[[0,.06],[.09,.05],[.12,0],[.16,-.09],[.2,-.13],[.2,-.16],[0,-.16]].map(([x,y])=>new THREE.Vector2(x,y)); // 종 박격포
    P.push([new THREE.LatheGeometry(bp,16),M11(.2,.02,0,0,0,-Math.PI/2)],[new THREE.SphereGeometry(.035,10,8),M11(.34,.02,0)],[new THREE.BoxGeometry(.04,.03,.1),M11(.16,-.05,0)])}
  else if(type==='dia'){P.push([new THREE.OctahedronGeometry(.1),M11(.22,.02,0,0,0,0,1.5,1,1)], // 프리즘 레이저
    [new THREE.TorusGeometry(.1,.014,6,18),M11(.3,.02,0,0,Math.PI/2)],[new THREE.TorusGeometry(.07,.01,6,14),M11(.36,.02,0,0,Math.PI/2)])}
  else if(type==='seven'){P.push([new THREE.CylinderGeometry(.07,.07,.16,6),M11(.06,.02,0,0,0,Math.PI/2)],[new THREE.CylinderGeometry(.032,.04,.34,12),M11(.26,.02,0,0,0,-Math.PI/2)], // 리볼버 세븐
    [new THREE.TorusGeometry(.05,.012,6,12,Math.PI),M11(.1,-.04,0,0,0,Math.PI)])}
  else if(type==='cannon'){P.push([new THREE.CylinderGeometry(.07,.088,.3,14),M11(.17,.03,0,0,0,-Math.PI/2)],[new THREE.TorusGeometry(.082,.022,6,16),M11(.32,.03,0,0,Math.PI/2)])} // 금 대포
  else if(type==='storm'){for(let i=0;i<3;i++)P.push([new THREE.TorusGeometry(.085-i*.015,.014,6,20),M11(0,.15+i*.05,0,Math.PI/2)]); // 폭풍 코일
    for(let i=0;i<3;i++){const a=i/3*Math.PI*2;P.push([new THREE.BoxGeometry(.22,.012,.035),M11(.08,.06,0,0,a,0)])}
    P.push([new THREE.CylinderGeometry(.012,.012,.2,6),M11(0,.2,0)],[new THREE.CylinderGeometry(.026,.03,.2,10),M11(.14,.02,0,0,0,-Math.PI/2)])}
  else{for(let i=0;i<3;i++){const a=i/3*Math.PI*2;P.push([new THREE.ConeGeometry(.022,.24,5),M11(.2,.02+Math.cos(a)*.045,Math.sin(a)*.045,0,0,-Math.PI/2)])}} // 크리스탈 집속 뿔 3
  if(!low&&l3)P.push([new THREE.BoxGeometry(.05,.05,.24),M11(-.03,-.01,0)],[new THREE.BoxGeometry(.05,.05,.24),M11(-.03,.06,0)]); // Lv3+ 윙
  return mergeGeo(P)})}
// 부유 코어(심볼) — vertex color로 줄기·잎·불꽃 색 구분, 1 드로우
function towerCoreGeo(type){return gcache(`tw.core:${type}`,()=>{const C=lin,P=[];
  if(type==='cherry'){P.push([new THREE.SphereGeometry(.09,16,12),M11(-.065,-.03,0),C(0xff2a40)],[new THREE.SphereGeometry(.09,16,12),M11(.065,-.05,.02),C(0xff2a40)],[new THREE.CylinderGeometry(.011,.011,.17,6),M11(-.03,.06,0,0,0,.45),C(0x3fa34a)],[new THREE.CylinderGeometry(.011,.011,.17,6),M11(.04,.05,0,0,0,-.4),C(0x3fa34a)],[new THREE.SphereGeometry(.05,8,6),M11(.03,.14,0,0,0,.6,1.4,.4,.8),C(0x5fd35a)])}
  else if(type==='lemon'){P.push([new THREE.SphereGeometry(.12,18,12),M11(0,0,0,0,0,0,1.3,1,1),C(0xffe14a)],[new THREE.ConeGeometry(.035,.06,10),M11(.17,0,0,0,0,-Math.PI/2),C(0xffd23f)],[new THREE.ConeGeometry(.035,.06,10),M11(-.17,0,0,0,0,Math.PI/2),C(0xffd23f)],[new THREE.SphereGeometry(.04,8,6),M11(0,.12,0,0,0,.5,1.5,.4,.8),C(0x5fd35a)])}
  else if(type==='bell'){const pr=[[0,.13],[.05,.12],[.08,.06],[.1,-.04],[.14,-.1],[.15,-.12],[0,-.12]].map(([x,y])=>new THREE.Vector2(x,y));P.push([new THREE.LatheGeometry(pr,20),M11(),C(0xffc24a)],[new THREE.SphereGeometry(.035,10,8),M11(0,-.13,0),C(0xfff1a8)],[new THREE.TorusGeometry(.03,.01,6,12),M11(0,.15,0),C(0xffd27a)])}
  else if(type==='dia'){P.push([new THREE.OctahedronGeometry(.14,0),M11(0,0,0,0,Math.PI/4,0,1,1.35,1),C(0x7ff0ff)],[new THREE.OctahedronGeometry(.07,0),M11(0,0,0,0,0,0,1,1.35,1),C(0xffffff)])}
  else if(type==='seven'){const s=new THREE.Shape();s.moveTo(-.11,.13);s.lineTo(.12,.13);s.lineTo(.12,.08);s.lineTo(-.01,-.14);s.lineTo(-.075,-.14);s.lineTo(.05,.075);s.lineTo(-.11,.075);s.lineTo(-.11,.13);
    const ex=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelThickness:.012,bevelSize:.01,bevelSegments:2});P.push([ex,M11(0,0,-.025),C(0xff2e88)])}
  else if(type==='cannon'){P.push([new THREE.SphereGeometry(.12,16,12),M11(),C(0x2a2a32)],[new THREE.CylinderGeometry(.035,.04,.05,10),M11(0,.12,0),C(0x8a8a92)],[new THREE.CylinderGeometry(.008,.008,.08,5),M11(.02,.17,0,0,0,-.4),C(0xc9b99a)],[new THREE.SphereGeometry(.03,8,6),M11(.04,.21,0),C(0xffb43a)])}
  else if(type==='storm'){P.push([new THREE.IcosahedronGeometry(.1,0),M11(),C(0xc8b8ff)]);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P.push([new THREE.ConeGeometry(.025,.12,5),M11(Math.cos(a)*.12,(i%2?.04:-.04),Math.sin(a)*.12,0,-a,-Math.PI/2),C(0x9b7bff)])}}
  else{P.push([new THREE.OctahedronGeometry(.1,0),M11(0,.03,0,0,0,0,1,1.8,1),C(0xd8f8ff)],[new THREE.OctahedronGeometry(.06,0),M11(.08,-.04,.02,0,0,-.5,1,1.8,1),C(0xa8f0ff)],[new THREE.OctahedronGeometry(.055,0),M11(-.07,-.05,-.03,0,0,.5,1,1.8,1),C(0x7fd8ff)])}
  return mergeGeo(P)})}
// 궤도 링 + 오브 3개 (Lv5는 두 번째 링 추가)
function towerOrbitGeo(l){return gcache(`tw.orb:${l>=5?1:0}`,()=>{const P=[[new THREE.TorusGeometry(.3,.008,4,48),M11(0,0,0,Math.PI/2)]];
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2;P.push([new THREE.SphereGeometry(.028,8,6),M11(Math.cos(a)*.3,0,Math.sin(a)*.3)])}
  if(l>=5)P.push([new THREE.TorusGeometry(.36,.007,4,48),M11(0,0,0,Math.PI/2+.9,0,0)],[new THREE.TorusGeometry(.36,.007,4,48),M11(0,0,0,Math.PI/2-.9,0,0)]);return mergeGeo(P)})}
const towerGlow=col=>tmat('glow:'+col,()=>new THREE.MeshBasicMaterial({color:glowCol(col),toneMapped:false}));
const towerCoreMat=type=>tmat('core:'+type,()=>new THREE.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,metalness:.15,roughness:.16,clearcoat:LOW()?0:1,clearcoatRoughness:.05,emissive:lin(TCOL[type]),emissiveIntensity:.45,envMapIntensity:1.1}));
const towerFlashMat=col=>tmat('flash:'+col,()=>new THREE.MeshBasicMaterial({color:lin(col).lerp(new THREE.Color(1,1,1),.45).multiplyScalar(2.4),transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
const towerFlashGeo=()=>gcache('tw.flash',()=>mergeGeo([[new THREE.PlaneGeometry(.26,.12),M11(.13,0,0)],[new THREE.PlaneGeometry(.26,.12),M11(.13,0,0,Math.PI/2)],[new THREE.CircleGeometry(.07,8),M11(.01,0,0,0,Math.PI/2)]]));
const sh=(o,c=true,r=true)=>{o.castShadow=c;o.receiveShadow=r;return o};

// buildTower(t) — t.g를 새로 만들어 반환(호출부에서 scene.add). 드로우: 받침1+골드1+링1+포탑1+코어1+궤도1 = 6 (low 5, 장비 마크 +1)
function buildTower(t){const type=t.t,col=TCOL[type]||0xffffff,myth=!!TMYTH[type],low=LOW(),l=Math.max(1,Math.min(5,t.l|0||1)),g=new THREE.Group();
  g.position.set(t.x,0,t.z);if(t.c==null)t.c=Math.random()*6.28;if(t.r==null)t.r=Math.random()*6.28;if(t.bs==null)t.bs=1.5+l*.05;
  g.add(sh(new THREE.Mesh(towerBaseGeo(myth,t.t),vpbr('darkMetal'))));
  g.add(sh(new THREE.Mesh(towerGoldGeo(myth),vpbr(myth?'roseGold':'gold')),true,false));
  const ring=new THREE.Mesh(towerRingGeo(l),towerGlow(col));g.add(ring);
  const yaw=new THREE.Group();yaw.position.y=TY.turret;g.add(yaw);const gun=sh(new THREE.Mesh(towerTurretGeo(type,t.path,l),vpbr('gunmetal')),true,false);yaw.add(gun);
  const flash=new THREE.Mesh(towerFlashGeo(),towerFlashMat(col));flash.position.set(TURRET_TIP[type]||.39,.02,0);flash.visible=false;gun.add(flash);
  if(l>=5&&!myth){const cr=add(GEO.crown,vpbr('gold'),0,.52,0,g);cr.castShadow=false;cr.rotation.y=Math.PI/8} // v13 A-3: Lv5 크라운
  const core=new THREE.Mesh(towerCoreGeo(type),towerCoreMat(type));core.position.y=TY.core;g.add(core);
  let orb=null;if(!low){orb=new THREE.Mesh(towerOrbitGeo(l),towerGlow(col));orb.position.y=TY.core;orb.rotation.x=.38;orb.scale.setScalar(1.35);g.add(orb)}
  let mark=null;if(t.gear&&t.gear.length){mark=new THREE.Mesh(gcache('tw.mark',()=>new THREE.OctahedronGeometry(.06,0)),vpbr('gold'));mark.position.y=TY.mark;g.add(mark)}
  t.g=g;t.sym=core;t.halo=null;t.mark=mark;t.orbs=[];t.kick=t.kick||0;
  let glow=null;if(!low){glow=new THREE.Sprite(glowSpriteMat(col));glow.scale.set(.95,.95,1);glow.position.y=TY.core;g.add(glow)}
  t.v11={yaw,gun,flash,ring,core,orb,glow,yawA:Math.random()*6.28,la:null,idle:9,fl:0};g.userData.tw=t;scene.add(g);try{disc('t:'+t.t)}catch(_e){}return g}

// towerAnim(now,dt,towers) — render 루프에서 기존 t.sym/halo/mark/orbs 애니메이션 줄을 이 한 줄로 교체
// 사용 필드: t.kick(.15에서 감소; 여기서 감소시키므로 기존 kick 감소 코드는 삭제), t.aim(update 발사 시 ang 저장)
function towerAnim(now,dt,towers){for(const t of towers){const v=t.v11;if(!v)continue;
  if(t.kick>0)t.kick=Math.max(0,t.kick-dt);const k=Math.min(1,(t.kick||0)/.15),ke=k*k*(3-2*k);
  if(t.aim!=null&&t.aim!==v.la){v.la=t.aim;v.idle=0}else v.idle+=dt;
  const tgt=v.idle<2.2&&t.aim!=null?-t.aim:v.yawA+dt*.35;let d=tgt-v.yawA;d=Math.atan2(Math.sin(d),Math.cos(d));v.yawA+=d*Math.min(1,dt*(v.idle<2.2?14:3));v.yaw.rotation.y=v.yawA;
  v.gun.position.x=-ke*.075;v.gun.position.y=ke*.012; // 포탑 후퇴
  if(k>.6){v.flash.visible=true;const s=.7+Math.random()*.6;v.flash.scale.set(s,s,s);v.flash.rotation.x=Math.random()*3}else v.flash.visible=false; // 총구 플래시
  v.ring.scale.setScalar(1+ke*.09);if(v.glow)v.glow.scale.setScalar(.95*(1+ke*.45)); // 링 펄스
  v.core.rotation.y=now*1.2+t.c;v.core.position.y=TY.core+Math.sin(now*2+t.r)*.035+ke*.05;v.core.scale.setScalar(t.bs*(1+ke*.22));
  if(v.orb){v.orb.rotation.y=now*.9+t.c;v.orb.rotation.z=Math.sin(now*.7+t.r)*.12}
  if(t.mark)t.mark.position.y=TY.mark+Math.sin(now*5)*.06,t.mark.rotation.y=now*2}}

// ================= v11 · E. 적/보스 모델 =================
// enemyModel(k,K) — K=KINDS[k] (c, rim, r 사용). 반환 M {root, chip, ...} → spawn에서:
//   const M=enemyModel(k,K); e.g.add(M.root); e.chip=M.chip; e.m=M;   (기존 칩·눈알 생성 코드 대체)
// 제거 시: enemyShatter(e,scene) 후 enemyRelease(e)  (모델 풀 반환 → GC 0)
const EPOOL={},SHARDS=[];
const cssCol=c=>'#'+new THREE.Color(c).getHexString();
// 칩 엣지: 6개 인서트 스트라이프 알베도 + 세로 홈 노멀
function chipEdgeTex(c,rim){return vtcache(`chip.e:${cssCol(c)}:${cssCol(rim)}`,()=>{const w=256,h=32,a=vcnv(w,h),x=a.getContext('2d');x.fillStyle=cssCol(c);x.fillRect(0,0,w,h);
  for(let i=0;i<6;i++){const x0=i*w/6+8;x.fillStyle='#f6ecd6';x.fillRect(x0,0,w/12,h);x.fillStyle=cssCol(rim);x.fillRect(x0+4,0,w/12-8,h)}
  x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,w,3);x.fillRect(0,h-3,w,3);return vctex(a)})}
function chipEdgeNormal(){return vtcache('chip.en',()=>{const w=256,h=32,c=vcnv(w,h),x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,w,h);
  for(let i=0;i<48;i++){const g=x.createLinearGradient(i*w/48,0,(i+1)*w/48,0);g.addColorStop(0,'#555');g.addColorStop(.5,'#bbb');g.addColorStop(1,'#555');x.fillStyle=g;x.fillRect(i*w/48,3,w/48,h-6)}
  return vctex(vh2n(c,2.4),{color:false})})}
function chipFaceTex(c,rim){return vtcache(`chip.f:${cssCol(c)}:${cssCol(rim)}`,()=>{const w=128,a=vcnv(w),x=a.getContext('2d'),m=w/2;x.fillStyle=cssCol(c);x.fillRect(0,0,w,w);
  x.strokeStyle='#f6ecd6';x.lineWidth=7;x.setLineDash([12,10]);x.beginPath();x.arc(m,m,m-7,0,7);x.stroke();x.setLineDash([]);x.strokeStyle=cssCol(rim);x.lineWidth=3;x.beginPath();x.arc(m,m,m-22,0,7);x.stroke();
  x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.arc(m,m,m-26,0,7);x.fill();return vctex(a,{wrap:false})})}
// 기존 CHIP(k) 반환형(머티리얼 배열 / 머티리얼 / 텍스처) 모두 수용. 측면은 항상 v11 엣지(노멀맵)
function chipMats(k,K){return tmat('chip:'+k,()=>{const gold=k==='gold',side=gold?vpbr('gold'):new THREE.MeshPhysicalMaterial({map:chipEdgeTex(K.c,K.rim),normalMap:LOW()?null:chipEdgeNormal(),normalScale:new THREE.Vector2(.5,.5),roughness:.3,clearcoat:LOW()?0:.8,clearcoatRoughness:.15,envMapIntensity:.9});
  let top=null;try{const c=typeof CHIP==='function'?CHIP(k):null;if(Array.isArray(c))top=c[1]||c[0];else if(c&&c.isMaterial)top=c;else if(c&&c.isTexture)top=new THREE.MeshPhysicalMaterial({map:c,roughness:.3,clearcoat:.8,clearcoatRoughness:.15})}catch(e){}
  if(!top)top=new THREE.MeshPhysicalMaterial({map:chipFaceTex(K.c,K.rim),roughness:.28,clearcoat:LOW()?0:.9,clearcoatRoughness:.12,envMapIntensity:.9});return[side,top,top]})}
const visorMat=()=>tmat('visor',()=>new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}));
const legMat=()=>tmat('leg',()=>new THREE.MeshStandardMaterial({color:0x1a1a22,metalness:.6,roughness:.4}));
const capeMat=()=>tmat('cape',()=>new THREE.MeshStandardMaterial({color:lin(0x8a0f24),roughness:.7,side:THREE.DoubleSide,emissive:0x2a0008}));
// 바이저(+X 정면 호) + 눈 2개 — 하나의 지오메트리, vertex color HDR → 블룸
function visorGeo(r,h,rim){return gcache(`en.vis:${r.toFixed(2)}:${h}:${cssCol(rim)}`,()=>{const vc=lin(rim).multiplyScalar(2.2),ey=new THREE.Color(4,4,4),R=r*.66,tb=Math.max(.04,r*.13),P=[[new THREE.TorusGeometry(R,tb,6,20,1.7),M11(0,h/2+tb*.6,0,-Math.PI/2,0,-.85),vc]];
  for(const s of[-1,1])P.push([new THREE.SphereGeometry(tb*1.05,10,8),M11(Math.cos(s*.34)*R,h/2+tb*1.35,Math.sin(s*.34)*R,0,0,0,1,.75,1.25),ey]);return mergeGeo(P)})}
function shoulderGeo(r,h){return gcache(`en.sh:${r.toFixed(2)}:${h}`,()=>{const P=[];for(const s of[-1,1]){P.push([new THREE.SphereGeometry(r*.22,12,8,0,Math.PI*2,0,Math.PI/2),M11(-r*.1,h/2-.01,s*r*.88,0,0,0,1.25,.6,.9)],[new THREE.ConeGeometry(.02,.07,6),M11(-r*.1,h/2+r*.13,s*r*.88)])}return mergeGeo(P)})}
function legGeo(r){return gcache(`en.leg:${r.toFixed(2)}`,()=>mergeGeo([[new THREE.SphereGeometry(1,10,8),M11(.02,0,0,0,0,0,r*.34,.045,r*.2)],[new THREE.CylinderGeometry(.02,.02,.06,6),M11(0,.04,0)]]))}
function crownGeo(r,h){return gcache(`en.crown:${r.toFixed(2)}:${h}`,()=>{const P=[[new THREE.CylinderGeometry(r*.42,r*.46,.08,20,1,true),M11(0,h/2+.04,0)]];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;P.push([new THREE.ConeGeometry(.04,.12,6),M11(Math.cos(a)*r*.44,h/2+.13,Math.sin(a)*r*.44)],[new THREE.SphereGeometry(.022,8,6),M11(Math.cos(a)*r*.44,h/2+.2,Math.sin(a)*r*.44)])}return mergeGeo(P)})}
function crackGeo(r,h){return gcache(`en.crk:${r.toFixed(2)}`,()=>{const P=[];let x=-r*.8,z=0;for(let i=0;i<6;i++){const nx=x+r*.28,nz=(i%2?1:-1)*r*.12,L=Math.hypot(nx-x,nz-z);P.push([new THREE.BoxGeometry(L,.012,.03),M11((x+nx)/2,h/2+.004,(z+nz)/2,0,-Math.atan2(nz-z,nx-x),0)]);x=nx;z=nz}return mergeGeo(P)})}
function plateGeo(r,h){return gcache(`en.pl:${r.toFixed(2)}`,()=>mergeGeo([[new THREE.CylinderGeometry(r*.5,r*.5,.04,6),M11(r*.95,h/2+.06,0,0,0,Math.PI/2)],[new THREE.TorusGeometry(r*.5,.014,4,6),M11(r*.975,h/2+.06,0,0,Math.PI/2)]]))}
// v13 · A-4 적 9종 실루엣 키트 파트
function miniEyeGeo(r,h){return gcache(`en.minieye:${r.toFixed(2)}:${h}`,()=>{const ey=new THREE.Color(4,4,4),P=[];for(const s of[-1,1])P.push([new THREE.SphereGeometry(r*.25,10,8),M11(r*.64,h/2+.03,s*r*.36,0,0,0,1,.95,1.2),ey]);return mergeGeo(P)})}
function visor4Geo(r,h,rim){return gcache(`en.vis4:${r.toFixed(2)}:${h}:${cssCol(rim)}`,()=>{const vc=lin(rim).multiplyScalar(2.2),ey=new THREE.Color(4,4,4),R=r*.66,tb=Math.max(.04,r*.13),P=[[new THREE.TorusGeometry(R,tb,6,20,1.7),M11(0,h/2+tb*.6,0,-Math.PI/2,0,-.85),vc]];
  for(const s of[-1,1]){P.push([new THREE.SphereGeometry(tb*1.05,10,8),M11(Math.cos(s*.34)*R,h/2+tb*1.35,Math.sin(s*.34)*R,0,0,0,1,.75,1.25),ey],[new THREE.SphereGeometry(tb*.8,8,6),M11(Math.cos(s*.64)*R,h/2+tb*1.05,Math.sin(s*.64)*R,0,0,0,1,.7,1.1),ey])}return mergeGeo(P)})}
function bigCrownGeo(r,h,tiers=3){return gcache(`en.bigcrown:${r.toFixed(2)}:${h}:${tiers}`,()=>{const P=[],base=h/2;
  for(let t=0;t<tiers;t++){const k=1-t/tiers*.42,y=base+.045+t*.085;P.push([new THREE.CylinderGeometry(r*.42*k,r*.47*k,.075,16,1,true),M11(0,y,0)]);
    if(t===tiers-1){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;P.push([new THREE.ConeGeometry(.05,.15,6),M11(Math.cos(a)*r*.42*k,y+.1,Math.sin(a)*r*.42*k)],[new THREE.SphereGeometry(.026,8,6),M11(Math.cos(a)*r*.42*k,y+.19,Math.sin(a)*r*.42*k)])}}
    else for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P.push([new THREE.BoxGeometry(.045,.06,.045),M11(Math.cos(a)*r*.44*k,y+.05,Math.sin(a)*r*.44*k)])}}
  return mergeGeo(P)})}

function enemyModel(k,K){const pool=EPOOL[k]||(EPOOL[k]=[]);const hit=pool.pop();if(hit){hit.reset();return hit}
  const r=K.r||.25,h=k==='tank'?.16:k==='mini'?.09:k==='fast'?.07:.12,low=LOW(),boss=k==='boss'||k==='raid',root=new THREE.Group();
  const chipGeo=gcache(`en.chip:${k}:${r.toFixed(2)}:${h}:${low?1:0}`,()=>{let g;
    if(k==='fast'){g=new THREE.CylinderGeometry(r*.86,r*.86,h,18);g.scale(1.2,1,1.7)} // 날개 칩: 얇고 넓게
    else if(k==='tank')g=new THREE.CylinderGeometry(r,r,h,8); // 금고 칩: 8각 두꺼움
    else if(k==='mini')g=new THREE.CylinderGeometry(r,r,h,24);
    else g=new THREE.CylinderGeometry(r,r,h,40);
    g.groups=g.groups.filter(q=>q.materialIndex!==2);return g});
  const chip=sh(new THREE.Mesh(chipGeo,chipMats(k,K)));chip.position.y=.07;root.add(chip);
  if(k==='mini')chip.add(new THREE.Mesh(miniEyeGeo(r,h),visorMat()));
  else if(k==='boss')chip.add(new THREE.Mesh(visor4Geo(r,h,K.rim||0xffffff),visorMat()));
  else chip.add(new THREE.Mesh(visorGeo(r,h,K.rim||0xffffff),visorMat()));
  let shm=null;if(!low&&k!=='mini'){shm=sh(new THREE.Mesh(shoulderGeo(r,h),vpbr(k==='gold'?'chrome':'gold')),true,false);chip.add(shm)}
  let cape=null,crown=null,wing=null,orbit=null;
  if(k==='fast'){wing=new THREE.Mesh(gcache(`en.wing:${r.toFixed(2)}`,()=>mergeGeo([
      [new THREE.BoxGeometry(.26,.012,.09),M11(-.03,.06,.19,0,.55,.26)],[new THREE.BoxGeometry(.26,.012,.09),M11(-.03,.06,-.19,0,-.55,-.26)],[new THREE.BoxGeometry(.1,.012,.28),M11(-.05,.06,0)]]))
    ,tmat('wing',()=>new THREE.MeshStandardMaterial({color:lin(0xff9db0),roughness:.4,metalness:.1,side:THREE.DoubleSide,emissive:0x5a1622,emissiveIntensity:.4,envMapIntensity:.5})));chip.add(wing)}
  if(k==='tank'){chip.add(sh(new THREE.Mesh(gcache(`en.rivets:${r.toFixed(2)}`,()=>{const P=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P.push([new THREE.SphereGeometry(.025,8,6),M11(Math.cos(a)*r*.95,.06,Math.sin(a)*r*.95)],[new THREE.BoxGeometry(.05,.022,.032),M11(Math.cos(a)*r*.99,0,Math.sin(a)*r*.99,0,-a)])}return mergeGeo(P)}),vpbr('gold')),true,false));
    const band=new THREE.Mesh(gcache(`en.band:${r.toFixed(2)}`,()=>mergeGeo([[new THREE.TorusGeometry(r*1.02,.024,6,24),M11(0,h/2,0,Math.PI/2)]])),vpbr('gold'));band.castShadow=true;chip.add(band)}
  if(k==='shield'){const arc=.6*Math.PI;chip.add(sh(new THREE.Mesh(gcache(`en.shield:${r.toFixed(2)}:${h}`,()=>mergeGeo([
      [new THREE.CylinderGeometry(r*1.16,r*1.2,h*2.1,18,1,true,Math.PI/2-arc/2,arc),M11(0,.05,0)],
      [new THREE.SphereGeometry(r*.2,12,10),M11(r*1.17,.05,0,0,0,0,1,1.2,1.2)],
      [new THREE.TorusGeometry(r*1.18,.024,6,22,arc),M11(0,.05,0,-Math.PI/2,0,-arc/2)],
      [new THREE.TorusGeometry(r*1.18,.024,6,22,arc),M11(0,-h*.95,0,-Math.PI/2,0,-arc/2)]])),vpbr('chrome')),true,false));
    chip.add(new THREE.Mesh(gcache(`en.shglow:${r.toFixed(2)}:${h}`,()=>mergeGeo([
      [new THREE.TorusGeometry(r*1.14,.02,5,22,arc),M11(0,h*.95,0,-Math.PI/2,0,-arc/2)],
      [new THREE.CylinderGeometry(r*.2,r*.2,.03,12),M11(r*1.16,.05,0,0,0,Math.PI/2)]])),tmat('shglow',()=>new THREE.MeshBasicMaterial({color:glowCol(0x66c8ff,.9),toneMapped:false}))))}
  if(k==='split'){chip.add(new THREE.Mesh(crackGeo(r,h),tmat('crack',()=>new THREE.MeshBasicMaterial({color:glowCol(0xb98bff,.8),toneMapped:false}))));
    chip.add(new THREE.Mesh(gcache(`en.gap:${r.toFixed(2)}:${h}`,()=>mergeGeo([[new THREE.BoxGeometry(.035,h*.96,.09),M11(0,0,0)],[new THREE.BoxGeometry(.07,h*.9,.035),M11(0,0,r*.45)],[new THREE.BoxGeometry(.07,h*.9,.035),M11(0,0,-r*.45)]])),tmat('gapdark',()=>new THREE.MeshBasicMaterial({color:0x120818}))))}
  if(k==='gold'){const cr=new THREE.Mesh(gcache(`en.smallcrown:${r.toFixed(2)}`,()=>crownGeo(r*.72,h)),vpbr('gold'));cr.castShadow=true;chip.add(cr);
    const sp=new THREE.Sprite(glowSpriteMat(0xffd23f));sp.scale.set(.62,.62,1);sp.position.set(0,h*.5+.24,0);chip.add(sp)}
  if(boss){crown=new THREE.Mesh(bigCrownGeo(r,h,3),vpbr('gold'));crown.castShadow=true;chip.add(crown);
    if(!low){cape=new THREE.Group();cape.position.set(-r*.7,h/2,0);const cm=new THREE.Mesh(gcache(`en.cape:${r.toFixed(2)}`,()=>{const g=new THREE.PlaneGeometry(r*1.3,.2,1,3);g.translate(0,-.1,0);g.rotateY(Math.PI/2);return g}),capeMat());cape.add(cm);chip.add(cape)}}
  if(k==='raid'){orbit=new THREE.Group();orbit.position.y=.07;const hex=gcache(`en.hex:${r.toFixed(2)}`,()=>mergeGeo([[new THREE.CylinderGeometry(r*.4,r*.4,.05,6),M11(0,0,0,0,0,Math.PI/2)],[new THREE.TorusGeometry(r*.4,.022,5,6),M11(0,0,0,0,0,Math.PI/2)]]));
    for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const pl=new THREE.Mesh(hex,vpbr('chrome'));pl.position.set(Math.cos(a)*r*1.5,0,Math.sin(a)*r*1.5);pl.rotation.y=-a;pl.castShadow=true;orbit.add(pl)}chip.add(orbit);
    const cr2=new THREE.Mesh(crackGeo(r,h),tmat('crack2',()=>new THREE.MeshBasicMaterial({color:glowCol(0xffd23f,.95),toneMapped:false})));cr2.rotation.y=Math.PI/2;chip.add(cr2)}
  const legs=[];for(const s of[-1,1]){const lg=new THREE.Mesh(legGeo(r),legMat());lg.position.set(0,.022,s*r*.62);root.add(lg);legs.push(lg)}
  const fm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}); // 인스턴스 소유(풀 재사용)
  const flash=new THREE.Mesh(chip.geometry,fm);flash.scale.set(1.06,1.15,1.06);flash.visible=false;chip.add(flash);
  const M={k,r,root,chip,legs,cape,crown,wing,orbit,sh:shm,flash,ph:Math.random()*6.28,px:null,pz:null,
    reset(){root.rotation.set(0,0,0);if(chip.parent!==root)root.add(chip);chip.position.set(0,.07,0);chip.scale.set(1,1,1);chip.rotation.set(0,0,0);fm.opacity=0;flash.visible=false;M.px=M.pz=null;root.visible=true}};
  return M}
function enemyRelease(e){const M=e.m;if(!M)return;if(M.root.parent)M.root.parent.remove(M.root);(EPOOL[M.k]||(EPOOL[M.k]=[])).push(M);e.m=null}

// enemyAnim(e,now,dt) — 기존 update(칩 y·스쿼시 세팅) 직후 호출. 진행 방향 회전·걷기·바운스·피격 플래시·빙결 틴트·망토
function enemyAnim(e,now,dt){const M=e.m;if(!M)return;const x=e.x,z=e.z;if(M.px==null){M.px=x;M.pz=z}
  const dx=x-M.px,dz=z-M.pz,dist=Math.hypot(dx,dz);M.px=x;M.pz=z;
  if(dist>1e-5){const tg=-Math.atan2(dz,dx);let d=tg-M.root.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));M.root.rotation.y+=d*Math.min(1,dt*10)}
  const spd=dt>0?dist/dt:0,mv=Math.min(1,spd*2.2);M.ph+=dist*16/(M.r*2+.3);const s=Math.sin(M.ph);
  M.legs[0].position.x=s*M.r*.32*mv;M.legs[1].position.x=-s*M.r*.32*mv;M.legs[0].position.y=.022+Math.max(0,Math.cos(M.ph))*.03*mv;M.legs[1].position.y=.022+Math.max(0,-Math.cos(M.ph))*.03*mv;
  M.chip.position.y+=Math.abs(s)*.03*mv; // 걸음 바운스 (기존 y에 가산)
  M.chip.rotation.z=-s*.06*mv; // 좌우 뒤뚱
  const p=Math.min(1,(e.punch||0)*2.2),fm=M.flash.material;
  if(p>.02){fm.color.setRGB(1,1,1);fm.opacity=p*.85}else if(e.frz){fm.color.setRGB(.4,.85,1);fm.opacity=.32+Math.sin(now*6)*.06}else if(e.slow){fm.color.setRGB(.3,.5,1);fm.opacity=.16}else fm.opacity=0;
  M.flash.visible=fm.opacity>.01;
  if(M.cape)M.cape.rotation.z=.25+mv*.35+Math.sin(now*7+M.ph)*.08*(.4+mv)
  if(M.wing)M.wing.rotation.x=Math.sin(now*22+M.ph)*.22*(.4+mv);
  if(M.orbit)M.orbit.rotation.y=now*.8;
  if(M.crown)M.crown.rotation.y=Math.sin(now*1.4)*.07}

// 사망 파편 — 칩 웨지 4개(low 2) 회전 낙하, 풀 48개. enemyFx(dt)를 render 루프에 1줄 추가
function enemyShatter(e,scene){const M=e.m;if(!M)return;const n=LOW()?2:4,wg=gcache('en.wedge',()=>new THREE.CylinderGeometry(1,1,1,4,1,false,0,1.3)),mat=M.chip.material[0];
  M.root.updateMatrixWorld(true);const wp=new THREE.Vector3().setFromMatrixPosition(M.chip.matrixWorld);
  for(let i=0;i<n;i++){let s=SHARDS.find(o=>!o.visible);if(!s){if(SHARDS.length>=48)break;s=sh(new THREE.Mesh(wg,mat),true,false);s.userData.v=new THREE.Vector3();SHARDS.push(s)}
    s.material=mat;s.visible=true;s.position.copy(wp);s.scale.set(M.r,.12,M.r);s.rotation.set(0,i/n*6.28,0);const a=i/n*6.28+Math.random();
    s.userData.v.set(Math.cos(a)*(1.2+Math.random()),2.2+Math.random()*1.5,Math.sin(a)*(1.2+Math.random()));s.userData.w=(Math.random()-.5)*14;s.userData.t=0;if(s.parent!==scene)scene.add(s)}
  M.root.visible=false}
function enemyFx(dt){for(const s of SHARDS){if(!s.visible)continue;const u=s.userData;u.t+=dt;u.v.y-=9.8*dt;s.position.addScaledVector(u.v,dt);s.rotation.x+=u.w*dt;s.rotation.z+=u.w*.7*dt;
  if(s.position.y<.02){s.position.y=.02;u.v.y*=-.35;u.v.x*=.6;u.v.z*=.6;u.w*=.6}if(u.t>1.1){const k=1-(u.t-1.1)/.4;s.scale.y=.12*Math.max(0,k);if(k<=0)s.visible=false}}}

// ==================== v11 · F/G/H 킷 (Claude Pro) ====================
// ================= v11.1 · 값 수정 3종 (D/E 보정) — VPBR 덮어쓰기는 첫 vpbr() 호출 전에 둘 것 =================
// ① 금속: 받침 = 청회색 건메탈(넓은 하이라이트), 포탑 = 브러시드 황동. 검게 보이던 원인 = 메탈+어두운 env 반사 → 밝은 베이스색+중간 러프니스
VPBR.darkMetal={phys:0,color:0x434957,metalness:.85,roughness:.36,envMapIntensity:1.2};
VPBR.gunmetal ={phys:0,color:0xd2a865,metalness:1,roughness:1,tex:'gold',envMapIntensity:1.45};
VPBR.carpet.color=0x2e2e2e;VPBR.carpet.envMapIntensity=.06; // 카펫은 배경 → 펠트보다 2단계 어둡게
// ② 발광: 색상별 휘도 정규화(휘도 1.25 목표, 최대 채널 ×5 제한) → 모든 색이 같은 밝기로 블룸, 채널 클립돼도 색상 유지
//    + 컴포저 타깃 HalfFloat 필수(아래 bloomTarget) — 8bit 타깃이면 빨강·파랑은 휘도<.93이라 블룸이 안 걸리고, 밝게 올리면 흰색으로 탐
function glowCol(col,k=1){const c=lin(col),l=.2126*c.r+.7152*c.g+.0722*c.b,m=Math.max(c.r,c.g,c.b);return c.multiplyScalar(Math.min(5/m,1.25/Math.max(l,1e-3))*k)}
// D의 towerGlow 한 줄을 교체: const towerGlow=col=>tmat('glow:'+col,()=>new THREE.MeshBasicMaterial({color:glowCol(col),toneMapped:false}));
// 컴포저 생성 시: new THREE.EffectComposer(R, bloomTarget(R))  /  블룸: threshold .93 유지, strength .5, radius .4
function bloomTarget(R){const s=R.getDrawingBufferSize(new THREE.Vector2());return new THREE.WebGLRenderTarget(s.x,s.y,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter})}
// ③ 코어 가독성: 높이 1.24, 스케일 1.5+Lv×.05, 발광 .45, 뒤에 소프트 글로우 스프라이트(.95) — 타워 드로우 +1(=7), low는 생략
TY.core=1.24;
const glowSpriteTex=()=>vtcache('glow.spr',()=>{const w=128,c=vcnv(w),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w);return vctex(c,{wrap:false})});
const glowSpriteMat=col=>tmat('gspr:'+col,()=>new THREE.SpriteMaterial({map:glowSpriteTex(),color:glowCol(col,.55),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));
// buildTower 패치 (3줄):
//   a) if(t.bs==null)t.bs=.92+l*.04;            →  if(t.bs==null)t.bs=1.5+l*.05;
//   b) core 생성 줄 바로 뒤에 추가:              let glow=null;if(!low){glow=new THREE.Sprite(glowSpriteMat(col));glow.scale.set(.95,.95,1);glow.position.y=TY.core;g.add(glow)}
//      orb 생성 줄의 orb.rotation.x=.38 뒤에:     orb.scale.setScalar(1.35);
//   c) t.v11={yaw,gun,flash,ring,core,orb,...}  →  t.v11={yaw,gun,flash,ring,core,orb,glow,...}
//   towerCoreMat: emissiveIntensity .22 → .45
// towerAnim 패치 (링 펄스 줄 뒤 1줄):  if(v.glow)v.glow.scale.setScalar(.95*(1+ke*.45));

// ================= v11 · F. 보드·테이블 디테일 =================
// 기준: 펠트 Plane(12,8) 중심 원점, 위쪽 = -Z(딜러 쪽). FCFG만 실제 치수에 맞추면 됨
const FCFG={W:12,H:8,border:.8,top:.06,depth:.52,cell:1};
function rrShape(hw,hh,r,path){const s=path?new THREE.Path():new THREE.Shape();s.moveTo(-hw+r,-hh);s.lineTo(hw-r,-hh);s.quadraticCurveTo(hw,-hh,hw,-hh+r);s.lineTo(hw,hh-r);s.quadraticCurveTo(hw,hh,hw-r,hh);
  s.lineTo(-hw+r,hh);s.quadraticCurveTo(-hw,hh,-hw,hh-r);s.lineTo(-hw,-hh+r);s.quadraticCurveTo(-hw,-hh,-hw+r,-hh);return s}
function flatExtrude(outer,hole,depth,bevel,y){const s=outer;if(hole)s.holes.push(hole);const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:10});
  g.rotateX(-Math.PI/2);g.translate(0,y,0);return g}

// F1. paintFelt 대체 — 기존 1200×800 캔버스를 넘기면 그 위에 전부 그림. o.path=[[c,r],...] 주면 경로 칸 은은하게 표시
function paintFeltV11(cv,o={}){const w=cv.width,h=cv.height,x=cv.getContext('2d'),cw=w/FCFG.W,ch=h/FCFG.H,gold='rgba(217,179,90,',R=vrng(5);
  x.drawImage(VTF.feltCanvas(o.col||'#0e5a3b',w,h),0,0);
  x.lineWidth=1;for(let i=0;i<14000;i++){const px=R()*w,py=R()*h,L=2+R()*5,a=-.35+R()*.25;x.strokeStyle=R()<.5?`rgba(190,255,215,${.025+R()*.04})`:`rgba(0,20,10,${.04+R()*.06})`;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*L,py+Math.sin(a)*L);x.stroke()} // 고해상도 섬유 보강
  const print=(fn,a)=>{x.save();x.globalAlpha=1;x.shadowColor='rgba(0,0,0,.35)';x.shadowOffsetY=2;x.shadowBlur=2;fn(a);x.restore()}; // 프린트 = 살짝 눌린 그림자
  // 그리드: 가는 선 + 교차점 골드 십자
  x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=1.5;for(let i=1;i<FCFG.W;i++){x.beginPath();x.moveTo(i*cw,0);x.lineTo(i*cw,h);x.stroke()}for(let j=1;j<FCFG.H;j++){x.beginPath();x.moveTo(0,j*ch);x.lineTo(w,j*ch);x.stroke()}
  x.strokeStyle=gold+'.4)';x.lineWidth=2;for(let i=1;i<FCFG.W;i++)for(let j=1;j<FCFG.H;j++){x.beginPath();x.moveTo(i*cw-7,j*ch);x.lineTo(i*cw+7,j*ch);x.moveTo(i*cw,j*ch-7);x.lineTo(i*cw,j*ch+7);x.stroke()}
  if(o.path)for(const[c,r]of o.path){x.fillStyle='rgba(0,0,0,.16)';x.fillRect(c*cw+3,r*ch+3,cw-6,ch-6)}
  // 베팅 라인: 이중 라운드 사각
  print(()=>{x.strokeStyle=gold+'.75)';x.lineWidth=5;x.beginPath();x.roundRect?x.roundRect(22,22,w-44,h-44,40):x.rect(22,22,w-44,h-44);x.stroke();x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(36,36,w-72,h-72,30):x.rect(36,36,w-72,h-72);x.stroke()});
  // 홀카드 아크 + 카드 자리 5개 + 아크 문구 (플레이어 쪽 = 아래)
  const acx=w/2,acy=h*1.62,arad=h*1.02;print(()=>{x.strokeStyle=gold+'.6)';x.lineWidth=4;x.beginPath();x.arc(acx,acy,arad,Math.PI*1.32,Math.PI*1.68);x.stroke();x.lineWidth=2;x.beginPath();x.arc(acx,acy,arad-26,Math.PI*1.34,Math.PI*1.66);x.stroke()});
  for(let i=0;i<5;i++){const a=Math.PI*(1.38+i*.06),px=acx+Math.cos(a)*(arad-80),py=acy+Math.sin(a)*(arad-80);x.save();x.translate(px,py);x.rotate(a+Math.PI/2);x.strokeStyle=gold+'.35)';x.lineWidth=2;x.strokeRect(-30,-42,60,84);x.restore()}
  const arcText=(t,rad,size)=>{x.save();x.font=`700 ${size}px "Black Han Sans","Arial Black",sans-serif`;x.fillStyle=gold+'.55)';x.textAlign='center';x.textBaseline='middle';const total=x.measureText(t).width/rad;let a=Math.PI*1.5-total/2;
    for(const ch1 of t){const cw1=x.measureText(ch1).width/rad;a+=cw1/2;x.save();x.translate(acx+Math.cos(a)*rad,acy+Math.sin(a)*rad);x.rotate(a+Math.PI/2);x.fillText(ch1,0,0);x.restore();a+=cw1/2}x.restore()};
  arcText('JACKPOT PAYS 7 TO 1 · DEALER STANDS ON 17',arad-46,17);
  // 중앙 로고: 엠보스 프린트
  x.save();x.translate(w/2,h*.46);x.font='900 116px "Black Han Sans","Arial Black",sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='rgba(0,0,0,.16)';x.fillText(o.logo||'JACKPOT',3,4);x.fillStyle='rgba(255,255,255,.05)';x.fillText(o.logo||'JACKPOT',0,0);x.strokeStyle=gold+'.38)';x.lineWidth=3;x.strokeText(o.logo||'JACKPOT',0,0);
  x.font='700 40px serif';x.fillStyle=gold+'.32)';x.fillText('♠   ♥   ♦   ♣',0,108);x.restore();
  return cv}

// F2. 프레임: 베벨 몰딩(1) + 골드 인레이·스터드 40·코너 세팅(1) + 코너 큐빅(1) = 3 드로우. 기존 우드 박스 4개+베이스 박스 대체
function buildTableFrame(scene){const {W,H,border:b,top,depth}=FCFG,ow=W/2+b,oh=H/2+b,low=LOW(),grp=new THREE.Group();
  const fg=flatExtrude(rrShape(ow,oh,.55),rrShape(W/2+.01,H/2+.01,.04,true),depth,.06,top-depth-.06);
  const uv=fg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.25,uv.getY(i)*.25); // 월넛 결 스케일(공유 텍스처 repeat 대신 UV 조정)
  grp.add(sh(new THREE.Mesh(fg,vpbr('darkWood',{color:0x7a4a2e})),true,true));
  const P=[[flatExtrude(rrShape(ow-.12,oh-.12,.45),rrShape(ow-.2,oh-.2,.4,true),.012,0,top+.005),M11()]];
  if(!low){const A=W/2+b*.55,B=H/2+b*.55,per=2*(2*A+2*B),n=40;for(let i=0;i<n;i++){let d=i/n*per,px,pz;
      if(d<2*A){px=-A+d;pz=-B}else if((d-=2*A)<2*B){px=A;pz=-B+d}else if((d-=2*B)<2*A){px=A-d;pz=B}else{d-=2*A;px=-A;pz=B-d}
      P.push([new THREE.SphereGeometry(.04,10,6,0,Math.PI*2,0,Math.PI/2),M11(px,top+.06,pz,0,0,0,1,.7,1)])}}
  const cx=W/2+b*.55,cz=H/2+b*.55;for(const sx of[-1,1])for(const sz of[-1,1])P.push([new THREE.CylinderGeometry(.11,.13,.05,8),M11(sx*cx,top+.085,sz*cz)]);
  grp.add(sh(new THREE.Mesh(mergeGeo(P),vpbr('gold')),false,true));
  if(!low){const G=[];for(const sx of[-1,1])for(const sz of[-1,1])G.push([new THREE.OctahedronGeometry(.11,0),M11(sx*cx,top+.2,sz*cz,0,Math.PI/4,0,1,1.3,1)]);
    grp.add(new THREE.Mesh(mergeGeo(G),tmat('cz',()=>new THREE.MeshPhysicalMaterial({color:0xeef8ff,metalness:0,roughness:.02,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.6}))))}
  scene.add(grp);return grp}

// F3. 레일 위 칩 트레이 + 카드 슈 — vertex color 1 드로우. pos/rotY로 레일 위치에 맞춤
function buildChipTray(scene,pos=new THREE.Vector3(0,FCFG.top+.36,-(FCFG.H/2+FCFG.border*.55)),rotY=0){const C=lin,P=[[new THREE.BoxGeometry(2.2,.08,.42),M11(0,.04,0),C(0x3a2416)],[new THREE.BoxGeometry(2.24,.05,.05),M11(0,.09,.21),C(0xd9b35a)]];
  const cols=[0xd7263d,0x1f6fd6,0x1f8f4a,0x14141a,0x6a2aa8,0xe9b949];cols.forEach((c,i)=>{const n=6+(i*3)%5;for(let k=0;k<n;k++){const y=.09+k*.024;P.push([new THREE.CylinderGeometry(.075,.075,.02,18),M11(-.85+i*.34,y,0),C(k%3===2?0xf6ecd6:c)])}});
  P.push([new THREE.BoxGeometry(.42,.24,.6),M11(1.45,.14,0,.12,0,0),C(0x5a0f1e)],[new THREE.BoxGeometry(.36,.02,.5),M11(1.45,.27,.04,.12,0,0),C(0xf6ecd6)],[new THREE.BoxGeometry(.44,.04,.06),M11(1.45,.25,-.3,.12,0,0),C(0xd9b35a)]);
  const m=sh(new THREE.Mesh(mergeGeo(P),tmat('tray',()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.1,envMapIntensity:.8}))),true,true);m.position.copy(pos);m.rotation.y=rotY;scene.add(m);return m}

// F4. 경로 발광 인레이(이동 방향 셰브론 스크롤) — pts = 경로 중심 월드 좌표 [{x,z},...], 1 드로우. trackInlayTick(dt) 매 프레임
const INLAY=[];
function chevronTex(){return vtcache('chevron',()=>{const w=128,h=64,c=vcnv(w,h),x=c.getContext('2d');x.clearRect(0,0,w,h);x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';
  x.shadowColor='#fff';x.shadowBlur=10;x.lineWidth=9;for(const ox of[20,84]){x.beginPath();x.moveTo(ox,12);x.lineTo(ox+26,32);x.lineTo(ox,52);x.stroke()}
  x.shadowBlur=0;x.globalAlpha=.35;x.fillStyle='#fff';x.fillRect(0,28,w,8);const t=vctex(c,{color:false});t.wrapT=THREE.ClampToEdgeWrapping;return t})}
function buildTrackInlay(scene,pts,o={}){const y=o.y??.075,wd=o.width??.2,per=o.per??.55,col=o.col??0xffd23f,P=[],U=[],I=[];let dist=0;
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[Math.min(pts.length-1,i+1)];let tx=c.x-a.x,tz=c.z-a.z;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;
    if(i>0)dist+=Math.hypot(b.x-pts[i-1].x,b.z-pts[i-1].z);const nx=-tz,nz=tx,mit=1/Math.max(.5,Math.cos(Math.acos(Math.max(-1,Math.min(1,((b.x-a.x)*(c.x-b.x)+(b.z-a.z)*(c.z-b.z))/((Math.hypot(b.x-a.x,b.z-a.z)||1)*(Math.hypot(c.x-b.x,c.z-b.z)||1)))))/2));
    P.push(b.x+nx*wd/2*mit,y,b.z+nz*wd/2*mit,b.x-nx*wd/2*mit,y,b.z-nz*wd/2*mit);U.push(dist/per,1,dist/per,0);if(i>0){const k=i*2;I.push(k-2,k-1,k,k-1,k+1,k)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
  const tex=chevronTex().clone();tex.needsUpdate=true; // 인레이별 오프셋 독립
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tex,color:glowCol(col,.9),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));
  m.renderOrder=2;scene.add(m);INLAY.push({m,tex,spd:o.spd??.9});return m}
function trackInlayTick(dt){for(const L of INLAY)L.tex.offset.x-=dt*L.spd}

// F5. 테이블 밖 환경: 카펫(1) + 스카이라인 박스 12개(1) + 스포트 콘 3개(1) + 먼지(1)
function winTex(){return vtcache('skywin',()=>{const w=64,h=128,c=vcnv(w,h),x=c.getContext('2d'),R=vrng(91);x.fillStyle='#000';x.fillRect(0,0,w,h);
  const cs=['#ffcf6a','#6fe7ff','#ff6fd8','#ffe39a'];for(let r=0;r<16;r++)for(let k=0;k<4;k++)if(R()<.55){x.fillStyle=cs[(R()*4)|0];x.globalAlpha=.4+R()*.6;x.fillRect(k*16+4,r*8+2,8,4)}x.globalAlpha=1;return vctex(c)})}
function buildEnvironment(scene){const low=LOW(),out={},S=70;
  const cg=new THREE.PlaneGeometry(S,S);cg.rotateX(-Math.PI/2);const uv=cg.attributes.uv,k=S/2.4/6;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*k,uv.getY(i)*k);
  out.carpet=new THREE.Mesh(cg,vpbr('carpet'));out.carpet.position.y=FCFG.top-FCFG.depth-.1;out.carpet.receiveShadow=true;scene.add(out.carpet);
  const B=[],R=vrng(13);for(let i=0;i<12;i++){const a=-1.05+i/11*2.1,rad=19+R()*5,w=2.4+R()*2.6,h=5+R()*10,d=2+R()*2,g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv;
    for(let j=0;j<u.count;j++)u.setXY(j,u.getX(j)*w/1.6,u.getY(j)*h/3.2);B.push([g,M11(Math.sin(a)*rad,h/2-1,-Math.cos(a)*rad-2,0,-a)])}
  const wt=winTex();out.sky=new THREE.Mesh(mergeGeo(B),new THREE.MeshStandardMaterial({color:0x07050c,roughness:.9,emissive:0xffffff,emissiveMap:wt,emissiveIntensity:.9,fog:false}));scene.add(out.sky);
  if(!low){const cone=vtcache('cone.a',()=>{const c=vcnv(4,128),x=c.getContext('2d'),g=x.createLinearGradient(0,128,0,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,4,128);return vctex(c,{wrap:false,color:false})});
    const C=[];for(const[px,pz,tz]of[[-4.2,-1,.12],[0,.6,0],[4.2,-1,-.12]])C.push([new THREE.ConeGeometry(2.4,10,28,1,true),M11(px,5,pz,0,0,tz)]);
    out.cones=new THREE.Mesh(mergeGeo(C),new THREE.MeshBasicMaterial({color:lin(0xffe2b8).multiplyScalar(.5),alphaMap:cone,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));out.cones.renderOrder=3;scene.add(out.cones);
    const n=160,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(R()-.5)*13;pos[i*3+1]=R()*5;pos[i*3+2]=(R()-.5)*9}const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    out.dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.05,map:glowSpriteTex(),color:lin(0xffe8c0),transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));out.dust.frustumCulled=false;scene.add(out.dust)}
  return out}
function envTick(env,now,dt){if(!env.dust)return;const p=env.dust.geometry.attributes.position,a=p.array;for(let i=0;i<p.count;i++){a[i*3+1]+=dt*.12;a[i*3]+=Math.sin(now*.3+i)*dt*.05;if(a[i*3+1]>5)a[i*3+1]=0}p.needsUpdate=true;
  if(env.cones)env.cones.material.opacity=.046+Math.sin(now*.8)*.004}

// ================= v11 · G. VFX (풀링, GC 0) =================
// 파티클 1 드로우(Points + 소프트 셰이더, HDR 색 → 블룸) + 잭팟 코인 InstancedMesh 1 드로우
const PFX={};
function pfxInit(scene,R,cam){const low=LOW(),cap=low?320:900;PFX.cap=cap;PFX.head=0;PFX.cam=cam;PFX.R=R;
  PFX.P=new Float32Array(cap*3);PFX.V=new Float32Array(cap*3);PFX.L=new Float32Array(cap);PFX.LM=new Float32Array(cap);PFX.S0=new Float32Array(cap);PFX.S=new Float32Array(cap);PFX.C0=new Float32Array(cap*3);PFX.C=new Float32Array(cap*4);PFX.G=new Float32Array(cap);PFX.D=new Float32Array(cap);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(PFX.P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aSize',new THREE.BufferAttribute(PFX.S,1).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aCol',new THREE.BufferAttribute(PFX.C,4).setUsage(THREE.DynamicDrawUsage));
  PFX.mat=new THREE.ShaderMaterial({uniforms:{uScale:{value:400}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'attribute float aSize;attribute vec4 aCol;varying vec4 vC;uniform float uScale;void main(){vC=aCol;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale/-mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader:'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);a*=a*vC.a;gl_FragColor=vec4(vC.rgb*a,a);}'});
  PFX.pts=new THREE.Points(g,PFX.mat);PFX.pts.frustumCulled=false;PFX.pts.renderOrder=5;scene.add(PFX.pts);
  // 잭팟 코인
  const cn=low?30:90;PFX.coins=new THREE.InstancedMesh(gcache('coin',()=>{const g2=new THREE.CylinderGeometry(.1,.1,.022,18);g2.rotateX(Math.PI/2);return g2}),vpbr('gold'),cn);PFX.coins.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  PFX.coins.visible=false;PFX.coins.castShadow=!low;PFX.coins.frustumCulled=false;scene.add(PFX.coins);PFX.cs=[...Array(cn)].map(()=>({p:new THREE.Vector3(),v:new THREE.Vector3(),q:new THREE.Euler(),w:new THREE.Vector3(),t:-1}));
  PFX.o=new THREE.Object3D();PFX.zero=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<cn;i++)PFX.coins.setMatrixAt(i,PFX.zero);
  PFX.bloom=null;PFX.bBase=0;PFX.bT=0;pfxResize()}
// 리사이즈·fov 변경 시 호출 (포인트 크기 = 월드 단위 유지)
function pfxResize(){if(!PFX.R)return;const h=PFX.R.getDrawingBufferSize(new THREE.Vector2()).y;PFX.mat.uniforms.uScale.value=h*.5/Math.tan(THREE.MathUtils.degToRad(PFX.cam.fov)*.5)}
const PCOL={};const pcol=(hex,k)=>PCOL[hex+':'+k]||(PCOL[hex+':'+k]=glowCol(hex,k));
function pfxEmit(x,y,z,vx,vy,vz,life,size,c,grav=0,drag=0){const i=PFX.head;PFX.head=(i+1)%PFX.cap;const i3=i*3;
  PFX.P[i3]=x;PFX.P[i3+1]=y;PFX.P[i3+2]=z;PFX.V[i3]=vx;PFX.V[i3+1]=vy;PFX.V[i3+2]=vz;PFX.L[i]=PFX.LM[i]=life;PFX.S0[i]=size;PFX.C0[i3]=c.r;PFX.C0[i3+1]=c.g;PFX.C0[i3+2]=c.b;PFX.G[i]=grav;PFX.D[i]=drag}
// ① 투사체 트레일 — fireShot 이동 루프에서 매 프레임 (low는 프레임 격번)
function pfxTrail(p,hex){if(LOW()&&(PFX.fr&1))return;const c=pcol(hex,.9);pfxEmit(p.x+(Math.random()-.5)*.02,p.y,p.z+(Math.random()-.5)*.02,0,.05,0,.22,.14,c,0,3)}
// ② 타격 스파크 — 피격 지점. n은 low에서 자동 절반
function pfxHit(p,hex,n=14){if(LOW())n=Math.ceil(n/2);const c=pcol(hex,1.6),w=pcol(0xffffff,1.4);pfxEmit(p.x,p.y,p.z,0,0,0,.1,.75,w);
  for(let i=0;i<n;i++){const a=Math.random()*6.283,u=Math.random(),s=2+Math.random()*2.5;pfxEmit(p.x,p.y,p.z,Math.cos(a)*s*(1-u*.5),1.2+u*2.8,Math.sin(a)*s*(1-u*.5),.3+Math.random()*.25,.06+Math.random()*.03,c,7,1.5)}}
// ③ 사망 파편 = E의 enemyShatter 사용 + 여기 칩 색 먼지 링
function pfxDie(p,hex){const c=pcol(hex,1.1),n=LOW()?6:12;for(let i=0;i<n;i++){const a=i/n*6.283;pfxEmit(p.x,.08,p.z,Math.cos(a)*1.6,.3,Math.sin(a)*1.6,.35,.12,c,0,4)}}
// ④ 잭팟 코인 폭발 + 골드 스파크 + 블룸 펄스. bloomPass = 기존 UnrealBloomPass (한 번 등록)
function pfxSetBloom(pass){PFX.bloom=pass;PFX.bBase=pass.strength}
function pfxJackpot(p,n=60){let k=0;for(const c of PFX.cs){if(k>=n)break;if(c.t>=0)continue;k++;const a=Math.random()*6.283,s=1+Math.random()*2.4;
    c.p.set(p.x,p.y+.2,p.z);c.v.set(Math.cos(a)*s,4+Math.random()*3.5,Math.sin(a)*s);c.q.set(Math.random()*3,Math.random()*3,0);c.w.set((Math.random()-.5)*16,(Math.random()-.5)*10,0);c.t=0}
  PFX.coins.visible=true;const g=pcol(0xffd23f,2);for(let i=0;i<(LOW()?20:50);i++){const a=Math.random()*6.283,s=1+Math.random()*4;pfxEmit(p.x,p.y+.3,p.z,Math.cos(a)*s,2+Math.random()*4,Math.sin(a)*s,.6+Math.random()*.5,.1,g,5,.8)}
  pfxEmit(p.x,p.y+.3,p.z,0,0,0,.25,3.2,pcol(0xfff1a8,1.2));if(PFX.bloom)PFX.bT=1}
// render 루프에 1줄: pfxTick(_dt)
function pfxTick(dt){if(!PFX.P)return;PFX.fr=(PFX.fr|0)+1;const{P,V,L,LM,S0,S,C0,C,G,D,cap}=PFX;
  for(let i=0;i<cap;i++){if(L[i]<=0){if(S[i]!==0){S[i]=0;C[i*4+3]=0}continue}L[i]-=dt;const i3=i*3;if(L[i]<=0){S[i]=0;C[i*4+3]=0;continue}
    V[i3+1]-=G[i]*dt;const dr=Math.max(0,1-D[i]*dt);V[i3]*=dr;V[i3+1]*=dr;V[i3+2]*=dr;P[i3]+=V[i3]*dt;P[i3+1]+=V[i3+1]*dt;P[i3+2]+=V[i3+2]*dt;if(P[i3+1]<.02&&G[i]>0){P[i3+1]=.02;V[i3+1]*=-.3}
    const k=L[i]/LM[i];S[i]=S0[i]*(.35+.65*k);const i4=i*4;C[i4]=C0[i3];C[i4+1]=C0[i3+1];C[i4+2]=C0[i3+2];C[i4+3]=k}
  const ga=PFX.pts.geometry.attributes;ga.position.needsUpdate=ga.aSize.needsUpdate=ga.aCol.needsUpdate=true;
  if(PFX.coins.visible){let any=false;const o=PFX.o;PFX.cs.forEach((c,i)=>{if(c.t<0)return;c.t+=dt;if(c.t>2.2){c.t=-1;PFX.coins.setMatrixAt(i,PFX.zero);return}any=true;
      c.v.y-=9.8*dt;c.p.addScaledVector(c.v,dt);if(c.p.y<.03){c.p.y=.03;c.v.y*=-.42;c.v.x*=.7;c.v.z*=.7;c.w.multiplyScalar(.6)}c.q.x+=c.w.x*dt;c.q.y+=c.w.y*dt;
      const s=c.t>1.8?Math.max(0,1-(c.t-1.8)/.4):1;o.position.copy(c.p);o.rotation.copy(c.q);o.scale.setScalar(s);o.updateMatrix();PFX.coins.setMatrixAt(i,o.matrix)});
    PFX.coins.instanceMatrix.needsUpdate=true;if(!any)PFX.coins.visible=false}
  if(PFX.bloom&&PFX.bT>0){PFX.bT=Math.max(0,PFX.bT-dt*1.6);PFX.bloom.strength=PFX.bBase+Math.sin(PFX.bT*Math.PI)*.9}}

// ================= v11 · H. 성능 규칙 · 자동 폴백 =================
// 드로우콜 측정(컴포저 포함): 프레임 시작 R.info.autoReset=false; R.info.reset(); … composer.render(); → R.info.render.calls
const PERF={acc:0,n:0,bad:0,ok:0,lock:false};
// render 루프 1줄: perfGuard(_dt, ()=>setGfx('low'))  — high에서 3초 연속 평균 45fps 미만이면 1회 자동 저사양 전환(수동 전환 시 PERF.lock=true)
function perfGuard(dt,toLow){if(PERF.lock||VGFXQ()==='low'||document.hidden)return;PERF.acc+=dt;PERF.n++;if(PERF.acc<1)return;const fps=PERF.n/PERF.acc;PERF.acc=0;PERF.n=0;
  if(fps<45){if(++PERF.bad>=3){PERF.lock=true;toLow&&toLow()}}else PERF.bad=0}
// 저사양 전환 시 함께 적용할 렌더러 설정
function applyGfxRenderer(R,composer,sun){const low=VGFXQ()==='low',mob=Math.min(innerWidth,innerHeight)<600;R.setPixelRatio(low?1:Math.min(devicePixelRatio||1,mob?1.5:2));
  R.shadowMap.enabled=!low;if(sun){sun.castShadow=!low;const ms=mob?1024:2048;if(sun.shadow.mapSize.x!==ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}if(composer)composer.setPixelRatio&&composer.setPixelRatio(R.getPixelRatio());return!low} // false → composer 대신 R.render
// 적 LOD — 동시 적 수가 많으면 어깨 장비 숨김 + 그림자 캐스팅 해제(드로우·섀도 패스 절약). update 끝에서 enemyLOD(S.enemies)
// enemyModel 패치 1줄: 어깨 추가 줄을  const shm=…;chip.add(shm);  로 바꾸고 M에 sh:shm 저장(아래 함수가 M.sh 사용)
function enemyLOD(list){const heavy=list.length>25,low=VGFXQ()==='low';for(const e of list){const M=e.m;if(!M)continue;if(M.sh)M.sh.visible=!heavy&&!low;M.chip.castShadow=!low&&list.length<=40}}


// v11 · 씬 후처리 초기화(파티클·환경)
var V11ENV=null;
try{V11ENV=buildEnvironment(scene);buildChipTray(scene,new THREE.Vector3(0,.7,-4.35),0);pfxInit(scene,R,cam);pfxSetBloom(bloom);pfxResize()}catch(e){}
// ================= v13 · A안 리모델링 추가분 (블롭 섀도 · 전구 인스턴싱 · 데칼) =================
let BLOB=null;const BLOB_N=160;
function blobInit(){if(BLOB)return;const c=vcnv(64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);
  g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.55,'rgba(0,0,0,.34)');g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);
  const tex=vctex(c,{wrap:false,color:false});
  const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
  BLOB=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,opacity:1,toneMapped:false}),BLOB_N);
  BLOB.frustumCulled=false;BLOB.renderOrder=1;BLOB.count=0;scene.add(BLOB);
  BLOB._m=new THREE.Matrix4();BLOB._q=new THREE.Quaternion();BLOB._p=new THREE.Vector3();BLOB._s=new THREE.Vector3()}
function blobTick(){if(!BLOB||!S)return;let n=0;const M4=BLOB._m,Q=BLOB._q,P3=BLOB._p,S3=BLOB._s;Q.identity();
  const put=(x,z,y,d)=>{if(n>=BLOB_N)return;P3.set(x,y,z);S3.set(d,1,d);M4.compose(P3,Q,S3);BLOB.setMatrixAt(n++,M4)};
  for(const t of S.towers)put(t.x,t.z,.011,.8);
  if(S.hero)put(S.hero.x,S.hero.z,.012,.64);
  for(const e of S.enemies){if(e.dead)continue;const sp=e.sp==null?1:e.sp;put(e.x,e.z,.010,e.r*3.4*(sp<1?Math.max(.05,easeBack(sp)):1))}
  BLOB.count=n;BLOB.instanceMatrix.needsUpdate=true}
function bulbInit(){if(BULBS_IM)return;const n=BULB_POS.length;
  BULBS_IM=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),n);
  const M4=new THREE.Matrix4();for(let i=0;i<n;i++){const p=BULB_POS[i];M4.makeTranslation(p[0],p[1],p[2]);BULBS_IM.setMatrixAt(i,M4)}
  BULBS_IM.instanceMatrix.needsUpdate=true;BULBS_IM.frustumCulled=false;
  BULB_C_ON=glowCol(0xffc94a,1.05);BULB_C_OFF=lin(0x5a3a18);BULB_C_RED=glowCol(0xff2a3a,1.05);
  for(let i=0;i<n;i++)BULBS_IM.setColorAt(i,BULB_C_OFF);if(BULBS_IM.instanceColor)BULBS_IM.instanceColor.needsUpdate=true;
  scene.add(BULBS_IM)}
try{blobInit();bulbInit();decalInit()}catch(e){}

function _v11dt(n){const d=_v11dt.l?Math.min(.05,(n-_v11dt.l)/1000):.016;_v11dt.l=n;return d}
/* v11 · 진단 훅(로컬 검증용, 부하 없음) */
try{window.__v11diag={get(){let meshes=0;scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isSprite)meshes++});return{meshes,geo:R.info.memory.geometries,tex:R.info.memory.textures,towers:S&&S.towers?S.towers.length:0,enemies:S&&S.enemies?S.enemies.length:0}}};
;}catch(e){}

/* v12 · A안 검증 훅 — 로컬 QA 전용. ?qa=1 일 때만 설치(일반 방문자에게는 노출되지 않음) */
try{if(location.search.indexOf('qa=1')>=0)window.__rlTest={state(){return{S:!!S,wave:S?S.wave:0,on:S?S.on:false,pick:S?!!S.rlPick:false,rl:S?S.rl:null,coins:S?S.coins:0,bank:P.bank,perm:P.perm,enemies:S?S.enemies.length:0}},start(mode,map){newRun(mode||'normal',map==null?0:map)},wave(){startWave()},clear(){if(!S)return 0;const n=S.enemies.length;S.q.length=0;for(const e of [...S.enemies])hurt(e,1e9,null);S.on=true;return n},pick(k){rlTake(k)},offer(){return rlShow()},grant(k,n){if(!S||!RLCARDS[k])return;S.rl[k]=Math.max(1,Math.min(RLCARDS[k].max,n||1));chipsUI()},vis(){return{gfx:GFX,exposure:R.toneMappingExposure,bloom:bloom?bloom.strength:null,env:!!scene.environment,lights:scene.children.filter(o=>o.isLight).map(o=>o.type[0]+o.intensity.toFixed(1)),cam:[camS.tr.toFixed(1),camS.ph.toFixed(2)],menu:stage.classList.contains('menu')}}}}catch(e){}


/* v13 · A안 검증 훅 확장 — 로컬 QA 전용 (?qa=1 일 때만) */
try{if(location.search.indexOf('qa=1')>=0&&window.__rlTest){Object.assign(window.__rlTest,{
  add(t,l,c,r,path){if(!S)return 0;const tw={t,l:l||1,c,r,x:wx(c),z:wz(r),cd:0,kills:0,gear:[],path:path==null?null:path};buildTower(tw);S.towers.push(tw);return S.towers.length},
  spawnK(k,n){if(!S)return 0;for(let i=0;i<(n||1);i++)spawn(k);return S.enemies.length},
  dealer(k){if(!S)return false;S.hero.dealer=k;buildHero();return true},
  proj(c,r){const v=new THREE.Vector3(wx(c),.05,wz(r)).project(cam),b=cv.getBoundingClientRect();return{x:b.left+(v.x+1)/2*b.width,y:b.top+(1-v.y)/2*b.height}},
  snap(){let sp=0;for(const a of SPOOL.values())sp+=a.length;let bMesh=0;if(BULBS_IM)scene.traverse(o=>{if(o===BULBS_IM)bMesh++});return{towers:S?S.towers.map(t=>t.t+':L'+t.l).join(','):'',enemies:S?S.enemies.length:0,shots:S?S.shots.length:0,
    blob:BLOB?BLOB.count:-1,bulbs:BULBS_IM?BULBS_IM.count:-1,bulbsOneDraw:bMesh,spool:sp,heroRig:!!(S&&S.hero&&S.hero.rig),heroAtk:S&&S.hero?+(S.hero.atk||0).toFixed(2):0,
    decals:DECAL&&DECAL.inited?DECAL.pool.filter(d=>d.t>=0).length:-1,drawCalls:R.info.render.calls,meshTotal:window.__v11diag?window.__v11diag.get().meshes:-1,
    chipKids:S&&S.enemies[0]&&S.enemies[0].m?S.enemies[0].m.chip.children.length:-1,enemyKinds:S?S.enemies.map(e=>e.k).join(','):''}},
  heroState(){const h=S&&S.hero;return h?{atk:h.atk||0,tip:h.tip||0,ang:h.ang||0,rig:!!h.rig,hat:h.rig?h.rig.hat.rotation.x:null,armR:h.rig?h.rig.armR.rotation.x:null}:null},
  jackpot(){jackpotFx(false)},zoomPulse(){return S?S.zoomPulse||0:0},bulbState(){return bPh},
  spin(){spin()},pause(b){if(S)S.paused=!!b},step(n,dt){if(!S)return null;for(let i=0;i<(n||1)&&!S.over;i++)update(dt||.05);return{wave:S.wave,on:S.on,over:S.over,enemies:S.enemies.length,shots:S.shots.length}},zoomOut(d){camS.tr=d;camS.r=d},zoomAng(th,ph){camS.tth=th;camS.th=th;camS.tph=ph;camS.ph=ph},glErr(){try{const gl=R.getContext();return gl?gl.getError():null}catch(e){return 'err'}},feltPx(){try{const d=FELT.c.getContext('2d').getImageData(600,400,1,1).data;return[FELTKEY,d[0],d[1],d[2],d[3]]}catch(e){return ['err',String(e)]}},texLive(){try{return FELT.tex.image?[FELT.tex.image.width,FELT.tex.image.height,FELT.tex.version]:null}catch(e){return null}},frameCalls(){try{const was=R.info.autoReset;R.info.autoReset=false;R.info.reset();if(composer&&GFX==='high')composer.render();else R.render(scene,cam);const c=R.info.render.calls;R.info.autoReset=was;return c}catch(e){return -1}},ctxLost(){try{const gl=R.getContext();return gl?gl.isContextLost():null}catch(e){return null}},bulbColors(){try{return BULBS_IM&&BULBS_IM.instanceColor?Array.from(BULBS_IM.instanceColor.array.slice(0,9)).map(v=>+v.toFixed(2)):null}catch(e){return null}},
  showcase(mode){if(!S)return 0;
    if(mode==='towers'){const list=[['cherry',1],['lemon',3],['bell',5],['dia',1],['seven',3],['cannon',1],['storm',1],['crystal',1]],cells=[[1,0],[3,0],[5,0],[7,0],[9,0],[2,2],[4,2],[6,2]];
      for(let i=0;i<list.length;i++){const a=list[i],[c,r]=cells[i];if(S.towers.some(t=>t.c===c&&t.r===r))continue;const tw={t:a[0],l:a[1],c,r,x:wx(c),z:wz(r),cd:0,kills:0,gear:[],path:null};buildTower(tw);S.towers.push(tw)}S.paused=true;S.aimT=1;return S.towers.length}
    if(mode==='enemies'){const ks=['norm','fast','tank','shield','split','mini','gold','boss'];for(const k of ks)spawn(k);
      S.enemies.forEach((e,i)=>{e.x=-5.1+i*1.35;e.z=1.9;e.sp=1;e.g.position.set(e.x,0,e.z);e.g.rotation.y=-Math.PI/2;e.wob=0});S.paused=true;return S.enemies.length}
    if(mode==='raid'){spawn('raid');const e=S.enemies[S.enemies.length-1];e.x=0;e.z=1.2;e.g.position.set(e.x,0,e.z);e.g.rotation.y=-Math.PI/2;S.paused=true;return 1}
    return 0}
})}}catch(e){}
}