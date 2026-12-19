/* The camera tilts around the same four-sided solid from the horizon to the zenith.
   Approximate original dimensions in metres: base 230.3, height 146.5.
   https://egymonuments.gov.eg/en/monuments/the-great-pyramid
   https://www.usna.edu/Users/math/meh/_files/documents/pyr.pdf */
module.exports=({c,W,H,PI,sin,cos,max,min,abs,navy,cream,yellow,coral,ink,forest,
 clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,birds})=>{
 const sienna='#984a35', ochre='#b76836', jade='#00887f', blue='#146491'
 const mix=(a,b,k)=>a+(b-a)*k
 const along=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)]
 function poly(vertices,fill,stroke,width=2){
   c.beginPath()
   for(const [x,y] of vertices)c.lineTo(x,y)
   c.closePath();paint(fill,stroke,width)
 }
 function drawPyramid(x,y,radius,pitch,yaw,rows=17,limestone=0){
   const project=(u,v,w)=>[cos(yaw)*u+sin(yaw)*w,(cos(yaw)*w-sin(yaw)*u)*sin(pitch)-v*cos(pitch)]
   const corners=[project(-1,0,1),project(1,0,1),project(1,0,-1),project(-1,0,-1)]
   const tip=project(0,146.5/(230.3/2),0)
   const ys=[...corners,tip].map(v=>v[1]),lo=min(...ys),hi=max(...ys)
   const r=min(radius,426/(hi-lo))
   const screen=([dx,dy])=>[x+r*dx,y+r*(dy-(hi+lo)/2)]
   const base=corners.map(screen),top=screen(tip)
   const colors=['#ffd577','#e58c43','#bd623b','#ffaf4e']
   for(let i=0;i<4;i++){
     let a=base[i],b=base[(i+1)%4]
     if((b[0]-a[0])*(top[1]-a[1])-(b[1]-a[1])*(top[0]-a[0])>=-.01)continue
     poly([a,b,top],colors[i],ochre,2.5)
     for(let j=0;j<rows;j++){
       const l=along(a,top,j/rows),h=along(a,top,(j+1)/rows)
       const v=along(b,top,j/rows),w=along(b,top,(j+1)/rows)
       const count=max(1,Math.ceil((rows-j)*1.1))
       let last=0
       for(let k=1;k<=count;k++){
         const next=k===count?1:(k+.44*rand(j*22+k)-.21-(j%2)*.28)/count
         const brick=[along(l,v,last),along(l,v,next),along(h,w,next),along(h,w,last)]
         const shade=rand(i*900+j*45+k)
         poly(brick,shade>.62?'#fff6c131':shade>.34?'#96433216':null,'#84321934',1.55)
         if(shade>.6&&rows>8) line([...brick[2],...brick[3]],'#fff9c578',2)
         last=next
       }
     }
     if(limestone>0){
       const left=along(top,a,limestone),right=along(top,b,limestone)
       poly([top,left,right],['#fff2c9','#efc995','#c99c70','#ffe1a5'][i],ochre,1)
       for(let j=1;j<12;j++) line([...along(top,left,j/12),...along(top,right,j/12)],'#bf7d442d',1.5)
     }
     line([...a,...top,...b],'#ffebad9c',2.6)
     line([...a,...b],sienna,2.2)
   }
   return {top,base}
 }
 function trace(points,p,t){
   let n=points.length,dist=clamp(p)*n
   if(dist<=0)return
   for(let i=0;i<n&&i<dist;i++){
     const a=points[i],b=along(a,points[(i+1)%n],clamp(dist-i))
     line([...a,...b],cream,18)
     line([...a,...b],coral,10)
     dot(...a,14,coral,cream,4)
     if(dist<=i+1){
       dot(...b,20,yellow,cream,5)
       spark(...b,14,t,navy)
     }
   }
 }
 function desert(t,lift=0,evening=false){
   const horizon=370-570*lift
   box(0,0,W,H,evening?grad(0,460,'#524773','#e77962','#ffc060','#ffe294'):grad(0,425,'#3bb8da','#95e1ef','#fff1c3'))
   save(0,-570*lift)
   const x=1050+8*sin(t*.4), y=evening?261+10*t:135-2*t
   for(let i=0;i<3;i++)dot(x,y,109-i*17,['#fff4b039','#fff2b778','#fff4b4'][i])
   dot(x,y,65,evening?'#ffdd75':'#ffd254')
   for(let j=0;j<16;j++){
     const a=j*PI/8+t*.05
     line([x+cos(a)*95,y+sin(a)*95,x+cos(a)*(110+j%2*16),y+sin(a)*(110+j%2*16)],'#fff9ce',6)
   }
   for(let j=0;j<6;j++){
     const dx=((j*307+14*t)%1750)-213,dy=120+149*rand(77+j)
     save(dx,dy,.54+rand(j)*.54)
     pathD('M-193 7Q-134 -5 -89 -7Q-65 -34 -36 -22C7 -84 53 -38 65 -21Q102 -30 138 0L202 8Z','#fff9e3b5')
     line([-125,19,-50,19],'#fff9e3a0',4);end()
   }
   pathD('M-20 345Q100 287 242 304L339 319Q420 290 585 323Q746 280 928 303L1097 335Q1245 293 1300 285V425H-20Z',evening?'#c87350':'#efbb75')
   pathD('M-20 354Q160 319 335 354Q537 409 828 352Q1151 291 1300 365V430H-20Z',evening?'#dc8f5a':'#ffe399')
   end()
   box(0,horizon,W,H+220,evening?grad(horizon,235,'#fcc265','#db7943'):grad(horizon,340,'#ffdb8c','#f6bc68','#e59042'))
   for(let j=0;j<15;j++){
     const yy=horizon+j*61+24*rand(j)
     save(-50+rand(j*4)*W,yy,1+j%4*.4)
     pathD('M-220 3Q-44 -29 120 -7Q-33 -19 -220 3','#fff4bd78')
     pathD('M-240 7Q-66 -14 52 -4Q-66 -5 -240 7','#a446291e');end()
   }
   for(let j=0;j<142;j++){
     const px=rand(j*23)*W,py=horizon+810*rand(j*23+1)
     oval(px,py,2+rand(318+j)*13,1.3+rand(j)*2,j%2?'#ffeeb57e':'#a84a281d')
   }
 }
 function palm(x,y,s,t){
   save(x,y,s);oval(-22,-2,90,7,'#bd622e5a')
   pathD('M-18 0Q17 -102 -8 -237L7 -243Q40 -104 15 0Z',ochre,sienna,3)
   for(let j=0;j<12;j++){
     let dx=16*sin(j*PI/12)
     line([dx-10,-j*18-9,dx+8,-j*18-5],sienna,5)
   }
   for(let i=0;i<8;i++){
     save(0,-230,i%2?-1:1,((i%2?-1:1)*(.5-.43*Math.floor(i/2)))+sin(t*2+i)*.045,1)
     pathD('M0 0Q76 -82 146 23L113 4L122 19L82 -2L91 13L48 -6L56 8L29 0L37 9L0 5Z',i<4?forest:jade)
     pathD('M0 1Q67 -39 133 13',null,'#92bc67',3);end()
   }
   for(let j=0;j<3;j++)oval((j-1)*10,-222+j%2*9,9,13,j%2?'#e27828':'#ffc456',sienna,2)
   end()
 }
 function camel(x,y,s,t){
   save(x,y,s)
   const step=t*5, bob=4*abs(sin(step))
   oval(0,0,106,9,'#93432d50')
   for(let j=0;j<4;j++){
     const angle=step+PI*(j%2)+1.02*Math.floor(j/2),ankle=26*sin(angle),lift=13*max(0,cos(angle))
     const hip=j<2?-44:37,color=j%2?'#753e33':'#ab552e'
     line([hip,-76-bob,hip+ankle*.5+(j<2?-6:5),-36-lift*.6,hip+ankle,-6-lift],color,10)
     oval(hip+ankle+4,-4-lift,10,5,color)
   }
   save(0,-bob)
   pathD('M-58 -94Q-78 -90 -74 -58T-83 -39',null,sienna,6)
   pathD('M-50 -66Q-74 -98 -40 -108C-13 -122 -25 -145 4 -145Q23 -144 34 -109Q48 -105 53 -84Q13 -52 -50 -66Z','#c67535',sienna,3)
   pathD('M39 -92Q62 -67 68 -107T84 -144',null,sienna,28)
   pathD('M39 -93Q62 -68 68 -107T84 -144',null,'#c67535',22)
   save(86,-145,1,.07*sin(step))
   oval(-9,-12,5,11,sienna,null,1,-.45)
   oval(10,-2,24,13,'#cd803c',sienna,2)
   oval(24,1,13,9,'#efb577')
   dot(5,-7,3.7,ink);dot(29,-2,2.2,sienna)
   pathD('M16 4Q21 8 31 4',null,sienna,2)
   line([15,-14,9,10],coral,4);end()
   pathD('M-38 -110Q0 -114 32 -109L26 -65L-35 -65Z',blue,cream,2)
   box(-33,-103,60,29,coral,3)
   for(let i=-1;i<=1;i++)poly([[-3+20*i,-98],[5+20*i,-89],[-3+20*i,-79],[-11+20*i,-89]],yellow)
   for(let j=0;j<5;j++)line([-32+j*14,-65,-32+j*14+sin(step)*4,-56],yellow,4)
   end();end()
 }
 function opening(t){
   desert(t)
   drawPyramid(252-8*t,317,138,.07,-.37,7)
   drawPyramid(1020+7*t,340,98,.07,-.5,6)
   oval(671,451,419,34,'#b4562c62')
   drawPyramid(626,270,262+5*t,.091,-.55+.04*t)
   birds(t-11)
   pathD('M-40 455Q196 429 493 496T1310 430V582H-40Z','#ffc663')
   pathD('M-40 523Q330 446 681 514T1320 470V590H-40Z','#ed9544')
   palm(88,492,.84,t);palm(1196,493,1.02,t);palm(1256,470,.67,t+.8)
   camel(536+45*t,511,.54,t+.4);camel(377+45*t,526,.74,t)
   save(843,138+7*sin(t*2.4),.87+.1*sin(t*2),.13)
   dot(0,0,64,coral,cream,7);text('？',0,0,93,cream);end()
   for(let i=0;i<4;i++)spark(530+rand(i+3)*185,85+rand(i)*87,17+i,t,cream)
 }
 function scaleView(t){
   desert(t)
   const az=-.42+.05*t
   oval(781,442,370,30,'#ad5b2b42')
   const {top,base}=drawPyramid(741,279,265,.077,az,18,ease((t-1.1)/2.4))
   palm(70,475,.8,t);camel(413+32*t,511,.66,t)
   const left=315,hi=top[1],lo=(base[0][1]+base[2][1])/2
   const p=ease((t-.34)/1.66),y=mix(lo,hi,p)
   line([left,lo,left,y],navy,7)
   for(const h of [lo,y])line([left-16,h,left+16,h],navy,7)
   save();c.setLineDash([10,11])
   line([left,y,top[0],y],'#2344647d',3)
   end()
   if(t>.9){
     save(319,236,pop((t-.9)*1.45))
     box(-159,-61,318,122,cream,30,navy,5)
     text('もとの たかさ',0,-26,31)
     text('146.5 メートル',0,24,41,sienna)
     end()
   }
   badge('クフおう',738,350,(t-2.1)*1.75,yellow,44)
   if(t>1.8)spark(...top,30*pop((t-1.8)*2),t,cream)
 }
 function front(t){
   desert(t)
   palm(78,480,.81,t);palm(1201,470,.57,t)
   const {top,base}=drawPyramid(640,280,309,0,0)
   trace([base[0],top,base[1]],(t-.5)/2.53,t)
   badge('さんかく',640,336,(t-3)*2.1,cream,49)
   camel(86+35*t,523,.49,t)
   if(t>3.4)for(let j=0;j<3;j++)spark(629+rand(j)*141,93+rand(j+1)*64,18,t,cream)
 }
 function lookingDown(t,overhead){
   const u=overhead?1:ease((t-.32)/4.03)
   desert(t,u)
   const {base}=drawPyramid(640,280,mix(309,207,u),u*PI/2,.28*sin(u*PI),17)
   if(!overhead){
     save(217,419-226*u,.95*pop(t*2)*(1-ease((t-3.68)/.9)))
     pathD('M0 -97L64 -19H32V49H-32V-19H-64Z',jade,cream,6)
     for(let i=0;i<2;i++)line([-24,71+i*20,24,71+i*20],cream,8)
     end()
     for(let i=0;i<7;i++){
       let x=(i%2?34:970)+rand(i+6)*268
       let y=(rand(i)*590+u*1340)%620-35
       line([x,y,x,y+sin(u*PI)*80],'#fff8daaa',sin(u*PI)*9+.1)
     }
   }else{
     let p=(t-.38)/2.84
     trace(base,p,t)
     for(let j=0;j<4;j++){
       const a=base[j],b=base[(j+1)%4]
       if(p*4>j+.84){
         const mid=along(a,b,.5),v=pop((p*4-j-.84)*3)
         save(...mid,v,PI*j/2)
         for(const dx of [-6,6])line([dx,-12,dx,12],navy,5)
         end()
       }
       if(t>3.2){
         const dx=Math.sign(640-a[0]),dy=Math.sign(280-a[1])
         save(...a,pop((t-3.2)*2))
         line([dx*31,0,dx*31,dy*31,0,dy*31],navy,5)
         end()
       }
     }
     badge('まうえ',231,203,(t-.34)*1.7,cream,44)
     badge('せいほうけい',640,280,(t-3.18)*2,yellow,46)
     if(t>3.4)for(const [x,y] of base)spark(x+Math.sign(x-640)*40,y+Math.sign(y-280)*33,22,t,cream)
   }
 }
 function chamber(t){
   desert(t,0,true)
   palm(1190,486,1.04,t);palm(1260,452,.62,t+.7)
   drawPyramid(433,297,311,.025,-.25,17,ease(t*.71))
   badge('やく 4500ねんまえ',573,50,(t-.2)*1.75,yellow,40)
   const zoom=ease((t-1.36)/1.05)
   if(zoom>0){
     box(420,351,47,21,ink,1,cream,4)
     dot(444,362,35+8*sin(t*6),null,coral,7)
     const x=mix(444,907,zoom),y=mix(362,299,zoom)
     line([468,362,x,y],cream,10)
     save(x,y,zoom)
     dot(0,5,202,'#32252f45');dot(0,0,199,navy,cream,11)
     save();dot(0,0,185,'#572e3a');c.clip()
     for(let j=0;j<8;j++)for(let i=-2;i<2;i++){
       const dx=130*i-52*(j%2),dy=j*53-196
       box(dx,dy,127,50,j%2?'#925148':'#85443d',3)
       line([dx+8,dy+9,dx+111,dy+9],'#ae6451',4)
     }
     const glow=c.createRadialGradient(-85,-50,5,0,0,200)
     glow.addColorStop(0,'#ffcc6b88');glow.addColorStop(1,'#ffcc6b00')
     box(-190,-190,380,380,glow)
     box(-193,85,386,111,'#aa6452')
     oval(8,110,145,22,'#472b38a0')
     // The plain rectangular stone sarcophagus in the King's Chamber, enlarged.
     save(2,79,min(1,.8+ease((t-2.1)/.88)*.2))
     poly([[-130,-69],[73,-69],[73,39],[-130,39]],'#c87960','#6d3640',4)
     poly([[73,-69],[127,-110],[127,0],[73,39]],'#8a4645','#6d3640',4)
     for(let j=0;j<64;j++)dot(-124+rand(j+44)*188,-63+rand(j+17)*92,rand(j*4)*2.2+1,j%2?'#fbc78b60':'#86394242')
     poly([[-130,-69],[-76,-110],[127,-110],[73,-69]],'#ffbf86','#733840',4)
     poly([[-93,-81],[-67,-99],[90,-99],[64,-81]],'#582e35')
     line([-127,-65,69,-65],'#ffb385',5)
     end();end()
     if(t>2.6)for(let i=0;i<3;i++)spark(-122+i*102,-52+sin(i*6+t)*20,15,t,cream)
     end()
   }
   badge('おうさまの おはか',891,471,(t-2.84)*1.75,cream,39)
 }
 function site28(i,t){
   if(i===0)opening(t)
   else if(i===1)scaleView(t)
   else if(i===2)front(t)
   else if(i<5)lookingDown(t,i===4)
   else chamber(t)
 }
 return {site28}
}
