/* Local learning tools. Only numeric course selections go in shared URLs. */
(() => {
  "use strict";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;",
  })[c]);
  const ruby = value => esc(value).replace(/([一-龥々〇ヶノ]+)\(([ぁ-ゖァ-ヶー]+)\)/gu, "<ruby>$1<rt>$2</rt></ruby>");
  const $ = (root, query) => root.querySelector(query);
  const byId = id => window.PLACES.find(site => site.id === +id);
  const valid = id => Number.isInteger(id) && !!byId(id);
  const data = id => window.STUDY[id];
  const badge = name => ["🐕 いぬ", "🐈 ねこ", "🐇 うさぎ", "🐧 ペンギン"][+name];
  const link = (url, text, style = "") => `<a class="lr-btn ${style}" href="${esc(url)}">${text}</a>`;
  const btn = (action, text, style = "") => `<button type="button" class="lr-btn ${style}" data-lr="${action}">${text}</button>`;
  const select = (id, label) => `<select aria-label="${label}">${window.PLACES.map(s =>
    `<option value="${s.id}" ${s.id === id ? "selected" : ""}>${s.id}. ${esc(s.name)}（${esc(s.pref)}）</option>`
  ).join("")}</select>`;
  const shot = (id, index = 0) => {
    const p = data(id).photos[index];
    return `<a class="lr-shot" href="photos.html#p${id}-${index}" target="_blank" rel="noopener noreferrer">
      <img alt="${esc(p.caption)}" src="${esc(p.file)}" loading="lazy"><span><i>${esc(p.artist)} ／ ${esc(p.license)}　</i>出典 ↗</span></a>`;
  };
  const dog = '<img class="lr-dog" width="72" height="72" src="images/guide.webp" alt="ポチ">';
  const warn = "保存できなかったよ。おうちの人と、空き容量やブラウザの設定を見てね。";
  const routes = [
    ["passport", "NotebookTabs", "発見帳"], ["courses", "Compass", "コース"],
    ["guide", "CircleQuestionMark", "ポチにきく"], ["profiles", "Settings", "きろく"],
  ];
  function shell(root, api, page, title, body) {
    const last = api.read("last3d", 8);
    root.innerHTML = `<section class="lr wrap">
      <div class="lr-head"><h1>${title}</h1>
      <a href="#profiles">${badge(api.name)}の たび</a></div>
      <div class="lr-menu">${routes.map(([key, symbol, label]) =>
        `<a href="#${key}${key === "guide" ? "-" + (valid(last) ? last : 8) : ""}" ${key === page ? 'aria-current="page"' : ""}>${api.icon(symbol,20)}${label}</a>`
      ).join("")}</div>${body}</section>`;
    return $(root, ".lr");
  }

  // Retrieval over the app's cited passages. The optional on-device model can
  // reorder these, but no generated text is displayed, stored or sent out.
  const norm = text => text.normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[^\p{L}\p{N}]/gu, "");
  const plain = text => text.replace(/\([ぁ-ゖァ-ヶー]+\)/gu, "");
  const words = text => norm(plain(text)).replace(/たかさ|何めーとる|なんめーとる|なんm/g,"高さ")
    .replace(/なんねん|なん年|何年|いつ/g,"年").replace(/みず/g,"水").replace(/かたち/g,"形")
    .replace(/いろ/g,"色").replace(/とりい/g,"鳥居").replace(/やね/g,"屋根")
    .replace(/立って|たっている|たてる/g,"立てる").replace(/三角形?|さんかく/g,"三角")
    .replace(/どうして|どうやって|どんな|なんで|なぜ|おしえて|教えて|ですか|でしょうか|について|ください|いくら|どれくらい|どのくらい|どれぐらい|ている/g,"");
  const aliases = {8:["宮島"],17:["富士"],28:["ピラミッド","くふ王"],29:["モンサン"],33:["自由の女神"],31:["長城"]};
  const passages = s => {
    const d = data(s.id);
    return [
      [s.lead,s.story], ...d.lessons,
      ...d.stats.map(([k,v]) => [k, `${k}　${v}`]),
      ["どこに あるの？", s.pref], ["世界遺産に とうろくされた 年", `${s.year}年`],
      [s.question, `${s.options[s.correct]}。${s.why}`],
    ].map(([q,a],i) => ({s,q,a,i,question:words(q),answer:words(a)}));
  };
  let corpus;
  function search(text, current) {
    corpus ??= window.PLACES.map(s => ({
      id:s.id, rows:passages(s),
      names:[s.name,s.kana,...(aliases[s.id] || [])].map(norm).filter(n => n.length >= 2),
    }));
    const raw = norm(text);
    const match = corpus.flatMap(site => site.names.filter(n => raw.includes(n))
      .map(n => ({id:site.id,n}))).sort((a,b) => b.n.length - a.n.length)[0];
    const focus = match?.id || current;
    if (/^(こんにちは|こんばんは|はじめまして|おはよう|ありがとう)/.test(raw)) return [];
    const query = match ? raw.replace(match.n, "") : raw;
    const tag = /どこ|場所|どの国|なに県|何県/.test(query) ? "どこ"
      : /登録|とうろく/.test(query) && /年|ねん|いつ/.test(query) ? "とうろくされた年" : null;
    const key = tag || words(query).replace(/^[のはがをで]+|[のはかなだよねってら]+$/g,"");
    if (!key) return (match || /なぜ|どうして|なんで/.test(query))
      ? passages(byId(focus)).slice(match ? 0 : 1,3) : [];
    const tokens = [...new Set(key.length < 2 ? [key] :
      Array.from({length:key.length-1}, (_,i) => key.slice(i,i+2)))];
    const head = key.split(/[のはがを]/)[0];
    const results = [];
    for (const site of corpus) {
      if (match && match.id !== site.id) continue;
      for (const row of site.rows) {
        const {question:q,answer:a} = row;
        const score = tokens.reduce((n,t) => n + (q.includes(t) ? 3 : a.includes(t) ? 1 : 0),0);
        if (!score || (key.length === 1 && !/[\p{Script=Han}0-9]/u.test(key))) continue;
        const coverage = tokens.filter(t => q.includes(t) || a.includes(t)).length / tokens.length;
        if (coverage < 0.34 && score < 7) continue;
        if (head.length > 1 && !q.includes(head) && !a.includes(head)
            && (head.length <= 4 || (!q.includes(head.slice(0,3)) && !a.includes(head.slice(0,3))))) continue;
        results.push({...row,score:score + (site.id === focus ? 7 : 0) +
          (q.includes(key) ? 5 : 0) + (a.includes(key) ? 1 : 0)});
      }
    }
    return results.sort((a,b) => b.score - a.score).slice(0,4);
  }

  function sourceList(s) {
    const entries = new Map(data(s.id).sources.map(([name,url]) => [url,name]));
    if (!entries.has(s.source)) entries.set(s.source, "世界遺産の登録情報");
    return `<details><summary>しらべた 資料・出典</summary>${[...entries].map(([url,name]) =>
      `<p><a class="lr-source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a></p>`
    ).join("")}</details>`;
  }
  const aiOptions = {expectedInputs:[{type:"text",languages:["ja"]}], expectedOutputs:[{type:"text",languages:["ja"]}]};
  async function rerank(text, rows, signal) {
    const model = await window.LanguageModel.create({...aiOptions,signal});
    try {
      const items = rows.map(({s,q,a},i) => `${i+1}. ${s.name} ${q} ${a}`);
      const response = await model.prompt(`質問への答えを含む資料を選ぶ。該当なしは0。番号を半角数字1文字だけ返す。\n資料\n${items.join("\n")}\n質問 ${JSON.stringify(text)}`, {signal});
      if (/^[1-4]$/.test(response.trim()) && rows[+response-1]) {
        const [first] = rows.splice(+response - 1,1);
        rows.unshift(first);
      }
    } finally { model.destroy(); }
  }

  function guide(root, api, id) {
    const s = byId(id) || byId(8);
    const rows = passages(s);
    const observation = window.TankenQuestions?.[s.id]?.[0];
    const other = observation && api.sites.find(place => !!s.country !== !!place.country
      && window.TankenQuestions[place.id]?.[0] === observation);
    const box = shell(root, api, "guide", "ポチに きいてみよう", `
      <div class="lr-grid">
        <div class="lr-panel lr-stack lr-guide-place">
          <label>どこを しらべる？${select(s.id,"場所を えらぶ")}</label>
          ${shot(s.id)}
          <div class="lr-row">${link(`#explore-${s.id}`,"3Dで ためす","lr-blue")}${link(`#study-${s.id}`,"ずかんへ")}</div>
        </div>
        <div class="lr-stack">
          <div class="lr-panel lr-stack">
            <div class="lr-friends">${dog}<div><h2>${api.title(s)}</h2>ふしぎに 思うことは あるかな？</div></div>
            ${rows.slice(1,3).map((r,i) => btn(i+1,ruby(r.q),"lr-choice")).join("")}
            <div class="lr-row">${btn(0,"どんな 場所？")}${btn("stats","数字を 見たい")}
              ${other ? btn("compare",s.country ? "日本でも？" : "世界では？") : ""}</div>
            <form class="lr-stack" autocomplete="off">
              <label>じぶんで きく<input maxlength="96" placeholder="たとえば「鳥居の 高さは？」" type="search" required></label>
              <small>なまえや 住所は 入れないでね。質問は この端末の中だけで 調べて、保存しないよ。</small>
              <label hidden class="lr-enable"><input type="checkbox">端末のAIで 資料を 並べかえる</label>
              <button class="lr-btn lr-blue" type="submit">${api.icon("Search",19)}ずかんから さがす</button>
            </form>
          </div>
          <div role="status" class="lr-stack" data-answers tabindex="-1"></div>
        </div>
      </div>`);
    const out = $(box,"[data-answers]");
    const form = $(box,"form");
    const input = $(form,"[type=search]");
    const ai = $(form,"[type=checkbox]");
    let request;
    async function enableAI() {
      try {
        if (await window.LanguageModel?.availability(aiOptions) === "available")
          ai.parentElement.hidden = false;
      } catch { /* Full-text lookup is always available. */ }
    }
    enableAI();
    function answer(results, message = "") {
      out.innerHTML = results.length ? `<div class="lr-panel lr-paper">
        <p>${message || "ポチの こたえ"}</p>${results.map(({s,q,a}) =>
        `<div class="lr-answer"><h3>${api.title(s)}　${ruby(q)}</h3><p>${ruby(a)}</p>
         <div class="lr-row"><a class="lr-source" href="#study-${s.id}">ずかんで たしかめる →</a>
         ${link("#explore-"+s.id,"3Dへ","lr-mini")}</div>${sourceList(s)}</div>`).join("")}
      </div>` : `<div class="lr-panel">ずかんには 答えが 見つからなかったよ。「富士山の高さ」のように 場所と キーワードで きいてみてね。</div>`;
      out.focus({preventScroll:true});
      out.scrollIntoView({block:"nearest"});
    }
    $(box,"select").onchange = e => api.go("#guide-"+e.target.value);
    box.onclick = e => {
      const action = e.target.closest("[data-lr]")?.dataset.lr;
      if (!action) return;
      request?.abort();
      request = null;
      if (action === "stats") answer([{s,q:"数字で 見よう",a:data(s.id).stats.map(r=>r.join("　")).join("\n")}]);
      else if (action === "compare") answer([rows[0],passages(other)[0]],"「"+observation+"」で くらべてみよう！");
      else answer([rows[+action]]);
    };
    form.onsubmit = async e => {
      e.preventDefault();
      request?.abort();
      const text = input.value.trim();
      const results = search(text,s.id);
      const controller = request = new AbortController();
      if (ai.checked && results.length > 1) {
        out.textContent = "資料を くらべているよ…";
        const timer = setTimeout(() => controller.abort(), 6000);
        try { await rerank(text,results,controller.signal); } catch { /* retain local order */ }
        clearTimeout(timer);
      }
      if (request === controller && box.isConnected) answer(results,"ずかんの中で 関係のある お話だよ");
    };
    return () => { request?.abort(); request = null; };
  }

  // A story links observations across sites. The final question asks children
  // to recognize something from a different viewpoint or a different place.
  const stories = [
    ["海がひくと 何が見える？", [8,29],
      ["水の高さを 変えて、鳥居の 足もとを 見よう。","水が ふえたら、島のまわりの 砂は どうなる？"],
      "鳥居の足もとと、島のまわり。砂地が 見えたのは？",["潮が ひいたとき","潮が みちたとき"],0,
      "水面が 下がると、水に かくれていた 地面が 見えてくるね。"],
    ["空から わかる形", [28,23],
      ["横から 三角。真上からは 何の形？","森を 上から見ると、丸と 四角が どう見えるかな？"],
      "空から かぎあなのように 見えたのは？",["ピラミッド","古墳"],1,
      "同じものでも、見るところで 形が ちがうんだね。"],
    ["見えない水の ゆくえ", [17,75],
      ["雨の ひとつぶに なって、山の中を たどろう。","町の道の下に 水が 通るよ。何で ふたをした？"],
      "人が れんがで 水の道を つくったのは？",["富士山","モヘンジョダロ"],1,
      "山では 地面の層の さかい、町では 人のつくった みぞを 水が 通ったよ。"],
    ["太陽が つくる景色", [67,111],
      ["夕方の かいだんの横に できる形を 見よう。","冬の朝、小さな窓を通った光は どこまで届く？"],
      "石の通り道の おくを てらすのは？",["冬至のころの 朝日","夏の 真昼の光"],0,
      "季節で 日の出の 向きが かわるよ。家でも 筒とライトを 使ってみてね。"],
    ["石と石を つなぐには？", [51,124],
      ["大きな石の 上と下にある、でっぱりと穴を 探そう。","平らな石を 重ねるとき、つぎ目を どうする？"],
      "でっぱりと 穴を かみあわせたのは？",["ストーンヘンジ","グレート・ジンバブエ"],0,
      "つなぎ方の ちがいを ねんどや つみ木で ためしてみよう。"],
    ["水の道を つかいこなそう", [26,59],
      ["西三川では 金を集めた 水路を、あとで 何に使った？","風車の力で 低い土地から 水を 出せるかな？"],
      "水を くみ出すために 風車を使ったのは？",["佐渡島","キンデルダイク"],1,
      "水を 田んぼに とどけたり、土地から くみ出したり。どちらも 暮らしを 支えているよ。"],
    ["三つの つなぎ目を 追え！",[1,51,124],
      ["塔を つらぬく 木の柱。まわりの木の つなぎ目は 動くかな？","石の上の でっぱりを さがそう。","石と石の間に のりは 使っている？"],
      "木を 組んだところが 少し動くのは？",["法隆寺","ストーンヘンジ","グレート・ジンバブエ"],0,
      "法隆寺の 五重塔は 木が しなることで、ゆれの 力を やわらげるんだ。"],
  ];
  function course(hash) {
    const group = /^#courses-(pair-)?story-(\d)$/.exec(hash);
    if (group && stories[+group[2]]) {
      const [title,ids,hints,question,options,correct,why] = stories[+group[2]];
      return {hash, title, ids, hints, question, options, correct, why, pair:!!group[1]};
    }
    const custom = /^#courses-(pair-)?(\d{1,3}-\d{1,3}-\d{1,3})$/.exec(hash);
    if (!custom) return;
    const ids = custom[2].split("-").map(Number);
    if (ids.some(id=>!valid(id)) || new Set(ids).size !== 3) return;
    const {question,options,correct,why} = byId(ids[2]);
    return {hash,title:"みんなの ３か所たんけん",ids,hints:ids.map(id=>byId(id).hint),
      question,options,correct,why,pair:!!custom[1]};
  }

  function resume(api) {
    const state = api.read("course", {});
    const c = state && course(state.hash);
    if (!c || !Number.isInteger(state.step) || state.step < 0 || state.step > c.ids.length) return "";
    return link(c.hash,`↩ ${c.pair ? "親子で " : ""}${c.title} のつづき`,"lr-next");
  }
  let loadingQR;
  async function renderQR(container, url) {
    try {
      if (!window.qrcode) {
        loadingQR ??= new Promise((resolve,reject) => {
          const js = document.createElement("script");
          js.src = "scripts/qrcode.js?v=13";
          js.onload = resolve;
          js.onerror = reject;
          document.head.append(js);
        });
        await loadingQR;
      }
      const qr = window.qrcode(0,"M");
      qr.addData(url);
      qr.make();
      container.innerHTML = qr.createSvgTag({cellSize:5,scalable:true,alt:"このコースのQRコード"});
    } catch {
      loadingQR = null;
      container.textContent = "QRコードを作れませんでした。下のURLを使ってください。";
    }
  }
  function teacher(root,api) {
    const box = shell(root,api,"courses","先生の コースづくり",`<div class="lr-grid">
      <div class="lr-panel lr-stack"><h2>行き先を３つ選ぼう</h2>
        <p>順番は自由です。各地で写真を観察し、最後の遺産から１問出題します。</p>
        ${[8,29,42].map((id,i) => `<label>${i+1}か所目${select(id,`${i+1}か所目`)}</label>`).join("")}
        <label><input type="checkbox">２人で交代する 親子モード</label>
        ${link("#courses","コースの 一覧へ")}
      </div><div class="lr-panel lr-stack" data-code aria-live="polite"></div></div>`);
    const output = $(box,"[data-code]");
    function create() {
      const ids = Array.from(box.querySelectorAll("select"), select => Number(select.value));
      const hash = "#courses-"+($(box,"input").checked ? "pair-" : "")+ids.join("-");
      if (!course(hash)) {
        output.textContent = "別々の場所を３つ選んでください。";
        return;
      }
      const url = new URL(location.href);
      url.hash = hash;
      url.search = "";
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        output.innerHTML = `<p>配布用URLとQRコードは、公開サイトで作成してください。</p>${link(hash,"コースを ためす","lr-blue")}`;
        return;
      }
      output.innerHTML = `<h2>クラスに届けよう</h2>
        <div class="lr-qr"></div><label>コースのURL<input type="text" readonly value="${esc(url.href)}"></label>
        <p class="lr-sub">行き先と順番、２人で遊ぶかどうかだけを共有します。名前や学習記録は含みません。</p>
        <div class="lr-row">${btn("copy","URLをコピー")}${link(hash,"コースを ためす","lr-blue")}</div>
        <p role="status"></p>`;
      renderQR($(output,".lr-qr"),url.href);
      $(output,"button").onclick = async () => {
        try {
          await navigator.clipboard.writeText(url.href);
          $(output,"[role=status]").textContent = "コピーしました。";
        } catch {
          $(output,"input").select();
          $(output,"[role=status]").textContent = "選択したURLをコピーしてください。";
        }
      };
    }
    box.onchange = create;
    create();
  }
  function runCourse(root,api,c) {
    const saved = api.read("course", {});
    let step = saved?.hash === c.hash && Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= c.ids.length ? saved.step : 0;
    const box = shell(root,api,"courses",c.title,`
      <div class="lr-row lr-trail">${c.ids.map((id,i) => btn(i,`${i+1}. ${api.title(byId(id))}`)).join("")}</div>
      <div data-current tabindex="-1"></div>
      <div class="lr-row">${link("#courses","← コースを えらぶ")}${link(c.pair ? c.hash.replace("-pair-","-") : c.hash.replace("courses-","courses-pair-"),c.pair ? "ひとりで たんけん" : "親子で こうたい")}</div>`);
    const panel = $(box,"[data-current]");
    const advance = next => {
      step = next;
      const ok = api.write("course",{hash:c.hash,step});
      box.querySelectorAll(".lr-trail button").forEach((el,i) => {
        el.setAttribute("aria-pressed", String(i === step));
      });
      if (step < c.ids.length) {
        const s = byId(c.ids[step]);
        const n = s.id === 8 || s.id === 67 ? 1 : 0;
        panel.innerHTML = `<div class="lr-panel lr-grid">
          <div class="lr-stack">${shot(s.id,n)}<small>${ruby(data(s.id).photos[n].caption)}</small></div>
          <div class="lr-stack">
            <div class="lr-friends">${dog}<div>${step+1} / ${c.ids.length} か所目<h2>${api.title(s)}</h2></div></div>
            ${c.pair ? `<div class="lr-hint">${step % 2 ? "🐢 かめさん" : "🐰 うさぎさん"}が 写真を見て ヒントを出そう。${step % 2 ? "🐰 うさぎさん" : "🐢 かめさん"}は 3Dで 探そう。</div>` : ""}
            <h3>${ruby(c.hints[step])}</h3>
            <details><summary>ポチの ヒント</summary>${ruby(s.story)}</details>
            <div class="lr-row">${link("#explore-"+s.id, "3Dで ためす","lr-blue")}${link("#passport-"+s.id,"発見を メモ")}</div>
            ${btn("next",step+1 === c.ids.length ? "さいごの １問へ →" : c.pair ? "こうたいして 次の場所へ →" : "次の場所へ →","lr-gold")}
          </div></div>`;
      } else {
        panel.innerHTML = `<div class="lr-panel lr-stack"><h2>さいごの １問</h2><p>${ruby(c.question)}</p>
          ${c.options.map((o,i) => btn("try"+i,esc(o),"lr-choice")).join("")}<div role="status"></div></div>`;
      }
      if (!ok) panel.insertAdjacentHTML("beforeend","<small>"+warn+"</small>");
    };
    box.onclick = e => {
      const action = e.target.closest("[data-lr]")?.dataset.lr;
      if (!action) return;
      if (action.startsWith("try")) {
        const correct = +action.slice(3) === c.correct;
        if (correct) {
          api.write("course",{});
          panel.innerHTML = `<div class="lr-panel lr-stack"><div class="lr-friends">${dog}<h2>大正解！ たんけん かんりょう</h2></div>
             <p>${ruby(c.why)}</p>${link("#passport-"+c.ids.at(-1),"発見を のこす","lr-gold")}${btn(0,"もう一ど ためす")}</div>`;
        } else {
          $(panel,"[role=status]").textContent = "もう一ど 上の 場所を 選んで ヒントを 見てもいいよ。";
          return;
        }
      } else advance(action === "next" ? step+1 : +action);
      panel.focus();
    };
    advance(step);
  }
  function courses(root,api) {
    if (location.hash === "#courses-class") return teacher(root,api);
    const path = course(location.hash);
    if (path) return runCourse(root,api,path);
    const pair = location.hash === "#courses-pair";
    shell(root,api,"courses","なぞときの 旅",`
      ${resume(api)}
      <div class="lr-panel lr-stack">
        <h2>${pair ? "親子で こうたい！" : "ちがう国の ひみつを つなげよう"}</h2>
        <p>${pair ? "写真を見て ヒントを 出す人と、3Dで さがす人。場所が かわったら 役も こうたい！" : "写真と 3Dを 見くらべながら 旅をして、さいごの １問に ちょうせんしよう。"}</p>
        <div class="lr-row">${link(pair?"#courses":"#courses-pair",pair?"ひとりで たんけん":"親子で こうたい","lr-gold")}${link("#courses-class","先生用　コースと QRを 作る")}</div>
      </div>
      <div class="lr-tiles">${stories.map(([title,ids],i) => `<a class="lr-story" href="#courses-${pair?"pair-":""}story-${i}">
          <div>${ids.map(id=>`<img loading="lazy" alt="" src="${esc(byId(id).art || byId(id).image)}">`).join("")}</div>
          <h3>${title}</h3><p>${ids.map(id=>esc(byId(id).name)).join(" → ")}</p></a>`).join("")}
      </div>`);
  }

  // Photographs are renders of the learning models. Keep them out of the
  // small localStorage quota so collecting pictures cannot evict progress.
  const jpeg = value => typeof value === "string" && value.length < 260000 &&
    /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(value);
  function photos(api, entries) {
    return new Promise((resolve,reject) => {
      const req = indexedDB.open("tanken-model-pictures",1);
      req.onupgradeneeded = () => req.result.createObjectStore("pictures");
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error("pictures unavailable"));
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction("pictures", entries ? "readwrite" : "readonly");
        const store = tx.objectStore("pictures");
        const prefix = api.name+".";
        const result = {};
        if (entries) {
          for (const [id,value] of Object.entries(entries)) {
            if (value === null) store.delete(prefix+id);
            else store.put(value,prefix+id);
          }
        } else {
          const cursor = store.openCursor(IDBKeyRange.bound(prefix,prefix+"~"));
          cursor.onsuccess = () => {
            const item = cursor.result;
            if (!item) return;
            const id = Number(item.key.slice(prefix.length));
            if (valid(id) && jpeg(item.value)) result[id] = item.value;
            item.continue();
          };
        }
        tx.oncomplete = () => { db.close(); resolve(result); };
        tx.onabort = () => { db.close(); reject(tx.error); };
      };
    });
  }
  async function photo(api,id,dataUrl) {
    const route = location.hash;
    if (!byId(id)) return false;
    try {
      const image = new Image();
      image.src = dataUrl;
      await image.decode();
      const canvas = document.createElement("canvas");
      const scale = Math.min(1,720/Math.max(image.width,image.height));
      canvas.width = Math.max(1,Math.round(image.width*scale));
      canvas.height = Math.max(1,Math.round(image.height*scale));
      canvas.getContext("2d").drawImage(image,0,0,canvas.width,canvas.height);
      const value = canvas.toDataURL("image/jpeg",0.81);
      if (!jpeg(value)) throw new Error("picture");
      await photos(api,{[id]:value});
      if (location.hash === route) api.go("#passport-"+id);
      return true;
    } catch {
      window.alert(warn);
      return false;
    }
  }

  const postcards = new Map();
  function postcard(api) {
    if (!postcards.has(api.name)) {
      const last = api.read("last3d",0);
      postcards.set(api.name, valid(last) ? last : api.record.seen.at(-1));
    }
    const id = postcards.get(api.name);
    return valid(id) ? link("#passport-card-"+id,
      `✉　ポチの 絵はがき　${esc(byId(id).name)}の １問 →`,"lr-next") : "";
  }
  function review(root,api,s) {
    const box = shell(root,api,"passport","ポチからの 絵はがき",`<div class="lr-panel lr-grid lr-paper">
      ${shot(s.id)}
      <div class="lr-stack">
        <div class="lr-friends">${dog}<h2>${api.title(s)}</h2></div>
        <h3>${ruby(s.question)}</h3>
        ${s.options.map((o,i)=>btn(i,esc(o),"lr-choice")).join("")}
        <div role="status"></div>
      </div></div>${link("#passport","発見帳へ")}`);
    box.onclick = e => {
      const button = e.target.closest("[data-lr]");
      if (!button || button.disabled) return;
      const out = $(box,"[role=status]");
      if (+button.dataset.lr !== s.correct) {
        out.innerHTML = `<p>もう一ど ためそう！　${ruby(s.hint)}</p>${link("#guide-"+s.id,"ポチに きく")}`;
        return;
      }
      postcards.set(api.name,0);
      const stamp = api.earn("stamps",s.id);
      box.querySelectorAll("button").forEach(el=>el.disabled = true);
      button.setAttribute("aria-pressed","true");
      out.innerHTML = `<h3>正解！ ${stamp ? "スタンプを 押したよ。" : ""}</h3><p>${ruby(s.why)}</p>`;
    };
  }

  const fields = [["guess","こう 思った"],["did","ためした こと"],["found","わかった こと"]];
  const written = note => fields.some(([key])=>note?.[key]?.trim());
  const noteIds = notes => window.PLACES.filter(s => written(notes[s.id])).map(s=>s.id);
  function passport(root,api) {
    const last = api.read("last3d",0);
    const notes = api.read("notes",{});
    const ids = noteIds(notes);
    const stamps = api.record.stamps;
    const box = shell(root,api,"passport","たんけん パスポート",`
      <div class="lr-panel lr-stack lr-paper">
        <div class="lr-friends">${dog}<div><h2>旅の記録を のこそう！</h2>
        <p>読んだ 場所 ${api.record.seen.length+api.record.atlas.seen.length}　スタンプ ${stamps.length+api.record.atlas.stamps.length}　星 ${Object.values(api.record.trails).reduce((sum,n)=>sum+n,0)}</p></div></div>
        <form class="lr-row">${select(valid(last) ? last : api.record.seen.at(-1) || 8,"記録する場所")}
          <button class="lr-btn lr-blue" type="submit">${api.icon("Pencil",18)} 発見を かく</button>
        </form>
        <div class="lr-row">${link("#passport-craft","紙で つくろう")}${link("#museum","立体博物館")}${link("#book","スタンプちょう")}</div>
      </div>
      <div class="lr-row">${postcard(api)}${resume(api)}</div>
      <h2>わたしの 発見帳</h2>
      <div class="lr-tiles" data-album></div>
      <h2>3D探検のスタンプ　${stamps.length} / ${api.sites.length}</h2>
      <div class="lr-row">${stamps.slice().reverse().map(id=>link("#passport-"+id,
        `${api.icon("Stamp",20)} ${esc(byId(id).name)}`,"lr-stamp")).join("") ||
        link("#quiz","クイズで スタンプを 集めよう →")}</div>`);
    $(box,"form").onsubmit = e => {e.preventDefault(); api.go("#passport-"+$(box,"select").value);};
    function draw(shots) {
      const list = [...new Set([...ids,...Object.keys(shots).map(Number)])].reverse();
      $(box,"[data-album]").innerHTML = list.map(id => `<a class="lr-entry" href="#passport-${id}">
        <img loading="lazy" alt="" src="${shots[id] || esc(byId(id).art || byId(id).image)}">
        <h3>${api.title(byId(id))}</h3>
        <p>${esc(notes[id]?.found || notes[id]?.did || notes[id]?.guess || "模型の 写真を 撮ったよ")}</p>
      </a>`).join("") || `<p class="lr-hint">3Dの 写真を 撮ったり、発見を メモしたりすると、ここに ならぶよ。</p>`;
    }
    draw({});
    photos(api).then(draw,()=>{});
  }

  function printPage(html) {
    document.querySelector(".lr-sheet")?.remove();
    const page = document.createElement("article");
    page.className = "lr-sheet";
    page.innerHTML = html;
    document.body.append(page);
    window.addEventListener("afterprint",()=>page.remove(),{once:true});
    window.print();
  }
  function notebook(root,api,s) {
    const notes = api.read("notes",{});
    const note = notes[s.id] || {};
    const box = shell(root,api,"passport","わたしの 発見帳",`
      <div class="lr-row">${link("#passport","← 一覧へ")}${resume(api)}</div>
      <div class="lr-panel lr-grid">
        <div class="lr-stack">
          <h2>${api.title(s)} ${api.record.stamps.includes(s.id) ? api.icon("Stamp") : ""}</h2>
          <div data-pic>${shot(s.id)}</div>
          <small data-label>3Dで 写真を 撮ると、ここに 一枚 のこせるよ。</small>
          <div class="lr-row">${link("#explore-"+s.id,"3Dへ","lr-blue")}${link("#guide-"+s.id,"ポチに きく")}${link("#study-"+s.id,"ずかんへ")}</div>
          <aside class="lr-hint"><h3>きみも たんけん！</h3>${ruby(data(s.id).tryIt)}
          ${s.id === 28 ? link("#passport-craft","紙で つくる") : ""}</aside>
        </div>
        <div class="lr-stack">
          <small>なまえや 住所は 書かないでね。この端末の中だけに のこるよ。</small>
          ${fields.map(([k,label])=>`<label>${label}<textarea rows="3" maxlength="120" name="${k}" placeholder="120文字まで">${esc(note[k])}</textarea></label>`).join("")}
          <div class="lr-row">${["上から 見たら、","水が 引いたら、","くらべると、"].map((v,i)=>btn("idea"+i,v,"lr-mini")).join("")}</div>
          <div class="lr-row">${btn("save","メモを 保存","lr-gold")}${btn("print","自由研究・A4に 印刷")}</div>
          <small>印刷には 3Dの 写真だけを 使うよ。写真が ない時は 絵を かけるよ。</small>
          <div role="status"></div>
        </div>
      </div>`);
    const out = $(box,"[role=status]");
    const current = () => Object.fromEntries(fields.map(([k])=>[k,$(box,`[name="${k}"]`).value]));
    function save(message) {
      const updated = api.read("notes",{});
      const values = current();
      if (written(values)) updated[s.id] = values;
      else delete updated[s.id];
      out.textContent = api.write("notes",updated) ? message : warn;
    }
    let picture;
    const ready = photos(api).then(shots => {
      picture = shots[s.id];
      if (!picture) return;
      $(box,"[data-pic]").innerHTML = `<img class="lr-render" alt="この場所の模型" src="${picture}">`;
      $(box,"[data-label]").innerHTML = `次に 撮ると この一枚と 入れかわるよ。<a class="lr-source" download="tanken-${s.id}.jpg" href="${picture}">写真を ほぞん</a>`;
    },()=>{ $(box,"[data-label]").textContent = "このブラウザでは 模型の写真を 開けなかったよ。"; });
    box.oninput = () => save("メモを 自動で 保存したよ。");
    box.onclick = async e => {
      const b = e.target.closest("[data-lr]");
      if (!b) return;
      if (b.dataset.lr.startsWith("idea")) {
        const area = $(box,"[name=found]");
        area.value = (area.value + b.textContent).slice(0,120);
        area.focus();
        save("メモを 自動で 保存したよ。");
      } else if (b.dataset.lr === "print") {
        await ready;
        if (!box.isConnected) return;
        const values = current();
        printPage(`<p>世界遺産たんけん隊　｜　わたしの自由研究　　　　　　　　　　月　　　日</p>
          <h1>${esc(s.name)}　<small>${esc(s.pref)}</small></h1>
          <div class="lr-sketch">${picture ? `<img src="${picture}" alt="学習用模型">` : "ここに 絵を かこう"}</div>
          ${fields.map(([k,label])=>`<section><h2>${label}</h2><p>${esc(values[k].trim().replace(/\s+/g," "))}</p></section>`).join("")}
          <small>${picture ? "写真は学習用の模型です。実際の形や縮尺と異なります。" : ""}　資料　${esc(s.source)}</small>`);
      } else save("メモを 保存したよ。");
    };
  }

  function craft(root,api) {
    const model = `<h2>ピラミッドの 展開図</h2>
      <p>太い線で 切って、点線で 折ろう。三角の ふちを テープで とめたら、上と 横から 見てみてね。</p>
      <svg class="lr-net" viewBox="0 0 320 320" role="img" aria-label="正方形の底と、四つの三角形の展開図">
        <path d="M112 112 160 34 208 112 286 160 208 208 160 286 112 208 34 160Z" fill="#fff" stroke="#183f57" stroke-width="2"/>
        <rect x="112" y="112" width="96" height="96" fill="none" stroke="#183f57" stroke-dasharray="4 3"/>
        <text x="160" y="164" text-anchor="middle" fill="#183f57" font-size="13">そこ</text>
      </svg><p>はさみは おとなと いっしょに 使おう。学習用の 模型だよ。</p>`;
    const box = shell(root,api,"passport","紙で つくろう",`<div class="lr-panel lr-grid">
      <div>${model}</div><div class="lr-stack"><h2>上から見たら 何の形？</h2>
      ${shot(28)}${btn("craft","A4で 展開図を 印刷","lr-gold")}
      ${link("#explore-28","3Dと くらべる")}${link("#passport-28","発見を かく")}</div></div>`);
    $(box,"button").onclick = () => printPage(model);
  }

  // Backups contain one profile. Rebuild every value from an allowlist and
  // merge progress without replacing existing drawings, notes or high scores.
  const format = "tanken-learning-1";
  const profileKeys = ["notes","explored","outfit","last3d","lastFlight","museum","course","lite"];
  const series = ["stamps","hearts","seen","films"];
  function snapshot(api) {
    const extras = {};
    for (const key of profileKeys) extras[key] = api.read(key,null);
    return {format,record:api.record,...extras};
  }
  function cleanPack(input) {
    const check = ok => { if (!ok) throw new Error("記録ファイルの形式を確認してください。"); };
    const object = value => !!value && typeof value === "object" && !Array.isArray(value);
    const list = items => {
      check(Array.isArray(items) && items.every(valid));
      return [...new Set(items)];
    };
    const string = (v,n) => {
      check(typeof v === "string" && v.length <= n);
      return v;
    };
    const keyed = (obj,read) => {
      const result = {};
      check(object(obj));
      for (const [id,value] of Object.entries(obj)) {
        check(valid(+id) && String(+id) === id);
        result[id] = read(value);
      }
      return result;
    };
    check(input?.format === format && object(input.record));
    const record = {};
    for (const key of series) record[key] = list(input.record[key]);
    record.atlas = window.Heritage.cleanRecord(input.record.atlas);
    record.wins = input.record.wins;
    check(Number.isSafeInteger(record.wins) && record.wins >= 0);
    record.trails = keyed(input.record.trails, stars => {
      check([1,2,3].includes(stars));
      return stars;
    });
    const notes = keyed(input.notes ?? {}, row => Object.fromEntries(
      fields.map(([k]) => [k,string(row[k] ?? "",120)])));
    const pictures = keyed(input.pictures ?? {}, value => {
      check(jpeg(value));
      return value;
    });
    const museum = {ids:list(input.museum?.ids ?? []),
      notes:keyed(input.museum?.notes ?? {},v=>string(v,80))};
    check(museum.ids.length <= 3);
    const pack = {record, notes, pictures, museum, explored:list(input.explored ?? [])};
    for (const key of ["last3d","lastFlight"]) if (valid(input[key])) pack[key] = input[key];
    if ([0,1,2].includes(input.outfit)) pack.outfit = input.outfit;
    if (typeof input.lite === "boolean") pack.lite = input.lite;
    const state = input.course;
    const c = course(state?.hash);
    if (c && Number.isInteger(state.step) && state.step >= 0 && state.step <= c.ids.length)
      pack.course = {hash:c.hash,step:state.step};
    return pack;
  }
  async function restore(api, imported) {
    const local = snapshot(api);
    const merged = {};
    for (const key of series) merged[key] = [...new Set([...local.record[key],...imported.record[key]])];
    merged.atlas = {};
    for (const key of ["hearts","stamps","seen"]) {
      merged.atlas[key] = [...new Set([...local.record.atlas[key],...imported.record.atlas[key]])];
    }
    merged.wins = Math.max(local.record.wins,imported.record.wins);
    merged.trails = {...local.record.trails};
    for (const [id,n] of Object.entries(imported.record.trails))
      merged.trails[id] = Math.max(merged.trails[id] || 0,n);
    const values = {
      notes:{...imported.notes,...local.notes},
      explored:[...new Set([...(local.explored || []),...imported.explored])],
      museum:{
        ids:[...new Set([...(local.museum?.ids || []),...imported.museum.ids])].slice(0,3),
        notes:{...imported.museum.notes,...local.museum?.notes},
      },
    };
    for (const key of ["outfit","last3d","lastFlight","course","lite"])
      if (local[key] == null && imported[key] != null) values[key] = imported[key];
    const shots = {...imported.pictures};
    if (Object.keys(shots).length) {
      const mine = await photos(api);
      for (const id of Object.keys(mine)) delete shots[id];
    }
    const changes = [[api.recordKey,merged], ...Object.entries(values).map(([k,v])=>["tanken3."+api.name+"."+k,v])];
    const rollback = changes.map(([k])=>[k,localStorage.getItem(k)]);
    try {
      for (const [key,value] of changes) localStorage.setItem(key,JSON.stringify(value));
      if (Object.keys(shots).length) await photos(api,shots);
    } catch (error) {
      for (const [k,v] of rollback) {
        if (v == null) localStorage.removeItem(k);
        else localStorage.setItem(k,v);
      }
      throw error;
    }
    Object.assign(api.record,merged);
  }

  function profiles(root,api) {
    const box = shell(root,api,"profiles","だれの たび？",`
      <div class="lr-panel lr-stack">
        <h2>じぶんの マークを えらぼう</h2><p>いぬは、いままでの 記録を ひきついでいるよ。マークを かえると 画面を 読み直すよ。</p>
        <div class="lr-profiles">${[0,1,2,3].map(i => {
          let n = 0;
          try {
            const saved = JSON.parse(localStorage.getItem("tanken.japan.v1"+(i?"."+i:"")));
            n = (saved?.stamps?.length || 0) + window.Heritage.cleanRecord(saved?.atlas).stamps.length;
          } catch {}
          const selected = i === +api.name;
          return `<button class="lr-btn" type="button" data-profile="${i}" aria-pressed="${selected}">
            <b>${badge(i)}</b><small>スタンプ ${Number(n) || 0}こ</small>${selected?"✓ いまのマーク":""}</button>`;
        }).join("")}</div>
        <p role="status"></p>
      </div>
      <div class="lr-panel lr-stack">
        <h2>おうちの方へ　記録の引っ越し</h2>
        <p>今のマークのスタンプ、星、お気に入り、読んだ場所、視聴記録、クイズの成績、模型の写真、発見帳、博物館やコースの記録を１つのファイルにまとめます。自由記入した内容も含むので、家族で大切に保管してください。</p>
        <p>端末内の保存です。ブラウザのデータを消す前に書き出してください。自動同期や、マーク別の鍵はありません。</p>
        <div class="lr-row">${btn("export","ファイルに 書き出す","lr-blue")}${btn("import","ファイルから 読み込む")}</div>
        <input type="file" accept=".json,application/json" hidden>
        <div role="status" data-backup></div>
      </div>`);
    const file = $(box,"input[type=file]");
    const status = $(box,"[data-backup]");
    let staged;
    const busy = value => box.querySelectorAll("button").forEach(b=>b.disabled=value);
    box.onclick = async e => {
      const button = e.target.closest("button");
      if (!button) return;
      const {profile,lr} = button.dataset;
      if (profile !== undefined) {
        if (profile !== api.name) {
          try {
            localStorage.setItem("tanken-profile",profile);
            location.reload();
          } catch { $(box,"[role=status]").textContent = warn; }
        }
        return;
      }
      if (lr === "import") {
        file.value = "";
        file.click();
      } else if (lr === "export") {
        busy(true);
        status.textContent = "記録をまとめています…";
        try {
          const pictures = await photos(api);
          const payload = {...snapshot(api),pictures};
          const blob = new Blob([JSON.stringify(payload)],{type:"application/json"});
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "tanken-"+api.name+"-"+new Date().toISOString().slice(0,10)+".json";
          a.click();
          setTimeout(()=>URL.revokeObjectURL(a.href),30000);
          status.textContent = "書き出し用ファイルを作成しました。ダウンロード先をご確認ください。";
        } catch { status.textContent = "写真や記録を取得できませんでした。ブラウザの保存設定をご確認ください。"; }
        finally { busy(false); }
      } else if (lr === "confirm" && staged) {
        busy(true);
        try {
          await restore(api,staged);
          staged = null;
          status.textContent = "読み込みました。";
          location.reload();
        } catch {status.textContent = warn;}
        finally { busy(false); }
      } else if (lr === "cancel") {
        staged = null;
        status.textContent = "読み込みを中止しました。";
      }
    };
    file.onchange = async () => {
      staged = null;
      const selected = file.files[0];
      if (!selected) return;
      busy(true);
      try {
        if (selected.size > 40*1024*1024) throw new Error("size");
        staged = cleanPack(JSON.parse(await selected.text()));
        status.innerHTML = `<div class="lr-stack lr-hint">
          <h3>${badge(api.name)}に追加しますか？</h3>
          <p>スタンプ ${staged.record.stamps.length+staged.record.atlas.stamps.length}こ、メモ ${noteIds(staged.notes).length}件、写真 ${Object.keys(staged.pictures).length}枚のファイルです。</p>
          <p>同じ場所のメモや写真はこの端末を優先し、星やクリア回数は多い方を残します。別の人の記録なら、空のマークへ切り替えてください。</p>
          <div class="lr-row">${btn("confirm","記録を 追加する","lr-blue")}${btn("cancel","やめる")}</div></div>`;
      } catch {status.textContent = "この形式のファイルは読み込めません。書き出したJSONファイルを選んでください。";}
      finally {busy(false);}
    };
  }

  function hub(root,api) {
    const key = location.hash;
    const match = /^#passport-(card-)?(\d+)$/.exec(key);
    if (key === "#profiles") profiles(root,api);
    else if (key.startsWith("#courses")) courses(root,api);
    else if (key === "#passport-craft") craft(root,api);
    else if (match && byId(match[2])) (match[1]?review:notebook)(root,api,byId(match[2]));
    else passport(root,api);
    return () => { document.querySelector(".lr-sheet")?.remove(); };
  }
  window.Learning = {hub,guide,photo,postcard,resume};
})();
