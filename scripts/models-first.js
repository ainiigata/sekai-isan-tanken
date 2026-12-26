// One question per site. Diagrams are schematic, not survey data.
window.firstLabels = {
 1:['外から','中の はしら','屋根を 外すと、まんなかに どんな 木が 見える？'],
 2:['外観','断面','そとからは 5そう。中の ゆかを 下から 数えよう。'],
 3:['海べ','山の てっぺん','黄色い しるしを 山の 上へ。木の 高さに 注目！'],
 4:['葉っぱ','土の 中','青い 雨つぶは 落ち葉の 下で どこへ 行く？'],
 5:['はしら','よこ木','柱の 間に 木を 通そう。下から 見ると 何の 形？'],
 6:['ゆるい 屋根','急な 屋根','右の 屋根を 急に しよう。雪は どうなるかな？'],
 7:['昔の 輪郭','いま','昔の 建物の 形を 想像しながら、平和への 願いを 考えよう。'],
 8:['しおが ひく','しおが みちる','すなを 出してから、上から はしらを 数えよう。'],
 9:['むかし','いま','大仏殿の 横はばが かわっても、かわらない 長さは？'],
 10:['両がわ','つなぐ','川の 上で 2本の 木を つなぐ 短い 木を さがそう。'],
 11:['石を 持ち上げる','石を はめる','アーチの まんなかに 入る 石を さがそう。'],
 12:['滝つぼ','滝の 上','水を たどって、滝の 上の しめなわを 見つけよう。'],
 13:['海から','森へ','サケが 運ぶ 栄養を 黄色で しめしたよ。木の 根まで 追ってね。'],
 14:['山の 外','山の 中','銀の ある 岩の すじと トンネルの 向きを 見くらべよう。'],
 15:['台風の 前','台風の あと','あかぽっぽの 食べものを 探そう。木の実は どれだけ 残る？'],
 16:['左の 光','右の 光','貝の かざりの 色が どう かわって 見えるかな？'],
 17:['山に 雨','白糸の滝','青い つぶを 追おう。水を 通しにくい ところに 来ると？'],
 18:['木の ぼう','三角の 屋根','屋根の 三角を つくろう。部屋の 中に 柱は いるかな？'],
 19:['小さな 島','広がった 島','海を うめて 土地を 広げたら、どこに 学校を つくれる？'],
 20:['まんなか','外がわ','上から 見て、歩いた 道の 形を 指で なぞってみよう。'],
 21:['船の 上','陸から','海の 向こうの 島は、どちらに 見えるかな？'],
 22:['貝の 外','貝の 中','アワビの 貝がらを かたむけて、中の もようを 見よう。'],
 23:['地上','空から','森に 見えた 古墳。上から 見ると 何の 形？'],
 24:['巣に いる','土で ふさぐ','お母さんウサギが 出かける とき、入り口は どうなる？'],
 25:['柱の あな','柱を たてる','柱の 数と 間かくを くらべよう。上の 建物は どんな 形だったかな？'],
 26:['水を ためる','田んぼへ','西三川の 水路を 見よう。水を 流すと 何が 底に 残るかな？'],
 27:['運河で はこぶ','お宮が たつ','船で 材料を 運んだ あと、運河は どうなった？'],
 28:['横から','真上から','横からは 三角。上から 外がわの 線を たどってね！'],
 29:['しおが ひく','しおが みちる','水を へらすと 島の 周りに 何が 見えるかな？'],
 30:['小さな ポリプ','サンゴの 林','枝の さきに 注目。さかなの かくれ家が できていくよ。'],
 31:['最初の のろし','山の 向こう','けむりを リレーしよう。次の 塔は どの 方向？'],
 32:['水を 引く','雨を にがす','水を 町へ 引く道と、外へ 出す道を さがそう。'],
 33:['できたころ','いま','銅で できた 表面の 色を くらべよう。'],
 34:['色石を えらぶ','花を はめる','色石を はめたら 横から 見てね。石の 高さは どうなる？'],
 35:['日の出の 左右','季節を かえる','朝日が 塔の 上に 乗る ところで 止められる？'],
 36:['岩の 道','広場へ','岩の 間を ぬけてみよう。建物の 後ろには 何が ある？'],
 37:['草を さがす','雨の ふる 方へ','草が そだつ 場所が かわると、ヌーは どこへ 行く？'],
 38:['空を 飛ぶ','滝の うら','鳥が 滝の 向こうに 入ったら、うらがわを のぞいてみよう。'],
 39:['低い 葉','高い 葉','高い 葉に 首が とどくのは どっちの カメ？'],
 40:['橋の 手前','橋を くぐる','お店と 船は どうやって すれちがう？ 上からも 見よう。'],
 41:['外から','中を見る','下の アーチを 数えてから、橋の 上の 建物を 見てね。'],
 42:['しおが ひく','しおが みちる','海と 島の 中の 湖を つなぐ 青い 道は どこ？'],
 43:['下の だん','上の だん','上から 見ながら、四角が 丸に かわる ところを さがそう。']
};
window.firstModel = function(id,t,h){
  const {box:B,cyl:C,ball:S,line:L,cone:K,tree,house,rock:R,sea,land,group:G,torus:O}=h;
  const {sin,cos,PI:p}=Math, sides=[-1,1], N=(n,f)=>{for(let i=0;i<n;i++)f(i,i*p*2/n)};
  const clay=0xe8502b,gold=0xffbc26,brown=0x80472b,ink=0x284458,teal=0x166657,white=0xfffaf0,grey=0xbcb4a5,blue=0x1286cf,sand=0xf7cc81,green=0x48a765;
  const bead=(x,y,z,c=gold,r=.17)=>S(x,y,z,r,r,r,c);
  function waves(y){N(31,(i,a)=>{const r=3.8+i%4*.44;B(r*cos(a),y+.015,r*sin(a),.16+.08*(i%4),.025,.055,i%2?0xbafcff:0x95e5ee)})}
  function roof(x,y,z,w,d,c=ink){
    const a=C(x,y,z,w*.24,w*.80,.45,c,4);a.rotation.y=p/4;a.scale.z=1;
    const obj=G(a);a.position.set(0,0,0);obj.scale.z=d/w;obj.position.set(x,y,z);
    B(x,y-.21,z,w*1.14,.085,d*1.14,teal);
  }
  function forest(){N(15,(i,a)=>{const r=4.42+i%2*.46; tree(r*cos(a),0,r*sin(a),.53+(i%4)*.16,i%2?0x3a9852:teal)})}
  function gate(x,z,s=1){
    sides.forEach(a=>C(x+a*.65*s,s,z,.1*s,.13*s,2*s,clay));
    B(x,2*s,z,2*s,.19*s,.3*s,clay);B(x,2.13*s,z,2.2*s,.1*s,.37*s,ink);B(x,1.5*s,z,1.74*s,.12*s,.12*s,clay);
  }
  function bridge(x,y,z,r,c){
    N(15,i=>{const a=(i+.5)*p/15;B(x+r*cos(a),y+r*sin(a),z,r*.225,r*.26,1,c).rotation.z=a-p/2});
  }
  function boat(x,y,z){
    S(x,y,z,.35,.29,.84,brown);B(x,y+.2,z,.56,.14,1.25,gold);
    C(x,y+.73,z,.035,.035,1.04,white);B(x+.24,y+.95,z,.47,.46,.035,clay);
  }
  function bird(x,y,z,c){
    S(x,y,z,.38,.25,.22,c);bead(x+.27,y+.2,z,c,.21);
    sides.forEach(a=>S(x,y+.04,z+.34*a,.24,.055,.4,c).rotation.x=a*-.35);
    bead(x+.45,y+.19,z,gold,.08);bead(x+.34,y+.25,z+.18,ink,.04);
  }
  switch(id){
  case 2: himejiKeep(h,t);break;
  case 1:{
    land(0,0xb9d275);forest();
    const base=.3;
    C(0,base/2,0,3.04,3.7,base,grey,4).rotation.y=p/4;
    C(0,2.8,0,.105,.17,5.3,gold);
    N(5,i=>{
      const w=3.6-i*.4,y=base+i*.9;
      B(0,y,0,w,.10,w*.77,brown);
      sides.forEach(a=>sides.forEach(b=>C(a*w*.39,y+.38,b*w*.29,.063,.077,.76,brown,8)));
      B(0,y+.35,-w*.26,w*.9,.66,.08,clay);
      if(i===0)N(4,(j,a)=>bead(.38*cos(a),base+.19,.38*sin(a),sand,.14));
      roof((-1)**i*t*2.8,y+.79,-t*1.4,w,w);
    });
    N(6,i=>C(0,5.12+i*.095,0,.21-.016*i,.21-.016*i,.05,gold));
    break;
  }
  case 3:
    sea();K(0,2.12,0,5,4.54,0x80b857,26);
    N(5,j=>N(12,(i,a)=>{const r=4.3-j*.8;tree(r*cos(a+j),4.31-r*.9,r*sin(a+j),1.3-j*.24,j===4?0xb6c648:teal)}));
    bead(0,1.06+t*3.74,4.4-4.4*t,gold,.29);break;
  case 4:
    land(-.6,brown);C(0,1.38,-1,.4,.63,3.98,brown);
    N(8,(i,a)=>{S(1.38*cos(a),3.53+i%3*.43,1.25*sin(a)-1,1.3,1,1.25,i%2?green:teal);
      L(0,2.51,-1,1.32*cos(a),3.44+i%3*.41,1.25*sin(a)-1,.13,brown);
      L(0,1,-1,3*cos(a),-.55,3*sin(a)-1,.14,brown);
      N(3,j=>S((3+j*.4)*cos(a),-.54,(3+j*.4)*sin(a),.41,.05,.22,i%2?gold:clay))});
    N(5,i=>{const k=t*(1-i*.055);bead(sin(k*9)*.32,3.89-4.39*k,.96+1.38*k,blue,.14)});break;
  case 5:
    land(-.35);forest();B(0,1,-2,6,3,3,0x90614a);
    N(5,i=>N(4,j=>{
      const x=(i-2)*1.2,z=j*1.1;
      C(x,1.2,z,.1,.14,3.04,brown,8);
      if(i===0)N(2,k=>B(0,.47+1.34*k,z,5.8*t,.16,.18,clay));
      if(j===0)N(2,k=>B(x,.66+1.34*k,1.63,.18,.17,4.06*t,0xaa6836));
    }));
    B(0,2.77,.2,6,.22,6.6,0xd79b5e);B(0,3.48,-1,4,1.24,2.6,white);roof(0,4.3,-1,5,3);break;
  case 6:
    land(0,0xe3f7ff);forest();
    sides.forEach(a=>{
      const x=a*2.24,k=a<0?.23:.23+.9*t;
      B(x,.82,0,2.95,1.64,3,brown);
      N(3,i=>B(x+i-.98,1,1.515,.57,.53,.1,sand));
      const rise=1.73*Math.tan(k);
      // The gable closes the space below both sloping roof planes.
      N(20,i=>B(x,1.63+rise*(i+.5)/20,0,3.35*(1-i/20),rise*.055,2.98,brown));
      if(rise>.98)N(2,i=>B(x+(i-.5)*.71,1.63+.33*rise,1.505,.32,.31, .07,sand));
      sides.forEach(b=>{
        const r=1.73/cos(k);
        B(x+.865*b,1.63+.865*Math.tan(k),0,r,.23,3.63,0xbf9154).rotation.z=-b*k;
        const drop=a<0?0:Math.max(0,(t-.57)/.43);
        const offset=.865*(1+drop);
        if(drop<1)B(x+b*(offset+.23*sin(k)),1.63+(1.73-offset)*Math.tan(k)+.23*cos(k),0,r*(1-drop),.28,3.74,white).rotation.z=-b*k;
        if(drop>0){
          if(drop<1)N(4,j=>bead(x+b*1.96,1.58-1.42*((drop+j*.21)%1),1.53-j*.89,white,.114));
          S(x+b*1.99,.04,0,.49,.43*drop,1.74,white);
        }
      });
    });break;
  case 7:
    land();B(0,0,3.4,7.8,.04,1.64,0x4d95ac);
    N(11,i=>{const x=(i-5)*.54,height=3-t*((i*5)%7)*.32;
      B(x,height/2,0,.48,height,1.77,0xa89985);
      N(3,j=>{if(j+.74<height)B(x,j+.49,.9,.31,.52,.04,0x484b49)})});
    C(0,1.95,.68,1.07,1.08,3.9,grey);
    N(12,(i,a)=>{L(cos(a),3.86,.68+sin(a),.64*cos(a),4.93,.68+.64*sin(a),.042,ink);L(.64*cos(a),4.93,.68+.64*sin(a),0,5.22,.68,.035,ink)});
    if(t<.52)S(0,3.9,.68,1.08,1.36,1.08,0x45867a);
    break;
  case 8:{
    const y=-.18+t*1.04;
    sea(y);C(0,-.22,0,5.48,5.44,.44,sand,48);
    if(y>0)waves(y);
    sides.forEach(a=>{
      const x=a*1.63;
      for(const z of [-1.12,0,1.12]){
        const r=z?.178:.28;
        C(x,z?1.36:2.24,z,r*.84,r,z?2.72:4.48,clay);
        C(x,.265,z,r*1.02,r*1.05,.53,brown);
        if(z)B(x,2.76,z,.59,.13,.6,ink);
      }
      [1.03,2.26].forEach(h=>B(x,h,0,.23,.19,3.02,clay));
      C(x,4.3,0,.38,.25,.33,brown);
    });
    B(0,3.5,0,6.08,.3,.23,clay);B(0,3.99,0,.62,.92,.29,gold);B(0,3.99,.018,.54,.89,.31,ink);
    N(3,i=>B(0,3.8+i*.19,.18,.11,.09,.02,gold));
    N(24,i=>{const x=(i-11.5)*.31,y=4.72+.27*(x/3.72)**4;
      const arc=Math.atan(1.08*(x/3.72)**3/3.72);
      if(i&&i!==23)B(x,y-.17,0,.331,.4,.59,clay).rotation.z=arc;
      B(x,y+.13,0,.333,.2,.87,teal).rotation.z=arc;
      B(x,y+.24,0,.333,.07,.52,0x389784).rotation.z=arc;
    });break;
  }
  case 9:{
    land();const w=7.6-t*2.68;
    B(0,1.9,0,w,3.8,4,white);
    N(11,i=>C((i-5)*w*.096,1.5,2.07,.084,.1,3,brown));
    roof(0,3,0,w,4.6);roof(0,4,0,w*.94,4.45);
    N(3,i=>B(0,1.1,2.04+i*.04,w*.22,.97+i*.22,.12,brown));break;
  }
  case 10:
    sea();waves(0);
    sides.forEach(a=>{B(4*a,.57,0,2,1.14,3.4,grey);C(a*1.52,.87,0,.26,.32,1.74,grey)});
    N(21,i=>{const x=(i-10)*.41;if(Math.abs(x)<1.43*(1-t))return;
      let y=1.86-x*x*.037;B(x,y,0,.43,.27,1.72,brown);
      sides.forEach(a=>{C(x,y+.42,a*.78,.05,.06,.8,clay);B(x,y+.8,a*.78,.43,.08,.09,clay)})});break;
  case 11:
    land();sides.forEach(a=>{B(a*2.76,1.2,0,2,2.4,1.48,grey);
      N(5,i=>B(a*(3.7+i*.17),.97,-i*.58,.6,1.9,.64,0xa3967f))});
    N(13,i=>{const a=(i+.5)*p/13,offset=i===6?(1-t)*2:0;
      B(2*cos(a),1.3+2*sin(a)+offset,0,.47,.66,1.38,i===6?gold:sand).rotation.z=a-p/2});break;
  case 12:case 38:
    sea();waves(0);
    N(14,i=>{let x=(i-6.5)*.624,y=4.38+.31*sin(i);
      if(id===38){
        B(x,4.06,-1.51,.74,.39,2.15,0x555e58);
        B(x,.5,-1.83,.73,1,1.96,0x555e58);
        if(i<3 || i>10)B(x,2.03,-2.39,.74,3.89,.55,0x555e58);
      }else B(x,y*.5,-1.5,.74,y,1.42,0x555e58);
      if(id===38||Math.abs(x)<1.18)B(x,2,-.53,.63,4.5,.5,i%2?0xb7ecf5:0xe7ffff);
      else tree(x,y,-1.5,1,teal);
      S(x,.08,.08,.66,.3,.54,white)});
    if(id===12){L(-2,4.68,0,2,4.68,0,.06,sand);N(5,i=>B(i*.65-1.3,4.5,0,.12,.4,.05,white));bead(0,t*4.5,.08,gold,.24)}
    else bird(-2+3.53*t,2+sin(t*4),3.6-t*5.23,ink);
    break;
  case 13:
    land();forest();B(0,0,0,8,.05,2,blue);S(0,1,-.66,.92,.81,.56,brown);bead(.77,1.45,-.5,brown,.57);
    sides.forEach(a=>bead(.76,1.9,-.45+a*.38,brown,.19));
    sides.forEach(a=>{
      sides.forEach(b=>C(a*.54,.43,-.66+b*.31,.146,.18,.85,brown));
      bead(1.14,1.56,-.5+a*.24,ink,.073);
    });
    S(1.28,1.37,-.49,.29,.21,.26,sand);bead(1.56,1.4,-.49,ink,.11);
    tree(2.8,0,-2.7,4.4);
    S(Math.min(-3.4+8*t,.72),.24,0,.6,.22,.19,0xff916d);
    bead(-3.42+t*6.21,.45+.75*sin(t*p),-t*t*2.76,gold,.22);break;
  case 14:case 17:{
    land(-.52,0x8b603c);
    const fuji=id===17,clr=fuji?0x4373a4:0x589448;
    N(12,j=>{const y=j*.4,r=4.68-j*.335;
      const color=j>=9&&fuji?white:clr;
      const cut=Math.min(1,t*2.5);
      // Remove a sector of the mountain to expose the cross section without flattening it.
      h.mesh(0,y,0,'Cylinder',[r-.335,r,.4,32,1,false,p*cut/2,p*(2-cut)],color);
      if(cut>.96)B(0,y,-.06,2*r-.32,.399,.12,j>=9&&fuji?white:fuji&&j===3?brown:color);
    });
    if(fuji){
      L(-.9,3.8,0,.5,1.54,0,.15,blue);L(.5,1.54,0,3.6,.66,0,.17,blue);
      N(9,i=>B(2.75+i*.16,.15,.04,.075,1.16,.12,0x81eeff));
      S(3.35,-.47,.38,1.27,.06,1,0x26d0da);
      const u=Math.max(0,(t-.40)/.60);
      const [x,y]=u<.33?[-.9+1.4*u/.33,3.8-2.26*u/.33]:u<.8?[.5+(u-.33)*3.1/.47,1.54-(u-.33)*.88/.47]:[3.6,.66-(u-.8)*5];
      bead(x,y,.28,0x2ccffe,.22);
    }else N(4,i=>{L(-3,.1,.12,1+i*.51,.35,.12,.13,ink);L(i-1,.26,.12,i-2,1.58+.42*i,.12,.105,sand);
      N(4,j=>R(i-2+j*.24,1.6+i*.36-j*.28,.17,.16,0xceeeff))});
    break;
  }
  case 15:
    land();forest();C(0,1.49,0,.18,.34,2.98,brown);
    S(0,2.88,0,1.49,1.47,1.49,green);S(.72,3.55,-.44,1.01,1.19,1.13,teal);
    L(0,1.37,0,-1.94,1.63,.84,.11,brown);
    N(24,(i,a)=>{if(i>23-t*19)return;bead(1.44*cos(a),2.31+i%6*.21,1.44*sin(a),clay,.17)});
    bird(-1.66,1.9,.81,ink);bead(-1.38,2.21,.82,0xa44a2b,.17);break;
  case 16:case 34:{
    const flower=id===34;
    land(-.3,flower?0x5facc4:gold);
    B(0,2.15,0,5.64,4.9,.44,flower?white:0x7d421e);
    if(!flower){
      for(const a of sides){
        B(2.76*a,2.15,.21,.17,4.96,.17,gold);
        B(0,2.15+2.38*a,.21,5.54,.17,.17,gold);
      }
      O(0,2.15,.29,2.09,.052,gold);
      bead((t-.5)*6.58,4.97,.84,white,.27);
    }
    N(12,(i,a)=>{
      const c=flower?[clay,0x238774,0x179bcc,gold][i%4]:new THREE.Color().setHSL((t*.45+i/22)%1,.64,.72).getHex();
      const x=1.19*sin(a),y=2.15+1.19*cos(a);
      if(flower)S(x,y,.221,.25,.873,.009,grey).rotation.z=-a;
      S(x,y,flower?.219+(1-t)*2.52:.24,.227,.85,flower?.036:.08,c).rotation.z=-a;
    });
    S(0,2.15,.223,.36,.36,.038,gold);break;
  }
  case 22:{
    sea();waves(0);
    const shell=[S(0,1.95,0,2.85,1.94,.49,0x916047)];
    N(15,(i,a)=>{
      shell.push(S(.19*sin(a),1.97+.09*cos(a),.19+i*.024,2.69-i*.139,1.82-i*.097,.22,
        new THREE.Color().setHSL((i*.037+.41+t*.28)%1,.43,.75).getHex()));
    });
    N(7,i=>shell.push(S(-1.97+i*.52,2.83+.39*sin(i*.47),.5,.115,.105,.068,ink)));
    N(7,i=>shell.push(S(.28,1.96,-.13-.057*i,2.63-.28*i,1.71-.185*i,.26,
      i%2?0x875330:0xab7554)));
    G(...shell).rotation.y=(1-t)*p;break;
  }
  case 18:
    land();B(0,.1,0,6.7,.21,5.3,grey);
    N(6,i=>{let z=i-2.5;
      sides.forEach(a=>{B(3.2*a,1.45,z,.22,2.8,.24,clay);L(3.2*a,2.85,z,3.2*a*(1-t),2.85+1.8*t,z,.093,brown);
        B(1.33*a,.61,z,1.12,.79,.71,teal)});
      B(0,2.85,z,6.55,.15,.13,brown)});
    break;
  case 19:
    sea();waves(0);
    B(0,.12,0,2.8+3.5*t,.42,4.6,grey);
    N(18,i=>{if(i>4+t*13)return;const x=i%3-1,z=Math.floor(i/3)*.69-1.89;
      B(x*(.87+1.25*t),1,z,.84+.8*t,1.3+i%3*.56,.66,i===17?gold:0xa09383)});
    break;
  case 20:{
    land();let x=0,z=0;
    N(10,i=>{const a=i*p/2,r=1+Math.floor(i/2),X=x+r*Math.round(cos(a)),Z=z+r*Math.round(sin(a));
      L(x,.2,z,X,.2,Z,.11,i<10*t?gold:grey);
      if(t<1)B((x+X)/2,.19+.9*(1-t),(z+Z)/2,Math.abs(X-x)+.13,1.79*(1-t)+.05,Math.abs(Z-z)+.13,0xc3b8a3);
      x=X;z=Z});
    break;
  }
  case 21:
    sea();waves(0);K(0,.92,-3.23,1.91,2.33,teal,16);
    C(-2,.01,2.73,1.64,1.77,.33,green,18);boat(2-2*t,.28,1+2.3*t);gate(-2,2.73,1.06);break;
  case 23:
    land();N(6,i=>{const r=2.99-.277*i,c=i%2?green:0x2795b8;
      C(0,i*.145,-1.94,r,r,.2,c,48);
      B(0,i*.145,1.16,2*r,.2,5.69-.37*i,c)});
    N(30,(i,a)=>{const r=1.35;tree(cos(a)*r,.8,sin(a)*r-1.9,.35+i%3*.1)});
    N(24,i=>tree((i%6-2.5)*.45,.8,.12+Math.floor(i/6)*.61,.4));break;
  case 24:
    land(-.7,brown);B(0,1,-1.65,7,3,3.26,0x93704e);
    S(0,.91,.06,2.48,1.21,.28,0x453225);
    N(2,i=>{const x=i?-1:1+2*t,y=i?.36:.59+2*t,r=i?.37:.59;
      S(x,y,.57,r*1.2,r,r,ink);bead(x-.43,y+.34,.57,ink,r*.8);
      sides.forEach(a=>S(x-.43+a*.13,y+r*1.49,.57,.11,.36,.11,ink))});
    N(7,i=>R(1.71,.06+.36*i,.64,.12+t*.39,0xb28a54));break;
  case 25:
    land();N(3,i=>sides.forEach(a=>{C((i-1)*2.58,.01,a*1.4,.49,.49,.04,brown);
      if(t>.01)C((i-1)*2.58,t*2.45,a*1.4,.27,.32,t*4.9,0x9d6131)}));break;
  case 26:case 32:{
    land();N(7,i=>{const z=i-3,y=3.52-i*.49;
      B(0,y/2,z,7.33,y,1.06,t>.79||id===32?0x83b24f:0xae7649);
      B(-.94,y,z,1.8,.08,1,t>i/12?blue:sand);
      if(i<6 && t>(i+1)/12)B(-.94,y-.24,z+.54,1.8,.49,.07,blue);
      if(i<6 && id===32 && t>.55)B(2,y-.24,z+.54,.51,.49,.08,0x24ddff);
      if(id===32){B(2,y,z,.51,.09,1.01,t>.55?0x24ddff:grey);if(i%2===0)house(-2.7,y,z,1.16,grey)}
      else N(5,j=>{bead(-1.54+j*.32,y+.1,z,gold,.098);if(t<.74)bead(-1.51+j*.3,y+.14,z+t*.8,brown,.1)});
    });
    if(id===26&&t>.78)N(24,i=>K(1+(i%4)*.67,3.85-Math.floor(i/4)*.49,-3+Math.floor(i/4),.14,.71,0x43942c));
    break;
  }
  case 27:
    land();B(0,.01,0,2.21,.05,9,blue);
    if(t<.62)boat(0,.33,3.88-10.4*t);
    else {B(0,.1,0,2.36,.18,9,0xacce72);B(0,1.38,0,5,2.43,3,white);roof(0,2.8,0,5.35,4);
      N(7,i=>C(i*.8-2.4,1.4,1.63,.09,.1,2.68,clay))}break;
  case 28:
    land(0,0xe8b45f);
    N(42,i=>{
      const r=5.01*(1-i/42);
      const m=C(0,.054+i*.108,0,r-.098,r,.108,i%3===1?0xf1bc62:0xffd381,4);
      m.rotation.y=p/4;
    });break;
  case 29:
    sea(.22+t*.69);waves(.22+t*.69);
    C(0,.14,0,5.36,5.51,.55,sand,48);
    C(0,1,0,1.5,2.82,1.56,0x8b8c61,18);
    N(16,(i,a)=>house(1.91*sin(a),1.28,1.91*cos(a),.76+i%3*.14,ink));
    B(0,2.29,0,2.14,1.3,2.4,grey);roof(0,3.15,0,2.2,2.4);
    C(0,3.7,0,.43,.47,1.45,sand,8);K(0,4.91,0,.57,1.58,ink,8);break;
  case 30:
    sea(-.12);N(13,(i,a)=>{const x=cos(a)*i*.26,z=sin(a)*i*.26,r=.49+t*(1+i%4*.53);
      L(x,0,z,x,r,z,.135,clay);
      sides.forEach(s=>{L(x,r*.4,z,x+.43*s,r,z,.1,clay);bead(x+s*.43,r,z,0xffbc99,.16)})});
    N(5,i=>{
      const x=(i-2)*1.52,y=2.12+i%2;
      S(x,y,1,.5,.25,.15,gold);bead(x+.27,y+.05,1.12,ink,.046);
      sides.forEach(j=>S(x-.52,y+.1*j,1,.21,.081,.063,clay).rotation.z=-j*.57);
    });break;
  case 31:
    land();N(9,i=>{const x=i-4,y=1.07+.76*cos(i*1.62),z=-1.8*sin(i);
      C(x,y*.5,z,1,1.42,y,0x589746,9);B(x,y+.73,z,1,1.6,1,grey);
      N(4,j=>B(x-.37+j*.25,y+1.59,z+.4,.14,.23,.17,sand));
      if(i<8)L(x,y+.58,z,x+1,1.65+.76*cos((i+1)*1.62),-1.8*sin(i+1),.43,0xb28d60);
      if(i<=t*8)N(3,j=>bead(x+.1*j,y+2+.47*j,z,0xe0e0dc,.25+j*.075))});break;
  case 33:{
    sea();C(0,.63,0,1.52,1.85,1.42,grey,4);
    const c=new THREE.Color(0xb86532).lerp(new THREE.Color(0x53beaa),t);
    C(0,2.52,0,.56,1.02,2.38,c);bead(0,4,0,c,.54);
    N(7,i=>{const a=i*p/6;L(.4*cos(a),4+.4*sin(a),0,.97*cos(a),4+.97*sin(a),0,.055,c)});
    L(-.49,3.5,0,-1.15,5,0,.195,c);K(-1.15,5.34,0,.23,.66,gold);
    B(.68,3.04,.41,.8,1.14,.26,c).rotation.z=-.32;break;
  }
  case 35:
    land();B(0,.59,0,7,1.22,3,sand);B(0,0,3,4.9,.03,2.96,blue);
    N(5,i=>N(7,j=>{let r=.59-j*.071;C((i-2)*1.31,1.42+j*(i===2?.404:.29),i%2,.89*r,r,.45,0x976341,10)}));
    bead((t-.5)*8,4.57,-2.01,gold,.67);break;
  case 36:
    land(0,0xd58d61);B(0,2.43,-2.75,7.2,5.06,2.31,0xb96d52);
    N(6,i=>C(i*.86-2.15,1.74,-1.29,.19,.22,3.63,sand));
    B(0,3.43,-1.24,5.17,.32,.64,sand);K(0,4.1,-1.51,1.08,1.25,sand,8);B(0,1.12,-1.58,1.16,2.25,.18,ink);
    sides.forEach(a=>N(5,i=>{
      const stone=R(a*(1.64+1.69*t),i*.88+.37,1.81+.11*sin(i),1.54,0xc87854);
      stone.scale.set(.92,.83,1.08);
      stone.rotation.y=i*.59;
    }));break;
  case 37:
    land(0,0xd6b15e);N(32,i=>K((i%8)*.82-2.65+2*t,.21,-2.22+Math.floor(i/8)*1.1,.13,.52,green));
    N(9,i=>{const x=(i%3-1)*1.48+4*t-2,z=Math.floor(i/3)*1.28-.32;
      S(x,.7,z,.61,.36,.32,brown);bead(x+.51,.83,z,ink,.29);
      sides.forEach(a=>{C(x+a*.28,.31,z,.07,.09,.61,ink);L(x+.53,.93,z,x+.52,1.24,z+a*.29,.048,sand)})});break;
  case 39:
    land();sides.forEach(a=>{const x=a*2,r=a>0?1.9:1;
      S(x,.88,-.27,1.51,.82,1.27,teal).rotation.x=a>0?-.18:.03;
      for(const b of sides){
        C(x+.88*b,.34,-.8,.25,.31,.69,green);
        bead(x+b*.21,1+r,1.35,ink,.056);
      }
      L(x,.74,.85,x,.7+r,.99,.25,green);bead(x,.88+r,1.06,green,.39);
      sides.forEach(b=>C(x+b*.91,.34,.63,.25,.31,.69,green));
      L(x-.99,0,1.87,x-.99,3.54,1.87,.066,brown);
      L(x-.99,1.48+1.73*t,1.87,x,1.48+1.73*t,1.64,.048,green);
      S(x,1.48+1.73*t,1.64,.52,.097,.38,0xa9cf31)});break;
  case 40:
    sea();waves(0);bridge(0,.04,0,2.27,sand);B(0,2.57,0,8,.31,2,white);
    sides.forEach(a=>{B(a*3.23,1.28,0,2.2,2.58,2,sand);N(7,i=>house(i-3,2.72,a*.69,.96,clay))});
    boat(0,.25,3.69-t*7.38);break;
  case 41:
    sea();N(7,i=>bridge((i-3)*1.33,.19,0,.581,grey));B(0,.91,0,9.44,.32,1.31,grey);
    N(8,i=>B((i-3.5)*1.33,.23,0,.28,.46,1.04,grey));
    B(0,1.6+t,0,6,1.06,1.52,clay);roof(0,2.35+t,0,6.66,2.22);
    N(7,i=>B((i-3)*.86,1.63+t,.78,.52,.64,.07,teal));break;
  case 42:
    sea(.16+t*.53);waves(.16+t*.53);N(19,(i,a)=>{if(i!==0)C(2.76*sin(a),1.25,2.76*cos(a),.46,.94,2.47+1.34*cos(i*3.5),teal,7)});
    C(0,.25+t*.53,0,1.99,2,.19,0x54d9da,36);B(0,.28+t*.51,2.54,.72,.14,2.1,blue);break;
  case 43:
    land();N(9,i=>{const r=i<6?5.45-i*.49:1.83-(i-6)*.43;
      C(0,.245+i*.47,0,r*.98,r,.47,i===Math.round(8*t)?gold:grey,i<6?4:32).rotation.y=p/4;
      if(i>=6)N(12,(j,a)=>K((r-.19)*sin(a),.73+i*.47,(r-.19)*cos(a),.16,.54,ink,8))});
    K(0,4.89,0,.79,1.57,0xa38f6e);break;
  }
};

