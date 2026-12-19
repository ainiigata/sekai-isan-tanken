// Expedition 4. Vector diagrams and animated scenes for the 100-site edition.
// The artwork is independent of the real, credited study photographs.
module.exports = p => {
 const {c,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,birds}=p
 const chalk='#fffdf0',sand='#ffd28e',clay='#bf6740',wood='#795034',brick='#a34034',cream2='#f6e0b6',
  pineGreen='#125750',leaf='#5c9a50',lime='#98c961',teal='#209da7',blue='#20729e',ice='#c8effb',stone='#756d75',ink='#243c52',plum='#564469'
 const scenes={}
 const N=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
 function at(x,y,s,fn,r=0,sy=s){save(x,y,s,r,sy);fn();end()}
 function polygon(a,col,st,w){c.beginPath();N(a.length/2,i=>c.lineTo(a[2*i],a[2*i+1]));c.closePath();paint(col,st,w)}
 const tri=(x,y,w,h,f)=>polygon([x-w,y,x,y-h,x+w,y],f)
 function arrow(x,y,r=0,s=1,col=yellow){
  at(x,y,s,()=>polygon([-47,-9,7,-9,7,-23,42,0,7,23,7,9,-47,9],col,navy,4),r)
 }
 function focus(x,y,rad,t){
  dot(x,y,rad+6*sin(4*t),null,navy,12);dot(x,y,rad+6*sin(4*t),null,yellow,6)
  spark(x+rad*.7,y-rad*.66,28,t)
 }
 function water(t,y,d=570,col='#44c8d2',dark='#1984aa'){
  box(-14,y,1310,d-y,grad(y,d-y,col,dark))
  N(38,k=>{let x=(rand(k)*1360+31*t)%1370-70
   box(x,y+rand(k+5)*(d-y),23+rand(k+8)*69,3,'#cff8ff88',3)})
 }
 function hill(y=410){ridge(y-100,87,'#69a887',9);ridge(y-45,51,leaf,3);ridge(y,39,lime,4)}
 function ground(y,col=sand){box(-20,y,1320,610-y,col);N(29,k=>oval(1280*rand(k),y+rand(k+11)*(558-y),6+rand(k)*21,4,'#65453629'))}
 function peak(x,y,w,h,snow=true,b='#666472'){
  at(x,y,w,()=>{polygon([-1,0,-.5,-.63,-.35,-.61,-.12,-.92,0,-.83,.11,-1,.58,-.49,.7,-.47,1,0],b)
   polygon([-.15,0,-.12,-.92,0,-.83,.11,-1,.58,-.49,.7,-.47,1,0],'#27385069')
   polygon([-.5,-.63,-.35,-.61,-.12,-.92,0,-.83,.11,-1,.42,-.66,.24,-.69,.3,-.53,0,-.66,-.13,-.44,-.18,-.7,-.35,-.53],snow?chalk:'#b2a9a3')
  },0,h)
 }
 function tree(x,y,s,t=0){
  at(x,y,s,()=>{line([0,0,0,-116,39,-167],wood,18);line([0,-74,-40,-137],wood,12)
   N(7,k=>dot(55*sin(2*k)+4*cos(t+k),-143+38*cos(2*k),50,k%3?forest:leaf))})
 }
 function jungle(t){
  hill(392);N(10,k=>tree(145*k,436,.78+rand(k)*.52,t));ground(410,'#a3c854')
  thicket(0,518,1.3,2);thicket(1244,528,1.5,8)
 }
 function boat(x,y,s,t,sail=true){
  at(x,y+4*sin(t*3),s,()=>{
   if(sail){line([0,-3,0,-181],wood,9);polygon([-10,-173,-93,-38,-10,-38],chalk);polygon([7,-145,76,-36,7,-36],yellow)}
   pathD('M-125 -27L115 -27L84 12H-88Z',brick,wood,4);line([-125,-22,110,-22],sand,6)
   line([-70,17,60,17],ice,6)
  },.04*sin(t*2))
 }
 function arch(x,base,w,h,color){
  box(x-w/2,base-h+w/2,w,h-w/2,color)
  dot(x,base-h+w/2,w/2,color)
 }
 function windowRow(x,y,n,dx,h,col=navy){N(n,k=>{box(x+k*dx-14,y-4,28,h+9,cream2);box(x+k*dx-10,y,20,h,col);line([x+k*dx,y,x+k*dx,y+h],cream2,3)})}
 function building(x,y,w,h,col,roof=brick,floors=2){
  box(x-w/2,y-h,w,h,col)
  N(floors,i=>windowRow(x-w/2+31,y-h+14+i*h/floors,Math.floor(w/50),50,min(h/floors-26,50)))
  polygon([x-w/2-10,y-h,x-w/2+24,y-h-56,x+w/2-26,y-h-56,x+w/2+10,y-h],roof)
  box(x-w/2-10,y-h-3,w+20,8,cream)
 }
 function masonry(x,y,w,h,sz=25,f1='#e39262',f2='#ba5734'){
  box(x,y,w,h,f2);N(Math.ceil(h/sz),i=>{for(let z=x-(i%2)*sz;z<x+w;z+=sz*2){
   const left=max(x,z),right=min(x+w,z+sz*2)
   box(left+1,y+i*sz+1,right-left-2,min(sz-2,h-i*sz),f1,3)}})
 }
 function palm(x,y,s,t){
  at(x,y,s,()=>{line([0,0,-16,-76,0,-179],wood,23)
   N(8,k=>{let a=k/8*2*PI
    at(0,-179,1,()=>pathD('M0 0Q54 -55 134 18Q49 2 0 10Z',k%2?leaf:forest),a+.04*sin(t))})
   N(9,k=>oval(26*sin(k),-160+rand(k)*32,7,12,clay))})
 }
 function cascade(x,y,w,h,t){
  box(x,y,w,h,grad(y,h,ice,'#7adcea',chalk))
  N(14,k=>{let v=((rand(k)*2+t*1.6)%1)**2;box(x+w*rand(k+4),y+(h-44)*v,5,39,cream,3)})
  N(9,k=>dot(x+k*w/8,y+h,19+7*sin(k+4*t),ice))
 }
 function shimmer(x,y,s,t){N(7,k=>spark(x+(rand(k)-.5)*s,y+(rand(k+14)-.5)*s*.65,8+rand(k+9)*13,t+k))}
 function shell(x,y,w,h,boatColor=stone){oval(x,y,w,h,boatColor);oval(x-w*.25,y-h*.3,w*.55,h*.42,'#ffffff2d')}
 function flower(x,y,s,t){
  at(x,y,s,()=>{line([1,0,-15,-70,0,-122],forest,10)
   for(let v of [-1,1])oval(v*37,-26,68,21,leaf,null,0,-.64*v)
   N(5,k=>{let a=k*2*PI/5;oval(36*sin(a),-126-36*cos(a),28,46,k%2?pink:'#e481bd',cream,3,a)})
   dot(0,-126,22,yellow);oval(0,-103,19,16,coral)
  },.04*sin(t*2))
 }
 scenes[71]=(i,t)=>{
  hill(352);pathD('M-20 389 Q320 253 660 338T1310 340',null,blue,38)
  ground(396,'#b0d570')
  let q=ease((t-.7)/2.5), open=i===3?q:i===4?1:i===5?1-q:0
  const k=i===4?1-.79*q:i===5?.21+.79*q:1
  at(578+(i===4?230*q:0),428,k,()=>{
   oval(0,4,299,45,'#21362939')
   N(14,j=>{let x=-249+38*j;line([x,0,x,-157,x*.15,-246],wood,9)
    if(j<12)line([x,0,x+75,-157,x+75,0,x,-157],clay,7)})
   if(i!==4&&(i!==3||open<.85)){at(0,-open*590,1,()=>{
    box(-263,-161,526,161,chalk,12);polygon([-277,-154,-35,-250,35,-250,277,-154],cream2)
    box(-267,-159,534,12,blue);box(-264,-48,528,13,coral)
    box(-50,-142,100,142,brick);box(-36,-128,72,128,wood);box(-55,-249,110,13,coral)
   })}
  },0,i===4?1-.5*q:1)
  N(5,j=>{const x=69+227*j+(i===2?t*42:0);at(x,480+26*sin(j),.65+rand(j)*.34,()=>{
   for(let v of [-1,1])line([v*27,0,v*31+8*sin(8*t+v),36],navy,9)
   N(7,n=>dot(37*cos(n),18*sin(n),27,cream));dot(55,5+12*sin(t*2+j),21,ink);dot(62,12*sin(t*2+j),4,cream)
  })});if(i===3)badge('ゲル',558,390,t)
 }
 scenes[72]=(i,t)=>{
  peak(636,493,642,431,false)
  ridge(431,52,forest,5)
  if(i===0||i===1){N(12,k=>tree(k*122,538,.6+rand(k)*.77,t));birds(t)}
  if(i===2)N(24,k=>pine(55*k,503,80+85*rand(k)))
  if(i>=3){ground(416,stone);N(7,k=>shell(220*k,420+67*cos(k),150,84,'#736a66'))
   if(i>3){flower(633,454,i===4?.37:1.72*pop(t*.87),t);if(i===4)focus(631,419,77,t);else shimmer(640,242,380,t)}}
  else if(i===2)arrow(855,352-140*ease(t/3),-PI/2)
 }
 scenes[73]=(i,t)=>{
  jungle(t);if(i===0||i===1){pathD('M95 567Q760 446 512 385H608Q849 463 580 571Z',cream2)
   N(6,k=>flower(78+205*k,528,.36+.43*rand(k),t));birds(t);return}
  box(470,-8,350,571,wood);N(9,k=>box(487+36*k,0,9,560,'#a06c43',3))
  line([752,127,527,279,527,315],clay,24);line([752,127,527,279,527,315],cream,9)
  box(418,391,205,111,plum,50);oval(520,394,103,18,ink)
  N(2,k=>{let q=((t+k*.5)*1.2%1);oval(527,312+q*q*86,10,14,cream)})
  if(i===5){at(920,346,1,()=>{dot(0,0,121,navy);dot(0,0,72,stone);dot(0,0,46,cream2)
    N(14,k=>line([cos(k*.449)*96,sin(k*.449)*96,cos(k*.449+.08)*119,sin(k*.449+.08)*119],stone,8))},t)}
 }
 scenes[74]=(i,t)=>{
  ridge(278,64,forest,7);N(8,k=>tree(k*178,382,.91,t))
  ground(372,'#987355')
  N(4,k=>{const x=128+339*k;line([x,446,x-30,211,x+14,-22],wood,46)
   N(6,j=>line([x-12,285,x-101+j*39,393,x-149+j*58,481],wood,15))})
  N(33,k=>{const x=20+38*k;line([x,482+39*cos(k),x+13,393-53*rand(k)],'#573c30',12)})
  if(i>=2){
   // Show the buried root and three emerging tips as one connected plant.
   line([464,392,503,455,568,470,687,454,733,469],wood,26)
   N(3,k=>{
    const x=554+69*k
    polygon([x-11,458,x-9,367,x,322-9*cos(k*3),x+9,369,x+11,458],sand,wood,5)
   })
  }
  water(t,i<2?306:i===2?306+186*ease(t/3.4):492+6*sin(t*2),562,'#77cfc4','#3e9cad')
  if(i===3){
   badge('ねっこ',622,142,t,cream,40)
   N(3,k=>arrow(554+69*k,258-24*ease((t%1.4)/1.4),-PI/2,.68))
  }else if(i>=4){
   badge(i===4?'どろの 中':'さんそ',622,143,t,cream,40)
   if(i===4)focus(623,434,65,t)
   else N(3,k=>{const y=217+58*(t%1);arrow(554+69*k,y,PI/2,.65,ice)})
  }else if(i<2)boat(t*111+131,492,.74,t,false)
 }
 scenes[75]=(i,t)=>{
  ground(360,'#c48a57');masonry(0,245,1280,126)
  N(4,k=>masonry(39+k*343,155+45*sin(k),171,210))
  if(i<2){N(5,k=>masonry(36+k*282,371,185,154));birds(t);return}
  masonry(0,377,1280,197,32,'#d99960','#ad654a')
  box(0,411,1280,105,wood);water(t,435,513)
  if(i===2||i===3){
   // Cutaway of the outlet coming from the house to the street drain.
   line([82,272,306,272,306,466],wood,67)
   line([82,272,306,272,306,466],teal,46)
   N(4,k=>{const z=(t*136+k*103)%417
    if(z<222)arrow(82+z,272,0,.44,cream)
    else arrow(306,272+z-222,PI/2,.44,cream)})
   badge(i===2?'家から':'みぞへ',496,289,t,cream,37)
  }
  N(4,k=>arrow((k*340+t*144)%1340,477,0,.72))
  if(i>=4)N(9,k=>box(k*150,402-(i===4?235*(1-ease(t/3)):0),143,39,cream2,5,wood,4))
  if(i===5)at(189+t*154,398,1,()=>{
   const w=26*sin(8*t)
   line([-6,-67,-w,-4],ink,15);line([6,-67,w,-4],navy,15)
   box(-23,-141,46,83,teal,15,ink,4)
   line([0,-122,14,-104,10-w,-76],ink,13)
   dot(0,-164,27,sand,ink,4);dot(13,-167,4,ink)
   pathD('M-28 -158Q-35 -202 8 -192Q29 -190 28 -174L-7 -175L-20 -154Z',ink)
  })
 }
 scenes[76]=(i,t)=>{
  ground(425);ridge(366,31,'#ce975f',6)
  if(i<=1){N(8,k=>{let x=110+150*k;box(x-24,144,48,323,cream2);box(x-41,125,82,44,clay);box(x-50,451,100,34,wood,7)
    for(let v of [-1,1]){dot(x+v*26,120,18,wood);line([x+v*33,101,x+v*42,78],wood,9)}});birds(t)}
  else {
   // A close-up of carved figures in relief on the staircase wall.
   N(11,k=>box(k*121,111-k*10,121,458,cream2,3,wood,4))
   box(0,132,1280,354,'#ad8052',0,wood,8)
   line([0,149,1280,149],cream2,9);line([0,468,1280,468],cream2,9)
   if(i===2)badge('石の かべ',640,73,t,cream,37)
   const relief=(d)=>pathD(d,cream2,wood,6)
   function envoy(x,bowl){
    at(x,458,1,()=>{
     line([-24,-52,-28,-7,-11,-7,15,-54,29,-7,48,-7],wood,17)
     line([-24,-52,-28,-7,-11,-7,15,-54,29,-7,48,-7],cream2,10)
     relief('M-34 -171L-26 -210H22L29 -163L38 -46H-42Z')
     line([-22,-144,-30,-62,25,-62],wood,4)
     dot(0,-239,35,cream2,wood,6);dot(15,-241,4,wood)
     box(-39,-287,77,38,sand,8,wood,6)
     line([-15,-184,31,-143,80,-161],wood,25);line([-15,-184,31,-143,80,-161],cream2,14)
     if(bowl){relief('M39 -195Q80 -136 121 -195Z');line([39,-195,121,-195],sand,5)}
    })
   }
   function beast(x,camel){
    at(x,454,1.15,()=>{
     for(const s of [-1,1])for(const dx of [-12,12]){
      const a=s*54+dx;line([a,-82,a+dx,-4],wood,18);line([a,-82,a+dx,-4],cream2,9)
     }
     line([-85,-111,-111,-99,-113,-48],wood,12)
     relief(camel
      ?'M-96 -100Q-97 -131 -72 -146Q-53 -246 -12 -152Q29 -251 56 -145Q85 -130 95 -182Q109 -233 150 -203L171 -187L159 -168L128 -172Q102 -66 67 -64L-59 -64Q-92 -70 -96 -100Z'
      :'M-97 -107Q-79 -154 -11 -137L45 -134Q78 -178 104 -183L108 -209L119 -183L156 -149L143 -127L111 -144L92 -95Q63 -57 -48 -63Q-95 -63 -97 -107Z')
     dot(camel?137:119,camel?-191:-164,5,wood)
     line([camel?150:144,camel?-174:-130,218,-133],wood,4)
    })
   }
   envoy(105,true);beast(350,false);envoy(589,false);beast(888,true);envoy(1127,false)
   if(i===3){focus(186,274,63,t);if(t>2)badge('ウマ',369,71,t-2)}
   if(i===4){focus(875,255,97,t);badge('こぶが 2つ',847,73,t-1.25,cream,39)}
   if(i===5)N(4,k=>spark([188,352,837,926][k],255,31,t+k))
  }
 }
 scenes[77]=(i,t)=>{
  hill(345);ground(353,leaf);line([-29,365,321,378,634,451,1212,484,1322,547],teal,64)
  if(i!==2)line([1311,284,991,312,634,451],blue,53)
  if(i>1){
   const a=(t*.36)%1
   arrow(345+212*a,384+49*a,.23,.82)
   if(i>2)arrow(969-253*a,321+99*a,2.77,.82)
   if(i>=4)arrow(704+410*a,455+24*a,.057,.82)
  }
  at(613,346,i===0||i===5?.87:.65,()=>{
   box(-183,-124,366,124,cream2);tri(0,-119,205,71,brick);box(-67,-229,134,129,sand)
   tri(0,-223,94,85,clay);arch(0,1,54,87,wood);N(3,k=>arch(-38+k*38,-135,17,71,navy))
   line([0,-303,0,-337],wood,6);line([-15,-325,15,-325],wood,6)
  });birds(t)
 }
 scenes[78]=(i,t)=>{
  ridge(336,127,'#d68e5b',4);ground(378)
  polygon([53,540,360,178,867,159,1197,524],'#b46640')
  masonry(343,125,526,58,17,sand,wood)
  if(i>1){
   polygon([-10,281,113,265,265,318,142,493,-10,562],clay)
   if(i<5)N(49,k=>line([rand(k)*440,50+(rand(k+9)*243+t*316)%285,rand(k)*440-5,70+(rand(k+9)*243+t*316)%285],blue,5))
   box(507,331,319,156,wood,47)
   const fill=i===2?0:i===3?.24*ease(t/3):i===4?.24+.76*ease(t/3):1
   const y=474-103*fill
   if(i<5){
    line([0,262,120,284,321,327,558,382],wood,33)
    line([0,262,120,284,321,327,558,382],teal,19)
    line([553,382,553,max(384,y)],teal,18)
    N(4,k=>arrow(84+k*131,277+k*29,.21,.57))
   }
   if(fill)box(521,y,290,476-y,teal,13)
   if(i>3)badge('水',680,270,t)
   if(i===5){
    // A water jar follows a path uphill rather than water flowing uphill.
    line([513,426,335,339,470,176],cream2,14)
    let f=ease((t-.4)/3.6)*2
    const x=f<1?513-178*f:335+135*(f-1),v=f<1?426-87*f:339-163*(f-1)
    at(x,v-25,1,()=>{
     oval(0,0,27,32,cream2,wood,5)
     box(-13,-39,26,18,cream2,2,wood,4)
     oval(0,-38,18,6,teal,wood,4);line([-22,5,22,5],teal,8)
    })
   }}
  else birds(t)
 }
 scenes[79]=(i,t)=>{
  ridge(322,99,'#df9f4d',3);ground(336)
  if(i===2||i===3){
   // Side view of the same channel below the ground and at the surface.
   polygon([-10,72,156,121,326,217,614,244,834,331,1300,387,1300,594,-10,594],wood)
   polygon([-10,72,156,121,326,217,614,244,834,331,1300,387,1300,421,834,360,614,277,326,247,-10,115],clay)
   line([5,203,121,212,402,303,827,350,1290,407],ink,64)
   line([5,203,121,212,402,303,827,350,1290,407],teal,48)
   for(let k=0;k<5;k++){
    const x=149+(k*217+113*t)%1085
    const y=x<402?212+(x-121)*91/281:303+(x-402)*.114
    arrow(x,y,x<402?.313:.113,.6,cream)
   }
   palm(958,337,.56,t);palm(1084,349,.84,t);palm(1210,367,.63,t)
   if(i===2)badge('山から',449,127,t,cream,38)
   if(i===3){badge('土の 下',425,432,t,cream,39);badge('地上の みぞ',1006,480,t-1.65,yellow,36)}
   return
  }
  N(9,k=>palm(k*159,406,.69+.48*rand(k),t))
  pathD('M578 335H672L1012 580H230Z',wood)
  pathD('M600 335H653L933 580H317Z',teal)
  N(3,k=>{let f=(t*.45+k/3)%1;arrow(622,352+191*f,PI/2,.3+f*.34)})
  if(i>=4)for(const x of [167,1107]){
   const d=x<622?-1:1
   line([622+d*134,478,x,515],wood,40)
   line([622+d*134,478,x,515],teal,27)
   const q=(t*.5)%1
   arrow(622+d*(155+q*257),480+q*30,d>0?.115:PI-.115,.54,cream)
  }
  for(const x of [167,1107])palm(x,515,1.36,t)
  if(i===5)badge("ファラジ",630,180,t)
 }
 scenes[80]=(i,t)=>{
  hill(340)
  pathD('M585 387L621 242L525 168L550 168L676 231L711 387Z',cream2)
  N(6,k=>building(93+183*k+(k>=3?139:0),354,164,75+20*cos(k),k%2?cream:sand,k%2?coral:blue,1))
  box(0,354,1280,39,cream2);line([0,393,1280,393],stone,9)
  palm(1120,366,.92,t);birds(t)
  water(t,397);boat(142+197*t,499,.92,t)
  if(i===4)arrow(645,333-95*ease(t/3),-PI/2,.8)
 }

 scenes[81]=(i,t)=>{
  N(5,k=>peak(317*k,465,316,299+132*rand(k)))
  const flow=i===4?ease((t-.3)/2.6):1
  N(3,k=>{
   const x=225+k*428,z=640+(k-1)*(418-239*flow)
   polygon([x-64,170,x+60,170,z+88,392,z+88,585,z-90,585,z-90,392],ice)
   line([x,170,z,398,z,583],'#f7ffff',58)
   for(const sign of [-1,1]){
    line([x+60*sign,170,z+89*sign,392,z+89*sign,581],ink,8)
    N(14,n=>{const q=((n+rand(n)*.31+t*.74)%14)/14
     const xx=x+(z-x)*min(1,q*1.8)+sign*(61+28*min(1,q*1.8))
     dot(xx,170+382*q,5+rand(n)*7,stone)})
   }
   if(i===2||i===4)arrow(z,424+54*sin(t*2),PI/2)
  })
  if(i<2)birds(t)
  if(i===3)focus(548,442,73,t)
  if(i===5)for(const v of [-1,1])badge(v===1?'2':'1',640+v*90,431,t-1-v*.4)
 }
 scenes[82]=(i,t)=>{
  ridge(226,49,blue,12)
  const rocky=i===2||i===3
  if(rocky){box(0,215,1280,385,stone)
   const w=i===2?288:397
   pathD('M'+(640-w)+' 199Q612 851 '+(640+w)+' 199Z',i===2?ice:'#483f43')
   if(i===2)arrow(640,305+73*sin(t),PI/2)
  }else water(t,i===4?479-243*ease(t/3.8):237)
  polygon([-31,0,190,72,261,42,370,173,446,249,221,437,-17,490],pineGreen)
  polygon([1296,18,1050,52,946,112,858,231,1044,488,1312,560],stone)
  polygon([1296,18,1050,52,946,112,858,231,1110,116,1312,128],leaf)
  if(i===5||i===0)N(7,k=>cascade(984+37*k,110+23*cos(k),k%2?12:27,260+16*k-23*cos(k),t+k))
  if(!rocky)boat(426+t*59,486-i%2*29,.9,t)
 }
 function palace(x,y,w,col=sand){
  building(x,y,w,161,col,'#425771',2)
  for(const off of [-.44,.44]){box(x+off*w-48,y-223,96,225,col);tri(x+off*w,y-222,60,115,forest)
   dot(x+off*w,y-338,8,yellow);windowRow(x+off*w,y-201,1,46,57)}
  arch(x,y,87,103,wood);tri(x,y-158,110,88,col);dot(x,y-191,18,cream,navy,4)
 }
 scenes[83]=(i,t)=>{
  hill(322);water(t,288);pathD('M0 552L0 281L501 314L688 423L359 562Z',lime)
  palace(319,371,492,cream2)
  if(i===2||i===3){badge('スウェーデン',861,179,t,cream,36)
   arrow(672,311,PI/2,.68);arrow(672,381,-PI/2,.68)}
  boat(1102-85*t,464,.78,t)
  if(i>=4)N(4,k=>{let u=ease((t-.48*k)/2);if(t>k*.48){let x=954-u*489,y=432-204*sin(u*PI)
    dot(x,y,40,yellow,wood,4);spark(x,y,20,t,clay)}})
 }
 scenes[84]=(i,t)=>{
  if(i<2){water(t,172);N(4,k=>{let x=174+323*k,y=335+57*sin(2*k)
   oval(x,y,211,73,leaf);masonry(x-137,y-72,274,93,19,stone,wood)
   arch(x,y+21,42,73,ink);pine(x+81,y-71,79)})
   boat(130+89*t,478,.62,t);return}
  ground(206,'#9b8f79');box(163,221,948,303,wood);masonry(143,204,87,349);masonry(1063,204,87,349)
  for(let k of [-1,1])box(618+k*91,412,55,109,stone)
  let q=i===5?1:i===4?ease(t/3):0
  if(q<1){save();c.beginPath();c.rect(227,211,842,315);c.clip();water(t,268+253*q,523);end()}
  boat(643,260+min(142,260*q),1.04,t)
  if(i===3)box(1074-91*ease(t/2),212,75,313,ink,6)
  if(i===5){arrow(376+24*sin(t*3),407);arrow(907-24*sin(t*3),407,PI)}
 }
 scenes[85]=(i,t)=>{
  if(i<=1){hill();palace(635,425,882);water(t,438);birds(t);return}
  box(0,0,1280,570,grad(0,564,'#292451','#958ab0'))
  if(i<4){N(3,k=>{N(15,j=>dot(97*j+7*sin(k+t*4),378+k*58+24*sin(4*t+j),72,[blue,teal,ice][k]))})
   if(i===3&&sin(t*6)>.1)polygon([628,0,517,179,625,158,574,330,759,94,656,112,721,0],yellow)
  }else{
   N(3,j=>at(350+295*j,295,1,()=>{
    dot(0,0,127,wood,sand,11);N(10,k=>{c.rotate(PI/5);box(-18,-150,36,68,clay,6);box(-10,-107,20,106,cream2,6)})
    dot(0,0,34,sand);if(j===2){line([0,0,92,-42],ink,19);dot(93,-42,26,coral)}
   },t*(j===1?-1:1.0)))
  }
  for(let x of [0,1280])N(4,k=>oval(x+(x?-1:1)*43*k,201,69,363,k%2?brick:'#aa2442'))
  N(12,k=>oval(k*112,24,94,83,brick));box(0,506,1280,69,clay)
 }
 function pelican(x,y,s,t){at(x,y,s,()=>{
  oval(0,0,93,47,chalk);oval(-27,-5,57,35,cream2)
  line([47,3,18,-78,59,-109],chalk,29);dot(59,-116,32,cream);dot(68,-124,7,ink)
  pathD('M59 -111L194 -97Q141 -45 59 -88Z',sand,clay,4)
 },.035*cos(t*2))}
 scenes[86]=(i,t)=>{
  if(i<=3){box(0,0,1280,563,'#b5d478');box(1088,0,220,564,teal)
   line([0,263,219,319,445,271],blue,68)
   N(3,k=>{let y=106+k*174;if(i===1&&k!==1)return
    line([445,271,649,y+31,916,y-26,1098,y],blue,43)
    if(i===2&&t>k*.6)badge(String(k+1),792,y,t-k*.6)
    if(i===3)N(7,j=>line([610+64*j,y,638+64*j,y+81,711+64*j,y+159],teal,12))
   });arrow(90+212*t,268+34*sin(t*3))
  }else{ridge(260,63,leaf,7);water(t,326)
   N(124,k=>{let x=k*11,h=95+97*rand(k);line([x,357,x+11*sin(2*t+k),357-h],forest,5)})
   pelican(602,442,1.17,t);if(i===5)N(2,k=>pelican(371-92*k,467,.44,t+k))}
 }
 function crystal(x,y,s,col=ice){at(x,y,s,()=>{
   polygon([-44,-26,0,-51,44,-26,44,26,0,51,-44,26],col,cream,4)
   polygon([-44,-26,0,0,0,51,-44,26],'#5ba3b9');polygon([0,0,44,-26,44,26,0,51],'#90d3df')
 })}
 scenes[87]=(i,t)=>{
  box(0,0,1280,566,grad(0,540,ink,'#695351'))
  N(7,k=>{arch(94+184*k,521,175,327,stone);arch(94+184*k,521,132,306,plum)})
  if(i===1||i===2||i===5){N(8,k=>crystal(152+146*k,361+41*sin(k),.92+rand(k)))
   crystal(623,283,3.29);shimmer(637,235,339,t)
  }else{line([640,0,640,260],sand,8)
   N(3,k=>{let y=143+k*72;oval(640,y,104+k*99,30,sand)
    N(7,j=>{let x=640+(j-3)*(31+k*33);line([x,y,x,y+78],chalk,3)
     crystal(x,y+71,.53);spark(x,y+81,22,t+j)})})
   if(i===3)badge('ちか 101 m',640,462,t,cream,35)}
 }
 function lion(x,y,s){
  at(x,y,s,()=>{box(-115,0,230,32,stone,6)
   oval(0,-43,79,53,cream2);N(11,k=>dot(60*cos(k*.571),-124+55*sin(k*.571),21,stone))
   dot(0,-125,57,sand);for(let v of [-1,1]){dot(v*19,-140,7,ink);oval(36*v,-13,24,18,cream)}
   oval(0,-107,32,22,cream);tri(0,-120,15,-14,wood)})
 }
 scenes[88]=(i,t)=>{
  ridge(281,70,leaf,7);water(t,304)
  if(i<3){N(7,k=>building(90+k*181,318,169,96,cream2,brick,1))
   for(let x of [280,996]){box(x-51,142,102,315,stone);arch(x,365,61,175,ink)}
   pathD('M-8 370Q166 348 280 150Q640 535 996 150Q1123 318 1300 371',null,ink,16)
   N(22,k=>{let q=k/22;line([280+716*q,150+770*q*(1-q),280+716*q,382],ink,5)})
   box(0,363,1280,44,stone);boat(220+80*t,494,.4,t);birds(t)
  }else{polygon([41,551,455,175,825,175,1234,551],cream2)
   for(let j of [0,1,2,3]){let x=[234,1046,437,843][j],y=j<2?467:243
    if(i===3&&j>=2)continue
    lion(x,y,j<2?1.06:.62)
    if(t>j%2*.68)badge(String(i===5?j+1:j%2+1),x,y+44,t-j%2*.68,yellow,30)}
  }
 }
 scenes[89]=(i,t)=>{
  hill(254);N(18,k=>pine(k*81,245,111+rand(k)*120))
  const q=i===3?ease(t/3):1
  if(i===2||i===3){water(t,178);N(13,k=>dot(301+k*56,469-19*cos(k),66,leaf))
   N(75,k=>{let v=rand(k)*201,x=308+41*(k%15),y=441-42*Math.floor(k/15)
    dot(x,441-(i===3?(441-y)*q:v*(1-ease(t/4))),i===3?14+16*q:12,cream2)})
  }else{N(3,k=>{let y=211+108*k;box(415*k,y-15,435,368,forest)
    box(415*k,y,402,123,'#52cebc');N(8,j=>box(426*k+rand(j)*352,y+23+rand(j+11)*65,47,5,'#acffeb'))
    if(k<2&&(i!==4||t>2))cascade(343+k*417,y,101,123,t+k)})
  }
 }
 scenes[90]=(i,t)=>{
  ground(375,stone)
  N(8,k=>{let x=80+k*160,h=177+77*rand(k)
   building(x,388,159,h,k%2?sand:cream2,k%2?plum:blue,3)
   dot(x,338-h,18,yellow);tri(x,337-h,26,51,plum)})
  if(i>=3||i===0){
   polygon([256,372,1035,372,1260,561,45,561],forest)
   N(5,r=>N(24,j=>{let v=24*r+j;if(i===3&&t<v/32)return
    let x=639+(j-11.5)*(32+r*3.5);oval(x,389+35*r,17+r*2,17,(j+r)%4===0?yellow:sin(j*.84+r*PI*.5)>0?coral:cream)}))
   if(i===4)flower(638,510,1.7*pop(t),t)
   shimmer(639,430,366,t)
  }else birds(t)
 }

 scenes[91]=(i,t)=>{
  ground(376,'#f2bd6c')
  if(i===2||i===3){
   N(9,k=>oval(646,300,528-33*k,218-14*k,k%2?cream2:clay,wood,2))
   oval(646,300,255,99,'#f4aa55');if(i===2)focus(643,295,92,t)
   if(i===3)N(18,k=>{let a=k*PI/9;if(t>k*.11)dot(646+403*cos(a),300+165*sin(a),16,navy)})
  }else{
   N(3,k=>{let y=486-127*k;box(90,y-126,1100,130,k===0?'#b97446':clay)
    N(10,j=>{arch(145+110*j,y,98,111,sand);arch(145+110*j,y,74,98,wood)
     if(i===5&&k===0&&t>.24*j){c.beginPath();c.arc(145+j*110,y-61,42,PI,PI*2);paint(null,yellow,10)}})
    box(77,y-131,1126,15,cream2)})
   if(i===4)focus(585,423,76,t);if(i===5)badge('アーチ',634,275,t)
   if(i<2)birds(t)
  }
 }
 scenes[92]=(i,t)=>{
  peak(201,485,404,308,false);peak(994,505,469,323,false);peak(626,473,480,391)
  ridge(427,46,leaf,6);if(i<3)N(17,k=>tree(84*k,489,.37+rand(k)*.28,t))
  if(i===2||i===0)at(337+95*t,412,1,()=>{
   for(let v of [-1,1])for(let w of [-1,1])line([79*v+18*w,31,79*v+18*w+19*sin(5*t+v*w),99],w===1?stone:ink,31)
   oval(0,-13,129,87,stone);dot(100,-43,75,stone)
   pathD('M157 -53Q173 80 212 31',null,stone,25)
   oval(61,-35,55,67,'#908895',ink,4);dot(141,-48,7,ink)
  })
  if(i>=3)arrow(896,379-183*ease(t/3),-PI/2)
  if(i===4)N(52,j=>dot(508+482*rand(j),(67*t+284*rand(j+2))%271,5,chalk))
  if(i===5){focus(645,181,105,t);shimmer(640,177,213,t)}
 }
 function gorilla(x,y,s,t,sleep){
  at(x,y,s,()=>{
   oval(0,-93,128,133,ink);oval(0,-71,90,85,stone)
   for(let v of [-1,1])oval(v*105,-95,40,114,ink,null,0,v*-.29)
   dot(-74,-217,22,ink);dot(74,-217,22,ink);oval(0,-215,87,97,ink)
   oval(0,-211,69,44,stone);oval(0,-177,55,40,'#928985')
   for(let v of [-1,1]){dot(v*11,-193,5,ink)
    if(sleep)line([v*37,-216,v*23,-216],ink,5)
    else {dot(v*30,-216,10,ink);dot(v*30-3,-219,3,cream)}}
   line([-15,-168,0,-165,15,-168],ink,5)
  },sin(t*1.4)*.04)
 }
 scenes[93]=(i,t)=>{
  if(i===5){
   box(-10,-10,1300,590,grad(0,370,'#172856','#637698'))
   dot(1060,96,48,cream)
   N(18,j=>spark(90+1100*rand(j),34+86*rand(j+32),6+5*rand(j+8),t+j,cream))
  }
  jungle(t);if(i===1){birds(t);return}
  if(i===5)box(-10,-10,1300,590,'#112d6263')
  gorilla(681,458,1.18,t,i===5)
  if(i===5||i===0)gorilla(563,466,.61,t+1,i===5)
  if(i!==2)N(23,k=>{if(i===3&&k>t*6)return;let a=k*2*PI/23
   oval(641+232*cos(a),472+39*sin(a),85,27,k%3?forest:leaf,wood,2,a*.5)})
  if(i===5)N(3,j=>text('z',810+35*j,212-29*j+11*sin(t*2+j),28+j*11,cream))
 }
 scenes[94]=(i,t)=>{
  if(i===2){water(t,122);N(18,k=>shell(k*83,491+23*sin(k),91,67));return}
  ridge(273,79,leaf,2)
  for(let j=0;j<2;j++)N(17,k=>{
   let x=k*83+11*j,h=(j?139:301)+118*rand(k+j)-(i===3?201*(1-ease(t/3)):0)
   tri(x,579,83,h,j?stone:'#898795')
   polygon([x,579-h,x+83,579,x+16,579],j?'#4f5360':'#62626b')
  })
  if(i===3)N(76,k=>{let y=(389*t+550*rand(k+19))%498;line([rand(k)*1280,y,rand(k)*1280-5,y+34],ice,5)})
  if(i===5){
   // Three continuous jumps between the actual tips of the rock pinnacles.
   const tips=[3,6,9,11],phase=3*clamp((t-.15)/4.6),k=min(2,Math.floor(phase)),q=phase-k
   const a=tips[k],b=tips[k+1],height=j=>278-118*rand(j)
   at(83*(a+(b-a)*q)+26,height(a)*(1-q)+height(b)*q-38-224*q*(1-q),.62,()=>{
    pathD('M-15 16Q-162 72 -180 6T-206 -46',null,cream,25)
    line([-74,-89,-3,-42,83,-121],chalk,23);line([-80,63,0,-4,91,58],chalk,24)
    oval(0,-24,47,71,cream);dot(17,-110,54,cream);dot(19,-104,40,ink)
    for(let v of [-1,1])dot(20+16*v,-110,7,yellow)
   })}
 }
 scenes[95]=(i,t)=>{
  ridge(163,38,forest,24);water(t,177,247)
  box(0,233,1280,330,wood)
  N(10,k=>cascade(12+124*k,220,117,267,t+k))
  if(i!==2)N(32,k=>{let f=(rand(k)+t*.48)%1;dot(138+rand(99+k)*1077+22*sin(t+k),477-258*f,55+51*f,'#ffffff83')})
  if(i===5){['#ea5841','#ffa146',yellow,'#95d76b','#4cadd4','#9671c3'].forEach((color,k)=>{
   c.beginPath();c.arc(640,507,391-13*k,PI,PI+PI*ease(t/2));paint(null,color,16)})}
 }
 scenes[96]=(i,t)=>{
  ridge(327,115,forest,4)
  polygon([10,566,193,405,311,134,815,134,974,478,1154,559],clay)
  N(11,k=>line([321+48*k,150,302+56*k,451],wood,14))
  line([309,134,819,134],leaf,20)
  if(i!==2){
   // 807 m of free fall, then sloping rapids, together 979 m.
   cascade(576,139,81,316,t)
   pathD('M614 456Q665 452 705 485T856 524',null,ice,55)
   N(10,k=>{let u=(k*.1+t*.43)%1;dot(612+242*u,456+68*ease(u)+6*cos(k),9,cream)})
   N(14,k=>dot(610+68*sin(k*4),457+20*cos(t*4+k),29,'#ffffff92'))
  }
  else line([256,110,876,110],yellow,9)
  thicket(111,513,1.62,12);thicket(1236,491,1.44,15)
  if(i===5){line([940,139,976,139,976,524,942,524],navy,8);badge('ぜんぶで 979 m',1010,345,t,cream,34)}
 }
 scenes[97]=(i,t)=>{
  ridge(261,57,leaf,9);N(10,k=>building(49+k*141,372,141,95+rand(k)*77,[cream2,'#f8b056','#d3e5dd'][k%3],brick,2))
  if(i>=4||i===0){masonry(0,298,1280,118,27,stone,ink);masonry(212,238,235,180,31,stone,ink)
   arch(323,405,82,127,wood);box(623,144,132,177,sand);tri(690,143,79,94,clay);dot(688,206,39,cream,wood,5);line([688,178,688,207,716,207],wood,6)}
  water(t,412);N(i===2?3:1,k=>boat(228+62*t+301*k,482+18*cos(k),.69,t+k))
  if(i===3){let x=1125-t*71;boat(x,447,.91,t);box(x,283,95,61,ink);dot(x+41,312,17,cream);dot(x+36,311,4,ink);dot(x+47,311,4,ink)}
 }
 scenes[98]=(i,t)=>{
  peak(284,371,366,231);ridge(328,50,leaf,8);ground(392,'#cfb67e')
  let q=i===2?0:i===3?ease(t/3):1
  const left=640-83*q,right=640+83*q,top=492-221*q
  polygon([339,125,947,125,947,492,right,492,right,top,left,top,left,492,339,492],'#a78468',wood,7)
  if(i!==2){
   polygon([left,top,left+24*q,top+19*q,left+24*q,492-12*q,left,492],'#634532')
   polygon([left,top,right,top,right,top+19*q,left+24*q,top+19*q],wood)
   if(i===3&&q<1)arrow(798,394,PI)
   if(i===4||i<2||i===5)at(646,205,1,()=>{
    N(12,k=>{c.rotate(PI/6);box(-5,-61,10,34,sand,5)});box(-32,-36,64,68,sand,5,wood,5)
    for(let v of [-1,1]){dot(v*14,-13,5,wood);line([v*42,21,v*67,26],wood,8);line([v*67,-42,v*67,46],wood,6)}
    if(i===4)focus(0,0,106,t)
   })}
  if(i<2)birds(t)
 }
 scenes[99]=(i,t)=>{
  ground(371,'#e4c48b')
  let q=i===3?ease(t/3):i>=4||i===0?1:0
  palace(641,373,494,cream2)
  for(let v of [-1,1])N(3,k=>{let x=640+v*(292+k*172+q*297)
   building(x,413+34*k,182,253+69*k,[yellow,teal,'#ff896b'][k],clay,3)
   N(10,j=>line([x-93+21*j,248,x-93+21*j,296],ink,5))
   line([x-101,248,x+101,248],ink,8);line([x-101,297,x+101,297],ink,11)})
  if(i===5)N(5,j=>badge(String(j+1),330+j*155,439,t-j*.54,yellow,45))
  else birds(t)
 }
 scenes[100]=(i,t)=>{
  ridge(252,73,forest,11);N(10,k=>tree(k*145,405,.84,t))
  ground(423,'#ace17b')
  N(9,k=>box(97+24*k,409-k*32,590-k*48,36,cream2,4,wood,3))
  box(296,94,193,64,sand,1,wood,4);box(367,99,51,60,wood);box(317,61,152,38,cream2)
  N(21,k=>box(317+2*k,433-13*k,151-4*k,12,stone,2))
  polygon([0,423,822,501,823,569,0,569],clay)
  line([0,421,819,498],sand,26);oval(1033,509,225,63,wood)
  if(i===0||i>1){if(i<5)N(85,k=>{let x=1280*rand(k),y=(t*414+380*rand(k+4))%451;line([x,y,x-10,y+37],ice,5)})
   if(i===3||i===4){N(4,k=>{let q=(k*.25+t*.27)%1;arrow(38+q*752,418+q*75,.1,.73,i===3?yellow:ice)})}
   const a=i===2?.32*ease(t/5):i===3?.32+.25*ease(t/5):i===4?.57+.43*ease(t/4):1
   oval(1033,503+18*(1-a),208*a,48*a,teal)}
  else birds(t)
 }
 return Object.fromEntries(Object.entries(scenes).map(([id,draw])=>['site'+id,(i,t)=>{
  save(640,277,1.012);c.translate(-640,-277)
  sky(t+Number(id)%6,[75,76,78,79,91,96,97,98,99].includes(+id))
  draw(i,t)
  end()
 }]))
}

