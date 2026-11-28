/* Coin-upgrade guidance, duel affordance and accessible overlay navigation. */
(() => {
  'use strict';
  langEl.id='gfg-language';
  for(const row of Object.values(GFG.copy)){
    if(row[0].includes('{'))continue;
    let i=I18K.indexOf(row[0]);if(i<0){i=I18K.length;I18K.push(row[0]);}
    GFG.copyLanguages.forEach((l,k)=>{if(l!=='ru'&&I18N[l])I18N[l][i]=row[k];});
  }
  trInit();
  GFG.parryReady=()=>st==='play'&&!paused&&duel.t>0&&haz.some(z=>z.gold&&!z.rf&&!z.hit&&z.x-hx()>-10*u&&z.x-hx()<130*u);
  GFG.recommendedUpgrade=()=>{
    const order=GFG.lastHit==='boss'?['shield','hp','rapid','dj','kit','pierce']:['hp','shield','dj','rapid','kit','pierce'];
    return order.map(id=>SHOP.find(i=>i.id===id)).find(i=>ownR(i.id)<(i.id==='hp'||i.id==='rapid'?Math.min(2,i.max):i.id==='kit'?1:i.max));
  };
  GFG.upgradeDescription=i=>{
    const n=ownR(i.id);
    return GFG.p(i.id,i.id==='hp'?{before:100+20*n,after:100+20*Math.min(i.max,n+1)}:i.id==='rapid'?{before:Math.max(.35,1.1-.25*n).toFixed(2),after:Math.max(.35,1.1-.25*Math.min(i.max,n+1)).toFixed(2)}:{});
  };
  function text(tag,value){const el=document.createElement(tag);el.textContent=value;return el;}
  let lastPurchase='';
  renderShop=function(){
    shopEl.replaceChildren();const box=document.createElement('div');box.className='box';shopEl.append(box);
    box.append(text('h2',GFG.p('upgrades')),text('p','⭐ '+coins),text('p',GFG.p('coinOnly')),text('p',GFG.p('nextRun')));
    if(lastPurchase){const status=text('p',lastPurchase);status.setAttribute('role','status');box.append(status);}
    const suggested=GFG.recommendedUpgrade();
    const ordered=suggested?[suggested,...SHOP.filter(i=>i!==suggested)]:SHOP;
    for(const item of ordered){
      const count=ownR(item.id),max=count>=item.max,cost=price(item),row=document.createElement('section');
      row.className='it gfg-upgrade';row.dataset.upgrade=item.id;
      if(item===suggested){row.dataset.recommended='true';row.append(text('strong',GFG.p('recommend')));}
      const name=tr(item.n)+(item.max>1?' · '+count+'/'+item.max:'');const h=text('h3',name);h.id='upgrade-'+item.id;
      const description=text('p',GFG.upgradeDescription(item));description.id='upgrade-description-'+item.id;
      row.append(h,description);
      const b=document.createElement('button');b.dataset.id=item.id;
      b.disabled=max||coins<cost;b.textContent=max?GFG.p('owned'):GFG.p('buy',{n:cost});
      b.setAttribute('aria-label',name+'. '+b.textContent);b.setAttribute('aria-describedby',description.id);
      row.append(b);if(!max&&coins<cost)row.append(text('p',GFG.p('need',{n:cost-coins})));
      box.append(row);
    }
    const close=document.createElement('button');close.className='x';close.dataset.x='1';close.textContent=GFG.text('back');box.append(close);
  };
  const oldOpenShop=openShop;openShop=function(){lastPurchase='';return oldOpenShop();};
  const oldShopClick=shopEl.onclick;
  shopEl.onclick=e=>{
    const id=e.target.closest('[data-id]')?.dataset.id,oldCount=id?ownR(id):0;
    oldShopClick(e);
    if(id&&ownR(id)>oldCount){lastPurchase=GFG.p('purchased',{item:tr(SHOP.find(i=>i.id===id).n),n:coins});renderShop();shopEl.querySelector('[data-id="'+id+'"]')?.focus();}
  };
  const oldHit=hitHero;hitHero=function(p){if(fx.inv<=0&&iF<=0&&!shieldOn)GFG.lastHit='obstacle';return oldHit(p);};
  const oldBossHit=bossHit;bossHit=function(z){if(fx.inv<=0&&iF<=0&&!shieldOn)GFG.lastHit='boss';return oldBossHit(z);};
  const oldStart=startGame;startGame=function(){GFG.lastHit='energy';return oldStart.apply(this,arguments);};
  const oldEnd=showEnd;
  showEnd=function(){
    oldEnd();const box=endEl.querySelector('.mc');
    const recommendation=document.createElement('section');recommendation.className='gfg-recovery';
    recommendation.append(text('h3',GFG.p('recommend')),text('p',GFG.p('recover')));
    const item=GFG.recommendedUpgrade();
    if(item)recommendation.append(text('p',tr(item.n)+' · '+GFG.upgradeDescription(item)));
    const shop=document.createElement('button');shop.dataset.a='shop';shop.className='big';shop.textContent='⭐ '+GFG.p('upgrades');recommendation.append(shop);box.append(recommendation);
    const again=box.querySelector('[data-a="again"]');if(again)again.textContent=GFG.p('retry');
    for(const [action,key] of [['shop','upgrades'],['prof',null],['menu',null]]){
      const b=box.querySelector('.row [data-a="'+action+'"]');if(!b)continue;
      if(key)b.remove();else b.setAttribute('aria-label',tr(action==='prof'?'Профиль и задания':'Меню'));
    }
  };

  // Overlay semantics and keyboard focus are independent of canvas gameplay.
  const roots=[endEl,shopEl,profEl,besEl,pzEl,chEl,langEl,premEl,pgEl,document.getElementById('cards'),document.getElementById('gfg-settings')];
  let current=null,heading=null,restoreFocus=null,scheduled=false;
  function refresh(){
    scheduled=false;
    const active=roots.filter(el=>getComputedStyle(el).display!=='none').sort((a,b)=>(Number(getComputedStyle(a).zIndex)||0)-(Number(getComputedStyle(b).zIndex)||0));
    const top=active.at(-1)||null;
    if(top===current&&(!top||heading?.isConnected))return;
    if(top!==current){if(!current)restoreFocus=document.activeElement;current=top;}
    for(const el of [...document.body.children])if(!/SCRIPT|STYLE|LINK/.test(el.tagName)&&el.id!=='gfg-storage-warning'&&el.id!=='gfg-live')el.inert=!!top&&el!==top;
    if(top){
      top.setAttribute('role','dialog');top.setAttribute('aria-modal','true');heading=top.querySelector('h2,h1,h3');
      if(heading){if(!heading.id)heading.id='gfg-title-'+(top.id||roots.indexOf(top));heading.tabIndex=-1;top.setAttribute('aria-labelledby',heading.id);heading.focus({preventScroll:true});}
    }else {heading=null;const target=restoreFocus?.isConnected&&restoreFocus.checkVisibility({checkVisibilityCSS:true})?restoreFocus:menuEl.querySelector('button');target?.focus({preventScroll:true});restoreFocus=null;}
  }
  const observer=new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(refresh);}});
  roots.forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['style','hidden'],childList:true}));
  GFG.registerOverlay=el=>{if(!roots.includes(el)){roots.push(el);observer.observe(el,{attributes:true,attributeFilter:['style','hidden'],childList:true});}refresh();};
  document.addEventListener('keydown',e=>{
    if(!current)return;
    const items=[...current.querySelectorAll('button,input,select,a[href],summary')].filter(el=>!el.disabled&&el.checkVisibility({checkVisibilityCSS:true}));
    if(e.key==='Tab'&&items.length){
      const first=items[0],last=items.at(-1);
      if(e.shiftKey&&(document.activeElement===first||document.activeElement===heading)){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===heading)){e.preventDefault();first.focus();}
      e.stopPropagation();
    }else if(e.key==='Escape'&&current.id!=='gfg-settings'){
      const back=current.querySelector('[data-x], [data-lg="x"], [data-a="resume"]');if(back){e.preventDefault();e.stopPropagation();back.click();}
    }
  },true);
  const live=document.createElement('div');live.id='gfg-live';live.className='gfg-sr-only';live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');document.body.append(live);
  GFG.announceGameStatus=()=>{if(st==='play'&&!paused){const s=GFG.p('status',{level,energy:Math.max(0,Math.round(energy)),coins});if(live.textContent!==s)live.textContent=s;}};
  setInterval(GFG.announceGameStatus,4000);
  function labels(){cv.setAttribute('role','img');cv.setAttribute('aria-label',GFG.p('arena'));document.getElementById('pb').setAttribute('aria-label',tr('Пауза'));}
  const oldLanguageClick=langEl.onclick;
  langEl.onclick=e=>{oldLanguageClick(e);labels();};labels();
  refresh();
})();
