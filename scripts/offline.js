// Explicit per-place downloads. This intentionally stays inactive on visits
// to ordinary atlas pages. No user record, memo or API key enters the cache.
(() => {
  "use strict";
  const base = new URL("./",location.href).href;
  const cacheName = "tanken.trips:"+base;
  const full = path => new URL(path,base).href;
  const esc = v => String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const lazy = ["vendor/three.min","model-kit","models-first","models-world","planet","stage","qrcode","expedition","panorama","narration","world-captions"];
  // Kilobytes per site [photos + illustration + audio + poster, optional movie].
  // Measured from the bundled assets. Avoid a HEAD request per file on mobile.
  const sizes = [
    [884,3143],[647,3621],[1361,3367],[927,3457],[731,3776],[1138,3308],[647,2586],[710,2259],[779,2714],[1037,3460],
    [619,4024],[1446,3856],[716,3066],[1201,2733],[655,2760],[781,3210],[691,3461],[656,5022],[851,2201],[604,2857],
    [870,3962],[629,2805],[1270,2578],[1187,3052],[531,2884],[788,2376],[1126,2607],[652,3401],[792,3129],[1034,4776],
    [1115,3943],[832,3676],[677,2738],[783,3748],[788,3800],[882,3976],[1095,4860],[767,5135],[791,3016],[1111,3766],
    [943,3031],[582,2266],[730,2613],[985,2754],[777,1883],[981,2528],[1190,3096],[955,3626],[558,2088],[553,4076],
    [751,2634],[743,2146],[836,2669],[1176,2786],[670,2695],[831,2928],[1096,2811],[996,2647],[683,8051],[883,2991],
    [832,2242],[872,1504],[471,2452],[1071,2258],[688,2719],[1060,2703],[756,2322],[843,2252],[1080,2103],[664,2254],
    [897,2046],[878,1612],[1011,1875],[680,2117],[1013,1945],[626,1483],[1008,1580],[1081,2105],[812,2608],[873,1946],
    [879,2326],[861,1797],[774,1762],[783,1495],[789,2781],[947,2507],[1118,1271],[772,1616],[1521,1793],[948,1847],
    [638,1667],[834,1684],[649,1750],[1135,2020],[916,5773],[718,1899],[905,1729],[1028,1232],[668,1554],[1095,4183],
    [914,1985],[881,1939],[602,2397],[1160,1497],[1087,1485],[933,1568],[901,1582],[695,1344],[828,1901],[1155,1057],
    [958,1173],[844,1602],[852,1639],[781,1259],[960,1637],[823,1650],[1253,1331],[1005,1438],[883,1768],[1081,1551],
    [859,1611],[778,1977],[1762,1649],[925,1576],[676,1420],[898,1681],[451,2416],[759,1502],[746,1263],[1251,1870],
  ];
  // Shared illustrations, globe imagery and assets linked in the page head.
  const commonKB = 9958;
  const mb = kb => (kb/1000).toFixed(1)+" MB";
  function shell() {
    const linked = [...document.head.querySelectorAll("script[src],link[href]")].map(e=>e.src||e.href).filter(s=>s.startsWith(base));
    return [...new Set([
      ...linked, "index.html","photos.html","images/world.webp","images/land.svg","images/guide.webp",
      "images/pochi.svg","fonts/Maru.woff2?v=10.1","fonts/Pop.woff2?v=10.1",
      "images/voyage-venice.webp","images/voyage-giza.webp","images/voyage-andes.webp","images/voyage-portrait.webp",
      "images/plate-giza.webp","images/exhibit-himeji.webp","images/solstice.webp",
      "images/planet-day.webp","images/planet-night.webp",
      ...lazy.map(name=>"scripts/"+name+".js?v=14")
    ].map(full))];
  }
  function pack(s) {
    const film = window.FILMS.find(f=>f.id===s.id).file;
    return {
      basics:[
        ...window.STUDY[s.id].photos.map(p=>p.file),s.art||s.image,
        "voices/"+s.id+".m4a","movies/"+film+".webp"
      ].map(full),
      video:full("movies/"+film+".mp4?v=4")
    };
  }
  // Local movie and narration buttons keep working. Never open an external
  // video page while the device reports that it is offline.
  document.addEventListener("click",e=>{
    if (navigator.onLine!==false) return;
    const link = e.target.closest?.('a[href]');
    if (!e.target.closest?.('[data-go="youtube"]') && !(link && /(^|\.)(youtube\.com|youtu\.be)$/i.test(link.hostname))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const text = "YouTube はインターネットにつないでから見てね。";
    const dialog = document.querySelector("dialog[open]");
    let msg = dialog?.querySelector(".ot-blocked");
    if (!msg) {
      msg = document.createElement("p");
      msg.className="ot-blocked";
      msg.setAttribute("role","status");
      (dialog||document.body).append(msg);
    }
    msg.textContent=text;
    setTimeout(()=>msg.remove(),4000);
  },true);

  async function register() {
    const sw = navigator.serviceWorker;
    const registration = await sw.register(full("sw.js"),{scope:base,updateViaCache:"none"});
    if (registration.scope!==base) throw new Error("Unexpected scope");
    if (registration.active?.state==="activated") return;
    const worker=registration.installing||registration.waiting||registration.active;
    if (!worker) throw new Error("No active service worker");
    await new Promise((resolve,reject)=>{
      function change() {
        if (worker.state==="activated") done();
        if (worker.state==="redundant") done(new Error("Worker unavailable"));
      }
      function done(error) {
        clearTimeout(timer);
        worker.removeEventListener("statechange",change);
        if (error) reject(error); else resolve();
      }
      const timer=setTimeout(()=>done(new Error("Worker timeout")),20000);
      worker.addEventListener("statechange",change);
      change();
    });
  }
  function open(root, api) {
    const requested=Number(/^#offline-(\d+)$/.exec(location.hash)?.[1]);
    const sites=api.sites;
    const selected=()=>sites.find(s=>s.id===Number(select.value));
    let supported=window.isSecureContext && "serviceWorker" in navigator && "caches" in window;
    let closed=false,busy=false,hasCore=false,loaded=false;
    const saved=new Map(),common=shell();
    const start=sites.find(s=>s.id===requested) || sites.find(s=>s.id===8) || sites[0];
    const $ = selector=>root.querySelector(selector);
    root.innerHTML = `<section class="wrap ot-wrap">
      <div class="ot-head"><h1>おでかけ教材</h1><a href="#adventure">3Dたんけんへ</a></div>
      <p>3D探検の教材を選んで、このブラウザに保存しよう。</p>
      <div class="ot-layout">
        <section class="ot-pick"><h2>持っていく場所を選ぼう</h2>
          <label>行き先<select aria-label="保存する世界遺産">
          ${sites.map(s=>`<option value="${s.id}" ${s.id===start.id?"selected":""}>${s.id}　${esc(s.name)}（${esc(s.pref)}）</option>`).join("")}</select></label>
          <p class="ot-pack">写真・イラスト・読み上げ・3D模型・図鑑・ミッション</p>
          <label class="ot-check"><input type="checkbox"> 30秒のアニメも保存する</label>
          <p class="ot-estimate"></p>
          <button type="button" class="ot-store" disabled>保存する</button>
          <p role="status" class="ot-status"></p>
          <p class="ot-network"></p>
        </section>
        <section><h2>持ち出せる教材 <span class="ot-amount"></span></h2>
          <div class="ot-saved"></div>
          <button type="button" class="ot-clear" hidden>教材をまとめて削除</button>
        </section>
      </div>
      <div class="ot-help"><h2>おうちの方へ</h2>
      <p>電波のある場所で保存したあと、この画面をブックマークしておくと便利です。保存していない場所の写真・音声・動画、360°の写真、YouTubeなどの外部サイトには通信が必要です。</p>
      <p>保存した教材は同じブラウザのすべてのプロフィールで共有します。教材を削除しても星やスタンプは残ります。端末の空き容量やブラウザの設定によって教材が消えることがあります。出発前に確認してください。</p></div>
    </section>`;
    const select = $(".ot-pick select"), film = $(".ot-check input"), store = $(".ot-store"), status=$(".ot-status");
    function net() {
      const online=navigator.onLine!==false;
      store.disabled=busy||!supported||!online||!loaded;
      $(".ot-network").textContent = !supported ?
        "この環境では持ち出し保存ができません。HTTPSで公開したページを対応ブラウザで開いてください。" :
        !online ? "オフラインです。「持ち出せる教材」から開けます。" : "";
    }
    function estimate(sync=false) {
      const s=selected();
      const [kb,extra]=sizes[s.id-1]||[1000,2400];
      if (sync) film.checked=!!saved.get(s.id);
      const amount=kb+(film.checked?extra:0);
      $(".ot-estimate").textContent="教材 約"+mb(amount)+(hasCore?"（共通データは保存済み）":" ＋ 初回の共通データ 約"+mb(commonKB));
      if (!busy) store.textContent=saved.has(s.id)?"保存内容を更新":"この場所を保存";
    }
    function render() {
      $(".ot-amount").textContent=saved.size+" 件";
      $(".ot-saved").innerHTML=saved.size?[...saved].map(([id,withVideo])=>{
        const s=sites.find(s=>s.id===id);
        const [kb,extra]=sizes[id-1]||[1000,2400];
        return `<article>
          <h3>${esc(s.name)}</h3>
          <small>約${mb(kb+(withVideo?extra:0))}${withVideo?" ・ アニメ付き":""}</small>
          <div><a href="#explore-${id}">3D</a>
          <a href="#study-${id}">図鑑</a><a href="#mission-${id}">ミッション</a>
          <button type="button" data-go="site" data-id="${id}">読み上げ${withVideo?"・アニメ":""}</button>
          <button type="button" data-drop="${id}" aria-label="${esc(s.name)}の教材を削除">削除</button></div>
        </article>`;
      }).join(""):"<p>まだ保存した教材はありません。</p>";
      $(".ot-clear").hidden=!saved.size && !hasCore;
      estimate(true);
    }
    function lock(value) {
      busy=value;
      select.disabled=film.disabled=value;
      root.querySelectorAll(".ot-clear, [data-drop]").forEach(b=>b.disabled=value);
      net();
    }
    async function scan() {
      if (closed) return;
      saved.clear();hasCore=false;
      if (supported && await caches.has(cacheName)) {
        const cache=await caches.open(cacheName);
        const keys=new Set((await cache.keys()).map(k=>k.url));
        hasCore=common.every(k=>keys.has(k));
        for (const s of sites) {
          const {basics,video}=pack(s);
          if (basics.every(k=>keys.has(k))) saved.set(s.id,keys.has(video));
        }
      }
      if (!closed) {
        loaded=true;
        render();net();
        if (saved.size && !hasCore) status.textContent="共通データの更新が必要です。通信できる場所で保存内容を更新してください。";
      }
    }
    function failure(error) {
      if (closed) return;
      status.textContent=error?.name==="QuotaExceededError" ?
        "空き容量が足りないようです。不要な教材を削除してからもう一度お試しください。" :
        "保存内容を確認できませんでした。通信・空き容量・ブラウザの保存設定を確認して、もう一度お試しください。";
    }
    async function change(task) {
      if (busy||!supported||closed) return;
      lock(true);status.textContent="準備しています…";
      try {
        await task();
        await scan();
      } catch(error) {
        try { await scan(); } catch { /* Storage itself may be unavailable. */ }
        failure(error);
      } finally {
        if (!closed) lock(false);
      }
    }
    store.onclick=()=>change(async()=>{
      const s=selected(), withVideo=film.checked;
      const {basics,video}=pack(s);
      await register();
      if (closed) return;
      status.textContent="教材を保存中です。このままお待ちください…";
      const cache=await caches.open(cacheName);
      // Cache.addAll is atomic: a failed transfer leaves earlier packs intact.
      // Once the complete shell is saved, adding another destination should
      // not download all the global imagery again. Explicit updates refresh it.
      const files=[...(!hasCore || saved.has(s.id) ? common : []),...basics,...(withVideo?[video]:[])];
      await cache.addAll([...new Set(files)].map(url=> new Request(url,{
        cache:"reload",headers:{"X-Tanken-Save":"1"},mode:"same-origin",redirect:"error"
      })));
      if (!withVideo) await cache.delete(video);
      status.textContent=s.name+"の教材を保存しました。";
    });
    $(".ot-saved").onclick=e=>{
      const id=Number(e.target.closest("[data-drop]")?.dataset.drop);
      if (!saved.has(id)) return;
      change(async()=>{
        if (saved.size===1) await caches.delete(cacheName);
        else {
          const cache=await caches.open(cacheName);
          const {basics,video}=pack(sites.find(s=>s.id===id));
          await Promise.all([...basics,video].map(url=>cache.delete(url)));
        }
        status.textContent="この場所の教材を削除しました。";
      });
    };
    $(".ot-clear").onclick=()=>{
      if (!confirm("このブラウザに保存された全員分の持ち出し教材を削除しますか？　学習記録は残ります。")) return;
      change(async()=>{
        await caches.delete(cacheName);
        status.textContent="持ち出し教材を削除しました。";
      });
    };
    select.onchange=()=>{status.textContent="";estimate(true);};
    film.onchange=()=>estimate();
    window.addEventListener("online",net);
    window.addEventListener("offline",net);
    net();
    scan().catch(error=>{if(!closed){supported=false;render();net();failure(error);}});
    return ()=>{
      closed=true;
      window.removeEventListener("online",net);
      window.removeEventListener("offline",net);
    };
  }
  window.OfflineTrip={open};
})();
