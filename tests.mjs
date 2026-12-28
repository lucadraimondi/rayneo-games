import fs from 'fs';import vm from 'vm';
const src=fs.readFileSync(new URL('./app.js',import.meta.url),'utf8');
const noop=()=>{};const grad={addColorStop:noop};
const ctxStub=new Proxy({},{get:(t,k)=>k==='createRadialGradient'||k==='createLinearGradient'?()=>grad:k==='measureText'?()=>({width:100}):noop,set:()=>true});
const el=()=>({getContext:()=>ctxStub,style:{},addEventListener:noop,setPointerCapture:noop,getBoundingClientRect:()=>({left:0,top:0,width:1280,height:720})});
const sandbox={console,performance:{now:()=>0},localStorage:{getItem:()=>null,setItem:noop},
 document:{getElementById:()=>el(),addEventListener:noop,hidden:false},
 addEventListener:noop,requestAnimationFrame:noop,innerWidth:1280,innerHeight:720,devicePixelRatio:1,setTimeout};
sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(src,sandbox);
const G=sandbox.window.__game;let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m));};
// RETURN bot: paddle tracks landing
for(let run=0;run<30;run++){G.resetReturn(run%5);G.R.ball.stuck=false;G.R.ball.vz=.5;
 for(let t=0;t<60*90&&!G.R.over;t++){const L=G.landing();
  if(L){G.R.paddle.x=Math.max(-.85,Math.min(.85,L.x));G.R.paddle.y=Math.max(-.65,Math.min(.75,L.y));}
  if(G.R.ball.stuck){G.R.ball.stuck=false;G.R.ball.vz=.5;}
  G.stepReturn(1/60);}
 ok(G.R.score>0,'return scores run '+run);}
ok(G.R.lives>=-0,'return lives sane');
// max speed no tunnel through paddle plane
G.resetReturn();G.R.ball={x:0,y:.25,z:.3,vx:0,vy:0,vz:-2,stuck:false};G.R.paddle={x:0,y:.25,w:.42};
for(let i=0;i<20;i++)G.stepReturn(1/60);ok(G.R.ball.vz>0,'fast ball intercepted');
// levels have slabs
G.LEVELS.forEach((f,i)=>ok(f().length>=9,'level '+(i+1)+' slabs'));
// RUNNER bot: dodge by looking ahead
let crashes=0,dist=0;
for(let run=0;run<40;run++){G.resetRunner();
 for(let t=0;t<60*45&&!G.N.over;t++){
  const danger=G.N.obs.filter(o=>o.z>2&&o.z<Math.max(16,G.N.speed*1.1)&&Math.abs(G.N.x-o.lane)<.5)
    .sort((a,b)=>a.z-b.z)[0];
  if(danger){if(danger.type==='barrier')G.runnerMove('up');
   else if(danger.type==='sign')G.runnerMove('down');
   else{const free=[-1,0,1].find(l=>!G.N.obs.some(o=>o.z>0&&o.z<Math.max(24,G.N.speed*1.3)&&o.lane===l));
     if(free!==undefined&&free!==G.N.lane)G.runnerMove(free<G.N.lane?'left':'right');}}
  G.stepRunner(1/60);}
 dist+=G.N.dist;if(G.N.over)crashes++;}
console.log('runner avg dist',Math.round(dist/40),'crashes/40',crashes);
ok(dist/40>250,'runner bot survives meaningfully');
// lane/jump/duck mechanics
G.resetRunner();G.runnerMove('left');ok(G.N.lane===-1,'lane left');
G.runnerMove('up');ok(G.N.vy>0,'jump');G.runnerMove('down');ok(G.N.duck>0,'duck slam');
// swipe classifier: threshold, axis lock, diagonal dominant
ok(G.classifySwipe(39,0)===null,'swipe under threshold ignored');
ok(G.classifySwipe(40,0)==='right'&&G.classifySwipe(-50,10)==='left','swipe horizontal');
ok(G.classifySwipe(10,-40)==='up'&&G.classifySwipe(-10,40)==='down','swipe vertical');
ok(G.classifySwipe(50,49)==='right'&&G.classifySwipe(49,50)==='down','diagonal locks to dominant axis');
// jump buffer: press just before landing still jumps
G.resetRunner();G.N.y=.25;G.N.vy=-6;G.runnerMove('up');
for(let i=0;i<20&&G.N.vy<=0;i++)G.stepRunner(1/60);
ok(G.N.vy>0,'buffered jump fires on landing');
// spawn solvability: 5000 chunks, never all 3 lanes blocked at same z band
let solvable=true;
for(let i=0;i<5000;i++){G.resetRunner();G.spawnChunk();
 const zs=[...new Set(G.N.obs.map(o=>Math.round(o.z)))];
 for(const z of zs){const lanes=new Set(G.N.obs.filter(o=>Math.abs(o.z-z)<2).map(o=>o.lane));
  if(lanes.size>=3)solvable=false;}}
ok(solvable,'5000 chunks always leave a free lane');
// RETURN long bot soak: no NaN / stuck ball
G.resetReturn();G.R.ball.stuck=false;let sane=true;
for(let t=0;t<60*300;t++){const L=G.landing();
 if(L){G.R.paddle.x=Math.max(-.85,Math.min(.85,L.x));G.R.paddle.y=Math.max(-.65,Math.min(.75,L.y));}
 if(G.R.ball.stuck){G.R.ball.stuck=false;G.R.ball.vz=.5;}
 if(G.R.over)G.resetReturn();
 G.stepReturn(1/60);
 if(!isFinite(G.R.ball.x+G.R.ball.y+G.R.ball.z))sane=false;}
