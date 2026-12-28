'use strict';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=1280,H=720,DPR=1;
function resize(){const a=innerWidth,b=innerHeight,s=Math.min(a/1280,b/720);W=1280;H=720;DPR=Math.min(devicePixelRatio||1,1.5);
cv.width=W*DPR;cv.height=H*DPR;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';}
addEventListener('resize',resize);resize();
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},
 set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
const S={screen:'menu',sbs:store.get('sbs')!=='0',depth:Math.min(3,+(store.get('depth')??1.1)),align:+(store.get('align')||0),scale:+(store.get('scale2')??.92),swap:store.get('swap')==='1',paused:false,time:0,
 hiReturn:+store.get('hiReturn')||0,hiRunner:+store.get('hiRunner')||0,sound:store.get('sound')==='1'};
const inGame=()=>S.screen==='return'||S.screen==='runner';
function togglePause(){if(inGame())S.paused=!S.paused;return S.paused;}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a,b)=>a+Math.random()*(b-a);
function saveSet(){store.set('sbs',S.sbs?'1':'0');store.set('depth',S.depth);store.set('swap',S.swap?'1':'0');store.set('align',S.align);store.set('scale2',S.scale);}
function saveHi(){store.set('hiReturn',S.hiReturn);store.set('hiRunner',S.hiRunner);}
let AC=null;function blip(f,d=.07,type='sine',g=.05){if(!S.sound||typeof AudioContext==='undefined')return;
 try{AC=AC||new AudioContext();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),v=AC.createGain();
 o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,AC.currentTime);
 v.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(v).connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}

/* ---------- FX ---------- */
const FX={parts:[],texts:[],shake:0,flash:0,fade:0,hitstop:0};
function burst(x,y,z,n,col,spd=.5){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=rnd(.2,1)*spd;
 FX.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(-.3,.3),life:rnd(.35,.8),t:0,col,r:rnd(2,6)});}}
function popup(x,y,z,txt,col='#e8c476'){FX.texts.push({x,y,z,txt,col,t:0});}
function stepFX(dt){for(const q of FX.parts){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.vy+=.9*dt;}
 FX.parts=FX.parts.filter(q=>q.t<q.life);
 for(const t of FX.texts){t.t+=dt;t.y-=.25*dt;}FX.texts=FX.texts.filter(t=>t.t<1.1);
 FX.shake=Math.max(0,FX.shake-dt*3);FX.flash=Math.max(0,FX.flash-dt*4);FX.fade=Math.max(0,FX.fade-dt*2.2);}
function drawFX(g,P){for(const q of FX.parts){const p=P(q.x,q.y,q.z);g.globalAlpha=1-q.t/q.life;
  g.fillStyle=q.col;g.beginPath();g.arc(p.x,p.y,q.r*p.s+1,0,7);g.fill();}
 g.globalAlpha=1;g.textAlign='center';
 for(const t of FX.texts){const p=P(t.x,t.y,t.z);g.globalAlpha=1-t.t/1.1;
  g.fillStyle=t.col;g.font=`bold ${Math.max(16,44*p.s)}px Georgia`;g.fillText(t.txt,p.x,p.y);}
 g.globalAlpha=1;}

/* ---------- RETURN ---------- */
const LEVELS=[
 ()=>grid(5,3,0),()=>grid(6,3,1),()=>ring(),()=>grid(7,4,1),()=>diamond()];
function grid(c,r,two){const a=[];for(let y=0;y<r;y++)for(let x=0;x<c;x++)a.push({x:-.72+x*(1.44/(c-1)),y:-.55+y*.34,z:.82+(y%2)*.14,hp:(two&&(x+y)%3===0)?2:1,power:false});return a;}
function ring(){const a=[];for(let i=0;i<14;i++){const t=i/14*Math.PI*2;a.push({x:Math.cos(t)*.62,y:Math.sin(t)*.5-.1,z:.88,hp:i%4===0?2:1,power:i===3});}return a;}
function diamond(){const a=[];for(let r=0;r<5;r++){const n=5-Math.abs(r-2)*2;for(let i=0;i<n;i++)a.push({x:(i-(n-1)/2)*.3,y:-.6+r*.3,z:.84+(r%2)*.12,hp:r===2?2:1,power:r===0&&i===0});}return a;}
const R={};
function resetReturn(level=0,score=0,lives=3){Object.assign(R,{level,score,lives,combo:0,slabs:LEVELS[level%LEVELS.length](),
 paddle:{x:0,y:.25,w:.42},ball:{x:0,y:.25,z:.06,vx:.12,vy:-.08,vz:.42,stuck:true},msg:'Drag to move · tap to launch',over:false,win:false,wide:0});}
resetReturn();
function launchReturn(){if(R.over||!R.ball.stuck)return false;
 R.ball.stuck=false;R.ball.x=R.paddle.x;R.ball.y=R.paddle.y;R.ball.z=.06;
 R.ball.y=R.paddle.y-.17;R.ball.vz=.58;R.ball.vx=rnd(-.18,.18);R.ball.vy=-.12;blip(440,.06);return true;}
