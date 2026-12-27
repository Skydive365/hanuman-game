{
const blue={sky:'sky-sea',tint:0xffffff,man:0xffffff}, none=()=>null, foam=k=>k>.66?'foam0':k>.33?'foam1':'foam2', coral=k=>k>.66?'coral0':k>.33?'coral1':'coral2', cols=k=>k>.5?'cols0':'cols1', palm=k=>k>.5?'palm0':'palm1';
const edge={near:(n,m,j,k)=>j>.42?[k>.5?'tuft0':'tuft1',1.72+k*.14,.8+j*.35]:null, low:(n,m,j,k)=>j>.6?['boulder2',1.86,.55+k*.35]:null, far:(n,m,j,k)=>j>.35?[j>.8?'island':'wash',8+k*9,1.1+j*.8,'sea']:null};
const air={near:none, low:(n,m,j,k)=>j>.45?['wash',2+k*9,1+j*.6,'sea']:null, far:(n,m,j,k)=>j>.3?[j>.74?'island':'wash',7+k*10,1+j*.6,'sea']:null};
const waves={near:(n,m,j,k)=>[foam(k),1.84+j*.12,.8+k*.5,-.04], low:(n,m,j,k)=>j>.55?[foam(k),2.8+k*1.6,1+j,'sea']:null, far:(n,m,j,k)=>j>.25?['hump',9+k*6,.8+j*.6,'sea']:null};
const stones={near:(n,m,j,k)=>j>.25?[cols(k),4.9+j*1.1,.72+k*.35,'sea']:null, low:(n,m,j,k)=>j>.5?['pillar',3.2+k*.5,.7+j*.5,'sea']:null, far:(n,m,j,k)=>[cols(k),9+k*7,1.1+j*.7,'sea']};
const reef={near:(n,m,j,k)=>[coral(k),2.5+j*.5,.8+k*.4,-.05], low:(n,m,j,k)=>j>.35?[coral(j*7%1),3.8+k*2.6,1+j*.4,'sea']:null, far:(n,m,j,k)=>j>.6?['island',9+k*7,1.1,'sea']:null};
const wide={near:(n,m,j,k)=>j>.45?['island',3.6+k*2.4,.95+j*.5,-.05]:null, low:(n,m,j,k)=>j>.4?['wash',2.6+k*5,.5+j*.5]:null, far:(n,m,j,k)=>j>.45?[cols(k),9+k*8,.7+j*.4]:null};
const shore={near:(n,m,j,k)=>m>0&&j>.2?[palm(k),3.9+j*1.2,.85+k*.35]:null, low:(n,m,j,k)=>m>0?j>.3?[k>.5?'tuft1':'tuft0',2.6+k*1.3,.7+j*.5]:null:j>.7?['island',7+k*8,.8+k*.5,'sea']:null, far:(n,m,j,k)=>m>0&&j>.25?[palm(k),7.5+k*5,1.1+j*.3]:null};
const palace={near:(n,m,j,k)=>n%2===0?['oillamp',2.56,1.15]:[palm(k),4.4+j,.95+k*.25], low:(n,m,j,k)=>j>.3?['tuft1',3.2+k*.6,.8+k*.4]:null, far:(n,m,j,k)=>j>.3?[palm(k),7.5+k*6,1.2]:null};
(window.MISSIONS??=[]).push({
  n:2, name:'The ocean leap', cover:'img/m2.webp', poster:'img/start-leap.webp', posterAt:'50% 40%',
  intro:'Sita is far away in Lanka, across the whole ocean. Hanuman takes a deep breath, runs and leaps.',
  hint:'Swipe up to jump the cracks',
  pictures:['ocean','sky-sea','sky-lanka','ledge','seatop','stone','reefsand','beachsand','mouthview','lips','mainaka','surasa','surasa2'], atlases:['things','ocean'],
  fruit:'pearl', prize:{kinds:['lotus'],icon:'lotus',name:'Lotuses'}, stars:[3000,5200], prizes3:4, tries:4, slip:{text:'Splash! The sea carries him gently back to the start of this place.'},
  picture:null, endPicture:'img/end-lanka.webp', end:'Lanka at last. Somewhere here, Sita is waiting.',
  legs:[
    {ground:'ledge',hero:'run',join:true,places:[{name:'The mountain edge',secs:15,speed:2.8,haze:[.84,.92,.95],...blue,...edge}],trail:(P,E,I,K)=>K.ocean().ledge()},
    {ground:'ledge',hero:'fly',deep:2.7,boss:{picture:'mainaka',side:'left'},leave:['He thanks the golden mountain and flies on','#ffe9a8'],
      places:[{name:'He leaps! Drag to fly',secs:14,speed:3,haze:[.84,.92,.95],...blue,...air}],trail:(P,E,I,K)=>K.ocean().leap()},
    {ground:'wave',hero:'run',gaps:{near:.5},hint:'Jump the waves. Slide under the purple dolphins',leave:['The sea turns to stone','#dfe9f2'],
      places:[{name:'The road of waves',secs:34,speed:3,haze:[.78,.91,.96],...blue,...waves}],trail:(P,E,I,K)=>K.ocean().wave()},
    {ground:'columns',hero:'run',hint:'Columns rise up. Steer around them',leave:['Something moves below the water','#0d5a72'],
      places:[{name:'The stone columns',secs:32,speed:2.9,haze:[.80,.90,.95],...blue,...stones}],trail:(P,E,I,K)=>K.ocean().columns()},
    {ground:'reef',hero:'run',gaps:{near:.9},boss:{picture:'surasa2',wide:15,z:3.2},
      places:[{name:'The coral reef',secs:9,speed:2.8,haze:[.84,.92,.94],...blue,...reef},{name:'What is that in the water?',secs:6,speed:2.3,haze:[.84,.92,.94],...blue,...reef}],trail:(P,E,I,K)=>K.ocean().reef(),
      story:{picture:'img/story-surasa.webp',at:'50% 30%',title:'“Nobody passes without entering my mouth!”',text:'It is Surasa, the great sea serpent. Hanuman bows, and then he starts to grow. Tap to grow, so you can break the rocks.',go:'Grow!'}},
    {ground:'sea',hero:'run',boss:{picture:'surasa2'},grows:['He grows! Her mouth opens wider','Bigger still, and wider still','As big as a mountain!'],leave:['Small as a thumb, in he goes!','#7a1f33'],
      places:[{name:'Tap to grow!',secs:30,speed:2.6,haze:[.80,.91,.95],...blue,...wide}],trail:(P,E,I,K)=>K.ocean().sea()},
    {ground:'mouth',hero:'run',sun:1.45,clock:'Her mouth is closing',hint:'Run out before it closes!',late:['Her mouth has closed','Surasa smiles and opens it again. Try once more, a little faster.'],leave:['Out again!','#dff4ff'],
      places:[{name:'Inside Surasa’s mouth',secs:22,speed:2.8,sky:'sky-sea',haze:[.8,.5,.5],tint:0xffe6e2,man:0xffe4de,near:none,low:none,far:none}],trail:(P,E,I,K)=>K.ocean().mouth(),
      story:{picture:'img/story-laugh.webp',at:'50% 35%',title:'“Clever little one!”',text:'Surasa laughs. He went into her mouth and came out again, just as she asked. “Go, with my blessing.”',go:'On to Lanka'}},
    {ground:'beach',hero:'run',places:[{name:'The beach of Lanka',secs:12,speed:2.8,sky:'sky-lanka',haze:[.93,.90,.80],tint:0xffffff,man:0xffffff,...shore},{name:'The palace road',secs:13,speed:2.9,sky:'sky-lanka',haze:[.93,.88,.76],tint:0xffffff,man:0xffffff,...palace}],trail:(P,E,I,K)=>K.ocean().beach()},
  ],
});
}
