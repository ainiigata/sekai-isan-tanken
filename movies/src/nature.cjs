// Woodlands, islands and the two settlements along water.
module.exports = ({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water})=>{
const leafGreen='#83c54b',dark='#193c3d',bark='#8d664c'
function eye(x,y,r,t,col=ink){
 const h=r*max(.09,min(1,abs((t+.2)%3.11-1.62)*9))
 oval(x,y,r,h,col)
 if(h>r*.42)dot(x-r*.25,y-r*.29,r*.28,cream)
}
function leaf(x,y,s,r,fill=leafGreen){
 save(x,y,s,r)
 pathD('M0 0Q-63 -95 0 -161Q78 -94 0 0Z',fill,forest,3)
 line([0,0,0,-148],'#326f42',3)
 for(let j=1;j<=6;j++){
  let w=28-abs(j-3.5)*4
  line([-w,-18*j-19,0,-18*j,w,-18*j-19],'#326f42',2)
 }
 end()
}
function beech(x,y,s,t,snow=false){
 save(x,y,s,.012*sin(t+x))
 for(let a of [-1,1]){
  save(0,0,a,0,1)
  pathD('M0 -149Q60 -174 107 -236Q53 -196 0 -184Z','#897566')
  pathD('M0 -190Q37 -233 43 -290Q22 -232 0 -229Z','#897566')
  if(snow)pathD('M15 -184Q57 -193 105 -233',null,cream,8)
  end()
 }
 pathD('M-60 3Q-14 -17 -15 -106L-9 -256L0 -312L12 -208Q7 -3 47 5Z','#897566')
 pathD('M-37 0Q-13 -21 -13 -100L-7 -251L3 -287L-2 -103Q4 -37 9 -2Z','#b9b6a0')
 for(let j=0;j<7;j++)line([-7,-20-j*24,2+5*sin(j),-23-j*24],'#6b5e57',4)
 if(!snow){
  for(let j=0;j<9;j++){
   let x=(j-4)*23,y=-234-57*sin(j*PI/8)
   dot(x,y,51+12*rand(j),j%2?'#439858':'#418954')
   dot(x-9,y-28,45+8*rand(j+7),j%2?'#82c457':'#63ad46')
   oval(x-23,y-54,20,9,'#bef083',null,0,-.54)
  }
 }
 end()
}
function glade(t,snow=false){
 sky(t)
 ridge(210,65,snow?'#8eafc4':'#488478',4)
 ridge(345,34,snow?'#9ec7da':'#37825f',3)
 for(let j=0;j<9;j++)beech(152*j,414+45*sin(j),.72+.19*rand(j),t,snow)
 ridge(434,20,snow?'#d5eafa':'#9cc350',2)
 if(!snow){
  for(let j=0;j<56;j++){
   let x=rand(j+11)*1270,y=429+rand(j)*120
   line([x-6,y-13,x,y,x+8,y-12],'#6d9638',4)
   if(j%4===0)dot(x,y-13,6,cream)
  }
 }
 for(let j of [0,1])beech(j?1180:90,522,1.72,t,snow)
 for(let k=0;k<9;k++)if(!snow)leaf(13+k*153,621,.69,.57*cos(k+.26*t),'#3f8e48')
}
function flurry(t){
 for(let j=0;j<105;j++){
  let x=rand(j)*W+19*sin(2*t+j),y=(644*rand(j+16)+t*(50+32*rand(j+1)))%644-34
  dot(x,y,3+rand(j+8)*5,'#fffdf1eb')
 }
}
function bear(x,y,s,t,black=false,reach=0){
 save(x,y,s)
 let fur=black?'#293746':'#804830',light=black?'#4a5867':'#a26746'
 oval(0,8,127,132,fur)
 for(let a of [-1,1]){
  oval(a*72,105,42,33,fur)
  save(92*a,-43,1,-a*(.45-reach))
  oval(0,51,35,72,light)
  for(let k=-1;k<2;k++)oval(k*13,112-abs(k)*4,4,9,cream)
  end()
 }
 if(black)pathD('M-80 -39Q0 15 80 -39Q0 64 -80 -39Z',cream)
 save(0,-125+4*sin(3*t),1,.045*cos(3*t))
 for(let a of [-1,1]){dot(a*87,-59,34,fur);dot(a*87,-59,20,'#c47b67')}
 oval(0,0,116,92,light)
 for(let a of [-1,1]){dot(a*71,17,13,'#e29074');eye(a*50,-10,10,t)}
 oval(0,31,48,36,'#fcd49a')
 oval(0,15,19,12,ink);line([0,18,0,37],ink,5)
 pathD('M-20 35Q-7 48 0 37Q7 48 20 35',null,ink,4)
 end();end()
}
function woodpecker(x,y,s,t){
 save(x,y,s)
 const k=max(0,sin(t*9))**5
 line([8,43,-58,91,-85,87],'#817567',9)
 pathD('M-125 -30L-66 -26Q-61 -5 0 42Q-33 80 -94 108L-125 103Z','#8c806c')
 pathD('M70 41L136 140L48 97L21 73Z',ink)
 oval(41,14,55,86,'#172335',null,0,-.51)
 oval(61,9,32,76,'#364257',null,0,-.55)
 for(let j=0;j<3;j++)line([54+j*7,10-j*8,81+j*6,57-j*10],'#647082',4)
 save(9-25*k,-65+14*k,1,-.17+.35*k)
 dot(0,0,49,'#192137')
 pathD('M-60 -7L-130 1L-43 13L-35 -7Z','#ffe6a9',ink,3)
 pathD('M-41 -26Q-10 -95 62 -33Q77 -7 55 -7Q15 -33 -41 -26','#ea3e33')
 dot(-19,-7,12,cream);eye(-21,-7,8,t);end()
 end()
}
function site4(i,t){
 if(i===0||i===5){
  glade(t)
  bear(694+9*sin(t*2),i===0?480+41*cos(t):335+9*sin(t*2),1.21,t,true)
  if(!i){
   for(let j=0;j<6;j++)thicket(j*260,516,1.27,j+2)
   badge('？',936,236+12*sin(t*3),1.6*t,yellow,73)
  }else {
   badge('ツキノワグマ',977,146,2*(t-.51),yellow,38)
   woodpecker(232,261,.79,t)
   for(let j=0;j<5;j++)spark(411+116*j,439+45*sin(j),19,t)
  }
 }else if(i===1){
  glade(t,true)
  for(let j=0;j<3;j++)oval(j*580+54,556,400,45+23*j+56*ease(t/4),cream)
  flurry(t)
 }else if(i===2){
  glade(t)
  pathD('M202 584Q556 160 1085 309',null,bark,25)
  for(let j=0;j<5;j++){
   const v=pop((t-.29*j)/1.3)
   if(v>0)leaf(422+142*j,385-j*47+j*j*6,v*(1.32-.12*j),j%2?2.68+.07*sin(2*t):-0.43+.27*j+.07*sin(2*t),j%2?'#68b14a':'#9bdf45')
  }
  badge('ブナ',1025,161,t-2)
 }else if(i===3){
  sky(t);ridge(250,86,'#5f9191',1)
  for(let k=0;k<3;k++){
   const s=.42+.22*k
   for(let j=-1;j<=11;j++)beech(j*146+sin(k)*72-t*(10+9*k),370+k*147+46*sin(j*3),s,t)
  }
  birds(t)
 }else{
  glade(t)
  box(324,-16,204,590,'#bcae95')
  box(324,-16,78,590,'#8d8273')
  for(let j=0;j<19;j++)line([353+rand(j)*116,j*31,379+rand(j)*119,j*31+7],'#726a62',7)
  woodpecker(729,319,1.46,t)
  if(sin(t*9)>.36)spark(533,249,30,t)
  badge('クマゲラ',1037,201,2*(t-2.42))
 }
}
function salmon(x,y,s,t,r=0){
 save(x,y,s,r)
 pathD('M-107 -13L-170 -47L-157 -4L-174 46L-102 17Z','#447990',navy,4)
 pathD('M-61 -25L-46 -67L22 -38Z','#457f8e',navy,4)
 const body=pathD('M-116 -15Q27 -93 136 -4Q54 80 -116 15Z','#f6e3c4',navy,4)
 c.clip(body)
 pathD('M-122 7Q10 -32 142 18V-75H-202Z','#458598')
 pathD('M-126 6Q30 -30 97 4Q22 -3 -126 16Z','#ef8273')
 for(let j=0;j<13;j++)dot(j*11-84,-14-6*sin(j)-9*rand(j),4,navy)
 eye(86,-9,8,t)
 pathD('M67 -30Q43 -9 68 28M108 5L132 4',null,navy,4)
 pathD('M23 1L-9 35L-35 16Z','#579bae')
 end()
}
function river(t){
 sky(t,true);ridge(310,110,'#45827e',3)
 for(let j=0;j<23;j++)pine(j*62,358+35*sin(j),108+85*rand(j),forest,'#548d54')
 ridge(368,28,'#91b54f',4)
 water(t,393)
 for(let j=0;j<28;j++) {
  let x=1335-(t*169+j*174)%1431,y=404+rand(j)*150
  line([x,y,x+44,y],cream,5)
 }
 for(let a of [104,1120,1210])oval(a,460+42*sin(a),74,35,'#627277')
}
function fox(x,y,s,t){
 save(x,y,s)
 save(87,-10,1,.14*cos(4*t))
 pathD('M-21 -18Q92 -173 231 -116Q125 -97 151 -47Q83 50 -28 14Z','#dd7626')
 pathD('M137 -116Q174 -141 231 -116Q163 -96 159 -67Z',cream)
 end()
 oval(0,0,133,66,'#e08b27')
 for(const a of [-89,-37,54,102]){
  line([a,29,a-12,94],'#e08b27',23)
  line([a-12,86,a-17,118,a-35,118],ink,19)
 }
 save(-130,-14+12*sin(4*t),1,-.27+.15*sin(t*3))
 for(let a of [-1,1]){
  save(80*a,-29,a,0,1)
  pathD('M-58 -38L29 -128L20 8Z','#d17122',ink,4)
  pathD('M-29 -36L16 -96L7 -9Z','#683421');end()
 }
 pathD('M-121 2Q-42 -161 87 -60L128 2L0 89Z','#ec9e30')
 pathD('M-123 0Q-44 -2 0 46Q69 -7 128 0L0 89Z',cream)
 for(let a of [-1,1])eye(51*a,-13,9,t)
 oval(0,47,17,10,ink)
 end();end()
}
function site13(i,t){
 if(i===0||i===1){
  river(t)
  let p=i?((t+.22)*.51)%1:.25+.5*(.5-.5*cos(1.31*t))
  let x=i?80+1160*p:640+121*sin(t)
  let y=i?486-213*sin(PI*p):321+32*sin(2*t)
  salmon(x,y,i?1.04:1.79,t,-.57*cos(PI*p))
  if(!i)badge('しれとこ',639,108,t*2)
  for(let j=0;j<21;j++){
   let u=(t+j*.55)%1
   dot((i?90:593)+185*cos(j)*u,465-330*u*(1-u)*rand(j),4+j%6,cream)
  }
  birds(t)
 }
 if(i===2){
  river(t);let p=ease((t-1.18)/1.35)
  bear(667,274,.99,t,false,.86*p)
  salmon(142+525*p,475-139*p-58*sin(PI*p),.99,t,-.35+.35*p)
  if(p>.72)for(let a of [-1,1])oval(667+65*a,354,28*p,23*p,"#9d5f39")
  if(p===1)for(let j of [392,944])spark(j,312,29,t)
  badge('ヒグマ',956,152,(t-.28)*2)
 }
 if(i===3){
  glade(t)
  fox(864,321,1.1,t)
  salmon(513,458,.71,t)
  badge('キツネ',435,197,t-1.1)
 }
 if(i===4){
  sky(t);ridge(267,43,'#568156',4)
  box(0,323,W,252,'#98633d');box(0,306,W,20,'#70a944')
  for(let j=0;j<72;j++)oval(rand(j)*W,352+rand(j+3)*202,17,8,'#815533')
  let p=ease((t-1)/2.25)
  save();c.globalAlpha=1-p;salmon(333,388,.88,t);end()
  beech(845,313,.48+.35*p,t)
  for(let j=-3;j<=3;j++)line([845,320,845+j*27,378,845+j*63,460],cream,6)
  for(let j=0;j<26;j++){
   let u=clamp((t-j*.033-.9)/2.1)
   dot(290+u*556+111*cos(j),401+53*sin(j+u*5),9*ease(t-.58),yellow)
  }
  badge('えいよう',432,196,t-1)
 }
 if(i===5){
  sky(t)
  ridge(303,54,'#518374',2);ridge(361,31,'#75ac45',4)
  pathD('M0 261Q149 310 214 379Q402 410 511 329T971 319Q819 311 679 417T400 600H0Z','#5bc2dc')
  salmon(159+437*ease(t/2.68),412-80*ease(t/2.68),.86,t,-.21)
  beech(1014,449,1.14,t)
  for(let j=0;j<7;j++)dot(671+j*31,311-42*sin(j*.52),9*ease(t*2-4-j*.21),yellow)
  for(let j=0;j<3;j++)badge(['うみ','かわ','もり'][j],199+427*j,482,(t-j*1.18)*2)
 }
}

function island(x,y,s,t,n=0) {
 save(x,y,s)
 oval(0,12,207,49,'#adf0d8')
 oval(0,4,181,43,'#ffe59c')
 pathD('M-170 0Q-121 -47 -99 -105Q-73 -168 -42 -146Q-7 -130 4 -67Q49 -113 86 -92Q110 -46 163 3Q-14 60 -170 0Z','#45785f')
 pathD('M-170 0Q-125 -73 -66 -64Q-52 -37 -6 -43Q41 -118 79 -57Q104 -69 166 3Q22 58 -170 0Z','#7eac45')
 for(let j=0;j<9;j++)dot(-113+25*j,3-43*rand(j+n),22,j%2?'#367c46':'#499344')
 for(let j=-1;j<=1;j+=2){
  save(j*103,7,.62,j*.32+.043*sin(t*3))
  pathD('M-9 1Q-4 -79 -16 -122L2 -122L7 0Z','#a16542')
  for(let k=-2;k<=2;k++){
   save(-5,-117,1,k*.78)
   pathD('M0 0Q-24 -84 4 -105Q38 -36 0 0Z',k%2?'#1d7554':'#2c9a4e')
   end()
  }
  end()
 }
 end()
}
function tropics(t){
 box(0,0,W,H,grad(0,540,'#1a6756','#b9e39f','#539945'))
 for(let j=0;j<16;j++)line([j*87-30,449,j*87+52*sin(j),-8],j%2?'#428467':'#598960',17+j%3*9)
 for(let j=0;j<5;j++){
  thicket(j*340,74+28*cos(j),1.4,j)
  thicket(j*320,356+38*sin(j),1.15,j+13)
  save(200+j*262,-153,1,.4)
  box(0,0,73,620,'#fffcd817');end()
 }
 ridge(446,21,'#7fb44b',4)
 for(let k=0;k<6;k++){
  leaf(k<3?32:1224,562,.94+k*.18,-.61+(k%3)*.57+.036*sin(t*2+k),k%2?'#3b9947':'#8acb51')
  blossom(184+k*177,506+32*sin(k),.67,k+.088*sin(t*2))
 }
}
function snail(x,y,s,t,n=0){
 save(x,y,s)
 oval(-2,3,151,15,'#183c3540')
 let h=3*cos(t*5)
 pathD('M-128 -6Q-114 -31 -48 -33L18 -38Q72 -36 94 -94Q129 -137 144 -94Q166 -63 126 -50Q120 0 71 0L-113 0Z','#e6bc75','#754629',4)
 for(let j of [-1,1]){
  let x=120+j*21+7*cos(2.9*t+j),y=-139+j*7+h
  line([117+j*11,-95,x,y],'#ac7845',8)
  dot(x,y,15,cream,'#754629',3);eye(x+2,y-1,8,t)
 }
 pathD('M119 -68Q129 -58 139 -66',null,ink,3)
 save(-22,-95+h+(n===1?21:n===2?-19:0),1,.03*sin(t*4),[1,.69,1.31][n])
 let base=['#e28735','#f5c454','#bb7e5e'][n],stripe=['#964521','#915034','#713a36'][n]
 dot(0,0,88,base,stripe,5)
 for(let k=0;k<17;k++){
  let a=k*PI*2/17
  save(71*cos(a),71*sin(a),1,a)
  oval(0,0,11,n===1?7:4,n===2?'#fee098':'#fff1bd83')
  end()
 }
 c.beginPath()
 for(let j=0;j<=174;j++){
  let r=4+j*.44, a=.079*j
  c.lineTo(r*cos(a),r*sin(a))
 }
 paint(null,stripe,n===1?13:8)
 oval(-29,-53,24,9,'#ffffff8c',null,0,-.55)
 end();end()
}
function site15(i,t){
 if(i===0||i===4||i===5) {
  tropics(t)
  if(i===0){
   snail(365+18*t,454,1.52,t)
   snail(827+11*t,456,1.38,t+.61,1)
   badge('？',621,133+8*sin(t*3),2*t,yellow,68)
  }
  if(i===4){
   for(let k=0;k<3;k++){
    if(t>k*.72)snail(211+k*383+16*t,437+.8*k,.89*pop((t-k*.72)*1.4),t+.38*k,k)
   }
   badge('ながい じかん',620,120,1.82*t)
  }
  if(i===5){
   pathD('M0 269Q257 291 506 217L513 252Q254 340 0 309Z',bark)
   snail(225+19*t,273,.77,t,2)
   snail(484+17*t,482,1.13,t,1)
   snail(925+14*t,433,1.18,t,0)
   badge('ここだけの なかま',808,139,t*1.15)
  }
 }else if(i===1){
  box(0,0,W,H,grad(0,532,'#3097c8','#76dcd6'))
  for(let k=0;k<48;k++)box(1190*rand(k)+13*sin(t+k),567*rand(k+21),43,4,'#ffffff65',3)
  island(655,447,.62,t);island(833,489,.36,t)
  dot(571,97,26,coral,cream,5)
  badge('とうきょう',823,97,1,cream)
  for(let k=0;k<9;k++)dot(572+8*k,147+k*25,8*ease(t*4-.74*k),yellow)
  badge('やく1000キロ',311,273,(t-.8)*2)
  badge('おがさわら',1007,378,(t-2.1)*2,cream,38)
 }else if(i===2){
  sky(t);water(t,265);island(659,390,1.34,t);island(151,321,.43,t);island(1072,399,.65,t);birds(t)
  badge('まわりは うみ！',623,487,t-1)
 }else{
  sky(t);water(t,307);island(1106,328,.69,t)
  save(116+157*t,406+13*sin(2*t),1,.08*cos(3*t))
  box(-188,-18,365,75,'#b46d38',32,'#764021',4)
  oval(171,17,21,36,'#f7be80','#6d3829',5)
  oval(170,17,11,20,null,'#a16a36',4)
  for(let j=0;j<4;j++)line([-142+16*cos(j),j*15-5,112+31*sin(j),j*15-5],'#8d4a28',5)
  leaf(-23,-16,.69,-.41)
  for(let j=-1;j<=1;j++){
   dot(48-j*17,-33+2*sin(t*5+j),13,'#9ab937',forest,3)
  }
  dot(85,-41,18,leafGreen,forest,3);eye(91,-43,5,t)
  end()
  birds(t)
 }
}
function rabbit(x,y,s,t){
 save(x,y,s)
 oval(0,10,152,20,'#123a3140')
 dot(-111,-56,32,'#3c383a')
 oval(-26,-80,117,98,'#3c383a')
 for(let j of [-1,1]){
  oval(j*64,-15,50,18,'#27242d')
  oval(j*48,-51,24,52,'#494043',null,0,-j*.34)
 }
 save(54,-147+6*sin(t*2),1,-.029*cos(t*4))
 for(let a of [-1,1]){
  save(a*49,-79,.97,a*(.33+.081*cos(5*t)))
  oval(0,0,29,55,'#3c3536');oval(0,0,15,41,'#926b61');end()
 }
 oval(0,0,93,76,'#514547')
 for(let a of [-1,1]){
  dot(a*43,0,15,'#987960');eye(a*43,0,12,t,'#211921')
  oval(a*54,25,13,7,'#b77666')
 }
 oval(0,19,12,8,'#241518');pathD('M-17 33Q-9 42 0 30Q9 42 17 33',null,cream,4)
 end();end()
}
function rail(x,y,s,t){
 save(x,y,s)
 oval(0,2,122,15,'#123a3140')
 for(let a of [-1,1]){
  save(a*32,-109,1,.48*a*sin(t*10))
  line([0,0,-20,42,13,99,47,99],'#e8482c',14);line([9,97,-11,101],'#df5231',7)
  end()
 }
 save(0,-146+4*cos(20*t))
 oval(0,0,125,77,'#262b35')
 save();oval(0,0,122,75,'#262b35');c.clip()
 for(let j=0;j<6;j++)pathD('M-141 '+(j*14-27)+'q110 34 276 -10',null,cream,6)
 end()
 pathD('M-172 -77Q-98 -31 16 -72L88 -45Q-24 75 -172 -77Z','#826a44')
 pathD('M-129 -44Q-11 -13 36 -44M-103 -27Q-48 0 6 -17',null,'#b59b6c',4)
 save(94,-77,1,.077*sin(10*t))
 dot(0,0,61,'#282f34')
 pathD('M-57 -22Q0 -111 57 -18Q12 -38 -57 -22','#7b6644')
 pathD('M-46 24Q-8 40 47 9',null,cream,12)
 pathD('M39 -6Q109 -15 128 30L46 17Z','#f0482e','#812218',3)
 dot(17,-8,14,'#e64832');eye(18,-8,10,t)
 end();end();end()
}
function cat(x,y,s,t){
 save(x,y,s)
 oval(0,1,146,17,'#1a302f35')
 let coat='#a07a52',mark='#513d30'
 save(-78,-60,1,.27*sin(3*t))
 pathD('M0 0Q-130 56 -165 -33Q-180 -74 -161 -107',null,coat,52)
 pathD('M-170 -75Q-171 -96 -161 -109',null,mark,51)
 line([-175,-35,-144,-44],mark,16)
 end()
 oval(-15,-97,133,82,coat)
 for(let j=0;j<4;j++){
  let x=j*57-105
  line([x,-81,x+6,-16,x+34,-16],coat,34)
  line([x-12,-43,x+17,-44],mark,8)
 }
 for(let j=0;j<8;j++)oval(-107+j*24,-104+18*sin(2*j),11,19,mark,null,0,.43*sin(j))
 save(96,-173+6*sin(t*2),1,.065*cos(3*t))
 for(let a of [-1,1]){
  dot(a*68,-65,39,mark);dot(a*68,-65,22,'#edbb94')
 }
 oval(0,0,112,92,coat)
 for(let j=-1;j<=1;j++)line([j*31,-78,j*22,-39],mark,14)
 for(let a of [-1,1]){
  oval(a*43,-6,22,21,'#e7c564',mark,6);eye(a*43,-6,13,t)
  line([a*73,-14,a*98,-30],mark,9);line([a*69,8,a*97,0],mark,8)
  oval(a*22,41,34,25,'#ffdfba')
  for(let j=0;j<3;j++)line([a*43,34+j*7,a*131,16+j*23],'#fff7d9',3)
 }
 pathD('M-16 25Q0 16 16 25Q0 50 -16 25',mark)
 pathD('M-20 43Q-7 52 0 40Q7 52 20 43',null,mark,4)
 end();end()
}
function site24(i,t){
 if(i===1){
  sky(t);water(t,217)
  for(let j=0;j<4;j++){
   let x=169+306*j,y=439-j*54
   island(x,y,.63+.05*cos(j),t,j)
   badge(['いりおもてじま','おきなわじま','とくのしま','あまみおおしま'][j],x,y+69,2*(t-.35*(3-j)),cream,29)
  }
  birds(t)
 }else{
  tropics(t)
  if(i===0||i===4){
   cat(592,473-102*ease((t-.34)/2.7),1.12,t)
   for(let j=0;j<6;j++)thicket(j*251,461+32*cos(j),1.28,j+2)
   for(let j=0;j<7;j++)leaf(209+j*137,605,1.21,.42*sin(j+t),'#368d4a')
   if(!i)badge('？',1008,210+12*sin(3*t),2*t,yellow,75)
   else{
    badge('まるい みみ',1011,259,(t-1.66)*2,cream,37)
    for(let j of [-1,1])dot(697+j*76,106+6*sin(2*t),62*ease((t-1.65)*2),null,yellow,7)
   }
  }else if(i===2){
   let u=ease(t/4)*2
   rabbit(375+132*u,488-74*abs(sin(PI*u)),1.01,t)
   rabbit(819+66*ease(t/4),469-65*abs(sin(PI*u+.6)),.65,t+.81)
   badge('アマミノクロウサギ',641,132,(t-.62)*2)
  }else if(i===3){
   rail(278+141*t,468,1.02,t)
   badge('ヤンバルクイナ',629,117,(t-.59)*2)
  }else{
   cat(596,491,1.13,t)
   badge('イリオモテヤマネコ',685,127,1.72*t)
   for(let j=0;j<5;j++)spark(308+j*174,311+110*sin(j*2.1),18,t)
  }
 }
}

function house(x,y,s,snow=true,cut=false){
 save(x,y,s)
 let facade='#b77744',beam='#653f2c'
 if(!cut){
  pathD('M0 -357L240 -379L405 -139L392 -23L174 0Z','#77482f',beam,5)
  for(let j=0;j<5;j++){
   box(202+j*36,-88-4*j,26,39,grad(-110,60,'#ffdf83','#e78c3c'),3,beam,3)
   line([215+j*36,-88-4*j,215+j*36,-49-4*j],beam,3)
  }
  pathD('M-4 -340L231 -372L430 -126L175 -97Z','#bd863d',beam,8)
  for(let j=0;j<34;j++)line([7+j*6.68,-339-j*.85,173+j*7.3,-108-j*.8],'#8f5939',4)
  if(snow)pathD('M-2 -350L231 -374L421 -146Q346 -117 300 -142Q222 -99 163 -126Z','#d7e5ed',cream,16)
 }
 pathD('M-163 0V-106L0 -355L163 -106V0Z',cut?'#945b38':facade,beam,8)
 for(let j=-6;j<=6;j++){
  let p=j*25
  line([p,0,p,-342+abs(j)*38],beam,7)
 }
 for(let j=0;j<4;j++)line([-162+j*48,-103-j*73,162-j*48,-103-j*73],beam,12)
 for(let j=0;j<3;j++){
  let n=3-j
  for(let m=-n;m<=n;m++){
   let y=-82-j*75,x=m*39
   box(x-17,y,34,48,'#ffda69',1,beam,4)
   line([x,y,x,y+48],beam,3);line([x-16,y+24,x+16,y+24],beam,3)
  }
 }
 line([-178,-88,0,-351,178,-88],beam,42)
 line([-178,-88,0,-351,178,-88],snow?cream:'#f2b459',27)
 if(!cut)line([0,-359,227,-382],snow?cream:'#d7974f',23)
 box(-18,-83,36,82,beam)
 end()
}
function cottage(t,winter=true){
 sky(t,!winter);ridge(215,87,winter?'#6d94b1':'#53837e',2)
 ridge(264,66,winter?'#93b8c8':'#45816d',7)
 for(let j=0;j<19;j++)pine(j*77,386,98+69*rand(j),forest,winter?'#efeddf':'#76ac58')
 ridge(360,13,winter?'#e1edf4':'#97cb60',1)
 for(let j=0;j<4;j++)house(j*414+11-5*t,391,.48,winter)
 ridge(392,13,winter?'#fffefa':'#76a44c',7)
 for(let j=-1;j<=1;j++){
  let x=484+707*j-19*t
  oval(x+145,526,306,30,winter?'#bcdae4':'#618648')
  house(x,519,1.02,winter)
 }
 if(winter)flurry(t);else birds(t)
}
function silkworm(x,y,s,t){
 save(x,y,s)
 for(let k=0;k<9;k++){
  let x=(k-4)*37,y=-abs(sin(5*t+k*.36))*28-max(0,k-5)**2*7
  oval(x,y,35,40,'#fffdeb','#b49e73',4)
  if(k===8){
   eye(x+14,y-5,6,t)
   pathD('M14 4Q22 14 31 5',null,ink,3)
  }else{
   dot(x-8,y+8,4,'#ad976d')
   line([x-5,y+35,x-12,y+41],bark,5)
  }
 }
 end()
}
function cocoon(x,y,s,r=0){
 save(x,y,s,r)
 oval(0,0,57,87,'#fffadc','#ccb688',4)
 save();c.clip()
 for(let i=0;i<22;i++){
  oval(-38+9*cos(i),-60+i*6,97,24,null,'#e6d4a491',1.8,.4+sin(i)*.18)
 }
 end();end()
}
function site6(i,t){
 if(i===0||i===1){
  cottage(t,!i)
  if(!i)badge('？',854,162+12*sin(2*t),t*2,yellow,75)
  else badge('しらかわごう・ごかやま',758,81,t,cream,35)
 }
 if(i===2){
  sky(t);ridge(398,87,'#59926d',4)
  house(406,532,1.1,false)
  let a=ease((t-.35)/1.56),b=ease((t-1.46)/1.26)
  line([200,425,200+206*a,425-305*a],yellow,16)
  if(b)line([406,120,406+209*b,120+305*b],yellow,16)
  if(a===1)spark(408,118,32,t,cream)
  for(let side of [-1,1]){
   save(973+side*(99-95*a),154,side*.76,-side*.63,.76)
   pathD('M-49 272Q-78 231 -46 170Q-28 121 -21 22Q-19 -9 5 3Q29 8 24 169Q39 83 62 95Q79 102 64 161Q47 211 49 272Z','#ffd39a','#935239',5)
   box(-63,257,124,95,side===1?'#ea643f':'#3b99b4',16,cream,6)
   end()
  }
  badge('がっしょうづくり',959,465,(t-2.5)*2)
 }
 if(i===3||i===4){
  sky(t)
  pathD('M-108 555L640 -102L1388 555Z','#bb814d','#6d3f2b',36)
  line([30,516,640,-19,1250,516],'#855537',24)
  box(344,305,592,201,'#965934',3,'#683d2b',9)
  for(let k=0;k<5;k++){
   box(422+k*90,205,79,120,'#b3ecf0',3,'#704325',8)
   box(452+k*90,207,8,115,'#704325')
  }
  for(let k=0;k<3;k++){
   box(337,350+k*64,606,20,'#623c26')
   for(let j=0;j<6;j++){
    box(354+96*j,329+k*64,86,24,'#eab36f',6)
    for(let n=0;n<4;n++)leaf(376+j*96+n*14,333+k*64,.16,.61*sin(j+n),'#6fa841')
   }
  }
  for(let k=0;k<4;k++){
   save(423+k*135,218,1,.42+.035*sin(2*t))
   box(0,0,47,357,'#ffec9a36');end()
  }
  if(i===3){
   for(let k=0;k<3;k++){
    save(-331+((t*293+k*260)%1570),246+45*k)
    pathD('M0 0Q126 -53 185 8Q268 43 291 -7Q287 -48 254 -15',null,cream,8)
    end()
   }
   badge('やねうら',639,126,t*1.2)
  }else {
   save(638,307,pop(t/.78))
   oval(0,0,392,202,'#fcf4d4',cream,12)
   leaf(-218,93,2.66,1.21,leafGreen)
   silkworm(9,-16,1.09,t)
   end()
   badge('カイコ',645,462,(t-1)*2)
  }
 }
 if(i===5){
  box(0,0,W,H,'#ebcb95')
  for(let j=0;j<12;j++)line([0,55*j,W,55*j],'#c899643d',6)
  oval(299,392,187,31,'#b2824d5c')
  cocoon(236,306,1.16,-.5);cocoon(362,310,1.14,.5)
  save(947,304)
  box(-92,-115,184,230,'#915334')
  for(let j of [-114,105])box(-151,j-16,302,42,'#b27641',12,'#6f4428',6)
  let w=88+34*ease(t/4)
  box(-w,-89,2*w,192,'#fff2ca',19)
  for(let j=0;j<18;j++){
   let y=-87+j*10
   line([-w+6,y+8*sin(t*6),w-6,y+11*cos(t*6)],'#dac99c',3)
  }
  end()
  pathD('M393 275 Q576 '+(449+26*cos(3*t))+' 870 '+(308+73*sin(t*4)),null,cream,9)
  for(let j=0;j<5;j++)spark(478+78*j,314+30*sin(j+t*2),13,t)
  badge('まゆ',293,121,t*1.7);badge('きぬの いと',948,108,(t-1.9)*1.1)
 }
}
function torii(x,y,s){
 save(x,y,s)
 for(let a of [-1,1]){
  save(116*a,0,a,0,1)
  box(-19,-297,38,300,'#b93920')
  box(-19,-293,23,286,'#ed5c29')
  box(-23,-44,46,45,'#473d37')
  for(let j of [-1,1]){
   box(j*43-11,-179,22,189,'#d43a20')
   box(j*43-12,-26,25,36,'#483d37')
  }
  box(-61,-177,122,13,'#ee5826')
  box(-61,-117,122,13,'#ef5424')
  end()
 }
 box(-168,-238,336,22,'#db4422')
 pathD('M-200 -316Q0 -286 200 -316L181 -277Q0 -254 -181 -277Z','#e24e23')
 pathD('M-209 -323Q0 -296 209 -323L205 -307Q0 -279 -205 -307Z',navy)
 box(-18,-283,36,60,navy,4,yellow,5)
 end()
}
function shrine(t,level,wide=false){
 sky(t)
 ridge(231,118,'#5e9987',1)
 ridge(267,73,'#367254',3)
 for(let k=0;k<5;k++)thicket(k*304,275,.84,k)
 box(0,321,W,295,'#e7c483')
 for(let j=0;j<71;j++)oval(rand(j)*W,363+165*rand(j+5),8+rand(j)*13,3,'#cba969')
 save(wide?822:640,464,wide?.79:1.13)
 for(let j=-7;j<=7;j++){
  box(90*j-11,-129,22,128,'#6f4b39')
  box(90*j-15,-17,30,16,'#4c4b48')
  box(90*j-9,-202,18,90,'#dd4226')
 }
 box(-713,-129,1426,21,'#9b411e');box(-713,-148,1426,12,'#ef562a')
 box(-717,-217,1434,24,'#ff7847')
 pathD('M-715 -211L-691 -254H688L712 -211Z','#644939')
 box(-147,-238,294,104,'#f7edcb')
 for(let j=-3;j<=3;j++)box(45*j-7,-258,14,134,'#d73f22')
 box(-66,-231,132,79,'#de3c1e')
 for(let j=-2;j<=2;j++)box(j*26,-219,6,64,'#fbba67')
 pathD('M-239 -231Q-151 -241 -94 -319L98 -319Q149 -246 239 -231Q14 -211 -239 -231Z','#705043','#372c28',7)
 pathD('M-225 -223Q0 -195 225 -223',null,'#d95526',11)
 pathD('M-117 -222L0 -308L117 -222Z',cream)
 pathD('M-136 -222L0 -312L136 -222',null,'#643929',18)
 pathD('M-92 -220L0 -286L92 -220ZM0 -278V-213',null,'#e75126',10)
 end()
 if(wide)torii(299,519,1.21)
 const y=532-level*201
 box(0,y,W,H-y,grad(y,211,'#7dd6c9','#249cb5','#186598'))
 for(let j=0;j<72;j++){
  let x=rand(j)*W+13*sin(t*2+j),u=rand(j+3)*205
  box(x,y+u,15+rand(j*5)*49,3,'#ffffffa8',2)
 }
 if(level>.44){
  save(); c.globalAlpha=(level-.44)*.84
  for(let k=0;k<19;k++){
   let x=wide?(k%2?159:439):640+k%7*53-151
   let w=25+17*rand(k)
   box(x-w/2+12*sin(t*3+k),y+6+k*11,w,8,'#e0653b',5)
  }
  end()
 }
}
function site8(i,t){
 if(i===0||i===1){
  shrine(t,i===0?.74+.11*sin(1.34*t):.51+.05*sin(t*1.5),true)
  if(!i)badge('？',701,119+8*cos(t*3),1.95*t,yellow,68)
  else badge('おおとりい',670,139,t*1.9,cream,38)
  if(!i)birds(t+1.61)
 }else {
  let p=ease((t-.34)/3.86)
  let level=[0,0,.08,.08+.92*p,1,1-.92*p][i]
  shrine(t,level)
  if(i===2){
   for(let j=-2;j<=2;j++){
    if(t>.26*(j+2)){
     save(640+j*102,431+7*sin(4*t+j),pop(2.9*(t-.26*(j+2))))
     pathD('M-17 61V26H-36L0 -11L36 26H17V61Z',yellow,cream,5);end()
    }
   }
   badge('はしら',264,131,t-1.32)
  }
  if(i===3||i===5){
   save(1113,0)
   box(-57,277,114,262,'#153453c4',23)
   for(let k=0;k<9;k++)line([2,302+26*k,35,302+26*k],cream,4)
   save(-17,min(516,532-level*201))
   pathD('M-22 -14H6L23 0L6 14H-22Z',yellow);end();end()
   badge(i===3?'しおが みちる':'しおが ひく',250,143,1.8*t,yellow,37)
  }
  if(i===4){
   badge('ぷかり！',661,441+14*sin(2*t),1.72*t)
   for(let j=0;j<9;j++)spark(130+j*133,364+29*sin(j*2),21,t)
  }
 }
}
return {site4,site13,site15,site24,site6,site8}
}
