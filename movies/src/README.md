# 30秒でわかる世界遺産

日本27件と海外103件、計130本の学習アニメと、図鑑130件の読み上げを作り直すための資料です。[完成版のどうがシアター](../../index.html#theater)で視聴するだけなら、以下のインストールは不要です。

海外編第5弾では、ラオスのルアンパバーンからホンジュラスのコパンのマヤ遺跡までの30本を加えました。図鑑の内部IDは101〜130、世界地図の番号は74〜103です。台本は [horizon.json](horizon.json)、作画は [horizon.cjs](horizon.cjs) にあります。

動画は1本につき5秒の場面が6つあります。日本語ナレーション、ひらがな中心の字幕、オリジナル音楽を収録しています。地形や建物、動植物の大きさと動きは、子どもが違いを見つけやすいように図解しています。

## クレジット

**動画のナレーション・図鑑の読み上げ　[VOICEVOX Nemo](https://voicevox.hiroshiba.jp/nemo/)**

公式サイトの「女性6」、[音声モデルの対応表](https://github.com/VOICEVOX/voicevox_vvm#nemo-トーク)で「女声6・ノーマル」と表記される声です。モデルは `n0.vvm`、スタイル番号は `10006` です。話速、抑揚、音量を調整しています。動画や音声を単体で紹介するときも、[公式の利用規約](https://voicevox.hiroshiba.jp/nemo/term/)に従い、説明欄などに **VOICEVOX Nemo** と明記してください。

## 変更するファイル

| 台本 | 動画の識別名 | 描画 |
| --- | --- | --- |
| [scenes.json](scenes.json) | `fuji` 富士山、`himeji` 姫路城、`yakushima` 屋久島 | [film.cjs](film.cjs) |
| [nature.json](nature.json) | `site4`、`site13`、`site15`、`site24`、`site6`、`site8` | [nature.cjs](nature.cjs) |
| [temples.json](temples.json) | `site1`、`site5`、`site9`、`site10`、`site11`、`site16` | [temples.cjs](temples.cjs) |
| [history.json](history.json) | `site12`、`site21`、`site22`、`site23`、`site25`、`site27` | [history.cjs](history.cjs) |
| [industry.json](industry.json) | `site26`、`site14`、`site18`、`site20`、`site19`、`site7` | [industry.cjs](industry.cjs) が [mines.cjs](mines.cjs)、[craft.cjs](craft.cjs)、[peace.cjs](peace.cjs) を読み込みます |
| [giza.json](giza.json) | `site28` ギザ | [giza.cjs](giza.cjs) |
| [mont.json](mont.json) | `site29` モン・サン・ミシェル | [mont.cjs](mont.cjs) |
| [reef.json](reef.json) | `site30` グレート・バリア・リーフ | [reef.cjs](reef.cjs) |
| [wonders.json](wonders.json) | `site31` 万里の長城、`site32` マチュ・ピチュ、`site33` 自由の女神像 | [wonders.cjs](wonders.cjs) |
| [palaces.json](palaces.json) | `site34` タージ・マハル、`site35` アンコール・ワット、`site36` ペトラ | [palaces.cjs](palaces.cjs) |
| [wild.json](wild.json) | `site37` セレンゲティ国立公園、`site38` イグアスの滝、`site39` ガラパゴス諸島 | [wild.cjs](wild.cjs) |
| [venice.json](venice.json) | `site40` ベネチア | [venice.cjs](venice.cjs) |
| [expedition.json](expedition.json) | `site41` 〜 `site70` 海外編第3弾 | [expedition.cjs](expedition.cjs) |
| [voyage.json](voyage.json) | `site71` 〜 `site100` 海外編第4弾 | [voyage.cjs](voyage.cjs) |
| [horizon.json](horizon.json) | `site101` 〜 `site130` 海外編第5弾 | [horizon.cjs](horizon.cjs) |

- [world-art.cjs](world-art.cjs) は第4弾と第5弾の共通の描画処理です。このファイルを変更したら、両方のプレビューで絵や字幕の重なりを確認してください。
- 海外の28番以降はこの図鑑の通し番号です。日本編の1〜27番は[文化庁の日本の世界遺産一覧](https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html)の番号です。2番は `himeji`、3番は `yakushima`、17番は `fuji` です。
- 各台本の `place` が左上の地名、`captions` の各組が「表示字幕」「読み上げ文」の順です。先頭の問いは1行、残りの字幕は `\n` で2行に分けます。地名と数字の読みは、読み上げ文だけをカタカナにして調整できます。
- [film.cjs](film.cjs) は共通の作画・字幕・動画の書き出し、[sound.py](sound.py) は音声合成・音楽・字幕ファイルを担当します。[guide.json](guide.json) は図鑑の読み上げ専用で、全件を数字の番号で指定します。
- 台本と描画を新しい組で追加する場合は、同名の `.json` と `.cjs` を用意し、拡張子を除いた名前を `film.cjs` の `packs` と `sound.py` の `for pack in` のリストに追加します。既存の組に作品を足す場合は、その組の台本と描画の両方に同じ識別名を加えます。
- [作品一覧](../../scripts/films.js)の `file` は動画の識別名、`title` は最初の字幕とそろえます。制作には[図鑑データ](../../scripts/places.js)の `id` を使います。たとえば地図44番のオルホン渓谷なら、動画は `movies/site71.mp4`、図鑑の音声は `voices/71.m4a`、ミッションは [#mission-71](../../index.html#mission-71) です。[地図の番号と内部IDの対応表](../../README.md#せかいの-たび)も参照してください。

## 再制作の準備

完成版のファイルを保つため、空の作業フォルダに `movies/src/` の構成でこのフォルダをコピーします。以降は新しい作業フォルダの直下から実行してください。動画やサムネイルを作り直すたびに別の作業フォルダを使うと、旧版と比較できます。

制作時の環境は Apple シリコン搭載の Mac、Python 3.12、Node.js 24、FFmpeg です。FFmpeg は `libx264`、`aac`、`loudnorm` を利用します。字幕用フォントは macOS のヒラギノ丸ゴです。ほかのフォントを使うときは、日本語フォントファイルの絶対パスを環境変数 `JP_FONT` に設定します。

### 1. 映像とプレビュー

```sh
npm install --no-save @napi-rs/canvas@0.1.100
node movies/src/film.cjs all --preview
```

音声モデルの準備前でも実行できます。`movies/` にサムネイル（WebP、800 × 450）、`movies/study/` に各動画の6場面を並べた確認画像（JPEG）を出力します。`--poster` ではサムネイルだけを作れます。

### 2. 音声合成

以下の3点を公式配布元から取得し、作業フォルダの直下に置きます。配布条件は各リンク先で確認してください。モデル本体や実行ライブラリはアプリの再生に使いません。

1. [VOICEVOX CORE 0.17.1](https://github.com/VOICEVOX/voicevox_core/releases/tag/0.17.1) の Python 用パッケージ `voicevox_core-0.17.1-cp310-abi3-macosx_11_0_arm64.whl`
2. [VOICEVOX 用 ONNX Runtime 1.17.3](https://github.com/VOICEVOX/onnxruntime-builder/releases/tag/voicevox_onnxruntime-1.17.3) の `voicevox_onnxruntime-osx-arm64-1.17.3.tgz`
3. [VOICEVOX Nemo 音声モデル n0.vvm](https://github.com/VOICEVOX/voicevox_vvm/blob/main/vvms/n0.vvm) のバイナリ。制作時のモデルは 75,175,864 バイトで、SHA-256 は `f9793559a0ecad1622c15e68674860d7d00ce2736cf02b3f46b083e989c74ec7` です。

次の例は Apple シリコン向けです。別の環境では、OSとプロセッサーに合ったパッケージを選び、ライブラリのパスを変更します。Open JTalk の辞書は [pyopenjtalk-plus 0.4.1.post11](https://pypi.org/project/pyopenjtalk-plus/0.4.1.post11/) に同梱されたものを使用します。

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install 'pyopenjtalk-plus==0.4.1.post11' 'numpy==2.5.5' ./voicevox_core-0.17.1-cp310-abi3-macosx_11_0_arm64.whl
tar -xzf voicevox_onnxruntime-osx-arm64-1.17.3.tgz
export VV_RUNTIME="$PWD/voicevox_onnxruntime-osx-arm64-1.17.3/lib/libvoicevox_onnxruntime.1.17.3.dylib"
export VV_MODEL="$PWD/n0.vvm"
export VV_DICT="$(.venv/bin/python -c 'from importlib.util import find_spec; from pathlib import Path; print(Path(find_spec("pyopenjtalk").origin).parent / "dictionary")')"
test -f "$VV_RUNTIME" && test -f "$VV_MODEL" && test -f "$VV_DICT/sys.dic" && echo "音声合成の準備ができました"
```

新しいターミナルで再開するときは、同じ作業フォルダに移動し、上の `export` 3行を再実行します。

### 3. 全130本と図鑑の読み上げを作る

```sh
.venv/bin/python movies/src/sound.py all guide
node movies/src/film.cjs all
```

最初のコマンドで、動画用の音声と音楽を合成した `movies/study/*.wav`、字幕 `movies/*.srt`、図鑑の読み上げ `voices/1.m4a` から `voices/130.m4a` を作ります。`all` は全動画、`guide` は図鑑の読み上げを指定します。画面に出るカナの発音も確認してください。

次のコマンドで字幕を映像に焼き込み、音声付きの `movies/*.mp4` を作ります。動画は各30秒、1280 × 720、毎秒24コマ、映像 H.264、音声 AAC です。同名の MP4 があると書き出しは停止し、作成済みの図鑑音声はスキップされます。WAV、SRT、WebP、確認画像は再実行時に上書きされます。

### 海外編第5弾の30本だけを作る場合

音声合成の準備が済んだら、全件を作るコマンドの代わりに以下を実行します。`--preview` はサムネイルと確認画像、`--gallery` は図鑑用の字幕のない絵を作ります。図鑑用の絵は作業フォルダの `images/101.webp` 〜 `images/130.webp` に保存されます。

```sh
mkdir -p images
node movies/src/film.cjs horizon --preview
node movies/src/film.cjs horizon --gallery
.venv/bin/python movies/src/sound.py horizon
node movies/src/film.cjs horizon
```

第4弾を作るときは `horizon` を `voyage` に、第3弾を作るときは `expedition` に置き換えます。図鑑の読み上げも作る場合は、音声合成時に `guide` を追加します。`guide` は組の指定にかかわらず、図鑑全体のうち作業フォルダに音声がまだないものを作ります。たとえば1〜100番の音声を作業フォルダの `voices/` にコピーしてから `.venv/bin/python movies/src/sound.py guide horizon` を実行すると、図鑑の読み上げも新作30件だけを合成できます。

### 海外編第2弾の10本だけを作る場合

第2弾は4組の名前を指定します。

```sh
node movies/src/film.cjs wonders palaces wild venice --preview
.venv/bin/python movies/src/sound.py wonders palaces wild venice
node movies/src/film.cjs wonders palaces wild venice
```

**1本だけ作る場合**は、組の名前の代わりに作品の識別名を指定します。例は佐渡島の金山です。

```sh
.venv/bin/python movies/src/sound.py site26
node movies/src/film.cjs site26 --preview
node movies/src/film.cjs site26
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of compact movies/site26.mp4
```

### アプリでの確認

作業用フォルダで確認した動画（MP4）、字幕（SRT）、サムネイル（WebP）をアプリの `movies/` に、図鑑の読み上げ（M4A）を `voices/` に、図鑑用の絵（WebP）を `images/` に反映します。アプリ直下で `node check.cjs` を実行し、台本・作品名・映像・音声・字幕の対応を確認します。各アニメを実際に再生し、ナレーションの読み方や区切り、字幕と絵の重なり、音量を確かめてください。

## 主な参考資料

### 日本編

日本27件の登録名と所在地は[文化庁の一覧と各資産の解説](https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html)で確認できます。動画では次の資料も参考にしました。

- **自然と生き物**　環境省の[白神山地](https://www.env.go.jp/nature/isan/worldheritage/shirakami/uiversal/index.html)、[知床](https://www.env.go.jp/nature/isan/worldheritage/shiretoko/uiversal/index.html)、[小笠原諸島](https://www.env.go.jp/nature/isan/worldheritage/ogasawara/uiversal/index.html)、[屋久島](https://www.env.go.jp/nature/isan/worldheritage/yakushima/uiversal/index.html)、[奄美・沖縄](https://www.env.go.jp/nature/isan/worldheritage/amami/uiversal/index.html)、[鹿児島県立博物館の屋久杉資料](https://www.pref.kagoshima.jp/bc05/hakubutsukan/iimono/documents/105550_20231101104225-1.pdf)
- **富士山とお城**　[山梨県立富士山世界遺産センター](https://www.fujisan-whc.jp/about/feature.html)、[姫路市の白漆喰に関する資料](https://www.city.himeji.lg.jp/kanko/cmsfiles/contents/0000030/30274/chapter3.pdf#page=11)、[首里城公園の龍頭棟飾](https://oki-park.jp/shurijo/about/3798/3834)
- **寺社と庭**　[法隆寺の五重塔](https://www.horyuji.or.jp/garan/gojyunoto/)、[金閣寺の境内](https://www.shokoku-ji.jp/kinkakuji/guide/)、[東大寺の大仏の寸法](https://www.todaiji.or.jp/information/daibutsuden/)、[毛越寺の浄土庭園](https://motsuji.or.jp/keidai/index.html)
- **暮らしと歴史**　[三内丸山遺跡](https://sannaimaruyama.pref.aomori.jp/about/iseki/)、[飛鳥・藤原の宮都と石舞台古墳](https://asuka-fujiwara.jp/asuka-fujiwara/property/)、[広島市の原爆ドーム解説](https://www.city.hiroshima.lg.jp/atomicbomb-peace/1036664/1021115/1015065.html)
- **産業と建築**　[新潟県の佐渡島の金山](https://www.pref.niigata.lg.jp/site/sado-goldmine-kids/sg-031.html)、[長崎市の端島炭坑](https://www.city.nagasaki.lg.jp/page/3927.html)、[群馬県の富岡製糸場](https://worldheritage.pref.gunma.jp/tomikinu/index.php/kids-tomiokasilkmill/)、[国立西洋美術館の本館解説](https://www.nmwa.go.jp/jp/about/pdf/Brochure_jp_d.pdf)

### 海外編第2弾

登録名にはユネスコ世界遺産センターの各ページをリンクしています。図鑑では、広い登録範囲の中にある代表的な場所や生き物を取り上げることがあります。

| 作品 | 登録名・資料 | アニメで取り上げたこと |
| --- | --- | --- |
| `site31` | [万里の長城](https://whc.unesco.org/en/list/438/) | 昼は煙、夜は火を使って危険を知らせる仕組み。[駐ネパール中国大使館の解説](https://np.china-embassy.gov.cn/eng/78077/dzgly/200410/t20041027_1998035.html) |
| `site32` | [マチュ・ピチュの歴史保護区](https://whc.unesco.org/en/list/274/) | 急斜面に築いた段々畑と周辺の森。文化と自然の両方に価値がある複合遺産。 |
| `site33` | [自由の女神像](https://whc.unesco.org/en/list/307/) | フランスから贈られた像の銅が緑色に変わる様子。米国国立公園局の[よくある質問](https://www.nps.gov/stli/faqs.htm)と[リバティ島の年表](https://www.nps.gov/stli/learn/historyculture/liberty-island-a-chronology.htm) |
| `site34` | [タージ・マハル](https://whc.unesco.org/en/list/252/) | 白い大理石に色のついた石をはめて作る花模様。 |
| `site35` | [アンコール](https://whc.unesco.org/en/list/668/) | 3月と9月にアンコール・ワットの西門から見える朝日。[アンコール遺跡管理機構の解説](https://apsaraauthority.gov.kh/2023/09/22/angkor-wat-autumnal-equinox-2023/) |
| `site36` | [ペトラ](https://whc.unesco.org/en/list/326/) | 隊商の町と岩を削って造ったエル・ハズネ。[ヨルダン政府観光局の案内](https://jp.visitjordan.com/wheretogo/petra/)と[産業技術総合研究所の地質標本館](https://www.gsj.jp/Muse/sand/D-2156.html) |
| `site37` | [セレンゲティ国立公園](https://whc.unesco.org/en/list/156/) | 草や水を求めて移動するヌーの群れ。 |
| `site38` | [イグアス国立公園](https://whc.unesco.org/en/list/303/) | アルゼンチンとブラジルの国境に連なる滝の高さと幅。図鑑ではアルゼンチン側の登録地を紹介。 |
| `site39` | [ガラパゴス諸島](https://whc.unesco.org/en/list/1/) | 食べ物とくちばしの関係。[ロンドン自然史博物館のフィンチの教材](https://www.nhm.ac.uk/schools/teaching-resources/galapagos-finches-show-beak-differences.html) |
| `site40` | [ヴェネツィアとその潟](https://whc.unesco.org/en/list/394/) | ベネチアの島々をつなぐ橋と運河、ゴンドラと水上バス。[現地の交通事業者 ACTV の案内](https://actv.avmspa.it/it/node/248) |

### 海外編第1弾

- **エジプト**　[ユネスコの登録範囲](https://whc.unesco.org/en/list/86/)、[エジプト観光・考古省のギザ台地の解説](https://egymonuments.gov.eg/archaeological-sites/giza-plateau/)と[大ピラミッドの解説](https://egymonuments.gov.eg/en/monuments/the-great-pyramid)。
- **フランス**　[ユネスコの登録情報](https://whc.unesco.org/en/list/80/)、[修道院の歴史](https://www.abbaye-mont-saint-michel.fr/en/discover/history-of-the-monument)、[現地観光局の大潮の解説](https://www.ot-montsaintmichel.com/en/tide-schedules/high-tides-and-the-mascaret/)。
- **オーストラリア**　[ユネスコの登録情報](https://whc.unesco.org/en/list/154/)、[米国海洋大気庁のサンゴの解説](https://oceanservice.noaa.gov/facts/coral.html)。

### 海外編 第3弾の出典

[30件の一覧と世界遺産センターへのリンク](../../README.md#海外編-第3弾)を参照してください。各作品の地名・数値と学習用解説の資料は [study-data.js](../../scripts/study-data.js) の 41〜70 番にまとめています。アニメは地形や仕組みを説明する模式図です。実物は図鑑の写真で確認できます。

### 海外編 第4弾の出典

[第4弾の30件の一覧](../../README.md#海外編-第4弾)からユネスコ世界遺産センターの各登録ページを開けます。[study-data.js](../../scripts/study-data.js) の内部ID 71〜100に、各作品の資料と実写写真を2点ずつ収録しています。たとえば `site95` の[ビクトリアの滝](../../index.html#study-95)では、ザンビアとジンバブエにまたがる滝の水しぶきを、動画の絵と写真で見比べられます。

### 海外編 第5弾の出典

[第5弾の30件の一覧](../../README.md#海外編-第5弾)からユネスコ世界遺産センターの各登録ページを開けます。[study-data.js](../../scripts/study-data.js) の内部ID 101〜130に、各作品の資料と実写写真を2点ずつ収録しています。

たとえば [コパンのマヤ遺跡](../../index.html#study-130) の `site130` は、階段のどこに文字が刻まれているかを探す動画です。[ハーバード大学ピーボディ博物館の資料](https://peabody.harvard.edu/cmhicurrent-researchhieriglyphic-stairway)で、石に残った王たちの歴史や、地震で崩れた階段を調べる方法も確認できます。
