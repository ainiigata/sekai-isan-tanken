/* Six animated walks through Japanese history. All motion is sampled in seconds. */
module.exports = ({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water})=>{
 const teal='#208b88', rust='#bd4b37', brown='#6a4536', pale='#ffdaa6', stone='#757780'
 function gusts(t){
   for(let j=0;j<16;j++){
     let x=(120*t+rand(j)*W)%1380-40,y=rand(j+61)*560+25*sin(2*t+j)
     oval(x,y,10,4,j%3?'#f6dc68':'#c2eb6b',null,0,t*2+j)
   }
 }
 function traveler(x,y,size,t,walk=true){
   let a=walk?sin(t*7):0
   save(x,y,size)
   oval(0,1,48,7,'#17344338')
   save(0,-abs(a)*6)
   for(let j of [-1,1]){
     let dx=a*j*19,dy=max(0,cos(t*7)*j*10)*(walk?1:0)-abs(a)*-5
     line([0,-52,dx*.6+dy*.6,-28,dx,-5-dy],cream,13)
     oval(dx+5,-5-dy,15,5,'#765133')
   }
   box(-45,-93,35,52,'#7f4a33',8)
   for(let k=0;k<5;k++)line([-45,-85+9*k,-18,-85+9*k],'#c58553',4)
   pathD('M-19 -99 Q0 -112 19 -98 L31 -45 Q0 -36 -31 -45Z','#30679b')
   box(-24,-69,49,10,coral,4)
   let hx=38-a*9
   line([hx-8,-112,hx+11,0],'#674732',6)
   line([-4,-90,4,-73,hx,-80],navy,16)
   dot(hx,-80,8,pale)
   dot(3,-125,32,ink)
   dot(14,-121,26,pale)
   dot(24,-128,3.8,ink)
   oval(16,-116,7,4,'#ee936d')
   pathD('M27 -113 Q31 -110 35 -114',null,ink,2.5)
   pathD('M-50 -142L-3 -174L57 -136Q18 -132 -50 -142','#eebc55','#a86831',3)
   for(let k=-2;k<=2;k++)line([-3,-169,18*k,-140],'#ac732d',2)
   end();end()
 }
 function shrine(x,y,s){
   save(x,y,s)
   for(let k=0;k<5;k++)box(-225+k*7,-14*k,450-k*14,14,k%2?'#bdb4a1':'#ddd4bb')
   box(-175,-187,350,130,'#f3dfa0')
   for(let k=-2;k<=2;k++){
     box(k*66-25,-160,50,102,rust,2)
     for(let j=0;j<6;j++) box(k*66-21+8*j,-154,5,65,'#e86f3f')
     dot(k*66+13,-75,4,yellow)
   }
   for(let j=-3;j<=3;j++)box(j*61-8,-165,16,111,'#ef5331')
   box(-205,-197,410,34,rust,5)
   for(let j=-9;j<=9;j++)box(j*21-6,-190,12,19,cream,2)
   pathD('M-248 -174 Q-177 -185 -119 -282H119Q177 -185 248 -174Q160 -154 0 -183Q-160 -154 -248 -174',navy,'#284e5b',5)
   line([-141,-282,141,-282],'#2d4552',14)
   for(let j of [-1,1]){
     dot(136*j,-284,9,yellow)
     oval(151*j,-141,13,21,coral,cream,3)
     line([151*j,-159,151*j,-124],cream,2)
   }
   box(-22,-205,44,54,navy,5,yellow,5)
   blossom(0,-179,.52,1)
   end()
 }
 function torii(x,y,s){
   save(x,y,s)
   for(let j of [-1,1]){
     line([j*142,-12,j*124,-276],rust,34)
     line([j*137,-51,j*137,-270],coral,14)
     box(j*142-21,-42,42,42,navy,4)
   }
   box(-181,-233,362,18,coral,3)
   box(-9,-280,18,53,rust)
   pathD('M-221 -310Q0 -270 221 -310L196 -270Q0 -243 -196 -270Z',coral)
   pathD('M-228 -311Q0 -273 228 -311',null,navy,15)
   end()
 }
 function cedar(x,y,h,k){
   save(x,y,h/600)
   pathD('M-89 6Q-45 -21 -46 -112L-35 -710H27L43 -102Q45 -29 108 12L23 -9L1 15L-12 -8Z',k?'#6d4e38':'#4f4038')
   for(let j=-3;j<4;j++)line([j*10,-686,j*12,-117,j*16,-23,j*19,1],j%2?'#f3bc6738':'#231d372d',6)
   oval(-12,-68,7,20,null,'#f3bc6740',4)
   for(let j=0;j<6;j++)oval(156*rand(j)-76,12*rand(j+6),9+17*rand(j+8),9,j%2?'#67963a':'#8bb73f')
   end()
 }
 function forestRoad(t,arch){
   sky(t,true);ridge(150,97,'#4c9677',4);ridge(248,55,forest,12)
   for(let j=0;j<34;j++)pine(j*41,262,125+135*rand(j))
   box(0,233,W,400,grad(230,335,'#97bb4f','#437848'))
   for(let j of [-1,1]){
     for(let k=0;k<11;k++) pine(640+j*(113+k*57),215+k*27,215+k*32,forest,'#368263')
     for(let k=0;k<6;k++)cedar(640+j*(164+k*83),266+k*51,330+k*69,k%3)
   }
   if(arch){shrine(640,235,.45);torii(640,269,.52)}
   pathD('M564 238L716 238L1182 604H98Z','#615d53')
   for(let n=0;n<15;n++){
     let p=n/14,q=(n+1)/14,y=236+349*p*p,h=349*(q*q-p*p),w=83+386*p*p
     for(let j=0;j<5;j++){
       let x=640-w+j*2*w/5
       box(x+1,y+1,w*.4-2,h*.81,['#b8b89b','#9a9b85','#d2cbae'][(n+j)%3],min(7,h*.25))
       if(!j||j===4)oval(x+w*.2,y+2,w*.17,max(2,h*.15),'#96ad42')
     }
   }
   for(let j=0;j<4;j++)thicket(j%2?1280:0,478+j*34,.83,j)
   pathD('M867 -2L953 -2L638 525L464 532Z','#ffed9e20')
   pathD('M985 -2L1008 -2L748 427L696 427Z','#ffed9e26')
 }
 function site12(i,t){
   box(0,0,W,H,'#32574c')
   if(i===0||i===2||i===5){
     const z=i===2?1+t*.095:1.02+(i===5?.24*(1-ease(t/4)):t*.015)
     save(640,215,z);c.translate(-640,-215)
     forestRoad(t,i!==2)
     if(i===0)traveler(490+t*22,530-23*t,1.8-.14*t,t)
     end()
     if(i===0)badge('？',824,185,.9,cream,67)
     if(i===2)badge('だいもんざか',906,158,(t-1)*2,yellow,37)
     if(i===5)badge('みちも せかいいさん！',651,456,(t-1.65)*1.8,yellow,42)
     gusts(t)
   }else if(i===1){
     sky(t);ridge(221,95,'#569988',2);ridge(337,120,'#247167',6)
     box(0,356,W,274,'#72a942')
     for(let a=0;a<11;a++)for(let j=0;j<17;j++){
       let y=258+36*a,x=j*86+(a%2)*42-48
       if(abs(x-(670+226*sin(a*.65)))>104)pine(x,y,109+rand(a*14+j)*79,forest,'#4c9561')
     }
     pathD('M927 590C315 469 313 417 759 381S868 271 645 243',null,'#ebce85',35)
     save();c.setLineDash([7,27]);c.lineDashOffset=-t*30
     pathD('M927 590C315 469 313 417 759 381S868 271 645 243',null,cream,9);end()
     torii(644,254,.32);birds(t);badge('きいの やま',365,171,(t-.5)*2)
   }else if(i===3){
     sky(t,true);ridge(174,46,'#65926a',6)
     for(let k=0;k<18;k++)pine(k*90-25*t,506-k*16,330+rand(k)*116)
     for(let k=0;k<6;k++)cedar(k*330-62*t,549-55*k,582,k%2)
     pathD('M0 531L1280 267V650H0Z','#57663c')
     for(let j=0;j<23;j++)box(j*62,531-j*12.8,64,54,j%2?'#a79e81':'#c2b49c',7,'#71634e')
     let x=270+t*137
     traveler(x,541-x*.205,1.67,t)
     gusts(t)
   }else{
     sky(t,true);ridge(250,116,'#418275',3)
     for(let j=0;j<22;j++)pine(63*j,401,166+rand(j)*123)
     box(0,371,W,240,'#c8bb94')
     shrine(640,439,1.16)
     for(let j of [-1,1]){pine(640+j*557,502,452);thicket(640+j*587,492,1,2)}
     traveler(290,510,1.23,t,false)
     birds(t);blossoms(t)
     badge('くまの',897,109,(t-1.4)*2)
   }
 }
 // Sacred island and the sea routes of Munakata
 function island(x,y,s){
   save(x,y,s)
   pathD('M-255 0L-217 -36L-172 -46L-119 -102L-70 -95L-23 -163L33 -125L60 -137L143 -67L160 -70L226 -15L252 4Z','#6a6c64')
   pathD('M-214 -20L-112 -109L-64 -99L-18 -165L57 -134L156 -71L200 -17Z','#2a6858')
   for(let j=0;j<46;j++){
     let xx=323*rand(j)-164
     dot(xx,-26-(131-abs(xx)*.72)*rand(j+53),11+9*rand(j+50),['#4c9d5d','#36804f','#235b4f'][j%3])
   }
   for(let j=0;j<18;j++)oval(-229+j*27,-4,17,5+rand(j)*21,j%2?'#857f73':'#655d58')
   line([-259,1,245,1],'#fffce0',6)
   end()
 }
 function bronze(x,y,s,t){
   save(x,y,s,.15*sin(t))
   dot(6,11,146,'#0a4e53')
   dot(0,0,146,grad(-145,299,'#e9d18c','#689d82','#176462'),brown,5)
   for(let r of [28,95,114,136])dot(0,0,r,null,'#efd796',4)
   for(let k=0;k<24;k++){
     save(0,0,1,k*PI/12)
     line([-13,-117,0,-132,13,-117],'#ffe49d',4)
     dot(0,-104,4,'#efd796')
     if(k%3===0){
       pathD('M0 -36Q-47 -70 0 -89Q47 -70 0 -36Z','#28786a','#efd796',4)
       dot(0,-65,9,'#f3ce7b')
     }
     end()
   }
   dot(0,0,22,'#e2bc6a');oval(0,0,9,4,forest)
   spark(-99,-91,28,t,cream);spark(104,84,18,t,cream)
   end()
 }
 function wave(t,y,h,col,v){
   c.beginPath();c.moveTo(-20,608)
   for(let x=-20;x<=1305;x+=6)c.lineTo(x,y+h*sin((x-v*t)/52)+h*.38*cos(x/93+t))
   c.lineTo(1305,610);paint(col,'#f1ffffbf',5)
 }
 function boat(x,y,s,t,tilt){
   save(x,y,s,tilt)
   oval(0,12,192,17,'#17668477')
   oval(0,14,217+12*sin(t*4),25,null,'#ebfff592',3)
   pathD('M-213 -72Q-120 -44 150 -72L218 -105Q200 -26 150 4L-118 14Q-186 6 -213 -72Z','#bb663e','#774337',5)
   for(let k=1;k<=3;k++)pathD('M-156 '+(-k*17+1)+' Q36 '+(-k*13)+' 178 '+(-k*21),null,'#80472f',4)
   for(let k=0;k<4;k++){
     save(k*66-116,-68-k*3)
     box(-20,-39,40,46,k%2?cream:'#80bcc3',9)
     dot(0,-52,21,ink);dot(5,-48,16,pale);dot(11,-51,2.5,ink)
     line([-12,-62,13,-58],coral,5)
     save(0,-6,1,.36*sin(t*3.2)-.49)
     line([0,-28,0,114],'#63382b',8);oval(0,114,12,25,'#ae6b37',brown,3)
     end();dot(0,-6,8,pale)
     end()
   }
   pathD('M-217 -74Q-65 -45 174 -79L216 -99',null,'#f2bf6f',10)
   pathD('M-175 6Q-129 -1 -90 10T8 9T110 7T178 3',null,'#d6ffff',6)
   end()
 }
 function rock(x,y,s,flip){
   save(x,y,flip*s,0,s)
   pathD('M-190 0L-201 -109L-114 -286L6 -334L104 -281L194 -69L186 0Z','#615f62')
   pathD('M-190 0L-201 -109L-114 -286L6 -334L-8 -151L-66 -107L-74 0Z','#908679')
   pathD('M-112 -283L6 -334L104 -281L-21 -255Z','#b0a99b')
   line([-29,-241,-52,-195,-42,-182,-81,-102],'#5d5c58',6)
   for(let k=0;k<8;k++)oval(k*26-101,-289-26*sin(k*.54),20+12*rand(k),12,k%2?'#538044':'#73a14f')
   end()
 }
 function site21(i,t){
   box(0,0,W,H,teal);sky(t,i===3||i===5)
   if(i===4){
     ridge(132,135,'#527f57',4);ridge(192,73,forest,7)
     for(let j=0;j<5;j++)thicket(j*311,290,1,j)
     box(0,312,W,302,'#b79569')
     for(let k=0;k<83;k++)oval(rand(k)*1280,350+247*rand(k+92),11+16*rand(k),7,'#99795c')
     const a=ease((t-.6)/2.4)
     save(640,341,1+.24*a);c.translate(-640,-341)
     rock(657,405,1.1,-1)
     bronze(644,338,.89,t)
     rock(230,498,1.43,1);rock(1050,503,1.41,-1)
     for(let j=0;j<3;j++)thicket(390+j*320,550,.62,j)
     end();badge('かがみ！',871,144,(t-2.4)*2);return
   }
   let horizon=i===2?221:319
   water(t,horizon)
   island(i===0||i===5?315:i===2?1083:811,horizon+5,i===2?.46:i===1?.99:1.19)
   if(i===2){
     wave(t,310,39,'#2a9fbb',122)
     const x=436+t*69,y=392+32*sin(1.6*t+1)
     boat(x,y,1.55,t,.18*sin(t*2.35-.7))
     for(let j=0;j<27;j++){
       const p=(t*1.5+rand(j))%1
       dot(x+280+95*p+26*rand(j),y-170*p+195*p*p+j%9,5*(1-p)+1,cream)
     }
     wave(t,477,34,'#147f9f',176);wave(t,536,43,'#146688',99)
   }else if(i===0||i===5){
     boat(81+t*50,437+8*sin(t*2),.75,t,.04*sin(t*2))
     bronze(850,274,1.39+.08*sin(t*1.4),t)
     if(i===0)badge('？',1084,149,.9,cream,66)
     else badge('おそなえもの',820,481,(t-2)*2)
     wave(t,525,10,'#218ba9',65)
   }else{
     birds(t)
     boat(187+74*t,453+11*sin(2*t),1.1,t,.045*sin(t*2))
     wave(t,490,9,'#259bb9',95)
     if(i===1)badge('おきのしま',806,105,(t-.7)*2)
     else badge('ぶじに わたれますように',558,186,(t-.3)*1.65,cream,36)
   }
 }
 // Villages of Nagasaki and Amakusa. The church exterior shows today's building.
 function cross(x,y,h,f){
   line([x,y,x,y+h],f,h*.12);line([x-h*.29,y+h*.29,x+h*.29,y+h*.29],f,h*.12)
 }
 function glass(x,y,s,t){
   save(x,y,s)
   const shape='M-80 0V-157Q-80 -213 0 -264Q80 -213 80 -157V0Z'
   const p=pathD(shape,'#2473a3',cream,10)
   c.clip(p)
   for(let row=0;row<8;row++)for(let j=0;j<5;j++){
     save(j*44-88+(row%2)*22,-row*39)
     pathD('M0 -39L22 0L0 39L-22 0Z',['#faad55','#9ed3e1','#67d1b2','#4087ac','#e56857','#5775a2'][(row*6+j*7)%6],navy,2)
     end()
   }
   dot(0,-156,55,'#fff1bc',navy,4);cross(0,-193,74,'#b94e36')
   pathD('M-161 -10L-114 -10L96 -261H48Z','#fff9ce2d')
   spark(14+49*sin(t),-81+32*sin(t*1.5),13,t,cream)
   end()
 }
 function church(x,y,s,t){
   save(x,y,s)
   for(let j=0;j<6;j++)box(-240+j*10,-j*12,480-j*20,12,j%2?'#a4a9a4':'#dcd7bb')
   box(-159,-245,318,185,'#fcf8df')
   pathD('M-187 -226L0 -353L187 -226Z',cream,navy,10)
   for(let j of [-1,1]){
     save(j*154,0)
     box(-24,-246,48,186,'#f5efcb',1,'#bb9c79',3)
     pathD('M-31 -245L0 -328L31 -245Z',navy);cross(0,-347,27,brown)
     box(-16,-198,32,87,navy,15,cream,4)
     end()
     glass(j*88,-123,.43,t)
     box(j*114-6,-216,12,153,'#d1ba96')
   }
   box(-50,-334,100,264,'#f8efcc',4,'#b19775',5)
   pathD('M-62 -332L0 -452L62 -332Z',navy)
   cross(0,-492,56,brown)
   oval(0,-287,20,36,navy,cream,6)
   dot(0,-194,29,'#74bad7',navy,3)
   for(let k=0;k<5;k++)line([0,-194,26*cos(k*PI*.4),-194+26*sin(k*PI*.4)],cream,3)
   box(-33,-147,66,85,'#774635',4)
   line([0,-141,0,-62],brown,5)
   pathD('M-56 -141L0 -188L56 -141Z',cream,navy,7)
   end()
 }
 function village(t){
   sky(t,true);ridge(214,90,'#74ab88',4);ridge(274,82,forest,7)
   box(0,365,W,140,'#92715d')
   for(let j=0;j<25;j++)pine(j*54,351,62+rand(j)*109)
   for(let k=0;k<2;k++)for(let j=0;j<12;j++){
     save(j*128-52*k,335+k*61+12*rand(j),.7+.28*rand(j+15))
     box(-52,-62,104,62,k?'#ffe4ad':'#d3c396')
     box(-29,-48,58,48,brown)
     for(let a=0;a<6;a++)box(-27+a*9,-43,6,25,'#fde1a1')
     pathD('M-76 -60L-42 -99L32 -99L78 -60Z',j%4?navy:'#754636')
     line([-43,-100,31,-100],'#667272',5)
     end()
   }
   water(t,407)
   for(let j=0;j<4;j++){
     save(161+304*j+17*t,444+62*(j%2)+6*sin(t*2+j),.74,.06*sin(t*2+j))
     oval(0,6,104,9,'#1855726b')
     pathD('M-113 -23L88 -23L67 0H-63Z','#714837')
     line([0,-21,0,-101],brown,5)
     pathD('M5 -98L61 -38L6 -38Z',cream)
     end()
   }
   birds(t)
 }
 function person(x,y,s,t,role,face){
   const priest=role===2,child=role===1
   const robe=priest?'#373852':child?'#3a86a7':'#c65e50'
   save(x,y,s*face,0,s)
   oval(4,0,75,11,'#25243247')
   pathD('M-58 0L-39 -129Q-28 -155 13 -157Q51 -153 47 -111L53 -1Z',robe)
   if(!priest){
     line([-20,-144,28,-96],cream,9)
     line([32,-135,-7,-90],cream,8)
     box(-58,-89,107,32,child?'#ffc956':'#f4bb72',5)
     for(let j=0;j<3;j++)blossom(-32+j*26,-39+j%2*20,.35,j)
   }else{
     box(-12,-155,48,21,cream,4);cross(8,-107,31,yellow)
   }
   save(0,-185,.94,.13*sin(t*2+role)+.08)
   if(!child&&!priest)dot(-39,-27,27,ink)
   dot(0,-7,54,ink);dot(11,2,46,pale)
   pathD('M-41 23Q-69 -54 -5 -58Q41 -64 53 -25Q31 -28 6 -41Q4 -18 -25 -1Z',ink)
   if(!priest&&!child){line([-56,-19,-20,-29],yellow,4);blossom(-54,-19,.55,2)}
   if(role===2)pathD('M-25 17Q43 53 50 16Q47 74 6 54Z','#6c5142')
   if(t>0&&t<.9)dot(30,-6,4,ink)
   else pathD('M22 -6Q30 0 36 -6',null,ink,3)
   oval(14,9,9,5,'#ef936f')
   pathD('M33 14Q41 19 48 14',null,brown,2.5)
   end()
   line([-27,-112,-4,-71,48,-101],robe,34)
   oval(52,-110,11,22,pale,brown,2,.24);oval(44,-109,11,21,pale,null,0,.39)
   end()
 }
 function candle(x,y,s,t){
   save(x,y,s)
   const light=c.createRadialGradient(0,-119,0,0,-119,206+13*sin(t*8))
   light.addColorStop(0,'#ffda7bc7');light.addColorStop(1,'#ffb13a00')
   dot(0,-119,220,light)
   oval(0,0,64,13,'#e6a944',brown,3)
   box(-19,-92,38,90,'#fff3ca',6)
   box(7,-90,12,86,'#ffdf9a',5)
   line([0,-91,0,-107],brown,5)
   save(0,-100,1,.08*sin(t*7))
   pathD('M0 0Q-35 -17 4 -65Q6 -48 15 -31Q26 -3 0 0','#ffac33')
   oval(0,-16,10,17,'#ffffc6')
   end();end()
 }
 function site22(i,t){
   const a=ease(t/4.6)
   box(0,0,W,H,grad(0,550,'#222744','#5a4357','#9e6041'))
   if(i===0||i===5){
     for(let j=0;j<5;j++)glass(66+j*285,421,1.38,t+j)
     box(0,432,W,180,'#8c5942')
     for(let j=0;j<5;j++)line([0,436+j*27,W,436+j*27],'#ba7154',5)
     if(i===0){
       candle(438,509,1.94,t);candle(247,515,1.23,t+1)
       badge('？',818,293,.98,yellow,95)
     }else{
       person(710+235*(1-a),515,1.36,t,2,-1)
       person(240+186*a,506,1.26,t,0,1)
       person(124+140*a,514,.85,t,1,1)
       badge('いのりを ずっと…',519,134,(t-2.1)*2,cream,39)
     }
   }else if(i===1||i===2){
     village(t)
     if(i===1)badge('ながさき・あまくさ',616,159,(t-.52)*2)
     else{
       let shut=ease((t-.3)/3.3)
       box(0,0,W,576,'rgba(27,30,71,'+shut*.55+')')
       for(let j of [-1,1]){
         save(640+j*640*(1-shut),0,j,0,1)
         box(0,0,660,570,'#e8ce9e',5,brown,21)
         for(let n=0;n<5;n++)box(n*135,-3,10,598,'#896044')
         for(let n=0;n<6;n++)box(0,n*107,651,10,'#896044')
         box(22,247,36,85,brown,16)
         end()
       }
       candle(628,534,.84,t)
     }
   }else if(i===3){
     box(0,424,W,190,'#c79760')
     box(0,481,W,13,'#835641')
     for(let j of [-1,1]){
       save(640+j*478,0)
       box(-131,0,262,360,'#d4a975',4,brown,16)
       for(let j=-2;j<=2;j++)box(j*47,0,7,355,'#8a5738')
       for(let j=1;j<=4;j++)box(-127,j*76,255,7,'#8a5738')
       end()
     }
     candle(643,489,1.52,t)
     person(416,509,1.56,t,0,1);person(851,512,1.13,t,1,-1)
     for(let k=0;k<7;k++){
       let p=(t/4+rand(k))%1
       spark(435+413*p,139-52*sin(PI*p),9+9*sin(PI*p),t)
     }
   }else{
     sky(t)
     ridge(332,136,'#598a76',3);ridge(408,60,forest,4)
     box(0,436,W,179,'#d2ba91')
     church(640,518,.88+.05*a,t)
     for(let j of [-1,1])for(let n=0;n<4;n++)pine(640+j*(226+n*116),474-n*4,132+181*rand(n))
     for(let j of [-1,1])thicket(640+j*545,493,1.28,2)
     birds(t);badge('いまの すがた',995,241,(t-1.2)*2,cream,34)
   }
 }
 // The mound in plan view: a circular end joined to a flared rectangular front.
 const mound='M-42 63A111 111 0 1 1 -42 -63L160 -130V130Z'
 function keyhole(x,y,s,t,angle=0,city=false){
   save(x,y,s,angle)
   pathD(mound,'#278ca2','#d7dbc2',133)
   pathD(mound,'#238fa9','#429da9',116)
   pathD(mound,'#238fa9','#7fb253',96)
   pathD(mound,'#48afb5','#53bbbd',82)
   pathD(mound,'#238fa9','#95c963',61)
   pathD(mound,'#238fa9','#278ea2',47)
   pathD(mound,'#276956','#cece8c',8)
   save();c.clip(pathD(mound,'#397954'))
   for(let n=0;n<(city?50:173);n++){
     const xx=rand(n)*405-228, yy=rand(n+431)*260-130
     dot(xx,yy,8+rand(n+144)*17,['#599f42','#49883b','#72b343','#387d45','#8cc057'][n%5])
   }
   end()
   if(!city){
     save();c.setLineDash([10,12]);c.lineDashOffset=-18*t
     pathD(mound,null,'#fff6b4',3.5);end()
   }
   end()
 }
 function cityGrid(t){
   box(0,0,W,586,'#e7d4ab')
   save(640,285,1,.18)
   for(let j=-5;j<6;j++)box(-823,109*j-5,1700,15,cream)
   for(let j=-6;j<7;j++)box(139*j,-480,15,978,cream)
   for(let k=-5;k<6;k++)for(let j=-5;j<6;j++)for(let n=0;n<4;n++){
     let x=j*139+23+(n%2)*56,y=k*109+18+(n>1?46:0)
     box(x+3,y+6,46,32,'#816e602a',3)
     let col=['#d47753','#6494aa','#8fae80','#927873','#87b6be','#efaa63'][Math.floor(rand(k*33+j+n*3)*6)]
     box(x,y,46,19,col,2);box(x,y+18,46,15,col,2)
     box(x,y+17,46,16,'#3d365035',2)
   }
   for(let j=-5;j<6;j++)box((t*71+rand(j)*1643)%1677-810,j*109,19,7,j%2?coral:navy,3)
   end()
 }
 function site23(i,t){
   const a=ease(t/4.55)
   box(0,0,W,H,'#cad889')
   if(i<2){
     cityGrid(t)
     if(!i){
       keyhole(660,284,1.09+.09*a,t,-.13)
       badge('？',1032,153,.98,yellow,70)
     }else{
       keyhole(606,259,.84,t,.18,true)
       for(let j=0;j<5;j++){
         let x=[222,322,949,1100,974][j],y=[209,431,111,366,450][j]
         let s=.35*pop((t-j*.37)*2)
         if(s<.01)continue
         if(j%2)dot(x,y,88*s,'#579b4d','#338aa6',13)
         else keyhole(x,y,s,t,rand(j)*4,true)
       }
       badge('もず・ふるいち',638,484,(t-2.5)*2)
     }
   }else if(i===2){
     sky(t);ridge(304,92,'#76b588',1);ridge(363,71,'#467f68',9)
     for(let j=0;j<23;j++)pine(j*57,453,136+rand(j)*123)
     box(0,448,W,159,'#8db34a')
     for(let k=0;k<3;k++){
       save(635,460-k*76,1,0,max(.0001,ease((t-.2-k*.6)/.84)))
       let w=500-k*105
       pathD('M-'+w+' 0L-'+(w-78)+' -85H'+(w-78)+'L'+w+' 0Z',k%2?'#ad7050':'#cc8d5d',brown,4)
       for(let j=0;j<23;j++)oval((rand(j)*2-1)*(w-82),-18-46*rand(j+12),5+6*rand(j),5,'#8a533c77')
       end()
     }
     if(t>2.2){
       save(635,312,pop((t-2.2)*1.8))
       box(-135,-44,270,93,'#614836',15,cream,4)
       box(-99,-15,198,38,'#aaa399',7);box(-106,-28,212,18,'#dbd7c8',8)
       end()
       badge('おはか',640,143,(t-2.5)*2)
     }
     birds(t)
   }else if(i===3){
     box(0,0,W,608,grad(0,560,'#9fe6e2','#fff8cb'))
     const m=ease((t-.7)/1.8)
     save(670,288,1.53)
     dot(-133.4-107*(1-m),0,111,'#31976d',cream,7)
     save(111*(1-m),0)
     pathD('M-42 -63L160 -130V130L-42 63Z','#f38749',cream,7)
     end()
     if(t>2.6){save();c.globalAlpha=ease((t-2.6)*1.8);pathD(mound,'#69ae46',cream,7);end()}
     end()
     if(t<2.35){badge('まる',302,287,1);badge('しかく',954,287,1)}
     else{badge('かぎあな みたい！',627,276,(t-2.5)*2);spark(267,134,32,t);spark(941,450,28,t)}
   }else{
     box(0,0,W,603,grad(0,560,'#c7eaff','#f9f5cf'))
     save(667,258,1.87,0,.89)
     keyhole(0,0,1,t)
     end()
     const x0=210,x1=966
     if(i===4){
       const x=x0+(x1-x0)*ease((t-.55)/2.15)
       line([x0,455,x,455],navy,8)
       for(let p of [x0,x])line([p,434,p,473],navy,8)
       badge('およそ 500メートル',621,105,(t-1.7)*1.7)
       for(let p of [x0,x1]){save();c.setLineDash([8,12]);line([p,259,p,438],'#fffbee',4);end()}
     }else{
       for(let k=0;k<10;k++){
         let p=pop((t-.2-k*.27)*3.2)
         if(p<.01)continue
         save(238+k*78,483,p)
         box(-39,-30,78,59,k%2?rust:coral,2,cream,3)
         text(String(k+1),0,0,32,cream)
         end()
       }
       badge('50メートル × 10',641,111,(t-2.9)*2)
     }
   }
 }
 // San'nai-Maruyama: the stylized objects illustrate archaeological clues.
 function hut(x,y,s){
   save(x,y,s)
   oval(0,-8,124,21,'#8856424d')
   box(-86,-57,172,44,'#9f603a')
   pathD('M-126 -32Q-53 -87 -36 -145H36Q54 -89 126 -32Q0 2 -126 -32Z','#c78c42','#855531',5)
   for(let j=-7;j<8;j++)line([j*5,-141,j*15,-32+6*cos(j/4)],j%2?'#996232':'#e1a352',5)
   for(let j of [-1,1])line([60*j,-117,-3*j,-174],brown,8)
   pathD('M-43 -1L-33 -65Q0 -90 33 -65L43 -1Z',brown)
   box(-24,-55,48,54,'#3e3040',10)
   pathD('M-47 -54Q0 -103 47 -54',null,'#efbb67',14)
   end()
 }
 function jomonVillage(t){
   sky(t,true);ridge(256,93,'#78a969',7);ridge(327,83,'#3f8066',5)
   for(let j=0;j<6;j++)thicket(j*238,346,.78,j)
   box(0,352,W,270,grad(352,172,'#b2bf5b','#d6bb78'))
   for(let j=0;j<61;j++)oval(W*rand(j),359+239*rand(j+91),8+13*rand(j),4,'#9e763d33')
   hut(220,404,.83);hut(993,387,.85);hut(1187,412,.79)
   save(614,442)
   oval(3,-22,139,31,'#875b4338')
   for(let d of [1,0]){
     save(d*53-21,-d*39)
     for(let n=-1;n<=1;n++){
       box(n*98-9,-336,18,336,d?'#805137':'#995d3c',7)
       box(n*98-6,-331,4,321,'#d89256')
       for(let j=0;j<3;j++){
         const y=-98-j*98
         box(n*98-14,y-9,28,18,'#c99f61',4)
         if(d)line([n*98-56,y+41,n*98,y],brown,11)
       }
     }
     for(let j=0;j<3;j++)box(-123,-103-j*98,246,14,brown,5)
     end()
   }
   end()
   hut(894,517,1.20);hut(314,513,1.21)
   birds(t)
 }
 function pot(x,y,s,t,boil){
   save(x,y,s)
   oval(0,6,135,17,'#723c3059')
   pathD('M-121 -159Q-93 -126 -105 -71Q-105 -28 -59 0H59Q102 -27 105 -74Q94 -123 121 -159Z','#b65a3a','#793f31',6)
   for(let j=0;j<4;j++){
     const y=-118+j*25
     for(let n=-2;n<2;n++)line([n*41,y,(n+.5)*41,y+14,(n+1)*41,y],'#e99861',6)
   }
   for(let j=-3;j<4;j++)oval(j*34,-152,20,20,'#b45b31','#713e2c',5)
   oval(0,-167,124,23,'#5d3528','#e18c57',10)
   if(boil){
     oval(0,-163,107,14,'#ad6a34')
     for(let j=0;j<14;j++){
       let q=(rand(j)+t*.58)%1
       dot(rand(j+52)*130-65+9*sin(j+t),-164-89*q,2+10*q,null,'rgba(255,255,232,'+(1-q)+')',3)
     }
     for(let j=-1;j<2;j++){
       save(j*47,-178,1)
       pathD('M0 0Q'+(21*sin(t*3+j))+' -19 0 -47T1 -102',null,'#fffbea9e',10)
       end()
     }
   }
   end()
 }
 function bone(x,y,s,angle=0){
   save(x,y,s,angle)
   for(let j=0;j<6;j++){
     const a=18*j-45,h=32-2*j
     line([a+9,-h,a,0,a+14,h],cream,6)
   }
   line([-79,0,79,0],cream,9)
   line([103,-20,76,0,103,20],cream,8)
   pathD('M-116 1Q-104 -28 -63 -34L-66 28Q-92 21 -116 1Z',cream)
   dot(-83,-9,7,'#7d5340')
   end()
 }
 function fish(x,y,s,t,side=1){
   save(x,y,s*side,.055*cos(t*4),s)
   pathD('M67 0L132 -39L118 1L132 40Z','#efac38',brown,2)
   pathD('M-29 -27L18 -63L45 -31Z','#477d88')
   pathD('M-107 0Q-41 -80 87 0Q-50 82 -107 0Z','#f2e8bc',navy,4)
   pathD('M-107 0Q-41 -80 87 0Q-36 -10 -107 0Z','#498eb0')
   for(let j=0;j<6;j++) line([-19+13*j,-35+2*j,-25+13*j,-16],navy,5)
   dot(-70,-6,12,cream);dot(-72,-5,6,ink)
   pathD('M-51 -21Q-32 0 -50 21',null,navy,3)
   pathD('M-29 5L6 31L5 8Z','#e8b751')
   end()
 }
 function chestnut(x,y,s,r){
   save(x,y,s,r)
   pathD('M-43 15Q-48 -3 -29 -22L2 -54Q15 -37 31 -25Q62 12 26 33H-26Z','#984d2e','#6d3a22',4)
   oval(0,25,34,13,'#efb95d')
   oval(-18,-10,6,13,'#dd834b',null,0,.55)
   end()
 }
 function site25(i,t){
   const a=ease(t/4.7)
   box(0,0,W,H,'#bcc878')
   if(i===0||i===3){
     box(0,0,W,630,grad(0,610,'#bc7746','#805237'))
     for(let j=0;j<127;j++)oval(W*rand(j),H*rand(j+11),6+19*rand(j+53),6,j%2?'#8b543b':'#c18955',null,0,j)
     pathD('M0 155Q235 115 423 163T890 155T1280 149',null,'#daa061',20)
     if(i===0){
       save(613,313,1+.1*sin(t))
       line([-95,86,-290,256],navy,56)
       line([-174,146,-284,244],coral,70)
       dot(0,0,187,'#915534',navy,28)
       dot(0,0,173,null,'#85d4dd',9)
       bone(0,2,1.36,-.3)
       pathD('M-131 -65Q-112 -111 -73 -125',null,'#fffbf1ae',19)
       end();badge('？',917,198,1,cream,76)
     }else{
       const p=ease((t-.15)/3)
       bone(651,348,2.28,-.1)
       save();c.beginPath();c.rect(314+736*p,152,705,345);c.clip()
       box(307,150,750,356,'#935d3e')
       for(let j=0;j<76;j++)oval(320+680*rand(j),166+344*rand(j+38),6+17*rand(j+53),7,j%2?'#875333':'#af7652',null,0,j)
       end()
       save(293+718*p,301+121*sin(t*5),1,.68+.33*sin(3*t))
       box(-22,-313,44,248,'#f4b563',20,brown,4)
       box(-54,-95,108,49,'#8d9a9d',8,navy,4)
       for(let j=-7;j<=7;j++)line([7*j,-44,j*9,44-rand(j)*15],j%2?'#edcd81':'#cc955f',10)
       end()
       badge('なんの ほね？',516,170,(t-2.4)*2)
       if(t>2.7)spark(474,389,36,t)
     }
   }else if(i===1){
     save(640,280,1+.09*a);c.translate(-640,-280)
     jomonVillage(t);end()
     badge('さんないまるやま',991,143,(t-1)*2,cream,40)
   }else if(i===2){
     jomonVillage(t)
     box(0,411,W,178,'#b08154')
     for(let k=-1;k<2;k++){
       save(640+k*60,518,1+.08*sin(t*7+k))
       pathD('M-52 0Q-82 -52 -4 -108Q0 -54 41 -47Q64 -8 45 0Z',coral)
       pathD('M-29 0Q-43 -31 0 -58Q36 -21 32 0Z',yellow)
       end()
     }
     line([462,526,827,500],brown,24)
     line([473,507,807,532],'#805138',24)
     for(let j=0;j<5;j++)oval(522+j*64,535,39,12,j%2?'#63605c':'#8c887e')
     pot(640,461,1.34,t,true)
     badge('？',839,137,1,cream,61)
   }else if(i===4){
     box(0,0,W,619,grad(0,600,'#72e7df','#258da8','#2d5c88'))
     for(let j=0;j<9;j++)pathD('M'+(j*220+75*sin(t+j))+' 0l-364 560h-114l346 -560Z','#ffffe822')
     for(let j=0;j<29;j++)dot(W*rand(j),610-((t*83+741*rand(j+50))%648),3+11*rand(j+8),null,'#b2f5f479',3)
     for(let j=0;j<9;j++)fish((W+rand(j)*1750-t*128)%1750-110,82+rand(j+34)*405,.51+rand(j)*.3,t+j)
     fish(815-68*t,282+19*sin(t*3),2.17,t)
     badge('アジや サバ',703,472,(t-1.7)*2,yellow,40)
   }else{
     box(0,0,W,582,'#73ae6c')
     oval(644,322,563,221,'#edc789','#a3673d',14)
     for(let j=0;j<12;j++)oval(644,322,554-42*j,209-j*16,null,'#dca664',4)
     fish(349,286,1.57,t)
     pot(648,415,1.19,t,true)
     for(let j=0;j<5;j++){
       let p=pop((t-.21-j*.28)*2)
       if(p>.001)chestnut(839+j%3*96,270+(j>2?98:0),p*(1+rand(j)*.16),j-1.1)
     }
     badge('きの み',924,145,(t-1.9)*2)
     for(let j=0;j<7;j++)spark(123+162*j,441+35*sin(j),21,t,cream)
   }
 }
 // Asuka and Fujiwara. Diagrammatic cutaway of the Ishibutai stone chamber.
 function field(t){
   sky(t,true)
   ridge(200,71,'#78a489',6)
   ridge(261,89,'#4f8c66',1)
   for(let j=0;j<7;j++)thicket(j*215,337,.74,j)
   box(0,346,W,285,grad(338,249,'#b9cf64','#70a748'))
   for(let j=0;j<72;j++){
     let x=rand(j+49)*W,y=359+rand(j*6)*218
     line([x,y,x-6+4*sin(t*2+j),y-11],'#799a37',4)
     if(j%3===0)dot(x-6+4*sin(t*2+j),y-13,5,yellow)
   }
 }
 function boulder(x,y,sx,sy,n){
   save(x,y,sx,.067*sin(n),sy)
   const fill=['#929388','#777a75','#aba394','#948d80'][n%4]
   const p=pathD('M-106 11L-91 -43L-46 -61L52 -60L91 -42L107 4L86 50L43 60L-68 55L-98 39Z',fill,'#4d5051',3)
   c.clip(p)
   pathD('M-117 2L-86 -47L-31 -62L39 -66L88 -47L55 -35L-38 -33Z','#d6ceb6')
   pathD('M-108 21L-67 42L38 27L68 -25L103 -38L114 49L78 67H-112Z','#242c3645')
   line([21,-57,9,-39,18,-20,-3,4],'#4e535256',3)
   for(let k=0;k<24;k++)oval(rand(k+n)*198-99,rand(k+31+n)*110-55,2+rand(k)*4,2,'#41464440')
   end()
 }
 function chamber(x,y,s,t,inside=false){
   save(x,y,s)
   oval(4,3,458,37,'#494d354d')
   box(-247,-183,514,184,inside?'#655946':'#343135')
   if(inside){
     for(let j=0;j<3;j++)for(let q=0;q<2;q++)boulder((j-1)*90+20,-36-q*76,.48,.69,j+q)
     pathD('M-126 -12L137 -12L243 22H-237Z','#a49074')
   }
   for(let j of [-1,1]){
     boulder(256*j,-56,1.12,1.16,j+1)
     boulder(248*j,-148,1.06,.74,j+2)
     boulder(369*j,-28,.66,.58,j+4)
   }
   boulder(-161,-240,1.77,1.02,4)
   boulder(153,-231,1.57,1.26,6)
   boulder(-140,-309,.64,.36,3)
   if(!inside){
     boulder(-114,-54,.79,.84,5)
     boulder(-107,-135,.92,.84,3)
     boulder(76,-61,1.14,.99,2)
     boulder(79,-157,1.2,.68,1)
     for(let j=0;j<7;j++)oval(-145+j*17,-312+sin(j)*5,18,5,'#78884f')
   }
   end()
 }
 function palace(x,y,s){
   save(x,y,s)
   box(-243,-39,486,46,'#b39d84')
   for(let j=0;j<4;j++)box(-66+j*6,1-j*11,132-j*12,11,'#ded5bd',1,stone,1)
   box(-218,-182,436,145,'#fff9df')
   for(let j=-3;j<=3;j++){
     box(j*59-23,-151,46,113,'#976140')
     for(let n=-2;n<=2;n++)box(j*59+n*8-2,-143,4,66,'#e3a866')
     dot(j*59+12,-65,3,yellow)
   }
   for(let j=0;j<8;j++)box(-214+59*j,-171,15,135,coral)
   box(-242,-198,484,43,rust)
   for(let j=0;j<20;j++)box(j*24-234,-192,10,24,cream,3)
   pathD('M-338 -155Q-219 -189 -161 -274L-149 -282H149L161 -274Q219 -189 338 -155Q244 -165 0 -168Q-244 -165 -338 -155Z','#3a5363',navy,5)
   for(let j=-8;j<=8;j++)line([19*j,-266,32*j,-171],'#77959b',3)
   line([-176,-282,176,-282],navy,13)
   for(let j of [-1,1]){
     save(170*j,-281,j,0,1)
     pathD('M-15 0L-4 -26Q21 -23 25 -47L19 -2Z','#d5984c',brown,2)
     end()
   }
   end()
 }
 function site27(i,t){
   const a=ease(t/4.75)
   box(0,0,W,H,forest);field(t)
   if(i===0||i===2||i===3){
     const s=i===2?1.03+.15*a:.96
     chamber(640,466,s,t)
     if(!i){
       blossoms(t)
       badge('？',644,369,1,cream,76)
     }else if(i===2){
       birds(t);badge('いしぶたいこふん',746,96,(t-.47)*2)
       for(let j=0;j<3;j++)spark(309+j*338,209+j%2*95,24,t,cream)
     }else{
       save()
       let p=ease((t-.28)/2.5)
       c.beginPath();c.rect(0,482-424*p,W,510);c.clip()
       pathD('M39 480L281 114Q295 88 338 88H948Q980 88 996 110L1241 480Z','#966243dd')
       for(let j=0;j<120;j++)oval(125+1030*rand(j),181+295*rand(j+16),10,5,'#c699653d')
       pathD('M39 480L281 114Q295 88 338 88H948Q980 88 996 110L1241 480',null,'#9fbe4b',17)
       end()
       badge('むかしの すがた',640,295,(t-2.9)*2,cream)
     }
   }else if(i===1){
     for(let j of [-1,1])for(let n=0;n<5;n++)palace(640+j*(287+131*n),358,.44)
     pathD('M570 382L710 382L1074 600H180Z','#e4d3a6')
     palace(640,422,1.13)
     for(let j of [-1,1])thicket(643+j*524,478,1.21,j)
     birds(t);blossoms(t)
     badge('あすか・ふじわら',639,483,(t-.68)*2)
   }else if(i===4){
     box(0,0,W,610,'#483c38')
     save(640,291,1+1.11*a);c.translate(-640,-291)
     pathD('M372 591L555 256H714L910 591Z','#ab9474')
     box(488,85,316,346,'#514940')
     for(let j=0;j<3;j++)for(let n=0;n<3;n++)boulder(555+j*85,362-n*64,.44,.62,n+j)
     for(let j of [-1,1])for(let n=0;n<4;n++){
       let s=.49+n*.44,x=640+j*(143+n*131)
       for(let k=0;k<3;k++)boulder(x,341+n*33-k*104*s,s,s,k+n)
     }
     boulder(640,109,3.1,1.22,1)
     boulder(640,5,4.9,1.4,5)
     pathD('M176 594L543 358H734L1130 594Z',grad(358,235,'#7a6b59','#dcc495'))
     for(let j=0;j<73;j++){
       const r=rand(j+5)
       oval(640+(rand(j)-.5)*(195+621*r),366+216*r,2+rand(j)*11,3,'#56484340')
     }
     end()
   }else{
     chamber(640,458,1.05,t,true)
     const u=pop((t-.44)*2)
     if(u>.01){
       save(640,319,u)
       box(-149,-78,298,170,'#3c3130cb',18,yellow,5)
       text('おはかの へや',0,4,38,cream,272)
       end()
     }
     badge('てんじょう',810,87,(t-2.7)*2)
     if(t>2.72){
       save(792,145+sin(5*t)*6,pop((t-2.72)*2))
       pathD('M-13 -11H13V12H30L0 43L-30 12H-13Z',yellow,cream,4)
       end()
     }
     gusts(t)
   }
 }
 return {site12,site21,site22,site23,site25,site27}
}

