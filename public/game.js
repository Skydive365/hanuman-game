{
const $=id=>document.getElementById(id), phone=$('phone');
const SOON=[];
const ORDER=window.ORDER, MISSIONS=window.MISSIONS.sort((a,b)=>ORDER.indexOf(a.n)-ORDER.indexOf(b.n));      // n is the mission's own fixed name for files, pictures and saved stars; its place in the story comes from ORDER in index.html (html.py)
const RUN={key:"hero",cell:[278,564],steps:40,time:2/3,foot:668/705,size:585.6};
const JUMP={key:'jump',cell:[520,585],steps:36,time:1,foot:573/585,size:585.6,up:.125,down:.84,high:.64,rise:.22,cut:[0.0207,0.0429,0.069,0.1044,0.1249,0.1424,0.1595,0.1776,0.1961,0.2179,0.2617,0.296,0.3249,0.3521,0.3795,0.408,0.4398,0.4828,0.5215,0.5552,0.5874,0.6191,0.6513,0.6857,0.7252,0.765,0.7905,0.8113,0.8304,0.8519,0.887,0.9143,0.9384,0.9602,0.9802]};   // high: for the rules, in parts of his height, the same on every phone. rise: what is seen, in parts of the screen's height. cut: when each picture ends
const jumpStep=t=>{const i=JUMP.cut.findIndex(c=>t<c);return i<0?JUMP.steps-1:i};      // the picture of the jump at moment t, 0 to 1
const SLIDE={key:'slide',cell:[520,542],steps:20,time:.9,foot:520/542,size:585.6};
const BUMP={key:'bump',cell:[588,561],steps:16,time:.75,foot:539/561,size:585.6,drag:.3};
const TALL=2.69;                                   // his height in path units
const FLY={key:'fly',cell:[313,682],steps:1,foot:1,size:640};                       // stretched out in the air
const CARRY={key:'carry',cell:[350,760],steps:4,time:.72,foot:758/760,size:612};      // grown big, the princes on his shoulders
const ATLAS={
 scene:{"banyan": [4, 4, 580, 568, 0.9595], "mango": [594, 4, 490, 542, 0.9631], "bananatree": [1094, 4, 390, 473, 0.9662], "bush": [1494, 4, 250, 196, 0.9184], "basket": [1754, 4, 210, 223, 0.9372], "hut": [4, 582, 460, 419, 0.9523], "hut2": [474, 582, 440, 399, 0.9499], "branch": [924, 582, 560, 386, 1.0], "rock": [1494, 582, 230, 202, 0.9208]},
 things:{"banana": [4, 4, 130, 133, 1.0], "guava": [144, 4, 130, 140, 1.0], "laddoo": [284, 4, 130, 128, 1.0], "goldmango": [424, 4, 150, 142, 1.0], "lotus": [584, 4, 170, 144, 1.0], "pot": [764, 4, 190, 224, 0.9375], "log": [4, 238, 400, 221, 0.9186], "pots": [414, 238, 136, 260, 0.9462]},
 place:{"gate": [4, 4, 720, 528, 1.0], "bamboo": [734, 4, 310, 494, 0.9717], "bamboo2": [1054, 4, 270, 520, 0.9731], "boulders": [1334, 4, 440, 391, 0.954], "lamp": [1784, 4, 120, 349, 0.9628], "boulder": [4, 542, 390, 259, 0.9382], "hay": [404, 542, 340, 335, 0.9522], "reeds": [754, 542, 260, 293, 1.0], "fence": [1024, 542, 440, 156, 0.9295], "pads": [1474, 542, 440, 153, 1.0]},
 reward:{"petal0": [0, 0, 64, 64, 0.5], "petal1": [64, 0, 64, 64, 0.5], "petal2": [128, 0, 64, 64, 0.5], "petal3": [192, 0, 64, 64, 0.5], "petal4": [256, 0, 64, 64, 0.5], "petal5": [320, 0, 64, 64, 0.5], "petal6": [384, 0, 64, 64, 0.5], "petal7": [448, 0, 64, 64, 0.5]},
 sun:{"elephant": [4, 4, 578, 900, 0.985], "arch": [588, 4, 760, 375, 0.97], "heron-up": [4, 910, 300, 304, 1.0], "fireball": [310, 910, 295, 295, 0.93], "heron-down": [611, 910, 300, 252, 1.0], "puff3": [917, 910, 440, 145, 0.94], "puff1": [4, 1220, 440, 127, 0.94], "puff2": [450, 1220, 440, 116, 0.94]},
 rama:{"cavegate": [4, 4, 430, 420, 0.96], "crags": [440, 4, 481, 400, 0.95], "heron-up": [927, 4, 300, 304, 1.0], "heron-down": [4, 430, 300, 252, 1.0], "thorns": [310, 430, 285, 250, 0.96], "fire": [601, 430, 213, 240, 0.9], "stick": [820, 430, 66, 230, 1.0], "stone": [892, 430, 225, 230, 0.95], "beads": [1123, 430, 145, 220, 1.0], "turtle": [4, 688, 286, 210, 0.93], "bud": [296, 688, 97, 200, 1.0], "bloom": [399, 688, 273, 190, 0.9], "shawl": [678, 688, 224, 170, 1.0], "leaf": [908, 688, 260, 110, 0.6]},
 ocean:{"cols0": [4, 4, 318, 395, 0.975], "palm1": [328, 4, 236, 380, 0.99], "cols1": [570, 4, 330, 368, 0.975], "palm0": [906, 4, 236, 350, 0.99], "pillar": [1148, 4, 236, 333, 0.95], "lamp": [1390, 4, 112, 327, 0.985], "island": [1508, 4, 300, 257, 0.8], "splash": [4, 405, 380, 196, 0.93], "chunk2": [390, 405, 150, 183, 0.9], "heron-up": [546, 405, 176, 178, 1.0], "chunk1": [728, 405, 186, 168, 0.9], "curl": [920, 405, 470, 157, 0.93], "hump": [1396, 405, 430, 157, 0.97], "dolphin0": [4, 607, 344, 155, 0.5], "dolphin1": [354, 607, 344, 155, 0.5], "coral2": [704, 607, 256, 152, 0.9], "chunk0": [966, 607, 176, 150, 0.9], "heron-down": [1148, 607, 176, 148, 1.0], "coral1": [1330, 607, 256, 146, 0.9], "tuft1": [1592, 607, 186, 145, 0.92], "coral0": [1784, 607, 256, 135, 0.9], "coconuts": [4, 768, 150, 135, 0.93], "tuft0": [160, 768, 176, 122, 0.94], "roll": [342, 768, 470, 101, 0.9], "foamring": [818, 768, 300, 100, 0.5], "starfish": [1124, 768, 112, 98, 1.0], "wash": [1242, 768, 300, 91, 0.72], "pearl": [1548, 768, 112, 64, 1.0], "foam0": [1666, 768, 150, 44, 0.9], "foam1": [1822, 768, 150, 44, 0.9], "foam2": [4, 909, 150, 43, 0.9]},
 palace:{"column": [4, 4, 199, 1080, 0.985], "vase2": [4, 1090, 150, 397, 0.97], "drape": [209, 491, 91, 820, 1.0], "hallarch": [1095, 4, 700, 415, 1.0], "aisle": [1801, 4, 230, 625, 1.0], "moondoor": [306, 491, 330, 662, 0.985], "swag": [209, 4, 880, 481, 0.985], "vase": [306, 1201, 230, 304, 0.97], "diya": [642, 491, 170, 109, 0.93], "lampstand": [542, 1201, 150, 283, 0.97], "cushion": [1318, 883, 300, 187, 0.86], "laddoos": [1318, 1076, 230, 147, 0.95], "guard0": [990, 635, 322, 560, 0.985], "guard1": [642, 635, 342, 560, 0.985], "sleeper0": [1672, 635, 357, 440, 0.96], "sleeper1": [1318, 425, 348, 452, 0.96]},
 garden:{"limb": [630, 915, 560, 593, 0.97], "canopy": [4, 915, 620, 552, 1.0], "ashokatree": [4, 319, 640, 590, 0.985], "crossbough": [4, 4, 960, 309, 1.0], "twigs": [1196, 4, 330, 166, 0.9], "logbit": [1196, 491, 300, 177, 0.9], "owl": [1196, 674, 250, 264, 0.95], "ashoka": [1196, 944, 254, 259, 0.9], "ashokapic": [1327, 1209, 100, 103, 1.0], "bunch": [1196, 176, 300, 309, 0.93], "lantern": [1196, 1209, 125, 230, 0.98]},
 pond:{"templetree": [4, 4, 980, 730, 0.935], "pad0": [1700, 270, 330, 202, 0.55], "pad1": [4, 1280, 270, 189, 0.55], "bud5": [1036, 541, 167, 300, 0.985], "half5": [1334, 296, 300, 274, 0.96], "open5": [1334, 4, 360, 286, 0.96], "leaf5": [1700, 4, 330, 260, 0.985], "sita0": [692, 740, 338, 531, 0.97], "sita1": [4, 740, 337, 534, 0.97], "sita2": [990, 4, 338, 531, 0.97], "sita3": [347, 740, 339, 531, 0.97], "ramaring": [280, 1280, 211, 230, 0.98], "chudamani": [1640, 478, 205, 260, 0.99]},
 bazaar:{"guard6a": [601, 354, 314, 488, 0.9666], "guard6b": [921, 349, 324, 462, 0.9856, 0.5137], "guard6c": [601, 848, 314, 488, 0.9666], "guard6d": [921, 817, 378, 456, 0.9854, 0.5832], "lance6": [1010, 4, 952, 339, 1.0247], "basket6a": [380, 1087, 206, 188, 0.8995], "basket6b": [380, 1281, 206, 188, 0.8995], "basket6c": [1809, 564, 206, 188, 0.8995], "sacks6": [101, 1401, 254, 116, 0.8617], "pots6": [1809, 349, 227, 209, 0.9588], "post6": [4, 1087, 91, 433, 0.9779], "stall0": [101, 1087, 273, 308, 0.999, 0.3215], "stall1": [1251, 349, 273, 308, 0.999, 0.3215], "stall2": [1530, 349, 273, 308, 0.999, 0.3215], "stall3": [1305, 663, 273, 308, 0.999, 0.3215], "bunting": [4, 210, 846, 138, 3.5994], "lamps": [4, 4, 1000, 200, 3.4115], "gate6": [4, 354, 591, 727, 0.9991], "folk1": [686, 1342, 88, 163, 0.9579, 0.5573], "folk2": [921, 1279, 77, 197, 0.965], "folk3": [592, 1342, 88, 169, 0.9593, 0.5573], "folk4": [1004, 1279, 77, 197, 0.965], "jasmine": [780, 1342, 120, 117, 1.0], "jasminepic": [856, 210, 84, 82, 1.0]},
 rooftops:{"tower7": [233, 4, 322, 786, 0.9562, 0.4841], "dome7": [1155, 378, 314, 494, 0.9254], "pavilion7": [807, 378, 342, 496, 0.9254, 0.4852], "turret7": [4, 4, 223, 907, 0.9782, 0.4853], "brazier7": [1871, 4, 167, 281, 0.9406], "mast7": [561, 378, 240, 613, 0.9804, 0.4719], "washing6": [561, 4, 694, 368, 0.9849], "cupola6": [1475, 394, 235, 324, 0.9899], "smoke0": [1475, 4, 192, 384, 0.95], "smoke2": [1673, 4, 192, 384, 0.95]},
 court:{"spar6": [4, 1336, 647, 107, 2.1619], "tower6": [238, 354, 575, 822, 0.9437], "boat0": [819, 789, 205, 422, 0.6077, 0.618], "boat1": [1030, 789, 205, 422, 0.6077, 0.618], "pillar6": [4, 354, 228, 873, 0.9929, 0.437], "garland": [4, 1233, 670, 97, 6.997], "chandelier": [1043, 1217, 269, 262, 3.2625], "drum6": [657, 1336, 380, 172, 0.8922, 0.5161], "throne6": [1017, 4, 882, 779, 0.9986], "beam6": [4, 4, 1007, 344, 0.9784]},
 caught:{"tail6": [4, 4, 480, 641, 0.913, 0.4174], "rope6": [4, 651, 252, 112, 0.4643, 0]}
};
const SHEET={"scene": [2048, 1024], "things": [1024, 512], "place": [2048, 1024], "reward": [512, 64], "sun": [1536, 1351], "rama": [1280, 902], "ocean": [2048, 1024], "palace": [2048, 1536], "garden": [1536, 1536], "pond": [2048, 1536], "bazaar": [2048, 1536], "rooftops": [2048, 1024], "court": [2048, 1536], "caught": [512, 1024]};   // the size of each sheet
const WIDE={banyan:7.4,mango:6,bananatree:4.1,bush:2,basket:1.5,hut:5.2,hut2:4.6,branch:4.3,rock:1.3,banana:.62,guava:.6,laddoo:.62,goldmango:.95,lotus:.85,pot:1,log:2.7,pots:.95,
  bamboo:4.3,bamboo2:3.8,boulders:5.4,boulder:3.3,hay:3.1,reeds:1.7,pads:3,fence:2.5,lamp:1,gate:7.6,
  puff1:4.6,puff2:4.6,puff3:4.6,storm:2,elephant:4.3,fireball:1.25,arch:4.9,heron:2.2,leaf:2.3,bloom:.95,bud:.4,turtle:1.5,shawl:.95,stick:.36,beads:.68,crags:5,stone:1.05,thorns:1.25,cavegate:6.4,fire:1.6,firefly:.62,bolt:1.1};   // in path units
const ALIAS={storm:'puff3',heron:'heron-up'};      // things that borrow a picture
const FRUIT={banana:10,guava:20,laddoo:50,lotus:100,goldmango:0,bud:10,bloom:20,shawl:100,stick:100,beads:100,firefly:10};
const FOUND={shawl:'The orange shawl!',stick:'The walking stick!',beads:'The prayer beads!'};
const HIT={log:1.2,pot:.42,pots:.42,rock:.5,branch:9,fence:1.1,turtle:.5,heron:.85,storm:.75,fireball:.5,arch:9,elephant:9,stone:.45,thorns:.5,bolt:.4};     // half width of what gets in his way
const OVERHEAD={branch:1,heron:1,arch:1,elephant:1}, TOOTALL={pots:1,thorns:1,bolt:1};     // slide under the first kind; the second kind is too tall to jump
const ROLL={fireball:1.5,stone:1.1,heron:.9};      // these come towards him, this fast
const FAR=15, EDGE=1.25, GAIN=1.25, LIGHT=.94;
const PATHLOOP=2.4, GRASSLOOP=3.2, DIRTLOOP=1.6;
const GROUND=`precision highp float;
varying vec2 fragCoord; uniform sampler2D iChannel0,iChannel1,iChannel2;
uniform float uH,uW,uHz,uBase,uLane,uDist,uLight,uEdge,uTime,uEarthA,uEarthB,uWaterA,uWaterB;
uniform vec3 uGrassA,uGrassB,uLightA,uLightB,uHazeA,uHazeB;
void main(){
  float y=uH-fragCoord.y; if(y<=uHz+.5)discard;
  float s=(y-uHz)/(uBase-uHz), d=1./s-1., x=(fragCoord.x-uW*.5-2.)/(uLane*s), z=d+uDist;
  float a=abs(x), k=.16362462, wob=sin(z*k*7.)*.5+sin(z*k*17.+x)*.3;
  float m=smoothstep(-1.6,1.6,d-uEdge+wob*.8);                 // 0 this place, 1 the next one: it comes towards him from far away
  float g0=a<4.3?a:2.2+abs(mod(a-4.3,4.2)-2.1);              // beyond the picture's edge the grass is mirrored, never the path
  float u=(x<0.?-g0:g0)/8.86+.5;
  vec3 g=texture2D(iChannel1,vec2(u,-z/GRASSLOOP)).rgb; float gl=dot(g,vec3(.3,.59,.11));
  vec3 tone=mix(uGrassA,uGrassB,m); g=mix(g,vec3(gl)*vec3(1.05,1.08,.62),clamp((tone.r-1.)*1.5,0.,.6))*tone;   // dry grass loses some green
  vec2 pv=vec2((x+1.834)/3.636,0.); vec3 st=texture2D(iChannel0,vec2(pv.x,-z/PATHLOOP)).rgb, ea=texture2D(iChannel2,vec2(pv.x,-z/DIRTLOOP)).rgb;
  float e=mix(uEarthA,uEarthB,m); vec3 p=mix(st,ea,smoothstep(.25,.75,e));
  float rim=1.73+e*(wob*.09), soft=mix(.06,.16,e); vec3 c=mix(g,p,smoothstep(rim+soft,rim-soft,a));
  float w=mix(uWaterA,uWaterB,m);
  if(w>.01){
    float bank=3.05+wob*.22+(1.-w)*9., q=smoothstep(bank-.05,bank+.1,a)*smoothstep(11.8+wob*.5,11.4+wob*.5,a), near=exp(-d*.22);
    float r=sin(x*5.+sin(z*k*19.+uTime*1.1)*1.6+uTime*.9)*sin(z*k*41.+x*1.3-uTime*1.4), r2=sin(x*11.-z*k*62.+uTime*2.1)*sin(z*k*93.+x*4.+uTime);
    vec3 wa=mix(vec3(.13,.47,.55),vec3(.60,.84,.90),clamp(1.-1.4*exp(-d*.16)+.18,0.,1.)); wa+=vec3(.10,.12,.12)*r*near+vec3(.16)*smoothstep(.55,.95,r2)*near;
    wa=mix(wa,vec3(.35,.55,.42),.55*smoothstep(bank+.9,bank,a));
    c=mix(c,vec3(.48,.39,.27),.8*smoothstep(bank-.42,bank-.05,a)*w); c=mix(c,wa,q); c+=vec3(.35)*smoothstep(.09,.0,abs(a-bank-.12-.05*sin(uTime*1.5+z*2.)))*near*w;
  }
  c*=mix(uLightA,uLightB,m);
  c=mix(c,mix(uHazeA,uHazeB,m),.72*(1.-exp(-d*.075)));
  gl_FragColor=vec4(c*uLight,1.);
}`.replace(/GRASSLOOP/g,GRASSLOOP.toFixed(2)).replace(/PATHLOOP/g,PATHLOOP.toFixed(2)).replace(/DIRTLOOP/g,DIRTLOOP.toFixed(2));
const NUMS=['uH','uW','uHz','uBase','uLane','uDist','uLight','uEdge','uTime','uEarthA','uEarthB','uWaterA','uWaterB'], COLS=['uGrassA','uGrassB','uLightA','uLightB','uHazeA','uHazeB'];
const ISLES=15, KIND={lake:0,steps:1,cloud:2,light:3};
const GROUND2=`precision highp float;
varying vec2 fragCoord; uniform sampler2D iChannel0;
uniform float uH,uW,uHz,uBase,uLane,uDist,uTime,uKind,uStorm; uniform vec3 uHaze; uniform vec4 uI[ISLES];
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  float y=uH-fragCoord.y; if(y<=uHz+.5)discard;
  float B=uBase-uHz, s=(y-uHz)/B, d=1./s-1., X=(fragCoord.x-uW*.5-2.)/uLane, x=X/s, z=d+uDist, near=exp(-d*.2);
  vec3 c;
  if(uKind<.5){                                     // the lake
    float r=sin(x*4.+sin(z*3.1+uTime*1.1)*1.6+uTime*.9)*sin(z*6.7+x*1.3-uTime*1.4), r2=sin(x*9.-z*10.+uTime*2.1)*sin(z*15.2+x*4.+uTime);
    c=mix(vec3(.10,.55,.62),vec3(.30,.74,.78),1.-exp(-d*.2)); c+=vec3(.05,.07,.07)*r*near+vec3(.13)*smoothstep(.6,.97,r2)*near;
  }else if(uKind<1.5){                              // deep shade between the stones
    float n=noise(vec2(x*1.4,z*2.))*.6+noise(vec2(x*4.,z*6.))*.4; c=mix(vec3(.24,.10,.16),vec3(.58,.27,.20),n*smoothstep(.6,4.2,abs(x)))+vec3(.10,.03,.0)*(1.-near);
  }else if(uKind<2.5){                              // green land far below the clouds; it hardly moves
    vec2 q=vec2(X*1.5/(.35+s),(1./(s+.18))*2.2+uDist*.05); float n=noise(q*1.3),n2=noise(q*4.+7.),river=abs(q.x+.9+sin(q.y*1.1)*.8);
    c=mix(vec3(.36,.60,.30),vec3(.62,.76,.40),n); c=mix(c,vec3(.24,.47,.27),smoothstep(.62,.8,n2)*.7); c=mix(vec3(.55,.76,.88),c,smoothstep(.05,.11,river));
    c=mix(c,vec3(.80,.88,.93),.18+.5*(1.-smoothstep(.0,.5,s)));
  }else{                                            // golden air beside the road of light
    float n=noise(vec2(X*1.6,s*5.-uDist*.12))*.6+noise(vec2(X*3.7,s*11.-uDist*.2))*.4; c=mix(vec3(.98,.70,.50),vec3(1.,.88,.66),n*.9+.1*s); c=mix(c,vec3(.80,.52,.62),s*.35);
    float a=abs(x), st=smoothstep(.72,1.,sin(x*7.+sin(z*1.3)*1.2+2.*noise(vec2(x*2.,z*.8)))*.5+.5), wave=noise(vec2(x*1.7,z*1.1-uTime*.5));
    vec3 p=mix(vec3(.50,.29,.80),vec3(.80,.50,.93),wave*.75+.2*sin(z*.9)); p+=vec3(.26,.18,.14)*st*(.55+.45*sin(z*2.-uTime*3.)); p=mix(p,vec3(1.,.78,.62),.55*(1.-exp(-d*.12)));
    float e=(a-1.72)/.26; vec3 g=mix(vec3(1.,.90,.52),vec3(.72,.43,.12),clamp(e,0.,1.)); g+=vec3(.25,.2,.1)*smoothstep(.25,.0,abs(e-.28));
    float f=.012/s; c=mix(c,g,smoothstep(1.98+f,1.98-f,a)); c=mix(c,p,smoothstep(1.72+f,1.72-f,a));
  }
  if(uKind<2.5){
    float T=uKind<.5?.13:uKind<1.5?.85:.5; bool done=false;
    for(int i=0;i<ISLES;i++){
      vec4 q=uI[i]; if(q.z<=0.||done)continue;
      for(int k=0;k<5;k++){
        float t=float(k)*.25, s2=(y-uHz)/(B+t*T*uLane), d2=1./s2-1.; vec2 e=vec2((X/s2-q.x)/q.z,(d2-q.y)/q.w); float r=dot(e,e); if(r>1.6)continue;
        if(uKind>.5){float a=atan(e.y,e.x)+floor(q.x*20.+.5);r+=uKind>1.5?(.5+.5*sin(a*7.))*.10+(.5+.5*sin(a*11.+1.))*.07:(.5+.5*sin(a*3.))*.10;}
        if(r<1.){
          if(k>0){float lo=t-.25,hi=t;for(int n=0;n<4;n++){float m=(lo+hi)*.5,s3=(y-uHz)/(B+m*T*uLane);vec2 g=vec2((X/s3-q.x)/q.z,(1./s3-1.-q.y)/q.w);float rr=dot(g,g);if(uKind>.5){float a=atan(g.y,g.x)+floor(q.x*20.+.5);rr+=uKind>1.5?(.5+.5*sin(a*7.))*.10+(.5+.5*sin(a*11.+1.))*.07:(.5+.5*sin(a*3.))*.10;}if(rr<1.)hi=m;else lo=m;}t=hi;}   // finds how far down the side this point is
          vec3 col; float zz=d2+uDist;
          if(uKind<.5){vec2 uv=e*.47+.5; col=k==0?texture2D(iChannel0,uv).rgb:mix(vec3(.50,.74,.14),vec3(.16,.42,.08),t*.9+.1*sin(atan(e.y,e.x)*40.));}
          else if(uKind<1.5){col=texture2D(iChannel0,vec2(X/s2*.21,zz*.34)).rgb; if(k==0){col=col*1.06+vec3(.10,.05,.02)*smoothstep(.72,1.,r);col*=.93+.07*e.y;}else col=col*mix(vec3(.66,.52,.60),vec3(.34,.24,.36),t)*(1.-.25*e.x)+vec3(.12,.04,.0)*max(0.,-e.x);}
          else{col=texture2D(iChannel0,vec2(X/s2*.27,zz*.42)).rgb; col=k==0?mix(col*1.02+.03,vec3(.99,.995,1.),.35+.5*smoothstep(.55,1.,r)):mix(vec3(.86,.91,.98),vec3(.62,.72,.86),t)*(1.-.08*e.x);}
          c=k==0&&uKind<.5&&e.y>0.?mix(c,col,smoothstep(1.,1.-(uKind>1.5?.05:.018)/s2*.6,r)):col; done=true; break;
        }else if(uKind<.5&&k==0&&r<1.35)c+=vec3(.10,.12,.12)*smoothstep(1.35,1.02,r)*(.6+.4*sin(r*40.-uTime*4.));
      }
    }
  }
  c=mix(c,uHaze,(uKind<.5?.6:.72)*(1.-exp(-d*(uKind>1.5&&uKind<2.5?.05:.07)))); c=mix(c,c*vec3(.70,.62,.80)+vec3(.0,.0,.05),uStorm); if(uKind>2.5)c=mix(c,vec3(.46,.34,.62),.34*uStorm);
  gl_FragColor=vec4(c,1.);
}`.replace(/ISLES/g,ISLES);
let D=Math.min(2,window.devicePixelRatio||1);      // sharpness; lowered below if a phone can't keep up
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), smooth=t=>t*t*(3-2*t);
const hash=(n,k)=>{const s=Math.sin(n*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
const chance=seed=>()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function makeIsles(q,END){       // a chain of islands that touch, with a gap to jump now and then
  const rnd=chance(q.seed*7919),L=[]; let z=-1,n=0,side=1;
  while(z<END+9){
    const calm=z<4||z>END-5, zig=!calm&&rnd()<q.zig; side=-side;
    const i={x:calm?0:zig?side*.95:side*(.15+rnd()*.5),z,rx:zig?q.rx*.78:q.rx,rz:q.rz,zig,gap:false}; L.push(i); n++;
    z+=q.pitch; if(!calm&&n>=q.every&&!zig&&z<END-6){n=Math.floor(rnd()*2);i.gap=true;z+=q.gap}
  } return L;
}
function kit(leg){
  const T=[],rnd=chance((leg.isles?.seed||4)*31337),some=a=>a[Math.floor(rnd()*a.length)],END=leg.END,fruit=leg.mission.fruit;
  const put=(t,x,z,h=.7)=>{const v=ROLL[t]||0;T.push({t,x,z:z+(v?v*FAR/(leg.places[0].speed+v):0),h})}, side=()=>rnd()<.5?-1:1;
  const line=(a,b,n,z,h=.7,t=fruit)=>{for(let i=0;i<n;i++)put(t,a+(b-a)*(n>1?i/(n-1):0),z+i*.62,h)};
  const arc=(x,z,t=fruit,up=0)=>[1.2,2,2,1.2].forEach((h,i)=>put(t,x,z+(i-1.5)*.44,h+.5+up));
  const sorted=()=>T.sort((a,b)=>a.z-b.z);
  return{T,put,line,arc,sorted, of:name=>TRAILS[name]({T,put,line,arc,sorted,side,some,rnd,END,fruit},leg), ocean(){return this.of('ocean')},      // the trails of the later missions are in their own tables
    isles(o){                    // fruits and obstacles that sit on the islands
      const L=leg.list,sp=[...o.special,...o.mango.map(f=>['goldmango',f])].sort((a,b)=>a[1]-b[1]),f0=o.fruits[0],h0=f0==='firefly'?1:.7; let rest=0,last='',gates=0,busy=-9;
      L.forEach((a,i)=>{
        if(a.z<3||a.z>END-3)return; const b=L[i+1],c=L[i+2],e=L[i+3],p=L[i-1];
        if(a.gap){arc((a.x+b.x)/2,(a.z+b.z)/2,f0);rest=1;busy=b.z;return}
        if(rest>0){rest--;if(!a.zig&&rnd()<.6)line(a.x,(a.x+b.x)/2,2,a.z-.3,h0,f0);return}
        if(sp.length&&a.z/END>sp[0][1]&&!a.zig){put(sp.shift()[0],a.x,a.z,.75);rest=1;return}
        if(a.zig){line(a.x,a.x,2,a.z-.4,h0,f0);return}
        const free=!b.zig&&!b.gap&&!c.gap&&!p.gap; let k=free?some(['jump','slide','jump','slide','treat','fruit']):some(['fruit','treat']); if(k===last)k=k==='jump'?'slide':k==='slide'?'jump':'fruit'; if(k==='slide'&&o.slide[0]!=='thorns'&&(a.z-busy<3.3||e.gap)||k==='jump'&&a.z-busy<2.6)k='fruit'; last=k; if(k==='jump'||k==='slide')busy=a.z;
        if(k==='jump'){put(some(o.jump),a.x*.6,a.z,0);arc(a.x*.6,a.z,f0,.5);rest=1}
        else if(k==='slide'){const t=some(o.slide),m=side();if(t==='thorns'){put(t,a.x+m*.62,a.z,0);line(a.x-m*.62,a.x-m*.62,3,a.z-.6,h0,f0)}else put(t,a.x*.5,a.z,0);rest=1}
        else if(k==='treat'){const m=side();put(some(o.treats),a.x+m*.6,a.z,h0);if(o.gates&&++gates%2)put(o.gates,0,a.z+.4,0)}
        else line(a.x,b.zig?a.x:b.x,3,a.z-.3,h0,f0);
      }); return sorted()},
    sky(){                       // rings and lines of fruit in the air, storm clouds and herons to steer round. h is the height
      let z=5,flower=false; const ring=(x,h,z)=>{for(let i=0;i<6;i++)put('banana',x+Math.cos(i*Math.PI/3)*.5,z,h+Math.sin(i*Math.PI/3)*.6)};
      while(z<END-7){const x=side()*(.3+rnd()*.6),h=1.1+rnd()*1.7,k=some(['ring','line','storm','heron','storm']);
        if(k==='ring'){ring(x,h,z);z+=2.6}else if(k==='line'){const q=side();for(let i=0;i<7;i++)put('banana',Math.sin(i*.5)*q*.9,z+i*.55,h+Math.cos(i*.5)*.6);z+=5}
        else{put(k,x,z,h);put(some(['guava','laddoo']),-x,z,3.6-h);z+=3}
        if(!flower&&z>END*.55){flower=true;put('lotus',0,z,2);put('goldmango',.6,z+4,1.4);z+=6}}
      return sorted()},
    light(){
      const storm=leg.places[1].at,stop=END-12; let z=5,last='',was='',flower=false;
      while(z<stop){const late=z>storm;let k;do k=some(late?['bolts','bolt','ball','arch','fruit','bolts']:['ball','arch','fruit','ball','wave','treat']);while(k===last);last=k;const m=side();
        if(!flower&&z>END*.45){flower=true;put('lotus',m,z);line(m,-m*.3,4,z+.7);z+=4;put('goldmango',0,z+.5);z+=3;continue}
        if(k==='arch'&&was==='ball')z+=1; was=k;
        if(k==='ball'){put('fireball',m*.55,z+1,0);line(-m*.7,-m*.7,5,z-.6)}
        else if(k==='arch'){line(0,0,3,z-1.6);put('arch',0,z+1,0);for(let i=0;i<4;i++)put('banana',0,z+.5+i*.4,.45)}
        else if(k==='bolts'){put('bolt',m*.95,z,0);put('bolt',0,z+.1,0);line(-m,-m,4,z-1);put('bolt',-m*.95,z+2.6,0);line(m*.4,m*.8,3,z+2)}
        else if(k==='bolt'){put('bolt',m*.5,z+.6,0);put(some(['guava','laddoo']),-m*.7,z+.6)}
        else if(k==='wave'){line(m*.9,-m*.9,7,z-.5);z+=1}
        else if(k==='treat'){put(some(['guava','laddoo']),m*.8,z);line(-m*.6,-m*.6,3,z-.4)}
        else line(m*.8,-m*.2,5,z-.5);
        z+=k==='bolts'?5.4:3.7}
      line(0,0,6,END-10.5); put('elephant',0,END-3.6,0); return sorted()},
  };
}
const HOLES=8, SPOTS=15, RING=2.4, DEEP={ledge:1.9,wave:1.24,columns:1.3,reef:1.1,sea:1,beach:1.08};      // how far below his feet the sea lies (1: level with them)
const OCEAN={ledge:['ledge','seatop'],wave:['seatop'],columns:['stone','seatop'],reef:['reefsand','seatop'],sea:['seatop'],beach:['beachsand','seatop'],mouth:['mouthview']};
const PAINT={
ledge:`
float rim(float z){return 1.98+.20*sin(z*2.3)+.13*sin(z*5.1+1.);}
bool solid(vec2 p){if(abs(p.x)>rim(p.y)+(p.x>0.?.07*sin(p.y*3.7):0.)||p.y>uEnd+.18+.13*sin(p.x*2.7)+.07*sin(p.x*6.+1.))return false;return !gone(vec2(p.x,p.y+.07*sin(p.x*3.3)+.04*sin(p.x*7.7)));}
vec3 paint(float X,float s,float d){
  float B=uBase-uHz,y=s*B,z=d+uDist,x=X/s; bool hit=false; float t=0.; vec2 p=vec2(x,z);
  if(abs(x)<3.6){ if(solid(p))hit=true; else{ float a=0.; for(int k=1;k<6;k++){t=float(k)*.34;float s2=y/(B+t*uLane);p=vec2(X/s2,1./s2-1.+uDist);if(solid(p)){hit=true;for(int n=0;n<4;n++){float m=(a+t)*.5,s3=y/(B+m*uLane);if(solid(vec2(X/s3,1./s3-1.+uDist)))t=m;else a=m;}break;}a=t;} } }
  if(!hit){float k=uDeep/s;return sea(vec2(X*k,k-1.+uDist),k-1.);}
  if(t<.001){vec3 c=texture2D(iChannel0,vec2(fold(x*.5+.5),-z/2.11)).rgb;float e=rim(z)-abs(x);c*=.80+.20*smoothstep(0.,.45,e);c+=.05*smoothstep(.16,.02,abs(e-.10));return c*1.04;}
  float s2=y/(B+t*uLane);vec3 c=texture2D(iChannel0,vec2(fold(X/s2*.5+.5),t*.42+floor(uDist))).rgb;return c*mix(vec3(.74,.62,.66),vec3(.40,.34,.46),clamp(t/1.7,0.,1.));
}`,
sea:`
vec3 paint(float X,float s,float d){
  float z=d+uDist;vec3 c=sea(vec2(X/s,z),d);vec2 p=vec2(X/s,z)*uWorld;
  float f=noise(p*vec2(1.6,4.)+uTime*.12)-.5+.5*(noise(p*vec2(5.,13.)-uTime*.2)-.5);c=mix(c,vec3(.93,.98,1.),.34*smoothstep(.11,.01,abs(f-.16))*exp(-d*.20));return c;
}`,
wave:`
vec3 paint(float X,float s,float d){
  float k=uDeep/s,z=d+uDist,x=X/s,a=abs(x),near=exp(-d*.22);
  if(a>3.4)return sea(vec2(X*k,k-1.+uDist),k-1.);
  float u=noise(vec2(x*2.6+.35*sin(z*1.1),z*.62-uTime*.35)),v=noise(vec2(x*7.5+sin(z*.6),z*1.3-uTime*.8)),w=sin(z*2.4-uTime*1.5+x*.5);
  vec3 c=mix(vec3(.07,.62,.80),vec3(.27,.86,.94),smoothstep(.22,.80,u)); c=mix(c,vec3(.70,.97,1.),.42*smoothstep(.60,.88,v)); c+=vec3(.05,.06,.05)*w;
  c=mix(c,vec3(.05,.50,.76),.62*smoothstep(1.05,1.62,a));                                 // the road of water is hollow: darker towards its edges
  float slope=smoothstep(1.92,2.45,a); vec3 o=sea(vec2(X*k,k-1.+uDist),k-1.); c=mix(c,vec3(.04,.42,.70),smoothstep(1.78,1.95,a)); c=mix(c,o,slope);
  float e=a-1.80-.10*sin(z*3.1+x*.4)-.05*sin(z*8.3), n=noise(vec2(a*8.+(x>0.?9.:0.),z*9.-uTime*.6)), foam=smoothstep(.34,.12,abs(e)+(.55-n)*.42);
  float drip=smoothstep(.62,.80,noise(vec2(z*7.+(x>0.?31.:0.),a*1.6+uTime*.9)))*smoothstep(1.80,1.95,a)*(1.-slope)*.7;
  c=mix(c,vec3(.93,.98,1.)-(.10*(1.-n)),max(foam,drip)); return c;
}`,
columns:`
const float RX=.56, RZ=.262;                      // size of one stone: across and along
vec4 cell(vec2 p){p/=vec2(RX,RZ);const vec2 r=vec2(3.,1.7320508),h=vec2(1.5,.8660254);vec2 a=mod(p,r)-h,b=mod(p-h,r)-h,g=dot(a,a)<dot(b,b)?a:b;return vec4(g,floor((p-g)/h+.5));}      // place inside the stone, and the number of the stone
bool close=false;                                 // is there a gap anywhere along this line of sight
float low(vec2 n){                                // how far below his feet this stone ends; 9 means there is no stone
  vec2 c=n*vec2(1.5*RX,.8660254*RZ); float r=hash(n+17.),a=abs(c.x+.12*sin(c.y*.9)); if(close&&gone(c)||c.y>uEnd+.35)return 9.;
  if(a<1.62)return r*r*.13; if(a<2.7&&r>.42)return .16+.75*fract(r*7.3); return 9.;
}
vec3 paint(float X,float s,float d){
  float B=uBase-uHz,y=s*B,x=X/s; vec4 q; float t=0.,a=0.,h=9.; bool hit=false,top=false;
  { float za=d+uDist-.5,zb=(B+1.1*uLane)/y-1.+uDist+.5; for(int i=0;i<HOLES;i++){vec4 g=uI[i];if(g.y<=g.x)break;if(zb>g.z&&za<g.w)close=true;} }
  if(abs(x)<3.9)for(int k=0;k<8;k++){ t=k<4?float(k)*.045:.135+float(k-3)*.24; float s2=y/(B+t*uLane); q=cell(vec2(X/s2,1./s2-1.+uDist)); h=low(q.zw);
    if(h<=t){ float s3=y/(B+h*uLane); vec4 g=cell(vec2(X/s3,1./s3-1.+uDist)); if(distance(g.zw,q.zw)<.5){q=g;t=h;top=true;} else for(int n=0;n<3;n++){float m=(a+t)*.5,s4=y/(B+m*uLane);vec4 o=cell(vec2(X/s4,1./s4-1.+uDist));if(low(o.zw)<=m){t=m;q=o;}else a=m;} hit=true;break; } a=t; }
  if(!hit){ float k=uDeep/s; vec2 p=vec2(X*k,k-1.+uDist); vec3 c=sea(p,k-1.); float n=noise(p*vec2(2.2,5.)-uTime*.3)*.6+noise(p*vec2(6.,14.)+uTime*.4)*.4; return mix(c,vec3(.93,.98,1.),.8*smoothstep(3.6,1.2,abs(p.x))*smoothstep(.50,.72,n)); }
  float s2=y/(B+t*uLane),z=1./s2-1.+uDist,r=hash(q.zw+17.); x=X/s2;
  float e=max(abs(q.y),abs(q.x)*.8660254+abs(q.y)*.5)/.8660254;
  if(top){ vec3 c=texture2D(iChannel0,vec2(x*.55+r*.5,-z*1.05+r)).rgb*(.80+.30*r)*vec3(1.,1.,1.03); c+=vec3(.16,.17,.18)*smoothstep(.80,.88,e)*(1.-smoothstep(.93,.97,e))*(q.y>-.2?1.:.55); c*=1.-.75*smoothstep(.955,1.,e); c*=1.-.35*smoothstep(.1,.9,h); return c; }
  vec3 c=texture2D(iChannel0,vec2(x*.55+r,t*.35+r)).rgb*mix(vec3(.62,.62,.68),vec3(.30,.34,.42),clamp(t/1.1,0.,1.))*(q.x<0.?1.10:.92); c=mix(c,vec3(.30,.44,.24),.45*smoothstep(.75,1.05,t)); return c;
}`,
reef:`
vec3 paint(float X,float s,float d){
  float z=d+uDist,x=X/s,k=uDeep/s; float w=1.95+.22*sin(z*1.7+x*.3)+.10*sin(z*4.3)+.06*sin(uTime*1.3+z), end=uEnd+1.2-z-.12*sin(x*2.), e=min(w-abs(x),end*2.4);
  vec3 o=sea(vec2(X*k,k-1.+uDist),k-1.); vec3 c=mix(vec3(.42,.86,.82),o,smoothstep(.0,-1.5,e));
  float net=noise(vec2(x*3.,z*8.)+uTime*.25); c+=.10*smoothstep(.12,.0,abs(net-.5))*smoothstep(-1.6,-.1,e);
  vec3 g=(texture2D(iChannel0,vec2(fold(x/1.13+.1),-z/1.056)).rgb*.5+texture2D(iChannel0,vec2(fold(x/1.52+.55),-z/1.37+.41)).rgb*.5-.80)*1.15+.83; g=mix(g,g*vec3(.80,.74,.76),smoothstep(.42,.05,e)); c=mix(c,g,smoothstep(-.02,.05,e));
  c=mix(c,vec3(.96,.99,1.),.85*smoothstep(.10,.02,abs(e+.05+.05*noise(vec2(x*9.,z*14.+uTime)))));return c;
}`,
beach:`
vec3 paint(float X,float s,float d){
  float z=d+uDist,x=X/s,k=uDeep/s; float turn=smoothstep(uTurn-4.2,uTurn-.4,z), tide=.09*sin(uTime*.9), shore=x+1.62+.24*sin(z*1.1)+.10*sin(z*2.9)+tide+turn*turn*18.;      // the sea is on the left until the palace road begins
  vec3 o=sea(vec2(X*k,k-1.+uDist),k-1.); vec3 c=mix(vec3(.46,.86,.82),o,smoothstep(0.,-1.6,shore));
  vec3 g=texture2D(iChannel0,vec2(fold(x/1.64+.2),-z/1.85)).rgb; g=mix(g,g*vec3(.80,.74,.68),smoothstep(.75,.15,shore)); c=mix(c,g,smoothstep(-.02,.06,shore));
  c=mix(c,vec3(.97,1.,1.),.9*smoothstep(.13,.03,abs(shore+.02+.09*noise(vec2(z*9.,x*3.+uTime*.6))))); float l2=shore+.62+.12*sin(z*1.9+uTime*.7); c=mix(c,vec3(.93,.99,1.),.55*smoothstep(.07,.01,abs(l2+.07*noise(vec2(z*11.,uTime)))));
  float land=smoothstep(3.3,3.7,x+.25*sin(z*1.3)); c=mix(c,mix(vec3(.38,.60,.20),vec3(.56,.74,.28),noise(vec2(x*2.,z*4.))),land);
  if(z>uTurn){                                   // rose-coloured stones, a low wall and lawns
    float a=abs(x),row=z*2.6,i=floor(row),u=x/.78+.5*mod(i,2.),j=floor(u),fx=fract(u),fz=fract(row),r=hash(vec2(i,j)); vec3 p=mix(vec3(.80,.60,.55),vec3(.93,.76,.68),r*.8+.2*noise(vec2(x*5.,z*14.)));
    float gap=min(min(fx,1.-fx)*.78/(.022+.012*d),min(fz,1.-fz)/(.055+.02*d)); p*=.72+.28*smoothstep(0.,1.,gap); p*=1.-.10*smoothstep(.5,2.3,a);
    vec3 l=mix(vec3(.36,.62,.20),vec3(.58,.78,.30),noise(vec2(x*2.3,z*5.))*.7+.3*noise(vec2(x*9.,z*20.))); vec3 b=vec3(.86,.63,.56)*(.86+.14*step(.5,fract(z*1.3)));
    l=mix(c,l,smoothstep(.0,.25,z-uTurn-.7*noise(vec2(x*1.9,4.)))); c=mix(l,b,smoothstep(2.72,2.68,a)); c=mix(c,b*.72,smoothstep(2.46,2.42,a)); c=mix(c,p,smoothstep(2.40,2.36,a));
  }
  return c;
}`,
mouth:`
#define EYE ((uBase-uHz)/uLane)
#define CY (EYE-1.88)
#define R max(2.75,CY+.35)
vec3 flesh(float h){return mix(vec3(.40,.095,.15),vec3(.80,.35,.40),smoothstep(0.,1.,h));}       // h: 0 deep in a fold, 1 on top of it
vec4 paintAll(float X,float Y){
  float s0=1./(1.+uFar), rr=R, q=rr*rr-CY*CY, s=(-Y*CY+sqrt(Y*Y*CY*CY+q*(X*X+Y*Y)))/q, d=1./s-1.; vec3 c;
  float tall=RING*.93*(1.-uShut*.62), mid=CY+RING-tall; vec2 P=vec2(X,Y)/s0, e=vec2(P.x/RING,(P.y-mid)/tall); float o=length(e);
  if(d<uFar){ vec2 n=vec2(X/s,Y/s-CY); float th=atan(n.x,-n.y),z=d+uDist,a=z*.74+.13*sin(th*2.+z*.21)+.05*sin(th*5.+z*.4),h=abs(sin(a*3.14159)); c=flesh(pow(h,.62)); c+=vec3(.13,.09,.09)*smoothstep(.86,1.,h)*(.5+.5*cos(th*1.5)); c*=(.66+.50*exp(-(uFar-d)*.42))*(.86-.14*n.y/rr*-1.); }
  else{ float th=atan(e.x,-e.y),h=.5+.5*sin(o*7.5+.35*sin(th*4.)); c=flesh(.40+.42*h)*mix(1.16,.70,smoothstep(1.,1.75,o)); }
  if(o<1.12){ float r=RING*s0,v=max(r*1.08,.86); vec2 uv=vec2(X/v*.5+.5,(Y-(CY+RING)*s0+r-.10*r)/v*.5+.5); c=mix(texture2D(iChannel0,clamp(uv,.004,.996)).rgb,c,smoothstep(1.02,1.12,o)); }
  else c+=vec3(.20,.13,.11)*exp(-(o-1.1)*4.);
  s=Y/EYE; if(s>s0*.985){ d=1./s-1.; float z=d+uDist,x=X/s,tip=clamp((uFar-d)/.8,0.,1.),w=1.66*sqrt(max(0.,1.-(1.-tip)*(1.-tip)))+.05*sin(z*2.1),a=abs(x);
    c*=.42+.58*smoothstep(w-.05,w+.42,a);                                      // its shadow
    if(a<w){ float f=a/w; vec3 t=mix(vec3(.93,.52,.57),vec3(.80,.36,.43),smoothstep(.15,.85,f)); t=mix(t,vec3(.55,.18,.25),smoothstep(.84,1.,f));
      t+=vec3(.10,.08,.08)*smoothstep(.34,.0,abs(a-.46))*(.6+.4*sin(z*1.7+x)); t=mix(t,vec3(.66,.25,.32),.75*smoothstep(.13,.0,a)*(.8+.2*sin(z*3.))); t+=vec3(.10,.08,.08)*smoothstep(.07,.0,abs(a-.17));
      t+=(noise(vec2(x*7.,z*15.))-.5)*.055*exp(-d*.4)+(noise(vec2(x*19.,z*42.))-.5)*.05*exp(-d*.9); t*=.95+.05*sin(z*3.7+cos(x*1.6)); t+=vec3(.16,.12,.11)*exp(-(uFar-d)*1.2);
      c=mix(c,t,smoothstep(0.,.02+.012/s,w-a)); } }
  return vec4(c,1.);
}`};
const GROUND3=kind=>`precision highp float;
varying vec2 fragCoord; uniform sampler2D iChannel0,iChannel1,iChannel2,iChannel3;
uniform float uH,uW,uHz,uBase,uLane,uDist,uTime,uEnd,uTurn,uShut,uFar,uWorld,uDeep,uGlow,uFire; uniform vec3 uHaze; uniform vec4 uPool,uI[HOLES];
float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fold(float x){return 1.-abs(mod(x,2.)-1.);}                                       // 0 to 1 and back, so a picture is mirrored instead of cut
vec3 sea(vec2 p,float d){
  vec2 q=p*uWorld; vec3 a=texture2D(SEA,vec2(q.x*.127+uTime*.004,-q.y*.388+uTime*.020)).rgb, b=texture2D(SEA,vec2(.37-q.x*.083,-q.y*.27-uTime*.026)).rgb;
  vec3 c=mix(a,b,.42); c=(c-.42)*1.18+.42; c+=vec3(.06,.10,.10)*smoothstep(.55,.95,sin(q.x*3.1+q.y*7.+uTime*1.3)*sin(q.x*1.7-q.y*11.-uTime))*exp(-d*.35);
  return mix(c,vec3(.30,.66,.78),.55*(1.-exp(-d*.10)));
}
bool gone(vec2 c){for(int i=0;i<HOLES;i++){vec4 q=uI[i];if(q.y<=q.x)break;if(c.x>q.x&&c.x<q.y&&c.y>q.z&&c.y<q.w)return true;}return false;}      // a gap in the ground: x from, x to, z from, z to
${PAINT[kind]}
void main(){
  float y=uH-fragCoord.y, B=uBase-uHz, X=(fragCoord.x-uW*.5-2.)/uLane;
  ${WHOLE[kind]?'gl_FragColor=paintAll(X,(y-uHz)/uLane);':`if(y<=uHz+.5)discard; float s=(y-uHz)/B,d=1./s-1.; vec3 c=paint(X,s,d); gl_FragColor=vec4(mix(c,uHaze,.80*(1.-exp(-d*.060))),1.);`}
}`.replace(/HOLES/g,HOLES).replace(/SPOTS/g,SPOTS).replace(/SEA/g,OCEAN[kind].indexOf('seatop')===1?'iChannel1':'iChannel0').replace(/RING/g,RING.toFixed(2));
Object.assign(WIDE,{cols0:4.6,cols1:4.7,pillar:1.55,palm0:4.6,palm1:4.6,oillamp:1.05,island:3.4,curl:3.9,hump:9,dolphin0:2.7,dolphin1:2.7,coral0:2,coral1:2,coral2:2,coralbit:1.25,chunk0:1.25,chunk1:1.35,chunk2:1.1,boulder2:1.15,tuft0:1.15,tuft1:1.25,coconuts:1,foam0:1.15,foam1:1.15,foam2:1.15,pearl:.5,starfish:.6,roll:3.5,splash:2.6,wash:2,foamring:2.4,bub:1.05,orb:1.05,shard:.42,driftwood:2.5});
Object.assign(ALIAS,{coralbit:'coral2',boulder2:'chunk0',shard:'chunk2',driftwood:'log',oillamp:'lamp'});
Object.assign(FRUIT,{pearl:10,starfish:20,orb:100}); Object.assign(FOUND,{orb:'The gift of growing and shrinking!'});
Object.assign(HIT,{curl:2.4,dolphin0:.62,dolphin1:1.5,pillar:.55,coralbit:.5,chunk0:.72,chunk1:.72,chunk2:.72,boulder2:.48,coconuts:.45,roll:2.4,bub:.42,driftwood:1.15});
Object.assign(OVERHEAD,{dolphin1:1}); Object.assign(TOOTALL,{dolphin0:1,pillar:1,bub:1}); Object.assign(ROLL,{chunk0:1.5,chunk1:1.5,chunk2:1.5,roll:.9,bub:.5});
const SUNNY={pillar:0xffd9a0,boulder2:0xffdcb4};      // stone in his way is warmer than the stone around it, so it stands out
const ROCK={chunk0:1,chunk1:1,chunk2:1}, NEED=[1,1.15,1.75,2.55];        // floating rocks, and how big each kind is
const TRAILS={};      // name -> the function that writes the trails of one mission
TRAILS.ocean=function({T,put,line,arc,sorted,side,some,rnd,END},leg){
  const hole=(z,len,x0=-9,x1=9)=>(leg.holes??=[]).push([x0,x1,z,z+len]), gap=(z,len=.95)=>{hole(z,len);arc(0,z+len/2,'pearl')};
  const mix=(list,z,stop,step,play)=>{let last='',i=0;while(z<stop){let k;do k=some(list);while(k===last);last=k;z+=(play(k,z,i++)||0)+step}};      // never the same thing twice in a row
  return{
    ledge(){line(0,0,5,4);put('boulder2',0,10,0);arc(0,10,'pearl',.5);line(-.8,.5,5,12.4);gap(17.4);put('boulder2',-.75,22,0);line(.8,.8,5,20.6);gap(26.4);line(-.8,-.8,3,28.8);put('lotus',-.8,31);put('boulder2',.7,34,0);line(-.6,0,4,33);arc(0,END-1.9,'pearl');return sorted()},
    leap(){const ring=(x,h,z)=>{for(let i=0;i<6;i++)put('pearl',x+Math.cos(i*Math.PI/3)*.5,z,h+Math.sin(i*Math.PI/3)*.6)};
      for(let i=0;i<6;i++)put('pearl',0,2.5+i*.6,1.9+Math.sin(i*.6)*.4); ring(.5,2.2,9);put('heron',-.5,13,1.7);put('starfish',.7,13,2.3);ring(-.6,1.6,17);for(let i=0;i<7;i++)put('pearl',Math.sin(i*.5)*.8,20+i*.55,2.6-Math.cos(i*.5)*.7);put('heron',.6,26.5,2.4);put('starfish',-.7,26.5,1.4);put('lotus',0,30,2.2);ring(.4,2,33.5);return sorted()},
    wave(){let flower=false,mango=false;line(0,0,5,4);
      mix(['curl','blue','purple','curl','blue','purple','line','star'],8,END-6,3.9,(k,z)=>{const m=side();
        if(!flower&&z>END*.38){flower=true;put('lotus',m*.7,z);line(m*.7,-m*.4,4,z+.8);return .4} if(!mango&&z>END*.62){mango=true;put('goldmango',0,z);line(0,m*.8,5,z+1.4);return 1}
        if(k==='curl'){put('curl',0,z,0);arc(0,z,'pearl',.5)} else if(k==='blue'){put('dolphin0',m*.75,z,0);line(-m*.8,-m*.8,4,z-1.1)} else if(k==='purple'){put('dolphin1',0,z,0);for(let i=0;i<4;i++)put('pearl',0,z-.7+i*.45,.45);return .3}
        else if(k==='line'){line(m*.95,-m*.95,7,z-1.4);return .6} else{put('starfish',m*.9,z);line(-m*.7,-m*.7,3,z-.4)}});return sorted()},
    columns(){let flower=false,mango=false;line(0,0,5,4);
      mix(['gap','pillar','way','gap','two','way','star'],8.5,END-6,3.7,(k,z)=>{const m=side();
        if(!flower&&z>END*.45){flower=true;put('lotus',-m*.6,z);line(-m*.6,m*.3,4,z+.8);return .4} if(!mango&&z>END*.72){mango=true;put('goldmango',0,z);line(0,-m*.8,5,z+1.4);return 1}
        if(k==='gap'){gap(z,1);return .4} if(k==='pillar'){put('pillar',m*.45,z,0);line(-m*.85,-m*.85,4,z-1.1)} else if(k==='two'){put('pillar',m*1.05,z,0);put('pillar',-m*.12,z+.05,0);line(-m*1.1,-m*1.1,4,z-1.1);return .5}
        else if(k==='way'){const c=m*.62;hole(z,2.5,-9,c-.78);hole(z,2.5,c+.78,9);line(0,c,3,z-1.7);line(c,c,5,z+.1);return 1.9} else{put('starfish',m*.9,z);line(-m*.6,-m*.6,3,z-.4)}});return sorted()},
    reef(){const slow=leg.places[1].at;line(0,0,4,4);put('coralbit',0,9,0);arc(0,9,'pearl',.5);put('coralbit',.75,13,0);line(-.7,-.7,4,11.8);put('starfish',-.4,16);put('coralbit',-.75,19,0);line(.7,.7,4,17.8);put('coralbit',0,23.5,0);arc(0,23.5,'pearl',.5);line(.8,-.4,5,slow-1);put('orb',0,END-5,.9);return sorted()},
    sea(){                       // rocks in three sizes; between them there is time to grow
      const wave=(z,need,n)=>{for(let i=0;i<n;i++){const m=side(),k=some(['chunk0','chunk1','chunk2']);T.push({t:k,x:m*(.25+rnd()*.7),z:z+i*2.5+ROLL[k]*FAR/(leg.places[0].speed+ROLL[k]),h:0,need});if(i%2)line(-m*.8,-m*.8,3,z+i*2.5-.5)}};
      line(0,0,5,3.5);wave(12,1,5);line(-.6,.6,6,26.5);wave(34,2,5);line(.6,-.6,6,48);wave(55.500,3,5);return sorted()},
    mouth(){line(0,0,4,3.5);
      mix(['roll','bub','two','roll','line','bub'],7,END-9,3.5,(k,z)=>{const m=side();if(k==='roll'){put('roll',0,z,0);arc(0,z,'pearl',.3)}else if(k==='bub'){put('bub',m*.5,z,0);line(-m*.75,-m*.75,4,z-1)}else if(k==='two'){put('bub',m*.95,z,0);put('bub',-m*.2,z+.1,0);line(-m*1.1,-m*1.1,3,z-.6);return .4}else line(m*.8,-m*.8,6,z-1.2)});line(0,0,6,END-6.500);return sorted()},
    beach(){const road=leg.places[1].at;line(.2,.2,5,4);put('driftwood',.3,10,0);arc(.3,10,'pearl',.5);put('coconuts',.9,14,0);line(-.4,-.4,4,13);put('starfish',.2,17.5);put('coconuts',-.3,21,0);line(.9,.9,4,20);put('driftwood',.2,25.500,0);arc(.2,25.500,'pearl',.5);line(.6,0,4,28);
      put('lotus',0,road+3);line(-.9,-.9,5,road+6);put('coconuts',.5,road+8,0);line(.9,.9,5,road+11);line(0,0,8,END-6.500);return sorted()},
  };
};
const BAY=3.3;                                     // from one pair of columns to the next
Object.assign(OCEAN,{hall:['carpet'],bough:['bark'],pond:['lilac']}); Object.assign(DEEP,{bough:3.4,pond:1.065});
const SPOTTED={pond:1};                            // grounds made of single stones
Object.assign(PAINT,{
hall:`
vec3 paint(float X,float s,float d){
  float z=d+uDist,x=X/s,a=abs(x); vec3 c;
  if(d>uFar)return vec3(.19,.15,.23);                                                       // the wall with the far door
  if(a<1.93){ c=texture2D(iChannel0,vec2(x/3.86+.5,-z/2.56)).rgb*1.42+vec3(.0,.012,.04); c*=1.-.20*smoothstep(1.,1.93,a); }
  else{ vec2 q=vec2((a-1.93)/.86,z/.50); q.x+=.5*mod(floor(q.y),2.); vec2 i=floor(q),f=fract(q); float r=hash(i+(x>0.?7.:0.));
    c=mix(vec3(.30,.18,.25),vec3(.42,.27,.33),r*.8+.2*noise(vec2(x*6.,z*14.))); float w=.02+.012*d,g=min(min(f.x,1.-f.x)*.86/w,min(f.y,1.-f.y)*1.1/w); c*=.60+.40*smoothstep(0.,1.,g); c*=.66+.34*smoothstep(1.93,2.2,a); }
  float b=(fract(z/BAY_)-.5)*BAY_; vec2 g=vec2((a-2.45)/1.25,b/.66),h=vec2((a-2.36)/.26,(b+.42)/.40);      // a small lamp in the middle of every bay: its light on the floor, and its reflection in the polished stone
  c+=vec3(.86,.42,.13)*exp(-dot(g,g))*.62; if(a>1.93)c+=vec3(1.,.66,.28)*exp(-dot(h,h))*.55;
  c+=vec3(.10,.18,.34)*exp(-x*x*.8)*smoothstep(1.,uFar,d)*.9;                                 // moonlight from the door
  if(uGlow>0.){ vec2 p=(vec2(x,d)-uPool.xy)/max(uPool.zw,vec2(.01)); float q=dot(p,p); c+=(vec3(1.,.70,.28)*.52+c*.8)*smoothstep(1.,.45,q)*uGlow+vec3(1.,.82,.42)*.42*smoothstep(.10,.0,abs(sqrt(q)-.95))*uGlow; }      // the light of a guard who looks
  return c;
}`.replace(/BAY_/g,BAY.toFixed(2)),
bough:`
const float BH=1.35;                                                                        // the branch is an oval: this deep, and about two and a half to each side
float half_(float z){return 2.44+.20*sin(z*1.1)+.10*sin(z*2.7+1.3)+.05*sin(z*6.1);}
float way(float z){return 2.3*sin(z*.52)+.8*sin(z*1.13+1.);}                                  // the garden path far below
vec3 below(float X,float s){
  float k=uDeep/s,d=k-1.; vec2 p=vec2(X*k,d+uDist)/2.7; float n=noise(p*vec2(.6,1.4)),m=noise(p*vec2(5.,11.)); vec3 c=mix(vec3(.08,.25,.27),vec3(.17,.42,.33),n*.65+m*.35);
  float w=abs(p.x-way(p.y)); c=mix(c,vec3(.52,.56,.66)*(.78+.30*noise(p*vec2(2.6,6.5))),smoothstep(.50,.44,w));
  float j=floor(p.y/1.2),lz=(j+.5)*1.2; vec2 g=vec2(p.x-way(lz)-(mod(j,2.)<.5?-.62:.62),(p.y-lz)*2.2); float r=dot(g,g); c+=vec3(1.,.66,.26)*(1.2*exp(-r*70.)+.42*exp(-r*3.2));
  for(int i=0;i<2;i++){ vec2 cs=i==0?vec2(3.4,1.6):vec2(5.,2.3),o=i==0?vec2(0.):vec2(2.1,1.1),id=floor((p+o)/cs); float h1=hash(id+float(i)*17.),h2=hash(id+9.+float(i)*5.); vec2 q=(id+.5+(vec2(h1,h2)-.5)*.36)*cs-o;
    float R=(i==0?1.1:1.6)*(.8+.4*h2); if(abs(q.x-way(q.y))<R+.35)continue; vec2 e=vec2(p.x-q.x,(p.y-q.y)*2.2)/R; float rr=length(e)+.30*(noise(e*3.2+id)-.5)+.16*(noise(e*8.+id*2.)-.5);
    if(rr<1.){ float f=noise(e*5.+id*3.)*.6+noise(e*13.+id)*.4; vec3 t=mix(vec3(.05,.19,.21),vec3(.27,.55,.42),clamp(.46+.42*e.y+.18*e.x+1.1*(f-.5),0.,1.)); t+=vec3(.10,.16,.16)*smoothstep(.62,.80,f)*(.5+e.y*.5); c=mix(c,t,smoothstep(1.,.93,rr)); }
    else c*=1.-.35*smoothstep(1.35,1.,rr); }
  return mix(c,uHaze,.85*(1.-exp(-d*.030)));
}
vec3 paint(float X,float s,float d){
  float E=(uBase-uHz)/uLane,Y=s*E,z=d+uDist,A=2.5,t=0.,H=E+BH,b=Y*H/(BH*BH),cc=H*H/(BH*BH)-1.; bool hit=false,front=false;
  for(int k=0;k<3;k++){ A=half_(z); float a=X*X/(A*A)+Y*Y/(BH*BH),q=b*b-a*cc; hit=q>=0.; if(!hit)break; t=(b-sqrt(q))/a; z=t-1.+uDist; }
  for(int i=0;i<HOLES;i++){ vec4 q=uI[i]; if(q.y<=q.x)break; if(hit&&!front&&z>q.z&&z<q.w+.2)hit=false; }
  for(int i=0;i<HOLES;i++){ vec4 q=uI[i]; if(q.y<=q.x)break; float zc=q.w+.2,tc=1.+zc-uDist,L=.44,AA=half_(zc); if(tc<.4)continue;      // the round front end of the next branch
    float a=X*X/(AA*AA)+Y*Y/(BH*BH)+1./(L*L),b2=b+tc/(L*L),D=b2*b2-a*(cc+tc*tc/(L*L)); if(D>0.){ float t2=(b2-sqrt(D))/a; if(t2>.3&&t2<tc&&(!hit||t2<t)){hit=true;front=true;t=t2;z=t2-1.+uDist;A=AA;} } }
  if(!hit)return below(X,s);
  float x=X*t,h=Y*t; vec2 n=normalize(vec2(x/(A*A),(h-H)/(BH*BH))); float th=atan(x/A,(H-h)/BH),up=-n.y;
  vec3 c=texture2D(iChannel0,front?vec2(fold(x/2.9+.5),h*.24+.2*x*x*.2):vec2(fold(th*.78+.5),-z/2.05)).rgb; c=c*1.32*max(.26,.42+.64*up+.20*n.x);
  c+=vec3(.15,.20,.28)*exp(-pow((x-.25)/.62,2.))*(.55+.45*noise(vec2(x*2.6,z*1.7)))*(front?.2:1.);
  if(front){float r=length(vec2(x/A,(h-H)/BH)); c*=.86+.14*sin(r*22.+3.*noise(vec2(x*2.,h*2.))); c=c*vec3(.92,.86,.90)+vec3(.09,.13,.20)*smoothstep(.55,1.,up);}
  return c;
}`,
pond:`
float shape(vec2 e,float k){float a=atan(e.y,e.x)+k;return dot(e,e)+(.5+.5*sin(a*3.))*.10+(.5+.5*sin(a*5.+1.))*.05;}
vec3 paint(float X,float s,float d){
  float z=d+uDist,x=X/s,B=uBase-uHz,y=s*B,f=1.-exp(-d*.17),w1=noise(vec2(x*.75+sin(z*.7)*.6,z*5.2-uTime*.30)),w2=noise(vec2(x*1.1+sin(z*2.)*.4+uTime*.10,z*15.+uTime*.5)),w3=noise(vec2(x*2.2-uTime*.12,z*34.-uTime*.9));
  vec3 c=mix(vec3(.10,.44,.47),vec3(.40,.68,.66),smoothstep(0.,.55,f)); c=mix(c,vec3(1.,.86,.72),smoothstep(.35,1.,f));
  c=mix(c,vec3(1.,.80,.77),.42*smoothstep(.50,.78,w1)*(.35+.65*f)); c+=vec3(.16,.17,.15)*smoothstep(.60,.86,w2*.65+w3*.35)*exp(-d*.22); c-=vec3(.05,.07,.06)*smoothstep(.45,.15,w2)*exp(-d*.25);
  float dm=(B+.255*uLane)/y-1.,xa=min(X/s,X/s*(1.+dm)/(1.+d)),xb=max(X/s,X/s*(1.+dm)/(1.+d));      // where this line of sight is between the top of the stones and the water
  for(int i=0;i<SPOTS;i++){ vec4 q=uI[i]; if(q.z<=0.)break; if(dm<q.y-1.38*q.w||d>q.y+1.38*q.w||xb<q.x-1.38*q.z||xa>q.x+1.38*q.z)continue; float key=floor(q.x*20.+.5);
    for(int k=0;k<4;k++){ float t=float(k)*.085,s2=y/(B+t*uLane),d2=1./s2-1.; vec2 e=vec2((X/s2-q.x)/q.z,(d2-q.y)/q.w); if(dot(e,e)>1.9)continue; float r=shape(e,key);
      if(r<1.){ if(k==0){ vec3 g=texture2D(iChannel0,vec2(fold(X/s2*.45+key*.13),fold((d2+uDist)*1.32+key*.31))).rgb*1.06; g+=vec3(.12,.09,.06)*smoothstep(.70,1.,r); g*=1.+.10*e.y; return g; }
        float lo=t-.085,hi=t; for(int n=0;n<3;n++){float m=(lo+hi)*.5,s3=y/(B+m*uLane);vec2 g=vec2((X/s3-q.x)/q.z,(1./s3-1.-q.y)/q.w);if(shape(g,key)<1.)hi=m;else lo=m;} s2=y/(B+hi*uLane);
        vec3 g=texture2D(iChannel0,vec2(fold(X/s2*.45+key*.13),fold(hi*1.5+key*.31))).rgb*mix(vec3(.80,.74,.82),vec3(.52,.50,.62),hi/.255); return mix(g,vec3(.40,.60,.62),.35*smoothstep(.17,.255,hi)); }
      if(k==3){ c+=vec3(.16,.16,.15)*smoothstep(1.55,1.02,r)*(.5+.5*sin(r*26.-uTime*3.)); if(e.y<.2)c*=1.-.28*smoothstep(1.5,1.,r); } } }
  return c;
}`});
Object.assign(WIDE,{column:1.85,hallarch:6.43,aisle:5.2,drape:1.1,vase2:.9,diya:.8,vase:1.7,lampstand:1.5,cushion:1.9,laddoos:1.25,guard0:2.81,guard1:3,sleeper0:3,sleeper1:2.92,moondoor:5.9,swag:5.4,
  limb:4.4,canopy:6.6,ashokatree:22,crossbough:6.6,twigs:2.1,logbit:1.75,owl:1.35,ashoka:1.04,ashokapic:.68,bunch:1.7,lantern:.8,templetree:13,pad0:2.3,pad1:1.9,bud5:.62,half5:1.2,open5:1.5,leaf5:1.5,sita0:1.7,sita1:1.7,sita2:1.7,sita3:1.7});
Object.assign(FRUIT,{ashoka:10,laddoos:50}); Object.assign(HIT,{vase:.6,lampstand:.45,diya:.5,sleeper0:.95,swag:9,crossbough:9,twigs:.95,logbit:.8,owl:.5});
Object.assign(OVERHEAD,{swag:1,crossbough:1}); Object.assign(TOOTALL,{vase:1,lampstand:1,sleeper0:1,owl:1});
const SIDED={column:0,hallarch:0,aisle:0,moondoor:0,drape:-1,vase2:0,lampstand:0,diya:1,guard0:1,guard1:1,limb:1,canopy:-1};      // which side a piece was drawn for: 1 right, -1 left, 0 it never turns round
const STILL={key:'still',cell:[260,777],steps:1,foot:.985,size:697}, KNEEL={key:'kneel',cell:[267,537],steps:1,foot:.97,size:697}, GIVE={key:'give',cell:[381,550],steps:1,foot:.97,size:697};       // the statue, on one knee, and holding up the ring
const ROUND=x=>1.35*(1-Math.sqrt(1-Math.min(.96,x*x/6)));                                   // how much lower the round branch is at this place
const SHOW={
  watch(g,o,d,dt){
    if(d<7.6&&o.clock===undefined)o.clock=0; if(o.clock>=0&&g.playing)o.clock+=dt; const c=(o.clock??-1)%5.8,looks=c>=.8&&c<3,warns=c>=0&&c<.8,k=looks||warns?'guard1':'guard0',m=Math.sign(o.x); if(c<.8&&c>=0)o.seen=0; if(warns&&o.z<35&&!o.told){o.told=true;g.say('He lifts his lantern! Hold still',2800)}
    g.dress(o.s,k); g.place(o.s,k,d,o.x).setFlipX(m<0).setTint(0xffffff); if(!looks&&!warns)o.s.setScale(o.s.scaleX,o.s.scaleY*(1+.012*Math.sin(g.t*2.2)));
    const lit=looks?1:warns?smooth(c/.8)*.75:c>=3?smooth(clamp(1-(c-3)*3,0,1)):0; if(d>-.8){g.pool5=[0,d-1.6,2.5,1.55];g.glow=lit*clamp((d+.6)*2,0,1)*clamp((9-d)*.8,0,1)} if(d<9&&d>-.3){g.watching=looks||warns?1:0;g.nearGuard=true}
    const q=g.spark(0); if(q&&lit>0){const L=g.size().lane*g.at(d,0).s;q.setPosition(o.s.x-m*L*WIDE.guard1*.40,o.s.y-L*2.62).setScale(L*2.6/64*(.8+.4*lit)).setAlpha(lit*.95).setDepth(o.s.depth+.0004).setVisible(true)}
    if(!g.playing||!looks||d>3.05||d<.15)return;
    if(g.frozen){o.seen+=dt;if(o.seen>.5&&!o.paid){o.paid=true;g.bonus(50,'“Only a statue…”')}}
    else if(g.safe<=0&&g.boost<=0&&!o.seen){o.seen=9;g.startle()}
  },
  sleeper0(g,o,d,dt){                              // asleep on the carpet; he scratches his head when somebody slips past
    if(d<1.5&&Math.abs(g.x-o.x)<2.1)o.stir=true; const k=o.stir?'sleeper1':'sleeper0'; g.dress(o.s,k); g.place(o.s,k,d,o.x).setFlipX(o.x>0); const b=1+.022*Math.sin(g.t*2+o.z); o.s.setScale(o.s.scaleX,o.s.scaleY*b);
    if(!o.stir)for(let i=0;i<2;i++){const z=g.zed(),u=(g.t*.42+i*.5+o.z)%1;if(z){const L=g.size().lane*g.at(d,0).s,f=o.x>0?-1:1;z.setPosition(o.s.x+f*L*(.5+u*.7+.12*Math.sin(u*9)),o.s.y-L*(2.5+u*1.5)).setScale(L*(.42+.35*u)/64).setAlpha(Math.sin(u*Math.PI)*clamp((9-d)*.6,0,1)).setDepth(o.s.depth+.0004).setVisible(true)}}
  },
  diya(g,o,d){g.place(o.s,'diya',d,o.x,0,1.5).setFlipX(o.x<0);const q=g.spark(1);if(q&&!o.gone){const L=g.size().lane*g.at(d,0).s;q.setPosition(o.s.x+(o.x<0?1:-1)*L*.50,o.s.y-L*.62).setScale(L*(1.5+.12*Math.sin(g.t*11+o.z))/64).setAlpha(.75*clamp((9-d)*.6,0,1)).setDepth(o.s.depth+.0004).setVisible(true)}},
  vase(g,o,d,dt){if(d<.8&&Math.abs(g.x-o.x)<1.5)o.rock=(o.rock||0)+dt;g.place(o.s,'vase',d,o.x).setRotation(o.rock?Math.sin(o.rock*15)*.13*Math.exp(-o.rock*2.2):0)},
  cushion(g,o,d,dt){                               // a soft cushion throws him high up
    if(o.press)o.press=Math.max(0,o.press-dt*2.6); const q=o.press||0; g.place(o.s,'cushion',d,o.x); o.s.setScale(o.s.scaleX*(1+.16*q),o.s.scaleY*(1-.34*q));
    if(g.playing&&!o.used&&d<.16&&d>-.3&&Math.abs(g.x-o.x)<1.05&&g.air<.12&&g.mv!==BUMP){o.used=true;o.press=1;g.leap(1.48)}
  },
  crossbough(g,o,d){g.place(o.s,'crossbough',d,0,1.16)},
};
TRAILS.sita=function({T,put,line,arc,sorted,side,some,rnd,END},leg){
  const hole=(z,len,x0=-9,x1=9)=>(leg.holes??=[]).push([x0,x1,z,z+len]), gap=(z,len=1.05)=>{hole(z,len);arc(0,z+len/2,'ashoka')}, watch=(z,m)=>put('watch',m*2.75,z,0);
  const cushion=(x,z,top)=>{put('cushion',x,z,0);[1.9,2.9,3.35,2.9,1.9].forEach((h,i)=>put(i===2&&top?top:'ashoka',x,z+.5+i*.52,h))};
  return{
    hall(){line(0,0,5,4);put('sleeper0',-1,10.5,0);line(.8,.8,5,9);put('diya',0,16,0);arc(0,16,'ashoka',.4);cushion(0,21,'laddoos');watch(30.5,1);line(0,0,4,31.6);
      put('vase',.62,38,0);line(-.75,-.75,4,37);put('swag',0,43,0);line(0,0,3,42.4,.45);put('sleeper0',1,49,0);line(-.8,-.8,4,48);put('lotus',-.2,52.5);watch(60,-1);line(.2,-.6,4,61.2);
      put('diya',-.65,67.5,0);put('diya',.65,67.6,0);arc(0,67.5,'ashoka',.4);put('lampstand',0,72.5,0);line(.95,.95,3,71.8);put('laddoos',-.95,72.5,.6);cushion(.1,77.5,'lotus');put('goldmango',0,85,.8);line(0,-.7,6,86.2);
      watch(97,1);watch(102.800,-1);line(0,0,3,104);put('swag',0,109,0);line(0,0,3,108.400,.45);put('vase',-.62,114,0);line(.75,0,6,113);line(0,0,5,END-5);return sorted()},
    bough(){line(0,0,5,4);gap(9.5);put('twigs',0,15,0);arc(0,15,'ashoka',.4);line(-.7,.5,5,18);put('crossbough',0,24,0);line(0,0,3,23.4,.45);put('owl',.62,29.5,0);line(-.75,-.75,4,28.4);gap(34.500);put('logbit',-.3,40,0);arc(-.3,40,'ashoka',.5);put('lotus',.8,43.500);
      put('owl',-.62,48,0);line(.75,.75,4,47);gap(53);put('crossbough',0,58.500,0);line(0,0,3,58,.45);gap(63.500);put('goldmango',0,68.500,.8);line(-.6,.6,6,70);gap(76.500);put('twigs',.2,82,0);arc(.2,82,'ashoka',.4);put('laddoos',.8,86,.6);
      put('owl',.75,90.500,0);put('owl',-.95,90.600,0);line(-.1,-.1,4,89.500);gap(96);put('crossbough',0,101.500,0);line(0,0,3,101,.45);put('lotus',0,105.500);gap(109.500);line(0,0,6,END-7);return sorted()},
    pond(){leg.list.forEach((a,i)=>{const b=leg.list[i+1];if(a.z<3||a.z>END-2||!b)return;if(a.gap)arc((a.x+b.x)/2,(a.z+b.z)/2,'ashoka');else if(i===Math.round(leg.list.length*.5))put('lotus',a.x,a.z,.75);else put('ashoka',a.x,a.z)});return sorted()},
    song:()=>[],
  };
};
const PITCH=[523.25,659.25,783.99,880], LOTUS4=[[228,1652,200],[222,1392,168],[902,1392,168],[905,1652,200]];       // the notes; where the flowers float on the picture (1125 x 2000) and how wide they are
const VERSES=[
  {order:[1,2],face:0,words:['“Far away, in Ayodhya,','lives a kind prince, Rama.”']},
  {order:[0,2,3],face:1,words:['“He lost his dear Sita.','He searched every forest,','every river and every hill.”']},
  {order:[1,3,0,2],face:1,words:['“Then he found a friend,','who leapt across the ocean.','And that friend is here,','with Rama’s ring.”']}];
let ear=null;
function wakeEar(){try{ear??=new(window.AudioContext||window.webkitAudioContext)();if(ear.state==='suspended')ear.resume()}catch{}}
function note(f,v=.13,t=1.5){                      // a soft bell
  if(!ear||ear.state!=='running'||window.Sound?.muted)return; try{const n=ear.currentTime,g=ear.createGain();g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+t);g.connect(ear.destination);
    for(const[m,a]of[[1,1],[2,.32],[3.01,.10]]){const o=ear.createOscillator(),q=ear.createGain();o.frequency.value=f*m;q.gain.value=a;o.connect(q);q.connect(g);o.start(n);o.stop(n+t)}}catch{}}
const WIDE6={"guard6a": 2.721, "guard6b": 2.81, "guard6c": 2.721, "guard6d": 3.279, "lance6": 9.376, "basket6a": 1.54, "basket6b": 1.54, "basket6c": 1.54, "sacks6": 2.631, "pots6": 1.694, "post6": 0.731, "stall0": 3.087, "stall1": 3.087, "stall2": 3.087, "stall3": 3.087, "bunting": 10.852, "lamps": 10.462, "gate6": 9.484, "folk1": 1.232, "folk2": 1.078, "folk3": 1.232, "folk4": 1.078, "jasmine": 0.62, "jasminepic": 0.62, "roof0": 5.97, "roof1": 6.622, "roof2": 6.255, "roof3": 6.954, "roof4": 6.302, "cluster0": 32.191, "cluster1": 30.924, "cluster2": 30.899, "washing6": 7.223, "cupola6": 1.969, "smoke0": 4.0, "smoke2": 4.0, "spar6": 6.229, "tower6": 9.366, "boat0": 2.849, "boat1": 2.849, "pillar6": 2.401, "garland": 8.951, "chandelier": 2.872, "drum6": 3.298, "throne6": 14.764, "beam6": 10.421, "tower7": 4.127, "dome7": 4.025, "pavilion7": 4.384, "turret7": 3.008, "brazier7": 2.146, "mast7": 3.429}, STAND6={"cell": [381, 724], "foot": 0.9945, "size": 717.2}, LONGTAIL={"wide": 0.685, "flames": [[0.301, -0.484, 0.19], [0.229, -0.606, 0.23], [0.128, -0.703, 0.28], [0.014, -0.756, 0.34], [-0.11, -0.77, 0.42], [-0.224, -0.744, 0.54]]},
  TUFT={"hero":[[0.145,-0.302],[0.139,-0.297],[0.134,-0.293],[0.13,-0.287],[0.125,-0.282],[0.121,-0.276],[0.118,-0.272],[0.115,-0.268],[0.114,-0.266],[0.112,-0.264],[0.112,-0.263],[0.112,-0.262],[0.113,-0.263],[0.115,-0.265],[0.118,-0.268],[0.121,-0.272],[0.125,-0.277],[0.13,-0.284],[0.134,-0.289],[0.14,-0.297],[0.144,-0.302],[0.15,-0.307],[0.154,-0.31],[0.158,-0.312],[0.161,-0.313],[0.164,-0.313],[0.166,-0.313],[0.167,-0.311],[0.168,-0.31],[0.169,-0.309],[0.169,-0.308],[0.169,-0.307],[0.168,-0.307],[0.167,-0.307],[0.166,-0.308],[0.163,-0.309],[0.161,-0.309],[0.158,-0.309],[0.154,-0.308],[0.149,-0.305]],"jump":[[0.141,-0.254],[0.14,-0.236],[0.142,-0.217],[0.142,-0.203],[0.142,-0.225],[0.14,-0.254],[0.141,-0.278],[0.14,-0.293],[0.139,-0.301],[0.137,-0.307],[0.137,-0.311],[0.138,-0.313],[0.139,-0.318],[0.14,-0.327],[0.14,-0.338],[0.142,-0.352],[0.143,-0.368],[0.144,-0.38],[0.144,-0.382],[0.144,-0.38],[0.144,-0.375],[0.144,-0.37],[0.144,-0.365],[0.144,-0.361],[0.145,-0.358],[0.145,-0.355],[0.144,-0.344],[0.144,-0.308],[0.143,-0.25],[0.142,-0.186],[0.142,-0.149],[0.141,-0.155],[0.141,-0.172],[0.141,-0.198],[0.139,-0.224],[0.141,-0.25]],"slide":[[0.142,-0.249],[0.151,-0.193],[0.164,-0.134],[0.18,-0.102],[0.198,-0.071],[0.213,-0.043],[0.219,-0.024],[0.22,-0.019],[0.22,-0.016],[0.22,-0.013],[0.22,-0.013],[0.22,-0.014],[0.219,-0.015],[0.22,-0.023],[0.222,-0.114],[0.205,-0.256],[0.173,-0.267],[0.156,-0.244],[0.146,-0.249],[0.141,-0.259]],"bump":[[0.133,-0.243],[0.121,-0.218],[0.119,-0.209],[0.131,-0.228],[0.149,-0.265],[0.161,-0.305],[0.163,-0.323],[0.158,-0.328],[0.15,-0.327],[0.142,-0.311],[0.138,-0.292],[0.137,-0.283],[0.136,-0.276],[0.135,-0.27],[0.136,-0.266],[0.138,-0.262]]};
const LAMPS=4.4, DROP=7.6;                         // from one string of lanterns to the next; how far below the bridge the canal lies
Object.assign(OCEAN,{bazaar:['slabs','street'],rooftop:['rooftiles','front','roofwalls','rooftown'],ropes:['planks','rails','canal'],court:['marble','wallhall','ceiling']});
const WHOLE={mouth:1,bazaar:1,rooftop:1,ropes:1,court:1};      // the grounds that draw the whole screen
const COMMON6=`
#define EYE ((uBase-uHz)/uLane)
const float SH=16.32,LOW=.62;                        // the row of houses is 16.3 lanes high and begins a little under the ground
vec4 over(vec4 a,vec4 b){return a+b*(1.-a.a);}
vec4 mist(vec4 c,float d,float most,float thick){c.rgb=mix(c.rgb,uHaze*c.a,most*(1.-exp(-d*thick)));return c;}
vec4 ground0(vec4 c,float Y){float a=smoothstep(-.32,.04,Y);return over(c,vec4(uHaze,1.)*a);}      // haze where nothing else is, a little above the horizon and below it
vec3 tail(float x,float d){vec2 p=(vec2(x,d)-uPool.xy)/max(uPool.zw,vec2(.01));return vec3(.95,.42,.10)*uGlow*exp(-dot(p,p));}      // the light of his burning tail on the ground
`;
Object.assign(PAINT,{
bazaar:COMMON6+`
const float WX=4.75,CI=2.32,CO=2.70,KH=.34;          // where the houses stand, the kerb of the street and its height
vec4 paintAll(float X,float Y){
  float E=EYE,a=max(abs(X),1e-4),tw=WX/a,tg=Y>1e-4?E/Y:1e5,d,z; vec4 c;
  float tc=CI/a,hc=E-Y*tc,tk=Y>1e-4?(E-KH)/Y:1e5,xk=a*tk;
  if(Y>0.&&hc>0.&&hc<KH){ d=tc-1.;z=d+uDist; float j=abs(fract(z/1.1)-.5); c=vec4(mix(vec3(.33,.22,.40),vec3(.50,.33,.42),hc/KH)*(.72+.28*smoothstep(.5,.47,j)),1.); }
  else if(Y>0.&&xk>=CI&&xk<CO){ d=tk-1.;z=d+uDist; float j=abs(fract(z/1.1)-.5),q=(xk-CI)/(CO-CI); c=vec4(mix(vec3(.78,.58,.44),vec3(.58,.41,.42),q)*(.70+.30*smoothstep(.5,.47,j))+vec3(.12,.09,.05)*smoothstep(.16,.0,q),1.); }
  else if(tg<tw){
    d=tg-1.;z=d+uDist; float x=X*tg,ax=abs(x); vec3 g;
    if(ax<CI)g=texture2D(iChannel0,vec2(x/4.64+.5,-z/4.),-.5).rgb*(1.-.22*smoothstep(1.7,CI,ax)); else g=texture2D(iChannel0,vec2(x/3.5,-z/3.1),-.3).rgb*vec3(.60,.52,.66)+vec3(.42,.21,.07)*smoothstep(CO,WX,ax);
    float b=(fract(z/LAMPS_+.5)-.5)*LAMPS_; g+=vec3(.52,.28,.10)*exp(-b*b*1.1-x*x*.09)*.75; g+=tail(x,d); c=vec4(g,1.);
  }else{ d=tw-1.;z=d+uDist; float h=E-Y*tw,v=1.-(h+LOW)/SH; c=v>.003?texture2D(iChannel1,vec2(z/15.+(X>0.?.37:0.),min(v,.997)),-.9):vec4(0.); }
  return ground0(mist(c,d,.86,.050),Y);
}`.replace(/LAMPS_/g,LAMPS.toFixed(2)),
rooftop:COMMON6+`
const float RX=2.0,PX=2.36,PH=.36,MH=.36;    // half the roof's width, the outer side of its low wall, the wall's height and that of its little points, and 
bool gap(float z){for(int i=0;i<HOLES;i++){vec4 q=uI[i];if(q.y<=q.x)break;if(z>q.z&&z<q.w)return true;}return false;}
const float XA=4.93,XC=8.93,LA=-4.77,HB=-.62,WH=4.62,PER=18.48;      // the houses beside the roofs: the near wall, the wall behind it, the street, the flat roofs between them, how high a wall picture is, and after how much it repeats
float along(float X,float z){return X>0.?.37-z/PER:z/PER;}
vec3 heat(vec3 c,float k){return mix(c,c*vec3(1.16,.88,.78)+vec3(.10,.03,.0),uFire*k);}
vec4 town(float X,float Y){                          // real walls and roofs in space: they can never lean over the path
  float E=EYE,a=max(abs(X),1e-4),tA=XA/a,tC=XC/a,h; vec4 c=vec4(0.);
  if(Y>1e-4){ float t=(E-LA)/Y,x=a*t; if(x<XA){float d=t-1.,z=d+uDist;vec3 g=mix(vec3(.17,.11,.27),vec3(.30,.18,.34),noise(vec2(X*t*1.3,z*1.3)))+vec3(.95,.48,.16)*pow(noise(vec2(X*t*.5,z*.45)+4.),3.)*.9;return mist(vec4(heat(g,1.),1.),d,.80,.045);} }
  h=E-Y*tA; if(h>=LA&&h<LA+WH){ float d=tA-1.,z=d+uDist; c=mist(texture2D(iChannel2,vec2(along(X,z),.004+.492*(1.-(h-LA)/WH)),-.7),d,.80,.045); c.rgb=heat(c.rgb,1.-.6*(h-LA)/WH)*step(.004,c.a); if(c.a>.99)return c; }
  if(Y>1e-4){ float t=(E-HB)/Y,x=a*t; if(x>=XA&&x<XC){ float d=t-1.,z=d+uDist; return over(c,mist(vec4(heat(texture2D(iChannel3,vec2((x-XA)/(XC-XA),along(X,z)),-.6).rgb,.8),1.),d,.80,.045)); } }
  h=E-Y*tC; if(h>=HB&&h<HB+WH){ float d=tC-1.,z=d+uDist; vec4 b=mist(texture2D(iChannel2,vec2(along(X,z+7.3),.504+.492*(1.-(h-HB)/WH)),-.7),d,.80,.045); b.rgb=heat(b.rgb,.8)*step(.004,b.a); c=over(c,b); }
  return c;
}
vec4 paintAll(float X,float Y){
  float E=EYE,a=max(abs(X),1e-4),best=1e4,t,x,h,z; vec3 c=vec3(0.);
  if(Y>0.){
    t=E/Y;x=a*t;z=t-1.+uDist; if(x<RX&&!gap(z)){best=t;c=texture2D(iChannel0,vec2(X*t/4.+.5,-z/4.),-.5).rgb;c*=1.-.30*smoothstep(RX-.5,RX,x);c+=vec3(.34,.13,.02)*uFire*(.35+.65*smoothstep(.2,RX,x))*(.80+.20*sin(z*1.7+uTime*1.1));c+=tail(X*t,t-1.);}
    t=(E-PH)/Y;x=a*t;z=t-1.+uDist; if(x>=RX&&x<PX&&t<best&&!gap(z)){best=t;c=mix(vec3(.60,.51,.80),vec3(.42,.35,.64),(x-RX)/(PX-RX));}
  }
  t=RX/a;h=E-Y*t;z=t-1.+uDist; if(h>=0.&&h<PH&&t<best&&!gap(z)){best=t;c=mix(vec3(.30,.25,.56),vec3(.50,.42,.74),h/PH);}
  { const float P=.56,W=.34,XA=RX+.05,XB=PX-.03; float top=PH+MH,tt; vec3 b=vec3(0.);      // the blocks on the wall: side, front and top
    t=XA/a;h=E-Y*t;z=t-1.+uDist; if(h>PH-.01&&h<top&&t<best&&fract(z/P)*P<W&&!gap(z)){best=t;b=mix(vec3(.54,.46,.78),vec3(.72,.64,.92),(h-PH)/MH);}
    for(int j=0;j<3;j++){ float zk=(floor(z/P)+1.+float(j))*P; tt=zk-uDist+1.; x=a*tt; h=E-Y*tt; float q=(x-.5*(XA+XB))/(.5*(XB-XA)); if(tt>.3&&tt<best&&abs(q)<1.&&h>PH-.01&&h<top-MH*.30*q*q&&!gap(zk+.05)){best=tt;b=mix(vec3(.70,.60,.86),vec3(1.,.95,1.),(h-PH)/MH)*(1.-.16*q*q);} }
    if(Y>0.){ t=(E-top)/Y;x=a*t;z=t-1.+uDist; if(x>XA&&x<XB&&t<best&&fract(z/P)*P<W&&!gap(z)){best=t;b=vec3(.97,.90,1.);} }
    if(b.x>0.)c=mix(b,vec3(.72,.64,.90),smoothstep(4.5,11.,best)); }
  if(best<1e3)c=mix(c,c*vec3(1.12,.90,.84)+vec3(.07,.02,.0),uFire);
  for(int i=0;i<HOLES;i++){ vec4 q=uI[i]; if(q.y<=q.x)break; t=1.+q.w-uDist; if(t<.35||t>=best)continue; x=X*t;h=E-Y*t; float ax=abs(x); if(ax<PX+.06&&h>-12.&&h<(ax>RX?PH:0.)){ best=t; if(h>-.02)c=vec3(.66,.57,.84);else{vec4 f=texture2D(iChannel1,vec2(x/4.93+.5,min(-h/8.,.99)),-.5);if(f.a<.5){best=1e4;continue;}c=f.rgb*(.62+.46*exp(h*.22));} } }
  if(best<1e3)return mist(vec4(c,1.),best-1.,.80,.045);
  return ground0(town(X,Y),Y);
}`,
ropes:COMMON6+`
const float RL=1.87,WALL=13.,DROP=DROP_;             // the rope rails, the houses along the canal, the water far below
float sway(float d){float q=clamp(d,0.,16.);return .040*q*sin(uTime*.75+q*.30);}                  // the bridge swings a little ahead of him
vec4 houses(float z,float h,float side,float soft){float v=1.-(h+LOW)/SH;return v<.003||v>.999?vec4(0.):texture2D(iChannel2,vec2(z/19.+side,v),soft);}
vec4 paintAll(float X,float Y){
  float E=EYE,a=max(abs(X),1e-4),side=X>0.?.37:0.,left=X<0.?1.:0.; vec4 c=vec4(0.),b;
  if(Y>0.){ float t=E/Y,d=t-1.,x=X*t-sway(d),z=d+uDist; if(d<uFar&&abs(x)<1.92&&!gone(vec2(x,z))){ c=texture2D(iChannel0,vec2(x/3.85+.5,-z/3.7),-.5); c.rgb+=(tail(x,d)+vec3(.26,.10,.02)*uFire*(.6+.4*smoothstep(1.,-1.,x)))*c.a; c=mist(c,d,.70,.045); } }
  { float m=X>0.?1.:-1.,t=RL/a; for(int i=0;i<3;i++)t=(RL+m*sway(t-1.))/a; float d=t-1.,h=E-Y*t,v=1.-(h+.26)/1.85; if(d<uFar&&t>.3&&v>.004&&v<.996){ vec4 r=mist(texture2D(iChannel1,vec2((d+uDist)/4.4,v),-.6),d,.70,.045); c=h>0.?over(r,c):over(c,r); } }
  float th=WALL/a,tw=Y>.001?(E+DROP)/Y:1e5;
  if(tw<th){ float d=tw-1.,z=d+uDist,x=X*tw,n1=noise(vec2(x*.42+uTime*.10,z*2.3-uTime*.18)),n2=noise(vec2(x*1.1-uTime*.12,z*6.5+uTime*.30)); vec3 w=mix(vec3(.05,.08,.28),vec3(.10,.14,.42),n1);
    vec4 r=houses(th-1.+uDist+(n2-.5)*.22,Y*(th-tw)+(n2-.5)*.8,side,2.6); r.rgb*=mix(vec3(1.),vec3(1.22,.84,.68),uFire*left); w=mix(w+uHaze*.22*(1.-r.a),r.rgb*vec3(.70,.62,.84),r.a*(.40+.22*n1));      // the houses lie upside down and soft in the water
    w+=vec3(1.,.42,.10)*uFire*.30*smoothstep(.48,.86,n2)*smoothstep(WALL,3.,abs(x+5.))*(.35+.65*left); w+=vec3(.16,.18,.30)*smoothstep(.66,.90,n2*.65+n1*.35); b=mist(vec4(w,1.),d,.90,.030); }
  else{ float d=th-1.,h=E-Y*th+DROP; b=houses(d+uDist,h,side,-.9); b.rgb*=mix(vec3(1.),mix(vec3(1.02,.95,.92),vec3(1.14,.90,.82),left),uFire); b.rgb+=vec3(.95,.30,.03)*uFire*left*b.a*.17*smoothstep(4.,15.,h); b=mist(b,d,.90,.030); }
  return ground0(over(c,b),Y);
}`.replace(/DROP_/g,DROP.toFixed(1)),
court:COMMON6+`
const float HX=5.3,CH=9.4,BAY=3.3;                   // the side walls, the ceiling, from one pair of pillars to the next
vec3 wall_(float z,float h,float bias){return h>8.7?vec3(.62,.30,.12):texture2D(iChannel1,vec2(z/BAY,clamp(1.-h/8.93,.004,.996)),bias).rgb;}
vec3 roof_(float x,float z,float bias){return texture2D(iChannel2,vec2(x/10.8+.5,z/BAY),bias).rgb;}
vec4 paintAll(float X,float Y){
  float E=EYE,a=max(abs(X),1e-4),tw=HX/a,tf=Y>1e-4?E/Y:1e5,tc=Y<-1e-4?(CH-E)/(-Y):1e5,t=min(tw,min(tf,tc)),d=t-1.,z=d+uDist; vec3 c;
  if(d>uFar)return vec4(.30,.09,.15,1.);
  if(t==tf){ float x=X*tf,ax=abs(x); c=texture2D(iChannel0,vec2(x/3.08,z/1.32),-.5).rgb*.92;
    float hr=Y*(tw-tf),q=tf+CH/Y; vec3 r=hr<CH?wall_(tw-1.+uDist,hr,2.4):roof_(X*q,q-1.+uDist,3.2); c=mix(c,r,.15+.25*smoothstep(0.,8.,d));                                  // the polished stone shows the hall upside down
    float f=noise(vec2(x*.8,z*1.6-uTime*.25)); c+=vec3(1.,.36,.09)*uFire*smoothstep(1.3,HX,ax)*(.22+.42*f); c*=1.-.22*smoothstep(4.2,HX,ax); c+=tail(x,d); }
  else if(t==tw){ float h=E-Y*tw; c=wall_(z,h,-.6); c+=vec3(.55,.17,.03)*uFire*exp(-h*.28)*(.75+.25*sin(uTime*1.7+z*1.3)); }
  else{ c=roof_(X*tc,z,-.6); c+=vec3(.24,.07,.01)*uFire*(.8+.2*sin(uTime*1.3+z)); }
  return mist(vec4(c,1.),d,.62,.045);
}`});
Object.assign(WIDE,WIDE6,{smoke0:5,smoke2:5}); for(let i=0;i<12;i++){WIDE['blaze'+i]=WIDE['bonfire'+i]=2.2;WIDE['torch'+i]=1.}
const LIVE={blaze:(t,k)=>'blaze'+Math.floor(t*11+k*12)%12}; LIVE.bonfire=(t,k)=>'bonfire'+Math.floor(t*11+k*12)%12; LIVE.mirror=LIVE.blaze;      // fire that burns: which of its twelve steps shows now
Object.assign(FRUIT,{jasmine:10}); Object.assign(HIT,{basket6:.5,pots6:.55,drum6:1.35,guard6:.62,cupola6:.72,flare:.62,lance6:9,washing6:9,spar6:9,beam6:9});
Object.assign(OVERHEAD,{lance6:1,washing6:1,spar6:1,beam6:1}); Object.assign(TOOTALL,{guard6:1,cupola6:1,flare:1}); Object.assign(SUNNY,{flare:0xffffff});
Object.assign(SIDED,{tower7:1,dome7:1,pavilion7:1,turret7:1,mast7:1,brazier7:0,stall0:-1,stall1:-1,stall2:-1,stall3:-1,roof0:-1,roof1:-1,roof2:-1,roof3:-1,roof4:-1,cluster0:-1,cluster1:-1,cluster2:-1,pillar6:-1,garland:0,chandelier:0,lamps:0,bunting:0,post6:0});
const STAND={key:'stand6',cell:STAND6.cell,steps:1,foot:STAND6.foot,size:STAND6.size};      // standing, seen from behind, without his own small tail
Object.assign(SHOW,{
  basket6(g,o,d){o.kind??='basket6'+'abc'[Math.floor(hash(o.z,o.x+4)*3)];g.dress(o.s,o.kind);g.place(o.s,o.kind,d,o.x)},
  guard6(g,o,d,dt){                                // marches on the spot, and hops out of the way in surprise when he runs past
    const k=o.kind??='guard6'+'abcd'[Math.floor(hash(o.z,3)*4)]; g.dress(o.s,k); g.place(o.s,k,d,o.x,0,.86); const L=g.size().lane*g.at(d,0).s;
    if(d<1.5&&!o.hop)o.hop=.01; if(o.hop&&o.hop<1)o.hop=Math.min(1,o.hop+dt*2.1); o.s.y-=L*(Math.abs(Math.sin(g.t*5+o.z))*.07+(o.hop?Math.sin(o.hop*Math.PI)*.5:0)); o.s.setRotation(Math.sin(g.t*5+o.z)*.025)},
  lance6(g,o,d){g.place(o.s,'lance6',d,0,Math.abs(Math.sin(g.t*3.2+o.z))*.05)},
  washing6(g,o,d){g.place(o.s,'washing6',d,0);o.s.setScale(o.s.scaleX,o.s.scaleY*(1+.012*Math.sin(g.t*3+o.z)))},
  spar6(g,o,d){g.place(o.s,'spar6',d,0,.10+.05*Math.sin(g.t*1.4+o.z));for(const[x,b]of[[-1.75,.52],[.62,.62]])g.fire6(o,d,x,2.02-x*.04,b)},
  beam6(g,o,d){g.place(o.s,'beam6',d,0);for(const[x,b,u]of[[-2.5,.8,3.02],[-.55,.62,2.86],[1.75,.9,2.66]])g.fire6(o,d,x,u,b)},
  flare(g,o,d,dt){                                 // fire that comes up through the floor: the floor glows first, then the flame rises
    if(d<4.4&&g.playing)o.up=Math.min(1,(o.up||0)+dt*2.6); const u=smooth(o.up||0),k=LIVE.blaze(g.t,hash(o.z,2)),L=g.size().lane*g.at(d,0).s,p=g.at(d,o.x); g.dress(o.s,k); g.place(o.s,k,d,o.x,-.06,.95); o.s.setScale(o.s.scaleX*(.5+.5*u),o.s.scaleY*Math.max(.02,u)).setVisible(u>.02);
    const q=g.spark(); if(q){const f=clamp((FAR-2-d)*.5,0,1);q.setPosition(p.x+g.shift6(d),p.y-L*.04).setScale(L*(3.3+.25*Math.sin(g.t*6+o.z))/64,L*1.25/64).setTint(0xff6a1a).setAlpha(f*(.72+.28*Math.sin(g.t*7+o.z))).setDepth(o.s.depth-.0004).setVisible(true)}},
});
TRAILS.lanka=function({put,line,arc,sorted,END},leg){
  const F='jasmine',hole=(z,len,x0=-9,x1=9)=>(leg.holes??=[]).push([x0,x1,z,z+len]),gap=(z,len=1.05)=>{hole(z,len);arc(0,z+len/2,F)},under=(k,z)=>{put(k,0,z,0);line(0,0,3,z-.62,.45)},hop=(k,x,z)=>{put(k,x,z,0);arc(x,z,F,.35)},round=(k,x,z,y)=>{put(k,x,z,0);line(y,y,4,z-1)};
  return{
    market(){line(0,0,5,4);hop('basket6',0,10);round('guard6',.78,15.5,-.72);round('guard6',-.78,20.5,.72);under('lance6',26);for(const x of[-1.05,.02,1.05])put('basket6',x,32,0);arc(0,32,F,.35);put('laddoo',-.9,36.5);line(-.9,.6,5,37.2);
      round('guard6',0,42.500,-1.08);put('pots6',.75,47.5,0);line(-.5,-.5,3,47);put('lotus',-.5,51);under('lance6',56);put('guard6',-1.42,61.5,0);put('guard6',1.42,61.5,0);line(0,0,5,60.4);hop('basket6',-.45,66.5);put('goldmango',.2,71,.8);line(.2,-.6,6,72.2);
      round('guard6',-.7,80,.75);round('guard6',.75,84.500,-.75);line(-.4,0,4,87);return sorted()},
    roofs(){line(0,0,5,4);gap(9);put('pots6',0,14.500,0);arc(0,14.500,F,.35);round('cupola6',.72,19.500,-.75);gap(24.500);under('washing6',30);put('laddoo',.8,33.500);line(.8,-.4,4,34.3);gap(38.500);round('cupola6',-.72,43.500,.75);put('lotus',.75,47);
      gap(51.500);round('flare',.55,57,-.80);round('flare',-.55,61.500,.80);under('washing6',66.500);gap(71.500);put('goldmango',0,76,.8);line(0,-.6,6,77.2);round('flare',0,83.500,1.05);gap(88.500);put('pots6',-.35,93.500,0);arc(-.35,93.500,F,.35);line(0,0,5,END-5);hole(END+.55,40);return sorted()},
    bridge(){line(0,0,5,4);gap(9.500,.8);hole(14.500,2.1,-9,-.05);line(.85,.85,4,14.300);under('spar6',20.500);hole(25.500,2.1,.05,9);line(-.85,-.85,4,25.300);put('laddoo',-.8,29);gap(33,.8);round('flare',.62,38.500,-.78);under('spar6',43.500);put('lotus',.6,47.500);hole(51,2.1,-9,-.05);line(.85,.85,4,50.800);
      gap(57.500,.8);round('flare',-.62,63,.78);put('goldmango',0,67.500,.8);line(0,.5,5,68.7);gap(74,.8);line(0,0,5,END-5);return sorted()},
    hall(){line(0,0,5,4);round('flare',.6,10.500,-.78);under('beam6',16);round('flare',-.6,21.500,.78);hop('drum6',0,27);put('laddoo',.8,31);line(.8,-.8,5,31.8);put('flare',-1.35,37.500,0);put('flare',1.35,37.500,0);line(0,0,4,36.6);under('beam6',43);put('lotus',-.7,47.500);round('flare',0,52.500,1.08);
      hop('drum6',.2,58);round('flare',.75,63.500,-.7);round('flare',-.75,67.500,.7);put('goldmango',0,72,.8);line(0,.6,6,73.2);under('beam6',82);hop('drum6',-.2,88);line(0,0,6,END-6);return sorted()},
    still:()=>[],
  };
};
const STRIP={blaze:[224,336],bonfire:[224,336],torch:[152,228]};      // fires in twelve steps
const HOLEAT=[588,468];      // where he dives into the sea
const TIES=[[-.668,.236],[-.603,.250],[-.538,.254]], CROWD=[[205,1262,330],[318,1212,285],[752,1212,285],[866,1262,330]], CITYFIRE=[[252,579,205],[322,579,175],[632,729,255],[938,901,265],[48,1066,190],[222,1068,165]];      // the ropes on his back; where the guards stand; where the city burns
const SOFT=matchMedia('(prefers-reduced-motion: reduce)').matches;      // people who asked their phone for less movement get no shaking
const SCENES={
  begin(g){g.meet();g.act={at:'come',t:0,told:-1,size:0,want:0,kick:0,taps:0,idle:0,up:false,snap:[0,0,0],away:0};g.hold=0},
  view(g,zoom,fx,fy){const v=g.size(),k=Math.max(v.w/1068,v.h/1899)*1.01*zoom,ex=v.w/2/k,ey=v.h/2/k;fx=clamp(fx,ex,1068-ex);fy=clamp(fy,ey,1899-ey);return(x,y)=>({x:v.w/2+(x-fx)*k,y:v.h/2+(y-fy)*k,k})},
  ground(g,at){const q=g.back,p=at(534,949.5);q.setOrigin(.5,.5).setScale(p.k*1068/q.width,p.k*1899/q.height).setPosition(p.x,p.y).setVisible(true)},
  torch(g,s,i,x,y,h,turn,depth,a=1){s.kind=null;s.setTexture('torch',(Math.floor(g.t*12)+i*5)%12).setOrigin(.5,.93).setScale(h/228).setPosition(x,y).setRotation(turn).setDepth(depth).setAlpha(a).setTint(0xffffff).setFlipX(i%2>0).setVisible(a>.02)},
  glow(g,x,y,r,a,depth){const q=g.spark();if(q)q.setPosition(x,y).setScale(r/32).setTint(0xff8426).setAlpha(a).setDepth(depth).setVisible(true)},
  square(g,dt,v,still){
    const a=g.act,S=g.stage,m=g.man; if(!still&&g.playing)a.t+=dt; const go=n=>Object.assign(a,{at:n,t:0,told:-1,idle:0});
    if(g.playing&&!still){ a.idle+=dt;
      if(a.at==='come'){if(a.t>.5&&a.told<0){a.told=0;g.say('They tie him up. He only smiles',2300)}if(a.t>2.7)go('grow')}
      else if(a.at==='grow'){if(a.told<0||a.idle>2.6){a.told=a.idle=0;g.say('Tap, tap, tap! Grow!',2200)}if(a.want>=1)go('big')}
      else if(a.at==='big'){if(a.t>.25&&a.told<0){a.told=0;g.say('“Run!” shout the guards',2100);g.points+=200;g.show();g.pop(200,v.w/2,v.h*.30);if(!SOFT)g.cameras.main.shake(320,.006)}if(a.t>2.3){go('ready');a.up=false}}
      else if(a.at==='ready'){if(a.told<0||a.idle>3.2){a.told=a.idle=0;g.say('Swipe up to leap to the roofs!',2800)}if(a.up){go('leap');g.hush();note(392);note(784,.08)}}
      else if(a.at==='leap'&&a.t>1.15){g.playing=false;g.over=true;g.finishLeg();return}
    }
    a.size+=(a.want-a.size)*(1-Math.exp(-dt*7)); a.kick=Math.max(0,a.kick-dt*4); const z=smooth(clamp(a.size,0,1)),at=SCENES.view(g,1.10-.10*z,534,1010-60*z),H=(423+345*a.size)*(1+.035*Math.sin(a.kick*Math.PI)); SCENES.ground(g,at);
    g.hold=clamp({come:.05,grow:.1+.6*a.size,big:.8,ready:.9,leap:1}[a.at],0,1);
    const f=at(534,1361),k=f.k,h=H*k; let y=f.y,st=STAND,step=0; if(a.at==='leap'){st=JUMP;step=jumpStep(a.t<.34?a.t/.34*.125:Math.min(.37,.125+(a.t-.34)*.54));y-=v.h*1.75*Math.max(0,a.t-.36)**1.35}
    if(m.texture.key!==st.key)m.setTexture(st.key); m.setFrame(st.steps>1?step:'__BASE').setCrop().setOrigin(.5,st.foot).setScale(h/st.size,h/st.size*(1+.006*Math.sin(g.t*1.9))).setPosition(f.x,y).setRotation(0).setDepth(.9).setAlpha(1).setTint(0xfff2f0).setVisible(true); g.ghost.setVisible(false);
    const wh=a.at==='leap'?smooth(clamp(a.t/.40,0,1)):0,ts=(.42+.58*a.size)*(1-.80*wh),hx=f.x+h*.085,hy=y-h*.412,tn=.035*Math.sin(g.t*1.35)+(1-a.size)*.12-.5*wh,T=S[0],[ux,uy]=TUFT.jump[step]||TUFT.jump[0],q=g.dress(T,'tail6'),W=LONGTAIL.wide*h*ts,pc=g.piece.tail6; q.setOrigin(pc.ax,pc.foot).setScale(W/pc.w).setPosition(hx,hy).setRotation(tn).setDepth(.904).setAlpha(clamp((1-wh)*2.5,0,1)).setTint(0xffffff).setVisible(wh<1);
    LONGTAIL.flames.forEach(([x,y2,s],i)=>{const lit=i===5?1:clamp((a.size-.78+.15*i)*6,0,1),X=x*h*ts,Y=y2*h*ts,c=Math.cos(tn),n=Math.sin(tn),last=i===5,px=(hx+X*c-Y*n)*(1-(last?wh:0))+(last?wh*(f.x+ux*h):0),py=(hy+X*n+Y*c)*(1-(last?wh:0))+(last?wh*(y+uy*h):0),big=s*h*(last?ts*(1-wh)+.70*wh:ts);SCENES.torch(g,S[1+i],i,px,py,big*(.90+.22*z)*(.3+.7*lit),.06*Math.sin(g.t*2+i),.906+i*.0005,last?1:lit*(1-wh));if(i>3)SCENES.glow(g,px,py-big*.4,big*1.5,.42*lit,.9035)});
    TIES.forEach(([ry,rw],i)=>{if(a.size>.20+.24*i&&!a.snap[i]){a.snap[i]=.001;note(165+i*30,.10,.6);if(!SOFT)g.cameras.main.shake(130,.004)}if(a.snap[i])a.snap[i]+=dt*1.25;const u=a.snap[i],R=g.piece.rope6;for(const m2 of[-1,1]){const s=S[7+i*2+(m2>0?1:0)];if(u>=1){s.setVisible(false);continue}g.dress(s,'rope6');const w=rw*h*(1+.02*Math.sin(g.t*3+i));s.setFlipX(m2<0).setFlipY(true).setOrigin(m2<0?1:0,1-R.foot).setScale(w/R.w).setPosition(f.x+m2*h*(u*.55),y+ry*h-h*(.42*u-1.15*u*u)).setRotation(m2*u*2.6).setDepth(.902+i*.0003).setAlpha(clamp((1-u)*4,0,1)).setTint(0xffffff).setVisible(true)}});
    if(a.at==='big'||a.at==='ready'||a.at==='leap')a.away+=dt; CROWD.forEach(([x,y2,gh],i)=>{const s=S[13+i],m2=i<2?-1:1,run=Math.max(0,a.away-.12*i),kk='guard6'+'acbd'[i],p=at(x+m2*(a.size*52+run*run*330+run*90),y2+run*14),hop=run>0?Math.abs(Math.sin(run*11+i))*22:Math.abs(Math.sin(g.t*4.6+i*1.3))*5;g.dress(s,kk);const pc2=g.piece[kk];s.setScale(gh*p.k/pc2.h).setPosition(p.x,p.y-hop*p.k).setRotation(run>0?m2*.10:Math.sin(g.t*(4+a.size*14)+i)*(.012+.02*a.size)).setDepth(.6+y2/9000).setAlpha(1).setTint(0xffffff).setFlipX(m2<0).setVisible(p.x>-v.w*.4&&p.x<v.w*1.4)});
  },
  tower(g,dt,v,still){
    const a=g.act,S=g.stage,m=g.man; if(!still&&g.playing)a.t+=dt; const go=n=>Object.assign(a,{at:n,t:0,told:-1,idle:0}); if(a.at==='come')a.at='land';
    const L=['Far below, the golden city glows','Only kind Vibhishana’s house is safe','And in her garden, Sita is safe too'];
    if(g.playing&&!still){ a.idle+=dt;
      if(a.at==='land'&&a.t>1.1)go('look');
      else if(a.at==='look'){const i=Math.floor((a.t-.2)/2.5);if(i>=0&&i<L.length&&i!==a.told){a.told=i;g.say(L[i],2300)}if(a.t>.2+2.5*L.length||a.up&&a.t>.6){go('ready');}}
      else if(a.at==='ready'){if(a.told<0||a.idle>3.4){a.told=a.idle=0;g.say('Swipe up: leap to the sea!',2800)}if(a.up){go('leap');g.hush();note(392);note(784,.08)}}
      else if(a.at==='leap'&&a.t>2.75){go('hiss');window.Sound?.loop('fire-loop',false);note(1046,.08);g.points+=200;g.show()}
      else if(a.at==='hiss'){if(a.told<0){a.told=0;g.say('Hisss! The cool sea puts out the fire',2700)}if(a.t>4.1){g.playing=false;g.over=true;g.finishLeg();return}}
    }
    if(a.at==='land')a.up=false; g.hold={land:.1,look:.35,ready:.6,leap:.8,hiss:1}[a.at]; const far=a.at==='leap'?smooth(clamp(a.t/2.6,0,1)):a.at==='hiss'?1:0; a.near+=(far-(a.near||0))*(1-Math.exp(-dt*3)); a.near=a.near||0; const z=a.near,at=SCENES.view(g,1+.42*z,534+40*z,949.5-420*z); SCENES.ground(g,at);
    CITYFIRE.forEach(([x,y,h],i)=>{const s=S[i],p=at(x,y);s.kind=null;s.setTexture(i%2?'bonfire':'blaze',(Math.floor(g.t*11)+i*5)%12).setOrigin(.5,.96).setScale(h*p.k/336).setPosition(p.x,p.y).setRotation(0).setDepth(.3+i*.001).setAlpha(1).setTint(0xffffff).setFlipX(i%2>0).setVisible(true)});
    const F=[534,1333]; let x=F[0],y=F[1],H=264,st=JUMP,step=0,turn=0,al=1;
    if(a.at==='land'){const u=clamp(a.t/.62,0,1);y-=950*(1-u)**1.7;step=jumpStep(a.t<.62?.54+u*.21:Math.min(1,.75+(a.t-.62)*.5))}
    else if(a.at==='leap'){const u=clamp((a.t-.32)/2.4,0,1);if(a.t<.32)step=jumpStep(a.t/.32*.125);else{const e=u**.8;x=F[0]+(HOLEAT[0]-F[0])*e;y=F[1]+(HOLEAT[1]-F[1])*e-860*Math.sin(Math.PI*e)*(1-e*.62);H=264*(1-e)**1.1+26;if(u<.22)step=jumpStep(.125+u/.22*.21);else{st=FLY;turn=.10*Math.sin(g.t*2)+2.6*smooth(clamp((u-.74)/.26,0,1))}}}
    else if(a.at==='hiss'){const u=clamp((a.t-1.55)/2.3,0,1),e=u**1.5;al=u>0?clamp(u*9,0,1)*clamp((1-u)*5,0,1):0;st=FLY;x=HOLEAT[0]+250*e;y=HOLEAT[1]-430*e;H=96-52*e;turn=.42+.06*Math.sin(g.t*2)}      // up he comes again, and home to Rama
    const p=at(x,y),h=H*p.k; if(m.texture.key!==st.key)m.setTexture(st.key); m.setFrame(st.steps>1?step:'__BASE').setCrop().setOrigin(.5,st.foot).setScale(h/st.size).setPosition(p.x,p.y).setRotation(turn).setDepth(.9).setAlpha(al).setTint(0xffe9dc).setVisible(al>0); g.ghost.setVisible(false);
    if(al&&a.at!=='hiss'){const[tx,ty]=st===JUMP?TUFT.jump[step]:[.10,-.10],px=p.x+tx*h,py=p.y+ty*h;SCENES.torch(g,S[6],0,px,py,h*.42,.18+.08*Math.sin(g.t*2.3),.905);SCENES.glow(g,px,py-h*.12,h*.55,.6,.899);(a.path??=[]).unshift([px,py,h]);a.path.length=Math.min(a.path.length,54)}else S[6].setVisible(false);
    for(let i=0;i<6;i++){const s=S[7+i],q=a.path?.[8+i*8]; if(a.at==='hiss')break; if(!q||far<=0){s.setVisible(false);continue} s.kind=null;s.setTexture('drop').setOrigin(.5,.5).setScale(q[2]*.055*(1-i*.12)/16).setPosition(q[0]+Math.sin(g.t*5+i*2)*4*D,q[1]+i*2*D).setRotation(0).setDepth(.88).setTint(i%2?0xffc23c:0xff7a22).setAlpha(1-i*.15).setVisible(true)}
    if(a.at==='hiss')for(let i=0;i<6;i++){const s=S[7+i],u=a.t/.95,q=at(...HOLEAT),m2=i<3?-1:1,j=i%3; if(u>1){s.setVisible(false);continue} s.kind=null;s.setTexture('drop').setOrigin(.5,.5).setScale((15-3*j)*q.k/16).setPosition(q.x+m2*(16+34*j)*u*q.k*1.6,q.y-(190-38*j)*4*u*(1-u)*q.k).setRotation(0).setDepth(.8925).setTint(0xdff2ff).setAlpha(clamp((1-u)*3,0,1)).setVisible(true)}
    for(let i=0;i<4;i++){const s=S[13+i]; if(a.at!=='hiss'){s.setVisible(false);continue} const q=at(...HOLEAT),u=clamp(a.t/2.6-i*.06,0,1); s.kind=null;
      if(i===0)s.setTexture('wave6').setOrigin(.5,.5).setScale((34+92*(1-Math.exp(-a.t*1.6)))*q.k/120).setPosition(q.x,q.y).setTint(0xffffff).setAlpha(clamp(1.5-a.t*.6,0,.9));
      else s.setTexture('puff6').setOrigin(.5,.5).setScale((52+120*u)*q.k/64).setPosition(q.x+(i-2)*34*q.k*(1+u),q.y-(18+150*u+20*(i%2))*q.k).setTint(0xffffff).setAlpha(.82*Math.sin(Math.PI*Math.min(1,u*1.02))); s.setRotation(0).setDepth(.89+i*.001).setVisible(true)}
  },
  poke(g){const a=g.act;if(!a||a.at!=='grow'||!g.playing||g.paused)return;a.want=Math.min(1,a.want+.125);a.taps++;a.kick=1;a.idle=0;note(262*2**([0,2,4,7,9,12,14,16][Math.min(7,a.taps-1)]/12));g.points+=10;g.show();const v=g.size();g.pop(10,v.w*(.5+.18*(a.taps%2?1:-1)),v.h*(.42-.12*a.size))},
};
let M=null, LEG=null, PLACES=[], TRAIL=[], END=1;
const placeAt=z=>{let i=PLACES.length-1;while(i&&z<PLACES[i].at)i--;return i};
function prepare(m){             // works out the length, islands and trail of every part, once
  if(m.total)return; let at=0;
  for(const l of m.legs){let e=0;l.mission=m;for(const p of l.places){p.at=e;e+=p.secs*p.speed}l.END=Math.max(1,Math.round(e));l.before=at;at+=l.END+(l.ground==='catch'||l.ground==='song'||l.scene?8:0);l.list=l.isles?makeIsles(l.isles,l.END):null;l.items=l.trail(l.places,l.END,l.list,kit(l))}
  m.total=at; m.prizes=m.legs.reduce((n,l)=>n+l.items.filter(o=>m.prize.kinds.includes(o.t)).length,0);
}

if(!window.Phaser)$('wait').textContent='No connection. Open it again.';
else{
const HURT=3, BIRD=.56;                             // BIRD: how big a bird is, compared with his head
const REDCELL={"hero": [191, 388], "jump": [286, 322], "slide": [286, 298], "bump": [323, 309]};
const HEADS={"hero":[[0.501,0.197],[0.501,0.196],[0.5,0.194],[0.5,0.193],[0.499,0.191],[0.498,0.189],[0.498,0.187],[0.497,0.186],[0.497,0.185],[0.497,0.185],[0.497,0.185],[0.496,0.186],[0.497,0.188],[0.497,0.189],[0.498,0.191],[0.498,0.193],[0.499,0.195],[0.5,0.196],[0.5,0.197],[0.501,0.197],[0.501,0.197],[0.501,0.196],[0.501,0.194],[0.501,0.192],[0.5,0.19],[0.5,0.188],[0.5,0.186],[0.5,0.185],[0.5,0.184],[0.5,0.183],[0.5,0.184],[0.5,0.185],[0.5,0.186],[0.5,0.188],[0.5,0.19],[0.5,0.192],[0.5,0.194],[0.501,0.195],[0.501,0.196],[0.501,0.197]],"jump":[[0.5,0.268],[0.501,0.304],[0.501,0.337],[0.501,0.352],[0.501,0.331],[0.501,0.292],[0.501,0.255],[0.5,0.229],[0.5,0.213],[0.501,0.205],[0.501,0.201],[0.501,0.199],[0.5,0.196],[0.5,0.193],[0.5,0.192],[0.5,0.193],[0.5,0.194],[0.501,0.195],[0.501,0.198],[0.5,0.202],[0.5,0.207],[0.5,0.212],[0.5,0.217],[0.5,0.221],[0.5,0.225],[0.5,0.23],[0.501,0.248],[0.501,0.286],[0.501,0.342],[0.501,0.396],[0.501,0.422],[0.501,0.413],[0.501,0.383],[0.501,0.346],[0.5,0.307],[0.5,0.27]],"slide":[[0.51,0.195],[0.536,0.236],[0.561,0.311],[0.587,0.4],[0.624,0.47],[0.663,0.521],[0.691,0.555],[0.704,0.571],[0.711,0.578],[0.716,0.583],[0.72,0.585],[0.722,0.586],[0.723,0.583],[0.703,0.542],[0.642,0.43],[0.563,0.321],[0.515,0.287],[0.502,0.279],[0.502,0.245],[0.501,0.197]],"bump":[[0.517,0.21],[0.539,0.233],[0.543,0.234],[0.52,0.207],[0.474,0.178],[0.425,0.158],[0.404,0.144],[0.422,0.137],[0.462,0.156],[0.498,0.194],[0.517,0.216],[0.522,0.221],[0.522,0.22],[0.519,0.216],[0.514,0.211],[0.507,0.206]]};                              // the middle of his head in each picture of each move
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
class Hurt{
  constructor(s){
    this.s=s; this.t=HURT;
    const draw=(k,w,h,f)=>{const c=s.textures.createCanvas(k,w,h);f(c.getContext());c.refresh()};
    draw('twinkle',64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'#fff6c8');r.addColorStop(.25,'rgba(255,226,110,.55)');r.addColorStop(1,'rgba(255,210,60,0)');g.fillStyle=r;g.fillRect(0,0,64,64);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?5:30;g.lineTo(32+q*Math.sin(a),32-q*Math.cos(a))}g.fill()});
    draw('pow',256,256,g=>{const star=(R,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,q=(i%2?r:R)*(i%4?1:.86);g.lineTo(128+q*Math.sin(a),128-q*Math.cos(a))}g.fill()};star(124,74,'#ff7a1a');star(98,58,'#ffd93b');star(66,38,'#fffbe6')});
    const add=(n,k)=>Array.from({length:n},()=>s.add.image(0,0,k,0).setVisible(false));
    this.birds=add(4,'birds'); this.tw=add(6,'twinkle'); [this.pow]=add(1,'pow'); this.all=[...this.birds,...this.tw,this.pow];
    this.red=s.add.image(0,0,'hero-skin',0).setDepth(1.0002).setVisible(false); this.red2=s.add.image(0,0,'hero-skin',0).setDepth(.9991).setVisible(false);
  }
  start(){this.t=0;this.at=null}
  stop(){this.t=HURT}
  get on(){return this.t<HURT}
  redness(){const t=this.t,soft=CALM?0:.14;return clamp(t/.12,0,1)*clamp((HURT-t)/.9,0,1)*(1-soft+soft*Math.cos(3*Math.PI*t))}
  sway(){return this.on&&!CALM?Math.sin(this.t*5)*.05*clamp((HURT-this.t)/.8,0,1):0}
  paint(o,m,step,from,a,tint=0xff4a2a){if(!REDCELL[m.key])return;const k=from.scaleX;o.setTint(tint).setTexture(m.key+'-skin',step).setOrigin(.5,m.foot).setDisplaySize(m.cell[0]*k,m.cell[1]*k).setPosition(from.x,from.y).setRotation(from.rotation).setAlpha(a).setVisible(true)}
  update(dt,S,step,man,H){
    for(const o of this.all)o.setVisible(false); this.red.setVisible(false); this.red2.setVisible(false);
    this.t+=dt; if(!this.on)return;
    const t=this.t,r=this.redness(),sc=man.scaleX,ghost=this.s.ghost;
    this.paint(this.red,S,step,man,r*man.alpha); if(ghost.visible)this.paint(this.red2,this.s.old,ghost.frame.name,ghost,r);
    const[u,v]=HEADS[S.key]?.[step]||[.53,.2],a=(u-.5)*S.cell[0]*sc,b=(v-S.foot)*S.cell[1]*sc,c=Math.cos(man.rotation),n=Math.sin(man.rotation);
    const hx=man.x+a*c-b*n,hy=man.y+a*n+b*c; if(!this.at)this.at={x:hx,y:hy}; const k=1-Math.exp(-14*dt); this.at.x+=(hx-this.at.x)*k; this.at.y+=(hy-this.at.y)*k;
    const X=this.at.x,Y=this.at.y,U=H*.186;         // U: about the width of his head
    const e=t/.45-1,pop=t<.45?1+2.7*e*e*e+1.7*e*e:1, bye=clamp((t-(HURT-.45))/.45,0,1);
    if(t<.28)this.pow.setPosition(man.x,man.y-H*.42).setScale(U*3.4/256*(.5+t*2.4)).setAlpha(clamp((.28-t)/.14,0,1)*.95).setDepth(1.3).setRotation(.2).setVisible(true);
    this.birds.forEach((o,i)=>{
      const th=t*(CALM?2.1:4.3)+i*Math.PI/2,far=Math.sin(th),R=U*1.12*pop*(1+bye*1.1);
      const cell=(i%2)*64+[0,1,2,1][Math.floor(t*22+i*1.7)%4]*16+Math.round((th+Math.PI/2)/(Math.PI/8))%16;
      o.setTexture('birds',cell).setPosition(X+Math.cos(th)*R,Y-U*.55-far*R*.27+Math.sin(t*9+i*2)*U*.05-bye*U*1.4).setScale(U*BIRD/64*Math.max(0,pop)*(1-.16*far)).setAlpha(1-bye).setDepth(far>0?.9985:1.002-far*.001).setVisible(true);
    });
    if(t>.15)this.tw.forEach((o,i)=>{const q=t/.7+i*.37,p=q%1,n=Math.floor(q),g=hash(i,n)*6.283,d=U*(.7+hash(n,i+3)*.8);
      o.setPosition(X+Math.cos(g)*d,Y-U*.4+Math.sin(g)*d*.62-p*U*.25).setScale(U*(.2+.22*hash(i,n+7))/64*Math.sin(Math.PI*p)).setRotation(p*1.2).setAlpha(1-bye).setDepth(1.004).setVisible(true)});
  }
}

