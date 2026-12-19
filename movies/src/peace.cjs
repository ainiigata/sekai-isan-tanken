// Drawn views and schematic sections, rather than measured reconstructions.
module.exports = ({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water})=>{
const steel='#43515a',masonry='#ad9280',deep='#204758'
function stillSky(t,grey=false) {
 box(0,0,W,H,grey?grad(0,544,'#8b9094','#edddbd'):grad(0,520,'#709cba','#aed3dd','#fff2c7'))
 for(let j=0;j<17;j++) {
  let a=rand(j)*W+5*t, b=rand(j+7)*246
  save(a,b,.73+rand(j)*.81)
  pathD('M-109 0Q-65 -10 -33 -8Q-15 -24 3 -17Q29 -29 55 -7Q81 -9 116 1Q41 6 -109 0','#fffbec9c')
  end()
 }
}
function sanctuary(x,y,s,past=false){
 save(x,y,s)
 // The upper frame, drum, and brick wings share a fixed footprint.
 const face=past?'#d8cfb9':'#b8a593'
 for(let a of [-1,1]){
  save(0,0,a,0,1)
  let wing=pathD(past?'M68 0V-214H312V0Z':'M68 0L68 -207L111 -208L117 -196L169 -205L173 -188L220 -193L227 -149L259 -157L266 -116L279 -135L291 -103L312 -113V0Z',face,steel,3)
  save();c.clip(wing)
  for(let k=0;k<3;k++){
   for(let j=0;j<5;j++){
    let xx=89+j*47, yy=-62-k*71
    box(xx,yy,24,48,past?'#67777a':'#4f4540',k===2?[11,11,0,0]:0,'#9b7c65',5)
    if(past){line([xx+12,yy+4,xx+12,yy+49],face,3);line([xx,yy+25,xx+25,yy+25],face,3)}
    else {
     let open=k===2?'#a7c5cd':'#837369'
     box(xx+4,yy+5,20,k===2?36:24,open)
    }
   }
   box(71,-71-k*71,262,6,'#8e7e72')
  }
  if(!past)for(let k=0;k<37;k++)box(79+228*rand(k+a),-212*rand(3*k+9),14+9*rand(k),4,'#96664e8b')
  end()
  if(past)pathD('M65 -215L93 -259H286L317 -215Z','#6d786e',steel,4)
  else{
   pathD('M229 -145L252 -145L242 -83L259 -74L250 -35',null,'#746056',3)
   for(let j=0;j<11;j++)line([101+j*10,-197,93+j*11,-195-19*rand(j)],steel,2)
  }
  end()
 }
 const drum=pathD('M-85 0V-286Q-16 -306 85 -286V0Z',grad(-298,285,'#a99282',face,'#958072'),steel,4)
 save();c.clip(drum)
 box(-86,-298,27,301,'#663c323e')
 box(49,-298,38,301,'#53504338')
 for(let i=-2;i<=2;i++){
  let x=i*34
  for(let j=0;j<4;j++){
   let h=[-70,-132,-207,-279][j]+i*i*1.9
   box(x-9,h,18,45,past?'#67777a':'#544d48',j===3?[8,8,0,0]:0,'#a28770',4)
   if(!past && j>=2)box(x-5,h+5,15,38,'#b0c8cc')
   if(past)line([x,h,x,h+46],cream,2)
  }
 }
 if(!past){
  for(let j=0;j<32;j++)box(149*rand(j+3)-74,-286*rand(3*j),14,5,'#98573961')
  pathD('M-51 -193L-38 -158L-41 -144L-27 -136L-40 -81M65 -236L45 -208L55 -171',null,'#795d51',3)
 }
 end()
 for(let j of [-290,-223,-150,-86])pathD('M-88 '+j+'Q0 '+(j+21)+' 88 '+j,null,'#836e5e',8)
 box(-17,-70,34,70,'#453b35',[14,14,0,0])
 // Exposed, curved girders of the oval dome.
 pathD('M-78 -289Q-77 -379 -16 -387H16Q77 -379 78 -289Z',past?'#6d857b':null,steel,4.5)
 for(let j=-2;j<=2;j++){
  let a=j*27
  pathD('M'+a+' -283Q'+a+' -368 '+(j*6)+' -388',null,steel,3.4)
 }
 for(let j=0;j<3;j++)oval(0,-301-28*j,[78,69,54][j],8,null,steel,3)
 box(-19,-389,38,5,steel)
 if(!past){
  for(let j=0;j<9;j++)line([-60+j*15,-286,-61+j*15,-304+17*rand(j)],steel,2)
 }
 end()
}
function bank(t,sepia=false){
 stillSky(t,sepia)
 ridge(307,42,sepia?'#a4a49a':'#7b9b99',5)
 ridge(365,24,sepia?'#8d8a7d':'#598270',4)
 for(let j=0;j<25;j++){
  let x=j*54,y=383+24*cos(j)
  box(x-4,y-91,10,150,'#655441')
  for(let k=0;k<3;k++)dot(x+k*19-19,y-47-48*rand(j+k),37,sepia?'#857f68':k===1?'#477856':'#416958')
 }
 box(0,403,W,50,sepia?'#979273':'#88a063')
 box(0,448,W,133,grad(448,136,sepia?'#788c8d':'#619aa9','#9fbcc0'))
 for(let j=0;j<73;j++)box(rand(j)*W+9*sin(j+t),452+117*rand(j+72),12+66*rand(j+68),2.4,'#fdf8e67a',1)
}
function paperCrane(x,y,s,r,k){
 save(x,y,s,r)
 pathD('M-119 -52L-18 -37L38 34L-66 -5Z',k)
 pathD('M-119 -52L-24 -33L-11 -63L38 34Z','#ffffff66')
 pathD('M-12 14L67 -43L137 -51L33 37Z',k)
 pathD('M18 32L70 -27L137 -51L33 37Z','#3834664f')
 pathD('M-1 21L-63 -83L-95 -60L-61 -68L-26 27L38 34L95 -81L15 -9Z',k)
 pathD('M-1 21L-63 -83L-55 -58L-23 27L40 34L15 -9Z','#3223434f')
 end()
}
function lantern(x,y,s,t,tint){
 save(x,y,s)
 let glow=c.createRadialGradient(0,-45,4,0,-45,90)
 glow.addColorStop(0,'#ffcf7eaa');glow.addColorStop(1,'#ffb34800')
 dot(0,-41,92,glow)
 box(-38,-88,52,84,tint,1,'#c7794a',2)
 pathD('M14 -88L45 -79V0L14 -4Z','#e0a56e')
 pathD('M-38 -88L-10 -96L45 -79L14 -88Z','#fff0ab')
 box(-57,-6,121,9,'#a46343',3)
 for(let j=0;j<6;j++) {
  let dx=9*sin(3*t+j)
  box(dx-31+j*3,6+j*9,62-j*5,4,'#ffcb7995',2)
 }
 end()
}
function site7(i,t){
 if(i===0 || i===1 || i===4){
  bank(t)
  let p=ease(t/5)
  if(!i)sanctuary(638,432,.91+.052*p)
  if(i===1)sanctuary(644,555+252*p,1.19+.62*p)
  if(i===4){
   sanctuary(643,415,1.03-.145*p)
   for(let k=0;k<28;k++)box(k*49,372,4,59,steel)
   line([0,379,W,379],steel,4)
   for(let k=0;k<9;k++){
    let x=152*k+6*sin(t+k)
    oval(x,429,105,19,'#69904e')
    for(let a=0;a<5;a++)dot(x-39+18*a,421+4*sin(k+2*a),5,a%2?cream:'#ffe295')
   }
  }
  for(let k=0;k<2;k++) {
   save(k?1280:0,0,k?-1:1,0,1)
   pathD('M-8 246Q51 118 190 29',null,'#725644',21)
   for(let j=0;j<42;j++){
    let x=rand(j+7)*228,y=147*rand(j)-x*.21+64
    oval(x+3*sin(j+t),y,30,18,j%3?'#427865':'#7e9d55',null,0,1.92*sin(j)+.06*cos(1.3*t))
   }
   end()
  }
 }else if(i===2){
  bank(t,true);sanctuary(641,409,.89,true)
  box(0,0,W,H,'#56351b27')
  box(242,148,796,175,'#fff7e9f4',8)
  text('1945ねん 8がつ 6にち',640,235,66,'#563c2d',722,.028)
  line([302,287,302+676*ease(t/3.6),287],'#9d8263',3)
 }else if(i===3){
  box(0,0,W,H,grad(0,540,'#4a6277','#284c64','#406477'))
  for(let j=0;j<92;j++)box(1280*rand(j)+14*cos(j+t),564*rand(j*3),22+50*rand(j+9),2,'#c3e2e328',2)
  for(let j=0;j<12;j++){
   let x=154+(j%4)*331-62*sin(j*4)+14*t,y=114+157*Math.floor(j/4)+38*cos(j+4)+3*sin(2*t+j)
   lantern(x,y,.61+.29*Math.floor(j/4),t+j,['#ffdd89','#ffc486','#ffebaf'][j%3])
  }
 }else {
  bank(t)
  sanctuary(635,416,.78)
  box(0,0,W,H,'#e7f4ff25')
  for(let k=0;k<3;k++) {
   let x=409+k*220+4*sin(t+k),y=400+18*cos(t+k)+18*abs(k-1)
   line([x,0,x,y],cream,2)
   paperCrane(x,y,1.03,.072*sin(1.73*t+k),['#ef9467','#faf4df','#f7ce58'][k])
  }
 }
}

function tower(x,y,h){
 save(x,y,h/112)
 for(let a of [-1,1])line([a*37,0,a*18,-102],steel,8)
 line([-31,-20,21,-50,-18,-79,18,-91],steel,5)
 box(-26,-112,53,21,'#8d5c42',2,steel,4)
 line([19,-94,116,-32],steel,3)
 end()
}
function hashima(x,y,s){
 save(x,y,s)
 pathD('M-442 -4L-369 -82L-229 -94L-89 -202L48 -181L157 -64L397 -44L441 -4Z','#565951')
 for(let j=0;j<12;j++){
  let n=[2,4,6,4,7,8,6,4,3,2,1,1][j]
  let x=j*67-398,h=-29*n-22
  let col=['#a99a85','#c4bbaa','#8d8a81','#b8afa0'][j%4]
  box(x,h,79,-h,col,0,steel,4)
  box(x+61,h,16,-h,'#776e61')
  box(x-2,h-5,85,8,steel)
  for(let k=0;k<n;k++){
   for(let a=0;a<3;a++)box(x+6+a*18,h+9+k*29,11,15,'#374347')
   line([x,h+27+k*29,x+76,h+27+k*29],'#64594e',3)
  }
 }
 for(let a of [-1,1])box(a*112,-237,24,137,'#7f6352',0,steel,4)
 tower(232,-47,165)
 pathD('M-461 0L-493 -49L-327 -45L-148 -51L490 -53L456 0Z','#7b837d',steel,4)
 for(let j=0;j<40;j++)line([-455+23*j,-43,-457+23*j,-3],'#596460',3)
 line([-474,-44,472,-50],'#bcbbb1',5)
 end()
}
function coal(x,y,s,r=0){
 save(x,y,s,r)
 pathD('M-95 -2L-66 -58L-7 -83L52 -63L98 -19L77 42L5 74L-56 61Z','#263747','#172333',6)
 pathD('M-95 -2L-67 -54L-7 -83L27 -40L-18 -32L-48 4Z','#536677')
 pathD('M27 -40L52 -63L96 -17L35 -3Z','#435569')
 pathD('M-48 4L-18 -32L35 -3L-14 49Z','#384d61')
 pathD('M-55 59L-14 49L34 -4L77 41L5 73Z','#1b2837')
 line([-55,-51,-9,-69,0,-57],'#99b5c1',6)
 end()
}
function swell(t,y,col){
 c.beginPath();c.moveTo(-5,H)
 for(let j=-5;j<=W+10;j+=6)c.lineTo(j,y+7*sin(j*.021+2*t)+4*cos(j*.014+1.6*t))
 c.lineTo(W+10,H);paint(col,'#d2f4ed',4)
}
function shaft(t,deepView){
 sky(t);water(t,178)
 hashima(471,187,.51)
 pathD('M-9 315L190 294L239 176H698L761 298L1007 309L1287 297V607H-9Z','#997154')
 pathD('M0 323L180 308L246 185H691L758 302L1013 316L1290 308',null,'#e9c488',14)
 for(let j=0;j<48;j++){
  let x=rand(j)*W,y=322+230*rand(j+13)
  oval(x,y,15+19*rand(j+11),5,'#83553b',null,0,.15*sin(6*j))
 }
 pathD('M0 397L233 354L825 456L1280 417V572H0Z','#b88b67')
 pathD('M0 455L245 392L844 478L1280 449L1280 498L837 537L264 454L0 526Z','#35333a')
 for(let k=0;k<9;k++)coal(236+k*113,424+9*k,.18,k*.27)
 box(560,180,53,298,'#1e2d38')
 line([584,457,799,505,1124,477],'#1e2d38',36)
 for(let j=0;j<9;j++)box(558,190+31*j,56,6,'#a07957')
 line([586,177,586,447],'#e1c8a5',4)
 let p=ease((t-.3)/3.43)
 const yy=deepView?453:209+243*p
 box(565,yy-25,42,44,yellow,4,navy,4)
 box(571,yy-17,30,19,'#51545a')
 if(!deepView){
  badge('たての あな',860,255,t-1.28)
  if(p>.35)pathD('M693 309L662 358L631 309H648V262H675V309Z',yellow,cream,4)
 }else{
  for(let j=0;j<14;j++)dot(635+33*j,j<=5?465+7*j:502-2.6*(j-5),6*ease(5*t-.95*j),yellow)
  badge('うみの そこ',1027,230,t*1.9,cream,38)
  pathD('M1007 266L1027 304L1047 266Z',cream)
  badge('せきたん',292,507,t-1.5)
 }
}
function freighter(x,y,s,t){
 save(x,y,s,.014*sin(t*2))
 pathD('M-243 -75H264L199 -3H-198Z',navy)
 pathD('M-216 -30H220L203 -1H-197Z',coral)
 box(-174,-170,88,91,cream,3,navy,5)
 box(-153,-215,32,42,coral,3,navy,5)
 box(-182,-170,104,16,navy,4)
 for(let k=0;k<3;k++)box(-164+k*24,-141,13,17,steel)
 for(let j=0;j<2;j++){
  let x=j*121-61
  box(x,-125,106,45,j?yellow:'#db803d',2,navy,5)
  for(let k=0;k<6;k++)line([x+12+15*k,-115,x+12+15*k,-90],'#9b582b',3)
 }
 end()
}
function site19(i,t){
 if(i===0){
  sky(t);water(t,292);hashima(665,300,.71)
  swell(t,304,'#278ca9');swell(t+.51,342,'#237793')
  pathD('M0 370L316 374L368 295H953L998 383L1280 372V620H0Z','#b08052')
  pathD('M0 436L388 412L866 402L1280 456V621H0Z','#68513f')
  for(let j=0;j<39;j++)oval(rand(j)*W,407+rand(j+76)*143,13+8*rand(j),5,'#4c403473')
  for(let j=0;j<4;j++)coal(399+j*141,480,.85,cos(j)*.29)
  for(let j=0;j<13;j++){
   let v=(.34*t+rand(j))%1
   box(65+(j%2)*1001+119*rand(j*8)+12*sin(j+5*v),312+46*v,57,3,'#d3e9ea95',2)
  }
  badge('？',985,389+5*sin(t*3),1.8*t,yellow,56)
 }else if(i===1){
  sky(t)
  water(t,356)
  hashima(637,379,.92+.024*t)
  swell(t,383,'#3797b0')
  for(let j=0;j<39;j++)box(rand(j)*W+10*sin(t+j),399+165*rand(j+1),64,4,'#7fd4d3',2)
  swell(t+2,494,'#277ba4')
  badge('ぐんかんじま',643,455,(t-1.42)*1.6)
  birds(t)
 }else if(i===2||i===3){
  shaft(t,i===3)
 }else if(i===4){
  box(0,0,W,H,grad(0,548,'#143a50','#315772','#253849'))
  for(let j=0;j<16;j++){
   save(532,309,1,j*PI/8)
   pathD('M-85 -85L-26 -393L26 -393L85 -85Z','#fff4ba0c')
   end()
  }
  let p=ease((t-1)/2)
  dot(410,326,197,grad(105,443,'#fff5c8','#dbbf73'))
  coal(409,325,1.71,.082*sin(t*2))
  for(let j=0;j<6;j++)spark(324+212*cos(j*PI/3),294+159*sin(j*PI/3),13,t,cream)
  if(p>0){
   save(922,309,p)
   pathD('M-124 103Q-173 17 -72 -92Q-51 -41 -39 -60Q35 -155 -1 -211Q112 -148 106 -41Q146 -53 143 -89Q219 40 120 117Q0 179 -124 103Z','#f36735')
   save(7,50,.87+.076*sin(6*t))
   pathD('M-76 94Q-126 58 -43 -48Q-31 -12 -16 -14Q41 -70 22 -122Q156 -7 90 79Q5 130 -76 94Z',yellow)
   end();end()
  }
  badge('せきたん',407,118,(t-.24)*1.9)
 }else{
  sky(t,true)
  ridge(333,48,'#678274',4)
  box(0,363,W,77,'#918076')
  for(let j=0;j<3;j++){
   let x=130+j*94
   box(x,154+35*j,56,214,steel)
   for(let k=0;k<4;k++)box(x,162+35*j+32*k,56,12,'#ca6d43')
  }
  pathD('M0 427V293L114 248V293L230 248V293L349 248V293L461 248V428Z','#b65b36',navy,5)
  for(let j=0;j<11;j++)box(j*42+9,312,23,56,cream,2,navy,4)
  save(732,396)
  for(let a of [-1,1]){
   line([a*126,0,a*42,-286],steel,19)
   line([a*82,-107,-a*67,-202],steel,8)
  }
  box(-179,-283,558,36,yellow,3,steel,6)
  for(let j=0;j<12;j++)line([-173+j*45,-281,-149+j*45,-249,-129+j*45,-281],steel,4)
  line([283,-249,283,-202],steel,6)
  pathD('M283 -209C257 -192 280 -168 299 -192',null,steel,8)
  end()
  water(t,405)
  freighter(743+t*54,448+6*cos(t*2),.94,t)
  swell(t,474,'#1e87a3')
  badge('てつ',222,117,t*1.4)
  badge('ふね',1080,202,(t-.94)*1.6)
 }
}
return {site7,site19}
}
