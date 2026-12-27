{
const lake={near:(n,m,j,k)=>j>.3?[j>.72?'bloom':'leaf',3.3+k*1.1,j>.72?1+k*.5:.7+k*.4]:null, low:(n,m,j,k)=>j>.35?['leaf',4.4+k*4,.8+j*.7]:null, far:(n,m,j,k)=>j>.4?[k>.6?'bloom':'leaf',8+k*6,1.5+j]:null};
const hill={near:(n,m,j,k)=>['crags',4.7+j*.9,.95+k*.45,-.5], low:(n,m,j,k)=>j>.55?['crags',3.5+k*.4,.36+k*.2,-.7]:null, far:(n,m,j,k)=>['crags',9+k*3,1.7+j*.7,-.3]};
(window.MISSIONS??=[]).push({
  n:4, name:'Meeting Rama', cover:'img/m4.webp', poster:'img/start-rama.webp', posterAt:'50% 60%',
  intro:'Two strangers stand across the lotus lake. Cross it, find your disguise on the way, and greet them kindly.',
  hint:'Swipe up to jump the gaps between the leaves',
  pictures:['sky-lake','sky-cave','rama','leaftop','stonetop','carry'], atlases:['things','rama'],
  fruit:'bud', prize:{kinds:['shawl','stick','beads'],icon:'beads',name:'Disguise'}, stars:[2400,4000], prizes3:3, tries:4, slip:{text:'Splash! He laughs, shakes himself dry and climbs back on.'},
  picture:null, endPicture:'img/story-fire.webp', end:'Rama and Sugriva become friends beside the fire, and Rama hugs Hanuman.',
  legs:[
    {ground:'lake',hero:'run',isles:{seed:9,rx:1.4,rz:.62,pitch:1.22,gap:1.05,every:9,zig:.14},
      places:[{name:'Across the lotus lake',secs:52,speed:2.7,sky:'sky-lake',haze:[.72,.88,.86],tint:0xffffff,man:0xffffff,...lake}],
      trail:(P,E,I,K)=>K.isles({jump:['turtle'],slide:['heron'],fruits:['bud'],treats:['bloom'],special:[['shawl',.2],['stick',.48],['beads',.76]],mango:[.6]}),
      story:{picture:'img/story-meeting.webp',at:'50% 60%',title:'“Your words are gentle and true.”',text:'Rama smiles. Hanuman drops his disguise and bows. Now he will carry Rama and Lakshmana up the mountain, before the sun sets.',go:'Carry the princes'}},
    {ground:'steps',hero:'carry',sun:1.35,isles:{seed:3,rx:1.55,rz:.68,pitch:1.32,gap:1,every:8,zig:.12},hint:'Hurry, but carry them safely. Jump the gaps!',
      late:['The sun has set','The princes are safe, but it is too dark to climb. Try again, a little faster.'],
      places:[{name:'Up the mountain',secs:52,speed:2.5,sky:'sky-cave',haze:[.93,.6,.5],tint:0xffffff,man:0xfff0ea,...hill}],
      trail:(P,E,I,K)=>K.isles({jump:['stone'],slide:['thorns'],fruits:['firefly'],treats:['firefly'],special:[],mango:[],gates:'cavegate'})},
  ],
});
}