const RIM={hit:['#ff4a2e',.55],lotus:['#ff8fc6',.75]};
const JOY={lotus:2.6,power:1.3}, GOLD=0xffbb2e;
class Joy{
  constructor(s){
    this.s=s; this.age={}; this.edge=0;
    const draw=(k,w,h,f)=>{const c=s.textures.createCanvas(k,w,h);f(c.getContext());c.refresh()};
    draw('rays',512,512,g=>{g.translate(256,256);for(let i=0;i<14;i++){g.rotate(Math.PI/7);const r=g.createRadialGradient(0,0,30,0,0,i%2?250:205);r.addColorStop(0,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.moveTo(0,0);g.lineTo(-34,-256);g.lineTo(34,-256);g.fill()}const r=g.createRadialGradient(0,0,0,0,0,190);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.45,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(-256,-256,512,512)});
    draw('wind',16,256,g=>{const r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.7,'rgba(255,250,220,.85)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.moveTo(8,0);g.lineTo(13,200);g.lineTo(8,256);g.lineTo(3,200);g.fill()});
    const add=(n,k,f)=>Array.from({length:n},()=>s.add.image(0,0,k,f).setVisible(false));
    [this.rays]=add(1,'rays'); this.petals=add(20,'reward','petal0'); this.wind=add(18,'wind'); this.tw=add(8,'twinkle');
    [this.skin,this.skin2]=add(2,'hero-skin',0); this.skin.setDepth(1.0003); this.skin2.setDepth(.9992);
    this.all=[this.rays,...this.petals,...this.wind,...this.tw,this.skin,this.skin2];
  }
  start(k){this.age[k]=0}
  stop(){this.age={}}
  update(dt,S,step,man,H){
    for(const o of this.all)o.setVisible(false); const s=this.s,v=s.size(),A=this.age;
    for(const k in JOY)if(A[k]!=null&&(A[k]+=dt)>JOY[k])delete A[k];
    if(s.boost>0)A.mango=(A.mango||0)+dt;else delete A.mango;
    const env=(t,T,out=.6)=>t==null?0:clamp(t/.18,0,1)*clamp((T-t)/out,0,1), L=env(A.lotus,JOY.lotus), W=A.mango==null?0:clamp(A.mango/.2,0,1)*clamp(s.boost/.6,0,1), M=Math.max(W,env(A.power,JOY.power,.5)), most=Math.max(L*.8,M*.85);
    this.edge=L; if(most<=0)return;
    const X=man.x,Y=man.y-H*.5,t=s.t,soft=CALM?1:.93+.07*Math.cos(t*7);
    s.hurt.paint(this.skin,S,step,man,most*.92*soft*man.alpha,GOLD); if(s.ghost.visible)s.hurt.paint(this.skin2,s.old,s.ghost.frame.name,s.ghost,most*.92*soft,GOLD);
    const born=Math.min(1,(A.lotus??1)/.3),grow=1+.25*Math.sin(born*Math.PI);
    this.rays.setPosition(X,Y).setScale(H*1.3*grow/512).setRotation(CALM?0:t*.45).setAlpha(Math.max(L*.95,M*.8)).setTint(L>M?0xff9ccb:0xffe58a).setDepth(.9983).setVisible(true);
    if(L>0){const a=A.lotus;
      this.petals.forEach((o,i)=>{const p=a*.62-i*.03;if(p<0||p>1)return;const th=a*3.4+i*2.4,far=Math.sin(th),R=H*(.22+.2*p);
        o.setFrame('petal'+Math.floor(a*9+i*3)%8).setPosition(X+Math.cos(th)*R,man.y-H*(.05+1.12*p)-far*R*.25).setScale(H*.145/64*(1-.18*far)).setRotation(a*2+i).setAlpha(Math.min(1,Math.sin(Math.PI*p)*2)).setDepth(far>0?.9986:1.003).setVisible(true)});
    }
    if(W>0)this.wind.forEach((o,i)=>{const q=t*2.1+hash(i,4),n=Math.floor(q),d=6.5*(1-(q-n))-.35,m=i%2?1:-1,w=s.at(d,m*(1.15+hash(i,n)*1.7)),y=w.y-v.lane*w.s*(.3+2.6*hash(n,i+9));
      o.setPosition(w.x,y).setRotation(Math.atan2(v.w/2-w.x,-(v.hz-y))+(y<v.hz?0:0)).setScale(w.s*2.2*D/2,w.s*v.lane*1.5/256).setAlpha(W*.8*clamp((6-d)/2,0,1)).setDepth(w.s).setVisible(true)});
    this.tw.forEach((o,i)=>{const q=t/.6+i*.37,p=q%1,n=Math.floor(q);o.setPosition(X+(hash(i,n)-.5)*H*.75,man.y-H*(.1+hash(n,i+3)*.95)+p*H*(M>0?.18:-.08)).setScale(H*(.05+.06*hash(i,n+7))/64*Math.sin(Math.PI*p)).setRotation(p*1.2).setAlpha(most).setDepth(1.004).setVisible(true)});
  }
}

const SND=window.Sound||Object.fromEntries(['wake','music','play','loop','ready','pause','hush','rest'].map(k=>[k,()=>{}]));
class Mission extends Phaser.Scene{
  need(k){                         // which file a picture comes from, and how it is cut into steps
    const m=[RUN,JUMP,SLIDE,BUMP,CARRY].find(m=>m.key===k); if(m)return this.load.spritesheet(k,`img/${k==='jump'?'jump2':k}.webp`,{frameWidth:m.cell[0],frameHeight:m.cell[1]});
    if(k==='birds')return this.load.spritesheet(k,'img/birds.webp',{frameWidth:64,frameHeight:64});
    if(k.endsWith('-skin')){const[w,h]=REDCELL[k.slice(0,-5)];return this.load.spritesheet(k,`img/${k.replace('jump','jump2')}.webp`,{frameWidth:w,frameHeight:h})}
    if(STRIP[k])return this.load.spritesheet(k,`img/${k}.webp`,{frameWidth:STRIP[k][0],frameHeight:STRIP[k][1]});
    this.load.image(k,`img/${k}.webp`);
  }
  fetch(keys,show){                // loads what is missing, then calls back; show gets 0 to 1
    return new Promise((ok,no)=>{
      const left=()=>keys.filter(k=>!this.textures.exists(k)), look=()=>{const l=left();show?.(1-l.length/keys.length);if(!l.length){off();ok()}};
      const bad=f=>{this.asked.delete(f.key);if(keys.includes(f.key)){off();no(f.key)}}, off=()=>{this.textures.off('addtexture',look);this.load.off('loaderror',bad)};
      this.textures.on('addtexture',look); this.load.on('loaderror',bad);
      for(const k of left())if(!this.asked.has(k)){this.asked.add(k);this.need(k)} if(!this.load.isLoading())this.load.start(); look();
    });
  }
  create(){
    this.asked=new Set(); this.load.on('loaderror',f=>this.asked.delete(f.key)); this.load.maxParallelDownloads=8; window.game=this;
    this.input.keyboard?.on('keydown',e=>{if(e.key==='ArrowLeft')this.key=-1;if(e.key==='ArrowRight')this.key=1;if(e.key==='ArrowUp'){this.jump();this.keyUp=1}if(e.key==='ArrowDown'){this.slide();this.keyUp=-1}if(e.key===' '||e.key==='Enter'){if(LEG?.statue)this.press=true;else if(LEG?.ground==='song')this.pick(-1,-1);else if(LEG?.scene)SCENES.poke(this);else this.tap()}});
    this.input.keyboard?.on('keyup',e=>{if(e.key==='ArrowLeft'&&this.key<0||e.key==='ArrowRight'&&this.key>0)this.key=0;if(e.key==='ArrowUp'||e.key==='ArrowDown')this.keyUp=0;if(e.key===' '||e.key==='Enter')this.press=false});
    this.fetch(BASE).catch(()=>{}).then(()=>{if($('start').hidden)SND.rest(false)});      // his moves come in quietly while the mission list shows
  }
  forget(m){                       // pictures that only other missions need leave the phone's memory when a new mission opens
    if(!this.man)return; const keep=new Set([...BASE,...EXTRA,...m.pictures,...(m.later||[])]),gone=new Set(MISSIONS.flatMap(q=>[...q.pictures,...(q.later||[])]).filter(k=>!keep.has(k)&&this.textures.exists(k))); if(!gone.size)return;
    this.ground?.destroy(); this.ground=null; this.laid=null; for(const o of[this.man,this.ghost])if(gone.has(o.texture.key))o.setTexture('hero',0); for(const o of this.children.list)if(o.texture&&gone.has(o.texture.key)){o.setVisible(false).setTexture('drop');o.kind=null} for(const k of gone){this.textures.remove(k);this.asked.delete(k)}
  }
  cutOut(m){                       // marks the pieces on the sheets that have arrived
    for(const a of m.atlases){if(!this.textures.exists(a))continue;const t=this.textures.get(a);if(STRIP[a]){for(let i=0;i<12;i++)this.piece[a+i]={a,w:STRIP[a][0],h:STRIP[a][1],foot:.955,as:i};continue}for(const[k,[x,y,w,h,foot,ax]]of Object.entries(ATLAS[a])){if(!t.has(k))t.add(k,0,x,y,w,h);this.piece[k]={a,w,h,foot,ax}}}
  }
  async ready(n){                  // waits for the pictures of part n, if they are not here yet
    for(let i=0;;i++){const need=(M.legs[n].needs||[]).filter(k=>!this.textures.exists(k));if(!need.length)return this.cutOut(M);if(i)await new Promise(r=>setTimeout(r,1500));$('veil').firstElementChild.textContent='One moment';$('veil').classList.add('load');bar5('veil',0,!i);await this.fetch(need,p=>bar5('veil',p)).catch(()=>{})}
  }
  async open(m,show){              // everything one mission needs before it can start
    this.forget(m); await this.fetch([...BASE,...m.pictures],show); if(!this.man)this.build(); prepare(m);
    this.piece={}; this.cutOut(m);
    for(const[k,a]of Object.entries(ALIAS))if(this.piece[a])this.piece[k]={...this.piece[a],as:a};
    this.piece.firefly={a:'twinkle0',w:64,h:64,foot:1,as:'__BASE'}; this.piece.bolt={a:'boltpic',w:128,h:512,foot:.96,as:'__BASE'}; for(const k of['bub','orb'])this.piece[k]={a:k+'pic',w:128,h:128,foot:1,as:'__BASE'};
    this.fetch([...(m.later||[]),...EXTRA]).then(()=>{if(this.mission===m)this.cutOut(m);for(const[k,[x,y,w,h]]of Object.entries(ATLAS.reward)){const t=this.textures.get('reward');if(!t.has(k))t.add(k,0,x,y,w,h)}this.hurt??=new Hurt(this);this.joy??=new Joy(this)}).catch(()=>{});   // the pictures for hits and big rewards come after, so they never make him wait
  }
  build(){
    const draw=(k,w,h,f)=>{const c=this.textures.createCanvas(k,w,h);f(c.getContext());c.refresh()};
    draw('twinkle0',64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,'#ffffff');r.addColorStop(.18,'#fffbc0');r.addColorStop(.4,'rgba(255,222,70,.6)');r.addColorStop(1,'rgba(255,190,30,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
    draw('drop',32,32,g=>{const r=g.createRadialGradient(13,12,1,16,16,14);r.addColorStop(0,'#ffffff');r.addColorStop(.6,'rgba(235,248,255,.95)');r.addColorStop(1,'rgba(190,225,245,0)');g.fillStyle=r;g.fillRect(0,0,32,32)});
    draw('ring',256,96,g=>{g.translate(128,48);g.scale(1,.36);for(const[R,w,c]of[[104,26,'rgba(255,240,150,.35)'],[104,10,'#fff3a8'],[62,8,'rgba(255,240,150,.8)']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,R,0,7);g.stroke()}});
    draw('boltpic',128,512,g=>{const P=[[70,0],[44,130],[78,170],[38,300],[74,336],[58,498]];g.lineJoin=g.lineCap='round';for(const[w,c]of[[40,'rgba(190,150,255,.22)'],[24,'rgba(215,190,255,.5)'],[11,'#fff7c9'],[5,'#ffffff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();P.forEach(([x,y])=>g.lineTo(x,y));g.stroke()}});
    draw('bubpic',128,128,g=>{const r=g.createRadialGradient(64,64,26,64,64,61);r.addColorStop(0,'rgba(190,234,255,.34)');r.addColorStop(.72,'rgba(140,212,250,.62)');r.addColorStop(.93,'rgba(238,251,255,.98)');r.addColorStop(1,'rgba(238,251,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(43,38,15,8,-.7,0,7);g.fill();g.beginPath();g.arc(86,92,5,0,7);g.fill()});
    draw('orbpic',128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,63);r.addColorStop(0,'#ffffff');r.addColorStop(.36,'#fff2a8');r.addColorStop(.6,'#ffb52e');r.addColorStop(.68,'rgba(255,170,40,.55)');r.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=r;g.fillRect(0,0,128,128);g.fillStyle='#b8430c';for(const m of[-1,1]){g.beginPath();g.moveTo(64,64+m*31);g.lineTo(64-17,64+m*11);g.lineTo(64+17,64+m*11);g.fill();g.fillRect(58,m>0?64:51,12,13)}});
    this.boss=this.add.image(0,0,'hero').setVisible(false); this.lips=this.add.image(0,0,'hero').setVisible(false);      // the golden mountain or Surasa, and her lips seen from inside
    this.foam=Array.from({length:3},()=>this.add.image(0,0,'drop').setVisible(false)); this.sprays=Array.from({length:6},()=>this.add.image(0,0,'drop').setVisible(false)); this.bits=Array.from({length:16},()=>({s:this.add.image(0,0,'drop').setVisible(false),age:9}));
    this.hills=this.add.image(0,0,'hero').setOrigin(.5,1); this.sky2=this.add.image(0,0,'hero').setOrigin(.5,1).setDepth(.0005).setVisible(false); this.ground=null;
    this.back=this.add.image(0,0,'hero').setDepth(.0002).setVisible(false); this.back2=this.add.image(0,0,'hero').setDepth(.0003).setVisible(false);
    this.haze=this.add.graphics().setDepth(.05);
    this.rows=[['near',1.3,26,68],['low',1.75,20,20],['far',2.3,16,16],['high',3.1,10,12],['more',3.1,10,12],['top',3.1,10,12]].map(([row,gap,n,most])=>({row,gap,n,list:Array.from({length:most},()=>this.add.image(0,0,'things').setVisible(false))}));
    this.pool=[]; this.live=[]; this.pops=[]; for(let i=0;i<6;i++)this.pops.push(this.add.text(0,0,'',{fontFamily:'"Baloo 2",sans-serif',fontStyle:'800',color:'#fff',stroke:'#7a3a00',strokeThickness:8,fontSize:44}).setOrigin(.5).setDepth(30).setVisible(false));
    this.drops=Array.from({length:14},()=>this.add.image(0,0,'drop').setDepth(1.2).setVisible(false)); this.rings=Array.from({length:6},()=>this.add.image(0,0,'ring').setVisible(false));
    this.man=this.add.sprite(0,0,RUN.key,0).setDepth(1); this.ghost=this.add.sprite(0,0,RUN.key,0).setDepth(.999).setVisible(false);   // ghost: the last picture of the move before, so moves join softly
    draw('petal',32,32,g=>{const r=g.createLinearGradient(4,4,28,28);r.addColorStop(0,'#ffd0a0');r.addColorStop(1,'#f0683a');g.fillStyle=r;g.beginPath();g.moveTo(16,1);g.bezierCurveTo(30,8,28,26,16,31);g.bezierCurveTo(4,26,2,8,16,1);g.fill()});
    draw('zpic',64,64,g=>{g.font='800 58px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=9;g.strokeStyle='#2b2350';g.strokeText('z',32,30);g.fillStyle='#ffffff';g.fillText('z',32,30)});
    this.sparks=Array.from({length:16},()=>this.add.image(0,0,'twinkle0').setBlendMode(Phaser.BlendModes.ADD).setVisible(false)); this.zeds=Array.from({length:4},()=>this.add.image(0,0,'zpic').setVisible(false));      // glows and sleeping letters, handed out anew every moment
    draw('puff6',128,128,g=>{for(const[x,y,r]of[[64,70,46],[42,56,30],[84,50,32],[62,40,30]]){const q=g.createRadialGradient(x-r*.2,y-r*.3,r*.1,x,y,r);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.6,'rgba(238,236,250,.6)');q.addColorStop(1,'rgba(220,214,244,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}});
    draw('wave6',256,72,g=>{g.translate(128,36);g.scale(1,.24);for(const[R,w,c]of[[116,9,'rgba(214,236,255,.55)'],[84,12,'rgba(236,247,255,.8)'],[48,14,'rgba(255,255,255,.95)']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,R,0,7);g.stroke()}});
    this.fires=Array.from({length:8},()=>this.add.image(0,0,'drop').setVisible(false)); this.torch=this.add.image(0,0,'drop').setVisible(false); this.embers=Array.from({length:7},()=>this.add.image(0,0,'drop').setVisible(false));      // small fires on things in his way, the fire on his tail, and its sparks
    this.wedge=this.make.graphics({},false); this.cut=this.wedge.createGeometryMask().setInvertAlpha(true);
    this.scale.on('resize',()=>this.drawBack(true));
  }
  spark(){return this.sparks[this.lit5++]?.setTint(0xffffff)} zed(){return this.zeds[this.nap5++]}
  dress(s,k){const p=this.piece[k];if(s.kind!==k||s.texture.key!==p.a){s.kind=k;s.setTexture(p.a,p.as??k)}return s.setOrigin(.5,p.foot)}
  arrived(m){                      // is this move really there? reads one spot in the middle of his body
    const q=this.textures.get(m.key).source[0],gl=this.sys.game.renderer.gl; if(!q?.glTexture||gl.isContextLost())return true;
    const w=q.glTexture.width,h=q.glTexture.height,cols=Math.floor(q.width/m.cell[0]),n=m.steps-1,x=(n%cols+.5)*m.cell[0]/q.width,y=(Math.floor(n/cols)+m.foot-.45*m.size/m.cell[1])*m.cell[1]/q.height,f=this.look5??=gl.createFramebuffer(),was=gl.getParameter(gl.FRAMEBUFFER_BINDING),px=new Uint8Array(4);
    gl.bindFramebuffer(gl.FRAMEBUFFER,f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,q.glTexture.webGLTexture,0); const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE; if(ok)gl.readPixels(Math.floor(x*w),Math.floor(y*h),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px); gl.bindFramebuffer(gl.FRAMEBUFFER,was); return ok&&px[3]>60;
  }
  sure(){                          // one move after the other
    const L=[RUN,JUMP,SLIDE,BUMP,CARRY,FLY,STILL].filter(m=>this.textures.exists(m.key)),m=L[this.turn5=((this.turn5??-1)+1)%L.length]; if(!m||this.arrived(m))return; const q=this.textures.get(m.key).source[0],T=q.glTexture,k=Math.max(.25,.6*T.width/q.width);
    const c=document.createElement('canvas'); c.width=Math.round(q.width*k); c.height=Math.round(q.height*k); c.getContext('2d').drawImage(q.image,0,0,c.width,c.height); T.update(c,c.width,c.height,T.flipY,T.wrapS,T.wrapT,T.minFilter,T.magFilter,T.format); this.mended=(this.mended||0)+1;
  }
  hush(){clearTimeout(this.quiet);$('say').style.opacity=0}
  shift6(d){if(!LEG.swing)return 0;const q=clamp(d,0,16);return .040*q*Math.sin(this.t%628.3185*.75+q*.30)*this.size().lane/(1+Math.max(d,-.6))}      // how far the rope bridge has swung to the side, at this distance
  fire6(o,d,x,up,big){const s=this.fires[this.lit6++];if(!s)return;if(d<-.5||o.gone){s.setVisible(false);return}const k=LIVE.blaze(this.t,hash(o.z,x));this.dress(s,k);this.place(s,k,d,x,up,big).setDepth(o.s.depth+.0005).setTint(0xffffff).setFlipX(x>0).setVisible(true);if(d<0)s.alpha*=clamp(1+(d+.02)/.22,0,1)}
  burn(v,S,step,x,y,scale,turn,H){  // the fire at the end of his tail, wherever the tail is in this step, its light on the ground and the sparks it leaves behind
    const on=LEG.lit&&TUFT[S.key]; this.torch.setVisible(!!on); if(!on){this.embers.forEach(e=>e.setVisible(false));return}
    const[tx,ty]=TUFT[S.key][step]||TUFT[S.key][0],X=tx*S.size*scale,Y=ty*S.size*scale,c=Math.cos(turn),n=Math.sin(turn),px=x+X*c-Y*n,py=y+X*n+Y*c;
    this.torch.setTexture('torch',Math.floor(this.t*13)%12).setOrigin(.5,.93).setScale(H*.37/228).setPosition(px,py+H*.012).setRotation(.30+.07*Math.sin(this.t*2.7)+turn*.6-clamp(this.vx*.05,-.25,.25)).setDepth(1.0008).setAlpha(this.fade<1?.6+.4*this.fade:1);
    const g=this.spark(); if(g)g.setPosition(px+H*.03,py-H*.10).setScale(H*.42/64*(1+.05*Math.sin(this.t*9))).setTint(0xff8426).setAlpha(.55).setDepth(1.0004).setVisible(true);
    this.pool5=[this.x+X/v.lane*.9,-.02,1.15,.26]; this.glow=(.50+.05*Math.sin(this.t*8))*(1-.6*clamp(this.air*2,0,1));
    this.embers.forEach((e,i)=>{const q=this.t*1.25+i/7,u=q%1,j=Math.floor(q);e.setPosition(px+H*(.05+.20*u*(hash(j,i)-.25)+.03*Math.sin(u*9+i)),py-H*(.10+.42*u)+H*.10*u*u).setScale(H*.030*(1-u*.7)/16).setTint(hash(j,i+9)>.5?0xffc23c:0xff7a22).setAlpha(clamp(u*8,0,1)*(1-u)).setDepth(1.0009).setVisible(this.playing)});
  }
  fresh(){M=this.mission;this.points=0;this.fruits=0;this.found=0;this.bumps=0;this.taken=new Set();this.row=0;this.twice=0;this.leg(0)}
  leg(i,z=0,join=false){           // go to part i of the mission. join: he runs straight on, so nothing on the screen may jump
    if(join){this.swap(this.look());this.shift=this.dist}else this.shift=0;
    this.legNo=i; LEG=M.legs[i]; SND.music(LEG.ground!=='song'); SND.loop('fire-loop',!!(LEG.lit||LEG.scene)); this.risen=false; PLACES=LEG.places; TRAIL=LEG.items; END=LEG.END; this.isles=LEG.list; this.sun=1; this.slips=0; this.hold=0; this.caughtSun=false;
    this.body=LEG.hero==='carry'?CARRY:LEG.hero==='fly'?FLY:RUN;
    this.wade=LEG.ground==='sea'; this.out=LEG.out||FAR; this.pool5=[0,0,1,1]; this.glow=0; this.watching=0; this.press=this.frozen=false; this.calm=this.stirred=0; this.spring=1; this.tiny=LEG.ground==='mouth'; this.evening=!!LEG.sun&&!this.tiny;      // wade: the part where he grows; tiny: inside Surasa's mouth
    this.grow=0; this.big=0; this.power=1; this.waiting=false; this.dive=-1; this.phase=0; this.far=9; if(!join)this.deep=DEEP[LEG.ground]||1;
    this.drawBack(); this.from(z,join); $('sun').hidden=!LEG.sun; $('clock').textContent=LEG.clock||'Sunset'; $('power').hidden=!this.wade&&!LEG.statue; if(LEG.statue){const e=$('power');$('powerword').textContent=e.word='Statue';e.className='';e.ready=null;e.style.setProperty('--p','100%');e.full=100} for(const q of this.rows)q.list.forEach(s=>s.setVisible(false)); for(const q of[...this.sparks,...this.zeds])q.setVisible(false); for(const q of[...this.fires,...this.embers,this.torch])q.setVisible(false); if(LEG.ground==='song')this.meet(); else if(LEG.scene)SCENES.begin(this); else this.stage?.forEach(s=>s.setVisible(false));
    if(LEG.hint)setTimeout(()=>LEG&&this.playing&&this.say(LEG.hint),2300);
  }
  from(z,join){                    // start of a place
    const was=join?{x:this.x,goal:this.goal,vx:this.vx,lean:this.lean,held:this.held,key:this.key,speed:this.speed,fade:this.fade,old:this.old,t:this.t,boost:this.boost,fy:this.air*TALL*.95-.1}:null;
    Object.assign(this,{dist:z,x:0,goal:0,vx:0,fy:1.3,goalY:1.3,vy:0,lean:0,held:false,key:0,keyUp:0,air:0,cycle:0,mv:null,want:null,jt:0,fade:1,step:0,old:this.body,speed:0,safe:0,danger:0,boost:0,push:0,zone:-1,t:0,wet:9,playing:true,over:false,leaving:false,told:false,slow:0},was);
    if(!join){this.jumpLight=true;this.sky=null} for(const o of[this.boss,this.lips,...this.foam,...this.sprays,...this.bits.map(b=>b.s)])o.setVisible(false); this.bits.forEach(b=>b.age=9); this.man.setVisible(true).setCrop(); this.ghost.setCrop(); this.live.forEach(o=>this.free(o)); this.live=[]; this.next=TRAIL.findIndex(o=>o.z>z+3); if(!join)this.ghost.setVisible(false); this.hurt?.stop(); this.joy?.stop(); $('near').className=''; $('boost').style.opacity=this.boost>0?1:0; this.show();
  }
  free(o){o.s.setCrop().clearTint().setVisible(false).setRotation(0).setAlpha(1).setFlipX(false);this.pool.push(o.s)}
  show(){$('points').textContent=this.points;$('flowers').textContent=this.found+'/'+M.prizes;$('twice').style.display=this.twice>0?'block':'none'}
  say(t,ms=1900){$('say').textContent=t;$('say').style.opacity=1;clearTimeout(this.quiet);this.quiet=setTimeout(()=>$('say').style.opacity=0,ms)}
  steer(px,py=0){const l=this.size().lane;this.stirred+=Math.hypot(px,py);if(this.frozen)return;this.goal=clamp(this.goal+px*D/l*GAIN,-EDGE,EDGE);if(this.body===FLY)this.goalY=clamp(this.goalY-py*D/l*GAIN,.1,3)}
  jump(){if(LEG?.scene){if(this.act&&this.playing&&!this.paused)this.act.up=true;return}this.start(JUMP)} slide(){if(this.body===RUN)this.start(SLIDE)}
  start(m){if(!this.playing||this.body===FLY||this.wade||this.frozen||LEG.ground==='song'||LEG.scene)return;if(!this.mv||this.mv!==BUMP&&this.jt>(m===this.mv?.85:.2)){this.swap(this.look());this.mv=m;this.jt=0}else if(this.mv!==BUMP)this.want=m}   // a swipe near the end of a move is remembered; a jump cuts a slide short, and a slide pulls him down out of a jump
  look(){return this.frozen?STILL:this.body===RUN?this.wade?RUN:this.mv||RUN:this.body}
  tap(){
    if(!this.playing||this.paused||!this.wade||this.dive>=0)return;
    if(this.waiting){this.waiting=false;this.dive=0;this.say('Small as a thumb!');return}
    if(this.power>=1&&this.grow<3){this.grow++;this.power=0;this.safe=Math.max(this.safe,.5);this.joy?.start('power');this.say(LEG.grows[this.grow-1]);if(!CALM)this.cameras.main.shake(260,.006)}
  }
  world(){return .715**this.big}   // the bigger he is, the smaller everything around him looks
  smash(o){                        // a rock breaks against him
    const p=30*(this.twice>0?2:1); this.points+=p; if(this.twice>0)this.twice--; this.power=Math.min(1,this.power+.16); this.show(); this.taken.add(o.src);
    const q=this.pops.find(q=>!q.visible); if(q){q.setText('+'+p).setPosition(o.s.x,o.s.y-60*D).setVisible(true).setScale(D/2*1.1).setAlpha(1);q.age=0}
    const L=this.size().lane,free=this.bits.filter(b=>b.age>1).slice(0,8); free.forEach((b,i)=>{const a=-Math.PI*(.08+.84*i/7);this.dress(b.s,'shard');b.s.setOrigin(.5,.5).setVisible(true).setAlpha(1).setDepth(1.1);Object.assign(b,{age:0,x:o.s.x,y:o.s.y-o.s.displayHeight*.45,vx:Math.cos(a)*L*(3+2*hash(i,o.z)),vy:Math.sin(a)*L*(4+2.5*hash(o.z,i)),turn:(hash(i,3)-.5)*14,size:L*WIDE.shard*(.5+.55*hash(i,8))/this.piece.shard.w})});
    if(!CALM)this.cameras.main.shake(110,.005); this.free(o); o.dead=true;
  }
  leap(high){this.swap(this.look());this.spring=high;this.mv=JUMP;this.jt=0;this.want=null}      // thrown up by something soft
  bonus(p,words){this.points+=p;this.show();if(words)this.say(words);const v=this.size(),a=this.at(0,this.x);this.pop(p,a.x,a.y-v.man*.98)}
  pop(p,x,y,big=1.25){const l=this.said; if(l?.visible&&l.age<.5&&p<=20&&l.sum<=160&&Math.abs(x-l.x)<this.size().lane&&Math.abs(y-l.y)<this.size().lane*1.6){l.sum+=p;l.age=Math.min(l.age,.10);l.setText('+'+l.sum);return}const q=this.pops.find(q=>!q.visible);if(q){q.setText('+'+p).setPosition(x,y).setVisible(true).setScale(D/2*big).setAlpha(1);q.age=0;q.sum=p;this.said=q}}
  startle(){                       // seen while he moved: a hop back into the dark. It costs nothing but the 'no bumps' points
    SND.play('guard');this.bumps++;this.row=0;this.twice=0;this.show();this.swap(this.look());this.mv=BUMP;this.jt=0;this.want=null;this.push=.62;this.safe=1.2;this.seen5=(this.seen5||0)+1;this.say(this.seen5>1?'“Only a monkey!” Hold still when he looks':'“Eh? Only a monkey!”');if(!CALM)this.cameras.main.shake(140,.005)
  }
  freeze(still,dt){                // 'Statue!': the round button, or a finger that rests while a guard looks
    this.stirred*=Math.exp(-dt*7); this.calm=this.held&&this.stirred<(this.frozen?9:3)?this.calm+dt:0; const can=this.playing&&!still&&this.air<=.02&&!this.mv, on=can&&(this.press||this.watching>0&&this.calm>.16);
    if(on!==this.frozen){this.swap(this.look());this.frozen=on;if(on){this.goal=this.x;this.vx=0}}
    const e=$('power'),r=this.playing&&this.watching>0&&!this.frozen; if(e.ready!==r)e.className=(e.ready=r)?'on':'';
  }
  swap(from){this.ghost.setTexture(from.key,this.step).setVisible(true);this.old=from;this.fade=0;this.soft=0}
  edge(){
    const h=this.hurt,k=h?.on?'hit':'lotus',a=k==='hit'?clamp(h.t/.15,0,1)*clamp((HURT-h.t)/.9,0,1):this.boost>0?0:this.joy?.edge||0,e=$('edge');
    if(k!==this.edgeKind&&a>0){this.edgeKind=k;e.style.setProperty('--c',RIM[k][0])} const o=(a*RIM[k][1]).toFixed(3); if(o!==this.edgeNow)e.style.opacity=this.edgeNow=o;
  }
  hit(o){
    this.bumps++; this.slips++; this.row=0; this.twice=0; this.show(); const carry=this.body===CARRY;
    if(o?.t==='elephant'){this.push=1;this.say('Swipe down to slide under Airavata!')}else if(o&&!carry){o.gone=1;o.dir=this.x>=o.x?-1:1}else if(o){o.gone=1;o.dir=this.x>=o.x?-1:1}
    if(this.wade)this.slow=1;else{this.swap(this.look());this.mv=BUMP;this.jt=0} this.want=null; this.safe=1.5; this.joy?.stop();
    if(!o){this.wet=0;const v=this.size();this.drops.forEach((q,i)=>{q.a=hash(i,this.bumps)*6.283;q.r=v.lane*(.3+hash(i,7)*.8);q.up=v.lane*(.5+hash(i,3)*1.1)})}
    if(o)SND.play('hit-birds'); if(!carry&&o)this.hurt?.start(); if(!CALM)this.cameras.main.shake(140,.006);
    if(LEG.sun)this.sun-=.07;
    if(M.chaser){if(this.danger>0){this.playing=false;setTimeout(()=>this.caught(),650)}else{this.danger=6;$('near').className='on'}}
    else if(!LEG.sun&&this.slips>=M.tries){this.playing=false;setTimeout(()=>this.caught(),700)}
    else if(!LEG.sun&&this.slips===M.tries-1&&o?.t!=='elephant')this.say('Careful, one more and we try again');
  }
  take(o){
    this.taken.add(o.src);
    if(o.t==='goldmango'){this.hurt?.stop();this.boost=5;$('boost').style.opacity=1;this.free(o);o.dead=true;return}
    const prize=M.prize.kinds.includes(o.t); if(prize||o.t==='orb'){this.hurt?.stop();this.joy?.start(prize?'lotus':'power')} if(this.wade)this.power=Math.min(1,this.power+.035); if(FOUND[o.t])this.say(FOUND[o.t]);
    const many=this.twice>0?2:1,p=FRUIT[o.t]*many; this.points+=p; if(this.twice>0)this.twice--; else if(++this.row>=10){this.row=0;this.twice=10;}
    if(prize)this.found++; else this.fruits++; this.show();
    this.pop(p,o.s.x,o.s.y-20*D,p>=50?1.25:.85)
    this.free(o);o.dead=true;
  }
  caught(){$('near').className='';card('again',this)}
  size(){const w=this.scale.width,h=this.scale.height;return{w,h,hz:h*.34,base:h*.86,lane:w*.29,man:Math.min(h*.36,w*.78),rise:clamp(h*JUMP.rise/(Math.min(h*.36,w*.78)*JUMP.high*.95),.9,1.25)}}
  at(d,x){const v=this.size(),s=1/(1+d);return{s,y:v.hz+(v.base-v.hz)*s,x:v.w/2+x*v.lane*s}}      // d: distance ahead of him
  clear(s,d){if(d>=0)return 1;const m=this.man;return Math.abs(s.x+(.5-s.originX)*s.displayWidth-m.x)<s.displayWidth*.5+this.size().lane*.62?clamp(1+(d+.02)/.22,0,1):1}
  place(s,k,d,x,up=0,big=1){const v=this.size(),p=this.at(d,x);if(LEG.swing&&s!==this.boss&&Math.abs(x)<2.3&&up!=='sea')p.x+=this.shift6(d); if(up==='sea')up=LEG.drop?-LEG.drop:(1-this.deep)*(v.base-v.hz)/v.lane;      // 'sea': down on the water
    if(LEG.round&&Math.abs(x)<2.3&&up<3)up-=ROUND(x);
    return s.setPosition(p.x,p.y-up*v.lane*p.s).setScale(p.s*v.lane*WIDE[k]*big/this.piece[k].w).setDepth(p.s).setAlpha(clamp(this.tiny?(this.far-d-.25)*3:(this.out-d)*(this.out<FAR?.9:.45),0,1))}
  drawBack(again){
    if(!this.haze||!LEG)return; const{w,h,hz,base,lane}=this.size(),uniforms={},g=LEG.ground; if(LEG.edge){const t=LEG.edge[0]/((base-hz)/lane-LEG.edge[1])*(h-hz);this.wedge.clear().fillStyle(0xffffff).fillTriangle(w/2,hz,w/2-t,h,w/2+t,h)} this.rows.forEach(q=>q.list.forEach(s=>s.setMask(LEG.edge&&LEG.edge[2][q.row]?this.cut:null))); this.hazed=null; const same=this.ground&&!again&&OCEAN[g]&&this.laid===g; this.laid=g; if(!same){this.ground?.destroy();this.ground=null}
    const full=(s,k)=>{s.setVisible(!!k);if(k){s.setTexture(k);s.fit=Math.max(w*1.12/s.width,h*1.06/s.height);s.setScale(s.fit).setPosition(w/2,h/2).setAlpha(1)}}; full(this.back,LEG.back); full(this.back2,LEG.night); this.back2.setAlpha(0);
    const flat=!LEG.back; this.hills.setVisible(flat); this.haze.setVisible(flat&&!WHOLE[g]); if(!flat){this.sky2.setVisible(false);return} if(same)return;
    if(g==='path'){NUMS.forEach(k=>uniforms[k]={type:'1f',value:0}); COLS.forEach(k=>uniforms[k]={type:'3f',value:{x:1,y:1,z:1}});
      this.ground=this.add.shader(new Phaser.Display.BaseShader('ground',GROUND,undefined,uniforms),w/2,h/2,w+4,h,['path','grass',PLACES[0].path||'dirt'])}
    else if(OCEAN[g]){for(const k of['uH','uW','uHz','uBase','uLane','uDist','uTime','uEnd','uTurn','uShut','uFar','uWorld','uDeep'])uniforms[k]={type:'1f',value:0};uniforms.uGlow={type:'1f',value:0};uniforms.uFire={type:'1f',value:0};uniforms.uPool={type:'4f',value:{x:0,y:0,z:1,w:1}};uniforms.uHaze={type:'3f',value:{x:1,y:1,z:1}};uniforms.uI={type:'4fv',value:new Float32Array((SPOTTED[g]?SPOTS:HOLES)*4)};
      this.ground=this.add.shader(new Phaser.Display.BaseShader('ocean-'+g,GROUND3(g),undefined,uniforms),w/2,h/2,w+4,h,OCEAN[g])}
    else{for(const k of['uH','uW','uHz','uBase','uLane','uDist','uTime','uKind','uStorm'])uniforms[k]={type:'1f',value:0};uniforms.uHaze={type:'3f',value:{x:1,y:1,z:1}};uniforms.uI={type:'4fv',value:new Float32Array(ISLES*4)};
      this.ground=this.add.shader(new Phaser.Display.BaseShader('ground2',GROUND2,undefined,uniforms),w/2,h/2,w+4,h,[{lake:'leaftop',steps:'stonetop',cloud:'cloudtop',light:'cloudtop'}[g]])}
    this.ground.setDepth(.001);
  }
  light(dt,v){
    const i=placeAt(this.dist-1.7),A=PLACES[i],B=PLACES[i+1]||A,here=PLACES[placeAt(this.dist+3)],flat=!LEG.back;
    if(flat&&this.sky!==here.sky&&this.textures.exists(here.sky)){if(!this.sky||!this.playing){this.sky=here.sky;this.hills.setTexture(here.sky);this.sky2.setVisible(false)}else if(!this.sky2.visible){this.sky2.setTexture(here.sky).setAlpha(0).setVisible(true)}}
    if(this.sky2.visible){this.sky2.setAlpha(Math.min(1,this.sky2.alpha+dt/2.5));if(this.sky2.alpha>=1){this.sky=this.sky2.texture.key;this.hills.setTexture(this.sky);this.sky2.setVisible(false)}}
    const q=this.jumpLight?1:1-Math.exp(-dt*1.2); if(this.jumpLight){this.air3=[...here.haze];this.skin=null;this.storm=here.storm||0} this.jumpLight=false; this.air3=this.air3.map((c,j)=>c+(here.haze[j]-c)*q); this.storm+=((here.storm||0)-this.storm)*q;
    const dusk=this.evening?smooth(1-this.sun):0, man=here.man, mc=[man>>16,man>>8&255,man&255]; this.skin??=[...mc]; this.skin=this.skin.map((c,j)=>c+(mc[j]-c)*q); const t=this.skin.map((n,j)=>Math.round(n*(1-dusk*[.22,.26,.08][j]))),tint=t[0]<<16|t[1]<<8|t[2]; this.man.setTint(tint); this.ghost.setTint(tint);
    const dim=n=>Math.round(255*(1-n)),veil=dusk||this.storm*.8; this.shadeTint=dim(veil*.42)<<16|dim(veil*.50)<<8|dim(veil*.22); this.hills.setTint(this.shadeTint); this.sky2.setTint(this.shadeTint); if(!flat)return;
    const c=this.air3.map((n,j)=>Math.round(Math.min(1,n)*255*(1-dusk*[.4,.45,.2][j]))),hex=c[0]<<16|c[1]<<8|c[2];
    if(this.hazed!==hex){this.hazed=hex;this.haze.clear().fillGradientStyle(hex,hex,hex,hex,0,0,.75,.75).fillRect(0,v.hz-v.lane*.34,v.w,v.lane*.34).fillGradientStyle(hex,hex,hex,hex,.75,.75,0,0).fillRect(0,v.hz,v.w,v.lane*.3)}
    if(!this.ground)return; const set=(k,n)=>this.ground.setUniform(k+'.value',n),col=(k,a)=>set(k,{x:a[0],y:a[1],z:a[2]});
    if(LEG.ground==='path'){
      [v.h,v.w,v.hz,v.base,v.lane,this.dist%38.4,LIGHT,A===B?99:B.at-this.dist,this.t%628.3185,A.earth,B.earth,A.water,B.water].forEach((n,j)=>set(NUMS[j],n));
      col('uGrassA',A.grass);col('uGrassB',B.grass);col('uLightA',A.light);col('uLightB',B.light);col('uHazeA',A.haze);col('uHazeB',B.haze);
    }else if(OCEAN[LEG.ground]){
      const W=this.world(); [['uH',v.h],['uW',v.w],['uHz',v.hz],['uBase',v.base],['uLane',v.lane],['uDist',this.wade?this.phase*W:this.dist+this.shift],['uTime',this.t%628.3185],['uEnd',this.body===FLY?-99:END],['uTurn',PLACES[1]?.at??999],['uShut',this.tiny?smooth(1-this.sun):0],['uFar',this.far],['uWorld',1/W],['uDeep',this.deep],['uGlow',this.glow],['uFire',LEG.fire?LEG.fire[2]+(LEG.fire[3]-LEG.fire[2])*smooth(clamp((this.dist-LEG.fire[0])/(LEG.fire[1]-LEG.fire[0]),0,1)):0]].forEach(([k,n])=>set(k,n)); col('uHaze',c.map(n=>n/255)); set('uPool',{x:this.pool5[0],y:this.pool5[1],z:this.pool5[2],w:this.pool5[3]});
      const a=this.ground.getUniform('uI').value; a.fill(0); let n=0; if(SPOTTED[LEG.ground]){for(const o of this.isles){const d=o.z-this.dist;if(d<-1.9)continue;if(d>FAR+2||n>=SPOTS)break;a.set([o.x,d,o.rx,o.rz],4*n++)}} else for(const q of LEG.holes||[])if(q[3]>this.dist-1&&q[2]<this.dist+FAR+2&&n<HOLES)a.set(q,4*n++);
    }else{
      [['uH',v.h],['uW',v.w],['uHz',v.hz],['uBase',v.base],['uLane',v.lane],['uDist',this.dist],['uTime',this.t%628.3185],['uKind',KIND[LEG.ground]],['uStorm',Math.max(this.storm,dusk*.9)]].forEach(([k,n])=>set(k,n)); col('uHaze',c.map(n=>n/255));
      if(this.isles){const a=this.ground.getUniform('uI').value;a.fill(0);let n=0;for(const o of this.isles){const d=o.z-this.dist;if(d<-1.9)continue;if(d>FAR+2||n>=ISLES)break;a.set([o.x,d,o.rx,o.rz],4*n++)}}
    }
  }
  scenery(){
    const W=this.world(); const goal=LEG.boss?.goal?END+LEG.boss.z-.1:1e9; this.rows.forEach((q,r)=>{const{row,list}=q,own=LEG.gaps?.[row],gap=own||q.gap,off=LEG.off?.[row]||0,count=own?Math.min(list.length,(Math.ceil(17/gap)+(LEG.at?.[row]?1:0))*2):q.n,first=Math.floor((this.dist-.6-off)/gap);if(r>2&&!PLACES[0][row])return;list.forEach(s=>s.setVisible(false));
      for(let i=0;i<count;i++)((i)=>{const right=i%2,n=first+(i>>1),z=LEG.at?.[row]?n*gap+LEG.at[row][right]:(n+(LEG.even?0:right*.5))*gap+off,d=z-this.dist;if(d<-.62||d>this.out||n<0||z>goal&&(LEG.boss.wall||LEG.round&&r<2)||LEG.join&&z>END-.4)return; const slot=((n%(count>>1))*2+right),s=list[slot],p=PLACES[placeAt(z)],m=right?1:-1;
        if(p.water&&(z-p.at<1.5)&&row==='low')return; if(LEG.ground==='path'&&z>END-3&&z<END+4&&row!=='far')return;
        const j=hash(n,m+r*3.7),k=hash(n+31.7,m*2+r*5.1),o=p[row]?.(n,m,j,k); if(!o)return;
        const kd=LIVE[o[0]]?LIVE[o[0]](this.t,k):o[0];this.dress(s.setVisible(true),kd);this.place(s,kd,d,m*(this.wade?1.9+(o[1]-1.9)*W:o[1]),o[3]||0,o[2]*W).setFlipX(o[0]in SIDED?SIDED[o[0]]*m<0:k>.5&&o[0]!=='hut2').setTint(o[4]||(this.evening?this.shadeTint:p.tint));if(kd!==o[0]){s.setDepth(s.depth+.0006);if(o[0]==='mirror')s.setFlipY(true).setOrigin(.5,.045).setDepth(s.depth-.0012).setAlpha(s.alpha*.26);else s.setFlipY(false)}const ax=this.piece[kd].ax;if(ax!=null)s.setOrigin(s.flipX?1-ax:ax,this.piece[kd].foot);if(LEG.layers?.[row])s.setDepth(LEG.layers[row]+s.depth*.02);if(LEG.outs?.[row])s.alpha*=clamp((LEG.outs[row]-d)*.6,0,1);if(LEG.back)s.alpha*=clamp((d+.55)*2.2,0,1);if(this.dive>0)s.alpha*=clamp(1-this.dive*3.4,0,1);if(d<0&&s.depth>1)s.alpha*=this.clear(s,d)})(i)});
  }
  trail(dt){
    while(this.next>=0&&this.next<TRAIL.length&&TRAIL[this.next].z-this.dist<FAR){const q=TRAIL[this.next++];if(this.taken.has(q))continue;const s=this.pool.pop()||this.add.image(0,0,'things','banana');if(this.piece[q.t])this.dress(s.setVisible(true),q.t);this.live.push({...q,src:q,s})}
    const fly=this.body===FLY,feet=fly?this.fy:this.air*TALL*.95,L=this.size().lane; this.rings.forEach(r=>r.setVisible(false)); this.sprays.forEach(r=>r.setVisible(false)); let ring=0,spray=0; this.glow*=1-Math.min(1,dt*6); this.watching=0;
    const splash=(d,x,big,a)=>{const s=this.sprays[spray++];if(s&&a>0){this.dress(s,'splash');this.place(s,'splash',d,x,'sea',big);s.setAlpha(a).setTint(0xffffff).setVisible(true)}};
    for(const o of this.live){
      if(ROLL[o.t]&&this.playing&&!o.gone)o.z-=ROLL[o.t]*dt; if(o.gone)o.z=Math.max(o.z,this.dist+.03);
      let d=o.z-this.dist,x=o.x,up=0; const fruit=o.t in FRUIT;
      if(d<-.62){if(fruit&&this.playing&&o.t!=='goldmango')this.row=0;this.free(o);o.dead=true;continue}
      if(fruit){
        up=(o.h-.3)*(this.tiny?TINY:1)+Math.sin(this.t*4+o.z*2)*.05;
        if(this.boost>0&&d<2.2&&o.t!=='goldmango'){o.pull=Math.min(1,(o.pull||0)+dt*3.2);x+=(this.x-x)*o.pull;up+=(feet+.8-up)*o.pull;o.z-=dt*2*o.pull;d=o.z-this.dist}
        this.place(o.s,o.t,Math.max(d,-.6),x,up).setRotation(Math.sin(this.t*3+o.z)*.14); o.s.setOrigin(.5,1); if(o.t==='firefly')o.s.setScale(o.s.scaleX*(1+.18*Math.sin(this.t*5+o.z*3)));
        if(this.playing&&d<.1&&d>-.2&&(o.pull>.5||Math.abs(this.x-x)<.58&&Math.abs(feet+1.1-o.h)<1.05))this.take(o);
      }else if(o.t==='branch'){
        this.place(o.s,'branch',d,o.x*.5,.95).setFlipX(o.x>0);   // hangs from the tree beside the path
        if(!o.tree){o.tree=true;const kind=['mango','mango','banyan','bamboo','banyan','banyan','banyan'][placeAt(o.z)];const s=this.pool.pop()||this.add.image(0,0,'scene','mango');this.dress(s.setVisible(true),kind);this.live.push({t:kind,x:o.x*3.4,z:o.z+.12,h:0,s,src:null})}
      }else if(SHOW[o.t]){o.s.setVisible(true);SHOW[o.t](this,o,d,dt)}
      else if(o.t==='heron'){this.place(o.s,o.t,d,o.x,(fly?o.h-.6:1.05)+Math.sin(this.t*6+o.z)*.08);const f=Math.sin(this.t*9+o.x)>0?'heron-up':'heron-down';o.s.setTexture(this.piece.heron.a,f).setOrigin(.5,1)}
      else if(o.t==='dolphin0'||o.t==='dolphin1'){          // blue ones come down beside the middle: steer away. Purple ones fly high over the road: slide under
        const low=o.t==='dolphin0',m=low?Math.sign(o.x):hash(o.z,3)>.5?1:-1,u=low?(5-d)/6.3:(4.5-d)/9,x0=(low?-3.3:-3.4)*m,wide=(low?5.13:6.8)*m,top=low?8.8:9.2;
        if(u<=0){o.s.setVisible(false);splash(d,x0,.45+.1*Math.sin(this.t*9),clamp((8-d)/2,0,1)*.8)}      // the water stirs where one will come up
        else{const rise=top*(1-2*u);this.place(o.s,o.t,d,x0+wide*u,-.6+top*u*(1-u)).setOrigin(.5,.5).setFlipX(m<0).setRotation(-m*Math.atan2(rise,Math.abs(wide))*.92).setVisible(true);if(u<.3)splash(d,x0,.7+u*2.4,1-u/.3)}}
      else if(o.t==='pillar'){                              // stone columns push up out of the ground
        const r=smooth(clamp((8.5-d)/3.6,0,1)),q=this.piece.pillar,F=.875; this.place(o.s,o.t,d,o.x).setOrigin(.5,F).setVisible(r>.02).setCrop(0,0,q.w,q.h*F*r); o.s.y+=o.s.displayHeight*F*(1-r); if(r>0&&r<1)o.s.x+=Math.sin(this.t*48)*L*.012*this.at(d,0).s;
        const g=this.rings[ring++]; if(g&&d<12&&d>0)this.place(g,'bolt',d,o.x).setScale(this.at(d,0).s*L*1.75/256).setDepth(.9*this.at(d,0).s).setAlpha((.75+.25*Math.sin(this.t*7))*clamp(12-d,0,1)*(1-r*.75)).setVisible(true)}      // a glowing ring shows the place first
      else if(ROCK[o.t]){                                   // floating rocks in three sizes; the ones he can break look warm, the others cold
        const can=(o.need||0)<=this.grow; this.place(o.s,o.t,d,o.x,-.12+Math.sin(this.t*1.7+o.z)*.05,(NEED[o.need]||1)*this.world()).setRotation(Math.sin(this.t*.9+o.z)*.12).setTint(can?0xffe2b0:0x8fa6cc)}
      else if(o.t==='bub')this.place(o.s,o.t,d,o.x+Math.sin(this.t*1.6+o.z)*.05,.12+Math.sin(this.t*2.3+o.z)*.09);
      else if(o.t==='roll'||o.t==='curl')this.place(o.s,o.t,d,o.x,o.t==='curl'?Math.sin(this.t*3+o.z)*.05:0,1);
      else if(o.t==='storm')this.place(o.s,o.t,d,o.x,fly?o.h-.3:.05,1).setTint(0x7d84b8);
      else if(o.t==='bolt'){                               // a glowing ring warns him first; the lightning comes when he is near
        const near=d<4.2,r=this.rings[ring++]; if(r&&d<11){this.place(r,'bolt',d,o.x);r.setScale(this.at(d,0).s*this.size().lane*1.05/256).setDepth(.9*this.at(d,0).s).setAlpha((near?.6:.75+.2*Math.sin(this.t*6))*clamp((11-d),0,1)).setVisible(true)}
        if(near)o.lit=(o.lit||0)+dt; this.place(o.s,'bolt',d,o.x,0,1.25).setScale(o.s.scaleX,this.at(d,0).s*this.size().lane*5/512).setFlipX(Math.floor(this.t*8+o.x*3)%2===0).setAlpha(near?clamp(o.lit/.12,0,1)*.95:0)}
      else{this.place(o.s,o.t,d,o.x); if(ROLL[o.t]){const p=this.piece[o.t];o.s.setOrigin(.5,.5).setRotation(-this.t*(o.t==='stone'?3.2:5)*(o.x>0?1:-1));o.s.y-=o.s.displayHeight*.44}}
      if(!fruit&&o.t!=='storm'&&o.t!=='watch'&&!ROCK[o.t])o.s.setTint(this.evening?this.shadeTint:o.t==='bub'?0xffffff:o.t==='fireball'||o.t==='arch'||o.t==='bolt'?0xffffff:SUNNY[o.t]||PLACES[placeAt(o.z)].tint);
      if(o.t==='elephant'){o.s.setTint(0xffffff);if(d<9&&!this.told){this.told=true;this.say('Indra’s elephant! Slide under him')}}
      if(o.gone){o.gone+=dt*3;if(!OVERHEAD[o.t]&&o.t!=='bolt'){o.s.x+=o.dir*(o.gone-1)*this.size().lane*1.5;o.s.y-=Math.sin(Math.min(1,(o.gone-1)/1.2)*Math.PI)*this.size().lane*.8;o.s.setRotation(o.dir*(o.gone-1)*2)}o.s.setAlpha(clamp(2.6-o.gone,0,1))}
      else if(d<0&&!(o.pull>0))o.s.alpha*=this.clear(o.s,d);
      if(!o.gone&&this.wade&&ROCK[o.t]&&this.playing&&d<.45&&d>-.3&&(o.need||0)<=this.grow&&Math.abs(this.x-o.x)<1.02)this.smash(o);
      else if(!o.gone&&HIT[o.t]&&this.playing&&d<.12&&d>-.1&&this.safe<=0&&(this.boost<=0||o.t==='elephant')){
        const clear=fly?Math.abs(this.fy+1.35-o.h)>1.05:OVERHEAD[o.t]?this.mv===SLIDE&&this.jt>.1&&this.jt<.92:!TOOTALL[o.t]&&feet>.32;
        if(!clear&&Math.abs(this.x-o.x)<HIT[o.t]+(o.t==='log'||o.t==='fence'||fly?.1:this.tiny?.15:.24))this.hit(o);
      }
    }
    this.live=this.live.filter(o=>!o.dead);
  }
  stands(){const z=this.dist;if(LEG.holes)return!LEG.holes.some(q=>z>q[2]+.2&&z<q[3]-.2&&this.x>q[0]+.2&&this.x<q[1]-.2);return this.isles.some(o=>Math.abs(o.z-z)<o.rz+.24&&Math.abs(o.x-this.x)<o.rx*.95+.08)}
  update(_,ms){
    if(!this.man||!LEG||!$('home').hidden)return; const dt=Math.min(ms,50)/1000,v=this.size(); this.t+=dt;
    const still=!$('start').hidden||!$('card').hidden&&!this.over||!$('story').hidden||this.paused, fly=this.body===FLY, B=this.body;
    if(still&&this.paused)return; this.lit5=this.nap5=this.lit6=0;
    if(LEG.ground==='song')return this.song(dt,v,still);
    if(LEG.scene){
      SCENES[LEG.scene](this,dt,v,still); const way=clamp((LEG.before+this.hold*8)/M.total*100,0,100).toFixed(1); if(way!==this.way)$('way').style.strokeDasharray=(this.way=way)+' 200';
      for(let i=this.lit5;i<this.sparks.length;i++)this.sparks[i].setVisible(false); for(const q of this.pops)if(q.visible){q.age+=dt;q.y-=70*D*dt;q.setAlpha(clamp(2-q.age*3,0,1));if(q.age>.66)q.setVisible(false)} return}
    if(LEG.statue)this.freeze(still,dt);
    const zone=placeAt(this.dist); if(this.playing&&zone!==this.zone){this.zone=zone;this.say(PLACES[zone].name);if(PLACES[zone].name==='The city begins to glow')SND.play('lanka-fire')}
    const want=this.waiting||this.dive>=0||this.frozen?0:PLACES[zone].speed*(this.boost>0?1.6:1)*(1-.55*this.slow); this.speed+=(want-this.speed)*(1-Math.exp(-(this.waiting?6:this.frozen?18:2.5)*dt)); this.slow=Math.max(0,this.slow-dt*1.3);
    let go=still?0:this.speed*(this.mv===BUMP?1-(1-BUMP.drag)*Math.sin(Math.PI*this.jt):1); if(this.push&&this.mv===BUMP)go=-7.5*this.push; else this.push=0;     // the elephant gently pushes him back
    this.dist+=go*dt; this.phase+=go*dt/this.world(); this.safe-=dt; this.big+=(this.grow-this.big)*(1-Math.exp(-4.5*dt)); this.deep+=((LEG.deep||DEEP[LEG.ground]||1)-this.deep)*(1-Math.exp(-dt*.8)); this.far=LEG.boss?.goal?Math.min(this.out,END+LEG.boss.z-this.dist):5.5*(1-Math.exp(-(END+.55-this.dist)/5.5));
    if(this.danger>0&&this.playing&&(this.danger-=dt)<=0)$('near').className='';
    if(this.boost>0&&(this.boost-=dt)<=0){$('boost').style.opacity=0;this.safe=.8}
    if(LEG.sun&&this.playing&&!still){this.sun-=dt/(LEG.places.reduce((a,p)=>a+p.secs,0)*LEG.sun);$('sunline').style.width=clamp(this.sun*100,0,100).toFixed(1)+'%';if(this.sun<=0){this.playing=false;card('sunset',this)}}
    const way=clamp((LEG.before+(LEG.ground==='catch'||LEG.ground==='song'?this.hold*8:this.dist))/M.total*100,0,100).toFixed(1); if(way!==this.way)$('way').style.strokeDasharray=(this.way=way)+' 200';
    const k=this.held?26:11; if(this.key)this.goal=clamp(this.goal+this.key*2.6*dt,-EDGE,EDGE); if(fly&&this.keyUp)this.goalY=clamp(this.goalY+this.keyUp*2.6*dt,.1,3);
    const away=this.x-this.goal,pull=(this.vx+k*away)*dt,f=Math.exp(-k*dt); this.vx=(this.vx-k*pull)*f; this.x=this.goal+(away+pull)*f; this.fy+=(this.goalY-this.fy)*(1-Math.exp(-(this.held?14:7)*dt));
    this.lean+=(clamp(this.vx*(fly?.09:.045),-.3,.3)*(fly?1:.6)-this.lean)*(1-Math.exp(-12*dt));
    if(this.mv){this.jt+=dt/(this.mv.time*(this.mv===JUMP&&this.spring>1?1.15:1));if(this.jt>=1||this.want&&this.mv===JUMP&&this.jt>.87){this.swap(this.look());if(this.mv===JUMP){this.spring=1;this.cycle=19/40;this.soft=.11}this.mv=null;if(this.want){const m=this.want;this.want=null;if(this.playing){this.mv=m;this.jt=0}}}}
    let S=B,step=0;
    if(this.mv!==JUMP)this.spring=1;
    if(this.frozen){this.air=0;S=STILL}
    else if(this.mv){const m=this.mv;if(B===RUN&&!this.wade){S=m;step=S===JUMP?jumpStep(this.jt):Math.min(S.steps-1,Math.floor(this.jt*S.steps))}else step=B===CARRY?1:0;const x=m.high?(this.jt-m.up)/(m.down-m.up):0;this.air=m.high?(x>0&&x<1?4*m.high*this.spring*x*(1-x):0):Math.max(0,this.air-dt*2.5)}
    else{this.air=0;this.cycle+=dt/(B.time||1)*clamp(this.speed/2.7,.9,1.45);step=Math.floor(this.cycle*B.steps+.5)%B.steps; if(B===CARRY&&step!==this.step)this.swap(B)}
    this.step=step; this.fade=Math.min(1,this.fade+dt/(B===CARRY?.1:this.soft||.07)); if(this.fade>=1)this.ghost.setVisible(false);
    if((this.isles||LEG.holes)&&this.playing&&!still&&this.air<=.02&&this.safe<=0&&this.boost<=0&&this.mv!==BUMP&&!(this.mv===JUMP&&this.jt<.2)&&this.dist<END&&!this.stands())this.hit(null);
    this.light(dt,v); this.scenery(); this.trail(dt); for(let i=this.lit6;i<this.fires.length;i++)this.fires[i].setVisible(false); if(!LEG.lit)for(let i=this.lit5;i<this.sparks.length;i++)this.sparks[i].setVisible(false); for(let i=this.nap5;i<this.zeds.length;i++)this.zeds[i].setVisible(false);
    const p=this.at(0,this.x),big=this.wade?1+.1*this.big:this.tiny?TINY:B===CARRY?1.12:B===FLY?.92:1,H=v.man*big; let y=p.y-v.man*this.air*.95*v.rise*(this.tiny?.8:1),scale=H/S.size,turn=this.lean+(this.hurt?.sway()||0);
    if(B===CARRY&&!this.mv)y-=Math.abs(Math.sin(this.cycle*Math.PI*2))*v.lane*.07; if(B===CARRY&&this.mv===BUMP)turn+=Math.sin(this.jt*Math.PI*3)*.045*(1-this.jt);
    if(LEG.round)y+=ROUND(this.x)*v.lane; if(this.frozen)this.man.setTint(0xffd884);
    if(fly){y=p.y-this.fy*v.lane-v.lane*.1+Math.sin(this.t*2.2)*v.lane*.04;turn+=Math.sin(this.t*1.7)*.03+(this.mv===BUMP?Math.sin(this.jt*Math.PI*2)*.25:0)}
    if(this.wet<1){this.wet+=dt*1.5;if(B!==CARRY)y+=Math.sin(Math.min(1,this.wet)*Math.PI)*v.lane*.55;const c=clamp(this.wet,0,1);this.drops.forEach(q=>q.setPosition(p.x+Math.cos(q.a)*q.r*(.3+c),p.y-Math.sin(c*Math.PI)*q.up+Math.sin(q.a)*q.r*.2).setScale(v.lane*(B===CARRY?.12:.26)/32*(1.1-c*.6)).setTint({steps:0xd9a98f,cloud:0xffffff,bough:0x8fbf5a,rooftop:0xe2bfae,ropes:0xc9b2d6}[LEG.ground]||0xd8f6ff).setAlpha(1-c*c).setVisible(true))}else this.drops[0]?.visible&&this.drops.forEach(q=>q.setVisible(false));
    if(LEG.ground==='catch'){const e=this.catchSun(dt,v,still);y=v.h*(.80+.10*e);scale*=1.1+1.05*e}
    if(this.wade){turn=this.lean*.5+Math.sin(this.slow*9)*.07*this.slow;y+=H*(RUN.foot*RUN.cell[1]-KNEE)/RUN.size;if(!still)this.powers(dt)}
    const fall=this.dive>=0?smooth(clamp(this.dive,0,1)):0; if(this.dive>=0){this.dive+=dt*1.15;S=JUMP;step=15;this.step=step;scale=H/S.size*(1-.93*fall);turn=fall*6.283;p.x+=(v.w/2-p.x)*fall;y-=H*.42;y+=(v.h*.55-y)*fall-Math.sin(fall*Math.PI)*v.h*.12;if(this.dive>.62&&this.playing){this.playing=false;this.over=true;this.finishLeg()}}
    this.giants(dt,v,fall); this.around(dt,v,p,H);
    if(this.man.texture.key!==S.key)this.man.setTexture(S.key,step);
    this.man.setFrame(S.steps>1?step:'__BASE').setOrigin(.5,this.dive>=0?.5:S.foot).setScale(scale).setPosition(p.x,y).setRotation(turn).setAlpha(this.fade); if(this.wade)this.dive<0?this.man.setCrop(0,0,S.cell[0],KNEE):this.man.setCrop();      // the sea hides his legs
    this.ghost.setOrigin(.5,this.old.foot).setScale(H/this.old.size).setPosition(p.x,y).setRotation(turn); if(this.wade)this.ghost.setVisible(false);
    if(LEG.lit){this.burn(v,S,step,p.x,y,scale,turn,H);for(let i=this.lit5;i<this.sparks.length;i++)this.sparks[i].setVisible(false)}
    this.hurt?.update(dt,S,step,this.man,H); this.joy?.update(dt,S,step,this.man,H); this.edge();
    for(const q of this.pops)if(q.visible){q.age+=dt;q.y-=70*D*dt;q.setAlpha(clamp(2-q.age*3,0,1));if(q.age>.66)q.setVisible(false)}
    if(!LEG.back)for(const q of[this.hills,this.sky2])q.setScale(q.height===640&&q.width===1218?Math.max(v.w*1.35/1218,v.hz*1.12/640):Math.max(v.w*1.1/q.width,(v.hz+v.lane*.1)*1.01/q.height)).setPosition(v.w/2-this.x*v.w*.03,v.hz+v.lane*.1);
    else if(LEG.ground==='sky'){const q=this.back,z=q.fit*(1+.22*clamp(this.dist/END,0,1));q.setScale(z).setPosition(v.w/2-this.x*v.w*.04,v.h/2+this.fy*v.h*.012+(z/q.fit-1)*v.h*.22)}
    if(LEG.ground!=='catch'&&this.playing&&this.dist>=END-(LEG.join?.9:LEG.leave?1.6:0)&&!this.leaving){this.leaving=true;if((LEG.leave||LEG.join)&&B===RUN&&this.mv!==JUMP){this.mv=null;this.start(JUMP)}}
    if(this.wade&&this.playing&&this.dist>=END&&!this.waiting&&this.dive<0){this.waiting=true;this.nagged=0;this.say('Tap to shrink!')}
    if(this.playing&&this.dist>=END+(LEG.join||this.tiny?.5:0)&&LEG.ground!=='catch'&&!this.wade){if(LEG.join)return this.leg(this.legNo+1,0,true);this.playing=false;this.over=true;this.boost=0;$('boost').style.opacity=0;$('near').className='';this.finishLeg()}
  }
  powers(dt){
    if(this.playing&&this.grow<3&&!this.waiting&&this.dive<0)this.power=Math.min(1,this.power+dt/11);
    const e=$('power'),ready=this.playing&&this.dive<0&&(this.waiting||this.power>=1&&this.grow<3),full=Math.round((ready?1:this.grow>2?0:this.power)*100),word=this.waiting||this.grow>2?'Shrink':'Grow';
    if(e.word!==word)$('powerword').textContent=e.word=word; if(e.full!==full)e.style.setProperty('--p',(e.full=full)+'%'); if(e.ready!==ready)e.className=(e.ready=ready)?'on':'';
    this.idle=ready?(this.idle||0)+dt:0; if(this.idle>3.4){this.idle=0;this.say(this.waiting?'Tap to shrink!':'Tap to grow!')}
  }
  giants(dt,v,fall){
    const q=LEG.boss,b=this.boss,l=this.lips; b.setVisible(false); l.setVisible(false); if(!q&&!this.tiny)return;
    if(q?.goal){const d=Math.min(this.out,END+q.z-this.dist);if(d<-.4)return;this.dress(b,q.goal);b.setCrop().setRotation(0).setFlipX(false);this.place(b,q.goal,d,0,q.up||0,q.big||1);b.setAlpha(1).setTint(q.tint||0xffffff).setDepth(b.depth-.0006).setVisible(true);if(q.who){const[k,x,up]=q.who;this.dress(l,k);l.setCrop().setRotation(0).setFlipX(false);this.place(l,k,d,x,up);l.setAlpha(1).setTint(0xffffff).setDepth(b.depth+.0002).setVisible(true)}return}
    if(this.tiny){const s=1/(1+this.far),eye=(v.base-v.hz)/v.lane,cy=eye-1.88,r=RING*s*v.lane,shut=smooth(1-this.sun),tall=r*.93*(1-shut*.62); l.setTexture('lips').setOrigin(.5,409/782).setScale(r/366,tall/339).setPosition(v.w/2,v.hz+(cy+RING)*s*v.lane-tall).setDepth(s*.985).setVisible(true); return}
    if(q.side){const f=clamp(this.dist/END,0,1),up=smooth(clamp((f-.10)/.36,0,1)); if(up<=0)return; b.setTexture(q.picture).setCrop().setOrigin(0,1).setDepth(.0008).setRotation(0); const W=v.w*(.72+.62*smooth(f)),k=W/b.width; b.setScale(k).setPosition(-(W-v.w*.72)*.55,v.hz+b.height*k*(1.04-up)).setVisible(true); return}
    if(this.wade){                 // she stays far off and opens wider each time he grows; at the end she fills the screen
      const g=this.big,open=true,near=smooth(clamp((this.dist-END+7)/7,0,1)),W=Math.min(v.w,v.hz*1.36)*(open?g<1?.72+.26*Math.max(0,g-.5):.85+.13*(g-1):.42)*(1+.30*near)*(1+4*fall*fall);
      b.setTexture(open?'surasa2':'surasa').setCrop().setRotation(Math.sin(this.t*.9)*.012).setDepth(.0625).setScale(W/b.width); const mx=.505,my=open?.53:.47,bob=Math.sin(this.t*1.3)*v.w*.006;
      const y=v.hz+(v.base-v.hz)*(1/16+.05*near)-b.displayHeight*(.955-my)+bob; b.setOrigin(mx,my).setPosition(v.w*(.5+.012*Math.sin(this.t*.7)),y+(v.h*.5-y)*fall).setVisible(true); return}
    const d=END+q.z-this.dist; if(d>13)return; if(!this.risen&&this.playing){this.risen=true;SND.play('snake')} const up=.24*smooth(clamp((13-d)/1.4,0,1))+.76*smooth(clamp((9-d)/4.2,0,1)),p=this.at(d,0),foot=.955; b.setTexture(q.picture).setOrigin(.5,foot).setScale(q.wide*v.lane*p.s/b.width).setRotation(Math.sin(this.t*.9)*.012*up).setDepth(p.s);
    const y=v.hz+(v.base-v.hz)*this.deep*p.s; b.setPosition(p.x-(this.x*0),y+b.displayHeight*foot*(1-up)).setVisible(true); up<1?b.setCrop(0,0,b.width,b.height*foot*up):b.setCrop();
    if(up<1&&up>0){const f=this.foam[2];this.dress(f,'wash');f.setScale(b.displayWidth*(.5+.3*up)/this.piece.wash.w).setPosition(p.x,y+f.displayHeight*.12).setDepth(p.s+.0002).setAlpha(.95).setVisible(true)}
  }
  around(dt,v,p,H){
    for(const b of this.bits)if(b.age<1){b.age+=dt*1.25;b.x+=b.vx*dt;b.vy+=v.lane*16*dt;b.y+=b.vy*dt;b.s.setPosition(b.x,b.y).setScale(b.size).setRotation(b.turn*b.age).setAlpha(clamp((1-b.age)*3,0,1)).setVisible(b.age<1)}
    const show=this.wade&&this.dive<.12; this.foam.forEach((f,i)=>{if(this.wade)f.setVisible(show)}); if(!show)return;
    const c=this.cycle*Math.PI*2,[ring,wash,spray]=this.foam,S=(f,k,w,x,y,z,a,flip)=>{this.dress(f,k);f.setScale(w/this.piece[k].w).setPosition(x,y).setDepth(z).setAlpha(a).setFlipX(flip).setTint(0xffffff)};
    S(ring,'foamring',H*(.92+.05*Math.sin(c*2)),p.x,p.y,.9985,.95,false); S(wash,'wash',H*(.60+.05*Math.sin(c*2+1)),p.x,p.y+H*.055,1.0006,1,Math.sin(c)>0); S(spray,'splash',H*(.42+.16*Math.abs(Math.sin(c))),p.x+Math.sign(Math.sin(c))*H*.13,p.y+H*.03,1.0004,.35+.5*Math.abs(Math.sin(c)),Math.sin(c)>0);
  }
  catchSun(dt,v,still){
    if(still)return smooth(clamp(this.hold,0,1)); const on=this.held||this.key||this.keyUp;
    if(!this.caughtSun){this.hold=clamp(this.hold+dt*(on?.42:-.7),0,1);if(this.hold>=1){this.caughtSun=true;this.dark=0;this.say('He holds the sun, and the world goes dark')}}
    else{this.dark+=dt;if(this.dark>2.4&&!this.asked2){this.asked2=true;this.say('Lift your finger to give the sun back')}if(this.dark>1.2&&!on)this.giving=true;if(this.giving){this.hold-=dt*.55;if(this.hold<=0&&this.playing){this.hold=0;this.playing=false;this.over=true;this.giving=this.asked2=false;this.finishLeg()}}}
    if(!this.caughtSun&&!on&&this.t>4&&Math.floor(this.t/4)!==this.nag){this.nag=Math.floor(this.t/4);this.say('Hold your finger on the sun')}
    const e=smooth(clamp(this.hold,0,1)); this.back2.setAlpha(e); this.goal=0; return e;
  }
  meet(){
    this.stage??=[...'abcdefghijklmnopq'].map(()=>this.add.image(0,0,'drop').setVisible(false)); this.act={at:'come',t:0,round:0,step:0,near:0,face:0,open:[0,0,0,0],glow:[0,0,0,0],idle:0,words:0}; this.hold=0;
    for(const s of[this.man,this.ghost,this.boss,this.lips,...this.foam,...this.drops,...this.rings,...this.sprays])s.setVisible(false); this.bits.forEach(b=>b.s.setVisible(false));
  }
  go(at){Object.assign(this.act,{at,t:0,step:0,idle:0,told:-1})}
  spot(x,y){const v=this.size(),e=smooth(clamp(this.act.near,0,1)),k0=Math.max(v.w/1125,v.h/2000)*1.01,k=k0*(1+.42*e),fx=562+(596-562)*e,fy=1000+(1010-1000)*e;return{x:v.w/2+(x-fx)*k,y:v.h*(.5-.01*e)+(y-fy)*k,k}}
  bloom(i,play=true){this.act.open[i]=1;this.act.glow[i]=1;if(play)note(PITCH[i])}
  pick(x,y){                       // the player touches the picture
    const a=this.act; if(!a||!this.playing||this.paused)return;
    if(a.at==='ring'){this.go('give');note(PITCH[0]);note(PITCH[2],.10);this.points+=200;this.show();const p=this.spot(600,1250);this.pop(200,p.x,p.y);return}
    if(a.at!=='sing')return; let best=-1,far=1e9; LOTUS4.forEach(([X,Y,W],i)=>{const p=this.spot(X,Y-W*.32),q=Math.hypot(p.x-x,p.y-y);if(q<far&&q<Math.max(W*p.k*.85,46*D)){far=q;best=i}}); if(best<0)return;
    const V=VERSES[a.round]; a.idle=0;
    if(best===V.order[a.step]){this.bloom(best);this.points+=20;this.show();const p=this.spot(LOTUS4[best][0],LOTUS4[best][1]-220);this.pop(20,p.x,p.y);if(++a.step>=V.order.length)this.go('tell')}
    else{a.glow[best]=0;a.open[best]=.35;note(196,.10,.7);this.say('Not that one. Listen again');this.go('wait')}
  }
  song(dt,v,still){
    const a=this.act,q=this.back; if(!a)return; if(!still&&this.playing)a.t+=dt; const V=VERSES[a.round],n=V?.order.length||0,B=1.05; let ring=null,jewel=null;
    if(this.playing&&!still){
      if(a.at==='come'&&a.t>(SND.muted===false?4.6:1.7)){this.go('hear');SND.hush(.9)}
      else if(a.at==='wait'&&a.t>1.5)this.go('hear');
      else if(a.at==='hear'){const i=Math.floor((a.t-.5)/.72);if(a.t>.5&&i<n&&i!==a.told){a.told=i;this.bloom(V.order[i]);if(!i)this.say(a.round?'Listen again':'Listen to the lotuses')}if(a.t>.5+n*.72+.35){this.go('sing');this.say('Tap them in the same order')}}
      else if(a.at==='sing'){a.idle+=dt;if(a.idle>7){this.say('Listen once more');this.go('wait')}}
      else if(a.at==='tell'){const i=Math.floor((a.t-.5)/2.1);if(a.t>.5&&i<V.words.length&&i!==a.told){a.told=i;this.say(V.words[i],2300);a.face=V.face}LOTUS4.forEach((_,j)=>a.glow[j]=Math.max(a.glow[j],.45+.25*Math.sin(this.t*3+j)));if(a.t>.5+V.words.length*2.1){this.bonus5(100);if(++a.round<VERSES.length)this.go('hear');else this.go('ring')}}
      else if(a.at==='ring'){if(a.t>.5&&a.told<0){a.told=0;this.say('Give her Rama’s ring',2600)}if((a.idle+=dt)>4){a.idle=0;this.say('Tap to give the ring')}}
      else if(a.at==='give'){if(a.t>1.25&&a.told<0){a.told=0;a.face=2;note(PITCH[1]);note(PITCH[3],.10);this.say('“Rama’s ring! He is coming.”',2700)}if(a.t>4.3)this.go('jewel')}
      else if(a.at==='jewel'){if(a.told<0){a.told=0;a.face=3;this.say('“Take my jewel to him.”',2700)}if(a.t>2.7&&a.told===0){a.told=1;note(PITCH[2]);note(PITCH[3]);this.points+=200;this.show();const p=this.spot(600,1250);this.pop(200,p.x,p.y)}if(a.t>4.6){this.playing=false;this.over=true;this.finishLeg();return}}
    }
    this.hold=clamp((a.round+({sing:.4,tell:.6}[a.at]||0))/4+({give:.1,jewel:.2}[a.at]||0),0,1); const way=clamp((LEG.before+this.hold*8)/M.total*100,0,100).toFixed(1); if(way!==this.way)$('way').style.strokeDasharray=(this.way=way)+' 200';
    a.near+=((['ring','give','jewel'].includes(a.at)?1:0)-a.near)*(1-Math.exp(-dt*1.6));
    const o=this.spot(562.5,1000),S=this.stage; q.setOrigin(.5,.5).setScale(o.k*1125/q.width,o.k*2000/q.height).setPosition(o.x,o.y).setVisible(true);
    const put=(i,k,x,y,w,depth,al=1)=>{const s=S[i],p=this.spot(x,y);this.dress(s,k);s.setPosition(p.x,p.y).setScale(w*p.k/this.piece[k].w).setDepth(depth).setAlpha(al).setRotation(0).setFlipX(false).setVisible(true);return s};
    a.shown??=0; if(a.shown!==a.face&&!(a.fade<1)){a.was=a.shown;a.shown=a.face;a.fade=0} a.fade=Math.min(1,(a.fade??1)+dt*2.6); const breath=1+.006*Math.sin(this.t*1.7);
    const s1=put(0,'sita'+a.shown,585,1016,212,.40); s1.setScale(s1.scaleX,s1.scaleY*breath); if(a.fade<1){put(1,'sita'+a.was,585,1016,212,.401,1-smooth(a.fade))}else S[1].setVisible(false);
    LOTUS4.forEach(([x,y,w],i)=>{
      if(a.at!=='sing'||a.glow[i]<.5)a.open[i]=Math.max(0,a.open[i]-dt*(a.at==='tell'?.25:.95)); if(a.at==='sing'&&a.open[i]>0&&a.glow[i]<=0)a.open[i]=Math.max(0,a.open[i]-dt); a.glow[i]=Math.max(0,a.glow[i]-dt*1.15);
      const k=a.open[i]>.42?'open5':a.open[i]>.08?'half5':'bud5',bob=Math.sin(this.t*1.3+i*1.7)*5,big=k==='open5'?1+.10*Math.sin(Math.min(1,a.open[i])*Math.PI):1,ready=a.at==='sing'?1+.035*Math.sin(this.t*5+i):1,f=put(2+i,k,x,y+bob,(k==='bud5'?w*.50:k==='half5'?w*.92:w*1.08)*big*ready,.5+y/9000);
      f.setRotation(Math.sin(this.t*1.1+i*2)*.03); const g=this.spark(),p=this.spot(x,y-w*.36+bob); if(g){const L=clamp(a.glow[i],0,1);g.setPosition(p.x,p.y).setScale(w*p.k*(2.5+.5*L)/64).setAlpha(L*.85).setDepth(f.depth-.0005).setVisible(L>.02)}
    });
    const up=a.at==='ring'||a.at==='give'&&a.t<.25,k=up?GIVE:KNEEL,H=720,m=this.man,p=this.spot(up?600:560,1905),z=clamp(a.at==='come'?a.t*2.5:1,0,1); if(m.texture.key!==k.key)m.setTexture(k.key); m.setFrame('__BASE').setCrop().setOrigin(.5,k.foot).setScale(H*p.k/k.size).setPosition(p.x,p.y+(1-smooth(z))*v.h*.25).setRotation(0).setDepth(.9).setAlpha(1).setTint(0xffffff).setVisible(true); this.ghost.setVisible(false);
    const fly=(i,k,A,B2,u,w)=>{const e=smooth(clamp(u,0,1)),x=A[0]+(B2[0]-A[0])*e,y=A[1]+(B2[1]-A[1])*e-Math.sin(e*Math.PI)*190,s=put(i,k,x,y,w,.95),g=this.spark();s.setOrigin(.5,.5).setRotation(Math.sin(this.t*2)*.12);if(g){const r=this.spot(x,y);g.setPosition(r.x,r.y).setScale(w*r.k*4.2/64*(1+.08*Math.sin(this.t*6))).setAlpha(.55).setDepth(.949).setVisible(true)}};
    S[7].setVisible(false); S[8].setVisible(false);
    if(a.at==='ring')fly(7,'ramaring',[766,1430],[766,1430],0,62*(1+.12*Math.sin(this.t*5))); else if(a.at==='give'&&a.t<1.35)fly(7,'ramaring',[766,1430],[597,884],a.t/1.25,62-24*clamp(a.t/1.25,0,1));
    if(a.at==='jewel'&&a.t>.9)fly(8,'chudamani',[556,884],[620,1400],(a.t-.9)/1.8,46+46*clamp((a.t-.9)/1.8,0,1));
    for(let i=9;i<16;i++){const u=(this.t*(.045+.012*(i%3))+hash(i,5))%1,x=1125*hash(i,2)+80*Math.sin(this.t*.7+i),p=this.spot(x,2100*u-60),s=S[i];if(s.texture.key!=='petal')s.setTexture('petal');s.kind=null;s.setOrigin(.5,.5).setPosition(p.x,p.y).setScale(26*p.k/32*(1+.3*hash(i,9)),26*p.k/32*(.55+.45*Math.sin(this.t*2+i))).setRotation(this.t*.8+i).setDepth(.93).setAlpha(.85).setVisible(true)}
    for(let i=this.lit5;i<this.sparks.length;i++)this.sparks[i].setVisible(false); for(const s of this.zeds)s.setVisible(false);
    for(const q of this.pops)if(q.visible){q.age+=dt;q.y-=70*D*dt;q.setAlpha(clamp(2-q.age*3,0,1));if(q.age>.66)q.setVisible(false)}
  }
  bonus5(p){this.points+=p;this.show();const q=this.spot(562,1250);this.pop(p,q.x,q.y)}
  finishLeg(){
    const n=this.legNo+1; if(n>=M.legs.length)return card('done',this); if(M.legs[n].ground==='song'){SND.music(false);SND.play('sita')}
    const S=LEG.story,go=()=>{const need=(M.legs[n].needs||[]).filter(k=>!this.textures.exists(k));if(!need.length){this.cutOut(M);return this.leg(n)}$('veil').className='on';return this.ready(n).then(()=>{if(LEG)this.leg(n);$('veil').className=''})},tell=()=>story(S,()=>{$('story').hidden=true;return go()}); if(S&&!LEG.leave)tell();else veil(LEG.leave?.[0]||'',LEG.leave?.[1]||'#fff8e8',S?tell:go);
  }
}
const TINY=.64, KNEE=452;                          // his size inside her mouth; the row of his running pictures where the water begins
const BASE=['hero','jump','slide','bump','things','fly'], EXTRA=['reward','birds',...Object.keys(REDCELL).map(k=>k+'-skin')];
const STAR=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z" fill="${on?'#ffb81f':'#e6d7ba'}" stroke="${on?'#b86a00':'#cdb88f'}" stroke-width="1.200" stroke-linejoin="round"/></svg>`;
const three=n=>[1,2,3].map(i=>STAR(i<=n)).join('');
let best={}; try{best=JSON.parse(localStorage.getItem('hanuman-stars'))||{}}catch{}
const keep=()=>{try{localStorage.setItem('hanuman-stars',JSON.stringify(best))}catch{}};
const SHADE={"end-1":[940,"4f7758597b5b6e8c747d9c787f97687d8c507a834274773b70794d949f7c91986f999a68a18c539e8555a08452aa8650aa7e47a27238ae7b42a867369569318c6e2ca483399a8b48a09b5b9d9a5f96925f86875c949673787f676e79666a776863716667767266747266757166746c67746769766768756867756a67756c67756d66746d67746c67756b677469"],"end-2":[940,"2a3375242c6b1c245d192057202863293273343e8452579261619669629161588e6459916a5ba068519f7959987860a08867a1a376a5a479b49873b5866cb87969c3665ec25857c24b50c1454ec03f4cc23b4ac33548c43247c33247c32d44c12b44c22b44c32a43c32942c12b44c32943c22942c12740bf2841bf2740be253ebc273fbd253ebc2740bd253ebc"],"end-3":[940,"7db0d570a9d860a2da599fdb5ba0db65a4da78add899bcc8afc5bac0ceb6dddab2ebddaaecd9a2edd294edcf91eed19ce9cea4e3ccabcac7bbacbcc7a7bfcfbdced5c6d3d7ced6d5d3d8d2d0d4d2ccd4d4c0cbceaabbbcadbcb4b4bfb2b2c0bac9ceccc6cdcec5cbcdb9c3caa1b7c791abc1839eb88ea8bfa0b5c5b1bfc9b6c2c9b0bec8a7b8c6a0b3c49bb0c3"],"end-4":[940,"68323a703e5870426e734780784d9182539d9259a1a962a3be6a9fd5748ee27c7ad48668b2766997635d9762558e5944bc7b53bd7343b9714eb46635a86544a362449d644d9a6652b5744bb06c4baf694ea86b52c37553b6674ea35d50b467558f554d774a456540436c4445804e48995a4ea55f519f5c4f93574d89524a814e497f4d48834f498b534b90564d"],"end-5":[940,"9e7b6c986f59886d5185624280684a8e6a4c825d3d705e3c86714f9a8563a28a60a9976da1936f95866b92876d8a8167aa9a829b85708d745c88725ea88264997c5aa78a659f7c5c956a50986b4bbe8c60c99662b57c4f97745cad9e95baada48b827e7f7775a095918c83818c837fa49991ada198a79b949f948e998f89958b87958b86978d889c928ca0958f"],"start-1":[940,"4454204d58255255305c58385f5734685f3c7e7a5d8581668c896e989779918e6c9386609986609b89649b825b987a4f98734b7d5d3f856f528c684a91633d9a71489d8050927a4a886c40906e41896b398a6a35ab7b32a774389470458873426f6c35434e242c3c193a471f5d5f2f786b3a7e6c3d7668396a62345d5c2e54572a53562a5a5a2d6461326c6535"],"start-2":[940,"71b6e565b2e459ade442a5e751ade468b6dd83bed6acc9cabdcac1c6c5b0c2baa2c7baa2c6b08fc0b496bcbca98dabaa74a2a7649cab5a96a64c94a7498da33889a5568d9d849388858d8c96989a98968b9f968ba19187a4948ba192949588949b8e96a79a9ca7999ba89a9ca2959a9b8e969a8d969b8e969d9097a09298a19499a29499a193999e91989d9097"],"start-3":[940,"58a3dd67aadd91bedbb3cad4caccc3c7cbc3c3d3c6c9d5b8d5d9ade3dea5e8d899e9cc89e9c27be7bd75f4c87cf7cf89edcb95e1c295d5b57ec5b379c5ba88beb384b2b175a5af74b2b97aa9b57e93a5728fa4647e993c70952d7896357c973d7497326d942c688f2b678d2c688c2f6c8c2f6b8b2f64852d5a7d2a5073264f71265578285f812b66872d68882e"],"start-4":[940,"68b1fa82bef990c2f18fb7cf98afa398a48798a16f868f618c8b6d9b9889979e8c8c956baeb93f89a14e66ae8e6db48b62af856eb49058aa876cb87e56a87a4fa67469b97870b87851905446875470a36589a9677da4606d985a5e884d7089265d841e68983570a33973ac357aaf337fb32f86b9327bb33077b13073ae2e72ae2e76b02f7ab23080b63182b731"],"start-5":[940,"2817132718152718162416132013102214112b1b192f1f1e281a1c281a1c281a1e2d1e222e1f2534252d372c3a423948463d4c413849443948493a455141434d423d4f433b6b6058625d61514d64514b61544e5f4f48586245465342443f3a4b423a453a343b2d2f41282e431b253c19233a111e37101c340e1a310e1a2f0e1a300e1a300f1b32101c34101d35"],"start-6":[940,"6f445d794b657f4e6c975b6caa6460b76d54a95e4fa4554ba85c54af624ca76756b26649b56c49bb7149ca7441d17b47bc7857bf724ab36f479e6c68946a6f89606aa0674493573e9b6548815a6d6a548d604c8b59478b52478d50458e4f48984c45954a44994a48a24a469d4b45964d46954d45944d45954c45964c46984b46994b469a4b46994c46984c4697"],"story-caught":[940,"896e7e9373789a7472a47565bb824fbc8750b57c4fac6c49b17243b9804dcd915db68159c38b5dbd895ba77f68b2735ab17657b77350ad714c95614d775266735a827f5e7d6851846254906759985754a85a57ac5c5ab25c5ab25c5bb65c5cb85857af5858b15857b25857b15858b15a59b35b5ab55b5ab45a59b35958b25958b25958b25958b25959b35a59b3"],"story-garden":[940,"12201c232622302d263330282d2f3125363b3547504b50594a515c364658444c594f50514e4846514543443c3e453c38313c403347524552614a4f5539434432444b2d3b432e3b444245484b433d4b413654493b514a3e574d4a675645635343554b4251483f4d443c4d423b483d374338323d322c372d26332922312720312720322821362b253a2f293b302a"],"story-laugh":[940,"80bae47bb7e271b2dd66a6c76da6bd60adc277a9aa778f8f828f93849ba58a9397798e8c6e877c73937d58877551857b5f8c8569989c48899450929f669ea96297a04e8594588e9c3e7d863a7c8b4f8693649195598d964786924a89973e7d8f3c7d8f296e8321627924667c3073873a7b8d3d7d8f3b7b8e37788a3274872f71852e70842f7185327488357689"],"story-meeting":[940,"7a8f72839a858ca39d9eb9c9a8c6e2a4c2daaac2cfb7cbcdb8ccceb1c1b3abb4a3abaa9caba38eada28ab2a189b19778a88f6ba78967a88d66b2976bb49863b59862ba8b46c0933ab68f2fb89936af964084842da98f2d9377277e762a8e8f3c8b8845727a2e636e266672287b7f3687873c8587368386368083367b7f34777d33767c33797e347e813882843a"],"story-surasa":[940,"81bae17eb8dd79b1c7749dae6daabc5eaab97aa9a376978d857f747a837e7986867d8f817c997c608470557f735782775f8b805e8d83678c89749ba0598294918da89994a4b38fa3c4959fca959ccf989bd5aca5d2b1b0dac0b8d4bfb7d4bbbdd2b4bed7b9c3dbbdbdd9bbbfd6b8c1d3b8bed4babcd4babdd5b9bed6b9bfd7b9bfd7b9bfd6b9bfd6b9bfd5b8bf"]};      // the colours of the pictures, from top to bottom
const SCREEN={
  start:{1:['start-1',632,'','The sage’s hair is tied to the tree. Run before he opens his eyes!'],2:['start-2',425,'','Sita is far away in Lanka, across the whole ocean. Run and leap!'],3:['start-3',510,'','Little Hanuman is hungry, and the sun looks like a giant mango.'],
    4:['start-4',748,'','Cross the lake, find your disguise and greet the two strangers.'],5:['start-5',760,'','Small as a cat, slip past the sleepy guards and look for Sita.'],6:['start-6',430,'','The guards set fire to his tail. They will wish they had not.']},
  story:{'story-surasa':[604,'“Nobody passes without entering my mouth!”','Surasa, the great sea serpent. Tap to grow and break the rocks.','Grow!','grow',36],'story-laugh':[440,'“Clever little one!”','Surasa laughs and lets him pass. “Go, with my blessing.”','Go!'],'story-meeting':[618,'“Your words are gentle and true.”','Now carry Rama and Lakshmana up the mountain before sunset.','Carry','carry'],
    'story-garden':[727,'There she is!','A lady in yellow sits alone by the lotus pond. Climb down softly.','Climb','climb'],'story-caught':[516,'Caught!','Guards light his tail. Sita prays, and the fire feels cool.','Go!','next',75]},
  end:{1:['end-1',553,'The sage forgives him','“Being playful is fun, but always be kind.”','',205],2:['end-2',0,'Lanka at last!','Somewhere here, Sita is waiting.','',0],3:['end-3',0,'He gives the sun back','Morning returns to every village.','',0],
    4:['end-4',606,'Rama and Sugriva are friends','And Rama gives Hanuman a big hug.','',244],5:['end-5',596,'She gave him her jewel','Now Rama will know she is waiting.','',270],6:['end-2',0,'Sita is safe','Hanuman leaps home to tell Rama.','',0]},
};
const round5=(id,sign,name,big)=>{const b=$(id);b.className=big?'prime':'rnd';b.innerHTML=big?`<em><i></i></em><img src="img/b-p-${sign}.webp" alt=""><b>${name}</b>`:`<img src="img/b-${sign}.webp" alt=""><span>${name}</span>`};
addEventListener('load',()=>setTimeout(()=>{for(const n of['bar','sound-'+(SND.muted?'off':'on'),'plate','plate-short','again','home','back',...['run','grow','carry','climb','play','next','again','home'].map(n=>'p-'+n)])new Image().src=`img/b-${n}.webp`},600));
const GLINT=[[8,9,1.5,2.1,.3],[17,6,2,2.7,1.6],[27,10,1.5,2.3,1.1],[36,7,2,1.9,.7],[45,10,2,2.6,2.1],[53,6,1.5,2.2,.2],[61,9,2.5,2.4,1.4],[69,7,1.5,2,.9],[77,10,2,2.8,1.9],[85,6,2,2.2,.5],[92,9,1.5,2.5,1.2]].map(([x,y,r,t,d])=>`<i style="left:${x}%;top:${y}px;width:${r}px;height:${r}px;animation:glint ${t}s linear -${d}s infinite"></i>`).join('');
const barOf=id=>{const e=$(id);let b=e.querySelector('.bar');if(!b){b=document.createElement('div');b.className='bar';b.setAttribute('aria-hidden','true');b.innerHTML=`<img src="img/b-bar.webp" alt=""><div>${GLINT}<u></u></div>`;(e.querySelector('.slot')||e).append(b)}return b};
let bar0=0;
function bar5(id,p,first){                        // p = 0 to 1; the light glides there and never goes back
  const b=barOf(id),u=b.querySelector('u'); if(first){bar0=performance.now();b.className='bar';u.style.transition='none';b.p=0;u.style.width=0;u.offsetWidth;u.style.transition=''} b.p=Math.max(b.p||0,p); u.style.width=b.p*100+'%';
  if(id==='start'){const g=$('go');if(first){g.className='prime load';g.innerHTML='<b></b><span>Loading</span>'}g.firstChild.textContent=Math.round(b.p*100)+'%'}else b.style.transform=`scale(${$('phone').clientWidth/390})`;
}
async function full5(){                           // the bar fills up and fades before Run! comes; when the pictures were here already it is never shown
  const b=barOf('start'),rest=t=>new Promise(r=>setTimeout(r,t)); if(performance.now()-bar0<250){b.className='bar off';return} bar5('start',1); await rest(280); b.classList.add('gone'); $('go').classList.add('gone'); await rest(320);
}
const soft=t=>t*t*t*(t*(t*6-15)+10);
function darker([r,g,b],v){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,s=clamp((M?d/M:0)*1.25,.45,.78);return[r,g,b].map(c=>Math.round(255*v*(1-s*(d?(M-c)/d:0)))).join()}
function tint(pic,y0,y1,v){const n=SHADE[pic][1].length/6,a=[0,0,0],i0=clamp(Math.floor(y0/20),0,n-1),i1=clamp(Math.floor(y1/20),i0,n-1);for(let i=i0;i<=i1;i++)for(let k=0;k<3;k++)a[k]+=parseInt(SHADE[pic][1].substr(i*6+k*2,2),16)/(i1-i0+1);return darker(a,v)}
function layer(c,start,end,H,down=true){          // colour and blur grow together from start to end on a smooth curve, then stay
  const L=Math.abs(end-start),box=down?`top:${start}px;height:${H-start}px`:`top:0;height:${start}px`,d=down?'bottom':'top',R=n=>[...Array(n+1).keys()];
  const g=R(14).map(i=>`rgba(${c},${(soft(i/14)*(down?.9:.74)).toFixed(3)}) ${Math.round(L*i/14)}px`).join(),m=R(7).map(i=>`rgba(0,0,0,${soft(i/7).toFixed(3)}) ${Math.round(L*(.25+.75*i/7))}px`).join();
  return`<div style="${box};-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px);-webkit-mask-image:linear-gradient(to ${d},${m});mask-image:linear-gradient(to ${d},${m})"></div><div style="${box};background:linear-gradient(to ${d},${g})"></div>`;
}
const laid={};                                    // how each open screen is laid out, so that it can be done again when the phone is turned or its bars come and go
function lay(id,how){
  laid[id]=how; const e=$(id),p=$('phone'),k=p.clientWidth/390,H=Math.round(p.clientHeight/k),q=s=>e.querySelector(s),inn=q('.in'); if(e.hidden)return; inn.style.height=H+'px'; inn.style.transform=`scale(${k})`;
  const h=q('h1,h2'),n=h.textContent.length; h.style.fontSize=(n<=17?31:n<=22?27:n<=32?24:22)+'px'; const img=q('.bg'),back=q('.lay'),short=H<740; e.classList.toggle('short',short);
  if(how.kind==='sky'){img.hidden=true;inn.style.background='none';q('.prime').style.zoom=clamp((H*.125-12)/92,.7,1);back.innerHTML=layer(how.tint,Math.max(320,q('.words').offsetHeight+230),84,H,false);return}
  const{pic,feet=0,face=0,head=0}=how,last=how.kind==='end',F=q('.low').offsetTop-8,T=H-(last?short?168:180:Math.max(122,q('.words').offsetHeight+42)); q('.prime').style.zoom=''; let y=feet?Math.min(0,F-feet):0;      // the people stand clear of the big button
  const hd=last?face:head,free=last?short?92:122:12,z=hd&&y+hd<free?(F-free)/(feet-hd):1,edge=q('.edge'); edge.innerHTML=''; if(z<1)y=free-hd*z;          // head, face = this must be seen: on a short phone the whole picture gets smaller and goes on at its sides like in a mirror
  img.style.width=390*z+'px'; img.style.height=940*z+'px'; img.style.left=195*(1-z)+'px'; if(z<1)edge.innerHTML=[-1,1].map(d=>`<img src="img/s-${pic}.webp" alt="" style="width:${390*z}px;height:${940*z}px;top:${y}px;left:${195*(1-z)+d*(390*z-2)}px">`).join('');
  const c=last?tint(pic,T-y,T-y+170,.23):tint(pic,T-y-20,T-y+110,.23); img.hidden=false; if(!img.src.endsWith(pic+'.webp'))img.src='img/s-'+pic+'.webp'; img.style.top=y+'px'; inn.style.background=`rgb(${c})`;
  back.innerHTML=last?layer(tint(pic,-y,110-y,.25),short?120:190,short?34:56,H,false)+layer(c,short?T-125:Math.min(T-165,Math.max(T-250,(feet?feet+y:0)-50)),T+6,H):layer(c,Math.min(T-165,Math.max(T-265,feet+y-50)),T+6,H);
}
addEventListener('resize',()=>{for(const id in laid)if(!$(id).hidden)lay(id,laid[id])}); document.fonts?.ready.then(()=>{for(const id in laid)if(!$(id).hidden)lay(id,laid[id])});
function skyTint(g){                              // the colour of the sky he runs under
  try{const t=g.textures.get(LEG.back||PLACES[Math.max(0,g.zone||0)].sky).source[0].image,c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(t,0,0,t.width,t.height*.4,0,0,8,8);const p=x.getImageData(0,0,8,8).data,a=[0,0,0];for(let i=0;i<256;i++)if(i%4<3)a[i%4]+=p[i]/64;return darker(a,.24)}catch{return'34,40,61'}
}
const STAR5=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z" fill="${on?'#ffc02e':'rgba(255,255,255,.28)'}" stroke="${on?'#a85f00':'rgba(255,255,255,.55)'}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const later5=m=>setTimeout(()=>{SND.ready(...{2:['snake'],4:['rama'],5:['guard','sita'],6:['lanka-fire','fire-loop']}[m.n]||[]);for(const p of[...m.legs.map(l=>l.story?.picture.match(/story-\w+/)[0]),SCREEN.end[m.n]?.[0]])if(p)new Image().src='img/s-'+p+'.webp'},4000);      // the next pictures come while he runs
function home(){
  const g=window.game; if(g){g.playing=false;g.paused=false} LEG=null; for(const i of['start','card','story','pause'])$(i).hidden=true; $('hud').hidden=true; $('say').style.opacity=0; $('near').className=''; $('power').hidden=true; $('boost').style.opacity=$('edge').style.opacity=0;
  SND.pause(false); SND.hush(); SND.loop('fire-loop',false); if(entering){SND.music(true);SND.rest(false)} window.stages.show();
}
let entering=0;
async function enter(m){
  const g=window.game,me=++entering,go=$('go'); if(!g)return; g.playing=false; g.paused=false; LEG=null; window.stages.hide(m); $('card').hidden=$('story').hidden=true; $('hud').hidden=true; $('near').className='';
  const s=$('start'); const D5=SCREEN.start[m.n]; $('title').textContent=m.name; $('intro').textContent=D5[3]; s.hidden=false; go.disabled=true; bar5('start',0,1); SND.rest(true); SND.hush(); SND.loop('fire-loop',false); round5('back','back','Back'); lay('start',{kind:'low',pic:D5[0],feet:D5[1]});
  icon('iB',m.fruitPic||m.fruit); icon('iL',m.prize.icon); if(m.chaser)$('near').innerHTML=`<img src="${m.chaser.face}" alt=""><p>${m.chaser.says}</p>`;
  try{await g.open(m,p=>{if(me===entering)bar5('start',p)})}catch{if(me===entering){SND.rest(false);$('intro').textContent='The pictures could not be loaded. Check the internet and try again.';barOf('start').className='bar off';round5('go','again','Again',1);lay('start',laid.start);go.disabled=false;go.onclick=()=>enter(m)}return}
  if(me!==entering)return; SND.rest(false); g.mission=m; g.fresh(); g.playing=false; await full5(); if(me!==entering)return; round5('go','run','Run!',1); go.disabled=false;
  go.onclick=()=>{$('start').hidden=true;$('hud').hidden=false;g.fresh();later5(m);SND.ready('hit-birds');setTimeout(()=>g.playing&&g.legNo===0&&g.dist<9&&g.say(m.hint),2300)};
}
function veil(words,colour,mid){const v=$('veil'),n=parseInt(colour.slice(1),16);v.style.background=colour;v.style.color=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11<130?'#fff':'';v.firstElementChild.textContent=words;v.className='on';setTimeout(async()=>{await mid();setTimeout(()=>v.className='',words?700:80)},650)}
function story(s,go){
  if(/story-meeting/.test(s.picture))SND.play('rama'); const e=$('story'),k=s.picture.match(/story-\w+/)[0],[feet,head,words,name,sign='next',eyes]=SCREEN.story[k]; $('stitle').textContent=head; $('stext').textContent=words; round5('snext',sign,name,1); $('say').style.opacity=0; $('hud').hidden=true; e.hidden=false; lay('story',{kind:'low',pic:k,feet,head:eyes});
  $('snext').onclick=()=>{$('hud').hidden=false;go()};
}
function card(kind,g){
  SND.music(true); SND.loop('fire-loop',false); $('say').style.opacity=0; const done=kind==='done',c=$('card'),next=MISSIONS[MISSIONS.indexOf(M)+1]; $('hud').hidden=true; $('tally').hidden=!done; $('house').hidden=!done||!next; c.classList.toggle('sky',!done);
  if(done){
    const rows=[['Collected',g.points],['Finish',500]]; if(!g.bumps)rows.push(['No bumps',200]);
    const total=rows.reduce((a,r)=>a+r[1],0),stars=total>=M.stars[1]&&g.found>=M.prizes3?3:total>=M.stars[0]?2:1,b=best[M.n],D5=SCREEN.end[M.n]; g.total=total; best[M.n]={stars:Math.max(stars,b?.stars||0),points:Math.max(total,b?.points||0)}; keep();
    $('sum').textContent=total.toLocaleString('en-IN'); $('stars').innerHTML=[1,2,3].map(i=>STAR5(i<=stars)).join(''); $('stars').setAttribute('aria-label',stars+' of 3 stars'); $('lines').innerHTML=rows.map(([a,b])=>`<span>${a} <b>${b.toLocaleString('en-IN')}</b></span>`).join('');
    $('head').textContent=D5[2]; $('text').textContent=D5[3]; round5('replay','again','Again'); $('replay').onclick=()=>{SND.hush();c.hidden=true;$('hud').hidden=false;g.fresh()}; round5('house','home','Home'); $('house').onclick=home;
    next?round5('again','next','Next',1):round5('again','home','Home',1); $('again').onclick=()=>next?enter(next):home(); c.hidden=false; lay('card',{kind:'end',pic:D5[0],feet:D5[1],face:D5[5]});
  }else{
    const sunset=kind==='sunset'; $('head').textContent=sunset?LEG.late[0]:M.chaser?M.chaser.caught:'Let’s try that again'; $('text').textContent=sunset?LEG.late[1]:M.chaser?M.chaser.text:M.slip.text.replace(' to the start of this place','')+' You keep what you found.';
    round5('again','again','Again',1); $('again').onclick=()=>{c.hidden=true;$('hud').hidden=false;SND.hush();g.leg(g.legNo,M.chaser?PLACES[Math.max(0,g.zone)].at:0)}; round5('replay','home','Home'); $('replay').onclick=home; c.hidden=false; lay('card',{kind:'sky',tint:skyTint(g)});
  }
}
$('stop').onclick=()=>{const g=window.game;if(!g.playing)return;g.paused=true;SND.pause(true);$('pause').hidden=false;round5('resume','play','Play',1);round5('leave','home','Home');lay('pause',{kind:'sky',tint:skyTint(g)})};
$('resume').onclick=()=>{SND.pause(false);window.game.paused=false;$('pause').hidden=true}; $('leave').onclick=home; $('back').onclick=()=>{entering++;home()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&LEG&&window.game?.playing&&$('start').hidden)$('stop').click()});
const icon=(id,k)=>{if(k==='firefly')k='banana';const a=Object.keys(ATLAS).find(a=>ATLAS[a][k]),[x,y,w,h]=ATLAS[a][k],[W,H]=SHEET[a],s=id==='iB'?25/Math.hypot(w,h):24/Math.max(w,h);$(id).style.cssText=`background-image:url(img/${a}.webp);background-size:${W*s}px ${H*s}px;background-position:${-x*s}px ${-y*s}px;width:${w*s}px;height:${h*s}px`};

const box=()=>({w:Math.round(phone.clientWidth*D),h:Math.round(phone.clientHeight*D)});
const b=box(),game=new Phaser.Game({type:Phaser.WEBGL,width:b.w,height:b.h,parent:phone,scene:Mission,banner:false,render:{mipmapFilter:'LINEAR_MIPMAP_LINEAR'},audio:{noAudio:true},scale:{mode:Phaser.Scale.NONE}});
game.events.once('ready',()=>phone.prepend(...phone.querySelectorAll('canvas')));
const ro=new ResizeObserver(()=>{const b=box();if(b.w&&b.h&&game.isBooted)game.scale.resize(b.w,b.h)});ro.observe(phone);
let f=null;
$('power').onclick=()=>window.game.tap(); $('power').addEventListener('pointerdown',()=>{if(LEG?.statue)window.game.press=true}); for(const k of['pointerup','pointercancel','blur'])addEventListener(k,()=>{if(window.game)window.game.press=false}); phone.addEventListener('contextmenu',e=>e.preventDefault());
phone.addEventListener('pointerdown',e=>{if(f||e.target.closest('button,#home')||!window.game)return;f={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:e.timeStamp,x:e.clientX,y:e.clientY,trail:[e],t:e.timeStamp,v:0};window.game.held=true;if(M?.sings)wakeEar();if(LEG?.scene)SCENES.poke(window.game);if(LEG?.ground==='song'){const r=phone.getBoundingClientRect();window.game.pick((e.clientX-r.left)*D,(e.clientY-r.top)*D)}});
addEventListener('pointermove',e=>{
  if(!f||e.pointerId!==f.id)return; const s=window.game,dx=e.clientX-f.x,dy=e.clientY-f.y,dt=Math.max(1,e.timeStamp-f.t);
  f.trail=f.trail.filter(q=>e.timeStamp-q.timeStamp<150); f.trail.push(e);
  const q=f.trail[0],up=q.clientY-e.clientY,across=Math.abs(e.clientX-q.clientX); if(up>32&&up>across){s.jump();f.trail=[e]}else if(-up>32&&-up>across){s.slide();f.trail=[e]}
  if(LEG)s.steer(dx,dy); const m=Math.min(1,dt/40); f.v+=(dx/dt-f.v)*m; f.x=e.clientX; f.y=e.clientY; f.t=e.timeStamp;
});
const lift=e=>{if(!f||e.pointerId!==f.id)return;const s=window.game;s.held=false;if(e.type==='pointerup'&&e.timeStamp-f.t0<350&&Math.hypot(e.clientX-f.x0,e.clientY-f.y0)<14)s.tap();if(LEG&&e.type==='pointerup'&&e.timeStamp-f.t<60)s.steer(clamp(f.v,-1.2,1.2)*130);f=null};
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
setInterval(()=>{const g=window.game;if(!document.hidden&&g?.man&&LEG&&!g.paused)g.sure()},700);
let slow=0; const watch=setInterval(()=>{if(document.hidden||!window.game||!LEG||!window.game.playing)return;slow=game.loop.actualFps<45?slow+1:0;if(slow>=3&&D>1){D=Math.max(1,D*.75);slow=0;const b=box();game.scale.resize(b.w,b.h)}if(D<=1)clearInterval(watch)},1000);
for(const k of['touchend','click'])phone.addEventListener(k,()=>{if(M?.sings)wakeEar()},{passive:true});      // iPhones allow sound only from here
window.peek=()=>({M,LEG,TRAIL,END,PLACES,MISSIONS}); window.enter=enter;     // for testing
home();
}
}
