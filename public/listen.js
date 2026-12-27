{
const $=id=>document.getElementById(id), B=[$('tone'),$('sound')].filter(Boolean); let begun=false;
const draw=()=>{const on=!Sound.muted,n=on?'on':'off';for(const b of B){const big=b.id==='sound';b.innerHTML=`<img src="img/b-${big?'sound':'tone'}-${n}.webp" alt="">`+(big?'<span>Sound</span>':'');b.setAttribute('aria-label','Sound');b.setAttribute('aria-pressed',on)}};
const tap=()=>{if(Sound.muted)return;Sound.wake();if(!begun){begun=true;if(!$('home').hidden)Sound.music(true)}};
for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,tap,{capture:true,passive:true});
for(const b of B)b.addEventListener('click',()=>{Sound.mute(!Sound.muted);draw();tap()});
draw();
}
