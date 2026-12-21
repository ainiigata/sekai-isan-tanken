// Expedition 5. Vector diagrams and animated scenes for the 130-site edition.
// The artwork is independent of the real, credited study photographs.
module.exports = p => {
 const {c,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,birds}=p
 const {chalk,sand,clay,wood,brick,cream2,pineGreen,leaf,lime,teal,blue,ice,stone,ink,plum,N,at,polygon,tri,arrow,focus,water,hill,ground,peak,tree,jungle,boat,arch,windowRow,building,masonry,palm,cascade,shimmer,shell,flower}=require("./world-art.cjs")(p)
 const scenes={}
 // 101–110. A river junction, buildings, and an underground chamber.
 function desert(t){ridge(275,65,'#d8965b',8);ridge(347,53,'#e6b375',2);ground(370);birds(t)}
 function street(t,y,base=cream2,flying=true){
  N(12,k=>building(110*k-6,y,113,96+rand(k)*78,[base,'#edc399','#eb9583',cream][k%4],k%3?brick:clay))
  if(flying)birds(t)
 }
 const zoom=(x,y,s,fn)=>at(640,286,s,()=>{c.translate(-x,-y);fn()})
 function stupa(x,y,s,door=false){
  at(x,y,s,()=>{
   const color=door?'#e4ad77':'#bc6448'
   N(4,k=>box(-134+k*9,-20*(k+1),268-18*k,22,k%2?color:brick,3))
   if(door){box(-111,-194,222,182,color);N(3,k=>{box(-126+k*23,-216-k*24,252-k*46,27,k%2?sand:brick,4)})
    arch(0,0,74,145,sand);arch(0,0,51,128,ink);N(2,k=>arch(k?77:-77,-55,26,57,wood))}
   else {pathD('M-101 -79Q-105 -145 -56 -180L-38 -220H38L56 -180Q105 -145 101 -79Z',color)
    box(-111,-101,222,18,brick,4);box(-77,-179,154,15,brick,5)}
   for(let k=0;k<7;k++)box(-62+k*7,-(door?283:224)-k*13,124-14*k,14,k%2?color:wood,4)
   const q=door?-357:-300;tri(0,q,22,76,yellow);dot(0,q-78,7,yellow)
  })
 }
 scenes[101]=(i,t)=>{
  if(i<2){
   hill(319);water(t,224)
   polygon([-20,245,232,261,508,281,811,307,1028,343,703,398,356,507,20,585,-20,585],lime)
   N(18,k=>at(37+124*(k%6),345+58*Math.floor(k/6),.56,()=>{if(k<12||k<15)building(0,0,154,98,k%2?cream:wood,brick,1)}))
   boat(920+46*t,478,.65,t,false);boat(370+t*48,252,.44,t,false)
   if(i){arrow(876+t*50,221,.5,.9);arrow(851+t*54,471,-.42,.9)}
  } else {
   hill();ground(438,lime)
   zoom(i===3?340:i===4?917:645,305,i===3||i===4?1+.53*ease(t/3):1,()=>{
    N(4,k=>box(185+k*97,328,17,130,wood))
    box(140,204,412,142,wood);N(9,k=>line([141,214+15*k,550,214+15*k],clay,4))
    tri(344,209,240,120,brick);windowRow(210,244,4,89,58)
    masonry(728,178,408,279,22,'#ffcf8f','#d98661');tri(934,181,238,97,brick)
    N(4,k=>arch(780+100*k,451,67,93,wood));windowRow(786,226,4,100,65,teal)
    box(699,324,469,22,wood);box(699,265,469,12,wood)
    N(16,k=>box(704+30*k,273,8,56,wood))
    if(i===4)shimmer(913,304,290,t)
   })
   thicket(15,511,1.2,3);thicket(1252,505,1.4,8)
  }
  birds(t)
 }
 scenes[102]=(i,t)=>{
  hill(355);ground(392,'#bbbc69')
  N(13,k=>stupa(110*k-8*t,368+rand(k)*55,.17+rand(k)*.25,!!(k%2)))
  if(i<2){stupa(334,492,.98);stupa(885,490,.97,true);birds(t);return}
  stupa(630,507,1.04,i>3)
  if(i===2||i===3){
    let a=i===3?1:ease((t-.6)/2.1)
    save();box(489,508-293*a,282,294*a,'transparent');c.clip()
    polygon([498,486,535,398,550,328,630,255,705,328,734,398,760,486],sand)
    c.clip();masonry(491,261,285,249,23);end()
    if(i===3){oval(630,507,245,30,null,cream,6);let a=t*1.6;dot(630+245*cos(a),507+30*sin(a),14,yellow,navy,4)}
  }else if(i===5){arch(630,507,145,182,wood);arch(630,507,120,161,sand);arrow(420+42*sin(t*3),458);shimmer(634,404,100,t)}
 }
 scenes[103]=(i,t)=>{
  if(i<3){
   desert(t);ground(466,'#bae0a2')
   box(227,291,795,185,clay);box(262,265,724,220,cream2)
   const dome=(x,y,s)=>at(x,y,s,()=>{
    box(-145,-51,290,56,blue)
    pathD('M-145 -52Q-183 -162 0 -204Q183 -162 145 -52Z',teal)
    N(15,k=>{let dx=(k-7)*19;pathD('M0 -202 Q'+(dx*1.29)+' -150 '+dx+' -52',null,'#87e1da',5)})
    box(-151,-65,302,18,blue);line([0,-201,0,-237],wood,6);dot(0,-222,9,yellow)
   })
   dome(621,279,1);dome(355,284,.58);dome(912,284,.58)
   N(6,k=>arch(293+k*132,465,65,128,wood));masonry(456,236,327,253,19,'#dfb271','#c39054')
   arch(621,489,222,229,teal);arch(621,489,188,211,i===2?sand:ink)
   if(i===2){oval(621,469,87,20,clay);N(3,k=>arch(565+k*57,459,38,90,wood));shimmer(625,383,124,t)}
   else birds(t)
  }else{
   box(0,0,1280,570,cream2)
   const z=i===3?1+ease(t/4):i===4?2:2-ease(t/3)
   zoom(640,275,z,()=>N(21,k=>N(11,j=>{
    const x=640+(k-10)*66,y=275+(j-5)*66,d=(abs(k-10)+abs(j-5))%5
    box(x-31,y-31,62,62,[sand,blue,teal,cream,teal][d],4)
    if(!d)at(x,y,1,()=>box(-17,-17,34,34,blue),PI/4)
   })))
   if(i===4)focus(640,275,85,t)
  }
 }
 scenes[104]=(i,t)=>{
  if(i<4){
   ridge(268,94,'#adc2bd',4);ground(362,'#c4be81')
   N(5,k=>{let x=178+231*k,h=186+103*rand(k)
    peak(x,432,219,h,false,'#9a694f')
    if(i===2)badge(String(k+1),x+19,380-h,3*(t-k*.64),yellow,34)})
   if(i!==3)street(t,553,cream2,i!==2)
   else {pathD('M720 600Q200 505 673 404',null,cream2,54);arrow(478+t*24,476-t*14,-.37);birds(t)}
  }else{
   desert(t)
   zoom(640,294, i===4?.76+.48*ease(t/3):1,()=>{
    polygon([43,506,237,90,770,40,1024,114,1203,494,745,554,96,557],'#996448')
    line([237,90,416,152,309,338,361,556],wood,16)
    if(i===5){
     line([678,335,735,296,880,300,927,237,945,267,974,263],sand,15)
     line([741,302,731,417,697,418],sand,14);line([864,302,899,403,927,401],sand,14)
     pathD('M940 254Q881 133 805 224M930 239Q938 137 1017 206',null,sand,13)
     dot(524,222,27,sand);line([524,254,524,347,469,417,524,347,581,417],sand,15)
     line([449,233,514,294,613,240],sand,15);shimmer(747,214,340,t)
    }
   })
  }
 }
 scenes[105]=(i,t)=>{
  desert(t)
  const mound=(x,y,r)=>at(x,y,r,()=>{oval(0,-5,383,38,'#80453058');pathD('M-365 0Q-199 -22 -142 -164Q-15 -262 120 -179Q243 -24 369 0Z','#c27e48');pathD('M-347 -3Q-196 -31 -142 -164Q-25 -247 75 -193Q-48 -146 -105 -68Z','#edab62')})
  if(i<2){N(13,k=>mound(36+207*(k%7)-7*t,344+81*Math.floor(k/7),.35));mound(617,502,.95);return}
  if(i<4){
   mound(641,492,1.25)
   const a=i===2?ease(t/3):1
   save();box(337,155,626*a,345,'transparent');c.clip()
   box(405,328,475,163,wood)
   N(2,k=>masonry(404+k*406,331,74,162,31,cream2,clay))
   box(459,297,362,54,cream2,8,wood,4);box(494,359,295,116,ink,12);end()
   if(i===3)arrow(640,231+10*sin(3*t),PI/2)
  }else{
   let a=i===4?0:ease((t-.5)/3)
   at(640,475,1-.82*a,()=>{box(-277,-197,554,195,clay);oval(0,-1,276,64,clay);oval(0,-197,277,70,cream2);oval(0,-197,226,51,'#bd8153');N(5,k=>pathD('M-277 '+(-180+38*k)+'q260 135 554 0',null,wood,4))})
   if(a)mound(640,491,1.23*a)
  }
 }
 function fortTower(x,y,h,w,col){
  box(x-w/2,y-h,w,h,col)
  box(x-w/2,y-h,w*.23,h,'#62281a35')
  N(5,k=>box(x-w/2+w*k/4-w/20,y-h-23,w/9,29,col,4))
  N(3,k=>box(x-w*.3+w*.3*k,y-h+23,12,35,wood,5))
 }
 scenes[106]=(i,t)=>{
  desert(t)
  if(i<2){
   box(162,234,973,224,'#d18c47')
   N(3,k=>fortTower(236+394*k,478,270+86*rand(k),174,'#e2a75e'))
   arch(424,458,104,163,wood);palm(1212,492,1.2,t);palm(62,461,1,t)
   if(i)arrow(814,315-t*31,-PI/2)
  }else if(i<4){
   if(i===2){
    oval(307,379,178,63,wood);oval(301,345,143,68,'#ac5832')
    N(5,k=>{let d=(t*.9+k/5)%1;dot(280+d*89,165+127*d*d,15,teal)})
    box(146,119,165,73,blue,17);arrow(599,357)
   }else{N(9,k=>{const a=k*2*PI/9;line([1021+88*cos(a),131+88*sin(a),1021+111*cos(a),131+111*sin(a)],yellow,8)})}
   N(i===2?1:3,k=>at(930-315*k,387,1,()=>{
    box(-132,-60,264,115,i===2?wood:'#be6b3e',6)
    polygon([-132,-60,-66,-106,196,-106,132,-60],i===2?clay:sand)
    polygon([132,-60,196,-106,196,14,132,55],wood)
    if(i===3)shimmer(11,-61,118,t)
   }))
  }else{
   const blocks=i===4?2+Math.floor(t*2.8):16+Math.floor(t*9.6)
   N(8,k=>box(190+k*114,458,112,65,stone,15,wood,4))
   N(blocks,k=>{let dx=k%8,row=Math.floor(k/8),a=1-ease(t*3-k*.16)
    box(192+dx*113+(row%2)*39,413-row*46-a*43,110,43,k%3?sand:'#d48e4a',4,wood,2)})
   palm(60,469,1,t)
  }
 }
 scenes[107]=(i,t)=>{
  water(t,252);boat(232+t*39,317,.74,t)
  if(i===1||i===2){
   const v=i===2?1:ease((t-.45)/2)
   at(750,385,1,()=>{
    pathD('M-192 0Q-180 144 0 140Q157 134 185 0Z','#af5683');oval(0,0,189,44,pink,cream,5)
    at(184,0,1,()=>{oval(-187,0,188,48,'#b26391',cream,5);oval(-185,4,159,29,pink)},.67*v)
    if(v>.45){dot(-30,-57,55,cream,ice,7);dot(-50,-75,14,chalk);spark(-86,-118,32,t)}
   })
   if(i===2)arrow(475,349,PI)
  }else{
   ground(360);N(3,k=>{box(92+385*k,364,304,96,cream2);N(3,j=>arch(154+k*385+85*j,458,42,68,wood))})
   let v=i===3?.12:i===4?ease(t/4):i===5?1-ease(t/4):.22
   pathD('M-55 521Q350 440 646 500T1350 470V600H-55Z','#ebb562')
   at(0,-203*v,1,()=>pathD('M-20 467Q246 518 622 477T1320 490V810H-20Z',sand))
   if(i===4||i===0)N(36,k=>box((rand(k)*1530+t*358)%1510-166,270+219*rand(50+k),89,5,'#fff2b58a',3))
   if(i===5){line([404,463,354,548],clay,17);line([471,463,448,548],clay,17);shimmer(443,439,104,t)}
  }
 }
 scenes[108]=(i,t)=>{
  desert(t)
  polygon([252,517,273,340,247,252,344,120,460,82,492,29,759,47,849,120,930,146,1012,376,972,518],clay)
  polygon([756,51,849,120,929,146,1012,376,972,518,835,516,874,264],brick)
  line([255,271,390,247,448,311,525,262,793,248],wood,6)
  const v=i===0||i===5?1:i===1?0:i===2?.36*ease(t/3):i===3?.36:i===4?.36+.63*ease(t/4):1
  save();box(363,75,533,447*v,'transparent');c.clip()
  box(395,208,455,309,'#e9a171')
  N(2,k=>N(5,j=>box(k===0?389:854-(j+1)*44,99+24*j,44*(j+1),157-j*24,sand)))
  box(369,239,506,32,'#d4824a',3,wood,4)
  N(2,k=>{box(410+363*k,281,59,235,sand);box(395+363*k,263,87,27,cream2);box(392+363*k,482,92,26,cream2)})
  if(i===0||i===5){tri(624,345,121,54,wood);box(538,342,173,174,cream2);box(562,367,124,149,wood)}end()
  if(i===2||i===4)arrow(1021,96+354*v,PI/2)
  if(i===3)focus(508,165,112,t)
 }
 function cedar(x,y,s){at(x,y,s,()=>{
  box(-12,-193,24,193,wood);N(4,k=>{const w=167-32*k
    line([-w+16,-92-k*40,0,-57-42*k,w-6,-96-39*k],wood,11)
    oval(0,-99-40*k,w,28,k%2?pineGreen:forest)})
 })}
 function logs(x,y,s){
  at(x,y,s,()=>N(3,k=>{box(-113,k*26,223,26,wood,10);dot(110,13+k*26,12,sand,clay,4);line([-80,7+k*26,59,7+k*26],clay,4)}))
 }
 scenes[109]=(i,t)=>{
  if(i===1){peak(789,462,669,391);hill(475);ground(493,'#b0c961');cedar(907,499,1.89);cedar(315,476,1.52);birds(t);return}
  if(i===4){tri(856,354,224,215,sand);tri(1123,355,180,130,clay);ground(339,sand);palm(216,332,.86,t)}
  else {peak(303,342,378,280);cedar(144,352,.83);cedar(396,353,1.09);building(686,355,221,99,cream2,clay,1)}
  water(t,337)
  if(i===2){box(-20,344,543,104,clay);logs(177+45*t,275,1);arrow(557,303)}
  let x=i===5?872-80*t:i===2?784:433+t*76
  boat(x,484,1.53,t)
  if(i===0||i===3||i===4)logs(x,397+4*sin(3*t),.69)
  if(i===5)N(9,k=>{let a=x-99+k*24;box(a,364-16*rand(k),20,88,k%2?yellow:sand,7,wood,2);line([a,415,a+20,415],wood,4)})
  birds(t)
 }
 scenes[110]=(i,t)=>{
  if(i<2){
   peak(252,500,540,522,false,'#92745c');peak(1123,504,508,597,false,stone);ground(476,lime)
   N(2,k=>at(532+k*278,479,k?.78:1,()=>{
    masonry(-141,-191,282,191,26,'#ba936f',wood);tri(0,-185,172,79,cream2)
    masonry(-74,-320,148,104,21,cream2,wood);tri(0,-313,103,112,stone)
    arch(0,0,64,110,wood)
   }))
   tree(212,503,.94,t);tree(1049,488,.82,t)
  }else{
   box(0,0,1280,575,stone)
   let u=i===2?ease(t/4):1
   save();box(50,65,1180*u,510,'transparent');c.clip()
   box(33,95,1210,460,plum);polygon([0,565,203,385,1088,385,1280,565],clay)
   N(4,k=>{let x=219+k*282;box(x-44,142,88,331,cream2);box(x-68,121,136,40,sand,4);box(x-67,449,134,44,sand,4)
    if(i===4)badge(String(k+1),x,305,3*(t-.6*k),yellow,36)})
   end()
   if(i===3)arrow(367,294+42*sin(2*t),PI/2)
   if(i===5){oval(640,70,76,27,chalk);save();c.globalAlpha=.8*ease(t/2);polygon([572,70,709,70,862,472,418,472],grad(74,400,chalk,'#fff7ae66'));oval(640,472,221,42,'#ffea92');shimmer(634,366,257,t);end()}
  }
 }
 // Atlantic sunlight, Baltic façades and the underground river.
 scenes[111]=(i,t)=>{
  if(i<2){
   hill(386);ground(387,lime)
   pathD('M62 450Q100 151 611 121Q1131 105 1220 441Z',leaf)
   pathD('M90 427Q106 379 147 344Q604 222 1145 333L1201 425Q675 499 90 427Z',chalk)
   N(21,k=>shell(113+k*54,430+34*sin(k/20*PI),30,25,t,stone))
   box(547,309,185,137,wood);box(563,322,153,26,ink);box(563,354,153,12,cream2)
   birds(t);return
  }
  box(0,0,1280,570,grad(0,480,'#404565','#e58856','#ffc675'))
  let f=i===2?0:i===3?ease(t/4):1
  dot(87,409-f*110,62,'#ffef8e')
  pathD('M142 528Q254 61 809 32Q1192 50 1306 360L1324 566H138Z','#466954')
  pathD('M165 522Q300 116 793 85Q1100 80 1290 449V575H149Z',wood)
  box(157,349,961,131,ink);box(137,266,292,53,ink)
  box(373,279,574,97,ink)
  arch(985,479,338,328,ink)
  N(6,k=>box(191+k*99,234,94,45,stone,6))
  N(8,k=>box(122+k*92,477,89,49,stone,7))
  box(97,317,275,32,'#b8b0a2',3)
  if(i===2)arrow(341+89*t,409)
  if(i===3)focus(182,294,56,t)
  let beam=i===5?1:i===4?ease(t/4):.14*f
  if(i>2){const edge=114+994*beam
   polygon([99,283,edge,283+110*beam,edge,319+147*beam,99,315],'#ffef85d9')
   if(i===5){let glow=c.createRadialGradient(976,365,9,976,365,216);glow.addColorStop(0,'#fff59a');glow.addColorStop(1,'#fff29d00');dot(976,365,216,glow);shimmer(992,318,222,t)}}
 }
 scenes[112]=(i,t)=>{
  water(t,297);ground(395,'#c2b569')
  const rock=(x,y,w,h)=>at(x,y,1,()=>{
   box(-w/2,-h,w,h,'#dfbf8a',15,'#936744',4)
   polygon([-w/2+3,-h+17,-w*.22,-h+29,-w*.18,-10,-w/2+4,-13],'#c2985d')
   N(26,k=>dot((rand(k)-.5)*(w-21),-10-(h-20)*rand(k+9),2+rand(k)*4,'#89612755'))
  })
  N(7,k=>rock(16+k*203,448,178,112+rand(k)*62))
  rock(434,512,162,319)
  if(i!==2)rock(838,512,162,319)
  if(i<2||i>=4)rock(636,195,639,99)
  if(i===2||i===3)focus(i===2?433:839,340,116,t)
  if(i===4)arrow(452+91*t,143)
  if(i===5)shimmer(638,321,205,t)
  birds(t)
 }
 function wallTower(x,y,s,t){
  at(x,y,s,()=>{masonry(-88,-224,176,224,21,'#e2c89d','#b6936c')
   N(3,k=>arch(-55+k*55,-139,19,51,ink))
   box(-110,-237,220,29,wood,5);tri(0,-233,127,187,brick)
   tri(-34,-239,57,151,'#d45238');line([0,-414,0,-452],wood,5);dot(0,-454,9,yellow)})
 }
 scenes[113]=(i,t)=>{
  hill(381);street(t,480);ground(485,lime)
  if(i===5){N(8,k=>building(176*k,534,156,117,cream2,brick,1));birds(t);wallTower(192,550,1,t);return}
  const z=i===3?1.38:1
  zoom(i===3?360:640,i===3?378:275,z,()=>{
   masonry(213,344,824,199,24,'#bca37f','#8c7559')
   N(14,k=>box(220+k*60,308,32,47,cream2,4))
   wallTower(327,517,1,t);wallTower(922,500,.91,t)
   if(i===2){badge('1',177,169,t*2);badge('2',1075,179,(t-1.1)*2)}
   if(i===4)arrow(475+66*t,300)
  })
 }
 scenes[114]=(i,t)=>{
  if(i===1){street(t,496);ground(492,'#c0ab8e');building(341,492,276,320,cream2,brick,4);building(700,492,377,370,'#daa680',clay,4);building(1035,492,292,304,cream,stone,3);return}
  function carving(){
   pathD('M-125 51Q-204 -154 0 -128Q215 -136 120 63L71 98L-74 99Z',stone)
   N(9,k=>dot(-125+31*k,-66+53*((k-4)/4)**2,34,'#b79e7c',wood,4))
   oval(0,0,90,111,cream2,wood,6);N(2,k=>{let x=k?-41:41;oval(x,3,19,10,chalk,wood,3);dot(x,4,7,ink)})
   line([0,0,-10,36,12,36],wood,6);pathD('M-27 62Q0 83 27 62',null,wood,6)
  }
  function vine(v){
   pathD('M0 130Q-11 54 53 16T66 -87Q-28 -178 -52 -75Q-61 -17 -6 -38Q24 -49 14 -77',null,forest,13)
   oval(-38,52,54,19,teal,forest,4,.58)
   if(v)N(7,k=>at(0,-59,1,()=>{oval(0,-30,14,23,pink,wood,3);dot(0,0,13,yellow)},k*PI*2/7))
  }
  box(-30,0,1350,562,cream2)
  zoom(i===3?411:i>=4?865:640,219,i===3||i>=4?1.64:1,()=>{
   N(4,k=>{let x=411+(k-1)*457;box(x-207,52,415,548,cream)
    arch(x,596,247,288,teal);line([x,308,x,563],cream2,15);line([x-126,439,x+126,439],cream2,15)
    at(x,199,1,()=>k%2?carving():vine(i===5||!i))
   })
  })
  if(i===2)focus(411,202,163,t)
  if(i===5)shimmer(661,191,242,t)
 }
 scenes[115]=(i,t)=>{
  hill(302);ground(302,lime)
  pathD('M-28 332Q195 493 554 384T1310 397M564 383Q742 367 715 267',null,teal,47)
  if(i===1){arrow(64+t*86,409,.12);arrow(678,300+14*t,2.06);return}
  oval(715,393,226,107,'#55914e')
  if(i!==2){masonry(622,150,191,178,19,clay,brick)
   N(3,k=>arch(658+k*58,238,25,58,wood));box(618,142,199,17,brick);line([717,144,717,67],wood,5);box(720,69,81,28,coral)
   if(i===3)focus(720,226,149,t)}
  if(i===0||i>3){
   N(2,j=>N(9,k=>building(k*174-112*j,481+75*j,175,81+46*rand(j*8+k),k%2?cream2:cream,brick,1)))
   if(i!==4)N(2,k=>at(244+k*77,455,i?ease(t/1.6):1,()=>{box(-32,-198,64,198,cream);arch(0,-88,25,63,teal);tri(0,-191,46,119,forest);dot(0,-317,8,yellow)}))
  }
  birds(t)
 }
 scenes[116]=(i,t)=>{
  hill(328);ground(360,lime)
  pathD('M-20 550L50 392L618 246L725 177L950 162L1321 435V590H-20Z','#699651')
  const wall=(points,j)=>{
   line(points,wood,32);line(points,cream2,24)
   if(i===j)focus(points[0],points[1],48,t)
  }
  if(i===0||i>=4)wall([164,414,394,352,701,361,675,462,368,499,82,497,164,414],4)
  if(i===0||i>=3)wall([522,313,640,219,1015,223,1134,370,919,430,530,398,522,313],3)
  if(i!==1)wall([667,252,762,192,975,212,999,301,707,321,667,252],2)
  building(845,253,225,89,cream2,stone,1);fortTower(776,268,161,90,cream2)
  if(i===5)shimmer(604,346,731,t)
  birds(t)
 }
 scenes[117]=(i,t)=>{
  if(i<3){
   hill(356);ground(385,lime);peak(970,441,440,431,false,stone)
   pathD('M707 441Q714 213 899 265Q1056 300 1063 441Z',ink)
   pathD('M-50 575C48 268 426 596 856 375',null,teal,83)
   N(3,k=>{let x=39+((118*t+240*k)%745);arrow(x,464+23*sin((x-300)*.008)-.09*(x-180),-.15,.67,cream)})
  }else{
   box(0,0,1280,564,grad(0,550,ink,plum,stone))
   N(14,k=>tri(96*k,0,76,-(84+130*rand(k)),k%2?stone:wood))
   N(2,k=>{let x=k?1280:0;at(x,0,k?-1:1,()=>polygon([0,35,324,88,219,223,362,358,333,502,528,572,0,575],wood),0,1)})
   water(t,i===5?475:405,570,ice,blue)
   pathD('M87 151 Q564 309 1193 165',null,cream2,15)
   if(i===3)N(3,k=>oval(645,393,64+k*43+15*sin(5*t),17+k*16,null,ice,7))
   if(i===4)arrow(290+t*134,484)
   if(i===5)arrow(642,242+33*t,PI/2)
  }
 }
 function arcade(x,y,s,t,ring){
  at(x,y,s,()=>{
   arch(0,0,173,182,wood)
   N(2,k=>{box(-102+178*k,-96,27,96,cream);N(3,j=>box(-102+k*178,-92+j*32,27,16,ink))})
   N(18,k=>{let a=PI+k*PI/18
    c.beginPath();c.arc(0,-94,89,a,a+PI/18+.01);paint(null,k%2?ink:cream,27)})
   if(ring){const q=PI+PI*ease((t-.3)/3.7);dot(89*cos(q),-94+89*sin(q),15,yellow,navy,4)}
  })
 }
 scenes[118]=(i,t)=>{
  peak(958,324,687,286);peak(191,307,448,267);ground(352,'#e9d8b4')
  zoom(i===3?640:638,i===3?213:307,i===2||i===3?1.95:1,()=>{
   box(34,104,1211,374,'#c29065');box(8,91,1260,25,brick)
   N(2,j=>N(7,k=>arcade(149+164*k,288+176*j,.8,t,i===3&&k===3&&j===0)))
   if(i===1||i===5||i===0){box(454,265,366,237,cream2);tri(638,272,199,102,brick)
    N(3,k=>arcade(526+112*k,501,.55,t,false));dot(637,189,62,plum);box(560,193,151,63,cream);arch(637,251,26,46,ink)}
  })
 }
 scenes[119]=(i,t)=>{
  peak(903,420,718,373,false,stone);peak(205,387,398,226,false,'#65707c');water(t,375)
  polygon([280,433,497,370,1011,364,1234,463,639,503],cream2)
  N(6,k=>at(507+k*96,423,.54,()=>building(0,0,156,96+rand(k)*51,sand,brick,1)))
  const nodes=[[359,424],[701,473],[1121,426],[1068,331],[929,286],[991,218],[848,154],[678,239],[705,299],[528,352],[359,424]]
  const a=i===2?2:i===3?2+4*ease(t/4):i===4?6:i===5?6+4*ease(t/4):10
  const pts=nodes.slice(0,1+Math.floor(a));let b=pts.at(-1)
  if(a%1){let d=nodes[Math.ceil(a)];b=b.map((x,j)=>x+(d[j]-x)*(a%1));pts.push(b)}
  line(pts.flat(),wood,19);line(pts.flat(),cream2,10);fortTower(845,168,50,86,cream2)
  if(i>=2){dot(...b,13,yellow,wood,4);if(i===4)focus(845,137,78,t)}
  boat(125+t*23,500,.65,t)
 }
 scenes[120]=(i,t)=>{
  if(i===4){desert(t);N(7,k=>masonry(156+140*k,350-31*k,135,135+31*k,42,cream2,clay));focus(723,258,75,t);return}
  hill(266);water(t,358)
  N(2,k=>{let x=k?1077:213;box(x-213,322,426,233,stone);building(x,322,302,126,cream2,brick,2);fortTower(x,311,178,108,cream2)})
  if(i===3){
   pathD('M375 401Q402 207 640 192Q878 207 905 401',null,wood,22)
   N(6,k=>line([440+k*80,277-73*sin(k*PI/5),440+k*80,505],wood,14))
   line([440,407,840,407],wood,17)
  }
  const count=19,n=i===2?1:i===3?1+Math.floor(t*1.54):10
  N(count,k=>{
   if(k>=n&&k<count-n)return
   const a=PI+.12+(PI-.24)/count*(k+.5)
   at(640+292*cos(a),401+241*sin(a),1,()=>box(-26,-27,52,57,cream2,3,wood,3),a+PI/2)
  })
  if(i===5)shimmer(631,132,355,t)
  if(i!==2)birds(t)
 }
 // The Sahara, the Albertine Rift, the Indian Ocean and the Americas.
 scenes[121]=(i,t)=>{
  desert(t)
  if(i===1){oval(642,479,425,249,'#e0a163');palm(118,456,.93,t);return}
  const up=i===5?1:ease((i-2+t/5)/5)*.46
  oval(641,386-85*up,547,151+89*up,'#cc8849')
  const ring=(j,n,r,y)=>{
   const turn=i===j+2?ease(t/3):1
   N(n,k=>{if(k/n>turn)return
    const a=2*PI*k/n,x=641+cos(a)*r,b=y+sin(a)*r*(.22+.23*up)
    at(x,b,1,()=>{
     box(-39,-56,79,69,[cream2,sand,cream,'#eda07c'][k%4],4,wood,3)
     box(-42,-60,84,15+21*up,'#ffdfa4',4,wood,2);box(-18,-14,18,27,wood)
    })
   })
  }
  if(i===0||i>2)ring(1,14,212,343-74*up)
  if(i===0||i>3)ring(2,25,355,393-114*up)
  if(i===0||i===5)ring(3,38,493,441-139*up)
  let y=310-54*up
  polygon([567,y,596,y-211+91*up,689,y-211+91*up,715,y],cream)
  N(2,k=>box(601+k*68,y-243+91*up,13,49,cream))
  N(3,k=>box(612+23*k,y-186+91*up,13,27,wood))
  if(i===2)focus(646,187,119,t)
 }
 function pelican(x,y,s,t,dip){
  at(x,y,s,()=>{
   oval(0,0,130,30,'#c0eef290');oval(0,-44,113,50,cream)
   pathD('M-112 -67Q-60 -126 47 -61Q33 -10 -112 -67',pink)
   at(62,-56,1,()=>{
    pathD('M0 0C-32 -109 -38 -126 16 -156',null,cream,42)
    dot(17,-152,34,cream)
    pathD('M38 -153L204 -104Q89 -57 32 -134Z',yellow,clay,4)
    line([39,-144,201,-104],coral,6);dot(23,-159,6,ink)
   },dip?1.04*ease((t-1)/1.5):.032*sin(t*4))
  })
 }
 scenes[122]=(i,t)=>{
  desert(t)
  if(i===1){N(7,k=>at(175+111*k+t*55,118+abs(3-k)*45,.82,()=>{
   let h=40*sin(t*6+k);pathD('M-58 '+h+'Q-19 -14 0 20Q19 -14 58 '+h,null,navy,8)}));return}
  water(t,278,570,'#63cfcc','#1686a3')
  if(i===0||i===2){pelican(330,361,.7,t);pelican(694,468,1.23,t);N(6,k=>pelican(741+k*102,300,.31,t+k));return}
  if(i===5){pelican(455,355,1.42,t,true);N(9,k=>{let u=clamp((t-1.8-k*.054)*.75);if(u>0&&u<1)dot(747+156*u*sin(k),413-330*u*(1-u),10,ice)});return}
  if(i===4)polygon([966,270,1330,263,1330,580,1134,564,1062,426],sand)
  N(3,k=>pelican(180+49*t+65*abs(k-1)+(i-3)*220,315+k*95,.66,t+k))
  N(6,k=>{let x=477+t*49+(i-3)*214+rand(k)*89,y=361+k*31+12*sin(5*t+k)
   oval(x,y,32,12,ice);polygon([x-27,y,x-59,y-18,x-59,y+17],ice);dot(x+17,y,4,navy)})
 }
 scenes[123]=(i,t)=>{
  hill(409)
  N(14,k=>tree(105*k,515,.8+rand(k)*.68,t))
  if(i<3){
   N(2,k=>tree(k?1206:61,517,2.2,t))
   if(i!==1){
    for(const y of [40,138])pathD('M90 '+y+'Q640 '+(y+204)+' 1190 '+y,null,wood,y===40?8:22)
    N(31,k=>{let u=k/30,x=90+1100*u,y=40+408*u*(1-u);line([x,y,x,y+100],wood,5)})
    if(i===2)arrow(632,279+20*cos(4*t),-PI/2)
   }
   thicket(12,540,2,1);thicket(1243,531,2,7);birds(t)
  }else{
   tree(152,621,2,t);tree(1164,652,2,t)
   pathD('M-22 430Q287 254 590 365M765 350Q1010 242 1320 335',null,wood,28)
   if(i===3){line([-20,391,1290,399],wood,35);N(15,k=>line([96*k,404,96*k,562],wood,9))}
   if(i===4)birds(t)
   if(i===5){
    let q=ease((t-1.25)/1.3)
    at(432+470*q,275-543*q*(1-q),1,()=>{
     pathD('M-45 -26C-174 -3 -127 162 -233 133',null,navy,15);oval(-232,134,23,18,chalk)
     oval(0,-30,69,44,navy);oval(6,-45,55,17,cream);dot(47,-82,42,cream);dot(53,-81,33,navy)
     dot(68,-88,6,cream);line([-36,-14,-69,27,-52,47],navy,18);line([34,-34,79,23,91,35],navy,17)
    })
   }
  }
 }
 scenes[124]=(i,t)=>{
  hill(431);ground(431,'#cba76a');tree(75,506,1.56,t);tree(1231,491,1.7,t)
  if(i===0||i===5||i===4){
   oval(646,309,460,221,null,wood,48);oval(646,306,460,221,null,'#c39874',41)
   N(48,k=>{const a=k*PI/24;at(646+460*cos(a),306+221*sin(a),1,()=>box(-2,-20,5,39,wood),Math.atan2(221*cos(a),-460*sin(a)))})
   if(i!==4){
    at(657,399,.89,()=>{
     N(13,k=>{let w=277-13*k;masonry(-w/2,-22*k,w,22,22,'#c79d73',wood)})
     oval(0,-267,61,13,sand)
    })
    if(i===5)focus(659,292,158,t)
   }else arrow(654+460*cos(t*1.5),306+221*sin(t*1.5),t*1.5+PI/2,.7)
   return
  }
  const rows=i===3?1+Math.floor(t*1.46):1
  N(rows,k=>N(8,j=>{if(i===1&&j>t*2.6)return
   const x=132+119*j+(k%2)*46,y=449-51*k
   box(x,y,118,51,'#ad805d',8,wood,3);box(x+4,y+4,109,25,'#ceac7e',6)}))
  if(i===2){box(504,240,118,51,'#ad805d',8,wood,3);arrow(563,391+12*cos(4*t),PI/2)}
 }
 scenes[125]=(i,t)=>{
  if(i===4){
   box(0,0,1280,562,plum)
   const cave=pathD('M249 515L280 291L451 89L708 65L976 191L1092 515Z',teal)
   c.clip(cave)
   sky(t);hill(407);water(t,396)
   return
  }
  water(t,283,574,ice,teal)
  oval(640,400,562,101,'#cde484');oval(659,366,463,104,leaf)
  const ridgeShape=[209,389,318,279,390,248,434,98,552,82,646,92,703,68,836,94,915,168,963,308,1089,402]
  polygon(ridgeShape,'#667263')
  polygon([297,381,414,290,464,110,655,110,711,83,864,124,757,146,577,156,493,350],leaf)
  N(8,k=>line([431+k*53,201+41*sin(k),359+k*60,358],'#46534a',9))
  arch(747,306,68,80,ink)
  if(i===2||i===3){box(0,0,1280,562,'#29283833');if(i===3)focus(747,277,69,t)}
  else birds(t)
 }
 function nut(x,y,s,v){
  at(x,y,s,()=>{
   pathD('M0 -69C-94 -176 -229 -67 -155 87Q-105 175 0 98Q105 175 155 87C229 -67 94 -176 0 -69Z',v?wood:'#4e3428',ink,6)
   line([0,-65,2,11,0,86],'#301e18',11);N(2,k=>oval(k?89:-89,-27,43,48,'#ffffff22'))
  })
 }
 scenes[126]=(i,t)=>{
  jungle(t)
  if(i<2){palm(335,515,1.79,t);nut(311,317,.48,true);palm(939,542,2.03,t);nut(897,299,.57,true);nut(1051,326,.43,true);return}
  const sprout=i>=4
  nut(645,sprout?439:304,sprout?.72:1.4,false)
  if(i===2)shimmer(488,242,208,t)
  if(i===3){arrow(264,297,0);arrow(1010,297,PI)}
  if(sprout){
   let q=i===5?1:ease(t/4)
   line([650,378,666,379-201*q],pineGreen,16)
   N(11,k=>{let a=(k-5)*.248*(i===5?ease(t/3):.08)
    at(666,379-q*201,.001+q,()=>pathD('M0 0Q-44 -38 -17 -116L0 -151L17 -116Q45 -42 0 0Z',k%2?lime:leaf,forest,2),a)})
  }
 }
 function hammer(x,y,s,t){
  at(x,y,s,()=>{
   let v=28*sin(t*5)
   polygon([-124,0,-191,v-53,-170,v,-203,v+72],ink)
   pathD('M-161 0Q-29 -40 6 -34L29 -91L56 -29Q108 -18 124 -17L126 16Q-5 46 -161 0',ink)
   pathD('M-36 5L-18 66L24 8Z',stone)
   box(90,-86,46,171,ink,19);dot(121,-68,7,ice);dot(121,68,7,ice)
  },-.09*sin(2*t))
 }
 scenes[127]=(i,t)=>{
  if(i===1){water(t,290);peak(592,357,333,175,false,forest);thicket(566,342,1.55,4);birds(t);return}
  box(0,0,1280,570,grad(0,570,'#65e0e9','#076ca2','#172e5d'))
  N(6,k=>polygon([203*k+63,0,213*k+110,0,206*k-82,514,209*k-179,456],'#e6ffff14'))
  peak(495,581,407,287,false,'#305871');peak(899,583,272,179,false,'#2d405c')
  N(27,k=>dot(rand(k+3)*1280,558-(rand(k)*571+t*61)%567,4+rand(k)*9,null,'#d8f5ff91',3))
  if(i===2)arrow(525,235+12*sin(2*t),PI/2)
  else if(i===5||!i)N(10,k=>hammer(-217+345*(k%5)+(t*83)%335,168+189*Math.floor(k/5)+51*sin(k),.5+rand(k)*.29,t+k))
  else{hammer(308+t*88,255,1.73,t);if(i===3)focus(502+t*88,255,173,t)}
 }
 scenes[128]=(i,t)=>{
  water(t,245);polygon([-10,237,350,268,704,443,902,577,-10,581],lime)
  const tower=(x,y)=>{masonry(x-66,y-212,132,212,21,'#ba9569',wood);N(3,k=>arch(x-42+43*k,y-127,23,53,wood));arch(x,y,39,69,wood)}
  if(i<4){ground(448,sand);tower(371,472)
   if(i===2)N(3,k=>building(608+179*k,490,166,121,cream2,brick))
   if(i===3)N(5,k=>masonry(501+142*k,400+43*rand(k),105,57,18,cream2,clay))
   boat(802+42*t,393,.62,t)
  }else{
   polygon([646,559,821,405,1023,343,1280,336,1280,574],lime);tower(202,392)
   if(i===4)arrow(383+92*t,418,.07)
   else N(3,k=>building(825+k*171,494,164,142,cream2,brick))
  }
  birds(t)
 }
 scenes[129]=(i,t)=>{
  if(i<=2){
   ground(266,sand)
   N(11,k=>N(k+3,j=>{let w=39+k*4;box(640-(k+3)*w/2+j*w,267+k*27,w-3,24,k%3?'#9f9181':'#776b63',5)}))
   N(2,k=>{let x=k?1063:208;building(x,376,394,236,k?cream2:'#ed9d8a',brick);arch(x,376,79,151,wood)})
   if(i===1)focus(582,419,92,t)
   if(i===2)arrow(591+86*t,370)
   else tree(1102,539,1.8,t)
  }else{
   water(t,0)
   const shape=pathD('M0 89Q588 34 1088 273Q1212 427 677 527L0 582Z',lime)
   c.clip(shape)
   const endX=i===4?399:1123
   N(4,k=>line([0,125+k*106,endX,125+k*106],cream2,22))
   N(3,k=>{if(i===4&&k>0)return;line([118+266*k,0,118+266*k,566],cream2,22)})
   if(i!==4)line([440,18,951,368,767,548],cream2,25)
   N(9,k=>{
    if((i===4&&k%3!==0)||k===1||k===2||k===5)return
    box(201+(k%3)*255,149+Math.floor(k/3)*108,95,52,brick,8)
   })
   if(i===3)arrow(118,104+78*t,PI/2)
   if(i===5)arrow(595+68*t,124+47*t,.6)
  }
 }
 function glyph(x,y,s,k){
  // Simplified relief motifs for observation, not a transcription.
  at(x,y,s,()=>{
   box(-47,-38,94,76,'#cb9f71',11,wood,4)
   N(3,j=>dot(-22+j*22,-24,6,wood))
   if(k%2){oval(0,7,30,19,null,wood,6);dot(-9,3,7,wood);line([6,8,29,8],wood,6)}
   else{N(3,j=>line([-24,20-j*13,17+5*j,20-j*13],wood,5));line([-34,-6,-34,20],wood,5)}
  })
 }
 scenes[130]=(i,t)=>{
  jungle(t)
  if(i===2||i===3){
   masonry(0,0,1280,580,100,cream2,'#bd895a');N(15,k=>glyph(148+(k%5)*245,131+165*Math.floor(k/5),1.93,k))
   if(i===3)focus(642,293,116,t)
  }else{
   box(482,88,310,155,wood);box(536,106,204,98,ink);box(453,65,370,51,cream2)
   N(8,k=>{const w=416+k*68,y=148+k*49
    box(640-w/2,y,w,53,'#ebc393',4,wood,3)
    N(6+k,j=>glyph(640+(j-(k+5)/2)*66,y+26,.56,j+k))})
   if(i===4)arrow(1007-t*43,478-t*54,-PI/2)
   if(i===5){at(634,247,1,()=>{
    dot(0,4,111,cream2,wood,8);oval(0,8,69,87,clay)
    N(7,k=>at(0,-64,1,()=>oval(0,-51,15,63,k%2?teal:leaf,forest,4),(k-3)*.28))
    box(-81,-72,162,42,yellow,9,wood,4);dot(0,-50,17,teal)
    N(2,k=>dot(k?29:-29,-4,7,ink));line([-20,41,19,41],wood,6)
   });shimmer(642,186,280,t)}
  }
 }
 return Object.fromEntries(Object.entries(scenes).map(([id,draw])=>['site'+id,(i,t)=>{
  save(640,277,1.012);c.translate(-640,-277)
  sky(t+Number(id)%6,[102,103,105,106,107,108,109,111,112,121,122,124,129].includes(+id))
  draw(i,t)
  end()
 }]))
}