function stepReturn(dt){
 if(R.over)return;const b=R.ball;
 if(b.stuck){b.x=R.paddle.x;b.y=R.paddle.y;return;}
 const steps=Math.max(1,Math.ceil(dt/0.008)),h=dt/steps;
 for(let i=0;i<steps;i++){
  b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
  if(b.x<-0.92){b.x=-0.92;b.vx=Math.abs(b.vx);} if(b.x>0.92){b.x=0.92;b.vx=-Math.abs(b.vx);}
  if(b.y<-0.78){b.y=-0.78;b.vy=Math.abs(b.vy);} if(b.y>0.82){b.y=0.82;b.vy=-Math.abs(b.vy);}
  for(const s of R.slabs){if(s.hp>0&&Math.abs(b.z-s.z)<.045&&Math.abs(b.x-s.x)<.15&&Math.abs(b.y-s.y)<.16){
    FX.hitstop=Math.max(FX.hitstop,.04);s.hp--;burst(s.x,s.y,s.z,s.hp===0?26:10,s.power?'#e8c476':'#efe6d4',.7);if(s.hp===0)popup(s.x,s.y-.25,s.z,'+'+(10*(R.combo+1)));blip(520+R.combo*40,.06);b.vz=-Math.abs(b.vz)*1.02;R.combo++;R.score+=10*R.combo;
    if(s.power){R.wide=12;popup(s.x,s.y-.4,s.z,'WIDE PADDLE');} if(s.hp===0&&R.slabs.every(q=>q.hp<=0)){levelDone();return;} break;}}
  if(b.z>=1){b.z=1;b.vz=-Math.abs(b.vz);}
  if(b.vz<0&&b.z<=0.05){
    const pw=(R.wide>0?.62:R.paddle.w);
    if(Math.abs(b.x-R.paddle.x)<pw/2+.07&&Math.abs(b.y-R.paddle.y)<.24){
      const off=clamp((b.x-R.paddle.x)/(pw/2),-1,1);
      b.z=.05;b.vz=Math.min(.92,Math.abs(b.vz)*1.03+.01);
      R.paddleFlash=1;blip(240,.07,'triangle',.06);burst(b.x,b.y,.08,8,'#c49a52',.35);b.vx=clamp(off*.55,-.6,.6);
      const near=R.slabs.filter(q=>q.hp>0).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];
      if(near)b.vx=clamp(b.vx+clamp(near.x-b.x,-1,1)*.14,-.65,.65); // 8deg aim helpb.vy=clamp((b.y-R.paddle.y)*1.4,-.45,.45);
      if(Math.abs(b.vy)<.07)b.vy=b.vy<0?-.07:.07;
    }else{b.z=.05;R.lives--;R.combo=0;blip(140,.3,'triangle',.09);FX.shake=.7;FX.flash=.8;burst(b.x,b.y,.08,30,'#c0392b',.8);
      if(R.lives<=0){R.over=true;S.hiReturn=Math.max(S.hiReturn,R.score);saveHi();}
      else{b.stuck=true;b.x=R.paddle.x;b.y=R.paddle.y;R.msg='Tap to launch';}
      return;}
  }
 }
 if(R.wide>0)R.wide-=dt;R.paddleFlash=Math.max(0,(R.paddleFlash||0)-dt*5);R.paddleVx=lerp(R.paddleVx||0,0,dt*8);
}
function levelDone(){R.score+=250;FX.flash=.5;popup(0,-.2,.6,'LEVEL CLEAR +250');if(R.level>=4){R.over=true;R.win=true;S.hiReturn=Math.max(S.hiReturn,R.score);saveHi();}
 else resetReturn(R.level+1,R.score,R.lives);}
function landing(){const b=R.ball;if(b.stuck||b.vz>=0)return null;let t=(b.z-.05)/(-b.vz);
 let x=b.x+b.vx*t,y=b.y+b.vy*t;
 const fold=(v,lo,hi)=>{const w=hi-lo;let u=((v-lo)%(2*w)+2*w)%(2*w);return lo+(u>w?2*w-u:u);};
 return{x:fold(x,-.92,.92),y:fold(y,-.78,.82)};}

