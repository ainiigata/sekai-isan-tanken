/* Original illustrated animation. Coordinates are in the 1280 × 720 stage. */
const { createCanvas, GlobalFonts, Path2D } = require('@napi-rs/canvas')
const fs=require('node:fs'), path=require('node:path'), {spawn}=require('node:child_process'), {once}=require('node:events')
const data = require('./scenes.json')
const packs = ['nature','temples','history','industry','giza','mont','reef','wonders','palaces','wild','venice','expedition','voyage','horizon']
const cartoons = {}
fs.mkdirSync(path.join(__dirname,'../study'),{recursive:true})
process.chdir(path.resolve(__dirname,'..'))
const font=process.env.JP_FONT||'/System/Library/Fonts/ヒラギノ丸ゴ ProN W4.ttc'
if (!GlobalFonts.registerFromPath(font,'Maru')) throw Error('Set JP_FONT to an installed Japanese font file.')
const W=1280,H=720,FPS=24,PI=Math.PI, {sin,cos,abs,max,min}=Math
const stage=createCanvas(W,H), c=stage.getContext('2d')
const navy='#153453', cream='#FFF9E9', yellow='#ffda53', pink='#FFB5BD', coral='#ef6644', ink='#302f43', forest='#205753'
const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x))
const pop=x=>1+2.7*(clamp(x)-1)**3+1.7*(clamp(x)-1)**2
const rand=i=>(Math.sin(i*492.98+132)*57893.8%1+1)%1
function save(x=0,y=0,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
const end=()=>c.restore()
function paint(fill,stroke,l=3){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}}
function box(x,y,w,h,f,r=0,st,l){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,st,l)}
function oval(x,y,w,h,f,st,l,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,PI*2);paint(f,st,l)}
function dot(x,y,w,f,st,l){oval(x,y,w,w,f,st,l)}
function pathD(d,f,st,l=3){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(st){c.lineWidth=l;c.strokeStyle=st;c.stroke(p)}return p}
function line(p,color,w=3){c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);paint(null,color,w)}
function grad(y,h,...a){const g=c.createLinearGradient(0,y,0,y+h);a.forEach((col,i)=>g.addColorStop(i/(a.length-1),col));return g}
function text(s,x,y,size,color=navy,w=1160,thick=.042){
 c.textAlign='center';c.textBaseline='middle';c.font=size+'px Maru'
 let a=min(1,w/c.measureText(s).width)
 save(x,y,a,0,a);c.lineWidth=size*thick;c.strokeStyle=c.fillStyle=color
 if(thick)c.strokeText(s,0,0);c.fillText(s,0,0);end()
}
function spark(x,y,r,t,col=yellow){
 const u=r*(.78+.22*cos(5*t+x));save(x,y,u/22)
 pathD('M0 -27Q2 -3 20 0Q2 3 0 27Q-3 3 -20 0Q-2 -3 0 -27',col);end()
}
function badge(s,x,y,p,fill=yellow,size=44){
 if(p<=0)return;save(x,y,pop(p));let w=s.length*size+50,h=size+35
 box(-w/2,-h/2+6,w,h,'#1b364f40',h/2)
 box(-w/2,-h/2,w,h,fill,h/2,cream,5)
 text(s,0,-1,size);end()
}
function caption(name,i,t){
 let {place,captions}=data[name]
 save(name==="site64"&&(i===2||i===3)?1020:32,27)
 let w=place.length*27+78
 box(0,0,w,54,'#173753ef',27)
 dot(29,24,12,yellow);pathD('M18 28L29 43L40 28Z',yellow);dot(29,24,5,navy)
 text(place,w/2+14,26,27,cream);end()
 pathD('M0 558 Q250 544 640 558T1280 555V720H0Z',cream)
 if(!i) {
  let w=captions[i][0].length*61
  pathD('M'+(640-w/2)+' 669q380 7 '+w+' -4',null,yellow,20)
  text(captions[i][0],640,634,66,navy,1100,.056)
  if(name!=='site7'){spark(85,635,21,t,coral);spark(1195,635,21,t,coral)}
 }else{
  captions[i][0].split('\n').forEach((s,k)=>text(s,640,602+k*62,49,navy,1200,.044))
 }
}
function sky(t,warm=false){
 box(0,0,W,605,warm?grad(0,500,'#65bfda','#ffdda1','#fff5cc'):grad(0,510,'#54c4eb','#a5e8ff','#fdf5ca'))
 let x=1008+4*t,y=138-3*t
 dot(x,y,82,'#fff0a55a');dot(x,y,67,'#fff1b3a3');dot(x,y,55,'#ffe271')
 for(let i=0;i<11;i++) {
  let p=i*2*PI/11+.04*t
  line([x+cos(p)*94,y+sin(p)*94,x+cos(p)*107,y+sin(p)*107],'#fff6c3',6)
 }
 for(let i=0;i<7;i++){
  let x=(i*257+12*t+8*(i%3)*t)%1660-220,y=138+130*rand(i)
  save(x,y,.55+.46*rand(i+1));pathD('M-134 15Q-136 -18 -80 -14C-67 -55 -34 -52 -18 -47C15 -121 99 -80 92 -19Q159 -26 151 15Q93 28 -134 15','#fffdf0de');end()
 }
}
function ridge(y,h,col,n){
 c.beginPath();c.moveTo(-10,590)
 for(let x=-10;x<=1290;x+=8)c.lineTo(x,y+h*(sin(x*.011+n)*.65+cos(x*.018-n*.11)*.21+sin(x*.0063+n))*.65+3*rand(x+n))
 c.lineTo(1290,610);paint(col)
}
function pine(x,y,h,a='#27765f',b='#469463'){
 save(x,y,h/100)
 box(-4,-38,8,38,'#574740')
 pathD('M0 -105Q-8 -78 -24 -67L-14 -67Q-20 -54 -31 -46L-20 -47Q-29 -31 -38 -24Q0 -11 38 -24Q25 -37 21 -47L31 -46Q18 -60 14 -67L24 -67Q9 -81 0 -105Z',a)
 pathD('M0 -105Q-8 -78 -24 -67L-14 -67Q-20 -54 -31 -46L-20 -47Q-29 -31 -38 -24L-2 -30L-7 -36L6 -40L-4 -54L5 -56L-3 -70L4 -70Z',b);end()
}
function thicket(x,y,s,n){
 for(let a=0;a<2;a++) for(let i=0;i<17;i++){
  let h=15+rand(i+n+5)*45
  dot(x+(i-8)*24*s,y+(a*25-47*rand(i+n))*s,h*s,['#409168','#226a55'][a])
 }
}
function blossom(x,y,s,n){
 save(x,y,s,n)
 for(let i=0;i<5;i++){
  c.rotate(2*PI/5)
  pathD('M0 0Q-15 -20 -5 -25L0 -22L5 -25Q18 -21 0 0',n%2?pink:'#ffdfdb')
 }
 dot(0,0,5,'#fff6a5');end()
}
function blossoms(t){
 for(let k=0;k<2;k++){
  save(k*W,0,k?-1:1,0,1)
  pathD('M-20 125Q50 50 180 69Q210 61 268 25Q227 72 175 80Q46 94 -20 182Z','#6d4654')
  for(let i=0;i<68;i++)blossom(260*rand(i*3+k),40+94*rand(i+3)-i%9*5,rand(i)*.88+.45,i)
  end()
 }
 for(let i=0;i<19;i++){
  let x=rand(i+11)*W+sin(t+3*i)*36,y=(rand(i)*670+t*(42+rand(i)*54))%670-75
  oval(x,y,9,5,i%2?pink:'#ffd6d8',null,0,t*1.75+i)
 }
}
function birds(t){
 for(let j=0;j<3;j++) {
  let a=-9+sin(t*4+j)*10
  save(740+t*52-j*57,102+j%2*24-11*sin(t+j),1-j*.13)
  pathD('M-22 '+a+'Q-8 -10 0 4Q6 -10 22 '+a,null,navy,4);end()
 }
}
function water(t,y,col='#279fbd'){
 box(0,y,W,650-y,grad(y,150,'#79e2dc',col))
 for(let i=0;i<87;i++){
  let x=rand(i)*W+14*sin(t+rand(i)*30)
  box(x,y+rand(i*7)*188,14+rand(i+54)*58,4,'#ffffff85',3)
 }
}
function fuji(x,y,s,brown=false){
 save(x,y,s)
 const p=pathD('M-590 315C-317 257 -179 143 -62 2L-22 -3L-2 4L27 -4L43 2L62 0C203 153 305 246 591 315Z',brown?grad(0,350,'#d47b63','#5f7088'):grad(0,330,'#4f6eb3','#377cac','#2c819a'))
 c.clip(p)
 pathD('M10 0Q83 86 155 141L115 126L301 260L250 254L443 339L670 334L670 -9L2 -17',brown?'#b35d4d':'#294f96')
 for(let j=0;j<16;j++){
  let a=rand(j)*620-310
  line([.15*a,48,a,240+60*rand(j+13)],'#ffffff2e',7+rand(j)*12)
 }
 if(!brown){
  pathD('M-220 -15L220 -15L230 150L148 110L171 155L97 94L111 134L61 89L51 157L29 104L15 114L-20 74L-41 121L-47 88L-114 163L-104 115L-186 152L-214 116Z','#fffcef')
  pathD('M39 1L242 144L172 121L163 133L93 76L105 112L67 78L33 61L58 70L11 2Z','#d0e4f0')
 }
 end()
}
function gate(x,y,s,t){
 save(x,y,s)
 for(const a of [-1,1]){
  save(101*a,0,1,-.04*a)
  box(-15,-301,30,301,'#c83926');box(-15,-302,19,301,'#f2542f')
  box(-21,-31,42,31,navy,4);end()
 }
 box(-145,-238,290,16,'#d23f2e'); box(-11,-284,22,50,'#cc3926')
 pathD('M-170 -306Q0 -280 170 -306L153 -277Q0 -255 -153 -277Z','#ea4b2b')
 pathD('M-182 -319Q0 -289 182 -319L175 -302Q0 -272 -175 -302Z',navy)
 box(-15,-275,30,42,navy,4,yellow,4)
 pathD('M-96 -222Q0 -175 96 -222',null,'#b78343',7)
 for(let k=-2;k<=2;k++){
  save(k*35,-198-3.2*k*k,1,.16*sin(t*2+k))
  pathD('M-5 -1L5 0L8 12L13 12L17 28L6 27L4 17L-1 17Z',cream);end()
 }
 end()
}
function lake(t){
 sky(t);ridge(348,64,'#68b0bf',2);fuji(635,123,1)
 ridge(404,45,'#358477',5);ridge(430,34,'#206559',6)
 water(t,451)
 for(let k=0;k<2;k++){
  thicket(k*W,527,1.2,k)
  for(let j=0;j<6;j++)pine(k?W-j*48:j*48,500+28*rand(j),180-j*20)
 }
 birds(t)
}
function print(x,y,s,r,j){
 save(x,y,s,r)
 box(-175,-139,370,299,'#0f3e6530',4)
 box(-185,-149,370,299,cream,4)
 box(-169,-133,338,266,['#7ad8ed','#fdba8a','#9cb3cb'][j])
 c.clip();dot([-83,106,-100][j],-68,32,['#ff683f','#fff0ba','#fffbea'][j])
 fuji(0,-75,.51,j===1)
 if(j===0){
  pathD('M-190 9Q-145 -42 -101 47T-24 55Q42 7 93 71Q142 101 183 57V152H-191Z','#327298',cream,9)
  pathD('M-200 51Q-128 -3 -96 73T-21 87Q20 41 75 99Q145 112 180 93V157H-200Z','#244669',cream,5)
 }else if(j===1){
  for(let i=0;i<18;i++)pine(i*21-179,145,70+30*rand(i),navy,forest)
 }else {
  box(-169,77,348,110,'#5e8686');gate(93,138,.58,0)
  for(let i=0;i<22;i++)dot(-161+rand(i)*310,82-i*10,3,cream)
 }
 end()
}
function filmFuji(i,t){
 if(i===0){lake(t);blossoms(t)}
 if(i===1){
  sky(t,true);ridge(364,78,'#7aaeb6',1);fuji(640,264,.65)
  ridge(441,49,'#456f75',2);ridge(501,34,'#175658',3)
  for(let j=0;j<11;j++)for(let k=0;k<2;k++)pine(k?W-38*j:38*j,540+24*rand(j),433-26*j-98*rand(j),forest,'#307962')
  gate(640,590,1.51+.015*t,t);birds(t)
  for(let j=0;j<18;j++)spark(70+rand(j)*1100,418+rand(j*4)*125-t*24,7+rand(j)*7,t)
 }
 if(i===2){
  sky(t);ridge(462,56,'#619fab',1);fuji(652,107,1.47,true)
  c.setLineDash([6,19]);c.lineDashOffset=-t*15
  let trail='M289 519Q370 456 545 437L484 395L636 344L565 304L679 250L615 217L692 165L651 113'
  pathD(trail,null,'#ffffffa0',8);c.setLineDash([])
  let a=[289,519,401,460,545,437,484,395,636,344,565,304,679,250,615,217,692,165,651,113]
  const z=9*ease((t-.19)/3.8);let j=min(8,Math.floor(z)),u=z-j
  let x=a[j*2]*(1-u)+a[j*2+2]*u,y=a[j*2+1]*(1-u)+a[j*2+3]*u
  line([...a.slice(0,j*2+2),x,y],yellow,9)
  dot(x,y,20,coral,cream,6)
  ridge(551,16,forest,6);gate(247,566,.49,t);birds(t)
  badge('てっぺん',872,101,(t-3.45)*2)
 }
 if(i===3){
  box(0,0,W,600,'#efd49e')
  for(let j=0;j<16;j++)line([0,j*44,W,j*44],'#e8c891',4)
  for(let j=0;j<3;j++){
   let p=pop((t-j*.66)/.85)
   print(239+j*401,279+30*cos(j*3)+(1-p)*480,1.026,(j-1)*.09,j)
  }
  badge('いろんな ふじさん',638,493,2*(t-2.4))
 }
 if(i===4){
  sky(t);water(t,349)
  save(655-65*t,431+8*sin(2*t),.89,.05*sin(t*2))
  pathD('M-182 -60H175L124 4H-120Z','#894e34',navy,5)
  line([-152,-38,152,-38],yellow,6);line([0,-55,0,-291],navy,9)
  pathD('M8 -274Q137 -216 138 -80H10Z',cream,navy,5)
  pathD('M-10 -261L-123 -80H-10Z','#f5ae52',navy,5)
  pathD('M0 -298L68 -282L0 -264Z',coral)
  for(let j=-4;j<5;j++)dot(j*29,-22,6,cream);end()
  for(let j=0;j<3;j++){
   let p=clamp((t-j*.55)/3.9)
   print(-160+1630*p,199-68*sin(PI*p)+22*j,.48,.12*sin(t*4+j),j)
  }
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(-10,600)
   for(let x=0;x<=W;x+=6)c.lineTo(x,444+j*46+10*sin(t*1.95+x*.024+j*4))
   c.lineTo(W,600);paint(['#44c3cb','#209db7','#267da9'][j],cream,4)
  }
 }
 if(i===5){
  lake(t)
  gate(267,546,.89,t)
  print(1019,398,.87,.1+.02*sin(t*2),0)
  badge('おいのり',254,173,t*2);badge('え',1023,177,(t-.88)*2)
  for(let j=0;j<4;j++)spark(504+j*91,354+23*sin(j*4),18,t)
 }
}
function keep(x,y,s,n=5){
 save(x,y,s)
 const stone=pathD('M-206 0L-238 122H238L206 0Z','#657280',navy,4)
 save();c.clip(stone)
 for(let k=0;k<4;k++)for(let j=0;j<9;j++)box(-263+j*64-k%2*31,1+k*34,61,31,['#91a1a1','#87999e','#a8ada8','#879192'][Math.floor(4*rand(k*9+j))],8)
 end()
 let full=n===5
 for(let k=0;k<n;k++){
  let w=196-k*(full?24:41),y=-78*k
  save(0,y)
  box(-w,-78,2*w,80,cream,0,navy,3)
  box(-w,-75,2*w,37,'#c5dfe7')
  box(w*.56,-75,w*.44,75,'#daedf0')
  for(let j=-w+32;j<w-10;j+=45) {
    box(j-11,-43,22,31,navy,2)
    for(let a=-6;a<8;a+=6)line([j+a,-43,j+a,-12],cream,2)
  }
  line([-w,-3,w,-3],navy,4)
  let b=w+35
  let p=pathD('M-'+b+' -82 Q-'+(w*.76)+' -70 -'+(w*.58)+' -132 H'+w*.58+' Q'+w*.76+' -70 '+b+' -82Q'+w*.88+' -42 0 -54Q-'+w*.88+' -42 -'+b+' -82Z','#364e65',navy,4)
  save();c.clip(p)
  for(let j=-b;j<b;j+=13)line([j,-52,j*.47,-143],'#87a0ab',3)
  end()
  pathD('M-'+b+' -78 Q0 -44 '+b+' -78',null,cream,6)
  if(k===n-1||k===1||k===0||k===3&&full){
   let positions=k===1&&full?[-90,90]:[0]
   for(let off of positions){
    save(off,0,k===n-1?1:.88)
    pathD('M-91 -54L0 -130L91 -54Z',cream)
    pathD('M-100 -56Q-75 -55 0 -129Q75 -55 100 -56',null,navy,16)
    pathD('M-93 -55Q-59 -64 0 -121Q59 -64 93 -55',null,cream,7)
    for(let j=-1;j<2;j++)line([j*11,-74,j*11,-86+abs(j)*4],navy,5)
    end()
   }
  }
  if(k===n-1){
   line([-65,-131,65,-131],navy,10)
   for(let j of [-1,1]){
    save(64*j,-137,j,0,1);pathD('M-13 8Q20 4 9 -21Q29 -17 24 -31Q37 1 19 12L-15 12Z',navy);end()
   }
  }
  end()
 }
 end()
}
function castle(t,cx=640,s=1){
 sky(t);ridge(421,69,'#549393',2);ridge(462,66,'#346f66',4)
 save(cx,495,s)
 keep(293,1,.61,3);keep(-272,15,.68,3)
 keep(0,-2,.84)
 end()
 for(let j=0;j<6;j++)thicket(j*262,563+28*sin(j*4),1.06,j)
 blossoms(t)
}
function egret(x,y,s,t){
 let h=-93+42*sin(4*t)
 save(x,y,s,.027*sin(t*4))
 pathD('M-41 8L-171 18M-41 9L-160 32',null,navy,5)
 pathD('M-50 0Q-52 '+h+' 37 '+(h-33)+'L23 -24L41 0Z','#dcebf1',navy,3)
 pathD('M-120 -14Q-71 -8 -32 -23Q0 -40 45 -31Q82 -25 62 -65Q44 -107 115 -102L106 -81Q70 -87 91 -53Q133 11 38 24Q-41 32 -120 -14Z',cream,navy,3)
 pathD('M-36 9Q-152 '+(h+32)+' -183 '+(h-69)+'Q-174 '+(h-76)+' -148 '+(h-50)+'Q-155 '+(h-86)+' -111 '+(h-52)+'Q-110 '+(h-79)+' -68 '+(h-47)+'Q-69 '+(h-65)+' -34 '+(h-40)+'Q15 '+(h-22)+' 20 -14',cream,navy,3)
 oval(113,-94,24,16,cream);pathD('M127 -99L190 -92L127 -86Z','#f9a037',navy,3)
 dot(118,-97,6,navy);dot(120,-99,2,cream);end()
}
function wall(amount){
 box(0,0,W,590,'#c6966b')
 for(let j=0;j<170;j++){
  let x=W*rand(j),y=550*rand(j*13)
  line([x,y,x+rand(j+21)*18,y-6],'#a87a58',3)
 }
 for(let j=0;j<4;j++){
  box(206+j*312,-10,83,620,'#8c5035')
  for(let k=0;k<5;k++)line([213+k*16+j*312,0,221+k*16+j*312,567],'#ac6440',4)
 }
 save();box(-40,-5,amount,600,'#fffbef',30);c.clip()
 for(let j=0;j<12;j++)pathD('M20 '+j*53+'q106 -57 236 -16T579 '+j*53+'T1000 '+j*53+'T1512 '+j*53,null,'#eee6d660',10)
 end()
 for(let j of [0,1]){
  save(j?1232:52,220,j?-1:1,0,1)
  box(-32,-104,217,270,navy,8,'#deeaf0',13)
  for(let a=0;a<6;a++)box(-15+34*a,-110,15,283,cream)
  end()
 }
}
function trowel(x,y){
 save(x,y,.96,-.24)
 pathD('M-127 -84H39L157 0L39 84H-127Z','#556e80',navy,6)
 pathD('M-120 -76H34L144 0H-120Z','#99b9c0')
 line([-94,-56,21,-56],cream,7);box(-51,-23,39,46,'#243d55',5)
 box(-90,-25,176,38,'#d98b41',14,'#773d23',5);line([-70,-11,62,-11],'#ffc56b',6)
 end()
}
function filmHimeji(i,t){
 if(i===0){castle(t,640,.97+.009*t);birds(t)}
 if(i===1){
  castle(t,805,.91)
  egret(169+66*t,253+18*sin(t*1.3),1.04,t)
  badge('しらさぎ',169+66*t,361+18*sin(t*1.3),(t-.3)*2)
 }
 if(i===2){
  castle(t)
  save(640,328)
  let v=1.86*ease((t-.42)/2.6)
  pathD('M88 56L222 170',null,navy,37)
  pathD('M88 56L216 164',null,yellow,24)
  dot(0,0,118+v*365,'#dcebeb',navy,16);c.clip()
  save(-640,-328)
  wall(1520)
  box(0,0,W,120,'#b2ced7')
  for(let j=0;j<5;j++)line([308,j*104+145,986,j*104+145],'#d9cbb950',6)
  badge('なにを ぬってる？',640,298,(t-2.35)*2)
  end();end()
 }
 if(i===3){
  let p=ease((t-.21)/3.16),x=123+1233*p
  wall(x+40)
  trowel(x,291+140*sin(t*5.4))
  badge('しっくい',636,290,(t-2.51)*2,yellow,63)
 }
 if(i===4){
  wall(1520)
  save(645,277,.89+.042*sin(t*3))
  pathD('M0 -207Q88 -151 175 -153V-5Q169 145 0 206Q-169 145 -175 -5V-153Q-88 -151 0 -207Z','#4fa8c1',navy,8)
  pathD('M0 -177Q82 -130 150 -129V-5Q143 118 0 180Q-143 118 -150 -5V-129Q-82 -130 0 -177Z',null,cream,8)
  pathD('M-70 0L-23 51L76 -51',null,yellow,30)
  end()
  for(let side of [-1,1]){
   const d=300+168*abs(sin(t*1.4))
   save(644+side*d,300,.8,.11*sin(t*5),.78+.13*cos(t*6))
   pathD('M0 104Q-132 69 -88 -58Q-53 -27 -43 -73Q-17 -112 -31 -153Q50 -107 39 -41Q65 -51 73 -93Q153 75 0 104Z','#f56638',cream,8)
   pathD('M0 100Q-85 58 0 -61Q87 49 0 100Z',yellow);end()
   for(let j=0;j<3;j++)spark(633+side*205,160+105*j,17,t)
  }
 }
 if(i===5){
  sky(t)
  box(0,154,W,226,'#50647a'); box(0,321,W,243,cream)
  for(let j=0;j<11;j++)box(14+j*127,435,67,106,navy,3)
  for(let j=-2;j<=9;j++){
   let x=149*j,y=390-(j-4)**2*2
   save(x,y)
   pathD('M-93 0L-36 -243H78L93 0Z','#61778d',navy,4)
   pathD('M-54 0L-22 -243L22 -243L54 0Z',cream,navy,4)
   pathD('M-32 0L-9 -239H11L32 0Z','#3d536a')
   oval(0,0,54,35,cream,navy,4)
   oval(0,1,38,27,'#455d73',navy,4);dot(0,1,11,'#7995a3')
   end()
  }
  badge('しっくい',640,92,(t-2)*2)
  let y=252+9*sin(t*5)
  if(t>2.26){
   save(571,y,pop((t-2.26)*2))
   pathD('M-17 -72H17V-29H38L0 16L-38 -29H-17Z',coral,cream,5);end()
   for(let j=2;j<8;j++)spark(j*149-18,292+12*sin(j),15,t)
  }
 }
}
function fern(x,y,s,r=0){
 save(x,y,s,r)
 pathD('M0 0Q-6 -92 49 -143',null,'#5f993a',5)
 for(let j=0;j<7;j++) for(let a of [-1,1]){
  let w=27-j*1.6
  oval(j*j*.9+13*a,-31-j*15,w,7.3,a===1?'#99c841':'#74b143',null,0,-a*.54)
 }
 end()
}
function cedar(x,y,s){
 save(x,y,s)
 const trunk=pathD('M-238 0Q-82 -46 -102 -278Q-127 -345 -204 -375L-212 -398Q-129 -390 -80 -361L-64 -490L8 -534L41 -416Q53 -428 80 -447L106 -434L63 -391Q55 -345 86 -292Q121 -308 182 -351Q185 -307 107 -252Q75 -49 241 6Z','#915639','#533e2d',7)
 save();c.clip(trunk)
 for(let j=0;j<32;j++) {
  let i=rand(j)*254-127,a=i<0?-1:1
  pathD('M'+(i*1.86)+' 5 Q'+(i+a*12)+' -48 '+(i+sin(j)*9)+' -162T'+(i*.65)+' -425',null,['#6c392b','#c07b42','#a86034','#b17043'][j%4],3+9*rand(j+48))
 }
 for(let j=0;j<7;j++) {
  let x=rand(j+45)*117-70,y=-72-j*44
  oval(x,y,11,30,'#a86034','#773c29',4,.2);oval(x,y,6,19,'#6a3f2b',null,0,.2)
 }
 end()
 for(let j=0;j<4;j++) {
  let a=j%2===0?-1:1
  thicket(a*(151-j*22),-339-j*46,.65,j)
 }
 thicket(-5,-537,.79,51)
 for(let j=0;j<24;j++){
  let q=rand(j*5)*391-193
  dot(q,-25+rand(j)*21,rand(j*3)*28+11,j%2?'#8aae3a':'#669337')
 }
 end()
}
function woods(t){
 box(0,0,1280,604,grad(0,570,'#248281','#c3df9f','#53985b'))
 for(let j=0;j<3;j++){
  for(let k=0;k<11;k++){
   let x=k*154+rand(j+k)*58-151
   let h=24+rand(j*k+51)*49
   line([x,527,x+rand(j*3+k)*121-62,-35],['#608f71','#54805d','#37725e'][j],h)
  }
  ridge(501+j*25,67-j*16,['#649659','#558454','#266753'][j],j)
 }
 for(let j=0;j<5;j++)thicket(j*315,98+68*cos(j*2),1,j)
 for(let j=0;j<7;j++) {
  save(402+rand(j)*677,0,1,.43)
  box(0,-140,rand(j)*94,820,'#fff7bc1c');end()
 }
 for(let j=0;j<4;j++) {
  thicket(j%2?0:1280,502+j*11,1,j)
  fern(j%2?42:1240,566,1.4,j%2?.44:-.62)
 }
 for(let j=0;j<14;j++){
  let x=rand(j+32)*W+21*sin(t+j),y=142+rand(j*9)*433-t*14
  dot(x,y,9,'#fff6c020');dot(x,y,4,'#fff4a9')
 }
}
function rings(x,y,s,t){
 save(x,y,s)
 dot(0,0,231,'#8b5031','#623520',9)
 for(let j=0;j<68;j++){
  let a=j/68*2*PI
  line([213*cos(a),213*sin(a),(220+19*rand(j))*cos(a),(220+19*rand(j))*sin(a)],'#734128',7)
 }
 dot(0,0,215,'#ffd796')
 for(let j=0;j<28;j++){
  if(t<j*.115)break
  save();c.globalAlpha=clamp((t-j*.115)*6)
  let r=9+j*7.36
  c.beginPath()
  for(let k=0;k<134;k++){
   let a=k*2*PI/132,r2=r*(1+.017*cos(3*a)+.008*sin(5*a+j*.26)+.005*cos(9*a+j*.11))
   c.lineTo(r2*cos(a),r2*sin(a))
  }
  paint(null,j%5===0?'#ab5328':'#cf8240',j%5===0?4:2.7);end()
 }
 end()
}
function filmYaku(i,t){
 if(i===0||i===5){
  woods(t)
  cedar(639,549,.83+.009*t)
  for(let j=0;j<7;j++)fern(389+76*j,572,.46+rand(j)*.18,1.2*sin(j+1.5)+.07*sin(t*2+j))
  if(i===0){
   badge('？',971,249+11*cos(2*t),1.65*t,yellow,76)
   badge('？',315,297+14*sin(t*2),2*(t-.7),cream,56)
  }else{
   badge('1000ねん いじょう！',640,212,1.9*(t-1.14),yellow,55)
   badge('やくすぎ',640,350,(t-2.88)*2,cream,52)
   for(let j=0;j<8;j++)spark(301+rand(j)*708,328+132*sin(j*6.1+3),19,t)
  }
 }
 if(i===1){
  sky(t);ridge(311,158,'#5f8c94',6);ridge(375,108,'#468575',7)
  ridge(438,83,'#235f55',3)
  for(let j=0;j<4;j++) {
   let x=286*j+164+t*5
   oval(x,95,204,49,'#6889a4');dot(x,48,83,'#6889a4');dot(x+78,57,69,'#6889a4')
  }
  for(let j=0;j<85;j++) {
   let y=121+(rand(j)*459+t*396)%459,x=(rand(j+7)*1380)-y*.135
   line([x,y,x-4,y+20],'#d4f7ffb0',4)
  }
  for(let j=0;j<19;j++)pine(j*73,544+rand(j)*34,97+152*rand(j+9),forest,'#29755a')
  ridge(517,15,'#498551',7)
  for(let j=0;j<13;j++) {
   let a=(t*1.6+rand(j))%1
   oval(rand(j+1)*W,511+32*rand(j),a*42,a*9,null,'#a5dfcb',2)
  }
 }
 if(i===2){
  woods(t)
  box(0,379,W,220,'#966443')
  for(let j=0;j<84;j++){
   let x=rand(j)*W,y=401+rand(j*5)*157
   oval(x,y,rand(j)*30+6,5+rand(j*7)*9,j%2?'#b17450':'#81573d',null,0,rand(j)-.5)
  }
  box(0,367,W,15,'#91b741')
  let s=.34+ease(t/4.6)*.66
  save(652,378,s)
  for(let j=0;j<9;j++){
   let x=(j-4)*47
   pathD('M0 -5Q'+(x*.32)+' 72 '+x+' 101L'+(x+14)+' 126',null,'#ffdd9e',6)
   line([x,101,x+23,111],'#ffdd9e',4)
  }
  end()
  pine(652,378,s*312,'#155e50','#70a83c')
  badge('ゆっくり…',979,204,(t-2.3)*2)
 }
 if(i===3){
  woods(t)
  rings(641,295,1,t)
  badge('わっか',1019,206,(t-2.2)*2)
  if(t>2.36){
   save(862,283,pop((t-2.36)*2))
   pathD('M-52 23L-1 -28L9 -10L82 -46L95 -21L21 16L32 34Z',yellow,cream,5);end()
  }
 }
 if(i===4){
  woods(t)
  cedar(387,653,1.29)
  line([429,343,867,191],cream,7);dot(429,343,44,null,cream,7)
  dot(863,296,224,'#efbc73',cream,12)
  save(863,296);dot(0,0,217,'#e0a95d');c.clip()
  for(let k=-4;k<=4;k++)pathD('M'+k*55+' -225q-63 147 0 265t0 264',null,'#b47736',24)
  for(let j=0;j<7;j++) {
   let a=PI*j/3
   save(j===6?0:141*cos(a),j===6?5:133*sin(a)+8*sin(t*2+j),pop((t-j*.28)*2)*(j===6?1.35:.82))
   pathD('M0 -66Q37 -18 35 9A35 35 0 1 1 -35 9Q-37 -18 0 -66Z','#f5a115',cream,5)
   oval(-13,5,9,16,'#ffeeb1',null,0,.23);end()
  }
  end()
  badge('あぶら',469,176,(t-.94)*2)
 }
}
const palette = {c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water}
for (const pack of packs) {
 const captions = path.join(__dirname, pack+'.json')
 if(!fs.existsSync(captions)) continue
 const set = require(captions)
 if (!Object.keys(set).some(name=>process.argv.includes(name)) && !process.argv.includes('all') && !process.argv.includes(pack)) continue
 const draw = require('./'+pack+'.cjs')(palette)
 for (const [name,film] of Object.entries(set)) {
   data[name]={...film,pack}
   cartoons[name]=draw[name]
 }
}
/* Scene dispatch, paper texture and video output. */
const grain=createCanvas(W,H), gctx=grain.getContext('2d'), map=gctx.createImageData(W,H)
for(let i=0;i<map.data.length;i+=4) {
 const a=Math.round(rand(i)*4)
 map.data[i]=map.data[i+1]=map.data[i+2]=(i%8===0?0:255)
 map.data[i+3]=a
}
gctx.putImageData(map,0,0)
function render(name,f){
 let t=f/FPS,i=Math.floor(t/5);t%=5
 c.lineCap=c.lineJoin='round'
 save()
 if(name.startsWith('site')) {
   if (!cartoons[name]) throw Error('Missing '+name)
   cartoons[name](i,t)
 }
 if(name==='fuji') filmFuji(i,t)
 if(name==='himeji') filmHimeji(i,t)
 if(name==='yakushima') filmYaku(i,t)
 end()
 if(!process.argv.includes('--gallery'))caption(name,i,t)
 if(!name.startsWith('site')) c.drawImage(grain,0,0)
 let w=i>0&&t<.25?1-ease(t*4):i<5&&t>4.75?ease((t-4.75)*4):0
 if(w>0){
  const x=t>4?(W+768)*(1-w)-384:(W+768)*w-384
  if(t>4)box(x,0,2000,H,cream)
  else box(x-2000,0,2000,H,cream)
  dot(x,H/2,384,cream)
 }
}
async function output(name){
 if (process.argv.includes('--gallery')) {
   const art=createCanvas(1100,470);
   render(name,60);
   art.getContext('2d').drawImage(stage,0,0,1280,547,0,0,1100,470)
   fs.writeFileSync('../images/'+name.slice(4)+'.webp',art.toBuffer('image/webp',89))
   return
 }
 if(process.argv.includes('--preview') || process.argv.includes('--poster')){
  const poster = createCanvas(800,450)
  render(name, 2*FPS+12)
  poster.getContext('2d').drawImage(stage,0,0,800,450)
  fs.writeFileSync(name+'.webp',poster.toBuffer('image/webp',85))
  if(process.argv.includes('--poster'))return
  const sheet=createCanvas(960,810),p=sheet.getContext('2d')
  for(let j=0;j<6;j++){
   render(name,j*5*FPS+100);p.drawImage(stage,j%2*480,Math.floor(j/2)*270,480,270)
  }
  fs.writeFileSync('study/'+name+'.jpg',sheet.toBuffer('image/jpeg',88));return
 }
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1280x720','-framerate',String(FPS),'-i','pipe:0','-i','study/'+name+'.wav','-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','3','-preset','veryfast','-crf','22','-g','48','-af','loudnorm=I=-17:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','112k','-movflags','+faststart','-metadata','title='+data[name].captions[0][0],'-metadata','comment=VOICEVOX Nemo (https://voicevox.hiroshiba.jp/nemo/)',name+'.mp4'],{stdio:['pipe','inherit','inherit']})
 let done=once(ff,'exit')
 for(let f=0;f<30*FPS;f++){
  render(name,f)
  if(!ff.stdin.write(stage.data()))await once(ff.stdin,'drain')
 }
 ff.stdin.end();const [code]=await done
 if(code!==0)throw Error('FFmpeg '+code)
 console.log(name,'OK')
}
async function main(){for(const name of Object.keys(data)) if(process.argv.includes(name)||process.argv.includes('all') || (data[name].pack && process.argv.includes(data[name].pack)))await output(name)}
main().catch(e=>{console.error(e);process.exitCode=1})
