/* Optional short encounters. Existing actions, no paid gate, no new currency. */
(() => {
  'use strict';
  const text=GFG.eventText,order=['choice','chase','barrier'];
  let randomState=1,bag=[],lastKind='',lastVariants={},introduced=new Set(),levelCount=0,needsNormal=false,finished=0;
  // A separate stream makes layouts independent of visual effects and frame rate.
  const random=()=>{randomState=(Math.imul(randomState,1664525)+1013904223)>>>0;return randomState/4294967296;};
  function shuffle(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;}
  function nextKind(){if(!bag.length){bag=shuffle([...order]);if(bag[0]===lastKind)[bag[0],bag[1]]=[bag[1],bag[0]];}return bag[0];}
  function mastery(){const m=meta.encounterMastery;if(!m||m.version!==1)return {version:1,cleanChases:0,unlocked:false,equipped:false};const n=Math.max(0,Math.min(3,Math.floor(Number(m.cleanChases)||0)));return {version:1,cleanChases:n,unlocked:n===3,equipped:n===3&&m.equipped===true};}
  let current=null,due=6,lastLevel=0,sequence=0,serial=0,runKey='',geometry={hero:hx(),scale:u};
  const offer=document.createElement('div');offer.id='gfg-route-choice';offer.className='ov rui-surface';offer.style.zIndex='44';document.body.append(offer);GFG.registerOverlay(offer);
  const hud=document.createElement('section');hud.id='gfg-encounter-hud';hud.hidden=true;hud.setAttribute('role','status');hud.setAttribute('aria-live','polite');document.body.append(hud);
  const title=document.createElement('strong'),description=document.createElement('p'),progress=document.createElement('progress');hud.append(title,description,progress);
  const wardrobe=document.createElement('div');wardrobe.id='gfg-mastery';wardrobe.className='ov rui-surface';wardrobe.style.zIndex='50';document.body.append(wardrobe);GFG.registerOverlay(wardrobe);
  function renderMastery(){
    const m=mastery();
    wardrobe.innerHTML='<div class="box"><h2>'+text('masteryTitle')+'</h2><div class="gfg-trail-preview" aria-hidden="true">👟 ✦ ✧ ✦</div><h3>'+text('trailName')+'</h3><p>'+text('masteryGoal')+'</p><p>'+text('masteryProgress',{n:m.cleanChases})+'</p><progress max="3" value="'+m.cleanChases+'" aria-label="'+text('masteryProgress',{n:m.cleanChases})+'"></progress><p>'+text('cosmeticOnly')+'</p>'+(m.unlocked?'<button data-trail-toggle aria-pressed="'+m.equipped+'">'+text(m.equipped?'trailOff':'trailOn')+'</button>':'<p>'+text('masteryLocked')+'</p>')+'<button data-x="1">'+GFG.text('back')+'</button></div>';
  }
  function openMastery(){if(st==='play'&&!paused)setPause(true);renderMastery();wardrobe.style.display='flex';}
  wardrobe.onclick=e=>{
    if(e.target.closest('[data-x]')){wardrobe.style.display='none';return;}
    if(e.target.closest('[data-trail-toggle]')){const m=mastery();if(m.unlocked){m.equipped=!m.equipped;meta.encounterMastery=m;save();renderMastery();wardrobe.querySelector('[data-trail-toggle]')?.focus();}}
  };
  function decorate(root){
    const host=root.querySelector('.rui-shell,.mc,.box');if(!host)return;
    if(root===menuEl&&host.dataset.releaseView&&!['home','hero'].includes(host.dataset.releaseView))return;
    let b=host.querySelector('[data-gfg-mastery]');
    if(!b){b=document.createElement('button');b.dataset.gfgMastery='1';b.className='gfg-mastery-link';const anchor=host.querySelector(root===menuEl?'[data-a="dev"]':root===endEl?'[data-a="again"]':root===pzEl?'[data-a="resume"]':'h1,h2');if(anchor)anchor.after(b);else host.append(b);}
    const label='✦ '+text('masteryTitle')+' · '+text('masteryProgress',{n:mastery().cleanChases});if(b.textContent!==label)b.textContent=label;
  }
  const masteryRoots=[menuEl,profEl,pzEl,endEl];
  const masteryObserver=new MutationObserver(()=>masteryRoots.forEach(decorate));
  masteryRoots.forEach(root=>{masteryObserver.observe(root,{childList:true,subtree:true});decorate(root);});
  document.addEventListener('click',e=>{if(e.target.closest('[data-gfg-mastery]')){e.preventDefault();e.stopPropagation();openMastery();}},true);
  const segment=()=>current&&['warning','travel'].includes(current.phase);
  const visibleTitle=e=>text(e.kind==='choice'?(e.path==='safe'?'safe':'risk'):e.kind);
  function stats(){
    const old=meta.encounters;
    if(!old||typeof old!=='object'||Array.isArray(old)||![1,2].includes(old.version))meta.encounters={version:2,completed:0,clean:0,paths:0,chases:0,barriers:0,jumped:0,broken:0,failed:0,lastRewardId:''};
    meta.encounters.version=2;return meta.encounters;
  }
  function idle(){return st==='play'&&tut>=9&&!paused&&!cardOpen&&!lvlMode&&!bossPending&&!R2.activeBoss()&&!probs.length&&!queue.length&&!haz.length&&!pits.length&&!zw.length&&!springs.some(s=>!s.used);}
  function paintHud(){
    if(!current||current.phase==='offer'||st!=='play'){hud.hidden=true;return;}
    hud.hidden=false;const e=current;
    const heading=e.phase==='result'?e.message:visibleTitle(e);
    const next=e.objects.find(o=>o.type==='barrier'&&!o.done),method=next?text(next.favor==='air'?'airHint':'supplyHint'):text('jumpOrHit');
    const detail=e.phase==='result'?e.detail:e.phase==='warning'?text(e.kind==='chase'?'chaseGoal':'barrierInfo',{n:e.required,m:e.markerCount}):e.kind==='chase'?text('chaseProgress',{n:e.tokens,r:e.required,m:Math.min(2,e.faults)})+' · '+method:e.path==='safe'?text('remaining',{n:Math.ceil(Math.max(0,e.duration-e.elapsed))}):method;
    if(title.textContent!==heading)title.textContent=heading;if(description.textContent!==detail)description.textContent=detail;
    progress.max=e.duration;progress.value=Math.min(Math.floor(e.elapsed*10)/10,e.duration);progress.setAttribute('aria-label',visibleTitle(e));
  }
  function clean(){current=null;offer.style.display='none';hud.hidden=true;}
  function begin(kind){
    if(current||!order.includes(kind)||!idle())return false;
    const id=runKey+':'+(++serial);
    const tier=level>=6||finished>=6?2:level>=3||finished>=3?1:0;
    const available=[0,1,2].filter(v=>v!==lastVariants[kind]),variant=available[Math.floor(random()*available.length)],markerCount=tier===2?4:3;lastVariants[kind]=variant;
    current={id,kind,tier,variant,path:'',phase:kind==='choice'?'offer':'warning',elapsed:0,warning:4,duration:9,objects:[],faults:0,tokens:0,required:markerCount-1,markerCount,jumped:0,broken:0,methodCoins:0,methodEnergy:0,settled:false};
    if(lastLevel!==level){lastLevel=level;levelCount=0;}levelCount++;sequence++;introduced.add(kind);lastKind=kind;bag=bag.filter(k=>k!==kind);
    if(kind==='choice'){
      setPause(true);pzEl.style.display='none';
      offer.innerHTML='<div class="box"><h2>'+text('choice')+'</h2><button data-event-choice="safe"><b>'+text('safe')+'</b><span>'+text('safeInfo')+'</span></button><button data-event-choice="risk"><b>'+text('risk')+'</b><span>'+text('riskDynamic',{n:3+tier})+'</span></button><p>'+text('methodRules')+'</p><button data-event-choice="normal" data-x="1">'+text('normal')+'</button></div>';
      offer.style.display='flex';
    }
    paintHud();return true;
  }
  function course(){
    const e=current;if(!e)return;
    e.phase='travel';e.elapsed=0;
    const sp=speed(),x=hx();let index=0;
    const make=(type,seconds)=>({type,x:x+sp*seconds,hp:2,done:false,how:'',favor:((index++)+e.variant)%2?'supply':'air'});
    // >= 1.25 s between independent actions, >= 2 s reaction time at entry.
    const risks=[[2,4.2,6.4],[2.6,4.5,7.1],[2.2,4.8,6.8]];
    const chases=[[['token',2],['barrier',3.5],['token',5],['barrier',6.5],['token',8]],[['barrier',2],['token',3.5],['token',5],['barrier',6.5],['token',8.5]],[['token',2.5],['token',4],['barrier',5.5],['token',7],['barrier',8.5]]];
    if(e.path==='safe'){e.duration=6;e.objects=[];}
    else if(e.kind==='chase'){const layout=chases[e.variant].map(a=>[...a]);if(e.tier>=1)layout.push(['barrier',10]);if(e.tier===2)layout.push(['token',11.5]);e.objects=layout.map(([type,at])=>make(type,at));e.duration=layout.at(-1)[1]+1.5;}
    else if(e.kind==='barrier'){const at=[[2.5,4.2,6],[2.2,4.5,6.2],[3,4.6,6.4]][e.variant].slice(0,1+e.tier);e.objects=at.map(t=>make('barrier',t));e.duration=at.at(-1)+2;}
    else {const at=[...risks[e.variant]];if(e.tier>=1)at.push(at.at(-1)+1.6);if(e.tier===2)at.push(at.at(-1)+1.35);e.objects=at.map(t=>make('barrier',t));e.duration=at.at(-1)+1.6;}
    geometry={hero:hx(),scale:u};
    paintHud();
  }
  function choose(path){
    if(current?.phase!=='offer'||!['safe','risk','normal'].includes(path)||GFG.inactive||document.hidden)return false;
    if(path==='normal'){clean();due=4;needsNormal=true;setPause(false);spawn=.8;return true;}
    current.path=path;offer.style.display='none';setPause(false);course();return true;
  }
  offer.onclick=e=>{const b=e.target.closest('[data-event-choice]');if(b)choose(b.dataset.eventChoice);};
  function finish(){
    const e=current;if(!e||e.settled||!segment())return;
    e.settled=true;
    const success=e.kind==='chase'?e.tokens>=e.required&&e.faults<2:e.faults===0;
    let bonus=e.path==='safe'?5:e.kind==='choice'?(success?15:3):e.kind==='chase'?(success?12:0):(success?6:0);
    const trial=!!(tAct&&tRun);let gained=0,unlocked=false;if(success&&e.faults===0&&e.path!=='safe')bonus+=e.methodCoins;
    if(trial)bonus=0;
    if(!trial){
      const s=stats();
      if(s.lastRewardId!==e.id){
        s.lastRewardId=e.id;s.completed++;if(success&&e.faults===0)s.clean++;if(!success)s.failed++;if(e.kind==='chase'&&success)s.chases++;
        if(e.kind==='choice')s.paths=(s.paths||0)+1;if(e.kind==='barrier')s.barriers=(s.barriers||0)+1;
        s.jumped+=e.jumped;s.broken+=e.broken;coins+=bonus;
        const old=energy;energy=Math.min(maxE(),energy+(e.path==='safe'?10:success&&e.faults===0?e.methodEnergy:0));gained=Math.round(energy-old);
        if(e.kind==='chase'&&success&&e.faults===0){const m=mastery();m.cleanChases=Math.min(3,m.cleanChases+1);unlocked=!m.unlocked&&m.cleanChases===3;m.unlocked=m.cleanChases===3;meta.encounterMastery=m;}
        save();
      }else bonus=0;
    }
    e.bonus=bonus;e.success=success;e.energyGained=gained;
    e.phase='result';e.resultLeft=2;e.message=success?text('result',{n:bonus}):text('failed')+(bonus?' · +'+bonus+' ⭐':'');
    e.detail=trial?text('trial'):unlocked?text('masteryUnlocked'):(gained?text('restore',{n:gained})+' · ':'')+(e.kind==='chase'?text('masteryProgress',{n:mastery().cleanChases}):text('normal'));
    finished++;due=introduced.size<3?4:12+random()*8;needsNormal=true;
    if(success){SFX.coin();buzz(15);}paintHud();spawn=Math.max(spawn,.9);
  }
  function mistake(){
    const e=current;if(!e)return;e.faults++;GFG.lastHit='obstacle';
    if(shieldOn){shieldOn=false;SFX.shield();return;}
    if(fx.inv>0||iF>0)return;
    energy=Math.max(0,energy-maxE()*.12*arm());iF=.8;hurtT=.4;SFX.hurt();buzz(25);if(energy<=0)dieCheck(e.kind==='chase'?'chase':'barrier');
  }
  function resolve(o,how){
    if(o.done)return;o.done=true;o.how=how;
    if(how==='jump'){current.jumped++;if(o.favor==='air')current.methodCoins+=2;}if(how==='break'){current.broken++;if(o.favor==='supply')current.methodEnergy+=4;SFX.pop();burst(o.x,GY-28*u,'#ffd54a',10);}
  }
  function advance(dt,scroll){
    const e=current;if(!e)return;
    if(e.phase==='result'){e.resultLeft-=dt;if(e.resultLeft<=0)clean();return;}
    if(e.phase==='warning'){e.warning-=dt;if(e.warning<=0)course();return;}
    if(e.phase!=='travel')return;e.elapsed+=dt;
    for(const o of e.objects){
      if(o.done)continue;o.x-=scroll;const d=o.x-hx();
      if(o.type==='token'){
        const heroY=GY-jy-38*u*sc(),tokenY=GY-105*u;
        if(Math.abs(d)<28*u&&jy>=24*u&&Math.abs(heroY-tokenY)<38*u){resolve(o,'collect');e.tokens++;SFX.coin();}
        else if(d<-35*u){resolve(o,'miss');e.faults++;}
      }else{
        for(const b of bullets){if(b.d||b.h?.includes(o))continue;const lo=Math.min(b.prevX??b.x,b.x),hi=Math.max(b.prevX??b.x,b.x);if(lo<=o.x+18*u&&hi>=o.x-18*u&&b.y>=GY-62*u&&b.y<=GY){o.hp-=b.w||['arw','boom'].includes(b.k)?2:1;if(own('pierce')||['arw','las','boom'].includes(b.k))(b.h||(b.h=[])).push(o);else b.d=true;if(o.hp<=0)resolve(o,'break');break;}}
        if(booms.some(b=>Math.hypot(b.x-o.x,b.y-(GY-27*u))<b.radius+18*u))resolve(o,'break');
        if(hw&&o.x>=hw.x&&o.x-hw.x<=hw.r*Math.min(1,hw.t/.4*2.2))resolve(o,'break');
        if(swave&&o.x<=swave.x)resolve(o,'break');
        if(!o.done&&d<25*u&&d>-40*u){if(jy>=58*u)resolve(o,'jump');else{resolve(o,'hit');mistake();}}
        if(!o.done&&d<-40*u){resolve(o,'hit');mistake();}
      }
      if(current!==e||st!=='play')return;
    }
    if(e.kind==='chase'&&e.faults>=2)finish();
    else if(e.elapsed>=e.duration&&e.objects.every(o=>o.done))finish();
  }
  const oldReset=reset;reset=function(){clean();due=6;lastLevel=0;levelCount=0;sequence=0;serial=0;finished=0;introduced=new Set();lastKind='';lastVariants={};needsNormal=false;randomState=((Math.random()*0x100000000)>>>0)^Math.imul(meta.runsN||1,2654435761);bag=['choice',...shuffle(['chase','barrier'])];runKey=(meta.runsN||0)+':'+Date.now().toString(36);return oldReset();};
  const oldPattern=pickPattern;pickPattern=function(){
    if(current){spawn=.25;return;}
    if(needsNormal){needsNormal=false;return oldPattern();}
    if(introduced.size<3){if(due<=0&&begin(nextKind())){spawn=.25;return;}spawn=.25;return;}
    if(due<=0&&(lastLevel!==level||levelCount<2)){if(begin(nextKind())){spawn=.25;return;}if(!bossPending&&!R2.activeBoss()){spawn=.25;return;}}
    return oldPattern();
  };
  const oldZone=zStep;zStep=function(){if(segment()||current?.phase==='offer')return;return oldZone.apply(this,arguments);};
  const oldBoss=spawnBoss;spawnBoss=function(){if(segment()||current?.phase==='offer'){bossPending=true;return;}if(current)clean();return oldBoss();};
  const oldClear=startClear;startClear=function(){if(segment()||current?.phase==='offer')return;return oldClear();};
  const oldAct=act;act=function(){const ready=segment()&&current.phase==='travel'&&st==='play'&&!paused&&!cardOpen&&!lvlMode&&cd<=0;const result=oldAct();if(ready&&cd>0){const reach=range()*(WM()==='katana'?1.6:WM()==='hammer'?2.6:1);const o=current?.objects.find(o=>o.type==='barrier'&&!o.done&&o.x-hx()>-20*u&&o.x-hx()<reach);if(o){o.hp-=WM()?2:1;if(o.hp<=0)resolve(o,'break');}}return result;};
  const oldUpdate=update;update=function(dt){
    const running=st==='play'&&!paused&&!cardOpen&&!lvlMode&&!GFG.inactive&&!document.hidden;
    const before=t,scroll=dist;oldUpdate(dt);
    if(st!=='play'){if(current)clean();return;}
    if(!running||paused||cardOpen)return;
    const elapsed=Math.max(0,t-before);
    if(current)advance(elapsed,Math.max(0,dist-scroll));else if(!R2.activeBoss()&&!lvlMode)due-=elapsed;
    paintHud();
  };
  const oldMenu=showMenu;showMenu=function(){clean();return oldMenu.apply(this,arguments);};
  const oldEnd=showEnd;showEnd=function(){clean();return oldEnd.apply(this,arguments);};
  const oldDraw=draw;draw=function(){
    // The encounter's goal takes visual priority over an ordinary zone banner.
    const ordinaryBanner=bn.t;if(segment()||current?.phase==='offer')bn.t=0;
    try{oldDraw();}finally{bn.t=ordinaryBanner;}
    if(st==='play'&&mastery().equipped){
      g.save();g.fillStyle='#ffcf54';const count=GFG.reduced()?3:5;
      for(let i=0;i<count;i++){const x=hx()-(24+i*14)*u,y=GY-jy-8*u+(GFG.reduced()?0:Math.sin(t*5+i)*3*u),r=(5-i*.5)*u;g.globalAlpha=1-i*.14;g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?r*.35:r;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;k?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();g.fill();}g.restore();
    }
    if(!segment()||st!=='play')return;const e=current;
    g.save();g.lineWidth=3;g.strokeStyle=e.path==='safe'?'#87e5c4':'#ffd56b';g.setLineDash([12*u,9*u]);g.beginPath();g.moveTo(SA.l,GY+5*u);g.lineTo(W-SA.r,GY+5*u);g.stroke();g.setLineDash([]);
    for(const o of e.objects){if(o.done||o.x<-40*u||o.x>W+40*u)continue;
      if(o.type==='token'){g.fillStyle='#ffe27a';g.beginPath();g.arc(o.x,GY-105*u,13*u,0,Math.PI*2);g.fill();g.fillStyle='#2b2350';g.font='bold '+Math.round(20*u)+'px system-ui';g.textAlign='center';g.fillText('↑',o.x,GY-98*u);}
      else{g.fillStyle='#9b5c39';g.fillRect(o.x-20*u,GY-54*u,40*u,54*u);g.strokeStyle='#ffe27a';g.strokeRect(o.x-20*u,GY-54*u,40*u,54*u);g.beginPath();g.moveTo(o.x-17*u,GY-49*u);g.lineTo(o.x+17*u,GY-8*u);g.moveTo(o.x+17*u,GY-49*u);g.lineTo(o.x-17*u,GY-8*u);g.stroke();g.fillStyle='#fff';g.font='bold '+Math.round(16*u)+'px system-ui';g.textAlign='center';g.fillText(o.favor==='air'?'↑ +2 ⭐':'👊 +4 ♥',o.x,GY-82*u);g.fillText('↑ / 👊 '+o.hp,o.x,GY-63*u);}
    }
    if(e.kind==='chase'){
      const x=Math.max(SA.l+16*u,hx()-(78-e.faults*18)*u);g.fillStyle='#8760a6';g.beginPath();g.ellipse(x,GY-38*u,24*u,35*u,0,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+5*u,GY-49*u,7*u,0,Math.PI*2);g.fill();g.fillStyle='#271938';g.beginPath();g.arc(x+8*u,GY-49*u,3*u,0,Math.PI*2);g.fill();
    }
    g.restore();
  };
  window.addEventListener('resize',()=>{
    if(segment()&&current.phase==='travel')for(const o of current.objects)o.x=hx()+(o.x-geometry.hero)/geometry.scale*u;
    geometry={hero:hx(),scale:u};paintHud();
  });
  GFG.encounters={
    trigger:begin,choose,
    limitSpeed:value=>segment()?Math.min(value,210*u):value,
    snapshot:()=>current?JSON.parse(JSON.stringify(current)):null,
    context:()=>({due,lastLevel,sequence,introduced:[...introduced],lastKind,levelCount,finished}),
    mastery,
    openMastery,
    refresh:paintHud
  };
})();
