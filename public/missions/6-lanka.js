{
const night={sky:'sky-lanka1',haze:[.42,.30,.52],tint:0xffffff,man:0xf6eeff}, dusk={sky:'sky-lanka2',haze:[.62,.38,.50],tint:0xffffff,man:0xfff0f4}, glow={sky:'sky-lanka3',haze:[.86,.46,.30],tint:0xffeee0,man:0xffe6d6}, red={sky:'sky-lanka4',haze:[.78,.34,.24],tint:0xffe8da,man:0xffe2d0}, inside={sky:'sky-lanka4',haze:[.50,.17,.12],tint:0xffffff,man:0xffe8da};
const pick=(n,m,k)=>{const s=Math.sin(n*12.9+m*78.2)*43758.5;return Math.floor((s-Math.floor(s))*k)};      // the same answer every time for the same place
const market={near:(n,m)=>['stall'+pick(n,m,4),4.15,1], low:(n,m,j,k)=>j>.5?['sacks6',3.05,.62]:['pots6',3.0,.72], high:()=>['post6',2.52,1.15], more:(n,m,j,k)=>j>.35?['folk'+(1+pick(n,m,4)),3.25+k*.5,1.05]:null, top:(n,m)=>m>0?[n%2?'bunting':'lamps',0,.90,n%2?-.55:0]:null};
const flame=(n,m)=>[4.45+pick(n,m,10)*.035,.95+pick(n+5,m,10)*.075];
const BOWL=(n,m)=>(n*3+(m>0?2:0))%5<3, ROUND=['tower7','pavilion7','dome7','turret7','dome7','mast7'], roofs=hot=>({near:(n,m)=>[ROUND[(n*2+(m>0?0:3))%6],6.93,1,-.62], far:(n,m)=>[ROUND[(n*2+(m>0?4:1))%6],6.93,1,-.62],          // the round pieces stand on the two stone plates of every stretch of roofs
  low:(n,m)=>BOWL(n,m)?['brazier7',5.75,.9,-.62]:null, top:(n,m)=>BOWL(n,m)?['blaze',5.75,.58,2.12,0xffffff]:null, high:(n,m,j,k)=>hot&&j<.62?['blaze',6+k*1.4,1.2+k*.7,-.62,0xffffff]:null, more:(n,m,j,k)=>hot&&j>.35?[k>.5?'bonfire':'blaze',10.5+k*5,2.4+j*2,1.6,0xffffff]:null});
const burns=(up,big,odds)=>(n,m,j,k)=>j<(m<0?.95:odds)?[k>.5?'bonfire':'blaze',13.4,big*(.82+k*.18),up,0xffffff]:null;      // a fire on the roof of one house of the canal picture: how high its roof is and how wide it may be
const canal={near:burns(4.95,2.8,.6), far:burns(2.55,2.2,.75), more:burns(5.95,2.6,.45), low:(n,m,j,k)=>j>.3?['boat'+(j>.65?1:0),7.2+k*3.4,1.15,'sea']:null};
const court={near:()=>['pillar6',4.31,1], low:(n,m,j,k)=>{const q=flame(n,m);return['mirror',q[0],q[1],-.02,0xffffff]}, top:(n,m)=>m>0?['garland',0,1]:null, more:(n,m)=>m>0&&n%2?['chandelier',0,1]:null, high:(n,m)=>{const q=flame(n,m);return['blaze',q[0],q[1],0,0xffffff]}};
(window.MISSIONS??=[]).push({
  n:6, name:'Lanka on fire', cover:'img/m6.webp', poster:'img/start-lanka.webp', posterAt:'50% 40%',
  intro:'Ravana’s guards tie Hanuman up and set fire to his tail. They will wish they had not.',
  hint:'Run through the night market',
  pictures:['bazaar','slabs','street','sky-lanka1','caught','stand6','square','torch'],
  later:['rooftops','blaze','bonfire','rooftiles','front','roofwalls','rooftown','sky-lanka2','sky-lanka3','court','planks','rails','canal','sky-lanka4','marble','wallhall','ceiling','lasttower'],
  atlases:['things','bazaar','caught','torch','blaze','bonfire','rooftops','court'], sings:true,
  fruit:'jasmine', fruitPic:'jasminepic', prize:{kinds:['lotus'],icon:'lotus',name:'Lotuses'}, stars:[3000,4900], prizes3:4, tries:4, slip:{text:'He shakes off the dust and goes back to the start of this place.'},
  picture:null, endPicture:'img/end-lanka.webp', endAt:'50% 0%', end:'Sita is safe, and Ravana has been warned. Now Hanuman leaps home to tell Rama.',
  legs:[
    {ground:'bazaar',hero:'run',gaps:{near:1.75,low:1.45,high:4.4,more:2.6,top:2.2},off:{low:.8,high:1.1,more:1.3},boss:{goal:'gate6',z:1.4,wall:true},hint:'These flowers come from Sita’s garden',
      places:[{name:'The night market',secs:35,speed:2.65,...night,...market}],trail:(P,E,I,K)=>K.of('lanka').market(),
      story:{picture:'img/story-caught.webp',at:'50% 40%',title:'Caught!',text:'Hanuman lets the guards catch him. They wrap his tail in cloth and light it. Far away Sita prays for him, and the fire feels cool as water.',go:'To the square'}},
    {ground:'still',scene:'square',hero:'run',back:'square',places:[{name:'',secs:1,speed:1,...night}],trail:(P,E,I,K)=>K.of('lanka').still(),leave:['Up to the roofs!','#3a2468']},
    {ground:'rooftop',hero:'run',lit:true,needs:['rooftops','blaze','bonfire','rooftiles','front','roofwalls','rooftown','sky-lanka2','sky-lanka3'],fire:[34,86,0,1],gaps:{near:18.48,far:18.48,low:9.24,top:9.24,high:2.7,more:2.6},at:{near:[3.23,3.60],far:[15.09,10.23],low:[9.2,6.9],top:[9.2,6.9]},off:{high:2.1},boss:null,leave:['On to the rope bridge','#5a2438'],hint:'Jump from roof to roof',
      places:[{name:'The roofs of Lanka',secs:16,speed:2.75,...dusk,...roofs(false)},{name:'The city begins to glow',secs:21,speed:2.85,...glow,...roofs(true)}],trail:(P,E,I,K)=>K.of('lanka').roofs()},
    {ground:'ropes',hero:'run',lit:true,swing:true,drop:7.6,needs:['court','planks','rails','canal','sky-lanka4'],fire:[0,30,.6,1],gaps:{near:19,far:19,more:19,low:3.1},at:{near:[3.55,15.5],far:[9.8,2.76],more:[15.8,8.74]},boss:{goal:'tower6',z:1.3},hint:'Mind the missing planks',leave:['Into Ravana’s hall','#4a1524'],
      places:[{name:'The long rope bridge',secs:31,speed:2.7,...red,...canal}],trail:(P,E,I,K)=>K.of('lanka').bridge()},
    {ground:'court',hero:'run',lit:true,even:true,needs:['marble','wallhall','ceiling'],fire:[0,60,.45,1],gaps:{near:3.3,top:3.3,more:3.3,high:3.3,low:3.3},off:{near:0,top:0,more:1.65,high:1.65,low:1.65},boss:{goal:'throne6',z:1.6,big:.72,wall:true},hint:'The floor glows before the fire comes',leave:['Up to the last tower','#4a1a30'],
      places:[{name:'Ravana’s empty hall',secs:34,speed:2.8,...inside,...court}],trail:(P,E,I,K)=>K.of('lanka').hall()},
    {ground:'still',scene:'tower',hero:'run',back:'lasttower',needs:['lasttower','blaze','bonfire'],places:[{name:'The last tower',secs:1,speed:1,...red}],trail:(P,E,I,K)=>K.of('lanka').still()},
  ],
});
}
