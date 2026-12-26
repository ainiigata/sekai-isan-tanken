// 海外のミニチュア。左右のラベルと、手を動かして答えを探すヒント。
window.worldLabels = {
  44: ['川を出発','町の市場へ','お米をのせた船は、どこで運河に入るかな？'],
  45: ['今の前足','昔の姿の予想','足の間から見上げよう。階段はどこに続く？'],
  46: ['雪の上','足を下ろす','同じ重さで、広い足と小さい足のしずみ方を比べよう。'],
  47: ['水をとめる','水を引く','上の田んぼから水を流そう。どちら側に石のかべがある？'],
  48: ['天文台の外','中の道具','丘の中にかくれた大きな目もりを見つけよう。'],
  49: ['くぼみ','水がたまる','赤い火口のそばに、緑の湖がいくつできるかな？'],
  50: ['朝','午後','お昼の前と後で、クラゲのむれはどちらへ泳ぐ？'],
  51: ['石をうら返す','ぴったり！','横の石の穴と、立てた石のでっぱりを合わせよう。'],
  52: ['柱だけ','定規を当てる','横のふくらみを大きく見せているよ。定規とはどこで重なる？'],
  53: ['水をとめる','水を出す','ライオンと、うつわの角。真上から数を比べてみよう。'],
  54: ['全体を見る','差を拡大','高さの差だけを大きくするよ。南の塔は左と右のどっち？'],
  55: ['川から','塔のそばへ','船の動きに合わせて、角の小さな塔の下にいるサイを見つけよう。'],
  56: ['川の手前','橋のむこう','船を通してみよう。いちばん広いアーチはどこかな？'],
  57: ['鏡をかくす','布を開ける','窓から入った光は、鏡に当たるとどちらへ行く？'],
  58: ['昔','長い時間がたつ','大地に立てた二つの旗の間がどう広がるか見よう。'],
  59: ['雨のあと','水をくみ出す','風車を動かすと、低い土地にたまった水はどうなる？'],
  60: ['雨がふる前','長い年月のあと','かたい岩のぼうしがあると、下の岩はどうなる？'],
  61: ['土の色','家を見分ける','屋根に色をつけて、家が何けん集まっているか調べよう。'],
  62: ['岩の中','ほり下げる','十字の屋根の高さと、まわりの地面の高さを比べよう。'],
  63: ['川を下る','砂丘へ','大きく見せた砂つぶを、川、海、風の順に追いかけよう。'],
  64: ['高地に雨','数か月後','遠くの雨が草原に着くのは、雨がやむ前かな、後かな？'],
  65: ['一つ目の花','次の花へ','鳥がみつを飲むとき、黄色い花粉がどこにつくか見よう。'],
  66: ['粉のない湖','岩の粉が広がる','氷河がけずった小さな粉が水にまざると、湖は何色になる？'],
  67: ['朝','夕方','階段の横に光の三角をならべて、石のヘビの頭につなごう。'],
  68: ['山から','海から','山と海の間を見よう。家はどんな場所に集まっている？'],
  69: ['つくりかけ','できあがりと比較','岩とつながったままのモアイの背中は、どう見えるかな？'],
  70: ['今の海','水が低いころ','横から深い穴をのぞこう。水が引くと何が見える？'],
  71: ['草原の家','たたんで運ぶ','白いフェルトの下にかくれた木のわくはどんな形？'],
  72: ['ふもとの森','山の上','高いところでは木の背たけがどう変わる？花も探そう。'],
  73: ['からのお皿','白いしる','木の皮につけたみぞを伝って、しるがどこに落ちるか見よう。'],
  74: ['しおがみちる','しおがひく','水が引くと、どろの上にどんな根が顔を出すかな？'],
  75: ['道の上','ふたを開ける','れんがの道の下に、水の通り道を見つけよう。'],
  76: ['左から光','右から光','光を動かして石の行列を見よう。ラクダのこぶはいくつ？'],
  77: ['川の上流','出会うところ','二つの川が一本になる場所を、おかの上から見つけよう。'],
  78: ['谷の雨水','山のお城へ','水をためた後、どこからは上まで運ぶ必要があるかな？'],
  79: ['かわいた畑','水を分ける','大きな二本の水路から、何本のヤシに水が届くかな？'],
  80: ['海と山','港町ができる','正面から見た後、上から見よう。町が細長いのはなぜ？'],
  81: ['三つの氷河','一つに合流','氷のはしにあった石を追って、黒い線を二本見つけよう。'],
  82: ['海の上','海の底まで','水をすかして横から見よう。船の下で、谷はどんな形？'],
  83: ['海の入り口','お城の前','船の両側を見よう。海がいちばんせまくなるのはどこ？'],
  84: ['船がうかぶ','水をぬく','水をぬくと、船の底を何が支えてくれるかな？'],
  85: ['波を左へ','波を右へ','実験用の舞台だよ。手前とおくの波を何度もずらしてみよう。'],
  86: ['川の上流','黒海へ','鳥といっしょに川を下ろう。大きな流れはいくつに分かれる？'],
  87: ['床をてらす','天井へ','地下の礼拝堂で、塩の結晶がきらめく場所を探そう。'],
  88: ['ブダの岸','ペストの岸','人といっしょに橋を渡り、石のライオンを全部数えよう。'],
  89: ['上の湖','下の湖','葉っぱを流すと、どこで急に下へ落ちるかな？'],
  90: ['石の広場','花がいっぱい','広場を真上から見ると、何色の花がどんな形になった？'],
  91: ['外のかべ','中をのぞく','石のアーチが支える客席は、後ろほどどうなっている？'],
  92: ['ゾウのいる森','氷の近くへ','赤道のそばの山で、白い氷はどこに見えるかな？'],
  93: ['朝の森','前の夕方','ねどことゴリラの数を比べよう。赤ちゃんはどこでねる？'],
  94: ['大きな岩','長い年月のあと','雨が岩をけずると、石のはりの間に何ができる？'],
  95: ['少ない水','たくさんの水','谷に落ちた水のしぶきは、むこうの森に届くかな？'],
  96: ['滝の上','下まで測る','一気に落ちる807 m。その先の斜面も入れると979 mだよ。'],
  97: ['海の上','港に入る','船がせまいところを通るとき、どのとりでが近いかな？'],
  98: ['左から光','右から光','門の上を拡大してみよう。中央に立つ神さまの両手には何がある？'],
  99: ['路地に入る','広場をめぐる','足あとを残して歩こう。五つの広場をつなげられるかな？'],
  100: ['平らな広場','少しかたむける','雨つぶが集まる向きを変えて、ため池に水を届けよう。'],
  101: ['通りの家','木を色分け','木のところを黄色にしよう。れんがの家にも木があるかな？'],
  102: ['外から','中をのぞく','お堂と仏塔を比べよう。人が入れる部屋があるのはどちら？'],
  103: ['一つの形','くり返す','青いタイルをならべて、つながって見える形を探そう。'],
  104: ['山の横','町から見る','山の向きを変えて、五つのみねが見える場所を探そう。'],
  105: ['今の姿','昔の姿の予想','丸いおかのまわりに、どんな形のかべがあったのかな？'],
  106: ['石の土台','れんがを積む','二段目のれんがを見よう。下の段とつぎ目はそろっている？'],
  107: ['砂の下','町のあと','砂の下にかくれたかべをたどり、中庭や道を探そう。'],
  108: ['岩の上のかざり','入り口まで','できあがったところと、まだごつごつした岩を比べよう。'],
  109: ['スギを運ぶ','港に帰る','行きと帰りで、船にのせた品物がどう変わった？'],
  110: ['朝の光','夕方の光','岩の中の四本の柱を探そう。天井のどこから光が入る？'],
  111: ['夏の朝','冬至の朝','日の出の向きを変えて、小窓からおくの部屋に光を届けよう。'],
  112: ['せまい門','広い門','上の石の長さは同じだよ。門を広げると両はしはどうなる？'],
  113: ['かべの下','塔の上へ','かべの上に続く道を、となりの塔までたどってみよう。'],
  114: ['左から光','右から光','光の向きを変えて、窓の上の顔や草花のかざりを探そう。'],
  115: ['丘のお城','町へ','赤い塔からのびる道をなぞって、上から形を確かめよう。'],
  116: ['丘の上','外のかべへ','高い建物から庭まで、どこまでお城の中なのかな？'],
  117: ['地面の上','地下の谷','山をすかしてみよう。消えた川はどこを流れている？'],
  118: ['中庭から','上の階へ','白と黒のアーチを目で追おう。上にも同じ形があるかな？'],
  119: ['海から','山を回る','とりでを通るかべを、ふたたび海までたどってみよう。'],
  120: ['川のこちら側','むこう岸へ','町の人たちが力を合わせてかけ直した橋を、ゆっくり渡ろう。'],
  121: ['モスクの塔','家をならべる','塔に近いわと遠いわでは、どちらにたくさん家が入るかな？'],
  122: ['なかまとならぶ','浅い水辺へ','魚のまわりにいるペリカンを、真上から見てみよう。'],
  123: ['木の下','つり橋の上','低いところと高いところで、どんな生き物に会えるかな？'],
  124: ['石を回す','かべを積む','石の平らな面どうしが、どこで支え合っているか見よう。'],
  125: ['海から','陸から','自由を求めてこの山で暮らした人たちのことを考えてみよう。'],
  126: ['たねの表','うら返す','二つの丸いところがどこでつながるか、手と比べて見よう。'],
  127: ['島のそば','海の山へ','サメが近くに来ると光る受信機が、海の中に六つあるよ。'],
  128: ['もとの町','1673年','石の塔を目じるしに、海につき出した新しい町を見つけよう。'],
  129: ['船の上から','石の道へ','船から見えた灯台を目じるしに、曲がり角を進んでみよう。'],
  130: ['正面から光','横から光','上から見た後、下から見よう。マヤ文字があるのはどの面かな？']
};

