// Stone, sun and shadow. All shapes are drawn in the local coordinates of each shot.
module.exports = ({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,coral,ink,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,thicket,birds}) => {
const ring=2*PI
function both(draw){for(let s of [-1,1]){save(0,0,s,0,1);draw(s);end()}}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 dot(x,y,r,g)
}
function columnPaint(x,w,...colors){
 let g=c.createLinearGradient(x,0,x+w,0);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function drifting(t,n=16){
 for(let k=0;k<n;k++){
  let q=t*(.8+rand(k+2)*.5)+k
  let x=(rand(2*k)*1440+q*56)%1520-90,y=(rand(k+3)*680+q*70)%680-65
  oval(x,y,8+rand(k)*6,1+5*abs(sin(q*3)),['#ff8393','#ffcbc1','#ffe3a0'][k%3],null,0,q*1.8)
 }
}

// Agra • double shell, pointed iwans and the corner minarets
const stone='#fffaf1',celadon='#a0b1c1',ash='#6d7390',blue='#444765',gold='#e7ad49'
function dome(x,y,s){
 save(x,y,s)
 pathD('M-68 0C-101 -36 -88 -85 -31 -106Q-7 -115 0 -130Q7 -115 31 -106C88 -85 101 -36 68 0Z',columnPaint(-85,170,'#f1e2d2','#fffef3','#fff9ed','#dae0e6','#adbbce'),ash,2)
 pathD('M-68 -26Q-76 -72 -34 -92Q-61 -72 -68 -26','#ffffff')
 pathD('M-40 -100Q-13 -109 0 -132Q13 -109 40 -100L20 -101L26 -96L8 -100L0 -94L-8 -100L-26 -96L-20 -101Z','#d6a16d',ash,1.4)
 line([0,-124,0,-159],'#865d52',4);dot(0,-137,6,gold,ash,1.7);dot(0,-147,3.5,gold)
 pathD('M-10 -162Q0 -145 10 -162Q7 -143 -6 -151Z',gold,'#865d52',1.5)
 box(-72,-4,144,9,stone,1,ash,2);end()
}
function iwan(x,y,w,h){
 save(x,y,w/100,0,h/130)
 pathD('M-50 0V-69Q-50 -109 0 -130Q50 -109 50 -69V0Z',grad(-130,135,ash,blue),ash,2)
 pathD('M-43 0V-67Q-43 -105 0 -121Q43 -105 43 -67V0Z',grad(-122,122,celadon,'#dfd7d3'))
 pathD('M-23 0V-37Q-23 -57 0 -66Q23 -57 23 -37V0Z',blue,stone,4)
 line([-43,-76,43,-76],stone,4);dot(0,-96,9,blue,stone,3)
 for(let j of [-33,33])box(j-3,-59,6,49,ash)
 end()
}
function minaret(x,y,s){
 save(x,y,s)
 pathD('M-19 0L-11 -260H11L19 0Z',columnPaint(-17,35,stone,stone,celadon),ash,2)
 for(let j=0;j<4;j++){
  let w=25-j*2,d=-j*85
  box(-w,d-6,2*w,10,stone,2,ash,2)
  for(let k=-2;k<=2;k++)box(k*6-1,d-4,2,6,celadon)
 }
 for(let j=-2;j<=2;j++)box(j*7-2,-286,4,24,stone,0,ash,1.4)
 box(-21,-289,42,6,stone,1,ash,1.8);dome(0,-289,.204)
 end()
}
function mausoleum(){
 both(()=>{
  minaret(282,0,.79);minaret(388,0,.99)
  box(67,-156,139,156,stone,0,ash,2)
  box(160,-156,47,156,'#e0e2e7',0,ash,2)
  iwan(114,-77,62,69);iwan(114,0,62,69)
  iwan(183,-77,35,69);iwan(183,0,35,69)
  box(71,-162,139,7,stone,1,ash,2)
  for(let j=0;j<5;j++)box(101+12*j,-193,5,31,stone,0,ash,1.2)
  box(91,-198,73,7,stone,1,ash,1.5);dome(127,-198,.34)
  for(let j of [80,156,207]){
   box(j-4,-177,8,177,stone,0,celadon,2);dot(j,-181,5,gold,ash,1)
   line([j,-184,j,-197],ash,2)
  }
 })
 box(-68,-208,136,43,stone,0,ash,2);dome(0,-208,1)
 box(-77,-185,154,185,stone,0,ash,2)
 box(-70,-178,140,178,null,0,ash,3);iwan(0,0,120,163)
 for(let j of [-51,51])dot(j,-157,6,gold,ash,2)
 box(-414,-3,828,24,stone,0,ash,2)
 box(-414,12,828,9,'#ccb9b0')
 for(let j=-17;j<=17;j++)box(23*j-6,1,12,7,celadon,3)
}
function grounds(t,i){
 let p=ease(t/5),warm=i===2
 if(warm){
  box(0,0,W,H,grad(0,435,'#4a528a','#e88387','#ffdf95'))
  glow(791,221,241,'#ffda7799');dot(791,221,52,'#fff1b0')
  for(let j=0;j<24;j++)spark(W*rand(j+34),25+140*rand(j),5,t,cream)
 }else sky(t,true)
 birds(t)
 for(let j=0;j<7;j++)thicket(210*j,382,1,j)
 box(0,379,W,201,grad(380,193,'#498963','#225547'))
 save(i===0?817:640,376+(i===2?0:10*p),i===0?.84:i===1?.75+.205*p:.88-.06*p)
 mausoleum();end()
 save(i===0?817:640,0)
 pathD('M-73 410H73L301 570H-301Z','#a3564e')
 pathD('M-49 410H49L232 570H-232Z','#f7d5b1')
 pathD('M-42 410H42L201 570H-201Z',grad(410,146,'#75b6bc','#277a97'))
 for(let j=0;j<33;j++){
  let y=rand(j)*157
  box((rand(j+9)-.52)*(y*1.84+69)+5*sin(t+j),y+410,16+20*rand(j+1),3,'#fff7da91',3)
 }
 for(let j=0;j<5;j++){
  let y=416+8*j*j
  save(0,y,.24+j*.19)
  let f=25+7*sin(t*5+j)
  oval(0,0,21,5,'#b6f0ed')
  for(let k of [-1,1])pathD('M0 0Q'+k*5+' '+(-2*f)+' '+k*18+' -6',null,'#e4fff5',3)
  end()
 }
 both(()=>{
  for(let j=0;j<7;j++){
   let q=j*j*.033
   save(131+q*322,412+q*128,.28+q*1.27)
   box(-6,-31,12,31,'#714831')
   pathD('M0 -141C-10 -135 -50 -12 0 -18C50 -12 10 -135 0 -141','#154f47')
   pathD('M0 -141C-10 -135 -48 -21 -7 -27Z','#429461')
   end()
  }
 });end()
 if(warm){
  box(0,0,W,560,'#f164452c')
  save(640,0)
  both(()=>{
   pathD('M0 -50H680V585H494V269Q494 124 344 84Q182 37 0 -5Z','#793541','#421e37',24)
   pathD('M0 -35Q193 2 352 55Q528 110 528 269V574',null,'#f1ae69',9)
   for(let j=0;j<6;j++){
    save(598,67+j*85,.24,0);rosette(5);end()
   }
  });end()
  drifting(t,21)
 }
}

// A flower inlaid in marble. The chisel follows each hollow before its stone lands.
const petal='M0 -13C-24 -25 -43 -75 -24 -82Q-10 -89 0 -104Q10 -89 24 -82C43 -75 24 -25 0 -13Z'
function rosette(n=7,f=1,t=5){
 for(let j=0;j<n;j++){
  let a=ring*j/n,cut=ease((t-.35-j*.46)*3.3)
  save(0,0,1,a)
  pathD(petal,'#fff8e6','#a4826a',2)
  if(f===2) {
   save(0,-13,1,0,max(.005,cut));c.translate(0,13)
   pathD(petal,'#baaa9b','#876b65',2)
   pathD('M-20 -74L0 -97L21 -74Q4 -83 -20 -74','#82686f')
   end()
  } else {
   if(f===3){
    pathD(petal,'#baaa9b','#876b65',2)
    let v=1-ease((t-.04-j*.39)*1.26)
    c.translate(18*v,-(68+j*15)*v);c.rotate(v*.27)
    if(v>0){save(6*v,7*v);pathD(petal,'#52405c64');end()}
   }
   pathD(petal,j%2?'#c4364c':'#d94239','#813945',1.7)
   pathD('M-24 -77Q-9 -87 0 -96L14 -84Q-16 -68 -9 -36Q-30 -60 -24 -77','#ff8651')
   pathD('M-4 -21Q20 -51 24 -73Q14 -59 -4 -54Z','#992639')
  }
  end()
 }
 dot(0,0,24,'#ea9e30','#793245',3);dot(0,0,13,'#643148')
 for(let j=0;j<8;j++)dot(17*cos(j*PI/4),17*sin(j*PI/4),2.6,'#fff5c0')
}
function sprig(){
 pathD('M0 -7Q-36 48 0 121T0 242',null,'#245962',6)
 both(()=>{
  pathD('M-9 114Q1 62 65 66Q62 118 -9 114','#2a877f','#205958',2)
  pathD('M-7 113Q18 100 57 71',null,'#e6bd63',2)
  pathD('M5 162Q18 135 54 147Q38 179 5 162','#356555')
 })
}
function lattice(x){
 save(x,-288)
 box(-144,-12,288,600,grad(0,535,'#835268','#924950','#542c4b'))
 for(let j=-3;j<7;j++){
  let y=j*103
  line([-145,y,145,y+290],stone,14);line([145,y,-145,y+290],stone,14)
 }
 for(let k=-2;k<=2;k++)for(let j=0;j<6;j++){
  let y=42+j*103+(k%2)*51.5
  dot(k*51.5,y,12,stone);dot(k*51.5,y,6,gold)
 }
 both(()=>{box(139,0,10,565,gold);box(153,0,7,565,blue)})
 end()
}
function marble(t){
 box(0,0,W,H,grad(0,590,'#dad8da','#fffdf4','#f1e3cd'))
 for(let j=0;j<16;j++) {
  let x=rand(j)*1500-192,y=rand(j+11)*580
  save(x,y,1,-.24)
  pathD('M-55 20Q-1 27 44 0L101 -3L158 -26L192 -29L199 -40',null,'#ad969021',3);end()
 }
 glow(780+80*sin(t),300,282,'#fff9e066')
}
function chisel(t){
 let raw=(t-.4)/.46
 if(raw>7.75)return
 let k=max(0,Math.floor(raw)),w=raw-k,a=ring/7*(k+ease((w-.51)/.49))
 let lift=abs(cos(PI*2*w))*(1+ease((w-.32)/.5))*19+100*ease(raw-6.76)
 save(98*sin(a),-98*cos(a))
 for(let m=0;m<6;m++){
  let q=(w-.23-m*.029)*1.8
  if(q>=0&&q<1){
   save((rand(m)-.5)*94*q,-(35+rand(m)*60)*q+110*q*q,(1-q)*.8,q*4+m)
   pathD('M-6 4L-4 -7L7 2L4 7Z','#ffeec9','#b58c71',1);end()
  }
 }
 save(lift,-lift,1,.84)
 pathD('M-3 3L-10 -34V-90H10V-34L3 3Z',columnPaint(-10,20,ash,stone,celadon,blue),blue,2)
 box(-14,-160,28,85,'#a15429',9,'#753635',2);box(-9,-154,6,65,'#f5aa65',3)
 box(-16,-88,32,13,gold,4,blue,2);end();end()
}
function taj(i,t){
 let p=ease(t/5)
 if(i<3){
  grounds(t,i)
  if(i===0){
   save(294+43*p,275+8*sin(t*1.4),.86+.14*p,-.17+.12*p)
   line([-91,107,-262,282],navy,56);line([-91,107,-262,282],'#aa5656',36)
   dot(7,12,201,'#15254648');dot(0,0,193,gold,navy,8)
   dot(0,0,175,stone,blue,6)
   save();c.beginPath();c.arc(0,0,171,0,ring);c.clip()
   save(0,-24,1.2);sprig();rosette();end();end()
   spark(117,-124,33,t,cream);spark(-161,2,19,t,yellow);end()
  }
  return
 }
 marble(t)
 let close=i!==3,zoom=close?1:1+.39*p
 save(640,276,zoom)
 if(!close){lattice(-360);lattice(360)}
 for(let s of [-1,1]){
  let x=s*(close?505:154)
  box(x-6,-297,12,608,blue)
  box(x-23,-297,4,608,gold);box(x+19,-297,4,608,gold)
  for(let j=0;j<4;j++){
   save(x+s*(close?77:42),-220+162*j,.52);sprig();rosette(6);end()
  }
 }
 if(!close) {
  for(let j of [-1,1]){save(0,j*193,.65);sprig();rosette(6);end()}
  save(0,-5,1.01);sprig();rosette(7);end()
  glow(190*sin(t)-17,-145,146,'#fff5da92')
  spark(60,-53,16,t,cream);spark(-92,21,14,t,yellow)
 }else{
  save(0,6,i===4?1.95:1.95-.36*ease((t-3)/1.8))
  sprig()
  if(i===4){
   rosette(7,2,t);chisel(t)
  }else{
   rosette(7,3,t)
   if(t>3.18)for(let j=0;j<7;j++)spark(111*sin(j*ring/7),-111*cos(j*ring/7),13*pop((t-3.18)*2),t,yellow)
  }
  end()
 }
 end()
 if(i===3)badge('だいりせき',262,441,(t-.95)*2,yellow,39)
}
// Cambodia • the western axis and the silhouette of the five sanctuary towers
const day=['#4c3c42','#876152','#b38258','#e4b981','#ffd79a']
const twilight=['#22263a','#36334c','#594266','#765069','#9e6664']
function prasat(x,y,s,C){
 const [shade,dark,middle,light,rim]=C
 save(x,y,s)
 box(-42,-110,84,110,dark)
 box(-36,-118,56,118,middle)
 box(-18,-96,36,96,light)
 box(-13,-89,26,89,shade)
 both(()=>{
  for(let j=0;j<3;j++)box(17+j*9,-101,4,101,j===2?middle:light)
  for(let k=0;k<4;k++)box(15,-25-k*24,27,5,dark)
 })
 pathD('M-49 -92L-46 -145L-35 -167L-27 -200L-10 -219L0 -260L10 -219L27 -200L35 -167L46 -145L49 -92Z',dark)
 for(let j=0;j<6;j++){
  let y=-99-24*j,w=[50,47,41,34,25,14][j]
  save(0,y,w/52,0,1)
  pathD('M-54 0L-50 -17L-54 -32L-45 -25L-35 -19L-27 -40L-20 -30L-14 -24L0 -42L12 -26L21 -30L26 -41L37 -23L47 -27L52 -34L50 -13L55 0Z',middle,dark,2)
  pathD('M-55 0L-49 -18L-54 -32L-40 -17L-31 -14L-31 -24L-23 -17L-20 -27L-9 -15L0 -40L8 -24L16 -21L3 -11L38 -7L53 -12L54 -1Z',dark)
  pathD('M-42 -19L-27 -8L-16 -14L1 -26L18 -12L30 -13L39 -16L30 -5H-34Z',middle)
  box(-37,-5,59,4,light)
  dot(-3,-14,4,light)
  end()
 }
 pathD('M-8 -236L-9 -248L-4 -247L0 -265L4 -247L9 -248L8 -236Z',middle)
 pathD('M-30 -88L-19 -103L-22 -111L-8 -109L0 -130L8 -109L22 -111L19 -103L30 -88Z',dark,light,3)
 pathD('M-15 -95L0 -110L15 -95Z',rim)
 end()
}
function porch(x,y,s,C){
 const [shade,dark,middle,light,rim]=C
 save(x,y,s)
 box(-43,-41,86,43,middle)
 for(let j=-2;j<=2;j++){box(j*13-4,-41,8,41,light);box(j*13-3,-39,3,39,rim)}
 box(-11,-40,22,40,shade)
 pathD('M-48 -35L-38 -60L-32 -59L-21 -80L-9 -76L0 -110L11 -76L18 -81L35 -58L42 -62L49 -35Z',dark,middle,3)
 pathD('M-43 -37Q-9 -58 0 -91Q9 -58 43 -37Z',middle,light,5)
 pathD('M-18 -43Q-4 -57 0 -70Q8 -56 18 -43Z',dark)
 box(-46,-42,92,6,light)
 end()
}
function temple(x,y,s,C,shift=1){
 const [shade,dark,middle,light,rim]=C
 save(x,y,s)
 // From the central gate the rear pair almost disappears behind the front pair.
 if(shift>.01)both(()=>prasat(153-59*shift,-84,.65,C))
 prasat(0,-76,1,C)
 for(let j of [-1,1])prasat(j*153,-57,.78,C)
 for(let k=0;k<2;k++){
  let x=k?380:218,y=k?-15:-64
  box(-x,y-38,x*2,65,middle)
  for(let j=-x+7;j<x-8;j+=18){
   box(j,y-35,10,37,dark)
   box(j-4,y-34,4,37,light)
  }
  box(-x,y-43,x*2,6,light)
  pathD('M'+(-x-8)+' '+(y-39)+'l19 -25H'+(x-11)+'l19 25Z',middle,dark,4)
  box(-x+11,y-65,2*x-22,5,light)
  box(-x,y,2*x,5,light);box(-x,y+6,2*x,3,shade)
 }
 both(()=>{porch(315,-13,.93,C);porch(133,-14,.78,C)})
 porch(0,-12,1.36,C)
 box(-411,-7,822,15,dark);box(-418,7,836,6,light)
 for(let k=0;k<5;k++)box(-51-5*k,-15+6*k,102+10*k,5,k%2?light:middle)
 end()
}
function palm(x,y,s,t,col,lit){
 save(x,y,s)
 pathD('M-12 0Q-1 -97 -11 -183H3Q16 -100 12 0',col)
 for(let j=0;j<10;j++)line([-6,-12-16*j,7,-14-16*j],lit,2.4)
 for(let j=0;j<10;j++){
  save(-4,-175,.94+.13*sin(26*j),-2.55+.54*j+.085*sin(t*2.3+j))
  pathD('M0 0Q-29 -32 -25 -70L-14 -56L-17 -83L-9 -70Q-9 -85 0 -96L8 -68L15 -85L18 -65L24 -69L17 -42L27 -51Q23 -14 0 0Z',j%2?col:lit)
  line([0,0,0,-56],col,2);end()
 }
 for(let k of [-1,1])dot(-4+9*k,-163,10,col)
 end()
}
function dawn(t,amount,sunY,r){
 box(0,0,W,H,grad(0,402,'#18264a','#4a4977','#c96b83','#ffb481'))
 save()
 c.globalAlpha=clamp(amount)
 box(0,0,W,H,grad(0,399,'#ff8d6a','#ffbc68','#ffe49a','#ffefe4'));end()
 for(let j=0;j<53&&amount<.8;j++){
  let x=rand(j+10)*1380,y=18+rand(312+j)*245
  spark(x,y,(2+rand(85+j)*4)*(1-amount),t,cream)
 }
 if(r>0){
  save(640,sunY)
  let g=c.createRadialGradient(0,0,4,0,0,r*4)
  g.addColorStop(0,'#fffe9b');g.addColorStop(1,'#ff9c4d00')
  dot(0,0,r*4,g)
  for(let j=0;j<16;j++){
   save(0,0,r*.0125,.13*t+j*ring/16)
   pathD('M-6 -72L0 -154L6 -72Z','#ffe58179')
   end()
  }
  dot(0,0,r+12,'#ffe67a8a');dot(0,0,r+4,'#ffef90');dot(0,0,r,'#ffffcd')
  end()
 }
 for(let j=0;j<13;j++){
  let x=-300+1610*rand(j*17)+t*13,y=110+rand(j+81)*222
  oval(x,y,61+76*rand(j),3+rand(j+13)*3,'#fff2ca48')
 }
}
function jungle(t,y,day){
 ridge(y-12,26,day?'#67a56f':'#60496a',3)
 for(let j=0;j<51;j++){
  let h=20+rand(j+3)*55
  dot(j*27,y-12-h*.32,h,day?['#347b4d','#469863','#346444'][j%3]:['#403e58','#513c5e','#473952'][j%3])
 }
 for(let s of [-1,1])for(let j=0;j<3;j++){
  let x=640+s*(322+128*j+39*rand(j+s))
  palm(x,y,.36+.48*rand(s*j+14),t+x,day?'#22584b':'#302a48',day?'#3d8952':'#423658')
 }
}
function road(t,y,light){
 box(0,y,W,576-y,light?'#7d9e4d':'#393349')
 save(640,y)
 pathD('M-68 0H68L491 241H-491Z',light?'#d9b17d':'#865f6d')
 let s=light?'#926652':'#50394d'
 for(let k=-2;k<=2;k++)line([k*32,0,k*215,241],s,2)
 for(let k=0;k<8;k++){
  let q=(t*.33+k)%8,h=q*q*3.9
  line([-66-h*1.75,h,66+h*1.75,h],s,2+.025*h)
  for(let a of [-1,1]){
   save(a*(70+h*1.75),h,.21+h/200)
   box(-8,-33,16,33,s);box(-12,-36,24,8,light?'#ffd499':'#986966')
   end()
  }
 }
 both(()=>{pathD('M68 -7L491 191V221L68 -2Z',light?'#e9be87':'#72536c',s,3)})
 end()
}
function haloPond(t){
 box(0,409,W,165,grad(410,153,'#fca272','#c76f7e','#734f75'))
 save(640,410,1,0,-.6)
 c.globalAlpha=.53
 temple(0,0,.64,twilight,0)
 end()
 for(let j=0;j<96;j++){
  let x=rand(j+10)*1280,y=413+rand(j+9)*149
  box(x+14*sin(t*2+rand(j)*12),y,16+rand(j+7)*90,2+rand(j+3)*4,'#ffc89078',3)
 }
 for(let j=0;j<6;j++){
  let x=[70,238,370,890,1158,1089][j]
  save(x,488+33*sin(j*17)+3*sin(t*2+j),.45+rand(j+13)*.59,.05*sin(t+j))
  oval(0,0,78,15,'#215b59');oval(0,-4,62,9,'#4d9578')
  if(j%3!==1)for(let k=-2;k<=2;k++){
   save(0,-9,1,.4*k)
   pathD('M0 0Q-24 -14 0 -53Q25 -14 0 0Z',k%2?'#f38a85':'#ffb1a7','#b95370',1.8)
   end()
  }
  end()
 }
}
function mapAngkor(t,p){
 box(0,0,W,H,'#aed677')
 save(640-65*p,293-21*p,.93+.15*p)
 for(let j=0;j<230;j++){
  let x=rand(j)*1400-700,y=rand(j+273)*690-350
  dot(x,y,18+rand(814+j)*37,['#71af59','#589d58','#8ec257'][j%3])
 }
 pathD('M302 -401C113 -215 444 -123 338 31C235 158 434 198 423 346',null,'#5dcbd3',24)
 for(let j=0;j<2;j++){
  let x=j?85:-117,y=j?147:-81,w=j?146:202,h=j?71:116
  save(x,y)
  box(-w,-h,2*w,2*h,'#91bc59',4,'#1b827b',25)
  box(-w,-h,2*w,2*h,null,4,'#6ee0df',18)
  box(-w+10,-h+10,2*w-20,2*h-20,null,1,'#bd7b55',6)
  line([-w-23,0,0,0],'#ffe6a9',9)
  if(!j){line([0,-h-23,0,h+23],'#ffe6a9',11);line([0,0,w+23,0],'#ffe6a9',9)}
  if(j){
   for(let k=0;k<2;k++){
    let q=(t*.46+.5*k)%1
    save();c.globalAlpha=1-q;oval(0,4,77+q*107,35+q*62,null,'#fff9a7',11);end()
   }
   temple(0,12,.26,day,.95)
  }else{
   for(let k=-3;k<=3;k++)prasat(k*25,16-2*abs(k),.21+.09*(3-abs(k)),day)
   box(-86,14,172,12,day[1]);box(-81,12,162,7,day[3])
  }
  end()
 }
 for(let j=0;j<3;j++){save(-545+495*j+23*t,-131+j*115,.68);pathD('M-134 15Q-136 -18 -80 -14C-67 -55 -34 -52 -18 -47C15 -121 99 -80 92 -19Q159 -26 151 15Q93 28 -134 15','#fffde6b2');end()}
 end()
 badge('アンコール',944,111,(t-.3)*2,yellow,42)
}
function angkor(i,t){
 let p=ease(t/5)
 if(i===1){mapAngkor(t,p);return}
 if(i===0){
  const y=169-34*p+3*sin(t*1.2)
  dawn(t,.48+.26*p,y,67)
  jungle(t,385,false)
  temple(640,382,.62+.024*p,twilight,.18)
  box(0,390,W,26,'#342848')
  for(let j of [-1,1])palm(640+j*495,400,1.19+.11*j,t+j,'#23253a','#332c46')
  haloPond(t);birds(t)
  return
 }
 if(i===2){
  sky(t);jungle(t,403,true)
  road(t,430,true)
  temple(640,409,.88+.219*p,day,.81-.32*p)
  for(let s of [-1,1]){
   palm(640+s*554,453,1.42,t+s,'#20544b','#3b9061')
   thicket(640+s*626,499,.98,27*s)
  }
  birds(t)
  return
 }
 if(i===3){
  dawn(t,.04+.18*p,0,0);jungle(t,456,false)
  box(0,450,W,125,'#443954')
  temple(640,457,.72,twilight,0)
  birds(t)
  for(let j=0;j<2;j++){
   let q=pop((t-.18-j*.78)*1.65)
   if(q<=0)continue
   save(j?927:353,236+8*sin(t*1.7+3*j),q,j?.07:-.07)
   box(-150,-114,300,245,'#1e263f68',24)
   box(-150,-124,300,245,cream,24)
   box(-150,-124,300,63,j?'#208f81':'#ee6957',24)
   box(-150,-94,300,34,j?'#208f81':'#ee6957')
   for(let k of [-1,1]){dot(83*k,-99,12,navy);box(83*k-5,-147,10,49,cream,6)}
   text(j?'9':'3',-57,22,123,navy);text('がつ',53,43,49,navy)
   end()
  }
  return
 }
 if(i===4){
  dawn(t,.11+.22*p,0,0);jungle(t,395,false)
  glow(640,241,211,'#ffa64fab')
  road(t,407,false);temple(640,394,.54+.08*p,twilight,0)
  save(640,259,1+.16*p)
  both(()=>{
   box(358,-315,315,670,'#38293e')
   box(365,-199,61,528,'#735065')
   box(392,-199,18,539,'#98645d')
   box(450,-199,33,540,'#4d354e')
   for(let k=0;k<8;k++)box(355,-181+66*k,170,5,'#271f36')
   for(let k=0;k<5;k++)box(305+11*k,-200+11*k,351,15,k%2?'#815467':'#ad7974')
  })
  box(-680,-318,1360,116,'#3b2d43')
  box(-680,-218,1360,8,'#815467');box(-680,-207,1360,6,'#bc7868')
  end()
  let y=147-13*p+6*sin(4*t)
  save(640,y,pop((t-.7)*2))
  pathD('M-31 -11L0 14L31 -11',null,'#693c54',22)
  pathD('M-31 -11L0 14L31 -11',null,yellow,15);end()
  return
 }
 let s=.70+.12*p
 let y=440-265*s-76*s
 dawn(t,.14+.79*p,y+68-135*p,54*ease(t*.62))
 jungle(t,423,false);road(t,449,false)
 temple(640,440,s,twilight,0)
 for(let j of [-1,1])palm(640+j*490,477,1.19+.12*j,t+j,'#23253a','#392f46')
 birds(.72*t)
 if(p>.76)glow(640,y-5,87,'#fff1a8ab')
}
// Petra • the sandstone gorge, caravan and rock-cut façade
const umber='#803e47',wine='#672f42',earth='#b45a49',shell='#ffd58d',rose='#eb8556'
function strata(seed,lit=false,w=1380){
 for(let j=0;j<30;j++){
  let y=rand(j+seed)*680-30,k=rand(j+seed+2)
  c.beginPath()
  for(let x=-10;x<=w;x+=22)c.lineTo(x,y+sin(x*.0125+seed+k)*23+11*sin(x*.026+k*3)+3*rand(x+seed))
  paint(null,lit?['#91314b26','#ffdb9039','#953e4422'][j%3]:['#fd846e1e','#07074429','#ffbe7424'][j%3],2+9*k)
 }
}
function stoneWall(t){
 box(0,0,W,H,grad(0,536,'#c16c50','#ffa868','#d65f4e'))
 for(let j=0;j<11;j++){
  let x=j*129-40
  save(x,-40,1+rand(j)*.3)
  pathD('M0 -40L116 -19L135 75L97 173L114 225L95 322L112 398L79 523H0Z',columnPaint(-12,145,'#a53b414d','#ffd8953b','#ef906030','#83314367'))
  end()
 }
 strata(8,true)
 save(640,0)
 both(()=>{
  pathD('M202 -52L262 162L228 228L261 277L230 380L258 492L188 511L176 74Z','#99434182')
  pathD('M378 -24L277 137L334 213L313 338L353 368L307 512H646V-15Z','#913b435b')
 })
 end()
 box(0,494,W,99,grad(494,65,'#e49864','#ffc37b'))
 for(let j=0;j<62;j++){
  let x=rand(j+5)*W,y=502+rand(74+j)*62
  oval(x,y,6+21*rand(82+j),1.3+3*rand(j),'#9b454742',null,0,.025)
 }
}
function corinthian(x,y,s){
 save(x,y,s)
 pathD('M-13 -16L-11 -131H11L13 -16Z',columnPaint(-13,27,'#ffc174','#ffdd95','#ed945e','#b04f4e','#7b3545'),umber,1.3)
 box(-20,-16,40,16,'#dd7851',0,umber,2)
 box(-20,-16,40,5,shell)
 box(-16,-24,32,8,'#f6a85c',3,umber,2)
 box(-15,-128,30,5,shell,2,umber,2)
 pathD('M-12 -127L-20 -148H20L12 -127Z',rose,umber,1)
 for(let j=-2;j<=2;j++){
  save(j*6,-128,1,j*.25)
  pathD('M0 0Q-9 -8 0 -20Q7 -8 0 0',j%2?'#ffbe75':'#ffdd94',earth,1.4)
  end()
 }
 for(let j of [-1,1]){dot(j*14,-145,6,shell,umber,1.6);dot(j*14,-145,2,earth)}
 box(-22,-157,44,8,shell,1,umber,2)
 end()
}
function frieze(x,y,w){
 box(x,y-23,w,23,earth,1,wine,1.4)
 box(x-4,y-24,w+8,6,shell)
 box(x-1,y-17,w+2,4,rose)
 box(x,y-4,w,5,'#ed985d')
 for(let k=5;k<w-3;k+=9)box(x+k,y-13,4,6,'#ffb36c',1)
}
function treasury(x,y,s,t,focus=false){
 save(x,y,s)
 pathD('M-183 0V-169H-167V-383H-114L-66 -412L-66 -434H70V-415L113 -380H170V-177H188V0Z',grad(-434,440,'#793843','#b24c47','#813347','#b65b4d'))
 both(()=>{
  box(78,-329,71,151,earth)
  pathD('M68 -179V-331L149 -314V-182Z','#743241')
  pathD('M150 -164H186V-34L148 -1L91 0Z','#ed9562')
  box(83,-143,46,116,'#a74d47')
  // Broken pediments above the two recessed niches.
  pathD('M66 -383L173 -331L170 -318H71Z','#d97449',wine,2)
  pathD('M80 -365L147 -335L81 -336Z','#a9493f','#ffad62',4)
  line([70,-391,174,-341],shell,8);line([73,-381,170,-335],rose,5)
  line([169,-343,169,-363],umber,5)
  for(let j of [81,141])corinthian(j,-185,.77)
  frieze(70,-304,98)
  // A carved ornamental rosette fills the shaded recess.
  save(111,-260,.22)
  for(let j=0;j<7;j++){c.rotate(ring/7);oval(0,43,14,38,'#c9614a')}
  dot(0,0,23,rose);end()
 })
 // Circular upper chamber, conical roof and urn
 box(-48,-306,96,127,columnPaint(-43,92,'#a04744','#ce624c','#883348'))
 for(let j of [-55,-31,31,55])corinthian(j,-185,.78)
 pathD('M-68 -329L-17 -372H17L68 -329Z',columnPaint(-60,120,'#ffcb73','#ed8d53','#ad4647'),wine,2)
 for(let k=-2;k<=2;k++)line([k*5,-368,k*25,-329],'#cc684b',2)
 save(0,-320,1,0,.65)
 oval(0,-8,70,14,'#f8aa58',umber,3);oval(0,5,70,16,shell,umber,2);end()
 frieze(-67,-302,134)
 box(-22,-380,44,11,'#ffb066',0,umber,2)
 pathD('M-13 -380L-7 -391Q-24 -402 -18 -416H18Q24 -403 7 -391L13 -380Z',columnPaint(-20,42,shell,rose,umber),wine,2)
 box(-24,-420,48,6,shell,2,wine,2)
 dot(0,-426,7,rose,wine,2)
 // Lower portico cut directly into the cliff
 box(-81,-154,162,154,umber)
 box(-47,-128,94,128,'#e89762',0,wine,2)
 box(-38,-120,76,120,'#56273a',0,shell,3)
 box(-31,-113,62,113,'#2e2338')
 frieze(-53,-116,106)
 for(let j of [-158,-107,-64,64,107,158]){
  corinthian(j,0,1)
  if(focus){
   let a=ease((t-.21-abs(j)*.004)*2.4)*(1-ease((t-2.4)*2))
   save();c.globalAlpha=a
   box(j-16,-157,32,154,null,5,'#fff2a0',4)
   end()
  }
 }
 frieze(-183,-157,366)
 pathD('M-103 -182L0 -226L103 -182Z',rose,umber,3)
 pathD('M-75 -188L0 -217L75 -188Z','#a44943',shell,3)
 for(let j=-3;j<=3;j++)dot(j*14,-196,9-abs(j)*1.7,'#ed9158')
 line([-108,-180,0,-227,108,-180],'#ffce82',7)
 if(focus){
  let q=ease((t-1.84)*1.52)
  save();c.globalAlpha=q*(.8+.2*sin(5*t))
  pathD('M-104 -180L0 -225L104 -180Z','#ffdd753f','#fff288',6)
  spark(0,-227,13,t,cream);end()
 }
 for(let j=0;j<5;j++){
  box(-177-j*6,5*j,354+12*j,5,earth)
  box(-177-j*6,5*j,354+12*j,2,shell)
 }
 end()
}
function canyon(x,side,s,seed,close){
 save(x-(side>0?640*s:-640*s),0,side*s,0,1)
 let g=close?columnPaint(-25,680,'#362544','#48253c','#793447','#ad494c','#ff9967'):columnPaint(0,652,'#8c3e4d','#ac524a','#de6f51','#f69858','#ffd484')
 let outline=seed%2?'M-200 -90H678Q704 4 614 91Q594 118 644 171L603 238Q590 285 672 321L639 375L669 412L561 460Q562 487 630 510L594 535L655 590H-190Z':'M-200 -90H542L600 25L552 70Q578 118 640 172L640 211L589 233Q534 313 575 360L559 398L666 451L632 507Q628 534 662 592H-200Z'
 let rock=pathD(outline,g,close?'#8d444c':'#c96554',4)
 c.clip(rock)
 strata(45*seed,!close,695)
 pathD('M277 -46Q587 54 484 171L344 197Q297 278 507 392Q479 337 547 310Q453 199 543 153L634 -29Z',close?'#29214132':'#f6b66d4d')
 pathD('M-113 292Q165 363 442 299L581 425L406 408L555 479L315 439L302 499L111 398L-111 480Z',close?'#351e4064':'#84314954')
 pathD('M397 38L347 114L367 142L275 159Q328 219 282 290L367 244L352 199L446 138L374 124Z',close?'#371a355b':'#b04b4247')
 pathD('M25 542L272 450L294 502L460 481L597 517L538 574H-61Z',close?'#301d3880':'#76314748')
 end()
}
function dust(t){
 for(let j=0;j<70;j++){
  let x=(rand(j)*1340+t*(10+rand(j)*34))%1360-31,y=rand(j+5)*560+14*sin(t*2+j)
  dot(x,y,1+rand(j+9)*2.3,'#fff3b554')
 }
}
function camel(x,y,s,t,n){
 save(x,y,s)
 oval(8,-1,76,9,'#7c354144')
 for(let j=0;j<4;j++){
  let a=t*4+j*PI+(j>=2?1.8:0),h=max(0,sin(a))**2
  let xx=j>1?38:-38,knee=xx+13*cos(a)+(j>1?9:-6)*h
  let foot=xx+26*cos(a),col=j%2?'#a65734':'#7a3831'
  line([xx,-87,knee,-47-8*h,foot,-8-15*h],col,10)
  oval(foot+4,-5-15*h,11,5,'#6b3736')
 }
 save(0,-2+2.8*sin(8*t))
 line([-44,-97,-59,-81,-65-7*sin(3*t),-65],'#7e392d',5)
 pathD('M-53 -85Q-62 -105 -32 -115C-5 -149 -7 -153 26 -121L51 -102Q77 -82 79 -132Q82 -172 95 -171L108 -154Q96 -143 93 -101Q92 -64 50 -76Q34 -47 -41 -68Z',grad(-156,101,'#f8ae51','#c36a37'),wine,3)
 save(97,-158,1,.12*sin(t*4))
 pathD('M-10 -6L-20 -21Q-12 -25 -4 -14L5 -21L10 -14L32 -10Q43 -9 34 1Q28 4 12 3L-2 12Z','#ef9f51',wine,3)
 dot(8,-8,3,ink);line([27,-12,24,2],wine,3);end()
 pathD('M-37 -110Q-6 -151 39 -109L38 -72L-30 -67Z',n%2?'#105c68':'#bc3142',wine,3)
 line([-28,-82,-14,-94,1,-82,16,-94,32,-82],yellow,4)
 for(let j=-2;j<=2;j++)dot(3+j*14,-68,4,'#f4c36e')
 box(-30,-144,58,24,'#b6733f',4,wine,2)
 for(let a of [-1,1])box(a*15-2,-143,6,23,shell)
 end();end()
}
function caravan(t){
 box(0,0,W,H,grad(0,421,'#5cc0cd','#ffdf9b','#ffd482'))
 dot(905,122,93,'#ffef9852');dot(905,122,71,'#fff6b1')
 ridge(235,110,'#d3745d',7)
 save(0,66)
 pathD('M-10 317V71L141 50L186 23H342L373 77L490 57L595 137L810 193L975 138L1204 153L1300 78V368Z',grad(40,282,'#ffb56f','#ce6351','#984247'))
 for(let j=0;j<13;j++){
  let x=-153+122*j,y=223+39*sin(j+1)
  save(x,y,.6+rand(j+3)*.42)
  pathD('M-50 97V-34H-22V-42H-8V-53H5V-42H22V-34H50V97Z','#eb8e55',umber,2)
  box(-54,-22,108,9,shell);box(-20,33,40,54,wine)
  box(-26,28,52,7,umber)
  for(let d of [-1,1]){box(36*d-4,-5,8,91,'#ffb46a');box(36*d-9,-12,18,10,shell)}
  end()
 }
 end()
 ridge(400,42,'#e99960',2)
 pathD('M0 424Q302 366 630 423T1280 391V568H0Z','#fbc475')
 for(let j=0;j<53;j++){
  let x=(rand(j)*1320+1340-18*t)%1320,y=441+119*rand(j+88)
  oval(x,y,7+rand(j+7)*25,3,'#dd8b514d')
 }
 birds(t)
 for(let j=0;j<4;j++){
  let scale=.70+.095*(3-j)
  camel(731+t*74-227*j,493-11*j,scale,t+j*.81,j)
  if(j)pathD('M'+(731+t*74-227*j+114*scale)+' '+(493-11*j-153*scale)+' q38 54 '+(227-165*scale)+' '+(50*scale),null,wine,3)
 }
 dust(t)
}
function pathBetween(t,p){
 box(0,0,W,H,grad(0,355,'#6ec2d6','#fff2aa'))
 ridge(215,115,'#f49e66',19)
 box(0,362,W,228,'#f5a05e')
 save(615+39*sin(1.6*t),373+3*sin(6*t))
 pathD('M-101 -24Q65 -31 64 22Q56 41 -41 66Q-177 129 373 208H-565Q-510 115 -169 56Q102 12 -101 -24Z',grad(0,208,'#ffda8a','#ffcc88','#ffb467'))
 for(let j=0;j<9;j++){
  let q=(j*.12+.22*t)%1
  let x=10-189*sin(2.9*q)+46*sin(7*q),y=13+214*q*q
  save(x+(j%2?1:-1)*27*q,y,.19+q*.92,-.65*cos(5*q))
  oval(0,0,7,13,'#ac54494a');oval(0,16,5,5,'#ac54494a');end()
 }
 end()
 let drift=54*sin(1.6*t)
 canyon(582+drift-109*p,1,.59+p*.13,2,false);canyon(739+drift+91*p,-1,.7+p*.14,1,false)
 canyon(428-drift-194*p,1,.93+.5*p,1,true);canyon(848-drift+132*p,-1,.97+.63*p,2,true)
 dust(t)
}
function carving(t,p){
 stoneWall(t)
 let s=1.02+.15*(1-p)
 treasury(640,506,s,t)
 let cut=24+531*ease((t-.12)/4.24)
 save()
 c.beginPath();c.rect(0,cut,W,580);c.clip()
 pathD('M385 -70L943 -70L877 281L898 420L883 528H363L400 286Z',columnPaint(361,535,'#a04a42','#f4ab6a','#dd734a','#b3554d'))
 strata(112,true)
 end()
 if(cut<536){
  let x=641+130*sin(t*3.8),l=abs(sin(t*16))*42
  for(let j=0;j<21;j++){
   let u=(t*1.93+rand(j))%1
   let xx=641+130*sin((t-u*.51)*3.8)+u*(rand(j+11)-.65)*257
   save(xx,cut-12+176*u*u-44*u,(.72+rand(j)*1.2)*(1-u),j+4*u)
   pathD('M-10 -4L3 -9L11 -3L7 7L-5 8Z',j%2?'#ffd884':'#d1654f',umber,1.3)
   end()
  }
   save(x+l,cut-l-1,1.5,.72)
   pathD('M0 3L-15 -47V-121H15V-47Z',columnPaint(-15,30,'#45536c','#cfb68b','#f8dd99','#674751'),ink,2.6)
   box(-22,-142,44,33,'#87524c',6,ink,3)
   box(-16,-138,8,25,'#e7a05a',3);end()
   glow(x,cut,78,'#ffe2a568')
 }
}
function petra(i,t){
 let p=ease(t/5)
 if(i===1){caravan(t);return}
 if(i===2){pathBetween(t,p);return}
 if(i===4){carving(t,p);return}
 stoneWall(t)
 if(i===0){
  treasury(678,530,1.12+.09*p,t)
  canyon(555-58*p,1,1.09,1,true);canyon(833+73*p,-1,1.15,2,true)
  glow(609,165,265,'#ffe5a142')
  dust(t)
  return
 }
 if(i===3){
  let q=ease(t/2.72)
  treasury(640,484,.94+.07*p,t)
  for(let j=0;j<4;j++){
   let x=497+j*58+t*14,y=525+6*sin(j)
   save(x,y,.77+.1*rand(j+1))
   oval(0,1,19,3,'#7630447d')
   for(let z of [-1,1])line([0,-11,6*z*sin(6*t+j),0],ink,3)
   box(-5,-25,10,17,j%2?'#0f5e71':'#b32e3b',4)
   dot(0,-29,5,'#643541');box(-8,-33,16,3,shell)
   end()
  }
  canyon(490-384*q,1,1.23,1,true);canyon(774+419*q,-1,1.04,2,true)
  dust(t)
  return
 }
 let z=ease((t-1.07)/3.67)
 treasury(640,598-98*z,2.21-1.13*z,t,true)
 dust(t)
}
return {site34:taj,site35:angkor,site36:petra}
}
