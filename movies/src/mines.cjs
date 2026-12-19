/* Two illustrated journeys underground. Drawings are diagrams, not to scale. */
module.exports=({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,sky,ridge,pine,thicket,blossom,blossoms,birds,water})=>{
 function stone(x,y,s,metal,t){
  save(x,y,s,.025*sin(t*1.7))
  oval(0,92,156,14,'#15213928')
  const a=metal?['#bb6420','#ffd135','#ffeba1','#fff9cb']:['#526886','#b2d3e9','#e4eeff','white']
  pathD('M-144 36L-119 -57L-49 -108L50 -99L106 -47L143 38L80 89L-58 97Z',a[0],ink,6)
  pathD('M-144 36L-74 12L-8 66L-58 94Z M-8 66L62 -13L140 38L80 86Z M-120 -53L-74 12L-7 -54L-52 -106Z',a[1])
  pathD('M-74 12L-7 -54L62 -13L-8 66Z M-49 -106L49 -96L-7 -54Z M52 -94L105 -46L62 -13L-7 -54Z',a[2])
  pathD('M-74 12L-7 -54L16 -40L-26 1Z M62 -13L105 -46L140 38Z',a[3])
  spark(-68,-42,32,t,'white');spark(90,47,20,t,'white');end()
 }
 function hammer(t,x,y,s){
  const phase=(t*1.36)%1, hit=ease(phase/.36)-ease((phase-.49)/.5)
  save(x,y,s)
  save(-203,101,1,-.88+.88*hit)
  box(-25,-110,44,166,'#aa5d2f',14,'#4b3029',5)
  for(let j=0;j<4;j++)line([-20,13-j*20,13,22-j*20],'#f2bd67',6)
  box(-96,-166,201,75,'#607382',14,ink,6)
  box(-85,-153,180,23,'#c5dde2',8)
  box(65,-163,40,69,'#aac3cd',6)
  end()
  save(19,-28,1,-.1*hit)
  pathD('M-95 -14L75 -14L101 0L75 14H-95Z','#8da6b1',ink,4)
  box(-116,-26,28,52,'#435767',6,ink,4)
  line([-77,-6,71,-6],'#d0e4e5',6)
  end()
  let p=clamp((phase-.33)*1.6)
  if(p>0){
   save();c.globalAlpha*=1-p;
   for(let j=0;j<8;j++) {
    let dx=-(29+rand(j)*112)*p,dy=(-197+rand(5*j)*305)*p+131*p*p
    save(118+dx,dy-28,1,p*11);box(-7,-7,14,14,j%2?'#fee1a2':'#b38669',4);end()
   }
   spark(121,-28,(1-p)*46,t,cream);end()
  }
  end()
 }
 function mine(t,ore){
  box(0,0,W,600,grad(0,570,'#273248','#504049','#8a6352'))
  for(let i=0;i<8;i++){
    const r=468-i*36;
    save(700,447,r/400,.014*sin(i*6))
    pathD('M-420 114L-410 -88L-352 -265L-166 -375L25 -425L196 -375L307 -305L411 -103L426 129Z',i%2?'#593f40':'#604747')
    end()
  }
  box(0,0,W,560,grad(0,600,'#13243550','#222438af'))
  pathD('M705 -12L660 93L727 210L673 352L731 463L691 597H1290V-12Z','#896153')
  for(let i=0;i<33;i++){
   let x=766+(i%6)*97+33*rand(i),y=Math.floor(i/6)*105+rand(i+6)*45;
   save(x,y,.77+rand(i)*.41,rand(i*7)*.65)
   pathD('M-59 22L-35 -35L16 -48L63 -13L42 37L-30 47Z',['#a8785a','#785650','#b78063','#997263'][i%4]);end()
  }
  const metal=ore?yellow:'#b6ddff'
  pathD('M828 -5L742 125L789 202L705 295L803 393L740 562',null,'#4f393d',37)
  pathD('M828 -5L742 125L789 202L705 295L803 393L740 562',null,metal,15)
  for(let i=0;i<19;i++)spark(720+rand(i)*135,rand(i+11)*550,9+rand(i)*12,t*1.5,metal)
  for(let j=0;j<4;j++)for(let k=0;k<6;k++){
   let x=937+k*39,y=160+j*86
   line([x,y,x-15,y+40],'#5a3e39',9)
   line([x+6,y,x-9,y+40],'#bd9371',4)
  }
  const radial=c.createRadialGradient(202,247,1,202,247,260)
  radial.addColorStop(0,'#ffe48395');radial.addColorStop(1,'#ffe48300')
  box(0,0,490,550,radial)
  line([195,-10,195,126],ink,5)
  save(195,126,1,.06*sin(t*2))
  pathD('M-35 60Q-46 -54 0 -32Q43 -30 35 60',null,ink,8)
  box(-40,30,80,97,'#ffd75c',14,ink,8)
  box(-52,24,104,26,'#b9522d',9,ink,5)
  box(-51,116,102,22,'#b9522d',8,ink,5)
  oval(0,91,15,18+sin(t*13)*4,'#fffad7');end()
 }
 function sado(t,split,cut=false){
   sky(t)
   ridge(347,104,'#75bfc8',9);ridge(432,120,'#539c90',5)
   const gap=split*214
   const outline=`M-10 575Q138 501 236 361L365 224L489 154L558 124L598 121L${605+split*12} ${116+gap}L645 ${116+gap}L${658+split*15} ${120+gap*.94}L693 129L755 114L841 172L898 237L1000 383L1290 558V610H-10Z`
   save()
   let cliff=pathD(outline,cut?'#9d6248':grad(112,411,'#8ed94b','#469653','#164954'),'#2d6749',5);c.clip(cliff)
   if(cut){
    for(let n=0;n<5;n++)pathD(`M0 ${190+n*81}q390 -26 674 47t690 -5`,null,n%2?'#885244':'#c7845e',32)
    pathD('M638 73L627 205L653 319L598 377L615 545',null,'#5e3a31',47)
    pathD('M638 73L627 205L653 319L598 377L615 545',null,'#ffd03e',20)
    for(let j=0;j<18;j++)spark(591+rand(j)*68,139+rand(j*11)*332,11,t)
   }else{
    pathD('M100 590Q392 462 488 230L414 462L574 113L611 499L795 210L721 400L904 330L1002 547Z','#2c725a')
    for(let j=0;j<140;j++)dot(255+rand(j)*770,120+rand(j+69)*399,9+rand(j*4)*24,['#14585566','#91c64a77','#43845093','#9bd34b63'][j%4])
    pathD('M565 111L603 121L672 342L696 125L738 124L701 302L676 411L581 278Z','#766250')
    pathD('M570 105L602 123L599 234L589 213Z M706 137L733 122L684 346Z','#b78658')
   }
   ridge(465,46,'#227758',2)
   end()
   for(let j=0;j<28;j++)pine(j*49,582+rand(j)*20,65+rand(j*7)*112)
   birds(t)
 }
 function site26(i,t){
   if(i===0||i===1||i===5){
     sado(t,1)
     if(i===0)badge('？',626,280,(t-.55)*2,cream,59)
     if(i===1){
      save();c.globalAlpha=ease((t-.7)*2)
      c.setLineDash([16,13]);c.lineDashOffset=-26*t;oval(639,222,118+sin(t*4)*4,153,null,'#ffea58',10);end()
     }
     if(i===5)badge('どうゆうの わりと',643,453,(t-.36)*1.8)
   }
   if(i===2){
     sado(t,0,true);badge('やまの なか',279,163,(t-.05)*2,cream,36)
     if(t>.8){
      line([635,260,950,272],cream,7)
      dot(635,260,45,null,cream,8)
      save(953,269,pop((t-.8)*1.4))
      dot(0,0,174,'#6e4e47',cream,10)
      stone(0,4,.9,1,t)
      end();badge('きん',946,459,(t-2.2)*2,yellow,38)
     }
   }
   if(i===3){mine(t,true);hammer(t,598,265,1.12)}
   if(i===4){
    let p=ease(t/2.7);sado(t,p,true)
    const y=119+214*p
    line([580,119,652,119,652,y,580,y],navy,8)
    line([580,119,652,119,652,y,580,y],cream,4)
    badge('やく 74メートル',927,263,(t-2.53)*2,yellow,39)
   }
 }
 function entrance(t,x,y,s){
  save(x,y,s)
  pathD('M-243 33L-232 -103L-181 -216L-67 -266L72 -263L184 -205L240 -87L254 40Z','#797469','#345346',5)
  for(let n=0;n<15;n++){
    const a=n*PI/14
    save(192*cos(a),-197*sin(a)-25,.94,a*-1)
    pathD('M-53 -18L16 -25L49 -17L51 16L-57 20Z',['#a4a382','#8b9585','#978679'][n%3],'#6c665d',3);end()
  }
  pathD('M-126 32V-79L-94 -148L-15 -182L53 -161L115 -105L128 29Z','#132531','#5d584b',12)
  pathD('M-90 32L-15 -8L128 -9L125 30Z','#574d42')
  for(let n=0;n<10;n++)dot(-107+rand(n+3)*206,5+rand(n+4)*30,8+rand(n)*12,'#757160')
  for(let j=0;j<2;j++){
    save(j?169:-164,26,.72)
    for(let n=0;n<8;n++){
      save(0,0,1,-1.3+2.7*rand(j*8+n))
      oval(0,-47,12,70,n%2?'#6fbc50':'#3a8746');end()
    }end()
  }
  end()
 }
 function ship(t,x){
  save(x,436+5*sin(t*3),1,.032*cos(t*2))
  oval(0,47,149,13,'#133b533a')
  pathD('M-148 -45Q0 3 150 -45L109 21Q6 69 -97 18Z','#a15f38','#663d32',6)
  pathD('M-132 -25Q0 20 132 -25',null,'#f4c472',9)
  line([0,-29,0,-249],'#653d37',9)
  pathD('M-9 -228Q-146 -134 -106 -65L-10 -58Z M11 -228Q101 -164 94 -75L11 -60Z',cream,'#7f5e45',4)
  for(let n=0;n<4;n++)line([13,-191+35*n,43+n*14,-191+33*n],'#deab6c',4)
  pathD('M-1 -252L69 -233L-1 -214Z',coral)
  end()
 }
 function journey(i,t){
  sky(t,i===5);ridge(313,112,'#90ccbd',4);ridge(352,83,'#5bad91',2)
  water(t,373)
  pathD('M-8 172Q167 60 384 205T814 399L768 445Q929 465 872 493Q850 539 598 588H-9Z','#2e7259','#24614b',6)
  pathD('M-8 350Q62 381 295 356Q421 328 615 395Q856 444 805 470Q790 513 473 566H-8Z','#99cb59')
  for(let j=0;j<28;j++)pine(18+j*23,238+j*6+rand(j)*42,48+rand(3*j)*70)
  entrance(t,212,336,.58)
  for(let j=0;j<14;j++)pine(j*54,568+rand(j)*28,59+rand(3*j)*80)
  box(817,439,128,20,'#954e31',6,ink,3)
  box(890,456,19,49,'#985c46',3)
  const route='M217 351C169 460 499 328 487 411S753 440 828 449'
  pathD(route,null,'#cb965c',44);pathD(route,null,'#ffe7a9',33)
  save();c.setLineDash([12,24]);c.lineDashOffset=-t*47;pathD(route,null,'#ba6845',7);end()
  ship(t,1061+9*t)
  if(i===4){
   let stage=ease(t/4)
   stone(216+871*stage,316+86*stage-104*ease((stage-.72)*4)+26*sin(stage*PI*4),.35,0,t)
   badge('ぎん',1075,184,(t-3.53)*2,cream,33)
  }
  if(i===0)badge('？',512,284,(t-.3)*2,cream,70)
  if(i===5){
    badge('やま',226,131,t*2)
    badge('みち',553,313,(t-1.31)*2)
    badge('みなと',899,342,(t-2.18)*2)
    birds(t)
  }
 }
 function site14(i,t){
  if(i===0||i===4||i===5)journey(i,t)
  if(i===1){
   sky(t)
   ridge(177,111,'#21594a',4)
   for(let j=0;j<29;j++)pine(j*46,254+rand(j)*110,195+rand(j+5)*150)
   box(0,357,W,225,grad(357,220,'#4b9651','#a1ce54'))
   pathD('M313 596L557 413H708L1009 596Z','#e2be87')
   entrance(t,640,434,1.25+.32*ease(t/5))
   thicket(112,493,1.14,3);thicket(1185,487,1.42,9)
   for(let j=0;j<26;j++)dot(rand(j)*W,(rand(j+2)*520+t*15)%515,2+rand(j*6)*4,'#f9ef936a')
   badge('いわみぎんざん',642,116,(t-.25)*2,cream,39)
  }
  if(i===2){
   mine(t,false);hammer(t,598,265,1.12)
   save();c.globalAlpha=ease(t-1.7);c.setLineDash([12,10]);c.lineDashOffset=-20*t;oval(1026,309,160,206,null,yellow,7);end()
  }
  if(i===3){
    box(0,0,W,600,grad(0,554,'#203657','#497eba','#9ad9e2'))
    save(640,254,1,.023*t)
    for(let j=0;j<22;j++){c.rotate(PI/11);pathD('M0 0L-58 -790H54Z','#ffffff1c')}end()
    stone(640,232,1.43+.08*sin(t*2),false,t)
    for(let j=0;j<24;j++){let a=PI*j/12; spark(640+cos(a)*(300+rand(j)*232),246+sin(a)*(197+rand(j)*61),18+rand(j)*23,t+j,j%2?cream:yellow)}
    badge('ぎん',640,456,(t-2.4)*2,cream,56)
  }
 }
 return {site14,site26}
}

