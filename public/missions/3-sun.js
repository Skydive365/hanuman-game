{
const puff=(k)=>k>.66?'puff1':k>.33?'puff2':'puff3';
const clouds={near:(n,m,j,k)=>j>.35?[puff(k),4.3+k*1.6,.85+j*.4,-.5-k*.5]:null, low:(n,m,j,k)=>j>.4?[puff(k),5+k*5,.9+j*.8,-1.6-k*1.3]:null, far:(n,m,j,k)=>[puff(k),8.5+k*6,1.5+j,-1-k*1.5]};
const gold={near:(n,m,j,k)=>j>.3?[puff(k),4.1+k*1.4,.8+j*.45,-.7-k*.6]:null, low:(n,m,j,k)=>[puff(k),5+k*5,1+j*.8,-1.9-k*1.2], far:(n,m,j,k)=>[puff(k),8+k*7,1.7+j,-1-k*1.6]};
const hill={near:(n,m,j,k)=>n%3===0&&j>.25?['mango',4.4+j*.8,.8+k*.3]:null, low:(n,m,j,k)=>j>.45?['bush',2.7+k*1.2,.4+k*.4]:null, far:(n,m,j,k)=>j>.6?['mango',9+k*4,.9]:null};
(window.MISSIONS??=[]).push({
  n:3, name:'Catching the sun', cover:'img/m3.webp', poster:'img/start-sun.webp', posterAt:'50% 40%',
  intro:'Little Hanuman is hungry, and the rising sun looks like the biggest mango in the world.',
  hint:'Run up the hill and get ready to leap',
  pictures:['sky-hill','sky-cloud','sky-gold','grass','path','dirt','scene','sun','cloudtop','sky-wind','night'], atlases:['scene','things','sun'],
  fruit:'banana', prize:{kinds:['lotus'],icon:'lotus',name:'Lotuses'}, stars:[2800,4800], prizes3:3, tries:4, slip:{text:'He tumbles into a soft cloud, laughs and climbs back up.'},
  picture:null, endPicture:'img/sky-wind.webp', end:'He gives the sun back, and morning returns to every village.',
  legs:[
    {ground:'path',hero:'run',leave:['Is that a mango?','#fff6d8'],places:[{name:'The hilltop',secs:13,speed:2.8,sky:'sky-hill',earth:1,water:0,grass:[1.02,1.05,.8],light:[1.05,1.03,.92],haze:[.86,.9,.72],tint:0xfff6e0,man:0xffffff,...hill}],
      trail:(P,E,I,K)=>{K.line(0,0,5,4);K.line(.9,-.5,6,9);K.put('log',0,16);K.arc(0,16);K.line(-.8,.6,6,20);K.put('lotus',.8,25.2);K.arc(0,E-2.2);return K.T}},
    {ground:'cloud',hero:'run',isles:{seed:5,rx:1.5,rz:.74,pitch:1.34,gap:1.05,every:8,zig:.13},leave:['The wind lifts him up!','#ffffff'],
      places:[{name:'The cloud road',secs:44,speed:2.8,sky:'sky-cloud',haze:[.93,.92,.9],tint:0xffffff,man:0xffffff,...clouds}],
      trail:(P,E,I,K)=>K.isles({jump:['storm'],slide:['heron'],fruits:['banana'],treats:['guava','laddoo'],special:[['lotus',.3],['lotus',.72]],mango:[.5]})},
    {ground:'sky',hero:'fly',back:'sky-wind',leave:['Closer to the sun','#ffe9a8'],
      places:[{name:'Flying! Drag in any direction',secs:28,speed:3.2,haze:[1,1,1],tint:0xffffff,man:0xffffff,near:(n,m,j,k)=>[puff(k),3.4+k*2.4,.9+j*.7,j*4.6-.6],low:(n,m,j,k)=>j>.5?[puff(k),4+k*3,1+j*.6,-.8-j]:null,far:()=>null}],
      trail:(P,E,I,K)=>K.sky()},
    {ground:'light',hero:'run',leave:['He reaches for the sun','#ffe28a'],
      places:[{name:'The road of light',secs:36,speed:3,sky:'sky-gold',haze:[1,.86,.62],tint:0xffd9b8,man:0xfff4e6,...gold},{name:'A storm gathers',secs:20,speed:3.1,sky:'sky-gold',storm:1,haze:[.86,.66,.66],tint:0xb99bc8,man:0xf4e4f0,...gold}],
      trail:(P,E,I,K)=>K.light()},
    {ground:'catch',hero:'fly',back:'sky-wind',night:'night',places:[{name:'Hold your finger on the sun',secs:1,speed:0,haze:[1,1,1],tint:0xffffff,man:0xffffff,near:()=>null,low:()=>null,far:()=>null}],trail:()=>[]},
  ],
});
}
