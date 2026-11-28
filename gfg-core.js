/* Sigh & Smash platform settings and storage. Loaded before the game, without starting audio. */
window.GFG = (() => {
  'use strict';
  const state = {name:'Sigh & Smash', version:'1.0.6', build:'2026.11.28-2', pendingError:'', blockedSave:false, audioUnlocked:false, inactive:false};
  const defaults = {sound:true, music:true, vibration:true, effects:'system'};
  state.read = key => { try { return localStorage.getItem(key); } catch (_) { state.warn('storage'); return null; } };
  state.write = (key, value) => {
    try { localStorage.setItem(key, value); return true; }
    catch (_) { state.warn('storage'); return false; }
  };
  state.warn = kind => {
    state.pendingError=kind;
    if (state.renderWarning) state.renderWarning();
  };
  state.settings={...defaults};
  try {
    const raw=state.read('pobSettings');
    if(raw) {
      const s=JSON.parse(raw);
      for(const key of ['sound','music','vibration'])if(typeof s?.[key]==='boolean')state.settings[key]=s[key];
      if(['system','less','all'].includes(s?.effects))state.settings.effects=s.effects;
    } else if(state.read('pobMute')==='1')state.settings.sound=state.settings.music=false;
  } catch (_) {state.warn('settings');}
  state.persistSettings=()=>state.write('pobSettings',JSON.stringify(state.settings));
  state.reduced=()=>state.settings.effects==='less'||(state.settings.effects==='system'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  state.load = defaults => {
    state.freshMeta=JSON.parse(JSON.stringify(defaults));
    const keys=['pob21','pob17','pob16','pob15','pob14','pob13'];
    for(const key of keys) {
      const raw=state.read(key);if(!raw)continue;
      try {
        const value=JSON.parse(raw);
        if(!value||typeof value!=='object'||Array.isArray(value)||!value.meta||typeof value.meta!=='object'||Array.isArray(value.meta))throw Error('invalid save');
        const merged={...defaults};
        for(const [k,v] of Object.entries(value.meta)) {
          if(['__proto__','constructor','prototype'].includes(k))continue;
          if(k in defaults) {
            const d=defaults[k];
            if(Array.isArray(d)){if(Array.isArray(v))merged[k]=v;}
            else if(d&&typeof d==='object'){if(v&&typeof v==='object'&&!Array.isArray(v))merged[k]={...d,...v};}
            else if(typeof v===typeof d && (typeof v!=='number'||Number.isFinite(v)))merged[k]=v;
          } else merged[k]=v;
        }
        if(!state.read('pobSettings')&&typeof merged.lowfx==='boolean')state.settings.effects=merged.lowfx?'less':'all';
        return {coins:Number.isFinite(value.coins)?Math.max(0,value.coins):0,inv:value.inv&&typeof value.inv==='object'&&!Array.isArray(value.inv)?value.inv:{},meta:merged};
      } catch (_) {state.blockedSave=true;state.warn('corrupt');return null;}
    }
    return null;
  };
  const unlock=()=>{state.audioUnlocked=true;};
  document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
  document.addEventListener('keydown',unlock,{capture:true});
  return state;
})();
