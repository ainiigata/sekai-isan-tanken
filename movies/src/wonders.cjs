/* Original animated picture book. All poses are functions of local scene time. */
module.exports=({c,W,H,PI,sin,cos,max,min,abs,navy,cream,yellow,coral,ink,forest,
 clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,
 sky,ridge,pine,thicket,blossom,birds,water})=>{
 const mix=(a,b,t)=>a+(b-a)*t
 const rust='#ac563d', gold='#ffb13b', brown='#653f34', teal='#167e79'
 function polygon(points,fill,stroke,width=2){
   c.beginPath()
   for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
   c.closePath();paint(fill,stroke,width)
 }
 function halo(x,y,r,color){
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
   dot(x,y,r,g)
 }
 function question(x,y,s,t){
   save(x,y+9*sin(2*t),s*(1+.052*sin(t*3)),.11*sin(t*2))
   dot(0,0,65,coral,cream,8);text('？',0,0,92,cream);end()
 }
 function nightSky(t){
   box(0,0,W,H,grad(0,548,'#122046','#344d8a','#8a8fc4','#ffbc99'))
   for(let i=0;i<86;i++)dot(rand(i)*W,rand(i+123)*360,1.8+sin(i+t*3),'#fffbc7ce')
   save(-244,-24)
   halo(1024,111,137,'#fff8bc6e');dot(1024,111,53,'#fff3cb')
   for(let i=0;i<4;i++)dot(1045+cos(i*2.4)*18,117+sin(i*2.4)*24,6+rand(i)*8,'#f6ddad')
   end()
 }
 function breeze(t,count=14){
   for(let i=0;i<count;i++){
     const x=((130*t+rand(i+81)*1490)%1490)-95
     const y=355+rand(i)*188+39*sin(i+t*2)
     oval(x,y,10,4,i%3===1?gold:coral,null,0,i+t*3)
   }
 }
 // Beacon towers: a rolling wall joins the watchmen, with smoke at noon and light at night.
 function hills(t,night=false,pan=0){
   box(0,0,W,H,cream)
   if(night)nightSky(t);else sky(t,true)
   for(let j=0;j<4;j++){
     ridge(199+j*61,80+j*11,night?['#4b6391','#3e547e','#2b4566','#213d56'][j]:
      ['#96c1b5','#72ab96','#448b77','#2f7363'][j],j*4+pan*.0008*(j+1))
   }
   for(let i=0;i<48;i++){
     const x=(i*67+2200-pan*.2)%1560-130,y=395+51*sin(x*.009)
     pine(x,y,50+rand(i)*70,night?'#21364f':'#246959',night?'#36526d':'#41866a')
   }
 }
 function flag(t,x,y,s){
   save(x,y,s)
   line([0,1,0,-110],brown,6);dot(0,-112,5,yellow)
   const d=8*sin(t*5)
   pathD('M0 -102Q24 '+(-117+d)+' 49 -101T104 '+(-100+d)+'L86 -78L101 '+(-52+d)+'Q72 -44 49 -58T0 -55Z','#dc4937',rust,2)
   dot(27,-82+d*.32,10,yellow);end()
 }
 function beacon(t,x,y,s,fire){
   if(t<=0)return
   save(x,y,s*ease(t*2.1))
   if(fire){
     halo(0,-32,154+12*sin(t*7),'#ffa636bf')
     for(let j=0;j<16;j++){
       const age=(rand(j)+t*.43)%1
       dot((rand(j+3)-.5)*60+age*22*sin(j+t),-36-age*117,3*(1-age),yellow)
     }
     for(let k=0;k<3;k++){
       save(0,1,1-k*.22,.09*sin(t*6+k),1-k*.26+.055*sin(t*9+k))
       pathD('M-29 0Q-57 -26 -31 -62Q-34 -36 -18 -38C-33 -75 12 -89 0 -127Q38 -104 20 -58Q37 -58 36 -75Q56 -35 28 0Z',[coral,gold,'#ffffa5'][k]);end()
     }
   }else{
     for(let i=11;i>=0;i--){
       const a=(i+(t*6%1))/12
       if(a>min(1,t*.53))continue
       const px=72*a*a+22*sin(a*11-t*2.4)*a,py=-a*201
       const r=12+37*a
       save();c.globalAlpha=clamp((1-a)*5)
       dot(px,py,r,'#596877');dot(px-r*.35,py-r*.29,r*.8,'#7a8990')
       dot(px-r*.6,py-r*.63,r*.42,'#99a8a9');end()
     }
   }
   end()
 }
 function tower(x,y,s,t,mode='',age=0){
   const dark=mode==='fire'||mode==='night'
   const face=dark?'#80748a':'#d8a97b', shadow=dark?'#433f59':'#915e49',light=dark?'#c29b85':'#f6cf95'
   save(x,y,s)
   oval(9,-2,117,14,'#183b3e52')
   polygon([-92,1,-76,-166,55,-166,73,1],face,shadow,3)
   polygon([55,-166,98,-144,114,-7,73,1],shadow,brown,2.5)
   for(let j=0;j<11;j++){
     const y=-15-j*14,dx=j*1.3
     line([-89+dx,y,69-dx,y],shadow+'77',2)
     for(let i=0;i<4;i++){
       const x=-68+i*35+(j%2)*15
       if(x<57)line([x,y,x,y+13],shadow+'77',2)
     }
   }
   for(let i=0;i<3;i++){
     const x=-53+i*42
     box(x-11,-121,22,41,shadow,9)
     box(x-8,-116,16,36,navy,7)
   }
   box(-32,-58,42,71,shadow,19)
   box(-28,-52,33,69,ink,16);box(-30,-22,37,24,ink)
   for(let i=0;i<2;i++)box(72+i*16,-113+i*8,9,29,ink,5)
   box(-81,-154,142,12,light,2,shadow,2)
   polygon([60,-154,105,-132,105,-122,60,-142],shadow,brown,2)
   if(mode==='flag')flag(t,-45,-161,.92)
   if(mode==='smoke'||mode==='fire')beacon(age,5,-166,1,mode==='fire')
   for(let i=0;i<5;i++){
     const x=-79+30*i
     box(x,-178,18,22,face,1,shadow,2)
     box(x-1,-179,21,5,light,2)
   }
   for(let i=0;i<3;i++)box(65+i*14,-172+i*7,9,20,shadow,1)
   end()
 }
 function wall(x0,x1,fn,scale,dark=false){
   const shade=dark?'#444967':'#905e4b',stone=dark?'#736f86':'#c9956b'
   const width=scale*25,n=Math.ceil((x1-x0)/width)
   const at=k=>[x0+(x1-x0)*k/n,fn(x0+(x1-x0)*k/n)]
   c.beginPath();c.moveTo(x0,650)
   for(let j=0;j<=n;j++){
     const [x,y]=at(j)
     c.lineTo(x,y+29*scale)
   }
   c.lineTo(x1,650);paint(dark?grad(260,290,'#354660','#162d4a'):grad(202,389,'#81b561','#47794b'))
   for(let j=0;j<n;j++){
     let [x,y]=at(j),[u,v]=at(j+1)
     save(x,y,scale)
     c.transform(1,(v-y)/(u-x),0,1,0,0)
     const w=(u-x)/scale+1.3
     box(0,-28,w,106,shade)
     box(0,-27,w,38,dark?'#ad8f96':'#ffe2aa')
     box(0,-7,w,77,stone)
     for(let i=0;i<5;i++){
       const a=i%2?w*.37:w*.85
       line([0,5+i*14,w,5+i*14],shade+'96',1.5)
       line([a,5+i*14,a,19+i*14],shade+'96',1.5)
     }
     for(const offset of [-37,-11]){
       box(0,offset,w,10,stone)
       if(j%2===0)box(0,offset-15,w,16,stone,1,shade,1)
       box(0,offset+7,w,3,shade)
     }
     end()
   }
 }
 function forestEdge(t,night=false){
   for(let i=0;i<3;i++)ridge(510+32*i,57,night?['#263555','#1c3048','#17253d'][i]:['#629647','#3c8042','#205c44'][i],i*3)
   for(let j=0;j<2;j++){
     const x=j*1250
     for(let i=0;i<6;i++)pine(x+(j?-1:1)*i*32,560+rand(i)*70,(213-i*26)*(.8+rand(i)*.38),night?'#11293a':'#205c46',night?'#193c4a':'#369263')
   }
   if(!night)breeze(t)
 }
 function site31(i,t){
   const night=i>=4
   hills(t,night,i===2?t*157:0)
   if(i<=1){
     const zoom=i===0?.97+t*.011:1.11-t*.022
     save(640,293,zoom);c.translate(-640+(i===0?0:t*27-76),-293)
     const path1=x=>247+50*cos(.012*x+1.3)-x*.033
     wall(-240,1510,path1,.42)
     for(const x of [174,651,1110])tower(x,path1(x)+12,.43,t,'flag')
     ridge(327,39,'#71a35b',8)
     const path2=x=>409+63*sin(.008*x-.4)
     wall(-240,1510,path2,1.29)
     tower(610,path2(610)+94,1.12,t,i?'flag':'smoke',t+1)
     tower(1230,path2(1230)+79,.84,t,'flag')
     end()
     birds(t-11)
     forestEdge(t)
     if(i===0)question(894,163,.85,t)
     else badge('ばんりのちょうじょう',639,465,(t-.8)*1.6,yellow,44)
   }else if(i===2){
     const offset=t*163
     const curve=x=>331+87*sin((x+offset)*.009)+37*cos((x+offset)*.016)
     wall(-120,1400,curve,.87)
     for(let j=0;j<8;j++){
       const x=j*361-offset
       if(x>-170&&x<1440)tower(x,curve(x)+42,.67,t,'flag')
     }
     forestEdge(t)
     const p=ease((t-.51)/2.86)
     line([160,476,160+960*p,476],cream,15)
     line([160,476,160+960*p,476],coral,7)
     for(const x of [160,160+960*p])dot(x,476,13,yellow,cream,4)
     badge('あわせて 2まんキロ いじょう',640,459,(t-2.56)*1.8,yellow,39)
   }else if(i<=4){
     const curve=x=>419+42*cos(x*.012)
     wall(-100,1380,curve,1.06,night)
     for(const x of [134,1119])tower(x,curve(x)+65,.69,t,night?'night':'flag')
     const age=t-(night?1.66:.62)
     tower(617,516,1.42,t,night?'fire':'smoke',age)
     if(!night){
       badge('あぶない！',298,211,pop((t-.21)*2)*(1-ease((t-1.62)*2)),coral,40)
       badge('ひるは けむり',953,236,(t-1.97)*1.5,cream,39)
     }else badge('よるは ひ',301,245,(t-2.04)*1.5,yellow,43)
     forestEdge(t,night)
   }else{
     const curve=x=>369+58*cos(x*.008+1)
     wall(-90,1410,curve,.9,true)
     const xs=[172,605,1059]
     for(let j=0;j<3;j++){
       const x=xs[j],y=curve(x)+58,age=t-.2-j*1.46
       tower(x,y,.89,t,'fire',age)
       if(j<2&&age>.36){
         const u=xs[j+1],v=curve(u)+58,p=clamp((age-.36)/1.1)
         const pt=q=>[mix(x+44,u-41,q),mix(y-207,v-207,q)-76*sin(PI*q)]
         for(let k=0;k<p*18;k++)dot(...pt(k/18),5,cream)
         spark(...pt(p),23,t)
       }
     }
     forestEdge(t,true)
     badge('あいずの リレー',640,474,(t-3.39)*2,yellow,42)
   }
 }
 // The city and the forest. The same hillside is shown in section during planting.
 function summit(x,y,s,lit=true){
   save(x,y,s)
   const rock=pathD('M-294 447L-261 335L-197 253L-184 208L-155 178L-134 174L-89 90L-75 47L-42 25L-19 -5L12 -8L27 14L41 21L58 59L89 92L113 165L148 192L175 265L207 301L233 383L277 447Z',lit?'#32765e':'#4b8490')
   c.clip(rock)
   pathD('M-231 364L-132 230L-122 179L-75 107L-39 74L-35 33L-4 -12L77 -23L115 54L185 74L42 199L8 265L-74 360Z',lit?'#41915d':'#6aaba4')
   pathD('M-6 1L-35 113L-8 93L-62 197L-4 132L23 158L-47 277L78 145L36 247L120 192L72 335L205 214L39 -10Z',lit?'#72a850':'#7ab3a7')
   for(let j=0;j<25;j++){
     const x=-152+rand(j+9)*313,y=42+rand(j)*213
     polygon([x,y,x-20,y+60,x-48,y+136,x+8,y+38],j%2?'#d1db9288':'#1b4b4a61')
   }
   for(let j=0;j<94;j++)dot((rand(j+6)-.5)*444,rand(2*j+4)*333,rand(j)*8+2,j%2?'#d3ed895c':'#1d564f63')
   end()
 }
 function andes(t){
   box(0,0,W,H,cream);sky(t)
   ridge(257,126,'#87bfbb',3)
   summit(245,145,.99,false);summit(1157,145,1.23,false)
   summit(436,166,.83,false)
   summit(604,132,.91);summit(746,47,1)
   for(let j=0;j<4;j++){
     save(-214+j*473+19*t,206+46*(j%3),.8)
     pathD('M-225 12Q-170 -8 -121 -4C-69 -57 -22 -61 25 -15Q73 -37 125 -2Q202 -3 269 10Q22 36 -225 12Z','#f5ffeede')
     line([-75,30,100,30],'#fbfff2a8',8);end()
   }
   ridge(403,80,'#3e8961',1)
   ridge(476,106,'#206052',2)
 }
 function stoneBlock(x,y,w,h,seed){
   const color=['#bbb598','#c9c398','#999b83','#c3b592','#e3d29e','#aaa78b'][Math.floor(rand(seed)*6)]
   box(x,y,w,h,color,h*.14,'#62695d',1.9)
   line([x+w*.13,y+h*.14,x+w*.91,y+h*.13],'#fff1c38a',max(1,h*.11))
   line([x+w*.07,y+h*.87,x+w*.92,y+h*.84],'#655d5248',max(1,h*.13))
 }
 function sanctuary(x,y,s,k=1,roof=false){
   save(x,y,s)
   oval(-3,-1,109,17,'#23372e46')
   // Trapezoidal openings. Show the stone wall rising course by course.
   for(let j=0;j<6;j++){
     const p=ease((k-j*.12)/.2)
     if(!p)continue
     save(0,-104*(1-p));c.globalAlpha=p
     const left=-81+j*1.6,w=157-j*3.2,yy=-20-j*20
     polygon([left+w,yy,left+w+37,yy-15,left+w+37,yy+4,left+w,yy+19],'#787c6c',forest,1)
     const parts=j%2?[0,.19,.49,.79,1]:[0,.32,.66,1]
     for(let i=0;i<parts.length-1;i++){
       let dx=parts[i]*w
       stoneBlock(left+dx,yy,(parts[i+1]-parts[i])*w,20,j*15+i)
     }
     end()
   }
   const doors=ease((k-.5)/.36)
   if(doors>0){
     save();c.globalAlpha=doors
     polygon([-26,0,-19,-80,17,-80,25,0],ink)
     polygon([-26,0,-19,-80,-11,-80,-17,0],'#625850')
     for(const a of [-52,48])polygon([a-10,-51,a-8,-84,a+8,-84,a+10,-51],'#3b4644')
     end()
   }
   if(roof&&k>.75){
     save(0,-88*(1-ease((k-.75)/.25)));c.globalAlpha=ease((k-.75)/.25)
     polygon([-81,-121,-3,-196,76,-121],'#c5b994',brown,2)
     polygon([-94,-115,-5,-204,35,-219,121,-133,81,-115,-5,-188],'#cc9140',brown,2)
     for(let i=0;i<9;i++)line([-1+4*i,-196-i*1.4,78+5*i,-116-i*2],'#f4ce72',3)
     end()
   }
   end()
 }
 function terraces(t){
   pathD('M-50 587L140 413L282 351L494 330L687 260L800 279L966 355L1207 574Z','#749147')
   for(let i=0;i<9;i++){
     const x=548-i*64,w=270+i*64,y=284+i*32
     polygon([x,y,x+w,y-11,x+w+24,y+21,x-20,y+32],'#83826a','#5f6959',2)
     polygon([x,y,x+44,y-20,x+w-27,y-31,x+w,y-11],i%2?'#9ec355':'#b0ca60')
     line([x,y,x+w,y-11],'#cbe375',4)
     for(let j=0;j<(w-16)/34;j++)line([x+j*34,y+2-j*365/w,x+j*34-4,y+18-j*365/w],'#625f51',2)
   }
   for(let j=0;j<3;j++){
     const y=328+j*48
     polygon([365-j*75,y-12,870+j*88,y-22,967+j*77,y+44,319-j*70,y+35],'#a1bb54','#628345',3)
     for(let i=0;i<6;i++)sanctuary(440+i*84+j*26,y+i%2*10,.39+j*.06,1,(i+j)%5===0)
   }
   pathD('M-80 595L122 469L347 430L564 449L750 540L976 557Z','#acbe50')
   sanctuary(303,450,.78,1,true)
   for(let j=0;j<4;j++){
     const y=470+j*26,x=91-j*53
     polygon([x,y,x+334,y-4,x+372,y+21,x-63,y+25],'#8f8f71','#545E51',2)
     line([x,y-3,x+334,y-6],'#c4dc67',8)
     polygon([x+354,y-2,x+586,y-31,x+612,y-13,x+399,y+18],'#838a6d','#4c6752',2)
     line([x+354,y-3,x+586,y-34],'#bcda63',7)
   }
   for(let i=0;i<7;i++)line([465+13*i,459+13*i,535+13*i,455+13*i],'#d8c793',10)
 }
 function llama(x,y,s,t){
   save(x,y,s)
   oval(-1,39,199,60,'#85ad46')
   oval(-4,3,87,12,'#203e4345')
   for(const a of [-51,-29,29,44]){
     line([a,-63,a-5,-6],a%2?'#e2c794':'#ffe6b7',14)
     oval(a,-4,10,6,brown)
   }
   oval(62,-103,12,26,cream,null,0,.58+sin(t*4)*.12)
   oval(0,-88,74,44,'#e4ca9f')
   for(let i=0;i<8;i++)dot(-55+15*i,-99+7*cos(i),24,cream)
   line([-45,-87,-57,-169],'#f3d8aa',49)
   line([-55,-85,-65,-169],cream,32)
   save(-63,-183,1,sin(t*1.7)*.084)
   for(let i=0;i<2;i++){
     oval(-18+i*33,-32,8,24,cream,brown,2,i?.25:-.19)
     oval(-18+i*33,-34,4,14,'#fcaf8b',null,0,i?.25:-.19)
   }
   oval(0,0,34,32,cream)
   oval(-23,11,25,18,'#d9b787')
   if(sin(t*3)>.94)line([-11,-8,-2,-8],ink,3)
   else{dot(-6,-8,5,ink);dot(-7,-10,1.6,cream)}
   oval(8,6,8,5,'#ffb693')
   oval(-34,6,6,4,brown)
   pathD('M-34 9Q-32 21 -21 15',null,brown,2.5);end()
   box(-27,-125,73,66,coral,5,cream,3)
   for(let i=0;i<3;i++)box(-25,-115+i*18,69,8,i===1?yellow:teal)
   for(let i=0;i<5;i++)dot(-19+14*i,-57,5,i%2?cream:yellow)
   end()
 }
 function flowerBank(t){
   for(let j=0;j<2;j++){
     thicket(j*1280,560,.92,j+14)
     for(let i=0;i<6;i++)blossom(25+j*1213+(j?-1:1)*i*31,495+rand(i)*44,.5+.18*rand(i+2),i+sin(t+i)*.24)
   }
 }
 function sprout(x,y,t){
   if(t<=0)return
   const h=ease(t*.75)
   save(x,y,pop(t*1.66),.085*sin(t*3+x),h)
   line([0,1,0,-61],forest,6)
   for(let i=0;i<4;i++){
     save(0,-12-i*13,(i%2?-1:1)*(.72+.3*h),.12*sin(t+i),1)
     pathD('M0 0Q0 -32 32 -28Q29 1 0 0Z',i%2?'#79ba3b':'#399a49',forest,2)
     line([1,-2,25,-22],'#e3e675',2);end()
   }
   end()
 }
 function field(t,grow){
   andes(t)
   pathD('M-10 92L1066 552L1320 555L1317 741L-10 741Z','#bb7444')
   for(let i=0;i<92;i++){
     const x=rand(i*6)*961,y=mix(x*.428+125,546,rand(i*9+3))
     oval(x,y,4+rand(i+6)*14,3+rand(i)*6,i%2?'#94543594':'#e69b5c',null,1,rand(i))
   }
   line([-10,92,1066,552],'#b8ce5a',12)
   for(let j=0;j<5;j++){
     const x=123+j*187,y=149+j*80,time=grow?6:t-.2-(4-j)*.68
     if(time<0)continue
     const p=ease((time-.22)/.55)
     polygon([x,y,x+187*p,y,x+187*p,y+80*p],'#e79355')
     for(let i=0;i<4;i++){
       const b=ease((time-i*.128)/.44)
       if(!b)continue
       save(0,-100*(1-b));c.globalAlpha=b
       stoneBlock(x+154,y+60-i*20,35,20,j*6+i);end()
     }
     line([x,y-2,x+p*159,y-2],p>.93?'#abc54e':'#ed9f4e',10)
     if(grow)for(let k=0;k<3;k++){
       const age=t-.12-.19*k-j*.22
       if(age<=0)continue
       const px=x+30+k*49
       save(px,y+2,1,0,ease(age*.84))
       pathD('M0 0Q-5 14 0 21T-3 43M0 17L-13 25M1 27L9 33',null,'#fbcf90',3)
       end()
       sprout(px,y-3,age)
     }
   }
   if(grow){
     badge('だんだんばたけ',813,139,(t-2.17)*1.64,yellow,46)
     for(let i=0;i<9;i++)if(t>2)spark(252+i*92,73+i*39+15*sin(t+i),12,t,cream)
   }else badge('たいらに！',835,149,(t-2.62)*1.55,cream,42)
   flowerBank(t)
 }
 function site32(i,t){
   if(i===3||i===4){field(t,i===4);return}
   andes(t)
   if(i===2){
     ridge(407,62,'#779b4b',6)
     pathD('M-30 542Q516 382 1312 450V593H-30Z','#b1c656')
     sanctuary(934,398,1.06,ease(t/2.34),true)
     sanctuary(302,437,1.12,ease((t-.32)/2.82))
     sanctuary(596,493,1.82,ease((t-.49)/3.89),true)
     badge('いしの まち',867,124,(t-2.83)*1.45,yellow,42)
     flowerBank(t);return
   }
   save(640,339,i===1?1.06-t*.02:1+.01*t)
   c.translate(-640,-339);terraces(t);end()
   birds(t-11)
   if(i===0){
     thicket(1064,555,1.17,14)
     llama(1043,539,1.09,t)
     question(315,154,.82,t)
   }else if(i===1){
     badge('2430 メートル',336,168,(t-.46)*1.65,cream,39)
     badge('マチュ・ピチュ',639,465,(t-2.16)*1.62,yellow,47)
   }else{
     thicket(1196,459,1.03,55);thicket(1102,532,1.32,45)
     llama(971,542,.62,t)
     badge('いしの まち',386,262,(t-.4)*1.8,cream,36)
     badge('もり',1081,354,(t-1.87)*1.68,'#b4e474',39)
     for(let j=0;j<7;j++)if(t>2.85)spark(405+rand(j)*607,96+rand(j+6)*303,21,t,cream)
   }
   flowerBank(t)
 }
 // New York Harbor. Coordinates of the sculpture are relative to the flame's height.
 function colorStep(a,b,p){
   return 'rgb('+[1,3,5].map(j=>Math.round(mix(parseInt(a.slice(j,j+2),16),parseInt(b.slice(j,j+2),16),p))).join(',')+')'
 }
 function monument(x,y,s,p,t,old=false){
   const sea=colorStep('#c4693e','#56bca2',p),sun=colorStep('#ec9253','#92dcc1',p)
   const pale=colorStep('#ffd58d','#b3efd4',p),shadow=colorStep('#92442e','#2a8b81',p)
   const deep=colorStep('#572e30','#185967',p)
   save(x,y,s)
   // Tapered masonry pedestal and upper viewing platform.
   polygon([-112,404,112,404,152,660,-152,660],'#dec29b','#7e6259',3)
   for(let j=0;j<8;j++)box(-108-j*4,423+j*27,216+j*8,3,'#a07d68')
   box(-137,411,274,16,'#aa725c',2,brown,2)
   box(-126,427,252,53,'#eed3ae',2,brown,2)
   for(let j=0;j<12;j++)box(-111+j*19,437,11,32,'#735751',2)
   box(-134,477,268,12,'#ab8067',2,brown,2)
   for(const j of [-1,1])box(j*96-14,487,28,152,'#f4daba',4,'#bb9264',3)
   box(-99,395,198,16,'#b68a70',2,brown,2)
   box(-87,383,174,15,'#f3d6b2',2,brown,2)
   // Robe, recessed folds, and fall of the fabric over the left shoulder.
   pathD('M-12 125L21 125L28 165L64 180Q85 203 77 246L62 267L72 328L65 372L80 386L-68 386L-57 358L-62 310L-54 246L-74 185L-31 162L-13 159Z',sea,deep,3)
   pathD('M-38 183Q-18 214 5 221Q28 202 41 164L64 180Q45 219 19 228Q-11 269 -59 269L-51 237Z',sun)
   pathD('M-45 168Q-32 205 4 216L-10 206L-1 201Q-34 181 -30 162ZM-57 253Q8 226 41 179Q21 230 -52 273Z',shadow)
   pathD('M-56 283Q0 238 48 212Q7 252 -37 284L-29 381L-49 381Z',sun)
   pathD('M-38 379L-38 303L-18 263Q-38 310 -19 374L-2 381L-17 360L2 269L22 380ZM21 382L25 288L50 243L40 301L54 370L60 382Z',shadow)
   pathD('M7 301L11 265L28 246Q16 294 18 346L26 374L16 369ZM-62 321L-52 278L-51 347Z',pale)
   pathD('M58 204Q35 243 11 262T-43 293M41 213Q5 254 -38 268M-52 180Q-39 207 -19 213M-13 282L-23 326L-14 369',null,deep,2.4)
   pathD('M50 169Q84 166 89 211L97 239L76 265L58 260Z',sea,deep,3)
   // Upright torch in her right hand, viewer's left.
   pathD('M-38 179L-67 193L-83 152L-89 80L-67 74L-55 134Z',sun,deep,3)
   pathD('M-78 88L-72 92L-66 141L-54 162L-65 180L-78 153Z',sea)
   pathD('M-36 156L-64 145L-75 155L-86 154L-81 190L-69 208L-45 198L-24 165Z',sea,deep,3)
   pathD('M-77 167Q-54 193 -32 165M-67 196L-42 178',null,deep,3)
   box(-87,51,16,58,shadow,3,deep,2)
   box(-96,67,19,24,sun,6,deep,2)
   for(let j=0;j<3;j++)line([-94,72+j*5,-83,72+j*5],shadow,1.7)
   oval(-71,77,6,11,sun,deep,2,.33)
   polygon([-101,39,-57,39,-67,62,-90,62],sun,deep,2)
   for(let j=0;j<5;j++)line([-96+8*j,45,-88+4*j,57],shadow,2)
   box(-106,38,54,7,sea,1,deep,2)
   box(-91,58,24,7,sea,1,deep,2)
   halo(-79,21,48+3*cos(3*t),old?'#ffd58665':'#fff7aeca')
   pathD('M-91 37Q-104 23 -89 12Q-83 9 -85 -4Q-72 -1 -74 11Q-61 7 -62 1Q-52 22 -69 37Z',old?sun:gold,old?deep:'#c86a1a',2)
   pathD('M-87 34Q-93 21 -79 14L-79 21L-67 14Q-69 29 -78 35',old?pale:'#fff8c0')
   // Hair, neck and face.
   pathD('M-26 111Q-34 93 -11 86L17 84Q38 91 34 120L36 142L26 159L13 146L-15 146L-25 153Z',shadow,deep,3)
   oval(1,124,28,33,sun,deep,2.5)
   pathD('M19 101Q24 123 13 148L22 144L29 122L26 110Z',sea)
   pathD('M-26 118Q-16 120 -4 104Q9 116 31 115L28 93L-28 94Z',shadow,deep,2)
   pathD('M-21 121L-14 119L-6 121M4 121L11 119L19 122M-1 126L-5 135L-1 136M-7 143Q-2 141 5 143',null,deep,1.9)
   for(const j of [-13,10]){
     oval(j,125,4.7,2.8,pale);dot(j,125,1.9,deep)
   }
   // Seven rays and the windowed band.
   for(let i=-3;i<=3;i++){
     save(2,111,1,i*.447)
     polygon([-7,-27,0,-75,7,-27],sun,deep,2)
     polygon([0,-32,0,-70,5,-32],shadow)
     end()
   }
   pathD('M-33 106Q-31 75 1 75Q33 75 36 106Q0 91 -33 106Z',sea,deep,2.8)
   for(let j=-4;j<=4;j++){
     save(1+7*j,86+j*j*.59,1,j*.13)
     box(-2,-4,4,9,deep,1);end()
   }
   pathD('M-33 107Q0 92 35 107',null,pale,3.5)
   // The tablet is cradled in her left hand.
   save(62,228,1,.26)
   box(-27,-44,63,88,shadow,3,deep,3)
   box(-30,-47,59,86,sea,3,deep,2.5)
   line([-27,32,-27,-44,23,-44],pale,3)
   for(let i=0;i<3;i++)line([-17,-28+i*10,15-i*3,-28+i*10],shadow,3)
   end()
   pathD('M78 220Q91 205 97 216L90 236Q80 245 69 235L66 225Z',sun,deep,2.6)
   pathD('M72 231Q89 248 98 227Q107 252 89 267L59 273L38 255L19 254L21 237Z',sea,deep,3)
   pathD('M30 240Q75 266 90 246M29 245Q58 274 83 260',null,sun,3)
   if(!old)spark(-61,13,10,t,cream)
   end()
 }
 function port(t,evening=false){
   box(0,0,W,H,cream)
   if(evening)nightSky(t);else sky(t)
   const near=evening?'#224159':'#44899a',far=evening?'#32486b':'#88bcc5'
   for(let n=0;n<2;n++)for(let j=0;j<23;j++){
     const x=-13+59*j+n*22,h=(n?62:98)+rand(j+6*n)*105,y=451-h
     const color=n?near:far
     box(x,y,54,h,color,2)
     if(j%5===2){
       box(x+7,y-27,40,32,color,3)
       box(x+16,y-52,23,32,color,2)
       line([x+27,y-83,x+27,y-32],color,4)
     }
     if(n)for(let i=0;i<4;i++)for(let k=0;k<h/21;k++){
       if(rand(i*37+k+j)>.47)box(x+6+12*i,y+12+k*20,6,10,evening?'#ffda87':'#a6dbe0')
     }
   }
   water(t,437,evening?'#19395d':'#2b96af')
   if(evening){
     box(0,437,W,H-437,'#1b375889')
     for(let i=0;i<36;i++)box(rand(i)*W+sin(i+t)*8,439+rand(i+5)*69,22,3,'#ffe2918e',1)
   }
 }
 function ferry(x,y,s,t){
   save(x,y,s,.022*sin(t*2))
   for(let j=0;j<4;j++)oval(-89-j*22,0+cos(j+t*4)*2,38+j*11,4,cream)
   polygon([-117,-34,119,-34,79,0,-97,0],navy)
   line([-101,-9,90,-9],coral,8)
   box(-92,-70,163,36,cream,4)
   box(-42,-91,90,24,cream,4)
   for(let i=0;i<9;i++)box(-86+17*i,-61,13,17,teal,2)
   box(-39,-85,76,11,navy,2)
   line([0,-91,0,-122],ink,4)
   polygon([0,-122,-30,-116,-1,-108],coral)
   end()
 }
 function steamer(t){
   box(0,0,W,H,cream);sky(t,true)
   water(t,346)
   const x=919-t*105,y=409+7*sin(t*2.7)
   save(x,y,1,.029*sin(t*2.15))
   for(let j=0;j<10;j++)oval(208+25*j,j+sin(t*4+j)*5,54,7-j*.5,'#f3fffdbd')
   for(let j=0;j<13;j++){
     const a=(j+t*5%1)/13
     save();c.globalAlpha=1-a
     dot(15+a*214,-198-a*75,15+19*a+3*sin(j+t),'#7d8187');end()
   }
   for(let i of [-132,120]){
     line([i,-80,i,-271],brown,8)
     line([i-50,-218,i+50,-218],brown,6)
     line([i-105,-61,i,-270,i+88,-72],brown,2)
     line([i-68,-68,i,-220,i+58,-68],brown,2)
     for(let j=0;j<3;j++)box(i+3+j*16,-270,16,29,['#21498a',cream,coral][j])
   }
   box(-5,-194,43,128,'#e89649',4,ink,4)
   box(-10,-199,52,29,navy,3)
   box(-89,-132,172,67,cream,3,brown,3)
   for(let j=0;j<6;j++)box(-78+j*27,-121,17,29,navy,3)
   for(let j of [-2,-1,1,2]){
     const a=j*57+(j>0?38:-88)
     box(a,-124,50,47,'#d59648',2,brown,3)
     line([a+3,-119,a+46,-82],'#f4cc79',6)
     line([a+3,-83,a+46,-119],'#f4cc79',6)
   }
   pathD('M-266 -85L226 -85L202 -21Q182 1 137 1H-156Q-222 0 -266 -85Z',navy,ink,4)
   line([-248,-71,221,-71],cream,6)
   line([-197,-16,197,-16],coral,12)
   for(let j=0;j<15;j++)dot(-194+j*28,-45,7,'#ffe8a2')
   end()
   birds(t-7)
   badge('フランス',1032,106,(t-.25)*2,cream,42)
   badge('アメリカ',211,162,(t-1.49)*1.8,cream,42)
   badge('うみを わたって',650,486,(t-2.47)*1.45,yellow,38)
 }
 function copperPanel(x,y,t,p){
   save(x,y)
   dot(0,5,154,'#20506c44');dot(0,0,151,cream,navy,5)
   save();dot(0,0,137,cream);c.clip()
   const shade=colorStep('#9c4834','#167e74',p)
   const light=colorStep('#ffb15c','#a2edcc',p)
   const hue=colorStep('#cd7243','#55bea3',p)
   box(-140,-140,280,280,grad(-150,300,shade,light,hue,shade))
   for(let j=0;j<3;j++){
     const y=-82+80*j
     line([-144,y,144,y],shade,4)
     line([-144,y+4,144,y+4],light,4)
     for(let i=-3;i<=3;i++){
       dot(39*i,y+18,5,shade)
       dot(39*i,y+15,4,light)
     }
   }
   for(let j=0;j<94;j++)dot(rand(j)*270-137,rand(j+234)*264-132,rand(j)*2+1,'#47263822')
   const dx=-347+(t*107)%673
   polygon([dx-12,-150,dx+32,-150,dx+139,150,dx+95,150],'#fffcda45')
   end();end()
 }
 function site33(i,t){
   if(i===2){steamer(t);return}
   if(i===3||i===4){
     const p=i===3?0:ease((t-.46)/3.35)
     box(0,0,W,H,grad(0,556,'#63bbd9','#aeebe5','#e5f6d4'))
     for(let j=0;j<13;j++){
       const x=(t*(i===3?57:175)+rand(j)*1846)%1846-292
       save(x,48+rand(j+21)*420,rand(j+13)*.56+.46)
       pathD('M-158 20H72Q140 20 117 -29Q96 -55 79 -29Q68 -4 90 -4',null,'#ffffffaa',8)
       line([-53,44,188,44],'#fff9e9a0',8);end()
     }
     monument(552,39,1.31,p,t,true)
     copperPanel(952,251,t,p)
     badge(i===3?'どう':'くうきに ふれる',953,77,(t-.41)*1.45,cream,39)
     badge(p>.51?'みどりいろ':'ちゃいろ',951,462,i===3?(t-2.26)*1.65:(p>.51?(t-2.13)*1.7:1-ease((t-1.4)*1.4)),p>.51?'#b0edac':yellow,41)
     if(i===4&&p>.8)for(let j=0;j<5;j++)spark(783+rand(j+14)*303,121+rand(j+3)*236,18,t,cream)
     return
   }
   const evening=i===5
   port(t,evening)
   if(i===1){
     save();box(205,249,834,224,null);c.clip()
     thicket(627,462,1.5,7);end()
     oval(621,469,385,22,'#155e5b')
     box(269,468,703,15,'#906c56',6)
     box(464,391,319,77,'#96684e',3,navy,3)
     for(let i=0;i<13;i++)box(477+i*23,406,14,30,'#51373a',6)
     monument(621,42,.58+t*.009,1,t)
     ferry(64+t*68,511,.75,t)
     badge('じゆうの めがみぞう',956,198,(t-1.92)*1.59,cream,38)
   }else{
     const s=i===0?1.07+t*.022:1.18-t*.022
     monument(633,42,s,1,t)
     ferry(157+t*38,522,.67,t)
     if(i===0){
       question(906,178,.93,t)
       save(0,69);birds(t-11);end()
     }
     else{
       if(t>.51){
         const p=ease((t-.51)*1.72)
         for(let j=0;j<9*p;j++)dot(368+j*16,139-j*8,5,yellow)
       }
       badge('たいまつ',270,169,(t-.51)*1.72,yellow,39)
       for(let j=0;j<7;j++)spark(496+rand(j)*155,19+rand(j+167)*92,9+rand(j+70)*8,t,cream)
       ferry(929+t*40,504,.5,t+.71)
     }
   }
 }
 return {site31,site32,site33}
}