window.worldModel = function(id,t,h) {
  "use strict";
  const {root,mesh,box,cyl,ball,line,cone,tree,house,rock,sea,land,group,torus} = h;
  const {PI,cos,sin,abs,min,max} = Math, tau = PI*2;
  const gold=0xffbd26, sun=0xffeb68, sky=0x67d8f9, blue=0x298bc4, water=0x2cbac4,
    navy=0x1b4761, ink=0x312d37, pine=0x176454, green=0x3e9962, leaf=0x98c850,
    red=0xd54528, coral=0xfa7452, pink=0xea5190, sand=0xe7b978, rockRed=0xaf5d42,
    bark=0x7d482d, stone=0xa18b72, light=0xf8d79f, white=0xfffaf1, snow=0xe4faff, slate=0x536471;
  const signs=[-1,1], mix=(a,b,f=t)=>a+(b-a)*f;
  const part=(a,b,f=t)=>min(1,max(0,(f-a)/(b-a)));
  const tint=(a,b,f=t)=>new THREE.Color(a).lerp(new THREE.Color(b),f).getHex();
  const each=(n,draw)=>{for(let i=0;i<n;i++) draw(i,i*tau/n)};
  const place=(node,x,y,z,s=1,angle=0)=>{
    node.position.set(x,y,z); node.rotation.y=angle; node.scale.setScalar(s); return node;
  };
  const orb=(x,y,z,r,c)=>ball(x,y,z,r,r,r,c);
  const pad=(x,y,z,r,c)=>cyl(x,y-.09,z,r,r+.04,.18,c,32);
  const hoop=(x,y,z,r,w,c)=>{const m=torus(x,y,z,r,w,c);m.rotation.x=PI/2;return m};
  const glow=(m,c=gold)=>{
    m.material=new THREE.MeshBasicMaterial({color:c});
    return m;
  };
  const faint=(obj,alpha)=>{
    if(alpha>=1) return obj;
    obj.traverse(m=>{
      if(!m.material)return;
      m.material=m.material.clone(); m.material.opacity=alpha;
      m.material.transparent=true; m.material.depthWrite=false;
    });
    return obj;
  };
  // Local coordinates let the visitor turn individual pieces without moving the island.
  const local=(x,y,z,s,angle,build)=>{
    const first=root.children.length;
    build();
    return place(group(...root.children.slice(first)),x,y,z,s,angle);
  };
  const point=(p,f=t)=>{
    const u=min(1,max(0,f))*(p.length-1), i=min(p.length-2,Math.floor(u));
    return p[i].map((v,k)=>mix(v,p[i+1][k],u-i));
  };
  const trace=(p,r,c,f=1)=>{
    const u=f*(p.length-1);
    for(let i=0;i<p.length-1 && i<u;i++)
      line(...p[i],...(i+1>u ? point(p,f) : p[i+1]),r,c);
  };
  const cursor=(p,r=.17,f=t)=>orb(...point(p,f),r,gold);
  const block=(x,y,z,w,height,d,c)=>box(x,y+height/2,z,w,height,d,c);
  const wall=(p,q,high,width,c)=>{
    const [x,y,z]=p, dx=q[0]-x, dy=q[1]-y, dz=q[2]-z;
    const b=box(x+dx/2,y+dy/2+high/2,z+dz/2,Math.hypot(dx,dy,dz)+.04,high,width,c);
    b.rotation.order='YXZ';b.rotation.y=-Math.atan2(dz,dx);b.rotation.z=Math.atan2(dy,Math.hypot(dx,dz));return b;
  };
  const pinewoods=(x,y,z,n,s=1)=>{
    each(n,(i,a)=>tree(x+cos(a)*s*.98,y,z+sin(a)*s*.8,s*(1+(i%3)*.2),i%2?pine:green));
  };
  const palm=(x,y,z,s=1,c=green)=>local(x,y,z,s,0,()=>{
    cyl(0,.58,0,.08,.12,1.16,bark,7);
    each(7,(i,a)=>{
      const l=ball(.32*sin(a),1.12,.32*cos(a),.15,.065,.44,i%2?c:tint(c,leaf,.25));
      l.rotation.order='YXZ';l.rotation.set(.12+.19*(i%2),a,0);
    });
    orb(0,1.18,0,.17,leaf);
  });
  const boat=(x,y,z,s=1,angle=0,c=red,sail=true)=>local(x,y,z,s,angle,()=>{
    cyl(0,.16,0,.62,.4,.36,c,8).scale.z=.52;
    ball(0,.35,0,.61,.065,.32,white);
    if(sail){
      cyl(-.06,.86,0,.027,.027,1.02,bark);
      cone(.15,.89,0,.33,.83,white,3).scale.z=.27;
      box(.065,1.35,0,.29,.14,.05,gold);
    }
  });
  const tower=(x,y,z,s=1,c=sand,roof=red)=>local(x,y,z,s,0,()=>{
    cyl(0,.84,0,.44,.52,1.7,c,10);
    cyl(0,1.68,0,.55,.55,.18,light,10);
    box(0,1.24,.435,.14,.35,.045,navy);
    if(roof) cone(0,2.15,0,.66,.89,roof,10);
    else each(8,(i,a)=>box(.47*cos(a),1.84,.47*sin(a),.18,.23,.18,c).rotation.y=-a);
  });
  const person=(x,y,z,s=1,c=red)=>local(x,y,z,s,0,()=>{
    for(const j of signs) line(.1*j,.02,.08*j,.085*j,.36,0,.071,navy);
    cyl(0,.46,0,.14,.2,.35,c,8);orb(0,.78,0,.19,light);
    cyl(0,.92,0,.22,.27,.09,gold);
  });
  const flag=(x,y,z,c=red,s=1)=>{
    cyl(x,y+.5*s,z,.028*s,.028*s,s,white);
    box(x+.25*s,y+.83*s,z,.5*s,.29*s,.06*s,c);
  };
  const elephant=(x,y,z,s=1)=>local(x,y,z,s,0,()=>{
    ball(0,.7,0,.63,.57,.83,slate);orb(0,.92,.6,.5,slate);
    for(const j of signs){
      ball(.5*j,.91,.57,.39,.43,.13,0x928498);
      orb(.2*j,1.02,1.02,.05,ink);
      for(const k of signs)cyl(j*.31,.28,k*.43,.16,.16,.56,slate,8);
    }
    trace([[0,.85,1],[0,.31,1.15],[0,.36,1.5]],.11,slate);
  });
  const arch=(x,y,z,r,w,d,c)=>{
    const a=mesh(x,y,z,'Torus',[r,w,6,18,PI],c);
    a.scale.z=d/(2*w); return a;
  };
  // Raking light brings the depth of carved stone and lettering into view.
  const lamp=(x,y,z,color=0xffde8c,brightness=22)=>{
    const l=new THREE.PointLight(color,brightness,12,1.6);l.position.set(x,y,z);root.add(l);
    // A soft local tint also shows the light position in the CPU renderer.
    const nearby=new THREE.Vector3(x,y,z);
    const shades=new Map();
    root.traverse(o=>{
      if(!o.isMesh || o.material.transparent || o.material.isMeshBasicMaterial)return;
      const fade=Math.round(max(0,1-o.getWorldPosition(new THREE.Vector3()).distanceTo(nearby)/4.12)*6);
      if(!fade)return;
      const key=o.material.uuid+'/'+fade;
      if(!shades.has(key)){
        const mat=o.material.clone();
        mat.color.lerp(new THREE.Color(color),fade/14);
        shades.set(key,mat);
      }
      o.material=shades.get(key);
    });
    glow(orb(x,y,z,.24,color),color);
  };
  switch(id){
  case 44: { // Ayutthaya
    sea(); pad(0,.1,0,4.04,leaf);
    box(.06,.11,0,.92,.055,8.21,blue);
    box(-.35,.115,-1.3,6.98,.05,.88,blue);
    each(3,i=>{
      const x=-3+i*.95;
      cyl(x,.45,.53,.34,.45,.72,white);cone(x,1.44,.53,.49,1.5,sand);
      house(1.45,-.01,-.18+i*.96,.94,i%2?red:gold);
      box(.82,.21,-.14+i*.96,.68,.2,.59,bark);
    });
    palm(2.82,.1,.1,1.15);palm(-1.6,.1,2);
    const [x,y,z]=point([[0,.16,4.45],[0,.16,1],[0,.16,-1.3],[2.5,.16,-1.3]]);
    boat(x,y,z,1.25,PI/2*(1-part(.55,.72)),bark,false);
    for(const j of signs)ball(x+.11*j,.67,z,.17,.23,.22,light);
    break;
  }
  case 45: { // Sigiriya
    land();cyl(0,1.96,-1.49,2.24,3.06,3.94,rockRed,11).scale.z=.68;
    pad(0,3.97,-1.49,1.67,green);house(.35,3.97,-1.5,1.06);
    each(15,i=>block(0,0,3.66-i*.29,1.48,.19*(i+1),.34,i%2?light:sand));
    for(const j of signs){
      ball(1.52*j,.78,1.34,.81,.86,.99,rockRed);
      each(4,i=>ball(j*(1+i*.36),.38,2.14,.225,.4,.42,sand));
      const face=group(ball(1.12*j,2.36,1,.58,1.39,.66,sand),
        orb(.74*j,3.91,.88,.39,rockRed),orb(.42*j,3.32,1.66,.12,ink),
        cone(.68*j,2.41,1.48,.15,.56,white).rotateX(PI));
      faint(face,.03+t*.96);
    }
    faint(group(ball(0,3.28,1,1.42,.78,.68,sand),ball(0,2.99,1.63,.71,.32,.23,light),
      ball(0,3.13,1.84,.29,.14,.14,bark)),.03+t*.96);
    person(0,.23+2.49*t,3.63-t*3.81,.77); break;
  }
  case 46: {
    land(-.2,sky);
    for(const j of signs){
      const x=2.13*j,r=j===1?1.1:.54,sink=t*(j===1?.39:1.24);
      block(x,-.2,-.57,4.1,1.6,3.9,snow);
      block(x,-.2,1.4,4.1,1.6-sink,.24,0xb6e1f6);
      for(const k of signs)block(x+(2.07+r)*.5*k,-.2,1.92,2.07-r,1.6,1.13,snow);
      // Both weights descend by the same approach distance before the surface yields.
      const y=1.75-sink-.33*t;
      cyl(x,y+.82,1.54,.55,r,1.38,stone,12);
      ball(x,y+.23,1.54,r,.26,.7,white);
      each(4,i=>orb(x+r*(i-1.5)*.46,y+.23,2.12,r*.23,bark));
      each(5,(i,a)=>orb(x+.39*sin(a),y+1.27,1.54+.45*cos(a),.19,ink));
      box(x,1.4-sink,2.51,r*2,.08,.09,red);
      box(x,1.4,2.61,3.54,.05,.04,blue);
    }
    break;
  }
  case 47: {
    land();pinewoods(-1.82,2.25,-2.92,4,.86);
    each(5,i=>{
      const y=2.5-i*.5,z=-2.76+1.29*i,f=part(i*.16,i*.16+.35);
      block(0,0,z,6.7+i*.39,y,1.31,0x8abc44);
      block(0,y,z,6+i*.42,.03+.11*f,1.17,tint(0xa58158,water,f));
      each(11,k=>block((k-5)*(.61+i*.032),y-.065,z+.57,.6+i*.032,.45,.23,k%2?stone:bark));
      const x=i%2?2.35:-2.35;
      if(i<4&&f>.3) line(x,y+.16,z+.49,x,y-.38,z+.9,.118,sky);
      each(6,k=>cone((k-2.5)*.67,y+.21,z,.09,.24,leaf,5));
    });break;
  }
  case 48: {
    land();
    pad(0,.46,0,3.26,rockRed);
    for(const j of signs)block(1.53,.56,j*.63,3.18,.26,.19,sand);
    const shell=group(cyl(0,1.49,0,3,3,3,sand,40),cyl(0,3,0,3.1,3.1,.24,water,40),
      ball(0,3,0,2.4,1.08,2.4,blue));
    each(14,(i,a)=>shell.add(box(2.97*sin(a),2,2.97*cos(a),.31,.9,.12,navy).rotateY(a)));
    faint(shell,1-t*.94);
    for(const j of signs)mesh(0,.69,.47*j,'Torus',[2.95,.19,7,34,PI/2],rockRed);
    each(19,i=>{
      const a=i*PI/36,x=2.95*cos(a),y=.69+2.95*sin(a);
      line(x,y,-.45,x,y,.45,i%3?.032:.074,i%3?white:gold);
    });
    const a=.2+1.23*t;
    line(0,.69,0,4.37*cos(a),.69+4.37*sin(a),0,.05,gold);
    glow(orb(4.37*cos(a),.69+4.37*sin(a),0,.26,sun),sun);break;
  }
  case 49: {
    land(0,stone);
    cyl(-1,1.13,-1.84,1.48,2.88,2.26,rockRed,13);
    hoop(-1,2.26,-1.84,1.22,.29,red);
    pad(-1,2.28,-1.84,1.16,bark);
    [[-2.44,.86,1.32],[.54,2.43,1.51],[2.32,-.58,1.18]].forEach(([x,z,r],i)=>{
      cyl(x,.24,z,r,r+.46,.48,stone,13);
      hoop(x,.5,z,r,.17,slate);
      pad(x,.495+.16*t,z,r*(.06+.93*t),[0x119887,0x4edbc0,0x54b689][i]);
    });
    each(7,i=>rock(3.4-i*.88,.34,-2.32+.23*sin(i),.42+i%3*.12,slate));break;
  }
  case 50: {
    sea(-.23,blue);
    each(8,i=>{const x=-4+i*1.1;cyl(x,.48,-2.28+sin(i),.83,.51,1.38,pine,9);ball(x,1.1,-2.28+sin(i),.84,.56,.8,green)});
    const u=sin(t*PI),x=(u-.5)*3.9;
    glow(orb(4-8*t,3.49+u*1.37,-1.51,.56,sun),sun);
    each(7,(i,a)=>{
      const k=i===0?1.16:.65;
      local(x+(i===0?0:2.09*cos(a)),1.34+sin(a+7*t)*.37,i===0?2.17:.8+sin(a),k,0,()=>{
        faint(ball(0,.53,0,.75,.55,.75,gold),.72);
        each(5,(j,b)=>{
          const X=.39*sin(b),Z=.39*cos(b);
          orb(X,.59,Z,.11,green);
          line(X,.3,Z,X+.11*cos(j+t*8),-.49,Z,.09,light);
        });
      });
    });break;
  }
  case 51: {
    land();each(13,(i,a)=>{
      if(i===1)return;
      const x=3.35*sin(a),z=3.35*cos(a),height=i<2?2.19:1.65+i%3*.27;
      block(x,0,z,.91,height,.71,i%2?stone:slate).rotation.y=a;
      if(i>=3&&i<=9)box(3.28*sin(a+.24),2.46,3.28*cos(a+.24),1.82,.54,.76,stone).rotation.y=a+.24;
    });
    block(1.72,0,3.35,.95,2.19,.71,stone);
    for(const x of [0,1.72])cyl(x,2.29,3.35,.17,.2,.29,light);
    const cap=local(.86,2.55+1.68*(1-part(.43,1)),3.35,1,0,()=>{
      box(0,0,0,2.7,.69,.85,0xc29565);
      for(const j of signs)orb(.86*j,-.347,0,.235,.023,.227,ink);
    });
    cap.rotation.x=PI*(1-part(0,.5));break;
  }
  case 52: {
    land(0,sand);
    each(3,i=>block(0,i*.17,0,8.2-.48*i,.17,4-.41*i,white));
    each(6,i=>{
      const x=-3.2+i*1.28;
      cyl(x,2.02,0,.378,.397,3.08,light,18);
      ball(x,1.87,0,.469,1.5,.469,light);
      block(x,3.55,0,.97,.28,.98,white);
      block(x,.48,0,.95,.25,.95,white);
    });
    block(0,3.83,0,7.75,.43,1.55,white);
    const x=-1.33+.19*t;
    block(x,.73,.07,.09,2.87,.18,red);
    each(12,i=>box(x-.06,.76+i*.25,.17,.15,.027,.04,white));break;
  }
  case 53: {
    land(0,light);
    for(const j of [0,PI/2])box(0,.02,0,10,.04,.33,water).rotation.y=j;
    each(12,(i,a)=>local(1.36*sin(a),0,1.36*cos(a),1,a,()=>{
      block(0,0,0,.53,.81,.58,stone);
      ball(0,.91,.11,.41,.36,.69,white);orb(0,1.01,.7,.37,sand);
      for(const j of signs)orb(j*.16,1.1,.99,.046,ink);
      const p=[[0,.91,.98],[0,1,1.33],[0,.79,1.66],[0,.06,2.05]];
      trace(p,.054,blue,t);
    }));
    cyl(0,1.51,0,1.94,1.35,.59,white,12);cyl(0,1.82,0,1.8,1.8,.08,water,12);
    orb(0,1.89,0,.28,sky);break;
  }
  case 54: {
    land(0,stone);
    block(0,0,-1.03,5,2.24,3.09,slate);
    each(5,i=>{const x=i-2;box(x,1.21,.54,.54,1.4,.09,sky);arch(x,1.92,.54,.32,.08,.12,light)});
    for(const j of signs){
      const x=1.89*j,rise=j===-1?.0011+.86*t:0;
      block(x,0,.66,1.45,2.85,1.44,stone);
      each(4,i=>box(x+(i-1.5)*.29,1.77,1.39,.17,1.5,.11,navy));
      cone(x,3.72+rise/2,.66,1.01,1.82+rise,slate,8);
      for(const k of signs) cone(x+.62*k,3.02,1.17,.18,.87,slate,6);
      orb(x,4.63+rise,.66,.114,gold);
    }
    line(-3.2,4.63,.71,3.2,4.63,.71,.035,coral);
    if(t>.05)line(-1.89,4.63,.71,-1.89,4.63+.86*t,.71,.048,gold);break;
  }
  case 55: {
    sea();block(-.5,0,-.77,4.96,.85,3.38,sand);
    block(-.73,.85,-1.07,2.88,2.85,2.45,light);
    each(5,i=>block(-2.04+i*.64,3.65,-1.07,.44,.39,2.46,white));
    each(4,i=>box(-1.7+i*.66,2.61,.19,.32,.73,.09,navy));
    for(const j of signs){
      tower(-.5+2.28*j,.74,.75,.66,light,null);
      tower(-.73+1.39*j,3.23,.17,.57,light,null);
    }
    const x=1.78,z=1.28;
    ball(x,.86,z,.31,.27,.38,stone);
    for(const j of signs){orb(x+.25*j,1.07,z,.115,slate);orb(x+.158*j,.95,z+.24,.05,ink)}
    cone(x,1,z+.29,.12,.45,white).rotation.x=.39;
    boat(-3.36+4.94*t,0,3.31-.93*t,1.4,0,red,false);break;
  }
  case 56: {
    sea();
    // The 16 scaled spans share the same deck and progressively vary in width.
    const widths=Array.from({length:16},(_,i)=>.47+.164*sin(i*PI/15));
    let x=-widths.reduce((a,b)=>a+b)/2;
    widths.forEach(w=>{
      block(x,0,0,.11,.85,.85,stone);
      arch(x+w/2,.83,0,w/2,.056,.85,sand);
      x+=w;
    });
    block(x,0,0,.11,.85,.85,stone);
    block(0,1.11,0,x*2+.21,.24,.92,stone);
    for(const j of signs)tower(j*x,1.32,0,.83,stone,slate);
    boat(.31,.02,4.12-8.24*t,.75,PI/2,red,false);break;
  }
  case 57: {
    land(0,0xdbad75);
    for(const j of signs){
      block(j*3.59,0,-.16,.28,3.69,5.22,sand);
      each(3,i=>{
        const z=1.58-i*1.75,x=j*3.38;
        box(x,1.96,z,.13,2.78,1.38,gold);
        box(x-j*.08,1.96,z,.06,2.56,1.22,j===-1?sky:snow);
        if(j===1)box(x-.15,1.96+1.27*t,z,.1,max(.05,2.56*(1-t)),1.35,red);
        else box(x+.13,1.93,z,.09,2.68,.072,white);
      });
    }
    block(0,0,-2.8,7,3.6,.17,light);
    torus(0,2.4,-2.61,.68,.128,gold);
    each(3,i=>{
      const z=1.5-i*1.68;
      trace([[-3.25,3,z],[3.2,1.45,z]],.045,sun);
      trace([[3.2,1.45,z],[-2.5,.09,z]],.065,sun,t);
      ball(3.2-5.7*t,.04,z,.9,.02,.5,tint(sand,sun));
    });break;
  }
  case 58: {
    sea(-.22,blue);
    for(const j of signs){
      const x=j*(1.82+1.42*t);
      block(x,0,0,3.42,1.35,5.57,slate);block(x,1.35,0,3.42,.22,5.6,leaf);
      each(8,i=>rock(x-1.59*j,.92,-2.28+.66*i,.48,stone).scale.y=1.37);
      flag(x-.63*j,1.58,0,j>0?red:gold,1.56);pinewoods(x+.35*j,1.55,-1.19,3,.59);
    }
    break;
  }
  case 59: {
    land(0,pine);
    block(0,0,-1.48,8,.93,2.68,green);
    block(.05,0,1.49,7.65,1-.91*t,3.15,water);
    for(const j of signs){
      const x=j*1.96;
      cyl(x,2,-1,.58,1.04,2.35,bark,9);
      cone(x,3.33,-1,.78,.75,slate,9);
      block(x,.9,-.09,.5,.91,.23,navy);
      each(4,(i,a)=>{
        const b=a+t*PI*3+.34;
        const c=cos(b),s=sin(b);
        line(x,2.74,.11,x+1.94*c,2.74+1.94*s,.11,.05,bark);
        box(x+1.22*c,2.74+1.22*s,.11,1.51,.3,.09,white).rotation.z=b;
      });orb(x,2.74,.2,.18,red);
    }
    each(5,i=>tree(i-2,1,-2.41,.98));break;
  }
  case 60: {
    land(0,sand);
    for(const j of signs){
      const x=j*2.15, height=3.34-(j<0?.38:2.89)*t;
      cyl(x,height/2,0,1.53-t*.84,1.86-t*.38,height,0xe0995f,9);
      cyl(x,height*.18,0,1.43-t*.6,1.96-t*.29,height*.36,rockRed,9);
      if(j===-1)rock(x,height,0,1.67,bark).scale.y=.45;
      each(10,i=>line(x+cos(i*2.2)*1.6,4.74-(t*8+i*.31)%3.1,1.1*sin(i),
        x+cos(i*2.2)*1.6,5.04-(t*8+i*.31)%3.1,1.1*sin(i),.033,sky));
    }
    break;
  }
  case 61: {
    land(0,sand);block(0,0,0,6.36,1,3.81,rockRed);
    for(const j of signs)tower(j*3.14,.1,1.91,1.03,rockRed,null);
    each(4,i=>each(5,k=>{
      const x=(k-2)*1.24,z=1.69-i*1.14,y=1+.57*i+.28*sin(k*2);
      block(x,.74,z,1.2,y,1.1,0xc57948);
      box(x,y+1,z,1.19,.14,1.08,tint(rockRed,[green,light,blue,red,gold][(k+2*i)%5]));
      box(x,y+.64,z+.556,.22,.33,.04,bark);
    }));
    palm(-3.94,.02,-.88,1.44);palm(3.62,.03,-1.81,1);break;
  }
  case 62: {
    land(0,0xbf7147);
    // The roof stays level as the surrounding rock is cut away.
    for(const j of signs)block(j*3.42,0,0,1.12,3.23,5.64,rockRed);
    block(0,0,-3.05,5.86,3.23,.79,rockRed);
    if(t<1)block(0,0,.1,5.76,3.16*(1-t),5.61,0xbb7550);
    for(const j of [0,1]){
      block(0,0,0,j?1.5:4.06,3.1,j?4.06:1.5,0xd87c51);
      box(0,3.13,0,j?.25:3.28,.06,j?3.28:.25,sand);
      box(0,2.79,0,j?1.58:4.14,.21,j?4.14:1.58,bark);
    }
    each(3,i=>{for(const x of [-1.56,0,1.56])box(x,.55+.84*i,x?.76:2.04,.26,.46,.05,ink)});
    person(1.26,3.16*(1-t),1.96,.66);break;
  }
  case 63: {
    sea();block(1.31,0,0,5.55,.28,7.11,sand);
    each(3,i=>{const x=1.28+i*.81,z=-1.76+i*.56;cone(x,1.2,z,1.46,2.15,0xee9d41,9)});
    const p=[[3.97,.34,2.25],[1.81,.34,1.78],[.22,.34,2.55],[-1.45,.36,1.95],
      [-2.91,.21,1.45],[-3.38,.21,-1.37],[-2.32,.22,-2.14],[-1,.34,-2.27],[1.28,2.39,-1.76]];
    trace(p.slice(0,4),.21,blue);trace(p,.054,red,t);cursor(p,.29);
    each(3,i=>{const z=-1.4+i*.73;line(-4.03,.03,z,-3.71,.03,z+.01,.05,snow)});
    break;
  }
  case 64: {
    land(0,0xdebb59);
    each(4,i=>cone(-3+i*1.45,1,-2.55,1.21,2+.47*sin(i),stone,7));
    for(const j of signs)ball(j*.85,3.57,-2.28,1.46,.41,.63,tint(slate,white));
    if(t<.6)each(15,i=>{
      const y=3.22-(t*9+i*.39)%1.91;
      line(-1.95+i*.24,y,-1.84,-1.95+i*.24,y-.25,-1.84,.036,blue);
    });
    const p=[[0,1.62,-2.18],[-.13,.15,-1.43],[-1.18,.15,-.59],[.79,.15,.37],[0,.15,1.29]];
    trace(p,.2,water,part(0,.67));const flood=part(.56,1);
    each(5,(i,a)=>ball(sin(a)*flood,.05,1.2+cos(a)*flood,1.7*flood+.02,.13,.02+flood,water));
    elephant(4.22-2*t,.02,-.15,.96);elephant(-3.94+t,.02,1.55,.76);palm(-3.88,0,-.72,1.08);
    break;
  }
  case 65: {
    land();
    for(const j of signs){
      const x=2.47*j;
      cyl(x,.72,0,.11,.12,1.58,pine);
      ball(x+.39,.87,0,.61,.16,.28,leaf).rotation.z=.43;
      each(15,(i,a)=>{
        const m=ball(x+.84*sin(a),1.66,.84*cos(a),.22,.76,.16,i%2?coral:pink);
        m.rotation.order='YXZ';m.rotation.set(.55,a,0);
        orb(x+.53*sin(a),1.91,.53*cos(a),.15,light);
      });
      orb(x,1.73,0,.59,gold);
    }
    const x=-2.47+4.94*t,y=2.5+1.54*sin(PI*t);
    ball(x-.65,y+.27,0,.71,.42,.44,green).rotation.z=-.49;
    ball(x-.97,y+.43,.28,.64,.28,.22,navy).rotation.z=-.4;
    orb(x,y,0,.41,pine); orb(x+.16,y+.09,.33,.076,ink);
    line(x+.16,y-.16,0,x+.31,y-.55,0,.06,ink);
    if(t>.06)each(5,i=>orb(x+i*.09-.27,y-.29,.18,.074,gold));
    break;
  }
  case 66: {
    sea(0,tint(0x25528b,0x4ddac8));
    each(5,i=>{
      const x=-3.69+i*1.85,z=i%2?-2.58:-1.77,y=2.97+i%3*.55;
      cone(x,y/2,z,1.69,y,slate,7);cone(x,y*.85,z,.545,y*.32,snow,7);
    });
    line(.1,2.01,-1.86,.01,.16,.13,.56,sky);
    each(4,i=>tree(-3.91+i*.41,-.06,-.29+i*.54,1.47-i*.13,pine));
    each(56,i=>{
      const r=.36+t*(i%9)*.46;
      orb(r*cos(i*2),.043,.15+abs(sin(i)*r),.03+.048*t,tint(blue,snow));
    });break;
  }
  case 67: {
    const {face,box:stoneBlock,facade,finish}=ExhibitMesh(root);
    const tones=[0x947157,0x866248,0xc3996e,0xb28c65,0x996d49,0xb08b68,0xad8265,0x826248];
    let seed=322;
    const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
    const brick=()=>tones[Math.floor(rand()*tones.length)];
    const height=3.53,run=3.31,foot=4.65;
    const rail=(u,y=0)=>[height*u+y,foot-run*u];
    cyl(0,-.14,0,5.91,5.86,.26,0x766431,96);
    // Nine terraces of sloping ashlar, each with a projecting stone lip.
    for(let i=0;i<9;i++){
      const w=8-i*.649,y=i*height/9;
      stoneBlock(0,y+.15,0,w,.33,w,0x5c4439,.12);
      stoneBlock(0,y+.332,0,w-.16,.126,w-.16,0xaf885f);
      for(let side=0;side<4;side++){
        const p=facade(0,0,side);
        for(let j=0;j<3;j++){
          let u=-w/2;
          const width=w/2,a=j===2?.277:j*.14,b=j===2?.377:a+.132;
          const near=j===2?width-.068:width+.008-j*.05,far=j===2?near:near-.05;
          while(u<width-.03){
            const end=min(width,u+.17+rand()*.37);
            const l=u*near/width,r=(end-.012)*near/width;
            if(Math.abs(u)>.55)face(brick(),p(l,y+a,near),p(r,y+a,near),p(r*far/near,y+b,far),p(l*far/near,y+b,far));
            u=end;
          }
        }
      }
    }
    // Four flights of 91 steps. One side of the northern balustrade
    // illustrates the seven patches of light near the equinox.
    for(let side=0;side<4;side++){
      const p=facade(0,0,side);
      for(let j=0;j<91;j++){
        const [y,z]=rail(j/91),[Y,Z]=rail((j+1)/91);
        face(j%3?0x8c684e:0x9f7a57,p(-.65,y,z),p(.65,y,z),p(.65,Y,z),p(-.65,Y,z));
        face(0xd8af80,p(-.65,Y,z),p(.65,Y,z),p(.65,Y,Z),p(-.65,Y,Z));
      }
      for(const s of signs){
        const at=(u,x,y)=>p(x*s,...rail(u,y));
        for(let j=0;j<19;j++){
          const a=j/19,b=(j+1)/19;
          face(brick(),at(a,.64,.19),at(a,.89,.19),at(b,.89,.19),at(b,.64,.19));
          for(const x of [.64,.89])face(side===0&&x===.89&&s===-1?0x664333:brick(),at(a,x,-.43),at(a,x,.19),at(b,x,.19),at(b,x,-.43));
        }
        face(0xa57854,at(0,.64,0),at(0,.89,0),at(0,.89,.19),at(0,.64,.19));
      }
    }
    stoneBlock(0,height+.43,0,2.05,.86,2.05,0xb49273,.032);
    for(const [a,r,h] of [[.03,2.74,.099],[.14,2.12,.066],[.81,2.17,.071],[.90,2.25,.10],[.99,2.14,.084],[1.04,2.2,.057]])stoneBlock(0,height+a,0,r,h,r,brick());
    for(let side=0;side<4;side++){
      const p=facade(0,0,side);
      for(let j=0;j<5;j++)for(let i=0;i<10;i++){
        const u=-1+i*.2,y=height+.18+j*.115;
        face(brick(),p(u,y,1.027),p(u+.196,y,1.027),p(u+.196,y+.109,1.027),p(u,y+.109,1.027));
      }
      const w=side===0?.51:.22;
      face(0x2a1f1a,p(-w,height+.075,1.04),p(w,height+.075,1.04),p(w,height+.713,1.04),p(-w,height+.713,1.04));
      for(let j=-6;j<=6;j++)face(0x866045,p(j*.155-.044,height+.848,1.13),p(j*.155+.044,height+.848,1.13),p(j*.155+.044,height+.93,1.13),p(j*.155-.044,height+.93,1.13));
    }
    for(const x of [-.2,.2])cyl(x,height+.4,1.085,.055,.068,.64,0xb8a080,10);
    for(const s of signs){
      const x=.765*s;
      stoneBlock(x,.168,4.77,.45,.34,.74,0xbd9167,.067);
      stoneBlock(x,.095,5.15,.42,.136,.37,0xa87f59,.029);
      stoneBlock(x,.253,5.11,.45,.112,.49,0xc29970,.021);
      for(const k of signs){
        ball(x+.186*k,.31,4.90,.067,.078,.078,0x50392c);
        stoneBlock(x+.12*k,.163,5.28,.055,.092,.05,0xf4cc88);
        ball(x+.086*k,.30,5.29,.036,.031,.049,0x5b4638);
      }
    }
    for(let i=0;i<220;i++){
      const a=rand()*tau,r=4.48+1.27*rand(),x=r*cos(a),z=r*sin(a);
      if(abs(x)<1.07||abs(z)<1.07)continue;
      face(i%3===0?0x88733c:0x5d5029,[x,.006,z],[x+.1,.006,z+.12],[x+.22,.006,z-.02]);
    }
    finish();
    const geometry=new THREE.BufferGeometry();
    const patch=new THREE.BufferAttribute(new Float32Array(7*3*3),3);
    geometry.setAttribute('position',patch);
    const serpent=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));
    root.add(serpent);
    // Updating only these vertices lets the player move the sun without
    // rebuilding the masonry and all 364 steps at each animation frame.
    root.userData.updateExhibit=time=>{
      const brightness=part(.68,.875,time)*min(1,(1-time)*12);
      serpent.visible=brightness>0;
      for(let j=0;j<7;j++){
        const v=min(1,max(0,brightness*1.6-(6-j)*.10));
        const a=.05+j*.126,b=a+.126;
        patch.setXYZ(j*3,-.897,...rail(a,.185));
        patch.setXYZ(j*3+1,-.897,...rail(b,.185));
        patch.setXYZ(j*3+2,-.897,...rail(a+.065,.185-.57*v));
      }
      patch.needsUpdate=true;
      serpent.material.color.setHex(tint(0xa57036,0xffdd75,brightness));
    };
    root.userData.updateExhibit(t);
    break;
  }
  case 68: {
    sea();pad(0,.06,-1.32,4.15,sand);pad(0,.13,-1.69,4.08,green);
    rock(-1.9,1.21,-.87,1.59,pine).scale.y=1.38;
    rock(2.2,.78,-1.82,1.05,slate).scale.y=1.88;
    const x=-1.9;block(x,2.54,-.87,.84,.52,.77,stone);
    cyl(x,3.79,-.87,.18,.43,1.55,white,10);box(x,4.36,-.87,2.46,.24,.38,white);orb(x,4.7,-.87,.25,white);
    each(23,i=>{
      const a=i*.117+.22,r=3.47-i%2*.47;
      block(r*cos(a),.14,r*sin(a)-1.69,.4,.28+(i%5)*.14,.44,i%3?white:light);
    });
    boat(.18,0,3.44,.92);root.rotation.y=mix(2.11,-.28);break;
  }
  case 69: {
    land();rock(-1.78,1,-.31,2.26,stone).scale.y=.85;
    const statue=(x,y,z,angle)=>local(x,y,z,1,0,()=>{
      cyl(0,.87,0,.48,.92,1.76,slate,8);box(0,2.46,0,1.07,1.95,1.09,stone);
      box(0,2.96,.56,1.29,.27,.32,slate);box(0,2.58,.69,.33,.73,.38,stone);
      box(0,1.98,.58,.68,.11,.21,bark);
      for(const j of signs)box(.58*j,2.45,0,.23,.87,.34,stone);
    }).rotateX(angle);
    statue(-1.94,1.01,1.89,-1.14);
    faint(statue(2.28,0,.22,0),.13+.87*t);break;
  }
  case 70: {
    sea(-.82,navy);
    // A half-ring of limestone leaves a permanent viewing section facing the camera.
    const height=2.22;
    each(18,i=>{
      const a=PI+(i+.5)*PI/18;
      const b=box(3.38*cos(a),height/2-.82,3.38*sin(a),2.71,height,.82,light);
      b.rotation.y=-a;
      box(b.position.x,1.5,b.position.z,2.71,.24,.86,green).rotation.y=-a;
    });
    faint(cyl(0,.35-1.06*t,0,4.97,4.97,2.35-2.12*t,water,48),.52);
    cyl(0,.42-1.06*t,0,1.96,1.96,2.36-2.12*t,0x074593,32);
    each(10,(i,a)=>cone(1.77*sin(a),-.54,1.77*cos(a),.19,.65,white,6));
    break;
  }
  case 71: {
    land();const fold=part(.48,1),R=2.82-2.09*fold;
    trace([[-5,.05,-.28],[-3,.05,-2.1],[-.73,.05,-3.78],[2.63,.05,-3.99]],.35,blue);
    each(24,(i,a)=>{
      for(const j of signs)line(R*sin(a),0,R*cos(a),R*sin(a+j*.6),2.07,R*cos(a+j*.6),.047,bark);
      line(R*sin(a),2.07,R*cos(a),.41*sin(a),3.35,.41*cos(a),.044,rockRed);
    });
    hoop(0,3.35,0,.42,.09,red);
    const felt=group(cyl(0,1.03,0,2.91,2.91,2.06,white,32),cyl(0,2.73,0,.48,3.01,1.36,white,32),
      box(0,.88,2.92,1.15,1.77,.08,red),hoop(0,1.93,0,2.92,.089,blue),hoop(0,.28,0,2.92,.08,red));
    if(t>0)faint(felt,1-part(0,.45));
    if(t>.59) {
      const r=part(.59,1);
      for(const j of signs)line(1.45,.26,j,1.45+2.42*r,.26,j,.24,white);
    }
    break;
  }
  case 72: {
    land();each(5,i=>{
      const x=-3.61+i*1.76,y=.64+i*.63;
      cyl(x,y*.5,0,1.12,1.34,y,i<3?green:slate,8);
      if(i<4) pinewoods(x,y,0,4,1.46-.33*i);
      else {
        rock(x-.37,y+.08,-.49,.53,stone);rock(x+.27,y+.21,.03,.56,slate);
        const f=.4+part(.73,1)*.7;
        each(5,(j,a)=>ball(x+.27*cos(a)*f,y+.62+.27*sin(a)*f,.48,.14*f,.17*f,.11,pink));
        orb(x,y+.62,.52,.14*f,gold);
      }
    });
    person(-3.61+7.18*t,.62+2.52*t,1.41,.8);break;
  }
  case 73: {
    land();cyl(0,2,0,.96,1.22,4.07,bark,18);
    each(5,(i,a)=>ball(cos(a),4.08,sin(a),1.46,.68,1.34,i%2?green:pine));
    const p=Array.from({length:23},(_,i)=>{const a=-1.94+i*.097;return [1.16*sin(a),3.38-.078*i,1.16*cos(a)]});
    trace(p,.084,light);trace(p,.046,white,part(0,.37));
    const x=p.at(-1)[0];
    line(x,1.67,1.14,x,1.51,1.69,.049,slate);
    cyl(x,.82,1.79,.59,.41,.74,slate,16);
    cyl(x,1.2,1.79,.51,.51,.04,tint(ink,white,part(.28,1)));
    if(t>.27)ball(x,1.19,1.79,.51,.123*part(.27,1),.51,white);
    hoop(x,1.2,1.79,.58,.048,stone);
    if(t>.3)ball(x,1.54-(t*3%1)*.3,1.72,.06,.086,.06,white);
    pinewoods(-2.64,0,-1.37,4,1.2);break;
  }
  case 74: {
    land(-.44,bark);
    for(const j of signs){
      const x=2*j;
      cyl(x,1.39,-1.22,.25,.39,3.57,bark,8);
      each(6,(i,a)=>{
        ball(x+cos(a)*.93,3.05+sin(i)*.34,-1.22+sin(a)*.88,1.08,.94,1.05,i%2?pine:green);
        line(x,1.05,-1.22,x+1.21*cos(a),-.41,-1.22+1.21*sin(a),.14,bark);
      });
      each(4,i=>{
        const q=x+(i-2)*.63;
        line(x,-.38,-1.22,q,-.38,3.25,.095,sand);
        each(4,k=>cyl(q,.02,k*.84+.45,.039,.108,.63+.31*sin(i+k),light,7));
      });
    }
    if(t<1)faint(sea(1.07-1.44*t),1-part(.65,1));break;
  }
  case 75: {
    land(0,sand);
    each(4,i=>{const z=-2.47+i*1.65;house(-2.31,.54,z,1.52,rockRed);house(2.31,.54,z,1.5,bark)});
    for(const j of signs){
      block(j*2.09,0,0,3.09,.64,7.02,stone);
      each(13,i=>block(.54*j,.64,i*.56-3.36,.21,.33,.53,rockRed));
    }
    block(0,.03,0,.96,.31,7.39,water);
    each(13,i=>{
      const u=part(i*.062,i*.062+.24);
      box(u*.91,1.05+u*.58,3.36-i*.56,1.47,.19,.539,i%2?sand:light).rotation.z=-u*1.31;
    });
    cursor([[0,.41,-3.4],[0,.41,3.41]],.18);break;
  }
  case 76: {
    land(0,sand);
    block(0,0,-.66,8.81,3.92,.92,stone);
    each(15,i=>{const x=-4.1+i*.58;box(x,3.61,-.1,.34,.33,.22,light).rotation.z=PI/4});
    for(const y of [.43,3.21])box(0,y,-.09,8.91,.11,.22,light);
    for(const x of [-3.68,-2.53,3.58]){
      block(x,.51,0,.42,1.29,.33,sand);
      orb(x,2.1,.01,.36,light);cyl(x,2.46,0,x===3.58?.04:.36,.34,.39,bark,7);
      for(const j of signs)line(x,1.71,.19,x+.44*j,1.14,.24,.123,light);
    }
    ball(.31,1.61,.11,1.31,.48,.29,light);
    for(const j of signs){
      ball(.39+j*.64,1.99,.09,.44,.49,.27,light);
      for(const k of signs)line(.29+j*.84,1.51,.13,.29+j*.84+k*.23,.58,.14,.1,light);
    }
    trace([[-.62,1.62,.16],[-1.12,1.85,.16],[-1.33,2.59,.16]],.19,light);
    ball(-1.53,2.62,.19,.38,.22,.21,light);orb(-1.5,2.71,.39,.052,ink);
    lamp(-4.42+t*8.84,2.55,1.21);break;
  }
  case 77: {
    land();const y=.08;
    for(const j of signs){
      const p=[[3.84*j,y,-2.94],[2.46*j,y,-2.26],[1.74*j,y,-.84],[0,y,.49],[.41,y,2.25],[-.87,y,4.87]];
      trace(p,.41,blue);trace(p.map(([x,Y,z])=>[x,Y+.35,z]),.1,j<0?gold:coral,part(0,.82));
    }
    each(7,i=>house(-1.44-i%3*.91,0,.27+Math.floor(i/3)*.96,.85));
    rock(2.87,.66,1.52,1.54,slate);pad(2.87,1.94,1.52,.94,green);
    house(2.86,1.94,1.52,1.49,bark);tower(2.86,2.53,1.51,.73,light,bark);
    if(t>.45)flag(0,.46,.51,red,part(.45,.76)*1.4);break;
  }
  case 78: {
    land(0,sand);
    cyl(1.67,1.49,-.26,2.25,3.21,3.16,rockRed,10);
    pad(1.67,3.1,-.26,2.09,light);
    block(2.23,3.1,-.74,1.88,.91,1.35,sand);
    tower(2.81,3.1,-.09,.76,light,null);tower(1.46,3.1,-.09,.76,light,null);
    rock(-2.95,.57,-1.72,1.84,stone);
    const p=[[-3.05,2.14,-1.54],[-3.04,1.22,.44],[-1.06,.87,1.18],[-.5,1.75,2.08],[1.12,3.21,1.48],[2.13,3.21,.87]];
    trace(p.slice(0,3),.24,bark);trace(p.slice(2),.105,light);
    trace(p.slice(0,3),.25,water,part(0,.4));orb(-1.06,.72,1.18,.53,stone);
    pad(-1.06,1.15,1.18,.49,tint(bark,blue,part(.29,.4)));
    pad(2.13,3.19,.87,.47,tint(bark,blue,part(.89,1)));
    if(t>.4)person(...point(p),.65);
    orb(...point(p),.23,sky);break;
  }
  case 79: {
    land(0,sand);
    for(const j of signs){
      cone(j*1.56,1,-3.47,1.75,2.47,stone,8);
      const p=[[j*1.56,.04,-3.02],[j*.95,.04,-1.69],[j*.95,.04,3.52]];
      trace(p,.17,bark);trace(p,.184,blue,t);
      each(4,i=>{
        const z=-1.47+i*1.48,f=part(.36+i*.15,.55+i*.15),q=[[j*.95,.05,z],[j*3.13,.05,z]];
        trace(q,.1,bark);trace(q,.114,water,f);
        pad(j*3.13,.058,z,.62,tint(0xc89a5e,leaf,f));
        palm(j*3.13,.05,z,1.26+.42*f,tint(0x98852a,green,f));
      });
    }break;
  }
  case 80: {
    sea();block(0,0,-.84,8.59,.25,4.21,green);
    each(6,i=>{const x=i*1.41-3.62;cone(x,1.41,-2.07,1.58,2.45+(i%3)*.77,i%2?pine:green,7)});
    block(0,.25,.82,8.52,.06,.52,sand);block(0,0,1.99,.98,.27,2.03,bark);
    each(7,i=>{
      const x=i*1.16-3.51,f=part(i*.102,i*.102+.37);
      line(x+.57,.29,.6,x+.55+.35*sin(i),.31,-1.37,.084,sand);
      if(f>0)house(x,.25,-.02,f*1.14,i%2?red:blue);
    });
    boat(2.03,0,2.65,1.43);palm(-3.45,.24,.86,.96);break;
  }
  case 81: {
    land(0,slate);
    for(const j of [-1,0,1]){
      const p=[[j*3.23,2.57,-2.76],[j*2.34,1.56,-1.58],[j*1.38,.88,.2],[j*1.37,.33,3.93]];
      trace(p,.79,snow);
      for(const k of signs){
        const q=p.map(([x,y,z])=>[x+k*.65,y+.55,z]);
        each(11,i=>rock(...point(q,(i+t*.89)/11),.141,i%3?ink:bark));
      }
    }
    for(const x of [-4,-1.74,1.74,4])cone(x,1,-2.24,1.21,3.94,stone,8);break;
  }
  case 82: {
    sea(-1.26,navy);
    for(const j of signs){
      block(j*3.24,-1.24,-.28,2.27,4.28,5.54,slate);
      block(j*3.24,3.03,-.28,2.27,.23,5.54,green);
      each(4,i=>tree(j*3.22,3.21,i*1.11-1.92,.91+.24*sin(i)));
      each(5,i=>rock(j*2.38,-1.22,i*1.14-2.61,.9,stone));
    }
    const p=Array.from({length:19},(_,i)=>[2.14*cos(i*PI/18),1.21-2.34*sin(i*PI/18),2.54]);
    trace(p,.072,gold,t);
    faint(block(0,-1.2,0,4.29,2.47,5.75,water),1-.91*t);
    boat(0,1.28,0,1.49);break;
  }
  case 83: {
    sea();
    for(const j of signs){
      ball(j*3.88,-.11,0,1.69,.51,3.38,leaf);
      if(j===1)each(3,i=>house(3.45,.27,i*1.24-1.14,1,red));
    }
    block(-3.31,.31,.18,1.74,1.25,2.61,light);
    for(const j of signs)for(const k of signs)tower(-3.31+j*.92,.22,.18+k*1.32,.85,stone,pine);
    tower(-3.41,1.38,.09,.97,light,pine);
    line(-2.26,.22,0,2.26,.22,0,.05,gold);boat(.08,.07,4.37-8.74*t,1.25,PI/2);break;
  }
  case 84: {
    land(-.45,slate);
    for(const j of signs){
      block(0,-.45,2.31*j,7.6,j>0?.47:2.2,.54,stone);
      each(6,i=>box(i*1.22-3.14,j>0?.04:1.79,2.32*j,.56,.09,.32,i%2?gold:ink));
      block(j*1.35,-.4,0,.81,.99,1.64,bark);
    }
    block(-3.73,-.42,0,.41,2.17,4.65,stone);block(3.68,-.42,0,.22,2.17,4.65,bark);
    const y=1.42-1.75*t;
    if(t<1)block(0,-.4,0,7.35,y+.4,4.09,water);
    boat(0,max(.58,y-.21),0,3.2,0,tint(bark,red,part(.6,1)),false);
    block(0,max(.58,y-.21)+1.14,0,1.72,.59,.98,white);break;
  }
  case 85: {
    land(0,bark);
    block(0,0,-.68,8.48,.56,4.19,sand);
    block(0,.56,-2.39,8,3.69,.12,navy);
    for(const j of signs){
      block(3.92*j,.56,-.36,.45,3.96,4.07,rockRed);
      each(5,i=>cyl((3.54-.14*i)*j,2.56,1.34,.29,.41,3.89,i%2?red:0xa22e2f,9));
    }
    box(0,4.52,1.35,8.3,.55,.62,red);orb(0,4.5,1.72,.26,gold);
    each(2,i=>{
      const x=(i?1:-1)*sin(t*PI*3-PI/2)*.53,z=.68-i*1.25;
      const y=1.12+i*.46;
      block(x,.57,z,6.58,y-.57,.25,i?blue:water);
      each(6,k=>ball(x-2.62+k*1.04,y,z,.54,.35,.17,i?blue:water));
    });
    boat(0,1.61+.15*sin(t*PI*6),-.94,1.53).rotation.z=.28*sin(PI*t*4);break;
  }
  case 86: {
    sea();block(0,0,-.57,8.22,.17,5.98,green);
    for(const j of [-1,0,1]){
      const p=[[0,.19,-4.11],[.42,.19,-1.75],[j*1.75,.19,-.29],[j*2.51+.36,.19,1],[j*3.19,.14,2.76]];
      trace(p,.24,water);
      for(const k of signs)ball(j*2.3+.74*k,.21,.49*k,.44,.057,.78,blue);
      const [x,y,z]=point(p);
      local(x,2.28+y+.32*j,z,.73,0,()=>{
        ball(0,0,0,.21,.21,.52,white);
        for(const k of signs)ball(.52*k,.13,0,.64,.081,.23,white).rotation.z=k*.46*sin(t*13+j);
        orb(0,.21,.36,.2,white);ball(0,.19,.76,.1,.09,.34,gold);
      });
    }
    pinewoods(-2.59,.17,-1.99,5,.85);pinewoods(2.43,.17,-2.21,4,.77);break;
  }
  case 87: {
    land(0,slate);
    each(8,i=>each(5,j=>box(i-3.5,.05,j-2.01,.96,.1,.97,(i+j)%2?0xc9bac4:0x98899e)));
    for(const j of signs){
      each(3,i=>cyl(3.54*j,2,i*1.93-1.96,.31,.38,4,stone,8));
      block(j*3.57,3.94,-.12,.77,.32,5,slate);
    }
    block(0,4,0,7.22,.25,.62,slate);
    line(0,4.01,0,0,3.12,0,.054,sand);
    each(3,k=>{
      const r=.52+.31*k,y=3.23-k*.48;
      hoop(0,y,0,r,.062,light);
      each(14,(i,a)=>{const x=r*sin(a),z=r*cos(a);
        cone(x,y-.24,z,.16,.53,tint(sky,white,t)).rotateZ(PI);
        orb(x,y+.06,z,.09,white);
      });
    });
    lamp(-1.18,.54+2.63*t,1.28,0xffedb7,15);break;
  }
  case 88: {
    sea();
    for(const j of signs){
      block(4.03*j,0,0,1.85,.88,5.52,green);
      block(4.03*j,.88,0,1.81,.12,2.56,sand);
      for(const k of signs){
        const z=1.15*k,x=j*3.94;
        block(x,.88,z,1.13,.48,.69,stone);
        ball(x,1.56,z,.51,.32,.33,light);
        orb(x-j*.28,1.92,z,.38,sand);orb(x-j*.48,1.94,z,.27,light);
        orb(x-j*.71,1.96,z,.084,ink);
        for(const a of signs){
          orb(x-j*.31,2.18,z+a*.22,.091,sand);
          ball(x-j*.42,1.41,z+.21*a,.33,.12,.11,light);
        }
        block(j*2.38,0,k*.88,.56,2.98,.42,stone);
      }
      block(j*2.38,2.91,0,.86,.46,2.31,white);
      for(const k of signs)line(2.38*j,3.13,k*.9,4.78*j,1,k*.9,.062,slate);
    }
    block(0,.72,0,6.51,.29,1.84,light);
    for(const k of signs){
      const p=Array.from({length:21},(_,i)=>[(i-10)*.239,1.53+1.59*((i-10)/10)**2,k*.91]);
      trace(p,.063,navy);p.forEach(([x,y,z])=>line(x,1,z,x,y,z,.026,navy));
    }
    person(-4.11+t*8.22,1.01,0,1.06);break;
  }
  case 89: {
    land();const path=[];
    each(5,i=>{
      const y=3.03-.59*i,z=-3.41+1.45*i,x=sin(i)*.75;
      const r=1.92+i*.12;
      block(x,0,z,2*r,y,1.58,stone);
      block(x,y,z,2*r,.1,1.49,water);
      each(4,k=>rock(x-.89+k*.56,y,z+.72,.26,0xa79567));
      path.push([x,y+.16,z-.5],[x,y+.16,z+.64]);
      if(i<4)line(x,y+.1,z+.73,x,y-.52,z+.77,.26,sky);
      for(const j of signs)tree(x+j*(r+.33),0,z,y+.53,pine);
    });
    const [x,y,z]=point(path);
    ball(x,y,z,.42,.083,.25,leaf).rotation.y=8*t;
    line(x,y+.089,z,x+.34*cos(t*8),y+.16,z-.34*sin(t*8),.032,bark);break;
  }
  case 90: {
    land(0,stone);
    each(7,i=>local(-3.51+i*1.17,0,-2.64,1,0,()=>{
      const y=i===3?3:1.74+i%3*.28;
      block(0,0,0,1.13,y,.94,i%2?sand:light);
      cone(0,y+.52,0,.84,1.09,i%2?slate:bark,4).rotateY(PI/4);
      each(3,k=>box(.33*k-.33,y-.52,.49,.23,.68,.04,navy));
      if(i===3)cone(0,y+1.2,0,.35,2.35,pine,8);
    }));
    block(0,0,.44,8.48,.075,4.58,rockRed);
    each(15,i=>each(8,j=>{
      const x=i-7,z=j-3.5,u=part((i*8+j)/135,(i*8+j+16)/135);
      if(!u)return;
      const dist=Math.abs(Math.abs(x)-3.5)+abs(z),c=dist<=1?gold:dist<=2?pink:dist<=3?red:dist<=4?white:pine;
      cyl(x*.54,.1,.4+z*.535,.359*u,.35*u,.17,c,8).rotateY(.39);
    }));break;
  }
  case 91: {
    land(0,sand);
    // Pull away the nearest bay of the arcade to expose seats and cellar.
    local(0,0,0,1,0,()=>{
      const r=3.9,N=18;
      each(N,(i,a)=>{
        const x=r*sin(a),z=r*cos(a);
        if(cos(a)>.01 && part(.04,.98)>abs(sin(a/2))) return;
        local(x,0,z,1,a,()=>{
          each(2,k=>{
            block(-.69,1.41*k,0,.29,1.44,.62,stone);
            arch(0,.78+1.41*k,0,.64,.13,.63,light);
          });
          box(0,2.97,0,1.47,.29,.8,sand);
        });
      });
      each(5,k=>{
        const r=1.55+.43*k;
        const cut=PI*t;
        const ring=mesh(0,.94+k*.44,0,'Cylinder',[r+.28,r+.28,.47,44,1,true,cut/2,tau-cut],light);
        ring.material.side=THREE.DoubleSide;
        mesh(0,1.18+k*.44,0,'Ring',[r-.24,r+.28,44,1,-PI/2+cut/2,tau-cut],sand).rotation.x=-PI/2;
      });
      for(const j of signs)block(.55*j,0,0,.36,.7,5.91,bark);
      cyl(0,.68,0,1.53,1.53,.16,sand,32).scale.z=1-.83*t;
    }).scale.z=.82;
    break;
  }
  case 92: {
    land(0,leaf);
    cyl(0,1.16,-.36,1.84,4.41,2.29,green,12);
    for(const j of signs){
      cone(.95*j,3,-.63,1.93,3.47,slate,7);
      cone(.95*j,4.28,-.63,.6,1.1,snow,7);
    }
    each(12,(i,a)=>tree(3.49*cos(a),.58,3.37*sin(a)-.36,.97+i%3*.21,pine));
    elephant(-1.05,0,3.56,.94);
    const p=[[1.85,.2,3.71],[1.14,1.32,2.57],[-.45,2.45,1.57],[.63,3.41,.53],[.95,4.97,-.61]];
    trace(p,.049,gold,t);cursor(p,.2);
    break;
  }
  case 93: {
    land(0,green);
    each(7,i=>tree(-3.67+i*1.15,0,-2-.67*sin(i),2.93+i%3*.69,pine));
    const gorilla=(x,z,s)=>local(x,.15,z,s,0,()=>{
      ball(0,.84,0,.63,.69,.46,ink);
      orb(0,1.54,.13,.521,slate);ball(0,1.4,.49,.36,.25,.27,ink);
      for(const j of signs){
        ball(.57*j,.75,.32,.25,.68,.29,slate).rotation.z=.34*j;
        orb(.17*j,1.68,.56,.055,white);
      }
    });
    [[-2.33,.89],[.03,-.51],[2.49,1.39]].forEach(([x,z],i)=>{
      hoop(x,.18,z,1.01,.19,bark);
      each(10,(k,a)=>ball(x+sin(a),.37,z+cos(a),.38,.1,.28,k%2?leaf:pine).rotateY(a));
      if(t>.09) {
        const z0=z-1.16*(1-t);
        gorilla(x,z0,.19+.81*t);
        if(i===1)gorilla(x+.36,z0+.55,.08+.46*t);
      }
    });
    break;
  }
  case 94: {
    land(0,pine);
    each(6,i=>each(5,j=>{
      const height=3.1+.72*sin(i*6+j*2)+.67*cos(i*2+j);
      const x=(i-2.5)*1.33,z=(j-2)*1.33;
      const width=1.38-.51*t;
      const c=(i+j)%2?stone:slate;
      block(x,0,z,width,height*(1-.65*t),width,c);
      cyl(x,height*(1-.325*t),z,.88-.85*t,.87-.19*t,.02+height*.65*t,c,4).rotateY(PI/4);
    }));
    each(6,i=>tree(-2.61+i*1.08,0,2.02,1.53,green));
    break;
  }
  case 95: {
    sea(0,blue);
    block(0,0,-1.53,8.72,2.62,2.97,bark);
    block(0,2.62,-1.53,8.8,.24,2.94,water);
    each(19,i=>{
      const x=(i-9)*.44;
      ball(x,1.45,.08,.115+.18*t,1.46,.2+.21*t,i%2?sky:water);
      ball(x,.22,.41,.22+.16*t,.19+.15*t,.41,snow);
    });
    block(0,0,2.91,7.25,.73,1.26,green);
    each(8,i=>tree(i*.94-3.22,.7,3.23,1.61+.28*sin(i),pine));
    each(54,i=>{
      const u=(i*.107+t*.55)%1;
      const r=.033+.095*t;
      ball(3.78*sin(i*1.4),.51+(1+.2*sin(i))*(1+2.31*t)*sin(PI*u)+u*.44,.43+u*(.67+2.27*t),r,r*1.61,r,snow);
    });break;
  }
  case 96: {
    land(0,green);const top=4.75,knee=top*(1-807/979);
    block(-.56,0,-1.42,5.96,top,3.11,rockRed);block(-.56,top,-1.42,6.04,.14,3.18,green);
    each(9,i=>block(-3.15+i*.65,0,.19,.59,4.18+.51*sin(i),.29,0x975646));
    for(const j of signs)rock(.69*j,knee*.37,1.51,.69,stone).scale.z=1.97;
    trace([[0,top+.16,-2.41],[0,top+.16,.63],[0,knee,.68],[0,.17,2.79]],.154,snow);
    ball(0,.09,2.98,1.31,.07,.96,water);
    const end=top*(1-t);
    line(3.08,top,.61,3.08,end,.61,.075,gold);
    each(11,i=>{if(i<=10*t)line(2.94,top*(1-i*.1),.61,3.28,top*(1-i*.1),.61,.028,navy)});
    line(.23,knee,.5,3.52,knee,.5,.032,light);orb(3.08,end,.61,.15,red);
    pinewoods(-2.75,0,1.67,5,1.07);break;
  }
  case 97: {
    sea();block(0,0,-2.79,6.34,.34,2.06,leaf);
    each(5,i=>house(-2.35+i*1.21,.34,-2.84,1.02,i%2?red:gold));
    block(0,.33,-1.95,6.79,.6,.32,sand);
    for(const j of signs){
      const x=3.79*j;
      pad(x,.2,1.22,1.95,green);tower(x-.79*j,.19,1.09,1.06,light,null);
      tower(x+.26*j,.19,1.09,.79,sand,null);
      flag(x-.79*j,2.19,1.08);
    }
    const p=[[.17,.04,4.67],[-.44,.04,1.17],[.58,.04,-.92]],q=point(p);
    boat(...q,1.19,PI/2);
    for(const j of signs)line(3*j,2.01,1.09,q[0],1,q[2],.032,gold);break;
  }
  case 98: {
    land();
    for(const j of signs)block(j*2.13,0,0,2.12,2.22,.94,stone);
    block(0,2.19,0,6.38,1.85,.94,stone);
    box(0,3.16,.59,.72,.74,.21,sand);
    each(12,(i,a)=>box(.53*sin(a),3.16+.53*cos(a),.54,.12,.31,.14,light).rotateZ(-a));
    for(const j of signs){
      box(.83*j,3.1,.64,.09,1.47,.18,sand);box(.57*j,2.91,.65,.58,.12,.18,light);
      box(.16*j,3.26,.708,.13,.11,.06,ink);
      each(3,i=>each(3,k=>{
        const x=(1.37+i*.63)*j,y=2.6+.54*k;
        orb(x,y,.5,.12,light);
        box(x+.14*j,y+.02,.56,.16,.33,.11,sand).rotateZ(-.58*j);
      }));
    }
    lamp(-4+8*t,3.97,1.61,0xffdb7e,18);break;
  }
  case 99: {
    land(0,sand);
    const p=[[-3.04,.04,2.11],[-3.04,.04,-1.98],[-.23,.04,-1.98],[-.23,.04,1.8],[2.94,.04,1.8],[2.94,.04,-1.98]];
    p.slice(1).forEach(([x,y,z],i)=>{
      box(x,y,z,2.13,.09,2.04,light);orb(x,.31,z,.24,green);cyl(x,.13,z,.15,.18,.21,bark);
    });
    for(const x of [-1.71,1.46])each(6,i=>{
      const y=1.21+.46*sin(i),z=i*1.15-2.8;
      block(x,0,z,1.14,y,1.1,[0xf99c8e,0x58bdf1,light][i%3]);
      block(x,y,z,1.23,.16,1.17,red);
      for(const j of signs) {
        box(x+j*.61,y*.57,z,.37,.12,.79,white);
        box(x+j*.56,y*.78,z,.09,.36,.26,navy);
      }
    });
    trace(p,.13,white);trace(p,.142,coral,t);const [x,,z]=point(p);person(x,.17,z,.9);break;
  }
  case 100: {
    land();
    each(6,i=>block(-2.38,i*.42,-1.29,3.34-i*.41,.42,3.33-i*.41,stone));
    block(-2.36,2.49,-1.3,.92,1,.91,sand);block(-2.36,3.45,-1.3,1.2,.21,1.12,light);
    pinewoods(1.38,0,-2.32,6,1.27);
    const plate=box(-.89,.74,1.55,5.95,.39,2.68,light);plate.rotation.z=-t*.19;
    cyl(3.11,.22,1.54,1.49,1.53,.46,stone,28);
    pad(3.11,.47+.06*t,1.56,.31+1.03*t,water);
    ball(-1,.95,1.45,.85-.8*t,.035,.44,blue);
    each(17,i=>{
      const x=-3.52+4.92*((i*.173+t)%1),z=.64+i%5*.41;
      const range=2.11+.43*sin(i);
      const y=.99-(x+.89)*t*.19;
      orb(x,y+range*((i*.319+t*2.2)%1),z,.068,blue);
      if(t>.07)orb(x,y,z,.082,water);
    });
    if(t>.41)line(2,.96-.54*t,1.48,2.72,.58,1.51,.098,water);
    break;
  }
  case 101: {
    sea(0,blue);cyl(0,-.12,0,4.54,4.41,.61,leaf,3);
    const wood=tint(bark,gold);
    for(const j of signs)local(j*1.69,.21,-.42,1,0,()=>{
      block(0,0,0,2.47,1.92,2.09,j>0?rockRed:wood);
      for(const k of signs){
        box(k*.69,1.22,1.07,.59,.73,.09,navy);block(k*.99,0,1.76,.13,2.15,.13,wood);
      }
      block(0,.38,1.48,2.49,.12,.95,wood);box(0,.98,1.89,2.47,.1,.1,wood);
      each(9,i=>box(-1.12+.28*i,.71,1.89,.064,.52,.064,wood));
      cone(0,2.43,.16,2.24,1.06,red,4).rotation.y=PI/4;
    });boat(-2.29,.03,2.76,1.05,0,bark,false);break;
  }
  case 102: {
    land();
    const c=0xb65d3b;
    cyl(-2,1.04,0,1.19,1.54,2.08,c,24);
    for(const x of [-2,2]){
      cyl(x,2.11,0,1.22,1.54,.25,rockRed,24);
      ball(x,2.27,0,1.24,1.03,1.24,sand);cone(x,3.51,0,.71,1.64,gold,15);
      each(4,i=>hoop(x,3.06+i*.31,0,.65-.138*i,.066,c));
    }
    block(2,0,-1.24,2.77,2.11,.24,c);
    for(const j of signs){
      block(2+j*1.29,0,0,.24,2.08,2.43,c);
      faint(block(2+j*.92,0,1.18,1,.1+1.97*(1-t),.27,c),1-.55*t);
      box(2+.78*j,1,-1.08,.41,1.18,.1,light);orb(2+.78*j,1.09,-.98,.18,blue);
    }
    if(t<.89)faint(box(2,1.87,1.18,2.54,.45,.29,c),1-t);
    person(2,0,-.07,1.34,bark);house(0,0,-3.42,.91,red);break;
  }
  case 103: {
    land(0,sand);block(0,0,-.73,7.76,3.64,1.89,blue);block(0,3.58,-.73,7.94,.22,1.96,water);
    ball(0,3.61,-.71,1.57,1.43,1.54,water);orb(0,5.04,-.71,.14,gold);
    for(const j of signs)tower(j*3.83,0,-.18,1.58,light,blue);
    each(11,i=>each(5,k=>{
      const x=-3.11+.62*i,y=.55+.62*k,active=abs(i-5)+abs(k-2);
      const c=active%2?light:water;
      const u=active===0?1:part((active-1)/8,active/7);
      if(u>0) {
        box(x,y,.24,.41*u,.41*u,.09,c).rotation.z=PI/4;
        box(x,y,.31,.22*u,.22*u,.08,navy).rotation.z=PI/4;
      }
    }));break;
  }
  case 104: {
    land();each(5,i=>{
      const x=i*1.68-3.36,h=2.91+[0,1.12,.38,1.49,.22][i];
      cone(x,h/2,-.34,1.85,h,i%2?rockRed:stone,7);
      cone(x,h*.88,-.34,.46,h*.25,light,7);
      house(x,0,1.89,.78,red);
    });
    root.rotation.y=(1-t)*1.29;break;
  }
  case 105: {
    land(0,sand);
    const mound=(x,z,r)=>local(x,0,z,r,0,()=>{
      if(t<1)ball(0,.01,0,1.35-.38*t,.64,1.35-.38*t,0xd89455);
      if(t>0){
        cyl(0,t*.435,0,.93,1,.87*t,light,14);
        each(2,i=>each(12,(k,a)=>{
          const u=a+i*PI/12;
          box(.948*sin(u),t*(i*.47+.24),.948*cos(u),.489,.44*t,.21,(i+k)%2?stone:sand).rotation.y=u;
        }));
        pad(0,.91*t,0,.86,stone);
      }
    });
    mound(0,.94,2.17);
    mound(-2.83,-1.84,1.09);mound(-.12,-2.66,.87);mound(2.68,-1.85,1.2);
    break;
  }
  case 106: {
    land(0,sand);block(0,0,.41,7.48,.57,1.56,stone);
    each(6,i=>each(8-i%2,j=>{
      const u=part((i*8+j)/49,(i*8+j+2)/49);
      if(u<=0)return;
      const x=(j-3.5+.5*(i%2))*.89;
      box(x,.81+.5*i+(1-u)*1.19,.41,.869,.47,1.22,(i+j)%3?0xc37a45:0xb46a3b).rotation.y=(1-u)*.75;
    }));
    tower(-2.39,0,-1.83,1.88,rockRed,null);palm(2.26,0,-1.96,2.18);
    each(4,i=>block(2.13+.54*(i%2),0,2.16+.96*Math.floor(i/2),.5,.22,.87,rockRed));break;
  }
  case 107: {
    land(0,sand);
    for(const j of signs)for(const k of signs){
      const x=2.15*j,z=1.74*k;
      block(x,0,z,3.29,.08,2.78,light);
      for(const a of signs){
        block(x+1.58*a,0,z,.18,.92,2.86,rockRed);
        block(x+.97*a,0,z+1.31,.96,1.02,.18,rockRed);
      }
      block(x,0,z-1.35,3.28,1.02,.19,rockRed);
      block(x+.76*j,0,z-.59,.14,.81,1.36,bark);
      pad(x,.14,z,.47,stone);
    }
    if(t<1)faint(cyl(0,.59,0,4.86,5.35,1.3,sand,42),1-t*t);
    break;
  }
  case 108: {
    land(0,sand);
    cyl(0,2.06,-.61,3.07,4,4.13,rockRed,9).scale.z=.61;
    block(0,0,1.02,4.71,4.38,.66,0xe29863);
    each(4,i=>{for(const j of signs)block(j*(1.98-i*.48),4.31,1.03,.48,.26*(4-i),.71,sand)});
    each(3,i=>block(0,3.12+i*.27,1.41,4.7-i*.33,.145,.27,sand));
    for(const j of signs){
      cyl(1.81*j,1.57,1.37,.22,.26,3.09,sand);
      block(1.81*j,2.81,1.42,.69,.26,.62,light);
    }
    block(0,0,1.37,1.61,2.27,.17,bark);
    for(const j of signs)line(1.12*j,2.29,1.56,0,2.99,1.56,.12,light);
    each(5,i=>each(5,j=>{
      const u=part(0,1,1-5*t+4-i);
      if(u>.02)rock(j*1.03-2.07,2.9-i*.62,1.46,.8*u,rockRed).scale.y=.82;
    }));break;
  }
  case 109: {
    sea();pad(-3.57,.16,0,1.92,leaf);pad(3.55,.16,0,1.94,sand);
    pinewoods(-3.49,.13,-.32,6,1.34);palm(3.69,.16,.47,1.67);
    cone(3.16,1.05,-.65,1.27,1.89,light,4).rotateY(PI/4);
    for(const j of signs)block(j*2.31,.04,1.37,1.54,.28,.76,bark);
    const x=-2.41+4.82*(1-abs(2*t-1));
    boat(x,.01,2.58,1.71,0,red,false);
    each(3,i=>line(x-.71,.68,2.29+i*.29,x+.71,.68,2.29+i*.29,.153,t<.5?bark:light));
    each(2,i=>line(x-.71,.89,2.43+i*.29,x+.71,.89,2.43+i*.29,.146,t<.5?0xbb733f:gold));
    break;
  }
  case 110: {
    land(0,stone);block(0,0,-2.36,7.43,3.96,.42,slate);
    block(0,0,0,7.17,.21,5.32,light);
    for(const j of signs)for(const k of signs){
      const x=j*1.64,z=k*1.44;
      cyl(x,2,z,.38,.41,3.86,stone,8);block(x,3.3,z,.95,.38,.95,bark);
      line(x,.227,z,x+(t-.5)*2.71,.227,z-.7,.24,0x896753);
    }
    mesh(0,3.77,0,'Ring',[.7,3.81,30],stone).rotateX(-PI/2);
    hoop(0,3.77,0,.72,.12,bark);
    const dx=2*t-1;
    faint(line(-dx*.58,4.79,0,dx*1.98,.27,0,.5,sun),.33);
    ball(dx*1.98,.23,0,.86,.03,.69,sun);lamp(dx*1.93,.84,0,sun,6);
    break;
  }
  case 111: {
    land();ball(1.64,.03,0,2.58,.34,2.45,leaf);pad(1.66,.41,0,1.53,stone);
    for(const j of signs){
      each(9,i=>rock(-3.14+i*.467,.58,j*.72,.43,stone).scale.y=1.52);
      each(10,i=>{
        const a=PI*.79*i/9;
        rock(1.67+1.52*cos(a),.63,1.5*j*sin(a),.45,slate).scale.y=1.38;
      });
    }
    box(-3.09,.41,0,.59,.56,1.06,bark);box(-3.09,1.48,0,.88,.29,1.95,light);
    const offset=.8*(1-t),end=min(5.48,.28/max(.01,offset));
    const ray=[[ -4.73,1.49,-1.64*offset],[-3.09,1.02,0],[-3.09+end,1.02-.096*end,end*offset]];
    trace(ray,.081,sun);glow(orb(...ray[0],.48,sun),sun);
    if(t>.9)lamp(1.68,.89,0,sun,part(.9,1)*7);
    break;
  }
  case 112: {
    land(0,sand);const x=.87+t*1.15;
    each(15,i=>{const a=i*tau/19+.81;const p=2.34*sin(a),z=2.32*cos(a)-1.22;
      block(p,0,z,.79,.87+i%4*.23,.57,stone).rotation.y=a;
    });
    for(const j of signs)block(x*j,0,1.94,.91,2.89,1.1,j<0?light:stone);
    box(0,3.33,1.94,4.47,.92,1.19,0xdeae71);
    person(0,0,2.18,1.21);break;
  }
  case 113: {
    land();for(const j of signs){
      tower(3.1*j,0,0,1.7,stone,red);house(1.94*j,0,2.31,1.23,coral);
    }
    block(0,0,0,6.43,2.16,1.35,stone);
    each(10,i=>block(i*.58-2.64,2.15,-.57,.37,.36,.26,sand));
    each(4,i=>tree(1.26*i-1.91,0,-2.57,1.41,pine));
    const p=[[-2.17,0,1.1],[-2.07,2.2,.26],[.01,2.2,.26],[2.04,2.2,.26]];
    person(...point(p),.98);trace(p,.062,gold,t);break;
  }
  case 114: {
    land(0,stone);block(0,0,-.81,8.18,4.58,.98,light);
    each(3,i=>{
      const x=(i-1)*2.53;
      block(x,.41,-.25,1.51,2.16,.22,navy);arch(x,2.53,-.15,.79,.14,.24,pine);
      box(x,1.52,-.07,.13,2.17,.11,white);box(x,1.61,-.07,1.55,.11,.11,white);
      for(const j of signs){
        trace([[x+.94*j,1.96,0],[x+1.11*j,2.94,0],[x+.86*j,3.42,0]],.064,green);
        each(5,(k,a)=>orb(x+.83*j+.19*cos(a),3.56+.19*sin(a),.06,.13,coral));
        orb(x+.83*j,3.56,.13,.14,gold);
      }
      ball(x,3.64,-.11,.54,.69,.46,white);
      for(const j of signs)orb(x+.19*j,3.77,.31,.098,bark);
      ball(x,3.61,.38,.09,.18,.12,sand);
      arch(x,3.41,.28,.17,.044,.085,rockRed).rotation.z=i===1?0:PI;
    });
    lamp(8.48*t-4.25,3.92,1,0xffdd81,17);break;
  }
  case 115: {
    land();const center=[0,.17,-1.25];
    for(const j of signs)trace([[j*3.62,.022,-3.42],[0,.022,-2.16],[3.88,.022,-1.29],[5.02,.022,.14]],.39,water);
    cyl(0,.59,-1.41,1.12,1.69,1.18,green);
    tower(0,1.11,-1.48,1.34,rockRed,null);flag(.02,3.68,-1.48);
    each(5,i=>{
      const a=(i-2)*.576;
      const path=[center,[1.68*sin(a),.11,1.68*cos(a)-1.25],[5.18*sin(a),.11,5.18*cos(a)-1.25]];
      trace(path,.17,sand);trace(path,.18,red,part(i*.1,.6+i*.1));
      if(i<4)for(const r of [2.58,3.79,4.92])house(r*sin(a+.284),.03,r*cos(a+.284)-1.25,1.04,red);
    });break;
  }
  case 116: {
    land();
    cyl(-1.04,.93,-1.69,1.69,2.97,1.86,leaf,12);
    block(-1.04,1.84,-1.58,1.99,1.15,1.79,light);tower(-1.53,1.84,-1.38,1.07,stone,null);
    const p=[[-2.14,1.86,-.39],[.22,1.86,-.52],[.12,1.86,-2.81],[-2.21,1.86,-2.56],
      [-2.14,1.86,-.39],[-3.94,.09,1.15],[-1.72,.09,3.64],[2.97,.09,2.31],[4.42,.09,-.39],
      [2.08,.09,-2.47],[.12,1.86,-2.81]];
    p.slice(1).forEach((b,i)=>{
      wall(p[i],b,.56,.22,sand);
      if(i>4&&i<9)tower(...b,.48,stone,null);
    });
    const q=p.map(([x,y,z])=>[x,y+.63,z]);trace(q,.081,red,t);cursor(q,.17);
    break;
  }
  case 117: {
    land(-.68,slate);
    const p=[[-4.71,1.22,-1.16],[-2.66,1.12,-1.43],[-1.74,.32,-.16],[-.37,-.34,.26],
      [.98,-.32,1.04],[1.82,-.33,-.47],[2.89,-.29,-.36],[4.29,-.38,.92]];
    block(-3.49,-.61,-1.21,2.46,1.69,2.33,stone);
    trace(p,.31,sky);cursor(p,.41);
    for(const j of signs)block(.97,-.56,2.12*j,5.81,j>0?2.48-2.33*t:2.48,.97,stone);
    const hill=local(.84,0,.11,1,0,()=>{
      block(0,2.2,0,6.71,.7,5.16,stone);
      ball(0,2.49,0,3.31,1.31,2.67,green);
      pinewoods(0,3.53,-.44,5,1.05);
    });
    faint(hill,1-.97*t);
    box(0,1.33,.01,.66,.24,3.41,bark);block(0,-.43,1.62,.61,1.75,.45,stone);person(0,1.48,0,.59);break;
  }
  case 118: {
    land(0,light);tower(3.39,0,-1.09,1.8,stone,null);
    for(const j of [0,1]){
      block(-.56,j*1.84,-1.88,6.67,1.75,.45,rockRed);block(-.56,j*1.84,-.74,6.84,.11,2.71,bark);
      each(6,i=>cyl(i*1.3-3.84,.54+j*1.84,.38,.11,.16,1.1,white,8));
      each(5,i=>{
        const x=-3.19+1.3*i,y=1.06+j*1.84;
        each(11,k=>{
          const a=(k+.5)*PI/11;
          const c=k%2?ink:white;
          box(x+.65*cos(a),y+.65*sin(a),.39,.24,.2,.39,c).rotation.z=a;
        });
        box(x,y-.32,-1.64,.53,1.24,.09,navy);
      });
    }
    block(-.56,3.68,-.67,6.92,.23,2.74,red);
    const u=t*10,n=min(9,Math.floor(u)),b=PI*(1-(u-n));
    orb(-3.19+(n%5)*1.3+.65*cos(b),1.06+Math.floor(n/5)*1.84+.65*sin(b),.74,.186,gold);break;
  }
  case 119: {
    sea();block(0,-.01,-1.09,7.61,.31,5.81,leaf);
    cyl(0,1.86,-1.84,.69,2.98,3.62,stone,9);
    tower(0,3.63,-1.84,.67,light,null);
    each(6,i=>house(-2.64+i*1.04,.27,.9,.99,red));
    const p=[[-3.31,.29,1.82],[-2.91,.29,.23],[-2.32,.73,-1.66],[-1.36,1.42,-.23],[-1.34,2.64,-1.8],
      [0,3.74,-1.28],[1.24,2.61,-1.67],[1.38,1.61,-.46],[2.34,1.09,-1.78],[3.12,.31,.16],[3.46,.31,1.82]];
    p.slice(1).forEach((b,i)=>wall(p[i],b,.43,.22,sand));
    const q=p.map(([x,y,z])=>[x,y+.47,z]);trace(q,.079,red,t);cursor(q,.17);boat(0,0,3.57,1.17);
    break;
  }
  case 120: {
    sea(0,0x31ada3);
    for(const j of signs){
      block(3.67*j,0,0,2.52,1.18,5.24,stone);tower(3.03*j,1.17,-.91,1.01,light,slate);
      house(3.69*j,1.17,1.43,1.21,rockRed);
    }
    const p=Array.from({length:25},(_,i)=>{
      const a=i*PI/24;return [-2.64*cos(a),1.14+1.23*sin(a),0];
    });
    p.slice(1).forEach((b,i)=>{
      wall(p[i],b,.29,1.37,i%3?light:sand);
      for(const j of signs)wall([p[i][0],p[i][1]+.29,.64*j],[b[0],b[1]+.29,.64*j],.21,.09,white);
    });
    const [x,y]=point(p);person(x,y+.31,0,.84,pine);break;
  }
  case 121: {
    land(0,sand);cyl(0,.82,0,1.18,4.53,1.64,0xdf9957,24);
    tower(0,1.63,0,1.33,light,null);
    let n=0;
    for(const [r,N] of [[1.48,10],[2.56,18],[3.71,26]]){
      each(N,(i,a)=>{
        const u=part(n/56,(n+3)/56);n++;
        if(u>.01){
          const y=1.65-(r-1.18)*.5;
          local(r*sin(a),y-.23,r*cos(a),u,a,()=>{
            block(0,0,0,.82,1.02,.99,i%3?light:white);
            box(0,.46,.5,.22,.34,.06,navy);
            block(0,1,0,.85,.085,1,sand);
          });
        }
      });
    }break;
  }
  case 122: {
    sea();ball(0,-.04,3.62,3.64,.24,1.45,sand);
    each(6,i=>{
      const a=(i-2.5)*.53,r=4.17-t*1.19;
      local(r*sin(a),.18,-r*cos(a)+1.21*t,1,-a,()=>{
        ball(0,.23,0,.48,.43,.74,white);ball(0,.31,-.49,.34,.23,.46,ink);
        line(0,.29,.36,0,.99,.58,.17,white);orb(0,1.01,.64,.28,white);
        for(const j of signs)orb(.21*j,1.09,.74,.045,ink);
        ball(0,.86,1.1,.17,.21,.49,coral);ball(0,1,1.12,.19,.066,.57,gold);
      });
    });
    each(11,i=>{
      const x=1.47*sin(i*2.4)*(1-.3*t),z=1.02*cos(i)+t*2.02;
      ball(x,.09,z,.16,.12,.27,navy);cone(x,.09,z-.22,.13,.22,blue,3).rotation.x=PI/2;
    });break;
  }
  case 123: {
    land(0,pine);
    each(7,i=>{
      const x=-3.53+i*1.21,z=i%2?-1.52:-2.43;
      const y=3.72+.68*sin(i*2);
      cyl(x,y/2,z,.17,.29,y,bark,8);
      ball(x,y,z,1.24,.84,1.14,i%2?green:leaf);ball(x,y-.53,z+.42,.87,.67,.77,green);
    });
    for(const j of signs){
      cyl(j*3.78,2,.91,.24,.33,4.2,bark);
      const p=[];
      each(21,i=>{
        const x=(i-10)*.365,y=2.69+x*x*.048;
        if(j<0)box(x,y,.91,.335,.13,.94,light);
        const z=.91+j*.48;
        if(i%2===0)line(x,y,z,x,y+.72,z,.029,white);p.push([x,y+.72,z]);
      });
      trace(p,.051,bark);
    }
    const x=-2.11+3.51*t;person(x,t*(2.78+x*x*.048),t<.8?1.72-.37*t:.9,.89);
    ball(-2.87,.21,2.21,.36,.26,.38,leaf);for(const j of signs)orb(-2.87+j*.164,.42,2.34,.087,ink);
    ball(1.58,3.74,-.44,.39,.29,.31,coral);orb(1.83,4,-.43,.24,red);
    cone(2.08,4,-.43,.119,.36,gold,5).rotation.z=-PI/2;break;
  }
  case 124: {
    land(0,leaf);cone(0,2.04,-1.48,1.17,4.17,stone,12);
    each(9,i=>hoop(0,.26+.38*i,-1.48,1.1-.106*i,.073,slate));
    each(14,j=>{
      const a=(j-6.5)*.205;
      box(4.07*sin(a),.16,2.86*cos(a),.75,.31,.79,j%2?slate:stone).rotation.y=a;
    });
    each(5,i=>each(16,j=>{
      const n=i*16+j,f=part(n/85,(n+6)/85);
      const a=(j-7.5+i%2*.49)*.183;
      if(f<=0)return;
      const x=4.06*sin(a),z=2.86*cos(a);
      const b=box(x,.528+i*.46+(1-f)*1.5,z,.781,.456,.726,(i+j)%3?stone:slate);
      b.rotation.y=a;b.rotation.z=1.52*(1-f);
    }));
    const first=box(3.21,.35+1.61*(1-t),-.28,1.13,.53,.72,sand);
    first.rotation.z=(1-t)*1.39;break;
  }
  case 125: {
    sea(0,0x209fa9);pad(0,.1,0,4.26,sand);pad(.18,.21,-.31,4.09,green);
    cyl(0,1.01,-.31,2.18,3.62,1.67,pine,10).scale.z=.86;
    cyl(.36,2.68,-.49,1.39,2.23,2.85,stone,8).scale.z=.84;
    rock(-1.52,1.91,-.31,1.38,slate).scale.y=1.24;
    each(8,(i,a)=>{
      const r=1.25+.21*sin(i);
      rock(.38+cos(a)*r,3.71,sin(a)*r*.81-.51,.53,pine).scale.y=.89+.41*sin(a);
    });
    pinewoods(-.3,3.98,-.46,4,.63);
    for(const j of signs) {
      palm(j*2.43,.16,2.24,1.21);
      ball(.33+j*.86,2.32,.89,.42,.38,.21,ink);
    }
    root.rotation.y=PI*t;break;
  }
  case 126: {
    land(0,green);palm(-3.21,.01,-2.06,2.53);palm(2.73,.01,-2.61,2.37);
    const seed=local(-.83,2.17,.36,1,0,()=>{
      ball(0,-.17,0,1.41,1.12,.69,bark);
      for(const j of signs){
        const b=ball(j*.79,0,0,1.12,1.75,1.16,0x985735);
        b.rotation.z=-j*.24;
        for(const k of signs)ball(j*.82,.21,k*1.02,.25,.85,.157,0xb56c45).rotateZ(-j*.24);
      }
      ball(0,-1.27,0,.68,.44,.46,bark);
      // The underside shows a shallow, continuous seam between the lobes.
      ball(0,-.61,-.71,.45,.58,.16,0x6a4027);
      ball(.08,-.97,-.8,.24,.24,.16,sand);
      for(const j of signs)trace([[j*.22,-.98,-.9],[j*.55,-.45,-1.1],[j*.58,.16,-1.12],[j*.82,1.32,-.75]],.039,0x5e3523);
    });seed.rotation.y=PI*t;
    ball(2.44,1.51,.82,.62,.63,.205,light);
    each(4,i=>ball(2.04+i*.26,2.21,.82,.128,.49+.18*sin(i),.145,light));
    ball(1.84,1.58,.82,.177,.47,.17,light).rotateZ(.64);
    cyl(2.44,.67,.82,.38,.51,.91,sand);
    break;
  }
  case 127: {
    sea(-.38,blue);
    cyl(-2.66,.51,-1.72,1.08,1.91,1.79,stone,10);
    pad(-2.67,1.42,-1.73,1.15,green);palm(-2.67,1.42,-1.73,1.22);
    cone(1.78,.81,.17,2.26,2.35,slate,10);
    const p=[[-3.91,1.31,.38],[-2.36,1.56,2.31],[.39,1.25,2.38],[2.17,2.31,1.11],[3.41,1.47,-.64]];
    const [x,y,z]=point(p);
    local(x,y,z,.88,-.39+1.55*t,()=>{
      ball(0,0,0,1.38,.34,.39,navy);ball(1,.06,0,.34,.21,.83,slate);
      cone(-.19,.32,0,.26,.66,slate,4).rotateZ(.32);
      ball(-1.29,0,0,.23,.55,.11,navy).rotation.z=.53;
      for(const j of signs) {orb(1.19,.11,j*.68,.05,white);ball(0,0,j*.51,.28,.07,.54,slate).rotation.y=-.54*j}
      orb(.13,.34,0,.101,gold);
    });
    each(6,(i,a)=>{
      const X=3.86*cos(a),Z=3.38*sin(a);
      const hit=Math.hypot(X-x,Z-z)<2.09;
      cyl(X,.18,Z,.046,.06,1.18,white);
      orb(X,.86,Z,hit?.29:.2,hit?gold:navy);
      if(hit) {
        hoop(X,.87,Z,.58,.052,sun);
        line(X,.86,Z,x,y,z,.027,sun);
      }
    });
    break;
  }
  case 128: {
    sea();block(0,0,-1.98,8.72,.31,3.38,green);
    pad(2.3,.31,1.31,2.08,sand);block(2.26,0,.18,3.32,.31,1.49,leaf);
    each(3,i=>{
      box(-3.8+i*1.33,.34,-1.91,.18,.05,3.28,sand);
      box(-2.49,.34,-3.29+i*1.4,3.51,.05,.18,sand);
      each(3,k=>block(-3.34+i*1.13,.3,-2.82+k*1.18,.69,.36,.69,stone));
    });
    block(-2.11,.34,-1.66,.86,2.11,.78,light);
    box(-2.11,2.11,-1.24,.39,.4,.11,ink);
    const q=[[-2.11,.42,-.72],[.69,.42,-.88],[1.58,.42,-.05],[2.41,.42,.65]];
    trace(q,.073,gold,t);cursor(q,.17);
    each(8,(i,a)=>{const s=part(.36+i*.047,.67+i*.047);if(s)house(2.32+sin(a)*1.37,.3,1.37+cos(a)*1.37,s,red)});
    break;
  }
  case 129: {
    sea();pad(0,.19,-1.06,4.08,leaf);
    const p=[[.71,.23,2.89],[-1.49,.23,1.21],[-1.49,.23,-.41],[.63,.23,-1.09],[2.39,.23,-.96]];
    trace(p,.22,stone);trace(p,.064,gold,part(.28,1));
    [[-2.56,.53],[-2.31,-1.41],[.01,.42],[1.42,.21],[-.33,-2.39],[1.41,-2.39]].forEach(([x,z],i)=>house(x,.18,z,1.27,i%2?red:rockRed));
    const x=2.88,z=-.96;
    cyl(x,1.81,z,.34,.69,3.22,white,18);cyl(x,3.22,z,.62,.62,.18,red);
    cyl(x,3.56,z,.32,.32,.61,sun);cone(x,4.01,z,.51,.36,slate,12);
    const f=part(0,.28);
    boat(-2.91+3.48*f,.01,4.09-.67*f,1.31,0,bark,false);
    if(t>.28)person(...point(p,part(.28,1)),.92);break;
  }
  case 130: {
    land(0,pine);
    for(const j of signs)pinewoods(3.39*j,0,-1.94,4,1.48);
    // The example blocks locate the carved faces. They are not transcribed glyphs.
    each(6,i=>{
      const y=.62*i,z=2.91-i*.85;
      block(0,0,z,6.21,y+.59,.84,stone);
      for(const j of signs)block(j*3.29,0,z,.51,y+.91,.89,light);
      each(8,k=>{
        const x=(k-3.5)*.76,u=(i*5+k)%3;
        box(x,y+.31,z+.43,.7,.53,.08,sand);
        if(u===0)torus(x,y+.31,z+.52,.16,.049,bark);
        else box(x,y+.27,z+.51,.15+u*.15,.09,.11,rockRed).rotation.z=.48*(u-1);
        for(const j of signs)orb(x+.2*j,y+.43,z+.51,.052,bark);
      });
    });
    lamp(-4.22*t,3.64,4.47-3.81*t,0xffeda3,18);
    break;
  }
  }
};
