{
const $=id=>document.getElementById(id),LIST=window.ORDER.map(n=>window.MISSIONS.find(m=>m.n===n)),home=$('home'),box=$('map'),sheet=$('sheet'),play=$('play'),him=$('him'),HIGH=2430,ROWS=6;
const MID=[[142,2045],[248,1693],[142,1341],[248,989],[142,637],[248,285]],FEET=[[144,2087],[250,1735],[144,1383],[250,1031],[144,679],[250,327]];      // the middle of each island, where his feet are
const WAY=[[[261,2073],[279,2052],[294,2029],[307,2005],[318,1980],[326,1954],[333,1928],[338,1901],[341,1874],[344,1846],[345,1819],[345,1792],[344,1764],[342,1737]],[[133,1721],[115,1700],[99,1678],[85,1654],[74,1629],[65,1603],[58,1576],[53,1549],[50,1522],[48,1495],[47,1467],[48,1440],[49,1412],[52,1385]],[[261,1369],[279,1348],[294,1325],[307,1301],[318,1276],[326,1250],[333,1224],[338,1197],[341,1170],[344,1142],[345,1115],[345,1088],[344,1060],[342,1033]],[[160,975],[130,936],[98,895],[72,862],[56,824],[51,795],[59,761],[75,728],[93,707],[110,690]],[[261,665],[279,644],[294,621],[307,597],[318,572],[326,546],[333,520],[338,493],[341,466],[344,438],[345,411],[345,384],[344,356],[342,329]]];      // the points of each route, from the lower island to the next
const LIT=[1754.67,1402.67,1050.67,698.67,346.67,-5.33];      // the light on the chosen mission: how high its two pictures lie
const calm=matchMedia('(prefers-reduced-motion:reduce)'),star=(on,s)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z" fill="${on?'#ffc928':'rgba(24,14,60,.62)'}" stroke="${on?'#7a4a00':'rgba(255,255,255,.75)'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
let k=1,H=844,at=0,pos=FEET[0],trip=0,follow=true,fresh=-1,wish=false;
const read=()=>{try{return JSON.parse(localStorage.getItem('hanuman-stars'))||{}}catch{return{}}}, starsOf=(b,i)=>b[LIST[i].n]?.stars||0, nextOf=b=>LIST.findIndex((m,i)=>!starsOf(b,i));
const CUT={sky:[0,405,810,1215,1620,2025,2430],isle:[0,459,803,1214,1644,1964,2430]};      // where they are cut: the islands' picture only where nothing soft is cut through
const piece=(id,name,i,cut,now)=>{const m=document.createElement('img');m.alt='';m.decoding='async';if(now)m.fetchPriority='high';m.style.cssText=`top:${CUT[name][i]}px;height:${CUT[name][i+1]-CUT[name][i]+(i<5?cut:0)}px`;const p=new Promise(r=>m.onload=m.onerror=r);m.onerror=()=>setTimeout(()=>m.src=m.src.split('?')[0]+'?'+Date.now(),3000);m.src=`img/map-${name}-${i+1}.webp`;$(id).append(m);return p};
let begun=false,lit=false; function pictures(){if(begun)return;begun=true;const top=box.scrollTop/k,a=Math.floor(top/405),z=Math.min(ROWS-1,Math.floor((top+H)/405)),all=[...Array(ROWS).keys()],put=(i,now)=>[piece('sky','sky',i,2.5,now),piece('road','isle',i,1,now)];
  Promise.race([Promise.all(all.filter(i=>i>=a&&i<=z).flatMap(i=>put(i,true))),new Promise(r=>setTimeout(r,6000))]).then(async()=>{lit=true;light(at);him.lastChild.src='img/map-fly.webp';await new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r));all.filter(i=>i<a||i>z).sort((p,q)=>Math.abs(p-a)-Math.abs(q-a)).forEach(i=>put(i));LIT.forEach((g,i)=>light(i))})}
