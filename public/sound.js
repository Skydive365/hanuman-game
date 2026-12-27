const Sound=(()=>{
  const SOUNDS={'hit-birds':[.7,.55,1.6,.25],snake:[1,.25,3.6,4],guard:[.8,.35,1.3,1],rama:[1,.0,8.2,6],sita:[1,.0,8.2,6],'lanka-fire':[.85,.12,6.2,6],'fire-loop':[.8,1,0,0]};
  const MUSIC=.5, FROM=44, TO=108, DIR=window.SOUND_DIR||'';      // the music's loudness; seconds 44 to 108 repeat
  let ctx,all,bed,tune=null,want=false,held=false,off=false; const got={},raw={},last={},loops={},now=new Set(); let back=0,busy=true,line=null;
  try{off=localStorage.getItem('hanuman-mute')==='1'}catch{}
  const to=(p,v,s)=>{const t=ctx.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(v,t+s)};
  const bytes=k=>{if(raw[k])return raw[k];if(k==='music')line=new AbortController();const p=raw[k]=fetch(DIR+k+'.mp3',{priority:'low',signal:k==='music'?line.signal:null}).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()});p.then(()=>{if(k==='music')line=null},()=>{if(raw[k]===p)delete raw[k]});return p};
  const load=k=>{if(got[k])return got[k];const p=got[k]=bytes(k).then(b=>new Promise((y,n)=>ctx.decodeAudioData(b,y,n)));p.then(()=>delete raw[k],()=>{if(got[k]===p){delete got[k];delete raw[k]}});return p};
  const node=(b,out,v)=>{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(out);return{s,g}};
  const S={
    names:Object.keys(SOUNDS),
    get muted(){return off}, get playing(){return want},
    wake(){try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();all=ctx.createGain();all.gain.value=off?0:1;const top=ctx.createDynamicsCompressor();top.threshold.value=-6;top.knee.value=4;top.ratio.value=12;top.attack.value=.003;top.release.value=.15;all.connect(top);top.connect(ctx.destination);bed=ctx.createGain();bed.connect(all)}if(!held&&ctx.state!=='running')ctx.resume().catch(()=>{});return true}catch{return false}},
    ready(...keys){return Promise.allSettled(off?[]:keys.map(ctx?load:bytes))},      // fetch sounds ahead of time
    rest(on){busy=on;if(on){if(line){line.abort();line=null;delete raw.music;delete got.music}}else if(!off){if(!got.music)bytes('music').catch(()=>{});if(want)S.music(true)}},
    async music(on){want=on;if(on&&(off||busy&&!got.music)||!on&&!ctx||!S.wake())return;
      if(!on){if(tune){const t=tune;tune=null;to(t.g.gain,0,.5);t.s.stop(ctx.currentTime+.6)}return}
      try{const b=await load('music');if(!want||tune)return;tune=node(b,bed,0);tune.s.loop=true;tune.s.loopStart=FROM;tune.s.loopEnd=TO;tune.s.start();to(tune.g.gain,MUSIC,.8)}catch{}},
    async play(k){const q=SOUNDS[k];if(!q||off||!S.wake())return;const t0=performance.now();if(t0-(last[k]??-1e9)<q[3]*1000)return;last[k]=t0;
      try{const b=await load(k);if(performance.now()-t0>1500)return;      // it came too late to fit the moment
        const n=node(b,all,q[0]);now.add(n);n.k=k;n.s.onended=()=>now.delete(n);n.s.start();
        const t=ctx.currentTime,p=bed.gain,end=Math.max(back,t+q[2]),low=t<back?Math.min(p.value,q[1]):q[1];back=end;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(low,t+.15);p.setValueAtTime(low,end);p.linearRampToValueAtTime(1,end+1.2);return b.duration}catch{}},
    hush(s=.4){if(!ctx)return;for(const n of now){to(n.g.gain,0,s);n.s.stop(ctx.currentTime+s+.05)}for(const k in last)delete last[k];back=0;to(bed.gain,1,s)},      // stop the sounds, not the music
    async loop(k,on){loops[k]??={};const L=loops[k];L.on=on;if(on&&off||!on&&!ctx||!S.wake())return;
      if(!on){if(L.n){to(L.n.g.gain,0,.6);L.n.s.stop(ctx.currentTime+.7);L.n=null}return}
      try{const b=await load(k);if(!L.on||L.n)return;L.n=node(b,all,0);L.n.s.loop=true;L.n.s.loopStart=.05;L.n.s.loopEnd=b.duration-.05;L.n.s.start(0,.05);to(L.n.g.gain,SOUNDS[k][0],.8)}catch{}},
    pause(on){held=on;if(ctx)on?ctx.suspend():ctx.resume()},
    mute(on){off=on;try{localStorage.setItem('hanuman-mute',on?'1':'0')}catch{}if(ctx)to(all.gain,on?0:1,.15);if(!on){if(!busy)S.rest(false);else if(want)S.music(true);for(const k in loops)if(loops[k].on)S.loop(k,true)}},
  };
  document.addEventListener('visibilitychange',()=>{if(ctx&&!held)document.hidden?ctx.suspend():ctx.resume()});      // no music from a page nobody looks at
  return S;
})();
window.Sound=Sound;
