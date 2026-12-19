// Venice and its Lagoon. All the canals, boats and little travellers are drawn live.
module.exports=({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,birds,water})=>{
 const tiles='#be5239', stone='#e6ba88', turquoise='#167b88',sand='#ffe2a8'
 const walls=['#ffcb84','#fa896c','#ffe8bd','#f1a690','#fec159','#db8070']
 function palace(x,y,s,n){
  save(x,y,s)
  const high=182+Math.floor(rand(n+2)*2)*69
  box(-71,-high,142,high,walls[n%6])
  box(44,-high-37,15,35,tiles)
  box(41,-high-37,21,7,stone)
  pathD(`M-79 ${-high}l22 -29h114l22 29Z`,tiles)
  box(-76,-high,152,9,cream)
  for(let i=0;i<high-76;i+=66){
   for(let j=-1;j<=1;j++){
    save(42*j,-high+i+27)
    pathD('M-12 36V6Q0 -12 12 6V36Z',navy,cream,5)
    line([-11,13,11,13],stone,3)
    box(-16,34,32,6,cream)
    if((i+n+j)%3===0){
     box(-15,28,30,9,tiles,2)
     for(let h=-1;h<=1;h++)dot(10*h,26,6,h===0?pink:forest)
    }
    end()
   }
  }
  pathD('M-19 0V-48Q0 -78 19 -48V0Z',turquoise,cream,6)
  line([-71,-5,71,-5],stone,10)
  end()
 }
 function skyline(t,s=1){
  sky(t,true)
  birds(t)
  for(let j=0;j<14;j++)palace(j*101,363,.71,j)
  water(t,363,'#169aa6')
  for(let j=0;j<78;j++){
   let x=rand(6+j)*W, y=371+rand(39+j)*100
   box(x+8*sin(j+5*t),y,10+20*rand(j),5,'#ffdf9f84',3)
  }
  for(let j=0;j<3;j++){
    palace(-44+j*135,388-j*10,.96,4+j)
    palace(1320-j*135,388-j*10,.96,3-j)
  }
 }
 function bridge(x,y,s){
  save(x,y,s)
  pathD('M-431 4V-80Q0 -372 431 -80V4H330C253 -222 -253 -222 -330 4Z',cream,stone,6)
  pathD('M-318 0C-253 -203 253 -203 318 0H280C200 -178 -200 -178 -280 0Z','#aa6651')
  for(let j=-9;j<=9;j++){
   save(j*44,-219+j*j*1.49,1,.067*j)
   box(-5,-34,10,32,cream,2,stone,2)
   end()
  }
  pathD('M-415 -115Q0 -393 415 -115',null,'#8b5851',10)
  for(let k of [-1,1]){
    box(k*379-45,-14,90,23,stone,4)
    box(k*375-9,-208,18,109,navy,3)
    box(k*375-22,-254,44,49,yellow,14,navy,7)
    dot(k*375,-268,9,navy)
  }
  end()
 }
 function traveller(x,y,s,t,rowing=false){
  save(x,y,s)
  for(let j of [-1,1]){
   save(j*5,-45,1,j*(rowing?.22:sin(8*t)*.53))
   line([0,0,0,43,7,43],navy,13)
   end()
  }
  box(-19,-97,38,56,rowing?cream:coral,11)
  if(rowing)for(let j=-88;j<=-51;j+=12)box(-18,j,36,6,navy)
  dot(2,-111,24,'#ffbb80')
  pathD('M-21 -105Q-30 -140 7 -139Q25 -137 26 -123Q-16 -117 -10 -101Z',ink)
  dot(14,-111,3,ink)
  line([10,-101,15,-99,20,-102],tiles,2)
  if(rowing){
   box(-24,-152,47,25,yellow,8)
   box(-24,-138,47,8,coral)
   oval(1,-129,42,6,yellow)
   let reach=26+21*sin(t*3)
   line([-13,-79,reach-10,-56,reach+20,-60],navy,13)
   save(reach+15,-60,1,-.58+.63*cos(t*3))
   line([0,-28,0,110],'#a45334',8)
   oval(0,107,8,24,'#9f4823')
   end()
   dot(reach+15,-60,8,'#ffc798')
  }else{
   line([-6,-80,-8+20*cos(8*t),-50],tiles,13)
   box(-34,-90,22,39,yellow,7)
  }
  end()
 }
 function gondola(x,y,s,t){
  save(x,y+4*sin(t*3),s,.02*sin(t*3))
  oval(0,13,253,14,'#0463848a')
  box(-60,-66,68,52,coral,22,tiles,5)
  box(39,-67,68,54,coral,22,tiles,5)
  pathD('M-260 -112Q-184 -17 148 -48Q245 -64 258 -131C248 -33 224 9 78 9H-114Q-224 8 -260 -112Z',ink)
  pathD('M-250 -98Q-152 -4 146 -36Q229 -45 254 -105',null,yellow,6)
  pathD('M247 -61L252 -140L237 -164Q287 -167 276 -129L261 -69Z','#dbe3e8',navy,3)
  for(let i=0;i<5;i++)line([259,-121+i*10,278,-121+i*10],cream,5)
  traveller(-136,-46,1,t,true)
  for(let j=0;j<5;j++)box(-330+j*52-24*t%52,8+j%2*12,42,5,cream,3)
  end()
 }
 function ferry(x,y,s,t){
  save(x,y+sin(t*3)*4,s)
  oval(-30,14,351,16,'#0d698481')
  box(-268,-196,533,138,cream,22,navy,6)
  box(-288,-209,564,23,navy,10)
  box(80,-270,140,70,cream,11,navy,5)
  box(69,-278,163,17,yellow,6)
  for(let j=0;j<3;j++)box(89+43*j,-260,35,43,turquoise,4)
  line([189,-278,189,-331],navy,5)
  dot(189,-331,8,coral)
  for(let j=0;j<7;j++){
   save(-228+73*j,-141)
   box(-27,-30,57,62,turquoise,9)
   dot(0,23,16,[yellow,pink,coral][j%3])
   dot(0,1,15,'#ffbe87')
   oval(-3,-8,16,9,ink)
   dot(-3,2,2,ink);dot(6,2,2,ink)
   box(-23,31,47,11,cream)
   end()
  }
  pathD('M-330 -89H319L293 -31Q270 9 220 9H-261Q-310 4 -330 -89Z',cream,navy,6)
  pathD('M-323 -66H307L293 -35H-311Z',yellow)
  pathD('M-302 -21H286Q254 14 204 14H-249Q-284 10 -302 -21Z',navy)
  dot(-197,-55,29,cream,coral,14)
  for(let j=0;j<16;j++){
   const q=(t*1.6+j/16)%1
   oval(-269-q*294,7-sin(q*PI)*(j%4)*6,40-31*q,9-7*q,'#dffdfb')
  }
  end()
 }
 function islets(t,close){
  water(t,0,'#2db2c1')
  for(let j=0;j<100;j++)box(rand(j)*W+13*sin(j+t),rand(j+203)*540,38,5,'#c3f8f272',3)
  save(640,306,close?1.26+.06*t:1+.015*t)
  c.rotate(-.06)
  for(let [k,x,y,w] of [[0,-356,-139,277],[1,212,-180,235],[2,440,101,250],[3,-188,143,339]]){
   save(x,y,w/260)
   box(-256,-94,526,207,'#0c849373',71)
   box(-260,-104,515,201,'#ede5bb',62,'#bc7251',9)
   for(let h=0;h<2;h++)for(let j=0;j<5;j++){
    let xx=-170+j*82,yy=-74+h*92
    box(xx-33,yy,65,55,walls[(j+h+k)%6],5)
    box(xx-33,yy,65,27,tiles,4)
    line([xx-27,yy+27,xx+27,yy+27],cream,3)
   }
   end()
  }
  for(let [x,y,theta] of [[-322,-5,PI/2],[-53,-150,0],[151,90,0],[366,-52,PI/2]]){
   save(x,y,1,theta)
   box(-61,-14,122,28,cream,6,stone,4);end()
  }
  if(close){
   const d='M-564 -23Q-359 -10 -172 -17C126 -23 70 -28 142 68Q180 105 147 242'
   c.setLineDash([13,19]);c.lineDashOffset=-42*t
   pathD(d,null,yellow,8)
   c.setLineDash([])
   save(-496+101*t,-21+4*sin(t),1,0)
   oval(0,0,40,10,navy);box(-11,-8,19,15,coral,4)
   end()
  }
  end()
 }
 function site40(i,t){
  if(i===1||i===3){
   islets(t,i===3)
   badge(i===3?'うんが':'ベネチア',640,85,(t-.28)*2,yellow,41)
   return
  }
  skyline(t)
  if(i===2){
   bridge(645,387,1)
   let x=-355+142*t
   traveller(645+x,387-226+.00079*x*x,.76,t)
   gondola(260+157*t,473,.44,t)
  }else if(i===4){
   bridge(659,368,.69)
   gondola(365+110*t,480,1.39,t)
   badge('ゴンドラ',658,101,2*(t-.24))
  }else if(!i){
   bridge(610,368,.62)
   ferry(307+132*t,485,1.06,t)
   badge('？',653,114,1.5*t,yellow,75)
  }else{
   bridge(436,368,.61)
   gondola(1092-16*t,405,.46,t)
   ferry(90+185*t,491,1.06,t)
   badge('すいじょうバス',641,100,2*(t-.5))
  }
  for(let k=0;k<13;k++)spark(43+112*k,420+100*rand(k+11),8,t,'#fffde0')
 }
 return {site40}
}