// Batch the masonry, mouldings and roof tiles into one coloured surface.
// Both study models also work in the software renderer without texture files.
window.ExhibitMesh = function(root) {
  const vertices=[], colors=[], cache=new Map();
  let section=Infinity;
  function face(color,...points){
    if(section!==Infinity){
      const clipped=[];
      let p=points.at(-1);
      for(const q of points){
        if((p[2]>section)!==(q[2]>section)){
          const a=(section-p[2])/(q[2]-p[2]);
          clipped.push([p[0]+(q[0]-p[0])*a,p[1]+(q[1]-p[1])*a,section]);
        }
        if(q[2]<=section)clipped.push(q);
        p=q;
      }
      points=clipped;
    }
    if(points.length<3)return;
    if(!cache.has(color))cache.set(color,new THREE.Color(color));
    const {r,g,b}=cache.get(color);
    for(let j=2;j<points.length;j++){
      vertices.push(...points[0],...points[j-1],...points[j]);
      colors.push(r,g,b,r,g,b,r,g,b);
    }
  }
  function box(x,y,z,w,h,d,col,bevel=0){
    const corners=[[-1,1],[1,1],[1,-1],[-1,-1]];
    const lo=corners.map(([a,b])=>[x+w*.5*a,y-h*.5,z+d*.5*b]);
    const hi=corners.map(([a,b])=>[x+(w*.5-bevel)*a,y+h*.5,z+(d*.5-bevel)*b]);
    corners.forEach((_,i)=>{
      const j=(i+1)%4;
      face(col,lo[i],lo[j],hi[j],hi[i]);
    });
    face(col,...hi);face(col,...lo.reverse());
  }
  // u is to the right along the facade, v is out from its centre.
  function facade(x,z,side) {
    const ca=[1,0,-1,0][side],sa=[0,1,0,-1][side];
    return (u,y,v)=>[x+ca*u+sa*v,y,z+ca*v-sa*u];
  }
  function finish(){
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    const material=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.88});
    const building=new THREE.Mesh(geometry,material);
    building.castShadow=building.receiveShadow=true;
    root.add(building);
    vertices.length=colors.length=0;
    return building;
  }
  return {face,box,facade,finish,cut:z=>{section=z}};
};

