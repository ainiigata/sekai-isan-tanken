(() => {
  "use strict";
  const q=window.TankenQuestions;
  const pairs=[[8,29],[28,23],[17,75],[67,111],[51,124],[26,59],[2,1],[3,72],[38,95],[31,119],[40,56],[30,70],[11,91],[13,37]];
  const from=(root)=>s=>root.querySelector(s);
  function top(api,s){
    const {icon,title}=api;
    return `<div class="adv-head">
      <a href="#adventure">${icon("ArrowLeft",18)}3D 一覧</a>
      <h1>${s?title(s):"大きさくらべ"}</h1>
      <a href="#globe">${icon("Globe",20)}地球ぎ</a>
      </div>`;
  }
  function btn(name,label,icon=""){
    return `<button type="button" class="adv-btn" data-tool="${name}">${icon}${label}</button>`;
  }
  function link(to,label,icon=""){
    return `<a class="adv-btn" href="#${to}">${icon}${label}</a>`;
  }
  const range=(id,label,left,right,initial)=>`<div class="adv-slider"><span>${left}</span>
    <input type="range" id="${id}" aria-label="${label}" value="${initial}" min="0" max="100"><span>${right}</span></div>`;
  function setupStage(root,api,pose){
    const $=from(root),canvas=$("canvas");
    const stage=createStage(canvas,api.notify,{...pose,lite:api.read("lite",false)});
    const btn=$('[data-tool="lite"]');
    if(btn){
      btn.setAttribute("aria-pressed",String(!stage.gl));
      btn.textContent=api.read("lite",false)?"ふつうの 表示":stage.gl?"軽くする":"軽い表示中";
      btn.disabled=!stage.gl&&!api.read("lite",false);
    }
    return stage;
  }
  function diagram(id,t,mode,repair,pano){
    if(mode==="repair")return Diorama.build(id,t,(i,t,{land,cyl,box,ball})=>{
      land(0,0xf1d292);
      cyl(0,3.54,0,.82,1,3.2,0xdb4823);
      const cut=x=>{
        cyl(x,.98,0,1,1.1,1.96,0x824633);
        for(let i=0;i<8;i++){
          const a=.69*Math.sin(i*1.8);
          ball(x+Math.sin(a),.32+i*.17,Math.cos(a),.115,.11,.13,0x42362a);
        }
      };
      cut(repair===0?0:2.86);
      if(repair===2){
        cyl(0,.98,0,1,1.1,1.96,0xe57c30);
        cyl(0,1.95,0,1.045,1.045,.1,0xffcf44);
      }
    });
    if(mode==="inside")return Diorama.build(id,t,(i,t,{box,line,mesh})=>{
      // Flat cut face at z=0 keeps the tunnels visible when the section rotates.
      const cross=new THREE.Shape();
      cross.moveTo(-3.55,0);cross.lineTo(3.55,0);cross.lineTo(0,4.5);cross.closePath();
      mesh(0,0,-1.7,"Extrude",[cross,{depth:1.7,bevelEnabled:false}],0xf0bc64);
      box(0,-.4,-.85,7.12,.8,1.7,0xa76535);
      for(const [x,y] of [[.35,1.9],[-.54,1.12],[-.39,-.37]])box(x,y,.075,.86,.37,.15,0x36363e);
      line(-2.67,1.12,.04,-.39,-.37,.04,.074,0x543f27);
      line(-2.02,.70,.04,.35,1.9,.04,.085,0x82542b);
      line(-1.22,1.12,.04,-.54,1.12,.04,.07,0x82542b);
    });
    const model=Diorama.build(id,t);
    if(pano){
      const marker=Diorama.build(id,t,(i,x,{torus})=>{
        const ring=torus(i===40?0:2.47,i===40?.16:1.76,i===40?3.69-7.38*t:0,i===40?1.05:1.48,.085,0xffb600);
        ring.rotation.x=Math.PI/2;
      });
      model.add(marker);
    }
    return model;
  }
  // Short original filtered-noise effects. No microphone or remote calls.
  function listen(type,angle){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    const ctx=new AC(),rate=ctx.sampleRate,buffer=ctx.createBuffer(1,Math.floor(rate*2.5),rate),wave=buffer.getChannelData(0);
    for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1;
    const src=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),gain=ctx.createGain();
    src.buffer=buffer;eq.type="lowpass";eq.frequency.value=type==="水"?2300:490;
    pan.pan.value=Math.cos(angle*Math.PI/180);
    const now=ctx.currentTime;
    gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.26,now+.5);gain.gain.linearRampToValueAtTime(0,now+2.4);
    src.connect(eq).connect(gain).connect(pan).connect(ctx.destination);src.start();
    const stop=()=>{if(ctx.state!=="closed")ctx.close().catch(()=>{})};
    src.onended=stop;
    return {stop,move:n=>{if(ctx.state==="running")pan.pan.setTargetAtTime(n,ctx.currentTime,.025)}};
  }
  function explore(root,api,s){
    const {icon,read,write,title}=api,id=s.id, $=from(root), data=STUDY[id];
    const [left,right,help]=(id<44?firstLabels:worldLabels)[id], [category,prompt]=q[id];
    const partner=pairs.find(ns=>ns.includes(id))?.find(x=>x!==id) ||
      api.sites.find(o=>o.id!==id&&q[o.id][0]===category).id;
    const next=api.sites.find(o=>o.id===partner);
    let t=({2:0,8:.94,14:.76,17:.12,28:.07,23:.24,29:.07,7:1,35:.21,67:.875})[id]??.36;
    const special=id===8?btn("repair","はしらを 直す",icon("Puzzle",17)):id===28?btn("inside","中の 部屋",icon("Eye",17)):"";
    const respect=[7,120,125].includes(id);
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pano=[40,65].includes(id)&&location.hash.endsWith("-pano");
    if(pano)t=.1;
    const pending=api.pendingQuiz(id);
    const solar=id===67,castle=id===2;
    const copy=castle?"外からは五重。中は何階？":prompt;
    const country=s.country?s.pref:"日本　"+s.pref;
    const name=s.name.replace(/(の|・|と|川|島々|原生)/gu,"$1<wbr>").replace(/(国立|宮殿|修道院|植物園|歴史地区|岩塩坑|洞窟群)/gu,"<wbr>$1");
    const long=s.name.length>9?"long":s.name.length>5?"middle":"short";
    const illustration=castle?"exhibit-himeji":solar?"solstice":"";
    const playLabel=castle?"中をのぞく":respect?"様子を見る":category==="光"?"光を動かす":"動かしてみる";
    const arc=`<div class="ex-time">
        <div class="ex-sun-title">太陽を動かそう</div>
        ${btn("demo","",icon("Play",24,"currentColor"))}
        <div class="ex-arc">
          <svg aria-hidden="true" viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M2 58 Q500 -49 998 58" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/></svg>
          <span class="ex-daylight">${icon("Sun",24)}</span>
          <output for="flow" class="ex-clock"></output>
          <input id="flow" type="range" min="0" max="100" value="${100*t}" step=".5" aria-label="太陽の時刻">
          <div class="ex-ticks"><span>朝</span><span>昼</span><span>夕方</span></div>
        </div>
      </div>`;
    const layers='<svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>';
    const zoomOut='<svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><circle cx="10" cy="10" r="7.5"/><path d="M6 10h8m2 6 6 6"/></svg>';
    const views=`<div class="ex-move">
      ${btn("turn","回転",icon("RefreshCw",27))+btn("in","拡大",icon("ZoomIn",27))+btn("out","縮小",zoomOut)+btn("bird","上から",layers)}
    </div>`;
    root.innerHTML=`<section class="adv exhibit ${solar?"ex-solar":""}" data-site="${id}" data-kind="${category}">
      <div class="adv-lab">
        ${solar?`<div class="ex-clouds" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 800 480" preserveAspectRatio="none">
            <filter id="ex-wisps"><feTurbulence type="fractalNoise" baseFrequency=".006 .037" numOctaves="4" seed="28"/>
            <feColorMatrix type="saturate" values="0"/></filter>
            <rect width="100%" height="100%" filter="url(#ex-wisps)"/></svg></div><div class="ex-orb" aria-hidden="true"></div>`:""}
        <div class="ex-scene">
          <div class="ex-copy ${long}">
            ${solar?`<h1>光のヘビは、<br>いつ現れる？</h1><p class="ex-place">${country}　${name}</p>`:
            `<p class="ex-place">${country}</p>
             <h1>${name}</h1>
             <p class="ex-question">${copy}</p>
             <button class="ex-demo" data-tool="demo"><span>${playLabel}</span>${icon("ArrowRight",24)}</button>`}
          </div>
          <div class="adv-viewport" data-env="${category}">
            <canvas tabindex="0" role="img" aria-label="${s.name}の 学習用模型。指や矢印キーで回せるよ。"></canvas>
            <div class="adv-echo" hidden><output></output>${btn("again","♪") + btn("quiet","×")}</div>
          </div>
        </div>
        <div class="ex-controls">
          ${solar?arc:range("flow",left+" から "+right,left,right,Math.round(t*100))}
          <div class="adv-row adv-special" hidden></div>
          ${!solar?views:""}
        </div>
        <div class="adv-walk" hidden>${range("steps","歩く きょり","手前","おく",0)}<div class="adv-row">${btn("pochi","ポチの目") + btn("child","人の目") + btn("exit","上へ もどる")}</div></div>
      </div>
      <div class="wrap ex-notes">
        ${pending?`<div class="adv-row adv-resume"><button class="btn sunny" data-go="challenge" data-id="${id}">${icon("ArrowLeft")}クイズの つづきへ</button></div>`:""}
        <div class="adv-row adv-trail">${Learning.resume(api)}</div>
        ${solar?views:""}
        <div class="adv-row adv-views">
          ${btn("home","最初の向き",icon("RotateCw",17))+btn("front","正面")+btn("angle","ななめ")+btn("walk","歩く",icon("PawPrint",17))+special}
          ${!respect?btn("dog","ポチを よぶ",icon("PawPrint",18)):""}
          ${btn("shot","写真を とる",icon("Camera",19))}
        </div>
        <div class="adv-side">
          <div class="ex-observe">
            <h2>${prompt}</h2>
            <div class="adv-call"><img src="images/pochi.svg" alt="ポチ"><p aria-live="polite">${help}</p></div>
            ${solar?"<p>3月や9月の夕方に見られる光と影だよ。時刻はしくみを考えるための目安だよ。</p>":""}
            <div class="adv-row">${link("guide-"+id,"ポチに きく",icon("PawPrint",18))}
              <button class="adv-btn" data-go="speak" data-id="${id}">${icon("Volume2",18)}よみあげ</button></div>
            <div class="adv-row"><button class="btn sunny" data-go="challenge" data-id="${id}">${icon("CircleQuestionMark")}クイズ</button>
            ${link("mission-"+id,"ミッション",icon("Flag",18))}</div>
          </div>
          <div class="adv-ref">
            <div class="adv-photo"></div>
            <div class="adv-row">${data.photos.map((p,i)=>btn("photo"+i,"写真"+(i+1))).join("")}${illustration?btn("art","イラスト"):""}${btn("match","見くらべる")}</div>
          </div>
        </div>
      <div class="adv-more">
        <div><h2>${icon("Lightbulb",23)}もっと たんけん</h2>
          <p>${s.hint}</p>
          ${[40,65].includes(id)?link("panorama-"+id,"現地の 360° 写真を 見る",icon("Eye")):""}
          <div class="adv-row"><button class="adv-btn" data-go="site" data-id="${id}">${icon("BookOpen",18)}ずかん</button>
          <button class="adv-btn" data-go="watch" data-id="${id}">${icon("CirclePlay",18)}30びょうアニメ</button>
          ${link("passport-"+id,"発見を メモ") + link("compare3d","くらべる") + link("museum","はくぶつかん")}</div>
        </div>
        <div><h2>${icon("Compass",23)}つぎの 旅へ</h2>
          <p>${q[partner][1]}</p>
          ${link("explore-"+partner,title(next),icon("ArrowRight",18))}
        </div>
      </div>
      <details class="adv-settings"><summary>音・軽い 表示・AR / VR・おでかけ保存</summary>
        <div class="adv-row">${btn("lite","軽くする")+btn("sound","音を さがす",icon("Headphones",18))+btn("silent","音なしで さがす")}
          ${link("offline-"+id,"おでかけ保存")+link("panorama-"+id,"360°写真")}</div>
        <p class="adv-audio">模型を 回して、風や水の 音が まんなかに 来る 場所を 見つけよう。音は 学習用の 効果音だよ。</p>
        <p>AR・VRは おとなと 安全な ところで。ARでは 机を うつして わっかを タップ。VRでは すわって ボタンを おすと 見る 場所が かわるよ。</p>
        <div class="adv-row xr">${btn("ar","机に おく AR")+btn("vr","VRで 見る")}<small role="status"></small></div>
      </details>
      <div class="adv-row">${link("adventure","3D 一覧",icon("ArrowLeft",18))+link("globe","地球ぎ",icon("Globe",18))}</div>
      <small class="adv-foot">形・色・縮尺・動きは 学習用の イメージです。<a href="#study-${id}">くわしい 数字と 出典</a>　読み上げ　VOICEVOX Nemo</small>
      </div>
    </section>`;
    const el=$(".adv"),tool=k=>el.querySelector('[data-tool="'+k+'"]');
    const stage=setupStage(root,api,{angle:32,pitch:18,exhibit:id});
    tool("in").setAttribute("aria-label","大きくする");tool("out").setAttribute("aria-label","小さくする");
    let dog=null,walk=false,low=false,mode="",repair=0,animation=0,noise;
    const echo=$(".adv-echo");
    tool("again").setAttribute("aria-label","もう一ど きく");
    tool("quiet").setAttribute("aria-label","音さがしを おわる");
    function direction(yaw){
      if(echo.hidden)return;
      const x=Math.cos(yaw*Math.PI/180);
      noise?.move(x);
      const msg=Math.abs(x)<.15?"◎ まんなか！":x>0?"◉ 右 →":"← 左 ◉";
      const out=echo.querySelector("output");
      if(msg!==out.value)out.value=msg;
    }
    $("canvas").addEventListener("viewchange",({detail})=>direction(detail.yaw));
    const tip=text=>{
      const info=$(".adv-call p");
      if(info.textContent!==text)info.textContent=text;
    };
    const openPose=()=>{
      if(castle)stage.view(-24,9,.98,2.82);
      else if(solar)stage.view(-57,7,1.01,1.97);
      else if([23,28].includes(id)&&!mode)stage.view(0,Math.min(89.999,90*t),.98,id===23?.5:2);
      else stage.view(id===8?29:pano?14:32,id===8?13:pano?32:22,.98);
    };
    function photo(i){
      if(illustration)tool("art").setAttribute("aria-pressed","false");
      const p=data.photos[i];api.book.photograph(id,i);
      $(".adv-photo").innerHTML=`<img src="${p.file}" alt="${api.escaped(p.caption)}"><a href="photos.html#p${id}-${i}" target="_blank" rel="noopener">${api.escaped(p.artist)} ／ ${api.escaped(p.license)} ↗</a>`;
      data.photos.forEach((p,n)=>tool("photo"+n).setAttribute("aria-pressed",n===i));
    }
    function showDog(show){
      cancelAnimationFrame(animation);
      dog=show?Planet.dog(read("outfit",0)):null;
      if(dog){
        dog.position.set(-3.23+t*1.34,id===8?t*.8+.12:.13,2.66);
        dog.scale.setScalar(.76);dog.rotation.y=.46;
        if(!reduced){
          const start=performance.now();
          function greet(now){
            const elapsed=Math.min((now-start)/1400,1);
            dog.userData.tick(elapsed*3.4);
            stage.invalidate();
            if(elapsed<1)animation=requestAnimationFrame(greet);
          }
          animation=requestAnimationFrame(greet);
        }
      }
      stage.guide(dog);
      if(tool("dog")){tool("dog").textContent=dog?"ポチを かくす":"ポチを よぶ";tool("dog").setAttribute("aria-pressed",!!dog)}
    }
    const demo=tool("demo"),flow=$("#flow");
    let playing=false,demoFrame=0,interactive;
    function updatePlay(){
      if(solar){
        demo.innerHTML=playing?icon("Pause",24):icon("Play",24,"currentColor");
        demo.setAttribute("aria-label",playing?"太陽を止める":"太陽を動かす");
      }else demo.querySelector("span").textContent=playing?"止める":t>.88?(castle?"外から見る":"元にもどす"):playLabel;
    }
    function stopDemo(){
      if(!playing)return;
      playing=false;cancelAnimationFrame(demoFrame);stage.preview(false);updatePlay();
    }
    function animate(){
      if(playing)return stopDemo();
      if(mode)specialPanel(mode);
      if(walk)setWalk(false);
      const begin=solar&&t>.85?0:t, target=!solar&&t>.88?0:1;
      if(castle)stage.view(target?-9:-24,target?5:9,.98,2.82);
      if(solar)openPose();
      const start=performance.now(),duration=solar?9700*(1-begin):castle?950:2350;
      playing=true;updatePlay();
      let last=start;
      function step(now){
        if(now-last>125)stage.preview(true);
        last=now;
        const v=reduced&&!solar?1:Math.min(1,(now-start)/duration);
        const f=solar?v:v*v*(3-2*v);
        flow.value=100*(begin+(target-begin)*f);
        if(v>=1)stopDemo();
        if(v>=1||flow.valueAsNumber!==t*100)reveal();
        if(playing)demoFrame=requestAnimationFrame(step);
      }
      demoFrame=requestAnimationFrame(step);
    }
    function daylight(){
      const minutes=Math.round((6+t*12)*12)*5;
      const stamp=Math.floor(minutes/60)+":"+String(minutes%60).padStart(2,"0");
      $(".ex-clock").value=stamp;
      flow.setAttribute("aria-valuetext",stamp);
      const v=Math.sin(Math.PI*t),heat=1-Math.min(1,Math.pow(v,2.6)*1.3);
      const mix=(a,b)=>"#"+new THREE.Color(a).lerp(new THREE.Color(b),heat).getHexString();
      el.style.setProperty("--sky",mix(0x194771,0x4d3145));
      el.style.setProperty("--sky-mid",mix(0x669dd2,0xcf6042));
      el.style.setProperty("--sunset",mix(0xffedd1,0xff8816));
      el.style.setProperty("--day",100*t+"%");
      el.style.setProperty("--sun-x",6+t*88+"%");
      el.style.setProperty("--sun-y",68-64*v+"%");
      $(".ex-daylight").hidden=Math.abs(t-.5)<.11;
      el.style.setProperty("--arc-y",Math.round(v*34)+"px");
    }
    function reveal(){
      const val=$("#flow");t=val.valueAsNumber/100;
      if(solar)daylight();
      if(!playing)updatePlay();
      if(interactive){
        interactive.userData.updateExhibit(t);
        stage.invalidate();
      }
      else{
        const model=diagram(id,t,mode,repair,pano);
        if(model.userData.updateExhibit)interactive=model;
        stage.place(model);
      }
      if([23,28].includes(id)&&!mode&&!walk)stage.view(0,Math.min(89.999,90*t),.98,id===23?.5:2);
      if(category==="光")stage.sun(14*t-7);
      if(dog){dog.userData.tick(t*4);dog.position.x=-3.23+t*1.34;if(id===8)dog.position.y=t*.8+.12}
      if(mode)return;
      if(id===8)tip(t<.2?"すなが 出てきたね！ 上から 見ると 太い 2本の 前と 後ろに 何本 見える？":help);
      if(id===28)tip(t===1?"四つの 辺が 同じ 長さの 正方形だ！　中も 見てみよう。":help);
      if(solar)tip(t>.83&&t<.95?"七つの 光の 三角が ならんだね。いちばん 下の 石に ヘビの 顔が 見えるかな？":t>=.95?"日が しずんできたね。夕方の 4時半まで もどしてみよう。":help);
      if(castle){
        $(".ex-question").textContent=t>.93?"地上は六階。三階は屋根の中。":copy;
        tip(t>.87?"地上に 6つの 階。大きな 屋根の うらにも 床が あるよ。":help);
      }
      if(pano)tip(id===40?"写真の 船を 思い出そう。黄色い わの 船を 動かして、別の 橋も くぐってみよう。":"山に そだつ 植物を 大きく したよ。鳥が 黄色い わの 花まで 運ぶのは？");
    }
    let changeFrame;
    $("#flow").oninput=()=>{stopDemo();if(!changeFrame)changeFrame=requestAnimationFrame(()=>{changeFrame=0;reveal()})};
    function walkTo(){
      const k=$("#steps").valueAsNumber/100;
      stage.walk(k,d=>{
        const y=low?.41:1.37;
        if(id===8||id===40)return [0,y+(id===8?t:.16),5.1-d*9.55];
        if(id===36)return [.44*Math.sin(d*4),y,5.14-d*5.44];
        if(id===38||id===12)return [1.2,y,4.82-5.97*d];
        if(id===31)return [-2.95+5.91*d,y+1.7,3.1];
        return [3.8*Math.cos(d*Math.PI),y+.56,5.25-1.8*d];
      });
    }
    function setWalk(on){
      walk=on;$(".adv-walk").hidden=!walk;
      tool("walk").setAttribute("aria-pressed",walk);
      if(walk){showDog(false);walkTo();tip("左右に ドラッグして 見まわそう。手前から おくへ 進めるよ。")}
      else {openPose();tip(help)}
    }
    $("#steps").oninput=walkTo;
    function specialPanel(next){
      mode=mode===next?"":next;repair=0;
      const box=$(".adv-special");
      box.hidden=!mode;$("#flow").parentNode.hidden=!!mode;
      if(walk)setWalk(false);
      showDog(false);
      tool("walk").disabled=!!mode;
      if(mode==="repair"){
        box.innerHTML=btn("remove","いたんだ 木を 外す")+btn("replace","新しい 木を つぐ");
        tool("replace").disabled=true;
        tip("水に ぬれて いたんだ 足もとを 直そう。上の 木は 残してね。");
        tool("repair").textContent="鳥居に もどる";stage.view(20,15,1.22,2.35);
      }else if(mode==="inside"){
        box.innerHTML="<p>地下に 一つ、石の 中に 二つ。部屋の 位置を 表した 断面図だよ。</p>";
        tool("inside").textContent="外へ もどる";stage.view(0,3,1.33,1.95);
        tip("三つの 部屋を 探してみよう。");
      }else{tool(next).textContent=id===8?"はしらを 直す":"中の 部屋";openPose();tip(help)}
      reveal();
    }
    const xr=["ar","vr"].map(async key=>{
      const b=tool(key);b.disabled=true;
      try{if(stage.gl&&await navigator.xr?.isSessionSupported("immersive-"+key))b.disabled=false}catch{}
      return !b.disabled;
    });
    Promise.all(xr).then(all=>{
      if(el.isConnected&&!all.some(Boolean))$(".xr small").textContent="今の環境では AR・VRは お休み。画面の中で あそべるよ。";
    });
    el.addEventListener("click",e=>{
      const b=e.target.closest("[data-tool]");
      if(!b)return;
      const key=b.dataset.tool;
      if(key!=="demo")stopDemo();
      const view={front:[0,4],angle:[32,23],bird:[0,89.999]}[key];
      if(view){
        if(walk)setWalk(false);
        if([23,28].includes(id)&&!mode)$("#flow").value=Math.round(view[1]/.9);
        stage.view(...view,.98,id===23?.55:castle?2.82:1.81);
        if(!mode&&id===28)tip(key==="bird"?"外の 線は 正方形だね。":help);
        return;
      }
      if(key.startsWith("photo")){photo(+key.slice(5));return}
      switch(key){
        case "demo":animate();break;
        case "home":if(walk)setWalk(false);if(mode)specialPanel(mode);openPose();break;
        case "in":case "out":if(walk)setWalk(false);stage.zoom(key==="in"?.18:-.18);break;
        case "turn":stage.move(30,0);break;
        case "walk":setWalk(!walk);break;
        case "child":case "pochi":low=key==="pochi";walkTo();break;
        case "exit":setWalk(false);break;
        case "repair":case "inside":specialPanel(key);break;
        case "remove":repair=1;reveal();b.disabled=true;tool("replace").disabled=false;tip("外した 部分を となりに 置いたよ。空いた ところに 新しい 木を つなごう。");break;
        case "replace":repair=2;reveal();b.disabled=true;tip("古い 木を 残して 足もとだけを 直すよ。「根継ぎ」という わざだよ。");break;
        case "art":{
          $(".adv-photo").innerHTML=`<img src="images/${illustration}.webp" alt="${s.name}のイラスト"><small>イラスト ・ 形や色はイメージだよ</small>`;
          data.photos.forEach((_,i)=>tool("photo"+i).setAttribute("aria-pressed","false"));
          b.setAttribute("aria-pressed","true");break;
        }
        case "match":{
          const on=el.classList.toggle("adv-pair");
          b.setAttribute("aria-pressed",on);b.textContent=on?"もどす":"見くらべる";
          $(on?".ex-scene":".adv-side").append($(".adv-ref"));
          if(!mode)tip(on?"模型を うごかして 写真と 同じ ところを 見つけよう。":help);
          $(".adv-lab").scrollIntoView({block:"start",behavior:"instant"});
          break;
        }
        case "shot":Learning.photo(api,id,stage.capture()).catch(()=>api.notify("写真の ほぞんに しっぱいしたよ"));break;
        case "dog":showDog(!dog);break;
        case "quiet":noise?.stop();noise=null;echo.hidden=true;break;
        case "sound":case "silent":case "again":{
          noise?.stop();noise=null;
          echo.hidden=false;tool("again").hidden=key==="silent";
          if(key!=="silent"){
            try{noise=listen(category,stage.yaw)}catch{api.notify("やじるしを 見て さがそう")}
          }
          direction(stage.yaw);
          if(key!=="again")$(".adv-lab").scrollIntoView({block:"start",behavior:"instant"});
          break;
        }
        case "lite":
          if(write("lite",!read("lite",false)))location.reload();
          else api.notify("設定を 保存できないよ。");break;
        case "ar":case "vr":stage.xr(key);break;
      }
    });
    openPose();photo(api.book.photograph(id));reveal();
    const explored=new Set(read("explored",[]));explored.add(id);
    if(!write("explored",[...explored])||!write("last3d",id))api.notify("記録を 保存できなかったよ。");
    return ()=>{stopDemo();noise?.stop();cancelAnimationFrame(changeFrame);cancelAnimationFrame(animation);stage.stop()};
  }

  function compare(root,api){
    const {sites,icon}=api, $=from(root);
    const opts=sites.filter(s=>STUDY[s.id].area).map(s=>`<option value="${s.id}">${s.name}</option>`).join("");
    root.innerHTML=`<section class="wrap adv adv-compare">
      ${top(api)}
      <div class="adv-row adv-choice">${btn("tower","五重塔と お城")+btn("pool","鳥居と プール")+btn("area","広さ")}</div>
      <div class="adv-main">
        <div class="adv-viewport">
          <canvas role="img" tabindex="0" aria-label="同じ 物差しで 大きさを くらべる 模型"></canvas>
          <div class="adv-chip">${icon("RotateCw",16)}指で 回せるよ</div>
        </div>
        <div class="adv-row adv-views">${btn("front","正面")+btn("above","上から")+btn("tilt","ななめ")+btn("turn","回す")}</div>
        <div class="adv-lower">
          <div class="adv-row" id="tower">${btn("stone","石がきを 足す")}</div>
          <div class="adv-row" hidden id="pool">${btn("align","右の はしを 拡大")}</div>
          <div class="adv-row" hidden id="area">
            <select aria-label="左の 場所">${opts}</select><select aria-label="右の 場所">${opts}</select>
            ${btn("unit","左を 1 haに")}</div>
          <p role="status" class="adv-explain"></p>
          <small>数字の 出典は 各地の「もっと くわしく」。模型は 見どころを 単純にした 図です。</small>
        </div>
      </div><div class="adv-row">${link("ranking","6つの ランキング",icon("Trophy")) + link("explore-8","大鳥居へ")}</div>
    </section>`;
    const stage=setupStage(root,api,{}),els=$(".adv"),picks=els.querySelectorAll("select");
    picks[0].value=8;picks[1].value=1;
    let key="tower",stone=false,align=false,unit=false;
    const tool=v=>els.querySelector('[data-tool="'+v+'"]');
    const present=v=>Number(v.toPrecision(5)).toLocaleString("ja-JP",{maximumSignificantDigits:5});
    function draw(){
      for(const k of ["tower","pool","area"]){
        $("#"+k).hidden=key!==k;tool(k).setAttribute("aria-pressed",k===key);
      }
      const s1=sites.find(s=>s.id===+picks[0].value),s2=sites.find(s=>s.id===+picks[1].value);
      const a=unit?1:STUDY[s1.id].area.ha,b=STUDY[s2.id].area.ha;
      picks[0].disabled=unit;
      tool("unit").textContent=unit?"左を もどす":"左を 1 haに";
      tool("stone").textContent=stone?"石がきを 外す":"石がきを 足す";
      tool("align").textContent=align?"ぜんぶを 見る":"右の はしを 拡大";
      const text=key==="tower"?
        "左の 法隆寺 五重塔は 台から 約32.5 m。右の 姫路城 大天守は "+(stone?"建物 31.5 m と 石がき 14.85 m を あわせて 46.35 m！":"建物だけで 31.5 m。どこから はかると 高さが 逆に なるかな？")
        :key==="pool"?"赤い 大鳥居の 横木は 24.2 m。青い プールの 25 m より 80 cm 短いよ。黄色が その 差だよ。"
        :`左は ${unit?"一辺100 mの 正方形":s1.name} ${a.toLocaleString("ja-JP")} ha。右は ${s2.name} ${b.toLocaleString("ja-JP")} ha。広さの 比は 約${present(Math.max(a,b)/Math.min(a,b))}倍。登録範囲と 同じ 面積の 正方形だよ。実際の 形とは ちがうよ。${Math.max(a,b)/Math.min(a,b)>2000?"小さい 方は 点より 小さく 見えることが あるよ。":""}`;
      $(".adv-explain").textContent=text;
      const obj=Diorama.build(0,0,(id,t,{box:B,cone:K,line:L})=>{
        const base=0x42617a;
        if(key==="tower"){
          const m=.129;
          B(0,-.08,0,10.5,.16,3,base);
          const build=(x,h,c,castle)=>{
            const y=castle&&stone?14.85*m:0;
            if(y)B(x,y/2,0,3.41,y,2.84,0x8b8277);
            const high=h*m;
            for(let j=0;j<5;j++){
              const width=(castle?2.77:2.15)-j*.24;
              B(x,y+high*(j+.35)/5,0,width*.75,high*.15,width*.72,c);
              K(x,y+high*(j+.83)/5,0,width*.8,high*.34/5,base,4).rotation.y=Math.PI/4;
            }
            B(x,y+high,.02,4.12,.044,.06,0xe44425);
            L(x-1.95,0,.31,x-1.95,y+high,.31,.033,base);
          };
          build(-2.55,32.5,0xc45429,false);build(2.55,31.5,0xf8f2db,true);
          stage.view(0,3,1.22,2.84);
        }else if(key==="pool"){
          B(-.16,0,-1.14,9.68,.39,.46,0xd44822);
          B(0,0,1,10,.28,2.14,0x1498d1);
          for(let j=0;j<4;j++)B(0,.15,.25+.5*j,10,.03,.035,0xf4fcfe);
          B(4.84,.05,-1.14,.32,.31,.46,0xffb724);
          stage.view(0,76,align?4.1:1.16,0);
        }else{
          const side=n=>4.85*Math.sqrt(n/Math.max(a,b));
          B(-2.68,0,0,side(a),.06,side(a),0xd15938);
          B(2.68,0,0,side(b),.06,side(b),0x178dbc);
          stage.view(0,89.999,1.16,0);
        }
      });
      if(key==="pool"&&align)obj.position.x=-4.46;
      stage.place(obj);
    }
    els.onchange=draw;
    els.onclick=e=>{
      const k=e.target.closest("[data-tool]")?.dataset.tool;
      if(!k)return;
      const y=key==="tower"?2.8:0;
      if(k==="turn")return stage.move(25,0);
      if(k==="above")return stage.view(0,89.999,1.13,y);
      if(k==="front")return stage.view(0,3,1.12,y);
      if(k==="tilt")return stage.view(24,27,1.07,y);
      if(k==="stone")stone=!stone;
      else if(k==="unit")unit=!unit;
      else if(k==="align")align=!align;
      else key=k;
      draw();
    };
    draw();return ()=>stage.stop();
  }
  window.Expedition={compare,explore};
})();
