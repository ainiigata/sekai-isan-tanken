// Field trips. Each vignette is drawn live at 24 fps, independently of the photographs.
module.exports = (p) => {
  const {c,PI,sin,cos,abs,max,min,navy,cream,yellow,pink,coral,ink,forest,
    clamp,ease,pop,rand,save,end,paint,box,oval,dot,pathD,line,grad,text,spark,badge,
    sky,ridge,pine,thicket,blossom,birds,water} = p
  const dark='#17445a', gold='#eca343', pale='#ffeab6', stone='#bab9a4', rust='#aa472c',
    leaf='#7cb851', mint='#6cceb7', blue='#2786af', red='#e66844', aqua='#24abc0', plum='#513859'
  const each=(n,fn)=>{for(let k=0;k<n;k++)fn(k)}
  const group=(x,y,s,fn,r=0)=>{save(x,y,s,r);fn();end()}
  const poly=(xy,f,b,w)=>{c.beginPath();each(xy.length/2,j=>c.lineTo(xy[2*j],xy[2*j+1]));c.closePath();paint(f,b,w)}
  const tri=(x,y,w,h,f)=>poly([x-w,y,x,y-h,x+w,y],f)
  function arrow(x,y,a=0,col=yellow,s=1) {
    group(x,y,s,()=>{pathD("M-48 -10H0V-27L34 0L0 27V10H-48Z",col,navy,4)},a)
  }
  function arch(x,y,w,h,f){
    box(x-w/2,y-h+w/2,w,h-w/2+1,f)
    c.beginPath();c.arc(x,y-h+w/2,w/2,PI,2*PI);paint(f)
  }
  function grass(y=416){
    box(0,y,1280,640-y,grad(y,160,'#c9de79','#78b958'))
    each(55,k=>oval(1280*rand(k),y+160*rand(k+19),9+30*rand(k+31),2,'#46764940'))
  }
  function trees(n=9,y=454) {
    each(n,k=>{let x=30+k*1230/(n-1),h=56+rand(k*21)*66
      box(x-7,y-h,14,h,'#66493b')
      dot(x,y-h,h*.4,forest);dot(x-15,y-h-6,h*.32,'#51943e');dot(x-20,y-h-16,h*.19,'#9dc956')})
  }
  function mountain(x,y,w,h,snow=true,fill='#667e91'){
    poly([x-w,y,x-.55*w,y-h*.52,x-.4*w,y-h*.48,x,y-h,x+w*.4,y-h*.55,x+w*.62,y-h*.44,x+w,y],fill)
    poly([x,y-h,x+w*.4,y-h*.55,x+w*.62,y-h*.44,x+w,y,x+w*.24,y,x-w*.03,y-h*.37,x+.1*w,y-h*.41],dark)
    if(snow)poly([x-w*.27,y-h*.65,x,y-h,x+w*.35,y-h*.61,x+.12*w,y-h*.69,x+.06*w,y-h*.58,x-w*.07,y-h*.75],cream)
  }
  function leafboat(x,y,s,t){
    group(x,y+3*sin(t*3),s,()=>{
      oval(0,10,116,9,'#155a6e55')
      pathD('M-119 -37L114 -37L79 4H-83Z',rust,dark,4)
      box(-95,-32,184,9,gold)
      line([0,-39,0,-174],dark,6)
      pathD('M-6 -174Q-103 -127 -89 -58H-6Z',cream)
      pathD('M6 -152L86 -58H6Z',coral)
      tri(16,-159,15,14,yellow)
      each(3,k=>dot(-46+k*43,-11,5,pale))
    },.032*sin(t*2))
  }
  function walker(x,y,t,s=1) {
    group(x,y,s,()=>{
      each(2,k=>line([0,-27,10*sin(7*t+k*PI),-13,15*sin(7*t+k*PI),-1],dark,8))
      box(-11,-59,23,39,red,8)
      line([0,-48,-12*sin(t*7),-33],gold,7)
      dot(0,-68,14,pale);dot(6,-69,2,ink)
      box(-16,-84,32,14,dark,7);box(-18,-76,42,5,dark,2)
    })
  }
  function drips(x,y,w,h,t,n=30){
    each(n,k=>{
      let u=(rand(k+5)+.69*t)%1
      oval(x+w*rand(k),y+h*u,3,9,'#beffffdd')
    })
  }
  function bridge(y,w,n,t,wide=false){
    box(640-w/2,y-138,w,155,'#90887c')
    each(6,r=>each(22,k=>box(642-w/2+k*w/22,y-136+r*24,w/22-3,21,rand(k+r)>.6?'#c9bfae':'#aea495',3)))
    const gap=w/n
    each(n,k=>{const x=640+(k-(n-1)/2)*gap,W=gap*(wide&&k===3?.86:.73)
      arch(x,y+13,W,132,cream);arch(x,y+13,W-16,120,dark)
      box(x-W/2+8,y-16,W-16,33,'#4ebdd1')
      each(4,a=>box(x-W*.27+rand(a*5)*21,y-12+((a*8+t*26)%25),W*.29,3,'#c6f9ff',3))
    })
    box(632-w/2,y-153,w+16,18,'#766352')
    each(n*3+1,k=>box(636-w/2+k*w/(n*3),y-177,9,25,cream))
    box(634-w/2,y-181,w+12,8,cream)
  }
  function roof(x,y,w,h){
    group(x,y,w/300,()=>{
      box(-116,-h,232,h,'#c9533f')
      each(5,k=>{box(-105+k*44,-h+7,34,h-12,'#2c8579');box(-101+k*44,-h+12,25,h-25,forest)})
      save(0,-h)
      pathD('M-160 0Q-108 4 -60 -51L64 -51Q116 2 160 0Q146 23 0 23Q-132 23 -160 0Z','#354861',dark)
      each(13,k=>line([(k-6)*10,-49,(k-6)*22,10-abs(k-6)*1.6],'#627889',3))
      box(-67,-56,134,8,cream,4);end()
    })
  }
  function bell(x,y,s,col,trim){
    group(x,y,s,()=>{
      pathD('M-60 0L-60 -14Q-36 -18 -32 -62Q-30 -95 -6 -104L0 -144L7 -104Q31 -91 32 -62Q37 -18 60 -14V0Z',col,dark,3)
      each(3,k=>box(-55+k*7,-13-8*k,110-14*k,5,trim,2))
      each(3,k=>box(-21,-116+9*k,42,4,trim,2))
      dot(0,-143,5,trim)
    })
  }
  function focus(x,y,r,t){
    c.setLineDash([17,12]);c.lineDashOffset=-t*28;dot(x,y,r+3*sin(3*t),null,yellow,7);c.setLineDash([])
  }
  function animal(x,y,s,t,rhino=false) {
    group(x,y,s,()=>{
      const hide=rhino?'#8b8b80':'#677b99'
      oval(0,0,119,15,'#213e5145')
      each(4,k=>{const a=(k<2?-56:53)+12*(k%2),d=sin(t*4+PI*(k%2))*(k<2?1:-1)
        line([a,-82,a+7*d,-39,a+14*d,-15],k%2?hide:dark,28)})
      line([-90,-110,-119,-68,-112,-49],dark,6);oval(-111,-48,7,11,ink)
      oval(0,-101,108,67,hide);dot(80,-130,57,hide)
      if(rhino){
        oval(128,-99,54,26,hide);poly([138,-114,156,-167,174,-114],cream,ink,3)
        oval(67,-173,10,26,dark,null,0,-.35);dot(166,-97,4,ink)
        line([17,-155,34,-98,25,-66],dark,4)
      } else {
        oval(46,-127,49,57,'#445c78');oval(42,-125,36,44,'#8097b3')
        pathD('M115 -133Q146 -49 165 -65Q180 -75 174 '+(-100+9*sin(t*4)),null,hide,24)
        pathD('M114 -98Q150 -82 162 -99Q142 -71 112 -83Z',cream)
      }
      dot(106,-134,6,ink);dot(109,-136,2,cream)
    })
  }
  const scenes = {}

  scenes[41]=(i,t)=>{
    ridge(297,120,'#559169',9);trees(13,375);water(t,405)
    bridge(436,1022,7,t,true);roof(640,257,380,80)
    for(const x of [-10,1290]){thicket(x,375,.54,27);thicket(x,503,.58,10)}
    if(i===2||i===5)each(5,k=>arrow(240+k*200,470+(t*56+k*12)%65,PI/2,cream,.65))
    if(i===4)each(7,k=>{let u=pop((t-.5*k)*3);if(u>0)group(202+146*k,403,u,()=>{dot(0,0,24,yellow);text(k+1+'',0,0,28)})})
    if(i===5)walker(171+79*t,256,t,.71)
  }
  scenes[42]=(i,t)=>{
    function karst(x,y,s){
      group(x,y,s,()=>{
        pathD('M-125 0Q-88 -39 -80 -143Q-76 -266 -32 -213Q-15 -305 35 -256L89 -114L137 0Z',forest)
        pathD('M-93 0L-65 -181L-39 -121L-8 -229L12 -52L53 -124L82 0Z','#48756d')
        each(32,k=>{const x=rand(k*9)*143-70;dot(x,-226+abs(x)*1.8-rand(k)*48,18+rand(k+5)*15,k%3?leaf:'#3a9160')})
      })
    }
    ridge(318,95,'#669c9b',12);water(t,350)
    if(i<3){
      each(7,k=>karst(63+190*k,366+k%2*19,.51+rand(k)*.48))
      karst(91,505,1.45);karst(1134,511,1.13)
      leafboat(360+t*82,479,.87,t)
    }else{
      const level=411-(i===5?65*ease(t/4):0)
      // Side view: water runs underneath the rock from the sea into the lake.
      box(0,0,1280,561,grad(0,437,'#81d6ed','#e8f6dc'))
      water(t,level)
      karst(270,507,1.31);karst(847,519,1.04)
      pathD('M0 550V430L172 285L289 267L409 320L459 487H668L743 321L877 257L1000 377L1050 539L1260 552V567H0Z','#86674f')
      pathD('M0 550V479L149 364L313 326L386 382L432 531H703L784 360L894 339L998 437L1018 554Z','#b89062')
      box(448,level,243,486-level,aqua)
      line([424,level,705,level],cream,5)
      badge('みずうみ',560,198,t,cream,38)
      badge('海',1152,198,t,cream,40)
      if(i>=4) {
        line([625,470,781,472,858,438,1012,477,1118,458],blue,44)
        each(4,k=>arrow(1090-((k*107+t*75)%429),461-20*cos((k*107+t*75)*.029),PI,cream,.43))
        badge('どうくつ',866,379,t-.1,yellow,33)
      }
      if(i===5){arrow(561,level-40,-PI/2);arrow(1152,level-40,-PI/2)}
    }
  }
  scenes[43]=(i,t)=>{
    ridge(303,80,'#80afa0',9);ridge(385,77,forest,14);grass(465)
    if(i===3||i===4){
      const n=i===3?5:8
      each(n,k=>{if(k>(i===3?0:5)+t*1.7)return
        if(k<5){const w=478-k*49;box(640-w/2,300-w/2,w,w,k%2?stone:pale,6,navy,4)}
        else dot(640,300,114-31*(k-5),k%2?gold:cream,dark,5)
      })
      badge(i===3?'しかく 5だん':'まる 3だん',957,202,t)
    }else{
      each(5,k=>{let w=976-k*72;box(640-w/2,476-k*35,w,38,k%2?'#858985':'#abae9e',5,dark)
        each(17,j=>box(651-w/2+j*w/18,480-k*35,21,22,'#565e59',3))})
      each(3,k=>{let w=342-k*75;oval(640,313-43*k,w,28,'#a29f88',dark)
        each(9-k*2,j=>bell(640-w+42+j*(2*w-84)/(8-k*2),314-43*k,.52,'#7e7971',stone))})
      bell(640,219,1.03,'#887d68',pale)
      each(9,k=>box(580-k*4,335+k*20,120+k*8,17,stone,1,dark))
      if(i===2)walker(640,506-30*t,t,.61)
      if(i===5){badge('72こ',895,135,t);each(6,k=>spark(338+k*116,231+abs(k-2)*28,17,t))}
    }
    thicket(73,510,1,14);thicket(1193,527,1,80)
  }
  scenes[44]=(i,t)=>{
    ridge(349,98,'#83ab69',7);trees(12,442)
    each(5,k=>{let s=[.78,1.58,1.98,1.58,.78][k];bell(153+243*k,404,s,'#ad6048',pale);box(36+k*243,404,233,35,'#914632',5)})
    water(t,431)
    if(i===2){
      box(0,0,1280,565,'#d5e0a7')
      for(const pts of [[260,0,353,130,267,340,381,452,641,461,906,487,1105,570],[51,75,353,130,687,84,954,203,906,487],[1192,-10,1002,137,954,203]])line(pts,aqua,50)
      each(3,k=>bell(458+k*159,396,k===1?1.52:1.16,rust,pale))
      badge('川が 3本',644,130,t)
    } else {
      leafboat(135+136*t,517,1.1,t)
      if(i===4) badge('お米も のせて',820,112,t)
      if(i===5){oval(1033,448,222,33,leaf);roof(979,444,261,70);walker(904+42*t,454,t,.61)}
    }
  }
  scenes[45]=(i,t)=>{
    ridge(335,104,'#84b591',4);ridge(410,70,forest,16);trees(15,508)
    if(i<3){
      pathD('M294 497L351 379L368 204L409 166L464 148L549 160L683 143L802 161L867 235L873 395L990 495Z','#c77449')
      pathD('M585 157L693 144L802 161L867 235L873 395L990 495L618 482L674 366L640 227Z','#964433')
      each(23,k=>box(400+rand(k)*403,185+rand(k+5)*198,10,16+rand(k+30)*62,'#813c313f',4))
      each(26,k=>dot(427+15*k,161+6*sin(k),13,leaf))
      if(i===2){roof(580,149,135,92);badge('むかし',283,158,t);arrow(762+10*sin(t*3),106,PI)}
    } else{
      box(0,0,1280,550,grad(0,540,'#bb6e4e','#e3b470'))
      each(19,k=>box(507-k*7,172+19*k,266+k*14,20,k%2?pale:stone,2,rust,2))
      for(let x of [310,970]){oval(x,354,131,149,rust)
        each(4,k=>{oval(x-110+72*k,417,42,78,'#db925c',rust,4);oval(x-110+72*k,453,28,33,pale)})}
      if(i===5){dot(640,225,182,rust);oval(640,179,144,118,gold)
        for(let x of [572,708]){oval(x,174,17,20,ink);tri(x,278,17,-42,cream)}
        oval(640,241,110,55,dark);oval(640,211,38,19,ink);badge('むかしの ようす',293,130,t)}
      walker(640,503-48*t,t,.86)
    }
    thicket(143,539,1.8,35);thicket(1163,553,1.7,11)
  }
  scenes[46]=(i,t)=>{
    mountain(166,459,359,264);mountain(1024,466,410,278);mountain(572,488,460,402)
    ridge(450,57,'#c6eafa',7);ridge(501,36,cream,1)
    each(53,k=>dot(rand(k)*1280,(rand(k*2)*575+t*35)%575,1+rand(8+k)*4,'#ffffffa6'))
    if(i>=3||!i)group(i?304+t*80:375+46*t,485,i?1.5:.92,()=>{
      let fur='#c6cbd0'
      pathD('M-100 -67Q-199 -13 -220 -78T-306 -85',null,fur,29)
      each(4,k=>{let x=(k<2?-82:72)+k%2*24+sin(6*t+PI*k)*8;box(x-12,-70,26,62,fur,12);oval(x,0,25,11,cream,dark,2)})
      oval(0,-82,120,52,fur);for(const x of [60,126])dot(x,-156,19,dark)
      dot(98,-125,51,fur);each(25,k=>dot(rand(k)*160-92,rand(k+5)*54-108,5,null,ink,3))
      for(const x of [81,123]){oval(x,-123,6,8,ink);oval(x,-99,22,15,cream)}
      oval(102,-107,10,5,ink)
      if(i===5)focus(94,-8,58,t)
    })
    if(i===2)badge('サガルマータ',619,241,t)
  }
  scenes[47]=(i,t)=>{
    ridge(195,105,forest,9);trees(18,261)
    if(i===2){poly([0,185,1280,527,1280,600,0,600],leaf)
      each(5,k=>{let x=(t*157+233*k)%1170;arrow(x,148+x*.26,.25,blue)})}
    else each(7,k=>{
      let x=k*132-180,y=201+k*49,w=1222-k*91
      box(x,y,w,85,'#8f653e',10);oval(x+w*.49,y,w*.55,33,'#a6d660')
      oval(x+w*.49,y,w*.53,24,(i!==3&&i!==4)||t>k*.5?'#7dd3cb':'#deba82')
      each(18,z=>{let xx=x+z*w/18;line([xx-5,y-16,xx,y-1,xx+6,y-16],forest,3)})
      if(i===4&&t>k*.5)arrow(x+120,y+25,.6,cream,.54)
    })
    roof(279,285,162,78);roof(388,310,111,97);thicket(62,495,1,15);thicket(1210,525,1,20)
  }

  scenes[48]=(i,t)=>{
    const night=i>=4
    if(night){
      box(0,0,1280,550,grad(0,555,'#152241','#6a507d'))
      each(126,k=>spark(rand(k)*1280,300*rand(40+k),5+rand(80+k)*10,t))
      if(i===4){const pts=[279,147,361,94,476,134,542,155,658,161,622,236,525,233,542,155]
        line(pts.slice(0,4+2*Math.floor(t*1.3)),cream,3);each(7,k=>dot(pts[k*2],pts[k*2+1],7,yellow))}
      save(138,258,.68)
    }
    box(-300,418,2300,196,grad(418,172,pale,gold))
    each(3,j=>{
      const x=204+j*432,y=465
      group(x,y,j===1?1.1:.96,()=>{
        dot(0,-233,95,'#147c9c');oval(-21,-240,50,78,'#19bfb9')
        line([0,-328,0,-353],gold,7);dot(0,-349,8,yellow)
        box(-193,-159,386,159,'#c58449')
        for(let z of [-1,1]){
          box(z*180-18,-281,36,281,pale);box(z*180-23,-285,46,26,blue)
          each(9,k=>box(z*180-18,-k*24-21,36,9,aqua))
          each(2,k=>arch(z*(103+k*40),-7,34,118,navy))
        }
        box(-103,-255,206,255,'#1467a3',1,cream,6)
        each(11,k=>{for(let z of [-1,1]){let l=z*89,h=-239+21*k;poly([l,h-10,l+10,h,l,h+10,l-10,h],k%2?mint:yellow)}})
        arch(0,0,145,217,pale);arch(0,0,127,201,blue);arch(0,0,101,173,dark)
        arch(0,0,61,95,'#613d39')
        each(8,k=>dot(k*22-77,-239,7,k%2?mint:gold))
      })
      if(i===2&&t>j+.5)badge(String(j+1),x,150,2*(t-j-.5))
    })
    if(night)end()
    if(i===3)focus(204,301,171,t)
    if(i===5)badge('およそ 1,000こ',655,169,t)
    walker(418+t*57,511,t,.67)
  }
  scenes[49]=(i,t)=>{
    mountain(186,413,410,259,false);mountain(672,430,510,357,false,'#746364')
    mountain(1120,425,364,205,false,'#908775')
    ridge(394,49,'#b99065',8);ridge(455,83,'#83695b',6)
    if(i===2)each(27,k=>{
      let q=(t*.47+k*.11)%1;dot(671+(rand(k)-.5)*q*233,100-195*q,18+42*q,'#b1a197b0')
    })
    each(3,k=>{
      let x=[382,705,964][k],y=[424,488,394][k],r=[188,147,126][k]
      oval(x,y,r+14,51,'#e7bf7b');oval(x,y,r,39,'#624848')
      if(i!==2){let a=i===3?ease(t*.67-k*.7):1
        if(a>.002){oval(x,y,r*a,38*a,grad(y-37,70,'#068789','#72f6ce'));each(4,j=>spark(x+r*(rand(j+k)-.5)*a,y+33*rand(j+6)-17,13*a,t,cream))}}
    })
    if(i===4)badge('ミネラル',673,221,t)
    if(i===1||i===5)birds(t)
  }
  scenes[50]=(i,t)=>{
    if(i<2){
      water(t,226)
      each(17,k=>{let a=k*2*PI/17,x=632+490*cos(a),y=363+134*sin(a),w=62+rand(k)*103
        oval(x,y+20,w,40,'#acf5cd');oval(x,y,w*.89,44,dark)
        oval(x,y-29,w,78,forest);oval(x-9,y-55,w*.82,54,'#459750')
        each(7,n=>dot(x+w*(rand(k*16+n)-.5),y-92+33*rand(n),19,leaf))})
    }else{
      box(0,0,1280,580,grad(0,555,'#b9faf1','#22979e','#0e516a'))
      each(7,k=>poly([k*228,0,k*228+61,0,k*228-127,550,k*228-259,550],'#ccfff320'))
      dot(i===3?1060-t*133:235+t*154,63,48,yellow)
      each(32,k=>dot(1280*rand(k),(567+rand(k+7)*567-92*t)%567,3+7*rand(k+6),null,'#d1ffff77',2))
      if(i===2||i===3)arrow(640,129,i===2?0:PI)
    }
    function jelly(x,y,s,j){
      const beat=sin(4*t+j)
      group(x,y+10*beat,s,()=>{
        each(7,k=>{const v=k*15-45;line([v,0,v+6*sin(t*5+k),41,v+8*cos(k+t*3),57+8*sin(t*5+k)],'#ffdaa7',12)})
        c.beginPath();c.ellipse(0,0,79+6*beat,82-10*beat,0,PI,2*PI);paint('#f2a645ed',pale,4)
        oval(0,-1,80+6*beat,12,gold,cream,3);each(4,k=>dot(-30+k*20,-34+5*sin(k),6,pale))
        oval(-25,-56,16,6,'#ffedd6',null,0,-.6)
      })
    }
    if(i===0||i>1){
      if(i===4){jelly(633,337,2.34,0);focus(635,261,88,t)}
      else each(i===0?3:12,k=>jelly(i?90+(rand(k)*692)+(i===3?4.8-t:t)*84:386+237*k,i?211+rand(k+22)*269:354,i?.6+rand(k)*.39:.71,k))
    }
  }



  // Flint and chalk hills. The exploded view shows the paired mortise and tenon.
  function euroStone(x,y,s,h=215) {
    group(x,y,s,()=>{
      oval(15,0,102,13,'#33553c45')
      box(-15,-h-17,30,25,'#ada58d',10)
      poly([-60,0,-53,-h*.77,-45,-h,38,-h,55,-h+14,57,-22,49,0],'#938e87',ink,3)
      poly([-55,-5,-41,-h+4,13,-h+5,22,-h*.6,5,-10],'#bfb9a7')
      poly([38,-h,55,-h+14,57,-22,49,0,17,-18,29,-85],'#676372')
      each(14,k=>oval(rand(k)*68-44,-15-rand(k+41)*(h-40),3+rand(k)*9,3+rand(k+1)*6,k%2?'#77726a55':'#d8cf9466'))
    })
  }
  function euroLintel(x,y,s) {
    group(x,y,s,()=>{
      pathD('M-171 -7L-162 -55L-74 -63L129 -58L175 -47L170 1L-124 5Z','#a39b8d',ink,3)
      pathD('M-162 -55L-74 -63L129 -58L175 -47L-148 -39Z','#dad3bb')
      pathD('M-166 -9L150 -15L175 -47L170 1L-124 5Z','#6c6874')
      each(11,k=>oval(245*rand(k)-118,-25-5*sin(k),6,4,'#cabc9c'))
    })
  }
  scenes[51]=(i,t)=>{
    ridge(330,44,'#6fab83',6);ridge(353,29,'#45846c',1);grass(369)
    if(i<=1){
      each(15,k=>{let a=k*.25-.2; euroStone(642+486*cos(a),394-36*sin(a),.63,167+rand(k)*65)})
      ;[[-380,.69],[-128,1.09],[165,.92],[430,.66]].forEach(([x,s],k)=>{
        let y=472-abs(x)*.089
        euroStone(640+x-94*s,y,s);euroStone(640+x+94*s,y,s)
        if(k!==3)euroLintel(640+x,y-215*s,s)
      })
      euroStone(1070,501,.8,85);euroStone(183,498,.8,105)
      each(23,k=>blossom(rand(k+5)*1280,500+48*rand(k),.27,k))
      if(i===1){
        c.setLineDash([18,12]);c.lineDashOffset=-35*t;oval(640,414,565,114,null,yellow,7);c.setLineDash([])
      }
    }else{
      each(5,k=>{euroStone(90+282*k,397,.48,160+70*rand(k))})
      let cap=105+(i===5?133*ease((t-.6)/2.5):i===2?133*(1-ease(t/2.7)):0)
      group(640,489,1.17,()=>{
        euroStone(-94,0,1);euroStone(94,0,1)
      })
      euroLintel(640,cap,1.17)
      if(i===3){
        ;[530,750].forEach(x=>{focus(x,228,36,t);arrow(x,158+8*sin(5*t),PI/2)})
        badge('でっぱり',640,405,t*2,pale,34)
      }
      if(i===4){
        ;[530,750].forEach(x=>{
          oval(x,104,22,11,ink,cream,2)
          arrow(x,159+6*sin(4*t),-PI/2)
        })
        badge('うらに あな',640,403,t*2,pale,32)
      }
      if(i===5){
        if(t<3)arrow(904,cap,PI/2)
        else each(8,k=>spark(640+224*cos(k*PI/4),220+92*sin(k*PI/4),26,t))
      }
    }
  }

  // Acropolis, the eight-column east facade and a magnified profile.
  function euroColumn(x,y,s) {
    group(x,y,s,()=>{
      pathD('M-30 0Q-31 -85 -21 -207L21 -207Q31 -85 30 0Z','#efd6aa','#926d56',2)
      pathD('M-30 0Q-31 -85 -21 -207H0L4 0Z',cream)
      each(5,k=>line([(k-2)*8,-204,(k-2)*11,-98,(k-2)*12,-4],'#b58d665c',3))
      box(-35,-213,70,15,pale,7);box(-38,-222,76,13,cream,2)
    })
  }
  scenes[52]=(i,t)=>{
    ridge(322,49,'#849fb3',2)
    each(44,k=>{let x=k*31,y=392-rand(k)*88;box(x,y,35,184,'#f5d097');box(x+4,y+6,12,12,'#836d65')})
    grass(454)
    if(i<=2||i===5){
      pathD('M-20 561L140 421L216 358L340 353L887 333L1068 367L1302 533V602H0Z','#b08461')
      each(14,k=>poly([50+k*85,553,150+k*70,389,218+k*70,369,118+k*83,565],k%2?'#d69c6b':'#e5b07d'))
      const s=i===1?.87+.22*ease(t/4):1.05
      group(640,368,s,()=>{
        box(-323,-219,647,220,'#8e6350');box(-208,-173,405,173,'#66453c')
        each(8,k=>euroColumn(-298+85*k,0,1))
        box(-352,-254,704,34,pale);each(23,k=>box(-343+k*30,-250,13,27,'#ba9065'))
        tri(0,-254,367,70,cream);tri(0,-264,282,50,'#c59766')
        each(13,k=>dot((k-6)*32,-271,6+10*sin(k*PI/12),pale))
        each(3,k=>box(-351-k*16,-4+k*11,702+k*32,12,k%2?pale:cream))
      })
      thicket(64,519,1,9);thicket(1201,515,1,3)
      if(i===2)each(8,k=>{if(t>k*.4)spark(640+(k-3.5)*89,260,25,t)})
      if(i===5){
        box(236,381,808,141,navy,22)
        text('だいの まがりを 大きく 見ると…',640,417,27,cream)
        line([276,489,1004,489],'#7baecc',3)
        pathD('M276 489Q640 421 1004 489',null,yellow,9)
        const u=ease(t/4);dot(276+728*u,489-136*u*(1-u),11,coral)
      }
    }else{
      box(196,45,888,479,'#fff6dd',31,cream,7)
      euroColumn(640,488,1.86)
      if(i===3)arrow(518,470-323*ease(t/4),0,red)
      else{
        c.setLineDash([12,9]);line([696,486,679,111],navy,3);c.setLineDash([])
        pathD('M696 486Q707 342 679 111',null,coral,7)
        arrow(768+9*sin(4*t),322,PI,red)
        badge('すこし',885,254,t*2,yellow,29)
        badge('ふくらむよ',886,398,t*2,pale,27)
      }
    }
  }

  // Court of the Lions. An overhead plan makes each of the twelve animals countable.
  function euroCourt(y) {
    box(0,y,1280,600-y,'#ffdfa9')
    box(0,y-254,1280,257,'#b87451')
    each(13,k=>{
      let x=k*111-25
      arch(x,y,89,206,'#764e46');arch(x,y,69,184,'#483848')
      box(x-58,y-148,10,148,cream);box(x-67,y-160,28,18,pale)
      dot(x,y-227,9,'#4d988c',pale,5)
    })
    box(0,y-271,1280,28,rust);box(0,y-246,1280,8,pale)
  }
  function euroLion(x,y,s,a,t) {
    group(x,y,s,()=>{
      oval(0,3,54,29,'#b99166')
      each(4,k=>box(-39+23*k,-30,14,46,cream,6))
      oval(0,0,50,24,'#ebc491')
      dot(40,0,29,cream,'#ae875a',3)
      dot(61,-17,8,pale);dot(61,17,8,pale);oval(55,0,21,19,'#e6b77b')
      dot(60,-9,3,ink);dot(60,9,3,ink);dot(70,0,5,ink)
      line([76,0,95+7*sin(t*3),0],aqua,7);dot(105+7*sin(4*t),0,4,blue)
    },a)
  }
  scenes[53]=(i,t)=>{
    if(i===1){
      mountain(360,421,600,312);mountain(902,436,540,297)
      ridge(365,48,forest,3);grass(421)
      box(151,270,972,138,'#ba6037')
      each(38,k=>box(152+k*26,258,16,20,'#db8951'))
      each(5,k=>{
        let x=136+222*k,y=[180,228,159,219,197][k]
        box(x,y,124,427-y,'#db8951');box(x+95,y,29,427-y,'#a84c31')
        each(5,j=>box(x+j*25,y-16,17,23,'#e49c63'))
        each(3,j=>arch(x+22+j*27,y+84,15,46,'#714237'))
      })
      ridge(452,35,forest,12);thicket(280,500,1.45,3);thicket(887,527,2,1)
    }else if(i===0||i===3){
      euroCourt(368)
      pathD('M611 364L668 364L711 581H565Z',aqua);box(0,439,1280,24,aqua)
      oval(640,459,332,47,'#44314333')
      each(7,k=>{
        const x=640+(k-3)*71,y=444-abs(k-3)*11
        group(x,y,1,()=>{
          box(-27,-120,54,94,pale,12,rust,2)
          box(-23,-47,13,47,cream,5);box(9,-47,13,47,cream,5)
          dot(0,-87,33,'#d3ac79',cream,4);dot(-19,-106,9,cream);dot(19,-106,9,cream)
          oval(0,-85,23,22,cream);dot(-9,-90,3,navy);dot(9,-90,3,navy);dot(0,-81,5,rust)
          pathD('M0 -74Q'+((k-3)*14)+' -48 '+((k-3)*24)+' 22',null,aqua,7)
          oval((k-3)*24,22,13+4*sin(t*7+k),4,cream)
        })
      })
      const z=i===3?78*(1-ease(t/3)):0
      group(640,288-z,1,()=>{
        pathD('M-308 -28Q-286 54 0 52Q286 54 308 -28Z','#e6c386',rust,4)
        oval(0,-28,310,35,cream);oval(0,-30,292,25,aqua)
        each(15,k=>dot((k-7)*34,17-abs(k-7)*2,6,rust))
        each(7,k=>{let u=(t*.86+rand(k))%1;dot((k-3)*26*u,-31-344*u*(1-u),6,aqua)})
      })
    }else{
      box(0,0,1280,601,'#f6cb95')
      each(16,k=>line([k*85,0,k*85,567],'#ebad77',2))
      each(7,k=>line([0,k*85,1280,k*85],'#ebad77',2))
      let w=i===4?ease(t/3):1
      box(640-648*w,258,1296*w,44,aqua);box(618,280-300*w,44,600*w,aqua)
      dot(640,280,221,'#91d6da',cream,12)
      each(12,k=>{const a=k*PI/6-PI/2
        euroLion(640+130*cos(a),280+130*sin(a),.8,a,t)
        if(i===5&&t>.28*k){dot(640+241*cos(a),280+241*sin(a),19,navy);text(String(k+1),640+241*cos(a),280+241*sin(a),24,cream)}
      })
      dot(640,280,114,cream,'#bb7f40',5);dot(640,280,96,aqua)
      each(3,k=>dot(640,280,1+94*((t*.6+k/3)%1),null,cream,3))
      if(i===2||i===5)badge('12とう',1045,290,i===2?t-1:t-3.3,yellow,36)
    }
  }

  // Cologne Cathedral. Compare the spires, then isolate the difference on a scale.
  function euroSpire(x,y,s) {
    group(x,y,s,()=>{
      box(-55,-254,110,254,'#665867')
      each(3,k=>{
        let a=-35+k*35
        box(a-13,-247,27,240,'#927e78')
        each(2,r=>{let z=-118*r
          poly([a-10,z,a-10,z-80,a,z-109,a+10,z-80,a+10,z],navy,pale,2)
          line([a,z-96,a,z],gold,2)
        })
      })
      tri(0,-254,51,173,'#695e69')
      each(7,k=>line([0,-426,(k-3)*16,-256],'#c2aa91',4))
      each(8,k=>line([-6-k*6,-408+k*21,6+k*6,-408+k*21],ink,4))
      each(4,k=>{let a=k*36-54
        box(a-5,-247,10,247,'#af9888');tri(a,-230,11,79,'#7a6e71')
      })
      each(3,k=>box(-63,-257+k*123,126,11,'#d5b093',3))
      line([0,-433,0,-400],ink,5);line([-8,-425,8,-425],ink,4)
    })
  }
  scenes[54]=(i,t)=>{
    ridge(406,60,'#84a7ad',1)
    each(20,k=>{let x=k*68,h=57+106*rand(k)
      box(x,459-h,66,h,k%2?pale:'#dfa174');tri(x+33,459-h,35,48,rust)
      each(3,m=>box(x+7+m*20,474-h,10,27,plum))
    })
    box(0,459,1280,140,'#e2bf9e');trees(6,462)
    box(420,238,440,222,'#827271');tri(640,243,129,96,'#554b5a')
    arch(640,455,111,165,ink);arch(640,455,83,139,'#9b5535')
    dot(640,267,44,dark,pale,6);each(10,k=>dot(640+25*cos(k*PI/5),267+25*sin(k*PI/5),8,aqua))
    euroSpire(468,460,.94);euroSpire(812,460,.94)
    if(i<=1)walker(90+102*t,517,t,.94)
    if(i===2||i===3){
      ;[321,951].forEach(x=>{let y=459-407*ease(t/2)
        line([x,459,x,y],navy,5);line([x-14,y,x+14,y],navy,5);line([x-14,459,x+14,459],navy,5)
      })
      if(i===2)badge('157 m より 上',640,370,t-1.3,yellow,34)
      else{
        focus(812,63,45,t)
        badge('北 157.18 m',278,317,t*2,cream,32)
        badge('南 157.22 m',999,317,t-1,yellow,32)
      }
    }
    if(i>=4){
      box(0,0,1280,600,'#17304994')
      box(196,169,888,255,cream,34,navy,6)
      box(240,228,800,147,pale,16)
      each(61,k=>{let x=280+k*12
        line([x,229,x,229+(k%10===0?72:k%5===0?52:30)],navy,3)
        if(k%10===0)text(String(k/10),x,338,37,navy)
      })
      let p=i===4?ease(t/2):1
      line([280,209,280,189,280+p*480,189,280+p*480,209],red,9)
      badge('4 cm',520,117,t-.4,yellow,40)
      if(i===5){
        let d=140*(1-ease(t/2))
        each(2,k=>{save(k?760+d:280-d,329,k?1:-1,0,1)
          pathD('M0 185L0 12Q0 -14 27 -14Q48 -14 48 14V93Q151 95 163 167L163 227H0Z','#ffc794','#995036',5)
          box(8,3,30,34,'#fee7ca',12);end()
        })
      }
    }
  }

  // Manueline turrets, a ship on the Tagus and a carved rhinoceros.
  function euroTurret(x,y,s) {
    group(x,y,s,()=>{
      box(-24,-88,48,87,'#edd2a5',10,'#98684a',3)
      poly([-24,-4,24,-4,0,26],'#b28359')
      oval(0,-87,24,21,'#dfbb86');tri(0,-92,14,34,pale)
      box(-27,-85,54,9,cream);box(-27,-9,54,9,cream);arch(0,-23,10,31,navy)
    })
  }
  scenes[55]=(i,t)=>{
    ridge(360,32,'#78ac93',5);water(t,371)
    group(i===0||i===1?622:869,449,1,()=>{
      poly([-301,0,-301,-108,237,-108,289,-49,288,0],'#c99b68')
      box(-196,-305,265,231,pale)
      box(16,-305,53,203,'#c69e73')
      each(3,r=>{each(4,k=>arch(-156+50*k,-239+64*r,25,45,navy))
        box(-205,-239+64*r,283,11,'#b38d68')
      })
      each(9,k=>box(-198+k*32,-324,19,22,cream))
      each(16,k=>box(-299+k*34,-119,20,22,cream))
      each(8,k=>arch(-252+k*64,-32,26,34,ink))
      euroTurret(-194,-249,.88);euroTurret(66,-249,.88)
      euroTurret(-301,-64,1);euroTurret(233,-64,1)
      group(-299,-21,.12,()=>animal(0,0,1,0,true))
      each(10,k=>box(-303+62*k,5+3*sin(k+t*3),49,4,cream,2))
    })
    if(i===0||i===1)leafboat(80+51*t,520,.88,t)
    if(i===2||i===3){
      leafboat(122+79*t,491,1.75,t)
      if(i===3)each(4,k=>{if(t>k*.92){dot(164+103*k,147,39,yellow,cream,5);text(String(k+1),164+103*k,147,36)}})
    }
    if(i===4){
      grass(420);animal(200+64*t,496,1.45,t,true)
      badge('サイ！',377,147,t-.8,yellow,38)
    }
    if(i===5){
      focus(570,413,38,t)
      line([541,384,426,291],yellow,6)
      dot(288,262,181,pale,cream,9)
      group(268,362,.97,()=>animal(0,0,1,0,true))
      spark(418,207,26,t);badge('石の サイ',288,461,t-.4,yellow,30)
    }
  }

  // Old Prague and its changing span widths.
  function euroPrague(x,y,s) {
    group(x,y,s,()=>{
      box(-51,-148,102,148,'#746257')
      arch(0,0,44,75,ink);box(-53,-145,106,12,pale)
      each(3,k=>arch((k-1)*28,-91,14,26,cream))
      tri(0,-146,63,89,navy)
      each(2,k=>{let x=k?46:-46;box(x-8,-171,16,32,'#976d4b');tri(x,-170,16,45,navy);dot(x,-217,5,gold)})
      dot(0,-234,6,gold)
    })
  }
  scenes[56]=(i,t)=>{
    ridge(257,50,'#629a74',2)
    each(17,k=>{let x=k*77,y=244-rand(k)*47
      box(x,y,79,161,k%2?pale:'#eead77');tri(x+39,y,46,41,red)
      each(4,j=>box(x+9+j*17,y+11,9,21,plum))
    })
    water(t,373)
    let n=i===5?16:i===3?3:7,span=1280/n
    box(-3,285,1286,134,'#a68166')
    each(n,k=>{
      let x=(k+.5)*span,w=span*(i===4?.60+.23*sin(k*.91)**2:.81),h=i===5?72:111
      group(x,418,1,()=>{
        save(0,0,1,0,min(1,h/w*1.8))
        let H=max(w/2+3,h)
        arch(0,0,w+10,H+5,pale);arch(0,0,w-5,H-3,'#315469')
        if(i===3||i===4){
          c.beginPath();c.arc(0,-H+w/2,w/2,PI,PI*(1+ease(t/2)));paint(null,yellow,9)
        }
        end()
      })
      box(x-w*.35,409,w*.7,8,'#5db4bb',4)
      if(i===5&&t>k*.22){
        dot(x,395,19,yellow);text(String(k+1),x,395,22)
      }
    })
    box(0,272,1280,17,'#674a44')
    each(13,k=>group(k*96+55,274,1,()=>{
      box(-14,-18,28,18,'#836453');tri(0,-18,14,58,'#373d47')
      dot(0,-78,9,'#373d47');line([-6,-51,-17,-62,-21,-74],'#373d47',6)
    }))
    if(i<=1){euroPrague(186,275,1.05);euroPrague(1123,275,.82);walker(380+81*t,275,t,.9)}
    if(i===2)focus(631,229+130*ease((t-2)/1.4),53,t)
    if(i===3)badge('アーチ',640,173,t-1.1,yellow,38)
    if(i===5)badge('16こ',640,146,t-3.25,yellow,39)
    leafboat(65+t*121,530,.52,t)
  }

  // Schönbrunn. The interior alternates perspective and a light-path diagram.
  scenes[57]=(i,t)=>{
    if(i<=1){
      trees(14,437);grass(427)
      each(5,k=>{
        let x=[47,251,486,794,1027][k],w=[206,236,308,234,207][k],y=k===2?154:k%2?218:185
        box(x,y,w,431-y,'#efb954')
        poly([x-5,y,x+24,y-56,x+w-24,y-56,x+w+5,y],'#606370')
        each(3,r=>each(k===2?7:5,j=>{
          let u=x+21+j*41,v=y+53+r*64
          arch(u,v,26,45,cream);arch(u,v-4,17,36,navy)
          line([u,v-36,u,v-4],gold,2)
        }))
        box(x-4,y,w+8,12,cream)
      })
      tri(640,157,145,58,cream);dot(640,133,19,navy,gold,4)
      pathD('M591 431L697 431L840 588H432Z','#e4c095')
      each(2,k=>each(5,j=>{
        let x=640+(k?1:-1)*(136+j*102),y=449+j*19
        oval(x,y,41,9,forest);oval(x,y-36,31,49,'#307859');oval(x-7,y-50,18,24,leaf)
      }))
      walker(537+46*t,517,t,.72)
      return
    }
    box(0,0,1280,600,'#f7d39c')
    box(0,88,1280,329,'#fff8d8')
    box(0,415,1280,165,'#bd8858')
    each(20,k=>line([k*70,416,k*117-403,589],pale,3))
    each(6,k=>{
      let x=107+213*k,mirror=i===4||i===5&&k>=3
      arch(x,400,160,285,gold);arch(x,393,140,267,mirror?'#519fba':'#a1e6fa')
      each(2,j=>box(x-92+j*177,100,11,309,gold,5))
      if(mirror){
        line([x-48,311,x+43,177],'#fffbdcaa',19);line([x-51,355,x+53,201],'#fffbdcaa',8)
        spark(x+31,211,18,t+k,cream)
      }else{
        line([x,137,x,395],cream,8);line([x-69,223,x+69,223],cream,8)
        if(i>=3)poly([x-61,236,x+63,238,x+309,546,x+48,546],'#fff3887d')
      }
    })
    box(0,76,1280,17,gold)
    each(3,k=>group(346+302*k,27,1,()=>{
      line([0,-33,0,79],gold,7)
      each(5,j=>{let x=(j-2)*26;line([0,73,x,66,x,44],gold,5);dot(x,39+sin(t*4+j),8,cream,gold,3)})
      dot(0,78,15,yellow,gold,4)
    },.025*sin(t)))
    if(i===2){line([130,466,1136,466],navy,8);arrow(124,466,PI);arrow(1141,466);badge('43 m',640,462,t*2)}
    if(i===4)badge('かがみ',640,463,t-.2)
    if(i===5){
      line([321,270,759,270,359,478],yellow,10)
      let u=t%2;dot(u<1?321+438*u:759-400*(u-1),u<1?270:270+208*(u-1),14,cream,gold,3)
      arrow(360,477,PI-.46)
    }
  }

  // Basalt rift and the early Icelandic assembly.
  function euroSpeaker(x,y,s,t,col,speaks=false) {
    group(x,y,s,()=>{
      oval(0,0,42,8,'#1e382f50');box(-16,-39,12,38,ink);box(5,-39,12,38,ink)
      pathD('M-17 -89L17 -89L32 -21H-33Z',col,ink,3)
      line([-16,-80,0,-50,17,-80],gold,5)
      dot(0,-102,25,'#a65836');oval(1,-104,19,18,pale)
      dot(-8,-106,3,ink);dot(8,-106,3,ink)
      oval(0,-96,4,speaks?4+2*sin(t*11):2,ink)
      pathD('M-25 -107Q-18 -154 25 -112Q4 -118 -25 -107','#763c2b')
      if(speaks)line([13,-74,40,-58,55,-97+6*sin(4*t)],col,13)
    })
  }
  scenes[58]=(i,t)=>{
    mountain(515,339,563,222,true,'#68869e');ridge(300,32,forest,3)
    water(t,306);grass(364)
    each(2,j=>each(15,k=>{
      let x=(j?1263:17)+(j?-1:1)*k*34,y=488-k*10
      let h=(204+rand(2*k+j)*143)*(1-k/19)
      poly([x-39,y,x-31,y-h,x+26,y-h-6,x+37,y+4],k%2?'#465160':'#69707b')
      poly([x-34,y,x-28,y-h,x-9,y-h,x-16,y],'#848b8e')
      oval(x,y-h,31,9,'#a7c553')
    }))
    pathD('M480 568L611 435L566 421L643 368L625 345L691 389L647 414L695 430L680 454L751 566Z',i<3?navy:'#bf9f65')
    if(i===2){
      let u=ease(t/3)
      arrow(500-70*u,427,PI);arrow(769+70*u,427)
      pathD('M623 344L666 392L617 418L653 444L614 542',null,cream,4)
    }
    if(i>=3){
      each(11,k=>euroSpeaker(640+473*cos(k*PI/5),451+59*sin(k*PI/5),.8+.09*sin(k),t,[plum,blue,rust,forest][k%4]))
      oval(640,492,143,41,'#696878')
      euroSpeaker(627,465,1.65,t,red,true)
      if(i===3)badge('1,000年より むかし',640,138,t*2,pale,31)
      if(i>=4)each(3,k=>{
        let u=(t*.75+k/3)%1
        c.beginPath();c.arc(688,287,30+126*u,-.6,.6)
        paint(null,'rgba(255,234,95,'+(1-u)+')',9)
      })
      if(i===5)badge('きまりを つたえるよ',640,131,t-1,cream,32)
    }
  }

  // Kinderdijk. A polder section shows the path up to the canal.
  function euroMill(x,y,s,t) {
    group(x,y,s,()=>{
      oval(0,1,94,11,'#2858504d')
      poly([-79,0,-51,-197,49,-197,77,0],'#ae6140',ink,3)
      poly([9,0,13,-193,47,-193,76,0],'#864532')
      each(3,k=>box(-27,-159+44*k,31,24,navy,3,cream,4))
      arch(19,0,32,52,plum)
      pathD('M-73 -184Q-59 -269 0 -253Q54 -255 70 -184Z',navy)
      box(-71,-192,140,15,cream)
      group(0,-200,1,()=>{
        each(4,k=>{
          c.rotate(PI/2)
          box(-6,-185,11,185,navy)
          box(5,-181,33,139,cream,1,rust,3)
          each(7,j=>line([5,-176+j*20,39,-176+j*20],'#9d5b45',3))
        })
        dot(0,0,18,red,pale,5)
      },t*.9+.62)
    })
  }
  scenes[59]=(i,t)=>{
    grass(315);water(t,435)
    if(i===5){
      each(12,k=>euroMill(79+k*102,286,.24,t+k))
      each(7,k=>euroMill(121+k*173,460,.41,t+2*k))
      badge('19き',646,126,t*2,yellow,43)
    }else if(i===4){
      box(0,324,1280,250,'#b48449');box(0,315,1280,23,leaf)
      box(0,393,550,102,aqua);box(0,377,550,18,leaf)
      box(848,317,435,134,aqua);box(848,307,437,12,cream)
      euroMill(648,311,.72,t)
      group(666,412,1,()=>{
        dot(0,0,113,null,navy,8)
        each(10,k=>{c.rotate(PI/5);box(-6,-121,12,121,rust);box(-25,-127,50,17,pale)})
        dot(0,0,15,gold)
      },t*1.7)
      pathD('M331 438H525Q560 438 586 363Q613 294 691 301L939 367',null,'#9dfaed',13)
      arrow(918,359,.26)
      each(11,k=>{let u=(t*.6+k/11)%1;dot(434+476*u,431-113*ease((u-.21)*4)+41*u,6,cream)})
    }else{
      each(4,k=>euroMill(621+164*k,362,.49,t+k))
      euroMill(329,464,i===3?1.18:1.04,t)
      each(23,k=>{let x=15+k*56;line([x,567,x+9,510],forest,5);blossom(x+9,510+10*sin(k),.65,k)})
      if(i===2){
        box(0,0,1280,566,'#47677d46');drips(0,0,1280,520,t,104)
        oval(803,398,287*ease(t/3),36*ease(t/3),aqua)
      }
      if(i===3)each(4,k=>{let x=1180-(t*159+k*140)%480,y=135+25*k;arrow(x,y,PI,cream,.74)})
    }
  }

  // Cappadocia: soft deposits weather away below a resistant cap.
  function euroChimney(x,y,s,p=1) {
    group(x,y,s,()=>{
      let a=94-61*p
      oval(27,0,128,13,'#94555452')
      poly([-103,0,-a-14,-151,-a,-237,a,-237,a+9,-154,99,0],'#ecb680','#ac6644',3)
      poly([-97,-3,-a-9,-151,-a,-234,1,-227,-9,-122,-33,-8],'#ffe0aa')
      poly([7,-235,a,-230,a+8,-150,96,-3,32,-3,8,-132],'#bd794e')
      pathD('M-89 -232L-74 -260L-36 -286L-20 -306L27 -294L85 -243L83 -229Q7 -211 -89 -232Z','#995539','#7b4230',3)
      pathD('M-84 -242L-24 -303L28 -291L-12 -277L-36 -252Z','#dc9767')
    })
  }
  scenes[60]=(i,t)=>{
    ridge(286,76,'#c98168',1);ridge(351,64,'#f6ba8c',2)
    box(0,372,1280,250,grad(372,198,pale,'#d79158'))
    each(11,k=>euroChimney(13+k*125,393+33*sin(k),.35+.27*rand(k)))
    if(i===3||i===4){
      euroChimney(640,517,1.31,i===3?ease(t/4):1)
      if(i===3){
        drips(259,0,775,524,t,89)
        each(2,k=>{let d=k?1:-1;arrow(640+d*211,285+43*sin(3*t),PI/2+d*.24,blue)})
      }else{
        focus(640,174,126,t)
        badge('かたい 岩',937,152,t-.4,pale,33)
        badge('やわらかい 岩',352,382,t-1.6,cream,30)
      }
    }else{
      ;[[204,.87],[431,1.15],[645,1.36],[864,1.03],[1093,.72]].forEach(([x,s])=>euroChimney(x,509-abs(x-645)*.12,s))
      if(i===2)focus(642,322,160,t)
      else each(3,k=>group(152+478*k+19*t,143+47*sin(k+.5*t),.58+.11*sin(k),()=>{
        box(-14,55,28,18,rust);line([-14,55,-20,27,20,27,14,55],ink,3)
        pathD('M-18 39C-133 -80 129 -91 18 39Z',k===1?red:plum)
        pathD('M-8 39C-58 -85 58 -85 8 39Z',yellow)
      }))
      walker(88+t*96,540,t,.55)
    }
  }


  scenes[61]=(i,t)=>{
    ridge(271,136,'#c78550',9);ridge(313,97,'#e9aa61',5)
    box(0,369,1280,220,'#f7c682')
    function kasbah(x,y,s,j){
      group(x,y,s,()=>{
        const block=j%2?'#cb693f':'#da7648'
        poly([-80,0,-64,-174,58,-174,72,0],block);poly([58,-174,93,-158,105,0,72,0],rust)
        each(5,k=>box(-64+26*k,-186,18,17,block))
        each(3,k=>{poly([-48+k*36,-141,-33+k*36,-155,-18+k*36,-141,-33+k*36,-127],pale)
          box(-43+36*k,-110,16,22,plum,3)})
        arch(-5,0,43,66,rust);arch(-5,0,31,58,plum)
      })
    }
    each(6,k=>kasbah(261+k*144,302+62*abs(k-2.5),1.06,20+k))
    each(8,k=>kasbah(166+k*133,413+abs(k-3)*18,.81+rand(k)*.27,k))
    kasbah(187,501,1.47,1);kasbah(1059,501,1.51,3)
    const lowered=i===3?ease(t/2):i===4?1:0
    const y=351+lowered*210
    box(290,y,666,155,'#b7613d')
    each(23,k=>box(291+k*29,y-12,18,15,'#b7613d'))
    arch(648,y+156,109,123,'#90432c');arch(648,y+157,83,109,plum)
    if(i===4){oval(634,463,256,53,pale);each(5,k=>walker(476+82*k+18*sin(t+k),456+k%2*37,t+k,.63))}
    else walker(337+58*t,527,t,.85)
    thicket(11,526,.68,11);thicket(1182,530,.8,1)
  }
  scenes[62]=(i,t)=>{
    box(0,0,1280,580,grad(0,551,'#dfa35f','#cc7842'))
    each(93,k=>oval(rand(k*9)*1280,rand(k+6)*549,16+rand(5+k)*46,6,'#b1543540'))
    const depth=i===2?19:i===3?164*ease(t/3):148
    poly([154,82,1118,82,1221,518,60,518],rust)
    poly([191,82+depth,1081,82+depth,1221,518,60,518],'#653533')
    group(640,282-depth*.36,1.16,()=>{
      const cross='M-77 -127H77V-59H224V40H77V122H-77V40H-224V-59H-77Z'
      for(let j=depth;j>0;j-=3)group(0,j,1,()=>pathD(cross,'#a95534'))
      if(depth>85)for(const x of [-179,-120,120,179,-38,38]){
        const y=abs(x)<80?138:60
        arch(x,y+51,23,42,dark);box(x-18,y+49,36,6,pale)
        line([x-14,y+71,x+14,y+71],gold,4)
      }
      pathD(cross,'#eda76c',plum,4)
      for(const s of [.8,.64,.5])group(0,0,s,()=>pathD(cross,null,rust,6))
    })
    if(i===2)arrow(302,261,0)
    if(i===4)focus(851,273,49,t)
    if(i===5)each(4,k=>walker(179+56*t+k*48,493,t+k,.66))
  }
  scenes[63]=(i,t)=>{
    ridge(281,104,'#e9964d',6)
    pathD('M0 359L530 116Q654 305 1280 347V594H0Z','#ea753b')
    pathD('M530 116Q654 305 1280 347V594H1000Q510 376 530 116Z','#b94226')
    pathD('M0 343Q480 546 1081 214L1300 326V600H0Z','#ffb451')
    pathD('M1081 214Q1051 320 543 456L1310 500V301Z','#db6134')
    ridge(476,39,'#f6d38d',14)
    each(8,k=>{let x=84+153*k,y=497+21*sin(k)
      each(7,n=>line([x,y,x+7*(n-3)+6*sin(3*t),y-12-26*rand(k*n)],forest,4))})
    line([408,493,379,412,401,322,357,284],plum,15)
    line([391,365,453,346,480,300],plum,11)
    for(let x of [336,383,456,489])oval(x,280+21*sin(x),69,28,forest)
    if(i===4||i===0)each(21,k=>oval(-220+k*71+t*125,255+131*rand(k),193,25+31*rand(k+21),'#fffdf352'))
    if(i===5){drips(222,211,363,178,t);focus(412,293,128,t);badge('きりの 水',812,133,t)}
  }
  scenes[64]=(i,t)=>{
    ridge(297,62,'#95a961',3);grass(344)
    if(i===2||i===3){
      box(0,0,1280,560,'#c2d778')
      const pts=[178,0,210,173,563,213,668,350,837,345,1004,498,1268,570]
      line(pts,blue,58);line(pts,aqua,42)
      drips(80,8,352,119,t)
      const a=5*ease(t/5),j=2*Math.floor(a),r=a%1
      dot(pts[j]*(1-r)+pts[j+2]*r,pts[j+1]*(1-r)+pts[j+3]*r,21,yellow,navy)
      badge('アンゴラ',474,90,t);badge('ボツワナ',842,455,t-.5)
    }else{
      for(let x of [189,896,1121]){line([x,374,x+2,294,x-27,216],plum,14);line([x,308,x+41,226],plum,9)
        oval(x,218,116,30,forest);oval(x-22,198,88,27,'#789539')}
      const u=i===4?ease(t/4):1
      oval(798,460,192+372*u,33+58*u,'#2faab0')
      each(27,k=>oval(800+u*738*(rand(k)-.5),460+136*(rand(k+4)-.5),24,2,'#d4faff'))
      if(i!==4){animal(260+41*t,479,1.49,t);animal(93+37*t,525,.78,t+.5)}
      each(3,k=>{let x=990+52*k;line([x,460,x-12,398],forest,5);oval(x-11,398,9,25,'#855538')})
    }
  }
  scenes[65]=(i,t)=>{
    poly([0,399,188,251,394,161,823,160,938,238,1031,184,1280,373,1280,601,0,601],'#678197')
    ridge(390,93,forest,2);grass(459)
    const flower=(x,y,s)=>group(x,y,s,()=>{
      line([0,145,0,10],forest,17)
      for(let a of [.6,-.7])oval(44*Math.sign(a),98,29,77,'#479754',forest,4,a)
      each(13,k=>{const a=(k-6)*.197
        group(0,-33,1,()=>pathD('M0 55Q-51 -40 0 -188Q57 -68 0 55Z',k%2?'#d05274':pink,'#b63558',4),a)})
      oval(0,-46,113,99,'#f1d6ad')
      each(92,k=>{let x=190*rand(k)-95,y=-41-82*rand(k+5)+x*x/183;line([x,y+27,x*.97,y],cream,5);dot(x,y,4,gold)})
      pathD('M-134 -60Q-100 63 0 66Q114 55 134 -60Q6 31 -134 -60Z','#e3596b')
    })
    if(i===3){flower(640,462,1.85);focus(629,273,151,t)}
    else{flower(350,386,1.25);flower(1024,443,.88)
      if(i>=4||!i){
        const f=i===5?ease(t*.25):0
        group(524+611*f,175+45*sin(t*2)-74*sin(PI*f),1,()=>{
          oval(82,29,94,53,blue);line([143,37,243,92],dark,20)
          oval(76,7,61,32,forest,null,0,.55*sin(t*11));dot(11,0,43,'#18ae9b')
          dot(2,-11,7,ink);pathD("M-19 9L-121 101L-11 30Z",dark)
          if(i===5||t>2)each(12,k=>dot(-29+44*rand(k),19+19*rand(2*k),5,yellow))
        })}
    }
  }
  scenes[66]=(i,t)=>{
    each(8,k=>mountain(k*181,382,242,203+110*rand(k+6)))
    water(t,379,'#158ea0');each(15,k=>pine(k<8?k*40:1280-(14-k)*47,425,69+99*rand(k)))
    if(i===2||i===3||i===4){
      poly([352,277,510,118,807,208,835,318,952,451,683,386,588,307],'#90e3ef',cream,8)
      line([444,241,582,218,634,270,761,235],'#cafffd',12)
      each(4,k=>{let x=481+86*k,y=235+k*28
        oval(x+8*sin(4*t),y,54,31,stone,dark,3)})
      if(i!==2)each(65,k=>{let n=(rand(k)+t*.36)%1;dot(584+212*rand(k+5)+113*n,277+n*200,3,pale)})
    }
    if(i===5){poly([960,68,1020,91,678,518,473,506],'#fff49359')
      each(31,k=>spark(495+284*rand(k),421+86*rand(k+21),9,t,cream))}
  }
  scenes[67]=(i,t)=>{
    ridge(364,77,'#568958',6);trees(17,465);grass(465)
    box(505,102,270,101,pale);box(488,98,304,18,gold,3,plum,3);box(592,127,96,76,dark)
    each(9,k=>{const w=355+k*63,y=195+33*k
      box(640-w/2,y,w,36,k%2?'#cc9d60':'#deb77d',3,rust,3)
      box(636-w/2,y,w+8,9,pale)})
    each(25,k=>box(580-1.9*k,196+12*k,120+k*3.8,12,stone,0,dark,2))
    for(let s of [-1,1])line([640+62*s,195,640+s*124,503],pale,16)
    if(i>=3||!i){
      each(7,k=>{if(i===3&&t<.5*k)return
        const x=571-8*k,y=202+40*k;poly([x,y,x-8,y+40,x-54,y+21],yellow,plum,3)})
      oval(497,489,45,29,stone,dark,3);dot(482,483,5,plum)
      if(i===5)line([460,491,432-9*sin(t*6),499],red,5)
    }
    thicket(79,510,1.1,3);thicket(1199,525,1.2,97)
  }
  scenes[68]=(i,t)=>{
    ridge(284,65,'#7aa6ae',3);water(t,329)
    pathD('M0 335Q479 371 824 410Q1013 421 1341 302V613H0Z',pale)
    pathD('M913 393Q978 310 1013 217Q1040 128 1112 186L1210 377Z','#397263')
    each(31,k=>{let x=rand(k)*1280,h=24+88*rand(k+61),y=485+rand(k+10)*59
      box(x,y-h,54,h,k%2?cream:'#ed9173')
      each(3,j=>box(x+5+j*15,y-h+8,9,13,blue))})
    if(i!==4){
      ridge(505,67,forest,8)
      group(589,438,i===2||i===3?1.02:.95,()=>{
        box(-68,-12,136,48,stone,3,dark)
        pathD('M-64 -12L-34 -204L-144 -240L-144 -270L-30 -266L0 -280L32 -266L144 -270L144 -240L37 -204L62 -12Z',cream,dark,5)
        oval(0,-287,24,36,pale,dark,4)
        for(let x of [-157,157])oval(x,-257,23,10,pale,dark,3)
        each(5,j=>line([(j-2)*12,-200,(j-2)*20,-19],stone,4))
        if(i===2||i===3){line([-180,-343,-180,-330,180,-330,180,-343],navy,5);badge('28 m',0,-370,t,yellow,32)}
      })
      if(i===3){box(423,483,332,51,aqua,2,cream,5);text('プール 25 m',589,509,31,cream)}
    }else{thicket(37,553,1.6,21);thicket(1219,516,1.1,24)}
  }
  scenes[69]=(i,t)=>{
    if(i>=3){mountain(744,483,675,369,false,'#846450');ridge(384,78,'#b9875e',3)}
    else water(t,290)
    grass(427)
    function head(x,y,s,r=0){
      group(x,y,s,()=>{
        pathD('M-80 0L-65 -94L-27 -123L-42 -207L-35 -264L-9 -282L53 -267L61 -219L48 -135L36 -107L67 -80L86 0Z','#655b50',ink,4)
        pathD('M-31 -261L28 -256L30 -219L5 -215L-3 -140L-46 -149L-42 -199Z','#b39778')
        pathD('M-42 -221L24 -208L-4 -193L-46 -207Z',ink)
        poly([-24,-211,-13,-169,-51,-175],'#e1c69a')
        line([-37,-155,-13,-151],ink,5)
        line([-51,-84,-38,-27,-8,-15],stone,7)
      },r)
    }
    if(i<3){
      box(119,432,1042,48,'#574e49')
      each(7,k=>head(195+k*147,437,.72+rand(k)*.4))
      if(i===2)walker(301+76*t,509,t,.77)
    }else{
      head(249,487,1.08);head(759,349,1.24,1.36)
      if(i===4){group(839,216,1,()=>poly([-66,32,6,-48,72,-18,46,55],dark,pale,5),sin(t*7)*.5)
        each(7,k=>dot(827+75*rand(k),258-58*abs(sin(t*5+k)),6,pale))}
    }
  }
  scenes[70]=(i,t)=>{
    if(i===3||i===4){
      box(0,339,1280,262,grad(339,195,gold,rust))
      oval(638,467,275,107,dark)
      if(i===4){const q=ease(t/3)
        box(492,339,293,75,'#e6aa63')
        each(5,k=>{box(492+k*58,339+q*(88+rand(k)*70),56,63,'#9d6546',5);dot(498+k*58,375+q*169,9,stone)})
        box(492,339,292,71*q,dark)}
    }else{
      water(t,0,'#1fb6b3')
      box(0,0,1280,575,grad(0,560,'#1faab7','#74e4cc','#38bdcd'))
      each(120,k=>{let a=2*PI*k/120
        oval(640+(382+rand(k)*76)*cos(a),291+(209+rand(k+3)*78)*sin(a),23+rand(k)*26,20,k%3?forest:'#b4df80')})
      oval(640,299,337,202,blue,pale,7);oval(640,299,325,193,'#074582')
      oval(640,299,271,163,'#0b305c')
      each(46,k=>box(1280*rand(k)+16*sin(t*2+k),552*rand(k+29),14+rand(k)*36,3,'#ffffff6c',3))
      leafboat(195+122*t,487,.37,t)
    }
  }

  const output={}
  for(const [key,scene] of Object.entries(scenes)){
    const id=+key
    output['site'+id]=(i,t)=>{
      let z=i===0?1.025+.026*sin(.62*t):1.025+.038*(i%2?1-ease(t/5):ease(t/5))
      if(id===56&&i===5)z=1
      save(640,279,z);c.translate(-640,-279)
      sky(t+id%5, [45,53,55,60,61,63,67,69].includes(id))
      if(i<2||i===5)birds(t)
      scene(i,t)
      end()
    }
  }
  return output
}