/* ---------- RUNNER ---------- */
const N={};
let seed=12345;function resetRunner(){seed=(Math.random()*1e9)|0;Object.assign(N,{lane:0,x:0,y:0,vy:0,duck:0,speed:14,dist:0,coins:0,score:0,obs:[],coinArr:[],spawn:.55,over:false,msg:'Swipe ← → ↑ ↓',run:0,km:0,breather:45});}
resetRunner();
function srand(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
function spawnChunk(){
 const z=95,pattern=Math.floor(srand()*5),lanes=[-1,0,1].sort(()=>srand()-.5);
 if(pattern===0){N.obs.push({lane:lanes[0],z,type:'train',len:18});N.obs.push({lane:lanes[1],z:z+8,type:'barrier'});}
 else if(pattern===1){N.obs.push({lane:lanes[0],z,type:'barrier'});N.obs.push({lane:lanes[1],z,type:'sign'});}
 else if(pattern===2){N.obs.push({lane:lanes[0],z,type:'train',len:14});}
 else if(pattern===3){N.obs.push({lane:lanes[0],z,type:'sign'});N.obs.push({lane:lanes[1],z:z+10,type:'barrier'});}
 else{N.obs.push({lane:lanes[0],z,type:'barrier'});}
 const cl=srand()<.3?lanes[0]:lanes[2];for(let i=0;i<6;i++)N.coinArr.push({lane:cl,z:z+i*3,y:pattern===1&&i>1&&i<4?1:0,taken:false});
}
function runnerMove(dir){
 if(N.over){if(performance.now()-(N.overAt||0)>350)resetRunner();return;}
 if(dir==='left')N.lane=clamp(N.lane-1,-1,1);
 if(dir==='right')N.lane=clamp(N.lane+1,-1,1);
 if(dir==='up'){if(N.y<=0.01){blip(300,.08,'sine',.03);N.vy=7.2;N.duck=0;}else N.jumpBuf=.15;}
 if(dir==='down'){if(N.y>0.05)N.vy=-13;N.duck=.8;}
}
function stepRunner(dt){
 if(N.over)return;N.run+=dt;N.speed=Math.min(32,14+N.dist*.02);N.dist+=N.speed*dt;
 N.score=Math.floor(N.dist)+N.coins*25;
 const km=Math.floor(N.dist/250);if(km>(N.km||0)){N.km=km;popup(0,-.6,0,(km*250)+'m');blip(990,.1);}
 for(const o of N.obs){if(!o.passed&&o.z<-1){o.passed=true;
  if(Math.abs(N.x-o.lane)>.45&&Math.abs(N.x-o.lane)<1.15){N.score+=15;popup(N.x*.55,-.7,0,'NEAR MISS +15');}}}
 N.x=lerp(N.x,N.lane,1-Math.pow(.000001,dt)); // fast lane settle ~160ms
 if(N.y>0||N.vy>0){N.y+=N.vy*dt;N.vy-=19*dt;if(N.y<0){N.y=0;N.vy=0;N.squash=.09;burst(N.x*.55,-.05,0,6,'#cbbfa5',.25);blip(180,.05,'triangle',.03);}}
 if(N.jumpBuf>0){N.jumpBuf-=dt;if(N.y<=0.01&&N.vy<=0){N.vy=7.2;N.duck=0;N.jumpBuf=0;}}
 if(N.duck>0)N.duck-=dt;N.squash=Math.max(0,(N.squash||0)-dt);
 const stepPhase=Math.floor(N.run*6.5);if(stepPhase!==(N.stepPhase||0)){N.stepPhase=stepPhase;if(N.y<=0.01)blip(150,.03,'triangle',.015);}
 N.breather-=dt;N.spawn-=dt;
 if(N.spawn<=0){if(N.breather<=0){N.breather=45;N.spawn=2.2;popup(0,-.6,0,'BREATHER');}
  else{spawnChunk();const tr=N.obs.some(o=>o.type==='train'&&o.z>80);
   N.spawn=Math.max(.95,rnd(1.5,2.1)*14/N.speed)+(tr?.5:0);}}
 for(const o of N.obs)o.z-=N.speed*dt;
 for(const c of N.coinArr)c.z-=N.speed*dt;
 N.obs=N.obs.filter(o=>o.z>-(o.len||2)-4);N.coinArr=N.coinArr.filter(c=>c.z>-3&&!c.taken);
 for(const c of N.coinArr)if(Math.abs(c.z)<1.1&&Math.abs(N.x-c.lane)<.45&&Math.abs(N.y-c.y)<.9){c.taken=true;N.coins++;burst(c.lane*.55,-.35,0,10,'#e8c476',.4);if(N.coins%10===0)popup(0,-.5,0,N.coins+' COINS');blip(880+N.coins%8*40,.06);}
 for(const o of N.obs){
   const inZ=o.type==='train'?(o.z<0.6&&o.z+o.len>0):Math.abs(o.z)<0.75;
   if(!inZ||Math.abs(N.x-o.lane)>.45)continue;
   let hit=false;
   if(o.type==='barrier')hit=N.y<0.75;
   if(o.type==='sign')hit=N.duck<=0&&N.y<1.4;
   if(o.type==='train')hit=N.y<1.55;
   if(hit){FX.shake=1;FX.flash=1;burst(N.x*.55,-.4,0,36,'#efe6d4',.9);blip(110,.25,'triangle',.09);N.over=true;S.hiRunner=Math.max(S.hiRunner,N.score);saveHi();N.msg='Crash — tap to run again';N.overAt=performance.now();return;}
 }
}

/* ---------- drawing ---------- */
function proj(eye){return (x,y,z)=>{const s=1/(1+z*1.15);const cx=640,cy=380;
 return{x:cx+x*430*s+eye*(S.depth*46*(z-.25)+S.align),y:cy+y*300*s,s};};}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);}
