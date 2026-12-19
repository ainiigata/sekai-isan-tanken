// まちを訪ねる6本の小さな建築図鑑。すべて図形から描く。
module.exports = ({ c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water })=>{
 const bark='#723d28', tile='#294156', plum='#612b36', brick='#b74327', amber='#ffb735'
 const clip=(x,y,w,h)=>{c.beginPath();c.rect(x,y,w,h);c.clip()}
 function plaque(s,x,y,p=1,col=navy,size=34) {
   if(p<=0)return
   save(x,y,pop(p));const w=s.length*size+64
   box(-w/2,-size*.78,w,size*1.62,col,size*.8,cream,4)
   text(s,0,0,size,cream);end()
 }
 function pair(fn){for(let a of [-1,1]){save(0,0,a,0,1);fn(a);end()}}
 function arrow(x,y,xx,yy,color=coral,w=9){
   const d=Math.atan2(yy-y,xx-x)
   line([x,y,xx,yy],color,w)
   save(xx,yy,w/9,d);pathD('M-20 -16L4 0L-20 16',null,color,9);end()
 }
 function twinkles(t,x,y,w,h,n,col=yellow){for(let i=0;i<n;i++){
   spark(x+rand(i+33)*w,y+rand(i+21)*h,(9+rand(i)*14)*(.56+.44*sin(t*3+i)),t+i,col)
 }}
 function templeGround(t,sunset=false){
   box(0,0,W,H,cream);sky(t,sunset);ridge(286,73,sunset?'#9e9483':'#72b4b1',7)
   ridge(359,100,sunset?'#656e68':'#3d8e7e',5)
   for(let j=0;j<31;j++)pine(42*j,438,105+rand(j)*150,forest,j%2?'#3e8864':'#64a353')
   for(let k=0;k<5;k++)thicket(k*310,401,.86,k)
   box(0,415,W,210,grad(424,111,'#e8bf7d','#ffdfa0'))
   for(let k=0;k<65;k++)oval(rand(k)*W,430+rand(k+99)*122,5+12*rand(k*10),2,'#cf955b70')
 }
 function lantern(x,y,s,t){
   save(x,y,s);oval(4,0,61,10,'#8e5d384d')
   box(-15,-90,30,72,'#697574',4);box(-12,-90,15,72,'#93a18d')
   box(-41,-22,82,22,'#596767',3);box(-33,-30,66,12,'#9aa994',3)
   box(-34,-143,68,59,'#40545a',3);box(-26,-137,52,44,'#f1b451')
   dot(0,-116,11+sin(t*4),'#fff0ae');box(-3,-137,6,46,'#40545a');box(-26,-117,52,6,'#40545a')
   box(-41,-90,82,11,'#758679',5)
   pathD('M-55 -146Q-13 -155 0 -176Q13 -155 55 -146L48 -137H-48Z','#4e6766')
   line([-45,-148,-15,-158,0,-175],'#94ab8c',6);dot(0,-175,12,'#647672');end()
 }
 // 曲線の軒。棟から瓦を等間隔に並べる。
 function roof(x,y,w,h,red=false,flat=false){
   const base=red?'#9c3321':flat?'#5d3830':tile, light=red?'#ec6932':flat?'#855947':'#487080'
   save(x,y,w/200,0,h/55)
   pathD('M-195 -9Q-159 12 0 11Q159 12 195 -9L187 3Q150 23 0 22Q-150 23 -187 3Z',red?plum:bark)
   for(let k=-12;k<=12;k++)box(k*14-3,9-11*(k/12)**4,7,10,red?amber:'#d9854a')
   pathD('M-92 -51Q-146 -6 -200 -12Q-156 10 0 10Q156 10 200 -12Q146 -6 92 -51Z',grad(-53,60,light,base))
   if(!flat)for(let j=-17;j<=17;j++){
      const a=j/17
      c.beginPath();c.moveTo(a*90,-49);c.quadraticCurveTo(a*120,-20,a*181,8-15*a**4)
      paint(null,red?'#fb965a':'#72a1a7',2.7)
   }
   pathD('M-199 -12Q-156 10 0 10Q156 10 199 -12',null,flat?'#d5a367':red?'#ffe0b0':'#172f47',6)
   pair(()=>{pathD('M90 -50Q148 -6 200 -13',null,base,8);pathD('M90 -53Q148 -9 200 -16',null,red?'#ffb571':'#63808b',3)})
   box(-101,-58,202,11,base,5);box(-99,-57,198,3,red?'#ff9861':'#9bb6ac',2)
   end()
 }
 function gates(t){
   box(0,380,W,59,'#eee0bf');box(0,430,W,9,'#835f50')
   for(let j=0;j<20;j++)box(67*j,376,8,54,bark)
   for(let j=0;j<5;j++)roof(j*320,374,198,35)
   for(let k=0;k<2;k++)lantern(160+k*960,523,.89,t)
 }
 function pagoda(x,y,s,t,count=false){
   save(x,y,s);oval(0,0,244,14,'#86543450')
   for(let j=0;j<3;j++)box(-169+10*j,-8*j-7,338-20*j,10,j===2?'#d0c2a1':'#94877b',3)
   for(let j=0;j<5;j++){
     const w=128-j*16,yy=-22-j*66
     save(0,yy)
     box(-w,-57,w*2,57,j===0?'#deba84':'#f9deac')
     box(-w,-54,w*2,25,'#965535')
     for(let k=-3;k<=3;k++){
       box(k*w/3-5,-55,10,56,bark)
       box(k*w/3-5,-55,3,56,'#cb7341')
       box(k*w/3-12,-46,24,10,'#9f4725',2)
     }
     box(-w*.32,-36,w*.64,36,'#502e2a')
     line([0,-30,0,0],'#ab633d',3)
     for(let a of [-1,1])dot(a*6,-14,2,amber)
     box(-w-5,-27,w*2+10,6,bark)
     if(j>0){
       box(-w-17,-4,2*w+34,7,bark)
       for(let k=-5;k<=5;k++)box((w+13)*k/5-2,-16,5,15,bark)
       box(-w-18,-17,2*w+36,4,'#d35c31')
     }
     roof(0,-61,w+68,j===4?46:31)
     end()
   }
   box(-3,-481,6,96,tile)
   for(let i=0;i<9;i++)oval(0,-398-i*7,22-1.4*i,3.2,'#244752')
   pathD('M0 -482Q-14 -463 0 -457Q14 -464 0 -482',tile)
   dot(0,-482,5,amber)
   if(count)for(let j=0;j<5;j++){
     const p=pop((t-.97-j*.71)*3)
     if(p<=0)continue
     const yy=-83-j*66
     save(250,yy,p)
     line([-23,0,-49-16*j,0],cream,10)
     dot(0,0,27,yellow,cream,4);text(String(j+1),0,-2,34,navy);end()
   }
   end()
 }
 function horyu(i,t){
   templeGround(t,i===5);gates(t)
   if(i===0||i===1||i===5){
     const x=i===1?511:i===5?545:620
     pagoda(x,527,.95+.044*ease(t/4.5),t)
     if(i===0){
       blossoms(t);badge('？',931,207,.98+.015*sin(t),yellow,64);birds(t)
     }else if(i===1){
       birds(t);badge('ほうりゅうじ',921,205,t*1.4)
       plaque('ごじゅうの とう',921,300,(t-1.85)*2)
     }else{
       blossoms(t)
       badge('やく 1300ねん',954,266,(t-.94)*1.5,yellow,40)
       twinkles(t,764,149,374,247,9,cream)
     }
   }else if(i===2){
     pagoda(578,531,1.01,t,true)
     birds(t)
   }else if(i===3){
     pagoda(365,523,.99,t)
     box(633,82,582,427,'#fff7dfef',39,cream,6)
     for(let j=0;j<2;j++){
       let y=224+j*184,w=j?242:163,p=pop((t-.1-j)*1.8)
       if(p<=0)continue
       save(920,y,p)
       roof(0,0,w,57)
       line([-w,37,w,37],coral,6)
       for(let a of [-1,1])line([w*a,22,w*a,52],coral,6)
       text(j?'した':'うえ',0,-90,31,navy)
       end()
     }
   }else{
     pagoda(332,538,1.01,t)
     line([413,506,786,160],cream,7);dot(413,506,27,null,yellow,8)
     save(871,294,.91+.074*ease(t/3))
     dot(0,0,234,cream,cream,10);c.clip()
     box(-244,-244,488,488,'#f6deb5')
     for(let k=0;k<5;k++)box(-244,k*73-111,488,5,'#c28c57')
     box(-89,-247,178,493,grad(-165,401,'#753b29','#bb6635','#a7562c'))
     for(let k=-5;k<=5;k++){
       c.beginPath();c.moveTo(15*k,-247);c.bezierCurveTo(15*k-43,0,15*k+30,34,15*k,271);paint(null,'#f3984c80',5)
     }
     for(let k=0;k<4;k++)oval(-18,51,11+8*k,18+16*k,null,'#7e402f',4,-.12)
     box(-250,-136,500,34,bark);box(-115,-128,230,42,'#7b3c2c',4);box(-105,-113,210,14,'#cd663c')
     end()
     badge('きの はしら',1037,450,(t-1.7)*2)
   }
 }
 function maple(x,y,s,r,f){
   save(x,y,s,r)
   pathD('M0 0L-22 6L-14 -3L-31 -12L-11 -12L-20 -33L-5 -19L0 -45L5 -19L20 -33L11 -12L31 -12L14 -3L22 6Z',f)
   line([0,-13,0,10],'#a43d27',2.5);end()
 }
 function autumn(t){
   for(let k=0;k<2;k++){
     save(k*W,0,k?-1:1,0,1)
     pathD('M0 180Q92 54 256 67Q298 67 340 12Q311 92 247 78Q112 89 0 223',bark)
     for(let j=0;j<57;j++){
       let x=350*rand(j+10*k),y=155*rand(j*21)-x*.21
       maple(x,y,.6+rand(j),2*j+.072*sin(t+rand(j)),['#ffa626','#dc3931','#ef5929','#ffc932'][j%4])
     }
     end()
   }
   for(let j=0;j<9;j++){
      const y=(rand(j+5)*690+t*56)%690-50
      maple(W*rand(j+28)+52*sin(t*1.6+j),y,.46,j+t*1.48,j%2?'#ff9134':'#e03e21')
   }
 }
 function pondTrees(t,y,warm){
   box(0,0,W,H,cream);sky(t,warm);ridge(y-81,54,warm?'#b08c52':'#5f9f96',6)
   for(let j=0;j<40;j++){
     const x=j*35, h=66+58*rand(4*j),r=31+29*rand(j*7)
     if(j%4===1)pine(x,y+14,h*1.6,forest,'#3a804b')
     else{
       let col=warm?['#c63e23','#ffa523','#fc6d22','#83a44c']:['#8cb442','#649541','#4d994c','#387f52']
       dot(x,y-h*.75,r,col[j%4]);dot(x+6,y-h*.75-18,r*.68,col[j%4])
       dot(x-15,y-h*.75-19,r*.45,'#ffdc755e')
       box(x-3,y-h*.71,6,h*.74,bark)
       line([x,y-h*.5,x-22,y-h*.68],bark,5)
     }
   }
   for(let j=0;j<10;j++)thicket(j*151,y-20,.45,j)
   for(let j=0;j<32;j++)oval(j*42,y,27+rand(j)*21,13+14*rand(j+9),j%2?'#667369':'#6e855b')
   water(t,y,'#247c8a')
 }
 function goldHouse(x,y,s,t,amp=0,shine=1){
   save(x,y,s,0,amp<0?-s:s)
   const f=grad(-45,47,'#ffd85c','#ffc532','#c76b13')
   for(let j=0;j<3;j++){
     const w=j===2?127:191,yy=-j*84
     save(abs(amp)*sin(j+4.2*t),yy)
     if(amp<0)c.transform(1,0,.18*sin(5*t+j)*amp/11,1,0,0)
     box(-w,-80,w*2,81,j?grad(-75,60,'#d2730d','#ffe16b','#f4ac2c'):'#eee6c4')
     for(let k=-3;k<=3;k++){
       const q=w/7
       box((k*2-1)*q+5,-59,2*q-10,57,j!==2?'#493933':'#b45b07',k===0?0:5)
       for(let m=-1;m<=1;m++)box(k*2*q+m*7,-55,2,50,j?'#e2a63b':'#ac9079')
     }
     for(let k=0;k<=7;k++)box(k*2*w/7-w-4,-69,8,68,j?'#ffdd64':bark)
     if(j!==2){
       box(-w-43,-7,2*w+86,11,j?'#bf761e':'#593129')
       for(let k=-8;k<=8;k++)box(k*28-3,-32,6,32,j?'#ffc640':'#925637')
       box(-w-44,-28,2*w+88,6,j?'#ffe570':bark)
       box(-w-44,-15,2*w+88,4,j?'#ffc640':bark)
     }
     if(j>0){
       save()
       c.globalAlpha*=shine
       for(let m=-1;m<=1;m+=2) {
         let x=m*w*.69
         box(x-w*.24,-69,w*.49,61,f,1,'#e2941f',2)
         line([x-w*.2,-60,x+w*.17,-60],'#ffef9b',5)
       }
       end()
     }
     roof(0,-78,w+(j===2?50:75),j===2?67:43,false,true)
     end()
   }
   save(0,-317)
   pathD('M-7 10L-7 -4Q-18 -14 -6 -21Q0 -24 7 -7L33 -17L20 -4L39 9L9 4L6 12Z',yellow,'#aa6818',2)
   line([-14,-16,-6,-16],'#aa6818',3);end();end()
 }
 function kyoto(i,t){
   const y=i===2?514:302,x=i===2?571:636,s=i===2?1.38:.719
   pondTrees(t,y,true)
   const wave=i===4?ease((t-.55)*.8):i===5?1-ease(t*.6):0.06
   const shine=i===2?ease((t-.7)/1.32):1
   goldHouse(x,y,s,t,0,shine)
   if(i!==2){
     save();c.globalAlpha=.83
     goldHouse(x,y,s,t,-.12-wave*12)
     end()
     for(let k=0;k<50;k++){
       const yy=y+2+rand(k)*241
       const ww=(34+100*rand(k*12))*(.52+wave)
       let xx=x-242+rand(k+199)*465
       if(k%3===0)xx+=65*sin(t*2+k)
       oval(xx,yy,ww*.37,1+wave*4,k%3?'#e1ffff80':'#359b9cc4')
     }
     for(let j=0;j<5;j++){
       let a=(j/5+t*.31)%1
       oval(246+40*sin(j),464+58*sin(j*4),a*74,a*12,null,'#f4ffffaa',3)
     }
   }
   if(i===0||i===1||i===5){
     autumn(t)
     if(i===0){
       badge('？',974,244+7*sin(3*t),1,yellow,56)
       badge('？',974,393-7*sin(3*t),1,cream,56)
     }
     if(i===1)plaque('きんかくじ',957,150,t*1.4)
     if(i===5)twinkles(t,411,331,435,173,15,cream)
   }else if(i===2){
     for(let j=0;j<2;j++){
        const yy=208+j*122
        if(t>.7+j*.38){
          badge(j?'2かい':'3かい',1017,yy,(t-.7-j*.38)*2,yellow,33)
          twinkles(t,320,yy-32,502,59,10,cream)
        }
     }
   }else if(i===3){
      plaque('こっちが うえ',1023,136,t*2)
      plaque('さかさま！',1012,466,(t-1.4)*1.68)
      for(let k of [-1,1]){
        const d=ease((t-(k<0?.33:1.55))*1.5)
        if(d>0)arrow(373,y+k*19,373,y+k*(25+176*d),cream,10)
      }
   }else if(i===4){
     for(let j=0;j<6;j++){
       const phase=(t*.47+j*.16667)%1
       const u=phase*1630-280,yy=y+21+j*34
       save(u,yy,.85)
       pathD('M-112 0H45Q89 0 89 -23C89 -49 47 -49 53 -24Q55 -18 66 -20',null,'#ffffffbd',6);end()
       maple(u,yy+32,.58,t*4+j,coral)
     }
   }
 }
 function hall(t){
   templeGround(t)
   save(640,503,.89+.15*ease(t*.26))
   box(-393,-225,786,224,'#755243');box(-363,-219,726,214,'#422a26')
   box(-313,-342,626,122,cream)
   for(let j=-5;j<=5;j++){
     if(j%2)box(66*j-27,-151,54,140,bark)
     box(71*j-12,-218,24,207,bark);box(71*j-10,-216,6,207,'#bb7846')
     box(58*j-6,-300,12,95,bark)
   }
   for(let k=0;k<4;k++)box(-404+k*10,-8-7*k,808-20*k,11,k%2?'#b0aba2':'#dbd1ac',3)
   box(-393,-193,786,24,bark);box(-351,-285,702,13,bark)
   roof(0,-215,487,100);roof(0,-315,391,107)
   pathD('M-149 -212C-76 -211 -71 -285 0 -285C71 -285 76 -211 149 -212Z',cream,tile,11)
   for(let j=-2;j<=2;j++)box(26*j-6,-245,12,35,bark)
   pair(()=>pathD('M160 -424Q156 -472 224 -463Q185 -450 193 -424Z',yellow,'#a5742e',3))
   end();birds(t);blossoms(t)
 }
 function buddha(x,y,s){
   save(x,y,s)
   const bronze='#436a68', dark='#183f46', light='#84a997'
   // 光背と台座
   dot(0,-228,244,'#c6802f',yellow,7)
   for(let j=0;j<54;j++){
     save(0,-228,1,j*PI/27)
     pathD('M-8 -242Q-2 -272 0 -258Q17 -245 8 -231L4 -183L-4 -183Z','#ffdd67')
     if(j%3===0){dot(0,-217,18,'#bb732f','#ffe484',3);dot(0,-217,9,'#ffd55b')}
     end()
   }
   dot(0,-228,193,'#ffe092','#fff6bd',6);dot(0,-228,174,'#ffcf61','#d98e41',8)
   for(let k=-5;k<=5;k++){
     save(k*43,9,1,.098*k)
     pathD('M-24 50Q-34 22 0 -18Q34 22 24 50Z',bronze,dark,3)
     line([0,42,0,0],light,3);end()
   }
   // 法衣
   pathD('M-62 -298L-74 -267C-160 -253 -165 -224 -190 -112C-278 -118 -267 0 -180 0H179C276 0 270 -110 183 -112C164 -203 156 -251 79 -266L65 -306Z',grad(-274,274,'#507b72','#315a5a','#183d44'),dark,5)
   pathD('M-59 -299L-73 -264Q-69 -220 15 -192Q55 -209 72 -270L56 -305Z',bronze,dark,3)
   pathD('M-129 -249Q105 -133 84 -81Q12 -42 -96 -100',null,dark,10)
   pathD('M-112 -235Q-57 -179 42 -149M-125 -213Q-78 -144 22 -129M-118 -176Q-62 -116 12 -114M202 -96Q108 -79 90 -18M197 -67Q147 -56 126 -13M-201 -76Q-100 -5 54 -37',null,'#679586',6)
   pathD('M-112 -105Q-139 -68 -191 -94L-207 -194L-143 -194Z',bronze,dark,4)
   save(-166,-179,.95,-.11)
   pathD('M-31 12Q-39 -19 -32 -45Q-27 -57 -21 -44L-19 -67Q-15 -78 -7 -65Q-1 -88 7 -66Q15 -76 18 -59L19 -22Q36 -48 41 -31L27 4Q0 31 -31 12',bronze,dark,4)
   line([-21,-45,-20,-23],dark,3);line([-7,-65,-6,-25],dark,3);line([7,-65,7,-25],dark,3)
   pathD('M-14 -7Q-2 -12 8 4',null,light,3);end()
   pathD('M61 -98Q38 -103 26 -97Q21 -86 58 -86Q-20 -82 21 -62Q73 -46 104 -77Q107 -102 61 -98',bronze,dark,4)
   pathD('M27 -75Q62 -67 79 -82',null,light,3)
   // 顔。一眼の幅は約27、座像の高さは約405。
   pair(()=>{
     oval(69,-306,15,33,bronze,dark,4)
     pathD('M70 -288Q89 -336 69 -322',null,dark,4)
   })
   pathD('M-68 -341Q-82 -384 2 -387Q82 -384 68 -341L65 -301C53 -235 -53 -235 -65 -301Z',grad(-356,102,'#416a66','#648780','#42675e'),dark,4)
   oval(0,-365,69,38,dark)
   for(let j=0;j<4;j++)for(let k=-5;k<=5;k++){
     if(abs(k)>j+3)continue
     let xx=k*12,yy=-397+12*j+abs(k)*2.7
     dot(xx,yy,7.8,dark,'#1a333b',1.4);dot(xx-2,yy-2,2.7,'#4a7268')
   }
   dot(0,-340,5,'#e1c96f')
   pair(()=>{
     pathD('M10 -323Q24 -335 50 -322',null,dark,3.1)
     pathD('M15 -310Q27 -316 42 -310Q28 -304 15 -310',dark,dark,1.8)
     pathD('M13 -306Q27 -300 42 -306',null,light,1.5)
   })
   pathD('M-4 -310L-10 -293Q0 -286 10 -293',null,dark,3)
   pathD('M-14 -276Q0 -269 14 -276',null,dark,3)
   end()
 }
 function sanctuary(t) {
   box(0,0,W,H,grad(0,560,'#372136','#783831','#bc7540'))
   for(let j=0;j<12;j++){
     let x=j*118
     box(x,0,48,549,'#612933');box(x+5,0,12,549,'#a4573b')
     for(let k=0;k<4;k++)box(x-11,55+k*17,70,12,'#894336',2)
   }
   box(0,102,W,27,'#59262b');box(0,104,W,4,amber)
   for(let j=0;j<62;j++){
     dot(rand(j+174)*W+11*sin(j+t),564-(rand(j)*568+t*14)%568,1.5+rand(j+1)*3,'#ffd15190')
   }
 }
 function nara(i,t) {
   if(i===1){hall(t);return}
   sanctuary(t)
   if(i===0){
     buddha(639,509,.946+.045*ease(t/5))
     badge('？',1021,219+sin(t*2)*12,1,yellow,60)
     twinkles(t,243,100,225,393,9)
   }else if(i===2||i===3){
     const p=i===3?1:ease((t-1.45)*.33),scale=.94+5.2*p
     buddha(645+175*p,501+(256+6.14*310-501)*p,scale)
     if(i===3){
       const l=648-83,r=648+83
       line([l,287,l,351,r,351,r,287],cream,6)
       for(let k=1;k<10;k++)line([l+(r-l)*k*.1,352,l+(r-l)*k*.1,k===5?333:343],cream,4)
       badge('やく 1メートル',648,425,(t-.78)*1.4)
     }else if(p>.85)dot(645,259,110,null,yellow,7)
   }else{
     buddha(506,506,1)
     const q=i===4?15*ease((t-.37)*.28):15
     for(let j=0;j<15;j++){
       const p=pop((q-j)*1.6)
       if(p<=0)continue
       save(823,492.5-j*27,1,0,p)
       box(-24,-13,48,26,j%2?cream:yellow,3,navy,2)
       for(let k=-1;k<=1;k++)line([12,k*7,22,k*7],bark,2)
       if(j===0||j===4||j===9||j===14)text(''+(j+1),54,0,29,cream)
       end()
     }
     if(i===4)badge('？',1018,217,.99,yellow,58)
     else{
       badge('やく 15ほん',1065,228,t*1.8,yellow,39)
       plaque('15メートル',1065,324,(t-1.8)*1.7)
       twinkles(t,108,147,191,363,10)
     }
   }
 }
 // 神厩舎の彫刻。左から耳、口、目。
 function monkey(x,y,s,index,p,t){
   const fur=['#af6631','#975331','#b87039'][index],skin='#ffd092',nose='#e28763'
   save(x,y,s)
   oval(0,104,79,85,fur,bark,5)
   oval(0,110,51,60,'#f4b161')
   pair(()=>{
     oval(67,153,38,29,fur,bark,5)
     oval(43,175,37,16,skin,bark,4,.10)
     for(let j=1;j<4;j++)line([20+j*11,178,19+j*11,189],bark,2)
     dot(100,-3,32,fur,bark,5);dot(100,-3,21,skin);dot(100,1,12,nose)
   })
   oval(0,-9,101,95,fur,bark,6)
   pathD('M-48 -95Q-46 -114 -28 -113Q-8 -113 -3 -130Q8 -121 12 -113Q32 -126 43 -99Z',fur,bark,4)
   pathD('M-55 41C-122 -29 -53 -102 0 -58C53 -102 122 -29 55 41Q-4 89 -55 41Z',skin)
   const blink=1-.93*max(0,cos(1.88*t+index))**50
   pair(()=>{
     oval(38,-15,12,17*blink,ink);if(blink>.4)dot(35,-21,4,cream)
     oval(60,15,14,9,nose)
     pathD('M25 -44Q38 -53 51 -45',null,bark,4)
   })
   oval(0,39,51,36,'#ffc393')
   oval(0,12,16,9,'#ad5632');dot(6,12,2.5,bark);dot(-6,12,2.5,bark)
   pathD('M-20 38Q0 58 20 38',null,bark,5)
   pair(()=>{
     const hw=60+([104,24,38][index]-60)*p,hy=138+([-4,44,-12][index]-138)*p
     const a=109+26*p,b=124-38*p
     const arm='M64 88Q'+a+' '+(b+20)+' '+a+' '+b+'L'+hw+' '+hy
     pathD(arm,null,bark,44);pathD(arm,null,fur,35)
     save(hw,hy,1,-1.85+(1.95-index*.34)*p)
     oval(0,0,27,29,skin,bark,4)
     for(let j=-1;j<=1;j++){
       box(j*14-8,-32+abs(j)*5,17,32,skin,8,bark,3)
     }
     box(-21,-12,42,28,skin,8)
     oval(-21,7,10,18,skin,bark,3,-.39)
     end()
   })
   end()
 }
 function woodenPanel(x,y,s,t){
   save(x,y,s)
   box(-564,-226,1128,452,'#5b3429',8,plum,8)
   box(-544,-206,1088,412,grad(-210,430,'#305d64','#639490','#247468'),4,'#e9a958',6)
   for(let k of [-1,1]){
     save(k*499,-113,-k,0,1)
     pathD('M-32 313Q54 129 5 -91Q80 65 32 174Z',bark)
     pathD('M19 60Q81 -87 179 -62M12 34Q94 -39 264 -41',null,bark,11)
     for(let j=0;j<13;j++){
       const u=rand(j)*243,h=-40-24*rand(j)
       oval(u,h,45,26,forest);oval(u,h-10,38,22,j%2?'#8ec64a':'#469351')
     }
     end()
   }
   for(let j=0;j<3;j++)monkey((j-1)*320,-1,.92,j,1,t)
   for(let x of [-554,554])for(let y of [-213,213])dot(x,y,7,yellow)
   end()
 }
 function horse(t){
   save(647,540,1,.06*sin(t*2))
   pathD('M-72 5Q-25 -107 -50 -162Q33 -150 41 -84L80 13Z','#d5d8c7',bark,4)
   pair(()=>{pathD('M31 -167Q68 -232 59 -171L46 -149Z',cream,bark,4)})
   pathD('M-53 -148Q-44 -192 13 -177Q65 -173 48 -121L22 -52Q4 -27 -34 -49L-59 -110Z',cream,bark,3)
   pathD('M-49 -162Q-26 -202 48 -175Q8 -172 3 -134L-7 -144L-31 -129L-23 -156Z','#aa926c')
   oval(-12,-62,41,26,'#e6ba9b')
   for(let k of [-1,1]){
     dot(k*32-5,-121,7,ink);dot(k*32-7,-123,2,cream);dot(k*20-12,-64,5,bark)
   }
   line([-55,-94,32,-94],coral,9)
   end()
 }
 function nikko(i,t){
   if(i===0||i===5){
     templeGround(t);woodenPanel(640,302,.98+.034*sin(t*.9),t);autumn(t)
     if(i===0){badge('？',165,153+8*cos(t*2),1);badge('？',1118,151+10*sin(t*2),1)}
     else badge('さんざる',640,113,(t-.76)*2,yellow,35)
   }
   if(i===1){
     templeGround(t)
     save(640,512,.83+.27*ease(t/5))
     box(-401,-311,802,309,bark)
     for(let j=-6;j<7;j++)box(j*60-27,-305,55,284,'#b9713b')
     box(-164,-231,328,216,'#35282a')
     for(let k of [-1,1])box(181*k-12,-310,24,302,'#543026')
     woodenPanel(0,-256,.308,t)
     roof(0,-352,492,125,false,true)
     box(-432,-28,864,28,'#4b2e2a')
     end()
     plaque('にっこう とうしょうぐう',642,126,(t-.3)*2)
     lantern(118,523,.89,t);lantern(1165,523,.89,t)
   }
   if(i===2){
     const p=ease((t-1.3)/2.85)
     box(0,0,W,H,bark);save(640,173+137*p,1+.71*p)
     box(-590,-171,1180,679,'#b97a44')
     box(-260,126,520,321,'#3d2a28')
     for(let k of [-1,1]){
       box(k*285-22,-140,44,617,bark)
       for(let j=0;j<4;j++)box(k*(348+j*56),152,20,356,bark)
     }
     box(-638,114,1276,26,'#624033')
     save(-640,-173);horse(t);end()
     woodenPanel(0,0,.537,t)
     end()
     if(p>.65)twinkles(t,136,117,1040,377,14)
   }
   if(i===3||i===4){
     templeGround(t);ridge(434,62,'#79b644',7)
     if(i===3){
       dot(636,309,222,'#fff5bc',cream,10)
       const p=ease((t-.87)*1.1)-ease((t-2.17)*2)+ease((t-2.94)*2)
       monkey(636,257,1.37,2,p,t)
       badge('みざる',1012,286,(t-2.8)*2)
       twinkles(t,191,116,176,296,9,cream)
     }else{
       for(let k=0;k<2;k++){
         const x=k?921:359, p=ease((t-.55-k*2.22)*2)
         dot(x,278,193,'#fff0bc',cream,8);monkey(x,233,1.14,k,p,t)
         badge(k?'いわざる':'きかざる',x,487,(t-1-k*2.22)*2,yellow,39)
       }
     }
   }
 }
 function dragon(x,y,s,flip=1){
   save(x,y,flip*s,0,s)
   pathD('M-107 34Q-54 29 -47 -6L-82 -20L-55 -25L-105 -47L-43 -42L-89 -78L-37 -61L-21 -109L-7 -65L7 -101L26 -68L37 -98L49 -46Q13 -24 5 36Z','#ee702b','#762627',5)
   pathD('M-77 30Q-32 3 -31 -38C-29 -72 36 -78 47 -50L86 -48Q116 -43 99 -12L45 -10L84 0Q92 21 57 22L21 12L25 30Z','#f7b642','#762627',5)
   for(let j=0;j<3;j++)line([-56+j*22,24,-38+j*22,2],'#d85a21',6)
   pathD('M34 -8L96 -9L68 -4L89 3L43 2Z','#8a2b24')
   pathD('M72 -13L82 -13L75 -3L65 -12M40 -12L51 -13L46 -3Z',cream)
   pathD('M2 -57Q-33 -83 -54 -117Q-14 -92 12 -87L-3 -119L28 -79L18 -60',yellow,'#7e3621',4)
   dot(20,-40,17,cream,bark,4);dot(26,-41,10,navy);dot(29,-45,3,cream);dot(86,-34,5,bark)
   pathD('M62 -26Q99 -10 114 -34Q126 -55 106 -59',null,'#fff091',4)
   pathD('M17 -15Q49 2 25 30L28 5L2 24L9 -13',coral,bark,3)
   end()
 }
 function shuri(x,y,s){
   save(x,y,s)
   for(let j=0;j<2;j++){
     const w=405-j*23,h=j===0?147:111
     save(0,-j*158)
     box(-w,-h,w*2,h,brick)
     for(let k=-5;k<=5;k++){
       const xx=k*65
       box(xx-25,-h+24,50,h-35,'#83272b',3,'#f79c46',3)
       for(let m=-2;m<=2;m++)box(xx+m*9-2,-h+26,4,h-38,'#d63a22')
       box(xx-37,-h,11,h,'#f85932')
       box(xx-37,-12,11,11,amber)
       dot(xx,-h+12,6,yellow)
       box(xx-28,-40,56,4,'#eb9a4e')
     }
     box(-w-3,-14,w*2+6,12,'#a01f26')
     roof(0,-h-8,j?503:465,j===1?93:55,true)
     end()
   }
   pair(()=>dragon(231,-391,.46))
   box(-423,-8,846,31,'#e7c59b')
   for(let j=0;j<5;j++)box(-155-j*7,7*j,310+14*j,8,j%2?'#b89a81':'#fff0bf')
   box(-109,-185,218,185,'#972225')
   for(let j=-2;j<=2;j++){
     let xx=42*j
     box(xx-17,-154,34,142,coral,3,amber,3)
     for(let k=0;k<4;k++)box(xx-11+k*7,-143,3,94,plum)
     dot(xx,-29,6,yellow)
   }
   pair(()=>{box(100,-168,19,189,'#d8442d');for(let i=0;i<4;i++)pathD('M96 '+(-i*42)+'q10 -25 25 -26',null,amber,7)})
   pathD('M-198 -177C-94 -173 -105 -271 0 -271C105 -271 94 -173 198 -177Z',brick,'#702529',13)
   pathD('M-198 -173C-94 -169 -105 -265 0 -265C105 -265 94 -169 198 -173Z',null,'#ffdd7e',8)
   pathD('M-94 -193Q-2 -317 94 -193Z',brick,amber,5)
   dragon(0,-238,.26)
   box(-53,-217,106,49,plum,3,yellow,4)
   for(let j=-1;j<=1;j++)dot(j*28,-194,8,yellow)
   end()
 }
 function hibiscus(x,y,s,r){
   save(x,y,s,r)
   for(let k=0;k<5;k++){
     c.rotate(2*PI/5)
     oval(0,-23,22,28,'#fb4833','#c1262f',2)
     line([0,-10,0,-33],'#ff7f50',3)
   }
   dot(0,0,15,'#ae1732');line([0,0,30,-12],'#fff3ac',5);dot(32,-13,7,yellow);end()
 }
 function gardenEdges(t) {
   for(let k=0;k<2;k++){
     thicket(k*W,558,.8,1+k)
     for(let j=0;j<4;j++)hibiscus(k===0?28+j*42:W-21-j*41,488+27*sin(j),.45+.35*rand(j+5),.11*sin(t*2+j)+j)
   }
 }
 function ryukyu(i,t){
   box(0,0,W,H,cream);sky(t)
   if(i===1){
     water(t,309)
     pathD('M-5 333Q48 269 146 276Q241 249 320 280L393 342Z',forest)
     pathD('M826 325Q899 267 977 298Q1104 236 1300 259L1294 356Z','#277756')
     for(let k=0;k<11;k++)oval(539+rand(k)*186,457+rand(k+4)*58,41,5,'#107f8e54')
     save(512+44*t,431+8*sin(2*t),1,.045*sin(t*1.5))
     box(-9,-231,14,226,bark)
     pathD('M-201 -41Q0 -12 208 -59L135 8Q0 36 -170 13Z',bark,plum,5)
     pathD('M-191 -29Q0 0 191 -45',null,yellow,7)
     pathD('M-7 -214L-108 -186Q-157 -122 -127 -63L-7 -47Z',cream,bark,4)
     for(let k=0;k<6;k++)line([-115-21*sin(k*.53),-179+k*23,-10,-207+k*30],brick,4)
     pathD('M7 -200L105 -151L132 -65L8 -53Z','#d2502b',bark,4)
     for(let k=0;k<5;k++)line([5,-183+k*29,106+k*6,-149+k*21],'#ffae53',5)
     pathD('M0 -240Q58 -211 96 -250L88 -215Q46 -189 0 -209Z',coral);end()
     badge('りゅうきゅう おうこく',648,119,(t-1.17)*1.4)
     save(-415,28);birds(t);end();gardenEdges(t);return
   }
   ridge(334,80,'#78bbb0',3);ridge(364,54,'#429579',2)
   for(let k=0;k<5;k++)thicket(k*310,431,.88,k)
   box(0,441,W,167,'#f8e1bc')
   for(let k=-6;k<=6;k++)pathD('M'+(640+k*104)+' 445l'+k*14+' 160h46l'+(-k*14)+' -160',k%2?'#c97359':'#ede0c9')
   if(i===3||i===4){
     const p=ease((t-1)*.33)
     if(i===3){
       const z=1.02+1.48*p
       shuri(640-443*p,510+702*p,z)
       if(p>.75)dot(640-443*p+z*232,510+702*p-z*401,114,null,yellow,8)
     }else{
       roof(640,453,873,161,true)
       const left=ease((t-1.3)*1.1)
       for(let j of [-1,1]){
         if(j===-1)c.globalAlpha=.4+.6*left
         dragon(640+295*j,280,1.45,j)
         c.globalAlpha=1
         if(j>0||left>.75)twinkles(t,447+295*j,101,371,186,8,cream)
       }
       badge('りゅう',640,151,(t-.17)*2,yellow,36)
     }
     return
   }
   shuri(640,492,.91+.052*ease(t/4.8));gardenEdges(t)
   if(i===0){save(-425,28);birds(t);end();badge('？',1008,138+7*sin(t*2),1,yellow,54)}
   if(i===2){badge('グスク',249,151,t*2);plaque('しゅりじょう',1011,158,(t-2)*2)}
   if(i===5){
     plaque('ちゅうごく',218,126,t*2);plaque('にほん',1031,126,(t-.86)*2)
     if(t>1.77)twinkles(t,295,194,696,232,13,cream)
   }
 }
 function gardenPine(x,y,s,t){
   save(x,y,s)
   pathD('M-131 0Q-113 -57 13 -119Q52 -152 -11 -218Q81 -164 44 -110Q-68 -30 -61 6Z','#603c30')
   pathD('M-101 0Q-67 -65 -4 -92Q33 -115 38 -142',null,'#9b6643',9)
   for(let j of [-1,1]){
     pathD('M-23 -86Q'+(j*123)+' -98 '+(j*147)+' -163',null,bark,17)
     pathD('M33 -139Q'+(j*89)+' -160 '+(j*74)+' -202',null,bark,12)
   }
   for(let j=-3;j<=3;j++){
     const xx=j*61,yy=-247+abs(j)*32+4*sin(t+j)
     oval(xx,yy,84,22,forest)
     for(let k=-2;k<=2;k++){
       dot(xx+24*k,yy-19+6*k*k,27,forest)
       dot(xx+24*k,yy-27+6*k*k,24,'#458853')
       oval(xx+26*k-4,yy-41+6*k*k,22,11,'#82b743')
     }
   }
   end()
 }
 function lakeView(t,sunset=false){
   pondTrees(t,291,false)
   if(sunset)box(0,0,W,546,'#ffbb7e3d')
   save(393,287,.62)
   box(-170,-108,340,106,'#ffeac4')
   for(let j=-4;j<=4;j++)box(37*j-6,-106,12,106,bark)
   box(-72,-90,144,90,'#612c20')
   for(let j=-3;j<=3;j++)box(18*j-4,-80,8,81,'#ad744b')
   roof(0,-104,237,88)
   box(-197,-7,394,14,'#60473b')
   end()
   for(let j=0;j<5;j++){
     let p=(t*.38+rand(j))%1
     oval(280+138*j,362+60*sin(j),p*98,p*16,null,'#ffffefa0',2.7)
   }
   gardenPine(1076,318,1,t)
   oval(1064,317,181,28,forest);oval(1099,309,163,21,'#8cb344')
 }
 function monolith(x,y,s){
   save(x,y,s)
   oval(14,0,116,16,'#13505cb3')
   pathD('M-64 -8L-51 -72L-59 -141L-24 -164L19 -228L43 -206L69 -97L61 -9L-12 2Z','#697179','#4a6266',4)
   pathD('M-64 -8L-51 -72L-59 -141L-24 -164L19 -228L-2 -152L7 -78Z','#acb3aa')
   pathD('M-26 -4L16 -69L12 -147L43 -206L69 -97L61 -9L-12 2Z','#475763')
   pathD('M-42 -84L-28 -114L-21 -65L-15 -46L-60 -5L-48 -51Z','#899192')
   pathD('M-58 -138L-33 -165L-6 -174L-22 -146Z','#75a342')
   end()
 }
 function bank(t,p,r){
   pathD('M-11 357Q267 439 427 417Q780 351 875 472Q1066 521 1300 400V605H-11Z','#c69157')
   pathD('M-11 367Q267 453 427 431Q780 368 875 485Q1066 538 1300 414V605H-11Z',grad(393,168,'#efd394','#ce9957'))
   for(let j=0;j<126;j++){
     const x=rand(j+49)*1275
     const n=clamp((p-rand(j+131)*.62-x*.00012)*4.8)
     if(n===0)continue
     const y=425+rand(3*j)*124+max(0,79*(1-abs(x-978)/230))-max(0,41*(1-abs(x-36)/196))
     const z=y-445*(1-n)*(1-n)-10*abs(sin(n*3*PI))*(1-n)
     const w=8+14*rand(j+4)
     oval(x+3,y+5,w,n*7,'#80644a55')
     oval(x,z,w,w*.64,['#f4e5c7','#dfbf88','#bcc1af','#dcb683','#aa9781'][j%5],'#957957',1,-.15+rand(j+14)*.3)
     oval(x-4,z-w*.32,w*.52,w*.23,'#fff8d9a8')
   }
   if(r>0){
     monolith(839,448-(1-r)*542,.85)
     for(let j=0;j<6;j++){
       const x=707+j*55,y=454+29*abs(sin(j*.7))-(1-r)*498
       oval(x,y,37,22,'#596869')
       oval(x-7,y-7,26,16,j%2?'#898d8b':'#a1a29a')
     }
   }
 }
 function surf(t){
   const w=(t*.51)%1,x=225+614*ease(w*1.37)
   save(x,402,.8+sin(w*PI)*.3)
   c.globalAlpha*=sin(w*PI)
   pathD('M-365 25Q-220 17 -121 -51Q-18 -143 51 -37Q-7 -79 -2 -9L9 19Z','#257eb4','#c3f7f8',6)
   pathD('M-238 19Q-104 -16 -56 -38Q-59 -3 -25 4',null,'#5ed2db',8)
   for(let j=0;j<11;j++){
     const xx=j*14-106
     dot(xx,-66-21*cos(j*.34+4.7),11+rand(j)*9,'#e7ffff')
   }
   end()
   const a=clamp((w-.57)*2.5)
   if(a>0)for(let j=0;j<38;j++){
     const u=rand(j)*2-1
     const y=418-4*a*(1-a)*(72+rand(j+10)*113)
     const x=797+u*a*228
     oval(x,y,(1-a)*8,(1-a)*17,'#ebffff',null,0,u*.59)
   }
 }
 function hira(i,t){
   lakeView(t,i===5)
   if(i===0||i===1||i===5){
     bank(t,1,1)
     if(i===0){birds(t);badge('うみ？',646,159,t*2)}
     if(i===1){plaque('もうつうじ',381,107,t*2);badge('いけ',641,350,(t-1.88)*2,yellow,35)}
     if(i===5){blossoms(t);twinkles(t,208,306,646,117,16,cream)}
   }else{
     if(i===2){
       bank(t,ease((t-.18)*.25),0)
       badge('ちいさな いし',609,157,(t-.46)*1.55,yellow,40)
     }
     if(i===3){
       bank(t,1,ease((t-2.07)*.84));badge('すなはま',535,155,t*1.4)
       if(t>3.25)twinkles(t,742,213,174,255,8,cream)
     }
     if(i===4){
       bank(t,1,1);surf(t+.16)
       badge('ざぶん！',594,159,t*1.75,yellow,51)
     }
   }
 }
 return {site1:horyu,site5:kyoto,site9:nara,site10:nikko,site11:ryukyu,site16:hira}
}
