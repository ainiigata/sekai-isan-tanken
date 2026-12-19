// Great Barrier Reef. Shapes at different scales are educational illustrations.
module.exports=({c,W,H,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge})=>{
const blue='#0e4564', sun='#ffcd32', reefRed='#f46359', edge='#a03353'
function sea(t){
 box(0,0,W,H,grad(0,580,'#79f4e5','#1bbac6','#0b82ad','#15547d'))
 for(let k=0;k<9;k++){
  save(50+k*177,0,1,.48+.054*sin(t*1.5+k))
  pathD('M0 -157L41 -157L123 678L-39 678Z',grad(-10,555,'#fffbea4b','#c8ffec00'))
  end()
 }
 for(let k=0;k<52;k++){
  let x=rand(k)*W+23*sin(t+6*k)
  oval(x,2+59*rand(k+49),29+54*rand(k+8),3+rand(k)*3,'#faffef71')
 }
 for(let j=0;j<31;j++){
  let u=(rand(j+6)+t*.12)%1, x=rand(j+29)*W+13*cos(t*2+j),y=548-u*561
  dot(x,y,2+rand(j)*7,'#dcffff1e','#e2fbff70',1.8)
  dot(x-2,y-3,2,'#f2fffa9c')
 }
}
function bottom(t){
 pathD('M0 432Q203 393 483 456Q671 479 865 431T1280 427V720H0Z','#289997')
 pathD('M0 493Q316 439 598 501Q964 517 1280 458V720H0Z','#ffdfa1')
 for(let j=0;j<65;j++)oval(rand(j)*W,507+rand(j+1)*56,3+5*rand(j),2,j%2?'#f0b877':'#f9f3bd')
 for(let j of [-1,1]){
  save(j>0?1245:34,528,j,0,1)
  for(let k=0;k<5;k++){
   save(k*11,0,.78+.4*rand(k),-.59+.25*k+.15*sin(k+2*t))
   pathD('M0 0Q-56 -114 0 -211Q23 -178 20 -126Q8 -62 14 0Z',k%2?'#85ca6a':'#309f70')
   pathD('M3 0Q-20 -103 0 -174',null,'#137e65',5);end()
  }
  end()
 }
}
function branch(x,y,s,shade=reefRed,outline=edge,caps='#ffca98'){
 save(x,y,s)
 // Two passes share the same branching shape and rounded ends.
 const limbs=[
  [0,0,-6,-102,21,-190,8,-246],[3,-145,-44,-171,-74,-238],
  [20,-189,62,-215,80,-277],[8,-232,-17,-258,-16,-303],
  [-6,-82,-79,-116,-134,-183,-135,-226],[-79,-116,-63,-157,-81,-207],
  [-131,-180,-169,-183,-190,-230],[-6,-63,53,-104,138,-132,159,-202],
  [88,-115,80,-190,103,-219],[148,-156,179,-163,195,-209],
  [3,-31,-56,-66,-118,-72,-174,-123],[-113,-72,-109,-133],
  [42,-93,33,-135],[-71,-232,-98,-245,-103,-273],[74,-258,104,-265,118,-303],
  [20,-194,54,-250],[-169,-183,-165,-218],[150,-175,136,-203],
  [1,-36,56,-41,118,-80],[58,-44,74,-76]
 ]
 for(let z=0;z<2;z++)for(let j=0;j<limbs.length;j++){
  const a=limbs[j],w=j===0?34:j<11?22:16
  line(a,z?shade:outline,w+(z?0:8))
 }
 for(let j=0;j<limbs.length;j++){
  const a=limbs[j],x=a[a.length-2],y=a[a.length-1]
  dot(x,y,j<8?9:7,caps)
  dot(x+1,y+1,j<8?4:3,outline)
 }
 for(let j=0;j<12;j++)dot(3+cos(j)*6,-5-j*10,3,caps)
 end()
}
function fan(x,y,s,col){
 save(x,y,s)
 for(let j=0;j<16;j++){
  let a=j*PI/8
  save(0,-67,.75+.29*rand(j),a)
  oval(-3,0,22,100,col,blue,3)
  line([-3,-72,-3,0],'#f8e8c394',4)
  end()
 }
 dot(0,-62,43,'#b25a63')
 for(let j=0;j<6;j++)dot(24*cos(PI*j/3),-62+24*sin(PI*j/3),8,'#f7a43a')
 end()
}
function fish(x,y,s,t,k=0,mirror=false,r=0){
 let direction=mirror?-1:1
 save(x,y,direction*s,r,s)
 const f=[sun,'#fc8061','#6ce9d6','#abcaff'][k%4]
 let a=sin(7*t+k)*.17
 save(-58,0,.99-.16*cos(10*t),a,1)
 pathD('M8 -5L-45 -33Q-25 0 -45 33L8 5Z',f,navy,4);end()
 pathD('M-46 -25L-34 -58Q26 -65 44 -28Z',f,navy,4)
 pathD('M-26 33L-4 57L18 34Z',f,navy,3)
 save()
 let body=pathD('M-72 0Q-29 -70 41 -35Q68 -22 80 0Q66 29 38 36Q-28 62 -72 0Z',f,navy,4)
 c.clip(body)
 if(k%2===0){
  for(let j=0;j<3;j++){
   save(-48+j*33,-21,1,-.16)
   box(0,-50,12,140,k===0?navy:blue);end()
  }
 }else{
  for(let j=0;j<2;j++)pathD('M'+(-31+37*j)+' -62q-42 60 -7 109',null,cream,16)
 }
 pathD('M-78 0Q-14 39 85 19V73H-78Z','#ffffff4d')
 end()
 save(2,9,.77,a)
 pathD('M0 0Q-11 -11 -42 4Q-28 29 0 0Z',cream,navy,3)
 end()
 dot(44,-8,12,cream);dot(46,-8,8,ink);dot(49,-11,3,cream)
 pathD('M57 9Q63 15 70 7',null,ink,3)
 end()
}
function shoal(t){
 for(let j=0;j<8;j++){
  let x=(38+148*t+57*j+1560)%1560-134
  fish(x,190+51*cos(j*2)+15*sin(2*t+j),.38+.13*rand(j),t+.28*j,j)
 }
}
function heads(t,n){
 for(let j=0;j<n;j++){
  let x=j*(W/(n-1)),s=.46+.25*cos(j*2)
  branch(x,498,s,'#388397','#2b737e','#8cddce')
 }
}
function reefScene(t,first){
 sea(t);bottom(t);heads(t,8)
 if(first){
  fish(229+72*t,171+20*sin(2*t),.91,t,0)
  fish(1201-61*t,257+19*cos(2*t),.79,t,2,true)
  fish(804-61*t,286+21*sin(t*2.1),.58,t,1,true)
 }else{
  shoal(t)
  fish(1250-139*t,318+34*cos(t*1.5),1.15,t,0,true)
  fish(90+181*t,356+23*sin(1.7*t),.89,t,1,false)
  fish(833-126*t,403+15*cos(t*1.4),.61,t,3,true)
 }
 for(let j of [134,1148]){
  branch(j,533,.72,'#ab82d9','#5d447e','#ffe8ca')
  fan(j+(j<300?106:-106),521,.72,'#fbac3d')
 }
 if(first){
  branch(641,550,1.31)
  badge('？',875,130+8*sin(t*2),2*t,yellow,74)
 }else{
  branch(432,542,.74);branch(819,555,.62,'#ffb24d','#ae6139','#fff4b1')
  fish(361+75*t,435+14*cos(2*t),.68,t,2)
  badge('さかなの すみか',671,94,1.57*(t-1.4))
 }
}
// A tiny coral polyp. The mouth stays centered as the tentacles move.
function polyp(x,y,s,t,feed=0){
 save(x,y,s)
 const body=grad(-98,98,'#ffae8b','#f36865','#d6465b')
 pathD('M-46 0Q-28 -46 -41 -99H41Q29 -46 46 0Z',body,edge,4)
 for(let j=-2;j<=2;j++)line([j*15,-6,j*12,-85],'#fff1b675',4)
 for(let j=0;j<12;j++){
  let a=PI*j/6,w=cos(a)
  let xx=w*36,yy=-100+9*sin(a)
  let sway=11*sin(2.1*t+j*.7)+6*cos(t*2)
  let xx2=(w*88+sway)*(1-feed)+w*14*feed
  let yy2=-165-32*sin(a*2+j)+feed*59
  let d='M'+xx+' '+yy+' Q'+(xx+w*42)+' '+(yy-34-feed*23)+' '+xx2+' '+yy2
  pathD(d,null,'#ae3557',13)
  pathD(d,null,j%2?'#ff8571':'#ffa980',9)
  dot(xx2,yy2,6,'#ffdf93')
 }
 oval(0,-97,44,16,'#ffad80',edge,4)
 oval(0,-97,14,7,'#8c2c48')
 end()
}
function map(t){
 box(0,0,W,H,grad(0,543,'#76e8ec','#25accc','#147db0'))
 for(let j=0;j<48;j++)box(1224*rand(j)+18*sin(t+j),536*rand(j+21),38,3,'#ffffff72',2)
 // Approximate outline of Australia and the chain off Queensland.
 save(494,288,.86)
 pathD('M-349 -45L-293 -69L-263 -100L-234 -133L-206 -145L-171 -189L-149 -191L-126 -171L-87 -202L-65 -240L-22 -231L-23 -250L53 -236L28 -199L69 -171L109 -151L145 -249L159 -266L170 -222L179 -174L212 -134L241 -120L248 -91L281 -52L308 -23L342 64L320 124L291 168L259 223L218 238L180 217L156 208L141 228L114 214L89 171L67 144L77 113L52 132L26 122L14 159L-21 109L-83 104L-182 139L-226 147L-289 184L-340 155L-328 120L-361 51L-368 12Z','#7abb6a',cream,6)
 pathD('M165 248L210 255L195 282L180 286Z','#75b766',cream,4)
 text('オーストラリア',-36,14,42)
 let pts=[165,-269,189,-217,214,-179,246,-138,275,-116,309,-68,339,-31,358,12,370,46]
 let z=ease((t-.33)/2.54)*8,k=min(7,Math.floor(z)),u=z-k
 let x=pts[2*k]+u*(pts[2*k+2]-pts[2*k]),y=pts[2*k+1]+u*(pts[2*k+3]-pts[2*k+1])
 let route=[...pts.slice(0,2*k+2),x,y]
 line(route,cream,22);line(route,reefRed,14);dot(x,y,14,yellow,cream,4)
 end()
 if(t>1.84) {
  let p=ease((t-1.84)*2)
  line([750,225,947,184,1017,184],cream,5)
  dot(750,225,11*p,reefRed,cream,4)
  badge('ここ！',1055,181,p)
 }
 badge('グレート・バリア・リーフ',984,437,(t-2.36)*1.9,cream,34)
}
function site30(i,t){
 if(i===0||i===5)reefScene(t,i===0)
 if(i===1)map(t)
 if(i===2){
  sea(t);bottom(t)
  branch(302,565,1.44)
  let p=ease(t/1.25),x=333+480*p,y=291-9*p
  line([333,291,x,y],cream,6)
  dot(333,291,43,null,cream,6)
  save(x,y,.14+.86*p)
  dot(0,0,231,grad(-219,475,'#7ae3df','#2a8bbe'),cream,14);c.clip()
  for(let j=-2;j<=2;j++)polyp(j*109,117+36*cos(j*2.1),.9,t+j)
  oval(0,203,288,105,reefRed)
  polyp(-65,234,.98,t);polyp(86,224,.97,t+.89)
  end()
  badge('ポリプ',1041,128,(t-1.4)*2)
 }
 if(i===3){
  sea(t)
  let a=ease((t-.25)/2.81),b=ease((t-2.52)/.91),v=1-ease((t-3.34)/.74)
  polyp(263,582,1.43,t);polyp(1039,582,1.51,t+.66)
  polyp(656,579,2.17,t,b*v)
  if(v>.005){
   save(260+396*a,101+119*a+131*b,v,a*PI*.9)
   for(let j=0;j<7;j++){
    c.rotate(2*PI/7);line([0,0,0,-29],yellow,5);dot(0,-29,5,cream)
   }
   dot(0,0,19,sun,cream,4);end()
  }
  if(t<3.28)badge('えさ',191+311*a,199+36*a,min(2*t,3.28-t),yellow,37)
  badge('うで',984,125,(t-.64)*2,cream,36)
  if(t>.88)pathD('M906 139Q860 159 843 221L839 200M843 221L866 207',null,cream,6)
 }
 if(i===4){
  sea(t);bottom(t)
  let p=ease((t-.31)/3.76)*4
  for(let j=0;j<5;j++){
   let f=clamp(p-j+1)
   if(f===0)continue
   let n=7-j,base=536-53*j
   save(640,base,1,0,f)
   for(let k=-n;k<=n;k++){
    let x=k*64
    box(x-33,-57,66,62,j%2?'#ffda9d':'#fff2c4',11,'#c28f6a',3)
    for(let a=-1;a<=1;a++)line([x+15*a,-38,x+13*a,-10],'#d5b588',5)
    oval(x,-49,29,9,'#e9bb88')
   }
   end()
  }
  let h=483-53*p
  for(let k=-3;k<=3;k++)polyp(640+k*64,h,.41,t+k)
  let y=416-20*sin(t*1.91)
  badge('ほね',1079,y,1.9*t,cream)
  pathD('M1006 '+y+'L923 452L944 453M923 452L934 433',null,blue,6)
  badge('ながい じかん',638,116,(t-1.57)*1.7)
 }
}
return {site30}
}