function drawReturn(g,eye){const P=proj(eye);
 g.fillStyle='#0b0908';g.fillRect(0,0,1280,720);
 // tunnel
 for(let i=0;i<6;i++){const z=i/5,a=P(-1,-.9,z),b=P(1,.95,z);
  g.strokeStyle=`rgba(196,154,82,${.10+i*.05})`;g.lineWidth=2;g.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y);}
 // slabs far first
 for(const s of [...R.slabs].sort((a,b)=>b.z-a.z)){if(s.hp<=0)continue;const p=P(s.x,s.y,s.z);
  g.fillStyle=s.power?'#c49a52':(s.hp===2?'#7a5c2e':'#efe6d4');
  rr(g,p.x,p.y,120*p.s,86*p.s,10*p.s);g.fill();
  if(s.hp===2){g.strokeStyle='#2a2015';g.lineWidth=3;g.beginPath();g.moveTo(p.x-30*p.s,p.y-20*p.s);g.lineTo(p.x+10*p.s,p.y+5*p.s);g.lineTo(p.x-8*p.s,p.y+28*p.s);g.stroke();}}
 drawFX(g,P);
 // landing ring
 const L=landing();if(L){const p=P(L.x,L.y,.05);g.strokeStyle='#c49a52';g.lineWidth=4;
  g.beginPath();g.ellipse(p.x,p.y,54,20,0,0,7);g.stroke();}
 // paddle
 const pw=R.wide>0?.62:R.paddle.w,pp=P(R.paddle.x,R.paddle.y,.03);
 g.fillStyle=R.paddleFlash>0?'#fff3d6':'rgba(239,230,212,.92)';g.save();g.translate(pp.x,pp.y);g.rotate(clamp((R.paddleVx||0)*.06,-.12,.12));rr(g,0,0,pw*430,58,20);g.fill();g.restore();
 g.strokeStyle='#c49a52';g.lineWidth=5;rr(g,pp.x,pp.y,pw*430,58,20);g.stroke();
 // aim arrow
 if(!R.ball.stuck&&R.ball.vz>0){g.strokeStyle='rgba(196,154,82,.8)';g.lineWidth=4;g.beginPath();
  g.moveTo(pp.x,pp.y-70);g.lineTo(pp.x+R.ball.vx*160,pp.y-150);g.stroke();}
 // ball shadow on paddle plane + trail
 const b=R.ball.stuck?{x:R.paddle.x,y:R.paddle.y-.17,z:.07}:R.ball,bp=P(b.x,b.y,b.z);
 const sh=P(b.x,b.y,.04);g.fillStyle='rgba(0,0,0,.45)';g.beginPath();
 g.ellipse(sh.x,sh.y,lerp(40,14,b.z),lerp(13,5,b.z),0,0,7);g.fill();
 if(!R.ball.stuck){R.trail=R.trail||[];R.trail.unshift({x:b.x,y:b.y,z:b.z});R.trail.length=Math.min(R.trail.length,14);
  R.trail.forEach((t,i)=>{const tp=P(t.x,t.y,t.z);g.globalAlpha=.28*(1-i/14);
   g.fillStyle='#e8c476';g.beginPath();g.arc(tp.x,tp.y,lerp(26,8,t.z)*(1-i/18),0,7);g.fill();});g.globalAlpha=1;}
 const rad=lerp(34,11,b.z);const gr=g.createRadialGradient(bp.x-rad/3,bp.y-rad/3,2,bp.x,bp.y,rad);
 gr.addColorStop(0,'#fff8ea');gr.addColorStop(1,'#c49a52');g.fillStyle=gr;
 g.beginPath();g.arc(bp.x,bp.y,rad,0,7);g.fill();
 hud(g,`RETURN  Level ${R.level+1}   Score ${R.score}   Lives ${'●'.repeat(Math.max(0,R.lives))}   Best ${S.hiReturn}`);
 if(R.ball.stuck&&!R.over)center(g,R.msg,34,640);
 if(R.over)center(g,R.win?'You cleared RETURN':'Out of lives — tap to retry level',46,360);
}
function drawRunner(g,eye){
 g.fillStyle='#14100d';g.fillRect(0,0,1280,720);
 const horizon=250+eye*0;
 const P=(lane,y,z)=>{const s=1/(1+z*.055);return{x:640+lane*300*s+eye*(S.depth*30*(1-s)+S.align),y:horizon+(430)*s-y*150*s,s};};
 // sky + sun
 const gr=g.createLinearGradient(0,0,0,720);gr.addColorStop(0,'#241a12');gr.addColorStop(.45,'#4a3220');gr.addColorStop(1,'#0b0908');
 g.fillStyle=gr;g.fillRect(0,0,1280,720);
 g.fillStyle='#c49a52';g.beginPath();g.arc(640+eye*S.depth*8,horizon-40,52,0,7);g.fill();
 // parallax pillars
 for(let i=0;i<10;i++){const z=((i*19-(N.dist*1.0)%190)+190)%190,pp2=P(i%2?2.6:-2.6,0,z);
  g.fillStyle=`rgba(58,45,32,${.85*(1-z/200)})`;g.fillRect(pp2.x-16*pp2.s,pp2.y-340*pp2.s,32*pp2.s,340*pp2.s);
  g.fillStyle=`rgba(232,196,118,${.7*(1-z/200)})`;g.fillRect(pp2.x-16*pp2.s,pp2.y-340*pp2.s,32*pp2.s,7*pp2.s);}
 // ground + tracks
 g.fillStyle='#1d1712';g.beginPath();g.moveTo(90,720);g.lineTo(1190,720);g.lineTo(760,horizon);g.lineTo(520,horizon);g.fill();
 for(const lane of[-1,0,1])for(const off of[-.32,.32]){const a=P(lane+off,0,0),b=P(lane+off,0,95);
  g.strokeStyle='rgba(239,230,212,.55)';g.lineWidth=3;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
 // sleepers moving
 const off=4-(N.dist%4);for(let z=off;z<95;z+=4){const a=P(-1.45,0,z),b=P(1.45,0,z);
  g.strokeStyle=`rgba(196,154,82,${.5*(1-z/100)})`;g.lineWidth=Math.max(1,7*a.s);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
 // coins
 for(const c of [...N.coinArr].sort((a,b)=>b.z-a.z)){const p=P(c.lane,c.y+.45,c.z);if(p.s<.04)continue;
  g.fillStyle='#e8c476';g.beginPath();g.ellipse(p.x,p.y,Math.abs(Math.sin(S.time*5+c.z))*20*p.s+3*p.s,26*p.s,0,0,7);g.fill();
  g.strokeStyle='#8a6d3b';g.stroke();}
 // obstacles far first
 for(const o of [...N.obs].sort((a,b)=>b.z-a.z)){if(o.z<-1&&o.type!=='train')continue;g.globalAlpha=clamp((95-o.z)/15,0,1);
  if(o.type==='train'){const f=P(o.lane,0,Math.max(0,o.z)),bk=P(o.lane,0,o.z+o.len);
   const w=250*f.s,h=300*f.s;
   g.fillStyle='#3a2d20';g.fillRect(bk.x-125*bk.s,bk.y-300*bk.s,250*bk.s,300*bk.s);
   g.fillStyle='#57432c';g.beginPath();g.moveTo(f.x+w/2,f.y-h);g.lineTo(bk.x+125*bk.s,bk.y-300*bk.s);
   g.lineTo(bk.x+125*bk.s,bk.y);g.lineTo(f.x+w/2,f.y);g.fill();
   g.fillStyle='rgba(239,230,212,.75)';for(let wi=0;wi<4;wi++){const wz=o.z+3+wi*4,wp=P(o.lane+.42,0,wz);
    g.fillRect(wp.x,wp.y-235*wp.s,26*wp.s,52*wp.s);}
   g.fillStyle='#efe6d4';rr(g,f.x,f.y-h/2,w,h,18*f.s);g.fill();
   g.fillStyle='#241a12';rr(g,f.x,f.y-h*.72,w*.72,h*.3,10*f.s);g.fill();
   g.fillStyle='#c49a52';g.fillRect(f.x-w/2,f.y-h*.38,w,h*.09);
   g.fillStyle='#fff3d6';g.beginPath();g.arc(f.x-w*.28,f.y-h*.2,13*f.s,0,7);g.arc(f.x+w*.28,f.y-h*.2,13*f.s,0,7);g.fill();
  }else if(o.type==='barrier'){const p=P(o.lane,0,o.z);
   g.fillStyle='#c49a52';rr(g,p.x,p.y-55*p.s,240*p.s,110*p.s,10*p.s);g.fill();
   g.fillStyle='#241a12';for(let i=-2;i<3;i++)g.fillRect(p.x+i*48*p.s-8*p.s,p.y-105*p.s,16*p.s,100*p.s);
  }else{const p=P(o.lane,0,o.z);
   g.fillStyle='#efe6d4';rr(g,p.x,p.y-235*p.s,250*p.s,120*p.s,12*p.s);g.fill();g.strokeStyle='#c49a52';g.lineWidth=Math.max(2,10*p.s);g.stroke();
   g.fillStyle='#241a12';g.font=`bold ${Math.max(10,54*p.s)}px Georgia`;g.textAlign='center';g.fillText('DUCK',p.x,p.y-215*p.s);
   g.fillStyle='#8a6d3b';g.fillRect(p.x-128*p.s,p.y-300*p.s,14*p.s,300*p.s);g.fillRect(p.x+114*p.s,p.y-300*p.s,14*p.s,300*p.s);
  }}
 g.globalAlpha=1;
 // runner (courier) near plane
 const p=P(N.x,N.y,0),duck=(N.duck>0?0.62:1)*(N.squash>0?.86:1),bob=N.y>0?0:Math.sin(N.run*13)*7;
 const lean=clamp((N.lane-N.x)*.35,-.3,.3);
 g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(p.x,P(N.x,0,0).y+8,62,14,0,0,7);g.fill();
 const bx=p.x+lean*40,by=p.y+bob;
 g.strokeStyle='#efe6d4';g.lineCap='round';
 const hipY=by-95*duck,shY=by-175*duck;
 g.lineWidth=17;g.beginPath();g.moveTo(bx,hipY);g.lineTo(bx,shY);g.stroke(); // torso
 g.fillStyle='#efe6d4';g.beginPath();g.arc(bx,shY-34,27,0,7);g.fill(); // head
 g.fillStyle='#c49a52';g.fillRect(bx-30,shY-58,60,13); // cap
 const sw=N.y>0?.4:Math.sin(N.run*13);
 g.lineWidth=14;
 g.beginPath();g.moveTo(bx,hipY);g.lineTo(bx+sw*52,by-(N.y>0?55:8));g.stroke();
 g.beginPath();g.moveTo(bx,hipY);g.lineTo(bx-sw*52,by-(N.y>0?25:8));g.stroke();
 g.beginPath();g.moveTo(bx,shY+12);g.lineTo(bx-sw*58,shY+72*duck);g.stroke();
 g.beginPath();g.moveTo(bx,shY+12);g.lineTo(bx+sw*58,shY+72*duck);g.stroke();
 g.fillStyle='#c49a52';rr(g,bx,shY+48*duck,58,66*duck,12);g.fill(); // pack
 if(N.speed>21){g.strokeStyle='rgba(239,230,212,.35)';g.lineWidth=3;
  for(let i=0;i<8;i++){const sx=140+((i*173+S.time*900)%1000),sy=120+((i*97)%420);
   g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-46,sy);g.stroke();}}
 drawFX(g,(x,y,z)=>P(x/.55,-y,0));
 hud(g,`RUNNER   Score ${N.score}   Coins ${N.coins}   Best ${S.hiRunner}`);
 if(N.over)center(g,N.msg,44,330);
 else if(N.run<3)center(g,'Swipe ← → change lane · ↑ jump · ↓ duck',30,160);
}
function hud(g,t){g.fillStyle='rgba(10,8,6,.65)';g.fillRect(240,58,800,52);
 g.fillStyle='#efe6d4';g.font='30px Georgia';g.textAlign='center';g.fillText(t,640,94);}
function center(g,t,size,y){g.fillStyle='rgba(10,8,6,.72)';const w=g.measureText(t).width;
 g.font=`${size}px Georgia`;g.fillRect(640-g.measureText(t).width/2-26,y-size-14,g.measureText(t).width+52,size+34);
 g.fillStyle='#efe6d4';g.textAlign='center';g.fillText(t,640,y);}
function drawMenu(g,eye){
 g.fillStyle='#0b0908';g.fillRect(0,0,1280,720);
 g.textAlign='center';g.fillStyle='#c49a52';g.font='26px Georgia';
 g.fillText('R A Y N E O   G T',640+eye*4,120);
 g.fillStyle='#efe6d4';g.font='84px Georgia';g.fillText('Two games in depth',640+eye*4,215);
 g.globalAlpha=.75+.25*Math.sin(S.time*2.4);card(g,380,430,'RETURN','Breakout into depth.\nDrag paddle · tap launch',eye);
 card(g,900,430,'RUNNER','Three tracks, trains, coins.\nSwipe lanes · jump · duck',eye);
 g.globalAlpha=1;g.font='25px Georgia';g.fillStyle='#cbbfa5';
 g.fillText('Tap a game · Glasses 3D: Volume + Spatial · Depth buttons above',640,665);
}
function card(g,x,y,title,body,eye){g.strokeStyle='#8a6d3b';g.lineWidth=3;
 rr(g,x+eye*10,y,430,300,24);g.stroke();g.fillStyle='rgba(239,230,212,.05)';g.fill();
 g.fillStyle='#efe6d4';g.font='58px Georgia';g.textAlign='center';g.fillText(title,x+eye*10,y-55);
 g.font='27px Georgia';body.split('\n').forEach((l,i)=>g.fillText(l,x+eye*10,y+25+i*42));}
function drawCalib(g,eye){g.fillStyle='#0b0908';g.fillRect(0,0,1280,720);
 g.strokeStyle='#c49a52';g.lineWidth=14;const cx=640+eye*(S.depth*180+S.align*3);
 g.beginPath();g.moveTo(cx-170,330);g.lineTo(cx+170,330);g.moveTo(cx,160);g.lineTo(cx,500);g.stroke();
 g.strokeStyle='rgba(239,230,212,.5)';g.lineWidth=2;g.strokeRect(340,140,600,440);
 g.fillStyle='#efe6d4';g.font='34px Georgia';g.textAlign='center';
 g.fillText('Depth '+S.depth.toFixed(2)+' · Distance '+(S.scale<.6?'far':S.scale<.85?'mid':'near')+' '+S.scale.toFixed(2),640,470);
 g.fillText('One cross, no pull? Depth is right.',640,520);
 g.font='27px Georgia';g.fillStyle='#cbbfa5';
 g.fillText('Drag left/right = depth. Drag up = farther away, down = closer.',640,580);
 g.fillText('Tap (no drag) to go back. Setting saves automatically.',640,622);
 // slider track
 g.strokeStyle='rgba(239,230,212,.4)';g.lineWidth=6;g.beginPath();g.moveTo(340,665);g.lineTo(940,665);g.stroke();
 g.fillStyle='#c49a52';g.beginPath();g.arc(340+(S.depth/3)*600,665,20,0,7);g.fill();}
function draw(){
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
 const views=S.sbs?[-1,1]:[0];
 for(let i=0;i<views.length;i++){
  const eye=S.swap?-views[i]:views[i];
  ctx.save();
  if(FX.shake>0)ctx.translate(rnd(-1,1)*FX.shake*10,rnd(-1,1)*FX.shake*7);
  if(S.sbs){ctx.beginPath();ctx.rect(i*640,0,640,720);ctx.clip();ctx.translate(i*640,0);ctx.scale(.5,1);}
  ctx.translate(640,360);ctx.scale(S.scale,S.scale);ctx.translate(-640,-360);
  if(S.screen==='menu')drawMenu(ctx,eye);
  else if(S.screen==='calib')drawCalib(ctx,eye);
  else if(S.screen==='return')drawReturn(ctx,eye);
  else drawRunner(ctx,eye);
  if(S.paused)center(ctx,'Paused — double-tap or Space',40,380);
  ctx.restore();
 }
 if(S.sbs){ctx.fillStyle='#000';ctx.fillRect(638,0,4,720);}
 if(FX.flash>0){ctx.fillStyle=`rgba(232,196,118,${FX.flash*.18})`;ctx.fillRect(0,0,W,H);}
 if(FX.fade>0){ctx.fillStyle=`rgba(0,0,0,${FX.fade})`;ctx.fillRect(0,0,W,H);}
}

/* ---------- input ---------- */
const SWIPE_PX=40;
function classifySwipe(tx,ty){if(Math.max(Math.abs(tx),Math.abs(ty))<SWIPE_PX)return null;
 return Math.abs(tx)>Math.abs(ty)?(tx>0?'right':'left'):(ty>0?'down':'up');}
let drag=null,lastTapUp=0;
function isDoubleTap(prev,now){return prev>0&&now-prev<350;}
function pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*1280,y:(e.clientY-r.top)/r.height*720};}
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(drag)return; // ignore second touches
 try{cv.setPointerCapture(e.pointerId);}catch(err){}
 const p=pos(e);
 drag={id:e.pointerId,x:p.x,y:p.y,sx:p.x,sy:p.y,t:performance.now(),moved:false};});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const p=pos(e);
 if(S.paused){drag.x=p.x;drag.y=p.y;drag.sx=p.x;drag.sy=p.y;return;}
 const dx=p.x-drag.x,dy=p.y-drag.y;
 if(Math.abs(p.x-drag.sx)+Math.abs(p.y-drag.sy)>(S.screen==='return'?2:14))drag.moved=true;
 if(S.screen==='calib'&&drag.moved){
   S.depth=clamp(S.depth+dx*.0026*(S.sbs?2:1),0,3);
   S.scale=clamp(S.scale-dy*.0009,.58,1.05);saveSet();
 }
 if(S.screen==='return'&&drag.moved){
   R.paddleVx=dx*.14;R.paddle.x=clamp(R.paddle.x+dx/300*1.35,-.85,.85);
   R.paddle.y=clamp(R.paddle.y+dy/300*1.35,-.65,.75);
   if(R.ball.stuck){R.ball.x=R.paddle.x;R.ball.y=R.paddle.y;}
 }
 if(S.screen==='runner'){
   const dir=classifySwipe(p.x-drag.sx,p.y-drag.sy);
   if(dir){const horiz=dir==='left'||dir==='right',now=performance.now();
    // one lane per flick: rearm on lift, reversal, or 250ms
    if(!horiz||!drag.laneDir||drag.laneDir!==dir||now-(drag.laneAt||0)>250){
     runnerMove(dir);if(horiz){drag.laneDir=dir;drag.laneAt=now;}}
    drag.sx=p.x;drag.sy=p.y;}
 }
 drag.x=p.x;drag.y=p.y;});