function himejiKeep(h,t) {
  const {root,cyl,ball,line,rock}=h,{face,box,facade,cut,finish}=ExhibitMesh(root);
  const cream=0xfff8e9, wood=0x835035, dark=0x47311f, tiles=0x354056,
    edge=0xbfc9d3,roofCap=0x232c3b,plaster=0xeee8df;
  const signs=[-1,1],sides=[0,1,2,3];
  const stones=[0x958571,0x7b7061,0x776957,0xa9987f,0x695e51,0x938372,0xb6a586,0x716b61];
  let seed=177;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  const choose=list=>list[Math.floor(random()*list.length)];
  function wall(x,z,y0,y1,w,d,batter){
    const n=Math.ceil((y1-y0)/.24);
    box(x,(y0+y1)/2,z,w+2*batter,y1-y0,d+2*batter,0x4b443d,batter);
    for(const side of sides){
      const p=facade(x,z,side);
      for(let j=0;j<n;j++){
        const a=j/n,b=(j+1)/n,l=(side%2?d:w)*.5+(1-a)*batter;
        const v=(side%2?w:d)*.5+(1-a)*batter;
        const low=y0+(y1-y0)*a,high=y0+(y1-y0)*b-.012;
        let u=-l;
        while(u<l-.04){
          const end=Math.min(l,u+.21+random()*.38),out=.012+random()*.028;
          const x1=u*(1-batter/n/l),x2=end*(1-batter/n/l);
          const rise=random()*.024,slope=out+v-batter/n;
          face(choose(stones),p(u,low,v+out),p(end-.018,low,v+out),p(x2-.03,high-rise,slope),p(x1+.014,high,slope));
          u=end;
        }
      }
    }
  }
  function facadeWindows(x,z,y,w,d,h,count,warm){
    for(const side of sides){
      const p=facade(x,z,side),width=side%2?d:w,v=(side%2?w:d)/2;
      const n=side%2?Math.ceil(count*.74):count;
      for(let i=0;i<n;i++){
        const u=width*.9*((i+.5)/n-.5),r=Math.min(.12,width*.225/n),a=y+h*.27,b=y+h*.75;
        const pane=(left,right,depth,color)=>face(color,p(left,a,depth),p(right,a,depth),p(right,b,depth),p(left,b,depth));
        pane(u-r,u+r,v+.008,0x332c28);
        const glow=warm&&((i+side)%3!==1);
        for(let j=-1;j<=1;j++)pane(u+(j*.61-.19)*r,u+(j*.61+.19)*r,v+.012,glow?0xffbd53:0x967655);
      }
    }
  }
  // Broad hip roofs with shallow tile channels and lifted, white-trimmed eaves.
  function roof(x,z,y,w,d,height,ridge=0,collar=0){
    const W=w/2,D=d/2,tip=Math.min(height*.45,.14);
    for(const side of sides){
      const p=facade(x,z,side),end=side%2,span=end?D:W,v=end?W:D;
      const n=Math.ceil(span*15);
      function section(u,up){
        const X=u*(span+((end?collar:ridge)-span)*up);
        const V=v+((end?ridge:collar)-v)*up;
        return p(X,y+height*(.65*up+.35*up*up)+tip*(u**6)*(1-up),V);
      }
      for(let j=0;j<n;j++){
        const u=2*j/n-1,r=2*(j+1)/n-1;
        const a=section(u,0),b=section(r,0);
        const down=(p,a)=>[p[0],p[1]-a,p[2]];
        face(cream,down(a,.072),down(b,.072),b,a);
        face(roofCap,down(a,.024),down(b,.024),b,a);
        for(const k of [0,.50]){
          const l=section(u,k),m=section(r,k),v=section(r,k+.50),w=section(u,k+.50);
          face(j%2?tiles:0x44516a,l,m,v,w);
          const e=section(u+.013,k),g=section(u+.013,k+.50);
          face(j===0?edge:0x708096,[l[0],l[1]+.008,l[2]],[e[0],e[1]+.008,e[2]],[g[0],g[1]+.008,g[2]],[w[0],w[1]+.008,w[2]]);
        }
      }
    }
    if(collar)return;
    box(x,y+height,z,Math.max(.14,ridge*2+.13),.088,.10,roofCap);
    for(const s of signs)box(x+s*ridge,y+height+.075,z,.088,.16,.08,tiles,.019);
  }
  function gable(x,z,y,w,h,side){
    const p=facade(x,z,side);
    face(cream,p(-w,y,0),p(w,y,0),p(0,y+h,0));
    for(let j=-3;j<=3;j++){
      const x=j*w*.105;
      face(wood,p(x-.017,y+.02,.012),p(x+.017,y+.02,.012),p(x+.017,y+h*.45,.012),p(x-.017,y+h*.45,.012));
    }
    for(const s of signs){
      const points=(u,v,off)=>p(s*w*u,y+h*(1-u)**1.35+off,v);
      for(let j=0;j<6;j++){
        const a=j/6,b=(j+1)/6;
        face(tiles,points(a,.12,.066),points(b,.12,.066),points(b,-.42,.066),points(a,-.42,.066));
        face(roofCap,points(a,.12,.066),points(b,.12,.066),points(b,.12,.011),points(a,.12,.011));
        face(edge,points(a,.12,.011),points(b,.12,.011),points(b,.12,-.023),points(a,.12,-.023));
      }
    }
  }
  function turret(x,z,y,w,d,levels){
    for(let i=0;i<levels;i++){
      const a=y+.49*i,W=w-.24*i,D=d-.22*i;
      box(x,a+.25,z,W,.50,D,plaster);
      facadeWindows(x,z,a,W,D,.46,Math.round(W*2.4),false);
      roof(x,z,a+.46,W+.41,D+.42,i===levels-1?.43:.31,W*.27);
    }
  }
  cyl(0,-.1,0,5.36,5.48,.26,0x534d40,80);
  wall(.9,-.35,.02,2,3.7,3.26,.53);
  wall(-2.14,-.86,.03,1.52,2.01,3.54,.40);
  wall(-2.08,1.55,.03,1.12,2.27,1.45,.36);
  wall(.5,2.27,.03,.74,4.58,.88,.35);
  wall(.25,-2.8,.03,1.22,2.95,1.06,.27);
  turret(-2.22,-1.88,1.52,1.50,1.22,3);
  turret(-2.2,.15,1.52,1.66,1.39,3);
  turret(-2.06,1.63,1.12,1.71,1.05,2);
  turret(.31,-2.8,1.22,2.99,.95,1);
  turret(.5,2.34,.74,4.67,.74,1);
  turret(-2.18,-.84,1.52,.98,1.34,1);
  for(const s of signs){
    box(-.79+s*.48,.43,3.15,.16,.86,.41,plaster);
    box(-.79+s*.197,.43,3.16,.38,.84,.29,wood);
    for(let j=0;j<4;j++)box(-.79+s*(.04+j*.1),.45,3.314,.024,.79,.024,dark);
  }
  box(-.79,.83,3.16,1.13,.1,.46,dark);
  roof(-.79,3.14,.93,1.58,.92,.34,.48);
  for(let j=0;j<5;j++)box(-.79,.14-.026*j,3.56+.15*j,1.12,.07,.16,0xb7ad98);
  // A cross section of the main keep. Fold back the shell, preserving
  // the inside floors and the two main posts up to the fifth floor.
  const X=.90,Z=-.35;
  const floors=[2,2.73,3.39,3.96,4.65,5.31,5.98];
  const widths=[3.58,3.39,2.78,2.78,2.28,1.78];
  {
    for(let i=0;i<6;i++){
      const w=widths[i],b=floors[i],h=floors[i+1]-b;
      box(X,b+.045,Z-.42,w-.04,.088,.95,wood);
      box(X,b+.055,Z+.065,w-.04,.055,.048,i===2?0xffb71d:0xffd082);
      box(X,b+h*.50,Z-.60,w-.12,h,.05,0x66412f);
      for(const s of signs)box(X+s*(w*.5-.14),b+.50*h,Z-.08,.088,h,.105,wood);
      if(i<5)for(let j=0;j<7;j++)box(X+(i%2?1:-1)*(.65-j*.072),b+.11+j*.08,Z-.18,.115,.065,.25,0xe2a060);
    }
    for(const s of signs)box(X+s*.32,3.67,Z-.32,.14,3.34,.14,0xb9763a);
  }
  finish();
  // Only the shell is cut. Reuse the floors, trees and outbuildings.
  let shell;
  root.userData.updateExhibit=value=>{
    if(shell)Diorama.dispose(shell);
    cut(Z+2.08*(1-value));
    for(let i=0;i<6;i++){
      const y=floors[i],w=widths[i],d=w*.86,h=floors[i+1]-y;
      box(X,y+h/2,Z-d/2+.04,w,h,.08,plaster);
      box(X,y+h/2,Z+d/2-.04,w,h,.08,cream);
      for(const s of signs)box(X+s*(w/2-.04),y+h/2,Z,.08,h,d,cream);
      if(i!==2){
        facadeWindows(X,Z,y,w,d,h,Math.round(w*2.24),true);
        const H=[.24,.75,0,.29,.27,.63][i],collar=(widths[i+1]||0)*.49;
        roof(X,Z,y+h-.055,w+.61,d+.57,H,collar||w*.31,collar*.86);
        if(i!==0){
          for(const s of signs){
            if(i===3){
              for(const k of signs)gable(X+k*.75,Z+s*(d/2+.22),y+h,.58,.41,s>0?0:2);
            }else gable(X,Z+s*(d/2+.22),y+h,w*.38,H*.89,s>0?0:2);
            if(i===1||i===4)gable(X+s*(w/2+.22),Z,y+h,d*.35,H*.89,s>0?1:3);
          }
        }
      }
    }
    cut(Infinity);
    shell=finish();
  };
  root.userData.updateExhibit(t);
  for(let i=0;i<65;i++){
    const a=i*2.4,r=4.55+random()*.45;
    if(Math.abs(r*Math.cos(a)+.79)<.72&&Math.sin(a)>0)continue;
    const m=rock(r*Math.cos(a),.087,r*Math.sin(a),.25+random()*.25,choose(stones));
    m.scale.y=.47+random()*.6;m.rotation.y=a;
  }
  for(const [x,z,s] of [[-3.7,-1.9,1.4],[-3.85,1,1.67],[-2.71,3.15,1.24],[1.95,3.57,.93],[3.55,1.5,1.68],[3.56,-1.88,1.31],[.22,-4.04,1.28]]){
    line(x,.03,z,x-.14,s,z,.067,0x493526);
    for(let i=0;i<7;i++){
      const a=i*2.46,b=s*(.38+i*.103),r=s*.42*(1-i*.094);
      const u=x-.14+r*Math.cos(a),v=z+r*Math.sin(a);
      line(x-.1,b-.23,z,u,b,v,.034,0x533822);
      ball(u,b,v,s*.31,s*.108,s*.27,choose([0x5d712d,0x677e38,0x3a571e,0x394a23]));
    }
  }
}
