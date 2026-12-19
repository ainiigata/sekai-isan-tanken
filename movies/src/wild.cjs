// Three nature stories. The shared player supplies the stage, text styles and clock.
module.exports = ({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,thicket,birds,water}) => {
 const tau=PI*2
 function mix(a,b,f){
  let col='#'
  for(let j=1;j<7;j+=2){
   let l=parseInt(a.slice(j,j+2),16),r=parseInt(b.slice(j,j+2),16)
   col+=Math.round(l+(r-l)*f).toString(16).padStart(2,'0')
  }
  return col
 }
 function eye(x,y,r,t,col=ink){
  save(x,y,1,0,1-.92*max(0,cos(t*2.1))**100)
  dot(0,0,r,cream);dot(.18*r,.05*r,r*.84,col);dot(-.1*r,-.34*r,r*.28,'white')
  end()
 }

 // 37. Short rains and the annual migration across the plains.
 function acacia(x,y,s,seed){
  save(x,y,s)
  const wood='#694337'
  pathD('M-19 3L-8 -10L-2 -92L-22 -138L-84 -154L-104 -174L-79 -161L-51 -159L-47 -187L-37 -156L-11 -148L10 -103L32 -133L33 -166L50 -203L44 -140L109 -158L147 -194L122 -153L82 -144L38 -126L16 -90L10 -14L22 3Z',wood)
  for(let j of [-1,1]){
   save(-12,-113,.75*j,.12*j,.75)
   pathD('M0 15Q30 -37 91 -41L145 -70L104 -36L116 -33Q47 -33 0 21Z',wood)
   end()
  }
  for(let j=0;j<3;j++){
   let xx=[-87,101,7][j],yy=[-177,-173,-202][j]
   oval(xx,yy,119,23,'#455a3b')
   for(let k=0;k<9;k++){
    let xx1=xx+k*24-96,yy1=yy-10-15*rand(k+seed)+.7*abs(k-4)**2
    oval(xx1,yy1,36+14*rand(seed+k*7),14+10*rand(k),'#657f37')
    oval(xx1,yy1-8,32,12,['#a2ae3b','#93a237','#b9bb44'][k%3])
   }
  }
  end()
 }
 function grass(x,y,s,t,f,layer=1){
  save(x,y,s,-.13*sin(t*2.7+x*.017))
  const k=layer?'#4d8a46':'#719f37',d=layer?'#af692d':'#cd9739'
  pathD('M0 0Q-21 -36 -44 -41Q-22 -40 -12 -29L-17 -67Q0 -45 1 -18Q2 -59 29 -79Q19 -52 16 -22Q33 -43 50 -39Q31 -26 23 -1Z',mix(d,k,f))
  pathD('M1 0Q-1 -19 -7 -32Q11 -20 11 -7Q12 -16 30 -25L20 0Z',mix('#f9c44c','#b4d64f',f))
  end()
 }
 // Walking feet move backwards during stance. Knees fold on the return stroke.
 function gnu(x,y,s,t,grazing=0,walk=true,hue=0){
  save(x,y,s)
  const p=t*4.4,bob=walk?2*cos(p*2):0, mane='#312d36', fur=hue?'#75615a':'#8d7360'
  oval(0,1,124,10,'#50343739')
  function leg(u,front,far){
   let phase=(p/tau+(front?.33:0)+(far?.5:0))%1
   let step=walk?(phase<.5?1-phase*4:phase*4-3):far?-.44:.22
   let lift=walk?max(0,-sin(phase*tau)):0
   let toe=u+step*21,heel=-7-lift*17
   let kn=u+step*12+(front?4+lift*11:-15+lift*5),ky=heel*.4-40
   let legCol=far?'#433b40':'#615252'
   line([u,-99+bob,kn,ky],legCol,17)
   line([kn,ky,toe-2,heel],legCol,9)
   line([toe-4,heel+3,toe+4,heel+3],mane,8)
  }
  leg(-81,false,true);leg(47,true,true)
  save(0,bob)
  save(-97,-123,1,.28+.27*sin(3*t))
  pathD('M0 -7Q-20 0 -17 30Q-13 61 -26 81Q-8 70 -5 47Q1 38 -9 20Q-8 4 7 3Z',mane)
  end()
  pathD('M-112 -116Q-115 -143 -84 -147L-24 -151C9 -171 66 -164 83 -134L70 -91C43 -61 -31 -86 -73 -91Q-97 -83 -112 -116Z',fur)
  pathD('M-99 -134Q-64 -145 -30 -140C11 -163 51 -160 67 -136Q30 -152 6 -141Q-11 -132 -35 -133Z','#b59879')
  for(let k=0;k<5;k++){
   let a=k*16-29
   save(a,-136-8*sin(k*.9))
   pathD('M-7 0Q-7 23 10 45L3 17L2 0Z','#52464793')
   end()
  }
  save(42,-132,1,.8*grazing+.026*sin(4*t))
  pathD('M-52 -18L-59 -32L-45 -26L-43 -39L-27 -31L-21 -42L-12 -36L-5 -45L5 -36L18 -40L26 -31L43 -34L53 -24L78 -24L68 16L8 23Z',mane)
  pathD('M-23 -21Q24 -46 74 -12L89 19L79 48L72 32L63 55L53 33L47 54L21 30L-12 26Z','#4c4146')
  pathD('M-31 -14Q16 -48 76 -8L72 22L5 35L-10 21Z',fur)
  pathD('M61 -12Q69 -27 94 -19L119 32Q116 56 85 45L66 24Z','#413942')
  pathD('M90 -15Q101 4 112 21Q99 18 83 -11Z','#776363')
  pathD('M68 -7Q57 -28 34 -20Q43 -2 66 -1Z',mane)
  pathD('M64 -8L43 -17Q51 -6 64 -8','#e1a57d')
  pathD('M84 -18Q119 1 120 -40Q138 2 87 -7Z',mane)
  pathD('M84 -17C64 -18 49 -23 56 -49C32 -26 51 -1 82 -6Z',mane)
  pathD('M49 -32Q48 -15 72 -13',null,'#8a7770',3)
  eye(86,3,7,t)
  oval(106,35,19,13,'#292937')
  oval(112,32,4,3,'#c8a889')
  if(grazing>.7){
   line([105,47,116+5*sin(9*t),63],'#6eaa39',5)
   line([101,47,97,62+4*cos(10*t)],'#b0c336',4)
  }
  end();end()
  leg(-76,false,false);leg(46,true,false)
  oval(-81,-104+bob,23,28,fur)
  oval(45,-107+bob,22,31,fur)
  end()
 }
 function plains(t,f=0,rain=0){
  sky(t,!rain)
  if(rain){
   box(0,0,W,311,grad(0,311,'#788cb5','#b5e3ea','#dae9cf'))
   for(let k=0;k<2;k++) for(let j=0;j<14;j++){
    let x=-75+j*111+sin(t*.6)*24+35*k
    oval(x,3+55*rand(j)-k*33,112+39*rand(j+23),72+rand(j*2)*25,k?'#687ea6':'#8d9dc1')
   }
  }
  ridge(274,30,'#c0a471',2);ridge(287,20,'#907e55',5)
  box(0,306,W,300,mix('#edb147','#95bd44',f))
  for(let j=0;j<5;j++)acacia(66+j*279,312,.23+rand(j)*.14,j)
  ridge(362,31,grad(329,211,mix('#fbd066','#c3d857',f),mix('#e59342','#77af45',f)),1)
  for(let j=0;j<73;j++){
   let x=rand(j)*W,y=337+rand(j+17)*226
   oval(x,y,12+rand(j+55)*22,3,'#fff4a650')
  }
 }
 function herd(t,y,s,delta=0){
  let step=s*325
  for(let k=0;k<2+W/step;k++){
   let x=(k*step+delta+t*58.82*s)%(step*(2+Math.floor(W/step)))-step
   if(x<-190*s||x>W+190*s)continue
   gnu(x,y-14*s*rand(k),s*(.85+rand(k)*.14),t+rand(k)*4,0,true,k%2)
  }
 }
 function site37(i,t){
  let f=i===3?1-ease((t-.6)/3):i===4?ease((t-.45)/3.7):i===5||i===2?1:.15
  plains(t,f,i===4)
  if(i<2){
   acacia(i===0?146:1050,348,i===0?1.02:1.18,9)
   if(i===1)birds(t)
   herd(t,361,.3,26)
   herd(t,403,.49,103)
   if(!i){
    herd(t,456,.73,150)
    gnu(194+t*88,531,1.5,t)
    gnu(719+t*61,506,1.03,t+.7,0,true,1)
    gnu(-297+t*85,525,1.43,t+.42)
    badge('？',645+t*60,153+9*sin(t*3),t*2,yellow,65)
   }else{
    herd(t,477,.88,120)
    badge('セレンゲティ',562,127,(t-.45)*2)
   }
  }else if(i===2){
   acacia(119,374,1.2,34)
   herd(t,375,.27)
   let g=ease((t-1.45)/1.35)*(1-.07*sin(t*8))
   gnu(518,512,1.96,t,g,false)
   for(let j=0;j<7;j++)grass(775+j*44,509+j%3*11,.72+rand(j)*.44,t,1)
   badge('ヌー',340,125,(t-.75)*2)
   if(t<1.8){spark(884,160,31,t,cream);spark(931,180,18,t)}
  }else if(i<5){
   acacia(1085,346,.85,8)
   for(let j=0;j<15;j++)grass(j*95-22,365+rand(j)*61,.6+f*rand(j),t,f,0)
   for(let j=0;j<5;j++){
    let xx=229+j*209
    oval(xx,509,93,15,'#584c2f33')
    grass(xx,505,1.24+1.46*f+rand(j)*.5,t,f)
    if(i===4&&t>2.8) spark(xx+49,307+30*sin(j),27*ease(t-2.8),t)
   }
   if(i===4){
    save()
    c.globalAlpha=1-ease((t-2.5)/1.3)
    for(let j=0;j<81;j++){
     let y=(rand(j)*520+t*471)%520,x=rand(j+2)*1335-y*.12
     line([x,y,x-4,y+25],'#ebffffd0',5)
    }
    end()
   }
   badge(i===3?'あめが ふらないと…':'あめが ふった！',627,155,(t-.36)*1.5,i===3?yellow:'#a0f3e8',40)
  }else{
   acacia(1059,329,.86,21)
   let pond=pathD('M1280 332Q746 346 897 399Q974 415 819 442Q723 490 1034 511L1280 551Z','#c8f9e0')
   save();c.clip(pond);water(t,333,'#1ba6c3');end()
   for(let j=0;j<9;j++)gnu(92*j-96+t*16,376,.27,t+j)
   for(let j=0;j<4;j++)gnu(j*236-280+t*40,427,.68,t+j)
   gnu(684,515,1.27,t,ease((t-2)/1.5),false)
   gnu(28+t*72,526,1.23,t+.14,0,true,1)
   gnu(-173+t*42,521,.74,t)
   badge('くさと みず',645,114,t*2)
   for(let j=0;j<4;j++)spark(955+j*84,410+j%2*44,17,t,cream)
  }
  for(let j=0;j<15;j++)grass(j*93+rand(j)*30,574,.3+rand(j)*.6,t,f,1)
 }

 // 38. A curtain of waterfalls between the two riverbanks.
 function leaf(x,y,s,r,k=0){
  save(x,y,s,r)
  pathD('M0 0Q-85 -83 0 -160Q83 -82 0 0Z',['#438f55','#6fb247','#93c842'][k%3])
  pathD('M0 -160Q83 -82 0 0Q7 -78 0 -160Z','#143e444d')
  pathD('M0 12Q4 -41 0 -129',null,'#315e42',4)
  for(let i=0;i<3;i++){
   let h=-32-25*i
   line([-26,h-25,2,h,25,h-28],'#305d3f78',4)
  }
  end()
 }
 function canopy(t,s=1){
  for(let j=0;j<2;j++){
   save(j*W,588,(j?-1:1)*s,0,s)
   oval(12,23,180,123,forest)
   for(let k=0;k<6;k++)leaf(30*k-21,18+k*9,1.88-.17*k+rand(k)*.3,.12+.18*k+.043*sin(t*2+k),k)
   for(let a=0;a<3;a++){
    save(41+a*40,-81+20*a,1,.3+a*.41)
    pathD('M0 0Q-30 -27 2 -60Q13 -25 0 0Z',coral)
    pathD('M0 0Q-3 -26 12 -48Q28 -12 0 0Z',yellow)
    end()
   }
   end()
  }
 }
 function current(t){
  // The river flows west with Brazil on its northern bank and Argentina to the south.
  box(0,0,W,600,'#72b34d')
  for(let j=0;j<72;j++){
   let x=rand(j)*W,y=rand(j+11)*570,s=rand(j+3)*.6+.54
   oval(x+14,y+14,73*s,56*s,'#306b48')
   dot(x,y,58*s,['#579644','#458d51','#519c51'][j%3])
   oval(x-7,y-13,48*s,34*s,'#87c149')
  }
  let d='M-12 159C336 119 381 281 683 203S1016 125 1302 216L1304 383C1033 290 945 271 683 360S202 291 -12 327Z'
  const river=pathD(d,'#2eabc5','#285f50',31)
  save();c.clip(river)
  pathD(d,null,'#84f3e3',49)
  for(let j=0;j<55;j++){
   let x=(rand(j)*1500+1500-128*t)%1500-110,y=139+rand(j+33)*263
   oval(x,y,22+rand(j)*34,3,'#e3fff9a3',null,0,.23*cos((x-252)/120))
  }
  for(let j=0;j<3;j++){
   let x=[198,606,1190][j]-t*24
   save(x,260+[3,47,6][j]+9*sin(x*.009),1,[.17,-.23,.26][j])
   pathD('M36 -7L-2 -7L-2 -24L-39 0L-2 24L-2 7L36 7Z',cream)
   end()
  }
  end()
  badge('ブラジル',755,105,(t-.83)*2,'#ffde63',42)
  badge('アルゼンチン',430,464,t*2,'#a3eeff',42)
  badge('イグアスがわ',877,255,(t-1.8)*2,cream,33)
  canopy(t,.64)
 }
 function chute(x,y,w,h,t,seed){
  save(x,y,w/100,0,h/300)
  let d='M-2 0Q42 -8 97 1C102 31 96 205 109 300L-6 300Q7 210 2 96Z'
  let p=pathD(d,grad(0,300,'#4fc2d1','#e1fbff','#a7daee','#72c1e0'))
  save();c.clip(p)
  pathD('M8 1Q22 121 5 280Q22 200 22 114L20 -6Z','#edffff')
  pathD('M66 -7Q67 219 51 273Q72 182 79 -8Z','#ffffff9e')
  pathD('M96 0L95 285L82 268Q96 188 88 9Z','#438ab25c')
  for(let j=0;j<8;j++){
   let f=(rand(j*23+seed)+t*(.84+.15*rand(seed)))%1
   let yy=350*f*f-27,xx=rand(j+seed+9)*97
   line([xx,yy,xx-.6,yy+19+63*f],j%3?'#ffffffaa':'#4eb0cf51',2.5+rand(j+seed)*5)
  }
  end()
  for(let j=0;j<6;j++) oval(8+j*17,-1+3*rand(j+seed),11,4+j%2+1.1*sin(t*6+j),'#cdfdf7')
  end()
 }
 function foam(x,y,w,t,s=1,mist=false){
  let n=Math.round(w/(s*25))
  for(let k=0;k<2;k++){
   for(let j=0;j<n;j++){
    let xx=x+w*j/n, yy=y+s*(8*sin(t*4+j*15)-16*rand(j)+13*k)
    oval(xx,yy,s*(34+14*rand(j+23)),s*(24+18*rand(j+7)),k?'#f2ffff':'#ceeffb')
    if(!k){
     let f=(t*1.02+rand(j))%1
     dot(xx+(20*f-10)*(j%2?1:-1),yy-22*s-60*s*f*(1-f)*4,4*s,'#e2ffffd0')
    }
   }
  }
  if(mist)for(let j=0;j<21;j++){
   let f=(.41*t+rand(j+102))%1
   save(x+w*rand(j)+f*100,y-f*(118+rand(j+6)*172))
   c.globalAlpha=.47*(1-f)
   oval(0,0,(54+f*56)*s,(45+f*38)*s,'#ffffff')
   end()
  }
 }
 function escarpment(t,close=false){
  let y=close?120:212,bottom=close?471:446,height=bottom-y
  ridge(y-36,35,'#498969',8)
  for(let j=0;j<4;j++)thicket(132+j*332,y-24,.92,j)
  box(0,y-8,W,35,'#6ddadb')
  let cliff=pathD('M-5 '+y+'H1287V525H-5Z',grad(y,height,'#765846','#4c4652','#2b4258'))
  save();c.clip(cliff)
  for(let j=0;j<51;j++){
   let x=rand(j)*W,yy=y+rand(j+38)*height
   box(x,yy,14+rand(j+1)*78,32+rand(j+90)*71,['#cf855038','#190a2933','#c2b87830'][j%3],6)
  }
  end()
  let columns=close?[[7,146],[211,91],[307,295],[635,46],[736,110],[1219,73]]:
   [[12,95],[120,39],[185,118],[341,44],[432,86],[526,86],[630,40],[735,111],[854,36],[951,46],[1033,111],[1195,61]]
  for(let j=0;j<columns.length;j++){
   let [x,w]=columns[j]
   if(!close&&j%4===3){
    // A shelf of harder rock splits the fall into two drops.
    chute(x,y,w,98,t,j)
    chute(x-9,y+103,w+24,height-103,t,j+4)
    foam(x,y+99,w,t,.38)
   }else chute(x,y-2,w,height+9,t,j)
   if(j<columns.length-1){
    let gap=columns[j+1][0]-x-w
    if(gap>19){
     let xx=x+w
     oval(xx+gap/2,y+4,gap*.54,17,forest)
     for(let a=0;a<4;a++){
      let X=xx+gap*(.16+.23*a)
      oval(X,y+14,gap*.135,31+rand(a+j)*21,'#428149')
      oval(X,y-8,gap*.18,17+10*rand(a+j),'#6ead4b')
     }
     if(gap>30&&gap<200){
      let yy=y+height*(.52+.19*rand(j))
      pathD('M'+(xx-9)+' '+yy+'l12 -14h'+(gap-12)+'l21 19 -21 8 -7 27 -11 -23 -23 8Z','#374059')
      for(let a=0;a<5;a++){
       let X=xx+gap*a/5
       dot(X,yy-8,10+rand(j*13+a)*10,'#286954')
       dot(X,yy-16,7+rand(a+j)*6,'#7cae40')
      }
     }
    }
   }
  }
  water(t,bottom,'#2085ae')
  foam(0,bottom,W+10,t,close?1.13:.69)
 }
 function ruler(x,y,len,t,vertical=false){
  save(x,y,1,vertical?PI/2:0)
  const l=len*ease((t-.35)/1.35)
  for(let k=0;k<2;k++){
   let q=k?yellow:navy,b=k?7:15
   line([0,0,l,0],q,b)
   for(let u of [0,l])line([u,-16,u,16],q,b)
  }
  end()
 }
 function spectrum(t){
  save()
  c.globalAlpha=.62*ease((t-.4)/2)
  for(let j=0;j<6;j++){
   c.beginPath();c.arc(685,482,384-10*j,-PI+.11,-.11)
   paint(null,['#ff9372','#ffc250','#fff589','#90e483','#81d8fe','#c1a1eb'][j],11)
  }
  end()
 }
 function site38(i,t){
  if(i===1){current(t);return}
  sky(t)
  let z=i===4?1+2.18*(1-ease(t/3.8)):i===3?1.6:i===0?1.05+.066*t:1
  save(640,333,z);c.translate(-640,-333)
  if(i===3)c.translate(85,-33)
  escarpment(t,i===2||i===3)
  if(i===3){
   foam(156,463,820,t,1.18,true)
   for(let j=0;j<16;j++){
    let x=290+rand(j+1)*466,a=(t*.78+rand(j))%1
    save(x+100*a,451-220*sin(PI*a),.42+rand(j)*.25,.47*cos(PI*a))
    pathD('M0 -29Q-31 14 0 17Q29 14 0 -29Z','#8fddfa',cream,4)
    dot(-6,2,4,cream)
    end()
   }
  }
  if(i===0) spectrum(t)
  end()
  if(i===0){
   birds(t)
   badge('？',642,196+7*sin(t*3),t*2,yellow,56)
  }else if(i===2){
   ruler(1028,124,344,t,true)
   badge('やく 80メートル',1019,287,(t-1.75)*2,yellow,36)
  }else if(i===3){
   badge('みずしぶき',695,131,(t-.38)*1.75,'#b2f1fa')
  }else if(i===4){
   for(let j=0;j<4;j++){
    let f=pop((t-2.45-j*.33)*2.8)
    if(f>.05)spark(206+j*281,169+8*sin(j),f*30,t)
   }
  }else{
   ruler(38,167,1201,t)
   badge('やく 2700メートル',642,87,(t-1.7)*1.8,yellow,44)
  }
  canopy(t,i===2||i===5?.64:1)
 }

 // 39. Comparing two species of Darwin's finches.
 function pricklyPear(x,y,s,t){
  save(x,y,s)
  line([0,0,-6,-107,19,-191],'#795039',32)
  line([0,-92,-56,-122], '#795039',22)
  for(const [u,v,r] of [[-42,-149,-.8],[-92,-189,-.6],[11,-180,.3],[32,-239,.43],[-5,-242,-.61],[77,-278,.84]]){
   save(u,v,1,r+.019*sin(t*2+u))
   oval(0,0,29,45,'#6caa59','#3b7351',5)
   oval(-6,-7,20,30,'#8ebb57')
   for(let j=0;j<8;j++){
    let xx=j%3*14-14,yy=Math.floor(j/3)*21-20
    line([xx,yy,xx-3,yy-4],cream,2.4)
   }
   if(v<-200){
    oval(0,-43,8,10,'#e56153')
    oval(0,-55,12,6,yellow)
   }
   end()
  }
  end()
 }
 function islands(t){
  sky(t)
  water(t,254,'#188ecc')
  for(let [x,y,s] of [[221,279,1.52],[1157,303,1.74],[774,301,.64]]){
   save(x,y,s)
   oval(0,0,261,6,'#cefcfa')
   pathD('M-244 0L-224 -12Q-120 -38 -57 -90L-38 -93L-4 -87L27 -90L82 -47L148 -21L225 -11L233 0Z','#596475')
   pathD('M-97 -55L-42 -92L-3 -86L24 -89L72 -49L-12 -78L-39 -76L-60 -17L-60 -63L-146 -11Z','#8c8683')
   pathD('M-221 -8L-143 -35L-97 -28L-39 -43L34 -22L84 -29L206 -11L194 0H-195Z','#628d49')
   pathD('M-240 0L-160 -22L-149 -16L-94 -12L-58 -21L-9 -11L43 -19L59 -16L92 -9L175 -9L193 -15L236 0Z','#446351')
   end()
  }
  for(let j=0;j<10;j++)spark(rand(j)*W,310+rand(j+2)*70,11,t,cream)
 }
 function tortoise(x,y,s,t){
  save(x,y,s)
  const dark='#403947',skin='#71675f',lit='#9e9075'
  oval(0,2,224,17,'#43282150')
  function foot(u,far){
   let p=t*2.4+(u<0?PI:0)+(far?PI:0)
   save(u,-87,1,-.14*cos(p),1-.16*max(0,sin(p)))
   pathD('M-22 -7Q-44 36 -28 57L-26 83Q-17 93 25 85Q33 80 15 58Q10 36 34 -5Z',far?'#51494a':skin)
   for(let j=0;j<3;j++)oval(j*11+1,82,4,6,lit,null,0,-.51)
   if(!far)for(let j=0;j<7;j++)oval((j%3)*12-21,39+Math.floor(j/3)*14,5,5,lit)
   end()
  }
  foot(-92,true);foot(140,true)
  pathD('M-172 -98Q-59 -9 142 -78L138 -117Z',dark)
  save(129,-97,1,.073*sin(2*t))
  pathD('M-28 -25Q63 -9 77 -65Q93 -127 149 -93L160 -61L123 -49Q86 36 -18 26Z',skin)
  pathD('M60 -29Q45 5 5 14Q63 17 95 -32Q77 -20 60 -29Z',lit)
  oval(119,-73,43,36,skin)
  pathD('M91 -71Q103 -119 148 -94L162 -73Q123 -96 91 -71Z',lit)
  eye(126,-78,10,t,dark)
  dot(153,-72,3,dark)
  pathD('M125 -56Q143 -48 159 -63',null,dark,4)
  pathD('M82 -57Q93 -41 109 -46M72 -46Q83 -31 95 -35M57 -34Q69 -19 81 -23',null,'#4e4644',3)
  end()
  foot(-131,false);foot(96,false)
  let shell=pathD('M-191 -91C-172 -198 -122 -255 1 -256Q142 -254 164 -95C137 -112 93 -112 72 -79Q-41 -73 -99 -87Q-151 -111 -191 -91Z',dark,dark,6)
  save();c.clip(shell)
  for(let [u,v,r,a,b] of [[-112,-237,-.41,54,40],[-8,-250,-.08,56,43],[89,-235,.39,55,42],[-157,-158,-.4,48,52],[-59,-157,-.09,64,53],[57,-158,.05,62,53],[152,-155,.3,43,53]]){
   save(u,v,a/56,r,b/54)
   pathD('M-56 -27L-14 -50L44 -39L56 8L34 48L-43 48Z','#655045',dark,5)
   pathD('M-45 -22L-18 -39L29 -33L43 8L23 35L-33 33Z','#816652')
   pathD('M-30 -19L-10 -28L19 -23L25 5L11 16L-23 13Z','#9f7c5d')
   end()
  }
  for(let j=0;j<10;j++)box(-187+36*j,-108,31,39,'#856952',5)
  end()
  end()
 }
 function perch(t){
  pathD('M-12 455Q261 486 573 462Q978 464 1298 447V548Q994 503 732 528Q320 504 -12 549Z','#704737')
  pathD('M-20 461Q273 482 550 468Q965 469 1298 451L1298 480Q816 486 514 490Q141 486 -20 510Z','#a66b40')
  for(let j=0;j<23;j++)oval(rand(j)*W,485+rand(j+2)*30,12+rand(j)*22,3,'#d19a5159')
  for(let k=0;k<2;k++){
   save(k*W,520,k?-1:1,0,1)
   for(let j=0;j<5;j++)leaf(j*35-10,j*21,1.35+rand(j)*.39,.26+j*.23+.04*cos(t*2+j),j)
   end()
  }
 }
 function seed(x,y,s,broken=0){
  for(let k of [-1,1]){
   save(x+k*56*broken,y+112*broken*broken,k*s,broken*2.3*k,s)
   pathD('M0 -21Q30 6 8 17L0 18L-3 6L2 -6Z','#b46d38','#774220',2.2)
   pathD('M1 -15L9 5L3 12L0 5L4 -6Z','#f8c96a')
   end()
  }
  if(broken)oval(x,y+112*broken*broken,8*s,14*s,'#fff5b2','#cf8334',2)
 }
 function grub(x,y,s,t){
  save(x,y,s)
  for(let j=0;j<5;j++){
   let h=3*sin(j+t*8)
   line([j*9-18,h+5,j*9-19,h+10],navy,2.5)
   dot(j*9-18,h,j?7:9,j%2?'#a9da48':'#e1ef51','#53712b',1.8)
   if(!j){
    dot(-20,h-2,2,navy);line([-21,h-7,-25,h-12],forest,2)
   }
  }
  end()
 }
 // Both finches use the same moving head joint. Crack or lift the food at bill contact.
 function finch(x,y,s,t,thin=false,feed=false){
  let base=thin?'#a6a243':'#344055',highlight=thin?'#dbce69':'#55647a',dark=thin?'#686e35':'#172a3c'
  let snap=ease((t-1.49)/.64),lift=ease((t-2.31)/.82)
  let pitch=feed&&thin?.71*(snap-lift):.042*sin(t*3)+.06*sin(t*6)
  let bite=feed?(thin?ease((t-1.17)/.46)-.65*ease((t-2.08)/.26):1-ease((t-2.38)/.18)):.22*max(0,sin(t*4))
  save(x,y,s,0,abs(s))
  for(let j of [-1,1]){
   save(j*23,0)
   line([-10,-54,-15,-23,4,-2],'#6f4933',7)
   line([-11,2,4,-2,17,0,19,5],'#805335',5)
   end()
  }
  if(thin&&feed&&t<2.21){
   let x0=42+124*cos(.71)-5*sin(.71),y0=-161+124*sin(.71)+5*cos(.71)
   grub(x0+41*(1-snap),y0, .76,t)
  }
  save(-55,-97,1,.076*cos(t*3))
  pathD('M0 -36L-124 59L-123 73L-103 65L-120 86L-93 90L23 21Z',dark)
  pathD('M-119 70L-40 13L-17 -2L-93 72Z',base)
  end()
  pathD('M-115 -73C-96 -135 -39 -179 29 -188C87 -188 110 -92 56 -55C-12 -8 -80 -44 -115 -73Z',base)
  pathD('M-92 -60Q16 -58 59 -112L80 -112C89 -78 22 -10 -65 -47Z',highlight)
  save(42,-161,1,pitch)
  dot(0,0,60,base)
  pathD('M-49 -32Q0 -82 44 -36Q-4 -54 -49 -32Z',highlight)
  pathD('M-21 5Q-2 37 53 26Q7 54 -21 5Z',highlight)
  eye(22,-8,12,t,ink)
  save(50,3,1,-bite*.18)
  if(thin){
   pathD('M-1 -10Q41 -8 80 3L0 3Z','#524739',dark,2)
  }else{
   pathD('M-4 -31Q47 -28 78 3L-1 6Q-10 -11 -4 -31Z','#907259',dark,3)
   pathD('M1 -24Q25 -24 54 -9L8 -13Z','#bc9c72')
   oval(12,-15,4,2,dark)
  }
  end()
  save(50,5,1,bite*.33)
  if(thin)pathD('M0 0L78 1Q23 11 -2 10Z','#a18252',dark,2)
  else pathD('M-2 1L76 0Q53 24 -4 29Z','#694c3b',dark,2.5)
  end()
  if(feed&&thin&&t>=2.21)grub(124,5,.76,t)
  if(feed&&!thin){
   save(0,0,1,t<2.53?0:.042*sin(2.53*3)+.06*sin(2.53*6)-pitch)
   seed(112,11,.82,clamp((t-2.53)/.74))
   end()
  }
  end()
  save(-23,-104,1,.025*sin(t*1.94))
  pathD('M21 -46Q76 30 -107 47L-95 31L-122 32Q-36 -85 21 -46Z',dark)
  pathD('M25 -42Q45 -6 -83 16Q-19 -81 25 -42Z',highlight)
  pathD('M-68 18Q-8 9 19 -14M-58 30Q-3 14 9 4',null,base,5)
  end()
  end()
 }
 function site39(i,t){
  islands(t)
  if(i===1){
   birds(t)
   ridge(408,13,'#62616a',6);ridge(435,16,'#b78c57',1)
   for(let j=0;j<36;j++)oval(rand(j)*W,448+rand(j+28)*116,8+rand(j+16)*20,5,'#85654d')
   pricklyPear(142,452,1.12,t);pricklyPear(1156,427,.82,t)
   tortoise(419+27*t,526,1.39,t)
   badge('ガラパゴスしょとう',600,95,(t-.26)*1.9)
   for(let j=0;j<8;j++)leaf(1110+j*32,604,1.14,1.1*sin(j+t*.11),j)
  }else if(i===3||i===4){
   let thin=i===4
   if(thin){
    // Align the edge of a leaf with the bill at the lowest point of the peck.
    save(696,454,1,1.62)
    pathD('M0 105Q-109 -18 0 -474Q106 -151 0 105Z','#69ab43')
    pathD('M0 105Q106 -151 0 -474Z','#428848')
    line([0,100,0,-470],forest,6)
    for(let j=0;j<6;j++)line([-39,-25-j*57,0,35-j*57,39,-25-j*57],'#407345',4)
    end()
   }else{
    pathD('M0 494L230 447L514 485L878 484L971 428L1280 403V603H0Z','#665654')
    pathD('M0 530L398 490L854 488L973 462L1280 514V603H0Z','#ad7d4b')
    pricklyPear(1125,488,.83,t)
   }
   finch(341,590,2.15,t,thin,true)
   badge(thin?'ほそい くちばし':'ふとい くちばし',905,92,(t-.26)*2,yellow,39)
   if(thin&&t>2.62){
    badge('むし',995,285,(t-2.65)*2,'#d4eb6d')
    spark(774,227,22,t)
   }
   if(!thin){
    badge(t<2.53?'たね':'パキッ！',901,256,t<2.53?t*2:(t-2.53)*3,t<2.53?cream:'#ffbb89')
    let f=sin(PI*clamp((t-2.44)/.86))
    if(f>0)for(let j=0;j<3;j++){
     let a=j*1.19-1.1
     spark(662+97*cos(a)*f,273+112*sin(a)*f,35*f,t)
    }
   }
   canopy(t,.65)
  }else{
   perch(t)
   let hop=i===2?90*max(0,sin(PI*clamp((t-.7)/.66))):0
   finch(310,474-hop,1.42,t)
   finch(967,468-hop*.55,-1.34,t+.76,true)
   if(!i){
    badge('？',640,198+6*sin(t*3),t*2,yellow,62)
    seed(547,430,1.85);grub(724,433,1.37,t)
   }else if(i===2)badge('ダーウィンフィンチ',639,92,(t-1.15)*1.5,yellow,43)
   else{
    seed(548,430,1.77);grub(729,435,1.41,t)
    badge('かたい たね',382,92,t*2,'#ffd589',38)
    badge('ちいさな むし',913,92,(t-.84)*2,'#d6ee83',38)
    if(t>1.8){
     spark(543,302,24,t);spark(729,304,24,t)
    }
   }
  }
 }
 return {site37,site38,site39}
}
