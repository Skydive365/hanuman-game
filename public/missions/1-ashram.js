{
const V=(r,g,b)=>[r,g,b];
const places=[
 {name:'The huts',secs:49,speed:2.6,sky:'hills',earth:0,water:0,grass:V(1,1,1),light:V(1,1,1),haze:V(.83,.87,.68),tint:0xffffff,man:0xffffff,
  near(n,m,j,k){const q=((n+(m>0?0:4))%8+8)%8;if(q===0)return[j>.5?'hut':'hut2',5.7+k*.9,.92+k*.16];if(q===1&&j>.45)return['fence',3.7+k*.3,1.1];if(q===3&&j>.3)return[k>.5?'bananatree':'mango',4.5+j,.8+k*.3];if(q===6&&j>.6)return['banyan',6.6,.9]},
  low:(n,m,j,k)=>j>.45?['bush',2.75+k*.7,.5+k*.45]:null, far:(n,m,j,k)=>j>.5?[k>.88?'hut':k>.45?'banyan':'mango',9.5+k*4,1]:null},
 {name:'The mango garden',secs:50,speed:2.7,sky:'hills-gold',earth:1,water:0,grass:V(1.08,1.03,.72),light:V(1.04,1,.9),haze:V(.95,.88,.62),tint:0xfff3d6,man:0xffffff,
  near:(n,m,j,k)=>n%2===0?['mango',4.5+j*.3,.92+k*.16]:j>.78?['basket',2.85,.8]:null,
  low:(n,m,j,k)=>j>.8?['bush',2.9+k*.5,.45+k*.3]:null, far:(n,m,j,k)=>['mango',8.6+k*3.5,.95+j*.15]},
 {name:'The lotus river',secs:50,speed:2.8,sky:'hills',earth:0,water:1,grass:V(.92,1,.95),light:V(1,1,1),haze:V(.78,.88,.86),tint:0xffffff,man:0xffffff,
  near:(n,m,j,k)=>j<.4?['reeds',2.95+k*.35,.8+k*.5]:j>.9?['boulder',3.7+k,.55]:null,
  low:(n,m,j,k)=>j>.42?['pads',4.9+k*4,.8+k*.5]:null, far:(n,m,j,k)=>j>.35?[k>.6?'banyan':k>.3?'bananatree':'mango',12.6+k*3,1]:null},
 {name:'The bamboo forest',secs:50,speed:2.9,sky:'hills-mist',earth:1,water:0,grass:V(.66,.84,.62),light:V(.88,.98,.86),haze:V(.74,.87,.70),tint:0xe6f5dc,man:0xf6fff0,
  near:(n,m,j,k)=>[j>.5?'bamboo':'bamboo2',3.75+k*.7,.86+j*.3],
  low:(n,m,j,k)=>j>.86?['rock',2.7,.7+k*.4]:null, far:(n,m,j,k)=>[k>.5?'bamboo':'bamboo2',6.5+k*3,1.1+j*.25]},
 {name:'The open meadow',secs:50,speed:3,sky:'hills',earth:1,water:0,grass:V(1.22,1.06,.62),light:V(1.05,1.02,.94),haze:V(.90,.88,.66),tint:0xfffbea,man:0xffffff,
  near(n,m,j,k){const q=((n+(m>0?0:5))%9+9)%9;if(q===2)return['hay',4.7+j*1.2,.85+k*.35];if(q===5||q===6)return j>.3?['fence',3.6,1.3]:null},
  low:(n,m,j,k)=>j>.3?['bush',2.7+k*2.6,.4+j*.5]:null, far:(n,m,j,k)=>j>.86?['banyan',9+k*4,1.15]:j<.14?['hay',8+k*4,1]:null},
 {name:'The rocky hill',secs:50,speed:3.1,sky:'hills-gold',earth:1,water:0,grass:V(1.34,1.0,.72),light:V(1.02,.97,.9),haze:V(.95,.84,.64),tint:0xffeed6,man:0xffffff,
  near:(n,m,j,k)=>(n+(m>0?0:2))%4===0?['boulders',5.3+j*.7,.8+k*.35]:j>.62?['boulder',3.9+k*.8,.6+j*.4]:null,
  low:(n,m,j,k)=>j>.55?['rock',2.6+k*.8,.5+k*.7]:null, far:(n,m,j,k)=>j>.3?[k>.12?'boulders':'banyan',9.5+k*4,1.5+j*.5]:null},
 {name:'The evening ashram',secs:50,speed:3.2,sky:'hills-dusk',earth:0,water:0,grass:V(.80,.72,.86),light:V(.92,.80,.86),haze:V(.93,.66,.56),tint:0xe2b8c4,man:0xffe4d8,
  near(n,m,j,k){if(n%3===0)return['lamp',2.55,1];const q=((n+(m>0?0:5))%10+10)%10;if(q===1)return[j>.5?'hut':'hut2',5.8+k*.8,1];if(q===5||q===8)return['banyan',5.6+k,.95]},
  low:(n,m,j,k)=>j>.6?['bush',2.9+k*.6,.5+k*.4]:null, far:(n,m,j,k)=>j>.35?['banyan',9.5+k*4,1.1]:null},
];
const trail=(PLACES,END)=>{
  const T=[]; let z=0,seed=11; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},some=a=>a[Math.floor(rnd()*a.length)];
  const put=(t,x,dz=0,h=.7)=>T.push({t,x,z:z+dz,h}), side=()=>rnd()<.5?-1:1;
  const line=(a,b,n)=>{for(let i=0;i<n;i++)put('banana',a+(b-a)*(n>1?i/(n-1):0),i*.62);z+=n*.62};
  const treat=()=>some(['guava','guava','laddoo']);
  const over=t=>()=>{line(0,0,3);z+=.9;const top=rnd()<.5?treat():0;[1.2,2,2,1.2].forEach((h,i)=>i===1&&top?put(top,0,.3,2.5):i===2&&top?0:put('banana',0,(i-1)*.42-.1,h+.5));put(t,0,.12);z+=2.2};
  const P={
    wave(){const a=side()*.9;line(a,-a,6);if(rnd()<.5)line(-a,a,6);z+=.4},
    prize(){const a=side();put(treat(),a*.9,.6);line(-a*.7,-a*.7,3);z+=.6},
    log:over('log'), fence:over('fence'),
    branch(){line(0,0,2);z+=.5;put('branch',side(),.7);for(let i=0;i<4;i++)put('banana',0,.3+i*.4,.45);z+=2.6},
    stack(){const a=side();put('pots',a*.55,1.2);put('pot',a*1.3,1.2);line(-a*.85,-a*.85,5);z+=.6},
    gate(){put('pot',-1.15,1);put('pot',1.15,1);line(0,0,4);put(treat(),0,.3);z+=1},
    rock(){const x=some([-.3,0,.3]);put('rock',x,1);put(treat(),x>0?-.95:.95,1);z+=2.6},
    zigzag(){const a=side();put('rock',a*.75,.8);line(-a*.75,-a*.75,3);put('rock',-a*.75,1.7);line(-a*.4,a*.8,4);z+=1},
    double(){put('rock',-1.15,1);put('rock',1.15,1);line(0,0,3);z+=1.8;P.log()},
    overunder(){P.log();z+=.4;P.branch()},
  };
  const USE=[['wave','stack','prize','log','gate','wave'],['branch','wave','log','stack','rock','prize'],['log','zigzag','wave','rock','gate'],['branch','log','overunder','wave','rock'],['fence','wave','gate','stack','fence','prize'],['rock','zigzag','double','log','prize'],['stack','overunder','fence','double','zigzag','branch','gate']];
  PLACES.forEach((p,i)=>{
    const end=(PLACES[i+1]?.at??END)-5,len=end-p.at,rest=1.7-i*.13; let last='',flower=false,mango=0; z=p.at+4.5;
    if(!i){line(0,0,5);z+=1.5;line(.3,.95,5);z+=1.5}
    while(z<end-6.5){
      const f=(z-p.at)/len;
      if(!flower&&f>.6){flower=true;const a=side();put('lotus',a*1.05,.4);line(a*1.05,-a*.4,4);z+=.8;continue}
      if(mango<(i>2?2:1)&&f>(mango?.8:.32)){mango++;put('goldmango',some([-.3,0,.3]),.4);z+=2.6;line(-.8,.8,6);continue}
      let k;do k=some(USE[i]);while(k===last);last=k;P[k]();z+=rest;
    }
  });
  T.push({t:'gate',x:0,z:END+1.2,h:0},{t:'basket',x:0,z:END+2.2,h:0}); return T.sort((a,b)=>a.z-b.z);
};
(window.MISSIONS??=[]).push({
  n:1, name:'The ashram prank', cover:'img/m1.webp', poster:'img/prank.webp', posterAt:'50% 45%',
  intro:"Hanuman has tied the sage's long hair to the tree. Run before he opens his eyes!",
  hint:'Drag to move. Swipe up to jump, down to slide',
  pictures:['path','grass','dirt','hills','scene','place'], later:['hills-gold','hills-mist','hills-dusk'], atlases:['scene','things','place'],
  fruit:'banana', prize:{kinds:['lotus'],icon:'lotus',name:'Lotuses'}, stars:[6000,10000], prizes3:5,
  chaser:{face:'img/sage-face.webp',says:'Stop, Hanuman!',caught:'Caught you!',text:'The sage starts to laugh. Try this part again. You keep your fruits.'},
  picture:'img/sage.webp', end:'The sage laughs and forgives him. “Being playful is fun, but always be kind.”',
  legs:[{ground:'path',hero:'run',places,trail}],
});
}