cv.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const p=pos(e),now=performance.now();
 const wasTap=!drag.moved&&now-drag.t<400;
 if(wasTap&&(S.screen==='return'||S.screen==='runner')&&isDoubleTap(lastTapUp,now)){
   togglePause();lastTapUp=0;drag=null;return;}
 if(wasTap)lastTapUp=now;
 if(drag&&!drag.moved&&!S.paused){
  if(S.screen==='calib'){S.screen='menu';}
  else if(S.screen==='menu'){
    // in SBS each half is a full view: use position within half
    const hx=S.sbs?(p.x%640)*2:p.x;S.screen=hx<640?'return':'runner';FX.fade=.85;
    lastTapUp=0;if(S.screen==='return')resetReturn();else resetRunner();}
  else if(S.screen==='return'){
    if(R.over)resetReturn(R.level,Math.max(0,R.score-200),3);
    else launchReturn();}
  else if(S.screen==='runner'&&N.over&&performance.now()-(N.overAt||0)>350)resetRunner();
 }
 drag=null;});
cv.addEventListener('pointercancel',e=>{if(drag&&e.pointerId!==drag.id)return;drag=null;if(inGame())S.paused=true;});
addEventListener('keydown',e=>{
 if(e.repeat&&!(S.screen==='return'&&e.key.startsWith('Arrow')))return;
 if(e.key==='Escape'){goMenu();}
 if(e.key==='['){S.depth=clamp(S.depth-.25,0,3);saveSet();}
 if(e.key===']'){S.depth=clamp(S.depth+.25,0,3);saveSet();}
 if(e.key===','){S.align=clamp(S.align-4,-24,24);saveSet();}
 if(e.key==='.'){S.align=clamp(S.align+4,-24,24);saveSet();}
 if(e.key==='f'||e.key==='F'){S.sbs=!S.sbs;$('bMode').textContent=S.sbs?'3D SBS':'Flat';saveSet();}
 if(e.key===' '){e.preventDefault();togglePause();}
 if(S.screen==='runner'&&!S.paused){if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')runnerMove('left');
  if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')runnerMove('right');
  if(e.key==='ArrowUp'||e.key.toLowerCase()==='w')runnerMove('up');
  if(e.key==='ArrowDown'||e.key.toLowerCase()==='s')runnerMove('down');}
 if(S.screen==='return'&&!S.paused){if(e.key==='ArrowLeft')R.paddle.x=clamp(R.paddle.x-.09,-.85,.85);
  if(e.key==='ArrowRight')R.paddle.x=clamp(R.paddle.x+.09,-.85,.85);
  if(e.key==='ArrowUp')R.paddle.y=clamp(R.paddle.y-.08,-.65,.75);
  if(e.key==='ArrowDown')R.paddle.y=clamp(R.paddle.y+.08,-.65,.75);
  if(e.key==='Enter')launchReturn();}
 if(S.screen==='menu'){if(e.key==='1'){S.screen='return';resetReturn();}
  if(e.key==='2'){S.screen='runner';resetRunner();}}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(S.screen==='return'||S.screen==='runner'))S.paused=true;});