ok(sane,'RETURN 5-min soak finite');

// duck lasts long enough for early swipe; sound off by default (airport)
G.resetRunner();G.runnerMove('down');ok(G.N.duck>=.75,'duck window >=.75s');
ok(G.S.sound===false,'sound off by default');
// chunk spacing: simulate spawns, obstacles never in all 3 lanes within 3z band
let band=true;G.resetRunner();
for(let t=0;t<60*120;t++){G.N.over=false;G.stepRunner(1/60);
 const near=G.N.obs.filter(o=>o.z>0&&o.z<3);
 if(new Set(near.map(o=>o.lane)).size>=3)band=false;}
ok(band,'live spawn stream never walls all lanes');

// double-tap pause: only two quick taps; swipes never reach this (moved taps excluded in handler)
ok(G.isDoubleTap(1000,1300)===true,'double tap within 350ms');
ok(G.isDoubleTap(1000,1400)===false&&G.isDoubleTap(0,100)===false,'slow/first tap not double');
// stuck RETURN ball follows paddle (keyboard move then launch)
G.resetReturn();G.R.paddle.x=.5;G.R.paddle.y=-.2;G.stepReturn(1/60);
ok(G.R.ball.x===.5&&G.R.ball.y===-.2,'stuck ball tracks paddle');
// runner: input right after crash does not instantly restart; later input does
G.resetRunner();G.N.over=true;G.N.overAt=0;G.N.dist=123; // sandbox clock stubbed to 0
G.runnerMove('left');
ok(G.N.over&&G.N.dist===123,'crash guard blocks instant restart');
G.N.overAt=-1000;G.runnerMove('left');
ok(!G.N.over&&G.N.dist===0,'later input restarts runner');

// draw smoke: every screen, SBS + flat + paused, with live obstacles/ball
let drawOk=true;
try{
 G.resetRunner();for(let i=0;i<5;i++)G.spawnChunk();
 G.resetReturn();G.R.ball.stuck=false;
 for(const scr of ['menu','calib','return','runner'])
  for(const sbs of [true,false])for(const paused of [false,true]){
   G.S.screen=scr;G.S.sbs=sbs;G.S.paused=paused;G.draw();}
 G.S.paused=false;G.S.screen='menu';
}catch(e){drawOk=false;console.log('draw error',e.message);}
ok(drawOk,'draw all screens SBS/flat/paused without error');
// every button id app.js wires exists in index.html
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const ids=[...src.matchAll(/\$\('(b\w+)'\)/g)].map(m=>m[1]);
ok(ids.length>=8&&ids.every(id=>html.includes(`id="${id}"`)),'all wired button ids in index.html: '+[...new Set(ids)].join(','));


// paused-state traps: menu/calib must never inherit a frozen pause
G.S.screen='runner';G.S.paused=true;G.goMenu();
ok(G.S.screen==='menu'&&G.S.paused===false,'goMenu clears pause');
// offline: service worker caches the game files, index registers it
const sw=fs.readFileSync(new URL('./sw.js',import.meta.url),'utf8');
ok(sw.includes('index.html')&&sw.includes('app.js'),'sw caches index + app.js');
ok(html.includes('serviceWorker'),'index registers service worker');
// SBS eye mapping: scene 0..1280 must map exactly onto each 640 half (no crop/shift)
ok(src.includes('ctx.translate(i*640,0);ctx.scale(.5,1);'),'SBS transform maps scene onto eye half');
ok(!src.includes('i*640-320'),'no offset SBS transform (left-edge crop bug)');

// pause scoping: menu/calib can never be paused; games can
G.S.screen='menu';G.S.paused=false;G.togglePause();
ok(G.S.paused===false,'pause ignored on menu');
G.S.screen='calib';G.togglePause();
ok(G.S.paused===false,'pause ignored on calibrate');
G.S.screen='runner';G.togglePause();
ok(G.S.paused===true,'pause works in game');G.togglePause();G.S.screen='menu';
// launch resets stale velocity every time
G.resetReturn();G.R.ball.vx=9;G.R.ball.vy=9;G.R.ball.vz=9;
ok(G.launchReturn()&&Math.abs(G.R.ball.vx)<=.18&&G.R.ball.vy===-.12&&G.R.ball.vz===.58,'launch resets velocity');
ok(G.launchReturn()===false,'launch no-op when ball live');
// storage that throws (private mode / file://) must not kill the app
let storageOk=true;
try{
 const sb2={console,performance:{now:()=>0},
  localStorage:{getItem:()=>{throw new Error('denied');},setItem:()=>{throw new Error('denied');}},
  document:{getElementById:()=>el(),addEventListener:noop,hidden:false},
  addEventListener:noop,requestAnimationFrame:noop,innerWidth:1280,innerHeight:720,devicePixelRatio:1,setTimeout};
 sb2.window=sb2;vm.createContext(sb2);vm.runInContext(src,sb2);
 const G2=sb2.window.__game;G2.S.hiReturn=5;G2.goMenu();G2.draw();
}catch(e){storageOk=false;console.log('storage error',e.message);}
ok(storageOk,'app survives throwing localStorage');
// uppercase WASD handled
ok(src.includes("e.key.toLowerCase()==='w'"),'uppercase WASD normalized');

console.log(`\n${pass} passed, ${fail} failed (final)`);process.exit(fail?1:0);
