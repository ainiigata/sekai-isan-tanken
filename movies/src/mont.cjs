// モン・サン・ミシェルとその湾。島を定点にして潮位と砂地の関係を図解する。
module.exports=({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge})=>{
 const slate='#34455d', shadow='#806352', pale='#f4d598', copper='#bd6a3c', wing='#fef8e3'
 function caption(s,x,y,p,size=35){
   if(p<=0)return
   save(x,y,pop(p))
   const w=s.length*size+65
   box(-w/2,-size*.83,w,size*1.64,navy,size,cream,5);text(s,0,-2,size,cream);end()
 }
 function gull(x,y,s,t,d=1){
   save(x,y,s*d,0,s)
   const a=-16+26*sin(5.7*t)
   pathD('M-50 '+(a+6)+'Q-18 '+(a-24)+' 0 -1Q25 '+(a-24)+' 49 '+(a+2)+'Q22 '+(a-8)+' 0 9Q-20 '+(a-8)+' -50 '+(a+6),wing,'#394b65',2.5)
   oval(0,2,11,6,wing);dot(9,0,5,wing);dot(11,0,1,ink);line([14,1,19,2],yellow,2)
   end()
 }
 function distance(t,evening){
   box(0,0,W,H,evening?grad(0,364,'#6285cd','#efa6a6','#ffeb9b'):grad(0,359,'#3eace1','#a0e3ef','#fff5cc'))
   const x=evening?312:1036,y=evening?179+t*9:119+7*sin(.5*t)
   for(let j=3;j>=0;j--)dot(x,y,57+j*21,j?'#fff6b32b':'#fff9bb')
   for(let j=0;j<8;j++){
     save((j*280+t*(j%3+1)*11)%1950-340,90+184*rand(j+16),.74+.67*rand(j))
     pathD('M-140 7Q-115 -11 -68 -5Q-42 -59 -5 -27Q30 -97 76 -27Q108 -29 117 -4Q148 -9 159 7Z',evening?'#ffe5d4bd':'#fffaf4cb')
     oval(15,17,65,4,'#fff9d796');end()
   }
   pathD('M-5 326Q85 318 158 344Q243 314 371 349Q494 326 589 347Q719 326 860 333Q1025 309 1119 322Q1212 294 1286 314V397H-5Z',evening?'#917390':'#6e9eae')
   pathD('M-12 337L136 345L249 329L333 343L567 329L815 332L905 347L1036 338L1163 328L1292 322V360H-12Z',evening?'#725f80':'#477e9b')
 }
 function glass(x,y,h,w,lit){
   save(x,y,w,0,h)
   pathD('M-.5 0V-.7Q-.5 -.89 0 -1Q.5 -.89 .5 -.7V0Z',lit?'#ffdb62':'#42445b')
   end()
 }
 function slab(x,y,w,h,base,light=true){
   box(x,y,w,h,base)
   box(x+w*.74,y,w*.26,h,'#5d443e47')
   box(x,y,w,4,light?'#fae6b1':'#d1a372')
   for(let i=0;i<6;i++){
     const u=x+3+rand(i+13*x)*(w-12),v=y+6+rand(i*x+23)*(h-9)
     box(u,v,7,3,i%2?'#fbdfa64f':'#8050394c')
   }
 }
 function house(x,y,s,j,night){
   save(x,y,s)
   let high=37+8*rand(j)
   slab(-26,-high,51,high,['#e4c294','#e9d9b0','#f7daa5','#d4a584'][j%4])
   box(12,-high-19,7,18,'#a66145')
   pathD('M-31 -40L-13 -63H18L32 -40Z',j%5===0?copper:slate)
   pathD('M18 -63L32 -40H10Z','#10294156')
   pathD('M-10 -41V-48L-3 -56L5 -48V-41Z',cream)
   box(-5,-49,5,7,slate)
   for(let k=-1;k<=1;k++)for(let n=0;n<2;n++){
     box(k*13-3,-31+n*17,6,10,night&&rand(j+k*5+n)>.23?yellow:slate)
   }
   end()
 }
 function abbey(t,night){
   // 鐘楼、尖塔と金色の大天使像
   slab(-123,-226,256,92,'#d4a774')
   slab(-146,-248,283,86,'#f3cf91')
   for(let j=-4;j<=4;j++)glass(j*28,-186,40,14,night)
   pathD('M-153 -247L-116 -287L107 -287L151 -247Z',slate)
   pathD('M-119 -287L-68 -287L-99 -247H-154Z','#496682')
   slab(-83,-282,181,47,pale)
   pathD('M-97 -283L-71 -304H83L117 -283Z','#293d50')
   for(let j=-3;j<=3;j++){
     const x=j*25
     glass(x,-253,19,11,night)
     pathD('M'+(x-7)+' -282l6 -15l6 15Z','#d4a672')
     box(x+10,-270,6,59,'#ffe9bd')
   }
   slab(-25,-336,51,64,'#e6bd88')
   for(let k=-1;k<=1;k++)glass(k*12,-293,29,8,night)
   for(let d of [-1,1]){
     box(23*d-4,-339,8,59,'#f9d493')
     pathD('M'+(23*d-4)+' -337l4 -25l5 25Z',slate)
   }
   pathD('M-21 -332L-10 -362L0 -416L9 -363L23 -332Z','#163957')
   pathD('M-20 -332L-10 -362L0 -416L0 -332Z','#476986')
   line([0,-410,0,-423],yellow,3)
   dot(0,-427,3.8,yellow)
   pathD('M-3 -426L-12 -433Q-11 -421 -4 -420L-6 -412H4L3 -423L13 -433Q3 -430 -3 -426Z',yellow,'#bb7735',1)
   spark(3,-427,10,t,cream)
   for(let j=-1;j<=1;j+=2){
     const x=j*144
     slab(x-14,-255,28,107,'#dcb889')
     pathD('M'+(x-17)+' -254l17 -31l17 31Z',slate)
     glass(x,-217,19,8,night)
     box(x-16,-207,33,6,'#f4cd9b')
   }
   for(let j=-5;j<=5;j++){
     const x=22*j
     pathD('M'+(x-6)+' -158V-238l3 -23l4 24l9 79Z',j<1?'#f4deab':'#dfb785')
   }
   slab(-123,-182,124,39,'#caa879');slab(4,-176,146,31,'#cfad89')
   for(let k=-8;k<9;k++)box(k*14,-171,5,11,night?yellow:slate)
 }
 function isle(x,y,s,t,night,close=false){
   save(x,y,s)
   pathD('M-393 0L-337 -55L-257 -71L-241 -108L-205 -121L-151 -179L47 -196L155 -181L206 -125L254 -102L284 -75L335 -59L406 0Z','#62606a')
   pathD('M-364 -9L-315 -57L-236 -82L-187 -134L-143 -176L-98 -150L-176 -110L-204 -64L-308 -16Z','#a9816a')
   pathD('M-267 -46L-159 -140L-90 -150L-115 -56Z','#ba9271')
   for(let j=0;j<18;j++){
     let x=j*28-232,y=-126+abs(x)*.22
     dot(x,y,28+rand(j)*13,j%3===0?'#4c9747':'#36784b')
     dot(x-4,y-18,12+rand(j)*14,'#8ba544')
   }
   abbey(t,night)
   for(let row=0;row<3;row++)for(let j=-4-row;j<=4+row;j++){
     let xx=j*46+((row%2)*10),yy=-119+row*40+abs(j)*9
     house(xx,yy-12*rand(row*14+j),.73+rand(j+row)*.37,row*23+j+8,night)
   }
   if(!close){
     slab(-304,-56,620,58,'#caa37d')
     for(let k=0;k<48;k++){
       let u=k*13-306
       box(u,-65,8,10,'#efc99a')
       if(k%2===0)box(u,-45,4,12,'#715041')
     }
     for(let k=-3;k<=3;k++){
       const u=k*103
       save(u,0)
       slab(-23,-79,47,83,'#d2ae88')
       box(-29,-77,57,8,'#f4db9e')
       if(k!==0)pathD('M-29 -77L0 -111L29 -77Z',slate)
       for(let j=-1;j<=1;j++)box(j*12-2,-60,4,11,night?yellow:slate)
       if(k===0)pathD('M-17 4V-19Q-17 -48 0 -48Q17 -48 17 -19V4Z','#432d2b')
       end()
     }
     for(let q=0;q<34;q++){
       const u=q*22-362
       oval(u,1,17+rand(q)*15,8+rand(q+8)*8,q%2?'#8a7567':'#554c51')
     }
   }
   if(night){
     for(let j=0;j<18;j++)spark(rand(j+5)*413-207,-40-rand(j+7)*108,5,t+j,yellow)
   }
   end()
 }
 function shore(t,q,night){
   const y=347+q*262
   box(0,349,W,371,grad(347,210,'#bc936d','#e9bd85','#f9dba0'))
   pathD('M490 321Q258 436 43 445Q484 461 364 559H280Q441 476 7 465L-5 412Q293 411 490 321Z','#79bcc4')
   for(let j=0;j<61;j++){
     const x=W*rand(j+2),yy=350+rand(j+194)*205
     oval(x,yy,19+31*rand(j+1),2+2*rand(j),'#b979454d')
     if(j%5===0){
       oval(x,yy,8,4,'#9f614d',null,0,.25);oval(x,yy-2,6,3,cream,null,0,.25)
     }
   }
   // 先端は高低差を見せるためにうねりながら移動。
   save();c.beginPath();c.moveTo(-12,347)
   for(let x=-12;x<W+18;x+=12){
     c.lineTo(x,y+6*cos(t*3+x*.02)+8*sin(x*.013-t)+3*cos(t*2+x*.051))
   }
   c.lineTo(1300,346);c.closePath()
   paint(grad(345,215,...(night?['#7597b5','#5795a9','#3c5f86']:['#3b8cc0','#34b7c4','#61d9c6'])))
   c.clip()
   for(let j=0;j<103;j++){
     const a=rand(j+6),x=W*rand(j+200)+12*sin(t*3+j),yy=347+215*a
     oval(x,yy,10+rand(j)*43,1.2+a*1.95,j%3?'#ecfcf890':'#20577170')
     if(night&&j<50)oval(304+125*sin(j+t*.25),yy,12+rand(j)*22,2,'#ffdc7b9a')
   }
   end()
   if(q>.05&&q<1){
     c.beginPath()
     for(let x=-12;x<W+18;x+=12){
       const yy=y+6*cos(t*3+x*.02)+8*sin(x*.013-t)+3*cos(t*2+x*.051)
       c.lineTo(x,yy)
     }
     paint(null,'#fbfbeb',7)
   }
 }
 function bridge(x,y,s){
   save(x,y,s)
   for(let k=0;k<8;k++){
     const u=k*61
     line([u,13+.18*u,u,52+.18*u],'#4e5357',4)
     line([u+9,13+.18*u,u+12,52+.18*u],'#4e5357',4)
   }
   pathD('M-9 14L-14 0Q180 13 524 77L519 113Q179 38 -9 14Z','#c8b59a','#604d47',3)
   pathD('M-14 0Q180 13 524 77',null,cream,6)
   end()
 }
 function crab(x,y,s,t){
   save(x,y,s)
   oval(2,24,65,9,'#b77b53')
   for(let k of [-1,1]){
     save(0,0,k,0,1)
     for(let j=0;j<3;j++){
       const q=6*sin(11*t+j+k*2)
       line([21,7+j*4,40+j*13,j*4-8,47+j*13+q,24],copper,5)
     }
     line([26,0,49,-21],coral,8)
     pathD('M39 -30Q38 -52 56 -51L54 -34L68 -46Q78 -32 56 -20Q43 -19 39 -30Z',coral,'#ae4128',2)
     end()
   }
   oval(0,0,42,27,coral,'#b74a24',3);oval(0,11,31,13,'#fe9061')
   for(let d of [-1,1]){dot(17*d,-19,11,cream);dot(17*d,-19,6,ink)}
   pathD('M-9 1Q0 12 9 1',null,ink,3)
   end()
 }
 function gauge(t,q){
   // 縦断の模式図で干満差を示す。
   save(965,313)
   box(-256,-216,512,432,'#153453ee',32,cream,6)
   const top=145-257*q
   box(-213,-126,426,282,'#bce5ed',14)
   box(-213,top,426,156-top,'#2ca5b5',6)
   for(let i=0;i<6;i++){
     const y=top+5+39*i
     if(y>146)continue
     for(let k=0;k<4;k++)oval(-150+92*k+13*sin(t*2+i),y,21,2,cream)
   }
   for(let i=0;i<16;i++)line([-208,145-i*17.1,i%5===0?-162:-179,145-i*17.1],navy,i%5?3:5)
   line([-151,145,-151,top],cream,8)
   if(q>.2){
     line([-164,top+15,-151,top,-138,top+15],cream,7)
     line([-164,130,-151,145,-138,130],cream,7)
   }
   text('しおが みちた とき',0,-172,32,cream)
   text('しおが ひいた とき',0,181,29,cream)
   badge('15メートル',35,18,(t-1.37)*1.7,yellow,39)
   end()
 }
 function mont(i,t){
   const dusk=i===5||i===0
   distance(t,dusk)
   const q=i===3?1-ease((t-.25)/3.4):i===4?ease((t-.39)/3.5):i===1?.39:1
   shore(t,q,dusk)
   const x=i===5?378:i===1?511:632
   const y=i===2?873+245*ease(t*.25):i===1?430:424
   const s=i===2?1.86+.52*ease(t*.25):i===1?.84+.07*ease(t*.2):i===5?.805:.895
   if(i!==2){
     oval(x,y+7,389*s,18,'#3249558a')
     if(q>.34)for(let j=0;j<15;j++){
       let yy=y+7+j*8
       if(yy>344+q*254)continue
       const dx=x+sin(t*2+j)*20
       oval(dx,yy,310*s-j*13,4.7,dusk?'#4c405969':'#20465c52')
       if(dusk)oval(dx-30+sin(j*21)*87,yy,20,3,'#ffcc6693')
     }
   }
   isle(x,y,s,t,dusk,i===2)
   if(i!==2){
     bridge(x+308*s,y-27,s)
     if(q>.46)for(let k=0;k<16;k++)oval(x-345*s+k*43*s,y+10+sin(k+t*3)*3,13,2.4,'#e4fdf2be')
   }
   if(i===0){
     badge('？',929,167+sin(t*2)*12,1,yellow,58)
     for(let j=0;j<4;j++)gull(160+t*54-j*58,101+j*26+7*sin(j+t),.86-.1*j,t+j)
     for(let j=0;j<13;j++)spark(183+rand(j)*924,440+106*rand(j+41),7+8*rand(j+6),t+j,cream)
   }
   if(i===1){
     const x=954,y=117
     save(x,y,1,.035*sin(t*2));box(-70,-42,140,84,cream,4,cream,6)
     box(-70,-42,46,84,'#1452a0');box(24,-42,46,84,'#df4334');end()
     badge('モン・サン・ミシェル',949,223,(t-.62)*1.5,yellow,34)
     gull(1160-52*t,311+12*sin(t),.7,t,-1)
   }
   if(i===2){
     caption('しゅうどういん',279,233,(t-1.3)*2,37)
     if(t>1.55){
       const u=ease((t-1.55)*1.47)
       const dx=(x-74*s-353)*u,dy=(y-287*s-271)*u
       line([353,271,353+dx,271+dy],cream,8);dot(353+dx,271+dy,9,yellow)
     }
     gull(1024+33*t,183+9*cos(t*2),.73,t)
   }
   if(i===3||i===4){
     badge(i===3?'すなが みえた！':'みずが きた！',263,163,(t-1.12)*1.4,yellow,38)
     const life=i===3?ease((t-1.24)*.96):1-ease((t-.32)*.74)
     if(life>.02)crab(420+304*life,500+4*sin(9*t),life*.84,t)
     for(let k=0;k<4;k++)gull(1231-68*t-61*k,133+k*32+8*sin(t+k),.74-k*.09,t+k,-1)
   }
   if(i===5){
     gauge(t,ease((t-.29)/2.25))
     gull(197+t*16,141+9*sin(t*2),.77,t)
   }
 }
 return {site29:mont}
}