if(typeof matchMedia!=='undefined')matchMedia('(orientation: portrait)').addEventListener?.('change',e=>{if(e.matches&&(S.screen==='return'||S.screen==='runner'))S.paused=true;});
function goMenu(){syncHi();S.screen='menu';S.paused=false;}
function syncHi(){S.hiReturn=Math.max(S.hiReturn,R.score);S.hiRunner=Math.max(S.hiRunner,N.score);saveHi();}
const $=id=>document.getElementById(id);
$('bMenu').onclick=e=>{goMenu();e.currentTarget.blur();};
$('bMode').onclick=e=>{S.sbs=!S.sbs;e.target.textContent=S.sbs?'3D SBS':'Flat';saveSet();e.currentTarget.blur();};
$('bMode').textContent=S.sbs?'3D SBS':'Flat';
$('bCalib').onclick=e=>{S.screen='calib';S.paused=false;e.currentTarget.blur();};
$('bDepth').onclick=e=>{S.depth=clamp(S.depth-.25,0,3);saveSet();e.currentTarget.blur();};
$('bDepth2').onclick=e=>{S.depth=clamp(S.depth+.25,0,3);saveSet();e.currentTarget.blur();};
$('bSwap').onclick=e=>{S.swap=!S.swap;saveSet();e.currentTarget.blur();};
$('bPause').onclick=e=>{togglePause();e.currentTarget.blur();};
$('bAlign').onclick=e=>{S.align=S.align>=24?-24:S.align+4;saveSet();e.currentTarget.blur();};
$('bSound').onclick=e=>{S.sound=!S.sound;e.target.textContent=S.sound?'Sound on':'Sound off';store.set('sound',S.sound?'1':'0');blip(660,.08);e.currentTarget.blur();};
$('bSound').textContent=S.sound?'Sound on':'Sound off';

let last=performance.now(),acc=0;const STEP=1/120;
function frame(now){let dt=Math.min(.1,(now-last)/1000);last=now;
 if(!S.paused){acc+=dt;let n=0;
  while(acc>=STEP&&n<12){if(FX.hitstop>0){FX.hitstop-=STEP;acc-=STEP;n++;continue;}S.time+=STEP;
   if(S.screen==='return')stepReturn(STEP);
   if(S.screen==='runner')stepRunner(STEP);
   stepFX(STEP);acc-=STEP;n++;}
  if(n>=12)acc=0;}
 draw();requestAnimationFrame(frame);}
requestAnimationFrame(frame);

/* test hooks */
window.__game={S,R,N,resetReturn,resetRunner,stepReturn,stepRunner,runnerMove,landing,LEVELS,classifySwipe,spawnChunk,isDoubleTap,draw,goMenu,togglePause,launchReturn,store};
