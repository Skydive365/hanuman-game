{
const inside={sky:'sky-hall',haze:[.19,.15,.23],tint:0xffffff,man:0xfff4ea}, moon={sky:'sky-garden',haze:[.13,.27,.37],tint:0xe6ecff,man:0xf4f6ff}, dawn={sky:'sky-dawn',haze:[1,.86,.74],tint:0xfff6ee,man:0xffffff};
const hall={near:()=>['column',3.55,1], more:()=>['drape',4.3,1,.6], top:(n,m)=>m>0?['hallarch',0,1,6.9]:null, low:()=>['diya',2.4,1], high:n=>n%2?['vase2',3.02,1]:['lampstand',3.05,.72], far:()=>['aisle',6.1,1]};
const bough={near:(n,m,j,k)=>['limb',4.15+k*.25,.92+j*.2,-1.25], low:(n,m,j,k)=>j>.34?['bunch',1.98+k*.35,.62+j*.45,-.30]:null, high:(n,m,j,k)=>['canopy',6+k*.9,1.35+j*.3,5.2+k*1.1], far:(n,m,j,k)=>['ashokatree',7.5+k*8,.42+j*.2,'sea'], more:(n,m,j,k)=>j>.45?['guard1',3.4+k*4,.66,'sea',0x8fa8c8]:null};
const pond={near:(n,m,j,k)=>j>.55?[k>.5?'pad0':'pad1',2.05+j*1.5,.75+k*.5,-.25]:null, low:(n,m,j,k)=>j>.3?[k>.62?'open5':k>.3?'half5':'bud5',1.85+j*2,.75+k*.5,-.27]:null, high:(n,m,j,k)=>j>.35?['leaf5',2.7+k*2.4,.9+j*.4,-.3]:null, far:(n,m,j,k)=>j>.4?['pad0',5+k*7,1+j*.8,-.25]:null};
(window.MISSIONS??=[]).push({
  n:5, name:'Meeting Sita', cover:'img/m5.webp', poster:'img/start-palace.webp', posterAt:'50% 62%',
  intro:'Night in Lanka. Small as a cat, Hanuman slips past the sleepy guards to look for Sita.',
  hint:'Steer around the sleeping guard',
  pictures:['palace','garden','pond','carpet','bark','lilac','sky-hall','sky-garden','sky-dawn','meeting','still','kneel','give'], atlases:['things','palace','garden','pond'], sings:true,
  fruit:'ashoka', fruitPic:'ashokapic', prize:{kinds:['lotus'],icon:'lotus',name:'Lotuses'}, stars:[2600,4300], prizes3:4, tries:4, slip:{text:'Quiet as a cat, he goes back to the start of this place.'},
  picture:null, endPicture:'img/end-sita.webp', endAt:'50% 0%', end:'She gave him her jewel. Now Rama will know that Sita is waiting for him.',
  legs:[
    {ground:'hall',hero:'run',statue:true,out:9.6,even:true,gaps:{near:3.3,more:3.3,top:3.3,low:3.3,high:3.3,far:3.3},off:{more:.05,top:.02,low:1.65,high:1.85,far:1.65},boss:{goal:'moondoor',z:1.3,wall:true},leave:['Out into the moonlight','#16305c'],
      places:[{name:'The sleeping palace',secs:47,speed:2.6,...inside,...hall}],trail:(P,E,I,K)=>K.of('sita').hall()},
    {ground:'bough',hero:'run',round:true,out:14,outs:{high:6.4},gaps:{near:3.6,low:1.5,high:3.7,far:3.4,more:5},boss:{goal:'ashokatree',z:4.2,up:-.6},hint:'Jump the gaps between the branches',
      places:[{name:'Above the Ashoka garden',secs:43,speed:2.7,...moon,...bough}],trail:(P,E,I,K)=>K.of('sita').bough(),
      story:{picture:'img/story-garden.webp',at:'50% 30%',title:'There she is!',text:'Far below, beside a lotus pond, a lady in yellow sits alone under the great tree. Hanuman climbs down without a sound.',go:'To the pond'}},
    {ground:'pond',hero:'run',gaps:{near:1.1,low:1.5,high:3,far:2.2},isles:{seed:8,rx:1.22,rz:.37,pitch:.80,gap:.95,every:8,zig:.14},boss:{goal:'templetree',z:2,up:-.25,who:['sita0',-1.7,.62]},leave:['Softly now. She must not be afraid','#ffe3cf'],
      places:[{name:'The lotus pond',secs:16,speed:2.6,...dawn,...pond}],trail:(P,E,I,K)=>K.of('sita').pond()},
    {ground:'song',hero:'run',back:'meeting',places:[{name:'Under the great tree',secs:1,speed:1,...dawn}],trail:(P,E,I,K)=>K.of('sita').song()},
  ],
});
}
