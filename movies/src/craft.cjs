// 絹糸の流れと、ピロティの空間を見せる2編。
module.exports = ({ c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water })=>{
 const oak='#743e2a',wood='#ae5c30',copper='#d67e3b',amber='#fabb43',slate='#293c52',white='#fffef6'
 function view(t){
   box(0,0,W,H,cream);sky(t);ridge(302,112,'#5a9ea1',1);ridge(339,73,'#368977',4)
   for(let j=0;j<7;j++)thicket(j*228,396,.9,j)
   box(0,403,W,212,grad(406,149,'#d8b573','#ffdf9c'))
 }
 function shine(t,x,y,w,h,n){
   for(let j=0;j<n;j++)spark(x+w*rand(j*3+27),y+h*rand(j-7),5+18*abs(cos(j+t*2)),t+j,j%2?cream:yellow)
 }
 function label(s,x,y,p,size=36){
   if(p<=0)return
   save(x,y,pop(p));let w=s.length*size+56
   box(-w/2,-size*.77,w,size*1.5,navy,size*.77,cream,5)
   text(s,0,-2,size,cream);end()
 }
 function labelFlag(j,x,y,s){
   save(x,y,s)
   box(-62,-42,124,84,white,3,cream,6)
   if(j)dot(0,0,25,'#d82a46')
   else{box(-62,-42,41,84,'#224b95');box(21,-42,41,84,'#e63343')}
   end()
 }
 function mill(x,y,s){
   save(x,y,s)
   box(324,-462,35,271,'#8a6751')
   box(321,-465,42,13,slate)
   box(-560,-298,1120,300,'#ffbc8d')
   // フランス積み
   for(let k=0;k<20;k++){
     for(let j=0;j<25;j++){
       const xx=j*45-560-(k%2?21:0)
       box(xx,-295+k*14,28,12,k%3?'#b45436':'#cb684b')
       box(xx+30,-295+k*14,13,12,'#a94835')
     }
   }
   for(let j=-5;j<=5;j++){
     box(j*105-4,-303,8,289,'#583c32')
     for(let r=0;r<2;r++){
       if(!r&&(j===0||j===-1||j===5))continue
       if(j===5)continue
       let u=j*105+52,v=-83-133*r
       save(u,v)
       box(-27,-48,54,94,'#392f35',2,'#f8d6a5',5)
       for(let m=0;m<8;m++)box(-21+(m%2)*23,-42+Math.floor(m/2)*22,19,18,m===4?'#638597':'#385167')
       line([-17,12,9,-18],'#a4c8d588',4)
       box(-34,45,68,7,slate)
       end()
     }
   }
   box(-572,-153,1144,10,oak)
   box(-579,-21,1158,22,'#65665d')
   pathD('M-92 0V-75A92 72 0 0 1 92 -75V0Z','#4c3028','#f0cb9e',13)
   pathD('M-62 0V-64A62 47 0 0 1 62 -64V0Z',grad(-113,112,'#8bd4eb','#77b080','#dfb56f'))
   for(let j=-3;j<=3;j++)box(j*18-2,-56,4,56,navy)
   box(-61,-51,122,7,navy)
   pathD('M-21 -167L21 -167L16 -130H-16Z',cream,oak,2)
   text('明治五年',0,-148,8,navy)
   pathD('M-592 -270L-505 -351H505L592 -270Z',grad(-353,87,'#51758b','#193346'))
   for(let j=-29;j<=29;j++)line([j*17,-349,j*20,-274],'#88a09f',2)
   box(-511,-359,1022,13,slate,5);box(-599,-275,1198,17,slate,5)
   box(-589,-260,1178,8,'#633325');end()
 }
 function leaf(x,y,s,r){
   save(x,y,s,r)
   pathD('M0 0Q-89 -15 -71 -84L-62 -83L-67 -101L-55 -97L-51 -118L-47 -110L0 -165L44 -114L48 -124L55 -94L64 -102L60 -81L71 -88Q102 -39 0 0Z','#67b949',forest,5)
   pathD('M0 0Q-88 -19 -70 -76Q-52 -116 0 -165Z','#3e9a4a')
   line([0,9,0,-131],'#cadd67',5)
   for(let k of [-1,1])for(let j=0;j<3;j++)line([0,-26-29*j,k*(52-9*j),-61-29*j],'#cadd67',4)
   end()
 }
 function cocoon(x,y,s,r=0){
   save(x,y,s,r)
   // やわらかな絹を、幾重もの楕円で描く。
   pathD('M-92 3C-95 -72 -52 -80 -12 -72Q0 -68 15 -73C66 -84 99 -42 96 3C96 67 63 84 21 76Q0 70 -25 75C-75 85 -98 52 -92 3Z',grad(-71,152,'#fff8ce',white,'#fae5a5'),'#dfbd75',4)
   for(let j=0;j<18;j++)oval(6*sin(j),7*cos(j),83+rand(j)*8,57+rand(j+5)*12,null,j%2?'#fffef5':'#f0da965e',2,.24*sin(j))
   end()
 }
 function worm(x,y,s,t){
   save(x,y,s)
   pathD('M-120 -20L-150 -49L-127 -14Z',cream,barkColor(),5)
   for(let j=0;j<7;j++){
      let xx=37*j-109,yy=-16+10*sin(j*.85-t*2)-.4*j*j
      oval(xx+2,yy+23,12,13,'#a5784d')
      oval(xx,yy,33+j,39+j,grad(yy-41,87,white,'#ffedce','#d8bc79'),barkColor(),3)
      if(j<5)dot(xx-5,yy+7,3,oak)
   }
   save(111,-34+12*sin(t*2),1,.09*sin(t*3))
   oval(0,0,45,47,'#fff6d8',oak,4)
   for(let a of [-1,1]){
     oval(15*a,-2,6,9-max(0,cos(4*t))**25*8,navy)
     oval(21*a,14,8,5,pink)
   }
   pathD('M-10 18Q0 27 10 18',null,oak,4);end();end()
 }
 function barkColor(){return '#aa7542'}
 function textile(t){
   box(0,0,W,H,grad(0,551,'#1d676e','#239893','#92c054'))
   for(let j=0;j<21;j++)dot(rand(j)*W,rand(j*33)*527+12*sin(j+t),12+33*rand(j+20),'#ffffdd1e')
   for(let k of [-1,1]){
     const x=k===-1?58:W-58
     for(let j=0;j<4;j++)leaf(x,573,1.3-.05*j,-k*(.45*j-.38)+.06*sin(t*2+j))
   }
 }
 function wheel(x,y,r,a){
   save(x,y,r/150,a)
   for(let j=0;j<8;j++){
     c.rotate(PI/4);box(-10,-155,20,155,wood,3,oak,4)
     box(-9,-150,6,141,'#efb369',3)
   }
   dot(0,0,139,null,'#87492a',24);dot(0,0,139,null,'#cc7f3e',15)
   for(let j=0;j<8;j++){
     c.rotate(PI/4);dot(0,-138,10,'#804527');dot(-1,-139,6,yellow)
     line([0,-153,108,-108],cream,5)
   }
   dot(0,0,40,oak,'#d7904a',8);dot(0,0,16,yellow);box(-4,-14,8,27,oak,3);end()
 }
 function tub(t,x,y,s,drop){
   save(x,y,s)
   pathD('M-253 -6L-208 141Q0 210 208 141L253 -6Z',grad(0,178,'#ffae4c','#a84c22','#703327'),oak,5)
   oval(0,0,258,71,'#ffcb6c',oak,6);oval(0,0,232,58,'#40b8c9',wood,5)
   for(let k=0;k<8;k++){
     const u=(rand(k*.17)+t*.4)%1
     oval(178*cos(7*k),27*sin(k),u*38,u*12,null,'#d1f9feab',4)
   }
   for(let j=-1;j<=1;j++){
     let q=drop?ease((t-.24-(j+1)*.31)*1.09):1
     let py=-220*(1-q*q)+8*sin(2*t+j)-11-33*sin((q-.46)*PI)*q*(1-q)
     cocoon(j*134,py,.55,.37*sin(t*2+j*4))
     if(q>.87){
       let sy=(q-.87)/.13
       oval(j*134,18+sin(j+t)*8,69*sy,11*sy,null,white,4)
     }
   }
   pathD('M-218 14Q-102 85 216 14Q180 74 0 59Q-167 58 -218 14Z','#5edce0ba')
   pathD('M-251 12C-212 88 210 88 251 12',null,'#ffc974',12)
   for(let j=0;j<5;j++){
     const p=(j*.18+t*.41)%1
     save(83*(j-2)+17*sin(6*p),-53-151*p,1)
     c.globalAlpha=sin(p*PI)*.74
     pathD('M0 5C-51 -42 29 -58 0 -94',null,cream,10);end()
   }
   end()
 }
 function silk(i,t){
   if(i===1){
     view(t);mill(640,494,.9+.1*ease(t/5))
     badge('とみおかせいしじょう',636,96,t*1.5,yellow,40)
     blossoms(t);return
   }
   textile(t)
   if(i===0){
     leaf(333,475,1.92,.7+.035*sin(1.5*t))
     const dx=476+5*sin(t*1.8),ang=-.39+.15*cos(2*t)
     cocoon(dx,295,1.93,ang)
     c.beginPath();c.moveTo(dx+90,245);c.bezierCurveTo(754,113+51*sin(t*2),706,470+65*sin(t*3),997,224);paint(null,white,7)
     wheel(958,314,94,1.43*t)
     label('まゆ',357,123,t*2)
     badge('？',747,126+7*sin(2.6*t),1,yellow,56)
     shine(t,272,121,391,374,9)
   }
   if(i===2){
     leaf(388,530,2.34,1.04)
     const p=ease((t-.81)*.316)
     save(639,337,1.29)
     worm(0,0,1-p*.38,t)
     for(let k=0;k<55*p;k++){
       const a=2.37*k
       oval(0,-29,150+15*cos(a),77+24*sin(a*2),null,k%2?white:'#fff3c1',4,.28*cos(a))
     }
     if(p<.99){
       let a=t*5.2
       line([111*(1-p*.38),-13+11*sin(t*2),150*cos(a),-25+88*sin(a)],white,4)
     }
     save();c.globalAlpha=ease((p-.34)*1.52)
     cocoon(0,-25,1.76);end();end()
     badge('カイコ',286,168,t*1.7)
     label('まゆ',977,148,(t-2.9)*1.58)
   }
   if(i===3){
     tub(t,638,351,1.11,true)
     badge('おゆ',1018,231,(t-.58)*2)
     const q=ease((t-2.25)*.57)
     if(q>0){
       c.beginPath();c.moveTo(746,310);c.bezierCurveTo(758,263,775+33*sin(t*3),303-182*q,824,290-214*q)
       paint(null,white,4)
       spark(825,292-214*q,17,t,yellow)
     }
   }
   if(i===4||i===5){
     const a=i===4?t*2.5:t*3.67
     let xx=i===4?251:300,yy=408
     if(i===5){
       labelFlag(0,145,135,.85);labelFlag(1,534,135,.85)
       text('＋',340,135,51,cream)
       label('フランス',148,221,1,27);label('にほん',533,221,1,27)
     }
     box(874,306,34,191,wood,4,oak,4);box(756,481,270,23,wood,7,oak,3)
     wheel(892,306,165,a)
     tub(t,xx,yy,.68,false)
     const top=i===4?163:267
     for(let k=-1;k<=1;k++){
       let x=xx+90*k,y=yy-18+7*sin(2*t+k)
       line([x,y,564,top],white,3)
       const q=(t*1.29+k*.28)%1
       if(q>0)dot(x+(564-x)*q,y+(top-y)*q,4,yellow)
     }
     line([564,top,858,146],white,7)
     dot(564,top,16,copper,oak,4);dot(564,top,7,white)
     if(i===4){
       label('あわせる',340,125,t*1.7)
       label('まきとる',1058,103,(t-2.21)*1.5)
     }else shine(t,723,104,362,382,17)
   }
 }
 // 国立西洋美術館の丸柱と外壁。歩く人を添えて縮尺を示す。
 function column(x,y,w,h,highlight){
   save(x,y)
   oval(0,h,w,w*.25,'#5a6663')
   const g=c.createLinearGradient(-w,0,w,0)
   ;(highlight?['#faf1a1','#ffd64c','#df8031']:['#edede0','#c1cbc1','#778784']).forEach((f,k)=>g.addColorStop(k/2,f))
   box(-w,0,2*w,h,g)
   line([-w*.68,7,-w*.68,h-7],'#ffffff4d',3)
   end()
 }
 function museum(t,zoom=1,highlight=false){
   view(t)
   for(let k=0;k<20;k++){
     const x=k*89-17,y=230+49*sin(k)
     box(x-9,y,19,233,barkColor())
     for(let j=0;j<7;j++){
       const u=x+42*cos(j),v=y+29*sin(j+t*.054)
       dot(u,v,51+15*rand(k*2+j),['#6fb74b','#509447','#29745c','#80be39'][k%4])
       dot(u,v-18,38,'#fffba333')
     }
   }
   box(0,399,W,178,grad(399,151,'#baaf95','#f0d9b2'))
   for(let i=-9;i<=9;i++)line([640+i*82,399,640+i*162,561],'#af9e89',2)
   for(let yy of [421,457,505])line([0,yy,W,yy],'#b29680',2)
   save(642,434+23*(zoom-1),zoom)
   pathD('M-449 -46L498 -39L623 6L-430 6Z','#525a5877')
   // 後景のガラスと奥の柱
   for(let j=-4;j<=4;j++)column(j*83,-121,10,85)
   box(-224,-138,487,113,grad(-132,110,'#26404b','#7ba6a6'))
   for(let j=-3;j<=3;j++){
     box(j*66-7,-129,6,104,'#2a3a41')
     line([j*66+10,-67,j*66+37,-92],'#fffbcd52',7)
   }
   box(-224,-29,487,6,slate);box(-224,-72,487,5,slate)
   pathD('M-482 -153L403 -153L474 -190L450 -122L-412 -113Z','#37474e')
   for(let k=-3;k<=3;k++){
     const x=k*123
     pathD('M'+(x-13)+' -4l119 35h30L'+(x+12)+' -4','#524a4552')
     column(x,-146,13,146,highlight&&t>.28*(k+3)+.2)
   }
   // 2階の玉石入りコンクリートパネル
   box(-480,-292,885,147,grad(-292,147,'#8faaa6','#607e81'))
   for(let row=0;row<4;row++){
     for(let j=0;j<12;j++){
       const x=-477+j*73.55,y=-290+row*36
       box(x,y,71.6,34.6,['#a6b7af','#adc0b8','#9aaca4','#9fb7b2'][(j+row)%4])
       for(let k=0;k<6;k++){
         const seed=j*32+row*42+k
         dot(x+5+rand(seed)*62,y+6+rand(seed*2)*23,.7+rand(seed+23)*1.7,k%2?'#5f807b75':'#e5e3cf88')
       }
     }
   }
   pathD('M405 -292L484 -311L484 -177L405 -145Z','#5b7479')
   for(let k=0;k<4;k++)line([406,-289+k*36,484,-309+k*33],'#334e5d',2)
   for(let k=0;k<3;k++)line([406+k*26,-292-6*k,406+k*26,-145-10*k],'#334e5d',2)
   line([-480,-294,403,-294,484,-313],slate,8)
   line([-479,-146,404,-146,484,-177],'#738781',4)
   box(-297,-305,99,8,slate)
   end()
 }
 function visitor(x,y,s,t,j){
   save(x,y,s)
   const col=j?coral:'#008b8b',a=.51*sin(t*7.6)
   oval(6,0,25,5,'#544c4a52')
   for(let k of [-1,1]){
     save(0,-28,1,k*a)
     box(-4,0,9,26,navy,5)
     box(-6,19,17,8,cream,4,navy,2);end()
   }
   save(0,-27+2*abs(sin(t*7.6)))
   box(-11,-33,24,35,col,7)
   box(-18,-29,12,28,j?yellow:coral,6)
   save(1,-25,.9,-a);box(-4,0,9,24,amber,5)
   dot(0,22,5,'#ffc387');end()
   dot(2,-44,14,'#ffc387')
   pathD('M-13 -37Q-22 -64 9 -59L18 -51L0 -48L-6 -36Z',slate)
   dot(11,-42,1.8,navy)
   box(-17,-59,32,8,j?navy:yellow,5);box(-4,-56,26,5,j?navy:yellow,3)
   end();end()
 }
 function plans(t){
   box(0,0,W,H,'#b47342')
   for(let k=0;k<9;k++)line([0,k*75,1280,k*75],'#875530',4)
   save(625,315,1,-.035)
   box(-526,-242,1070,506,'#74432275',7)
   box(-541,-256,1070,506,'#31679b',5,cream,10)
   for(let k=-15;k<=15;k++)line([k*34,-250,k*34,242],'#9bd1f435',2)
   for(let k=-7;k<=7;k++)line([-535,k*34,522,k*34],'#9bd1f435',2)
   let p=ease((t-.25)*.41)
   save()
   box(-405,-165,841*p,281,'#1647844d')
   c.clip()
   box(-383,-132,758,129,null,0,white,5)
   for(let k=1;k<11;k++)line([-383+k*69,-131,-383+k*69,-4],cream,2)
   for(let k=1;k<4;k++)line([-382,-132+k*32,375,-132+k*32],cream,2)
   for(let k=-3;k<=3;k++)box(k*104-10,-4,20,101,null,0,white,4)
   line([-401,97,424,97],cream,5)
   end()
   save(-405+p*841,27+62*sin(t*8)*(1-p),1,.67)
   box(-12,-239,24,201,yellow,4);box(2,-239,10,201,'#fda536')
   box(-13,-260,26,25,pink,5);box(-14,-244,28,15,'#a9b6b7')
   pathD('M-12 -39H12L0 0Z','#ffe0ae');pathD('M-4 -12H4L0 0Z',navy);end()
   end()
   save(203,423,1,-.18)
   for(let k of [-1,1]){dot(k*58,0,48,'#ffffff32',ink,12);line([k*48,-32,k*72,-13],'#fffffff0',7)}
   pathD('M-12 -9Q0 -16 12 -9',null,ink,9);end()
   badge('ル・コルビュジエ',668,474,(t-1.84)*1.4,yellow,42)
 }
 function flags(k,x,y,s){
   save(x,y,s)
   if(k===0||k===4){labelFlag(k===4?1:0,0,0,.95)}
   else if(k===2){box(-43,-43,86,86,'#d52c2d',3,cream,5);box(-26,-7,52,14,white);box(-7,-26,14,52,white)}
   else if(k===3){box(-60,-40,120,80,yellow,2,cream,5);box(-59,-39,39,78,ink);box(20,-39,39,78,'#eb3b35')}
   else {
     const bands=k===1?[ink,'#db3235','#ffca38']:k===5?['#5da8d8',white,'#5da8d8']:['#ff9c3a',white,'#24923e']
     box(-60,-40,120,80,cream,3,cream,6)
     bands.forEach((col,j)=>box(-60,-40+j*26.5,120,27,col))
     if(k===5){dot(0,0,8,amber);for(let k=0;k<14;k++)line([6*cos(k*.45),6*sin(k*.45),11*cos(k*.45),11*sin(k*.45)],amber,2)}
     if(k===6){dot(0,0,10,null,navy,2);for(let k=0;k<24;k++)line([0,0,9*cos(k*PI/12),9*sin(k*PI/12)],navy,.75)}
   }
   end()
 }
 function ueno(i,t){
   if(i===4){plans(t);return}
   const z=i===2?1.1+1.38*ease(t*.35):i===3?1.74-.34*ease(t*.3):.95+.062*ease(t*.27)
   museum(t,z,i===2)
   if(i===0){
     birds(t);blossoms(t);badge('？',1051,151+9*sin(t*1.74),.99,yellow,54)
     visitor(438+t*51,476,.97,t,0);visitor(378+t*51,477,.8,t+.3,1)
   }
   if(i===1){
     badge('こくりつ せいよう びじゅつかん',651,100,t*1.71,yellow,37)
     visitor(923+t*27,481,.87,t,1)
     for(let k=0;k<2;k++)thicket(k*W,523,.68,k)
   }
   if(i===2){
     label('まるい はしら',638,167,(t-1.49)*1.42)
     for(let k=-1;k<=1;k++){
       let p=ease((t-2.5-k*.21)*1.55)
       if(p>0)oval(642+k*z*123,400,54,17,null,cream,6*p)
     }
   }
   if(i===3){
     let p=ease((t-.38)*.62)
     for(let j of [-1,1]){
       let u=642+j*460*p
       if(p>0){
         line([642,300,u,300],cream,16)
         line([u-j*28,273,u,300,u-j*28,327],cream,16)
       }
     }
     visitor(292+t*112,493,1.78,t,0);visitor(209+t*112,490,1.43,t+.35,1)
     badge('ひろびろ！',642,153,(t-2.31)*2)
   }
   if(i===5){
     const k=ease((t-1.5)*.7)
     const order=[4,0,1,2,3,5,6]
     for(let j=0;j<7;j++){
       const x=639+(j-3)*159,y=143-28*sin(PI*j/6)
       if(k>0)line([x,y,640+(x-640)*(1-k),y+183*k],'#fff2aaca',6)
     }
     for(let j=0;j<7;j++){
       const x=639+(j-3)*159,y=143-28*sin(PI*j/6)
       const p=pop((t-j*.19)*2.25)
       if(p>0)flags(order[j],x,y,p)
     }
     badge('ひとつの せかいいさん',640,315,(t-2.34)*1.54,yellow,43)
     if(k>.7)shine(t,270,238,744,182,17)
   }
 }
 return {site18:silk,site20:ueno}
}