const see=p=>Math.max(0,p[1]-Math.min(H*.52,H-250))*k;                 // he stands a little above the middle, his island's name stays clear of the Play button
function size(){const w=home.clientWidth;if(!w)return;k=w/390;H=home.clientHeight/k;$('world').style.height=HIGH*k+'px';sheet.style.transform=$('top').style.transform=$('foot').style.transform=`scale(${k})`}
function put(p,fly){pos=p;him.style.transform=`translate(${p[0]}px,${p[1]}px)`;him.className=fly?'fly':''}
const IN={glow:'light',rim:'edge5'},light=i=>{for(const n in IN){const m=$(IN[n]).children[i];if(!m.getAttribute('src'))m.src=`img/map-${n}-${i+1}.webp`}};
function name(){$('where').textContent=LIST[at].name;for(const b of sheet.querySelectorAll('button'))b.setAttribute('aria-current',b.dataset.n==LIST[at].n);if(lit)light(at);for(const n in IN)[...$(IN[n]).children].forEach((d,i)=>d.className=i===at?'on':'');$('dusk').style.transform=`translate(${MID[at][0]-390}px,${MID[at][1]-20-2430}px)`;home.dataset.at=at+1}
function stay(i){cancelAnimationFrame(trip);trip=0;at=i;put(FEET[i]);name();box.scrollTop=see(FEET[i])}
function fly(to){
  if(to===at&&!trip){play.style.animation='none';play.offsetWidth;play.style.animation='';box.scrollTo({top:see(FEET[to]),behavior:calm.matches?'auto':'smooth'});return}      // he is here already: the Play button shows itself
  if(calm.matches){stay(to);return}
  const from=at,L=[pos]; if(!trip){if(to>from)for(let i=from;i<to;i++)L.push(...WAY[i],FEET[i+1]);else for(let i=from-1;i>=to;i--)L.push(...[...WAY[i]].reverse(),FEET[i])}
  else{const T=FEET[to],up=T[1]<pos[1];const P=WAY.flatMap((w,i)=>[FEET[i],...w]).concat([FEET[5]]).filter(p=>up?p[1]<pos[1]-4&&p[1]>T[1]:p[1]>pos[1]+4&&p[1]<T[1]);if(!up)P.reverse();L.push(...P,T)}      // called to another island on the way: he goes on from where he is
  cancelAnimationFrame(trip); at=to; name(); follow=true; put(pos,true); const ms=Math.min(3600,L.length*90),t0=performance.now(),s0=box.scrollTop;
  const step=t=>{const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<.5?2*q*q:1-2*(1-q)*(1-q),f=e*(L.length-1),i=Math.min(L.length-2,Math.floor(f)),u=f-i,p=[0,1].map(d=>L[i][d]+(L[i+1][d]-L[i][d])*u);
    put(p,q<1); if(follow){const c=Math.min(1,(t-t0)/450);box.scrollTop=s0*(1-c)+see(p)*c} if(q<1)trip=requestAnimationFrame(step);else{trip=0;put(FEET[to])}};
  trip=requestAnimationFrame(step);
}
for(const e of['pointerdown','wheel'])box.addEventListener(e,()=>follow=false,{passive:true});      // a finger on the map: the page no longer goes with him
sheet.insertAdjacentHTML('beforeend',LIST.map((m,i)=>`<button data-n="${m.n}" style="left:${MID[i][0]-105}px;top:${MID[i][1]-165}px"></button><div class="tag" style="left:${MID[i][0]+(i?i%2?-30:30:0)-110}px;top:${MID[i][1]+86}px"><b>${m.name}</b><span></span></div>`).join(''));
sheet.append(him); for(const n in IN)$(IN[n]).innerHTML=LIT.map(y=>`<img alt="" style="top:${y}px">`).join('');
sheet.onclick=e=>{const b=e.target.closest('button');if(b)fly(LIST.findIndex(m=>m.n==b.dataset.n))};
const ready=()=>window.game?.open&&window.enter;
const go=()=>{wish=false;play.querySelector('b').textContent='Play';play.disabled=false;window.enter(LIST[at])};
play.onclick=()=>{if(ready())return go();wish=true;play.disabled=true;play.querySelector('b').textContent='Loading';const t=setInterval(()=>{if(ready()){clearInterval(t);if(wish)go()}else if(!$('wait').hidden&&$('wait').textContent){clearInterval(t);play.disabled=false;play.querySelector('b').textContent='Play'}},100)};
function show(){                                  // opens on the player's next mission; after a mission he stands where he was, and flies on when it was won for the first time
  const b=read(),n=nextOf(b),sum=LIST.reduce((s,m,i)=>s+starsOf(b,i),0); home.hidden=false; size();
  $('all').innerHTML=star(1,30)+`<span>${sum} / ${LIST.length*3}</span>`; $('all').setAttribute('aria-label',`${sum} of ${LIST.length*3} stars`);
  LIST.forEach((m,i)=>{const s=starsOf(b,i),btn=sheet.querySelector(`button[data-n="${m.n}"]`);btn.setAttribute('aria-label',`${m.name}, ${s?s+' of 3 stars':'not played yet'}`);btn.nextSibling.lastChild.innerHTML=[1,2,3].map(j=>star(j<=s,22)).join('')});
  const won=fresh>=0&&starsOf(b,fresh)&&n>=0; stay(window.stages?at:Math.max(0,n)); dim(); pictures(); if(won)setTimeout(()=>{if(!home.hidden&&!trip&&at===fresh)fly(n);fresh=-1},700);
}
function hide(m){cancelAnimationFrame(trip);trip=0;at=LIST.findIndex(q=>q.n===m.n);fresh=starsOf(read(),at)?-1:at;home.hidden=true}
function dim(){const y=box.scrollTop/k;for(const t of sheet.querySelectorAll('.tag'))t.style.opacity=Math.max(0,Math.min(1,(t.offsetTop-y-34)/30))} box.addEventListener('scroll',dim,{passive:true});      // a name fades before it slides under the title
addEventListener('resize',()=>{if(home.hidden)return;const y=box.scrollTop/k;size();box.scrollTop=trip?y*k:see(pos)});
show(); window.stages={show,hide,fly};
}
