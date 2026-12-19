# 30秒でわかる世界遺産

全30本の学習アニメと、図鑑30件の読み上げを作り直すための資料です。完成版をアプリで見るだけなら、以下のインストールは不要です。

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

- 海外の28番以降はこの図鑑の通し番号です。日本編の1〜27番は[文化庁の日本の世界遺産一覧](https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html)の番号です。2番は `himeji`、3番は `yakushima`、17番は `fuji` です。
- 各台本の `place` が左上の地名、`captions` の各組が「表示字幕」「読み上げ文」の順です。先頭の問いは1行、残りの字幕は `\n` で2行に分けます。地名と数字の読みは、読み上げ文だけをカタカナにして調整できます。
- [film.cjs](film.cjs) は共通の作画・字幕・動画の書き出し、[sound.py](sound.py) は音声合成・音楽・字幕ファイルを担当します。[guide.json](guide.json) は図鑑の読み上げ専用で、全件を数字の番号で指定します。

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

### 3. 全30本と図鑑の読み上げを作る

```sh
.venv/bin/python movies/src/sound.py all guide
node movies/src/film.cjs all
```

最初のコマンドで、動画用の音声と音楽を合成した `movies/study/*.wav`、字幕 `movies/*.srt`、図鑑の読み上げ `voices/1.m4a` から `voices/30.m4a` を作ります。`all` は全動画、`guide` は図鑑の読み上げを指定します。画面に出るカナの発音も確認してください。

次のコマンドで字幕を映像に焼き込み、音声付きの `movies/*.mp4` を作ります。動画は各30秒、1280 × 720、毎秒24コマ、映像 H.264、音声 AAC です。同名の MP4 があると書き出しは停止し、作成済みの図鑑音声はスキップされます。WAV、SRT、WebP、確認画像は再実行時に上書きされます。

**1本だけ作る場合**は、全件のコマンドの代わりに次のように指定します。例は佐渡島の金山です。

```sh
.venv/bin/python movies/src/sound.py site26
node movies/src/film.cjs site26 --preview
node movies/src/film.cjs site26
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of compact movies/site26.mp4
```

## 主な参考資料

全件の登録名と所在地は[文化庁の一覧と各資産の解説](https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html)で確認できます。動画では次の資料も参考にしました。

- **自然と生き物**　環境省の[白神山地](https://www.env.go.jp/nature/isan/worldheritage/shirakami/uiversal/index.html)、[知床](https://www.env.go.jp/nature/isan/worldheritage/shiretoko/uiversal/index.html)、[小笠原諸島](https://www.env.go.jp/nature/isan/worldheritage/ogasawara/uiversal/index.html)、[屋久島](https://www.env.go.jp/nature/isan/worldheritage/yakushima/uiversal/index.html)、[奄美・沖縄](https://www.env.go.jp/nature/isan/worldheritage/amami/uiversal/index.html)、[鹿児島県立博物館の屋久杉資料](https://www.pref.kagoshima.jp/bc05/hakubutsukan/iimono/documents/105550_20231101104225-1.pdf)
- **富士山とお城**　[山梨県立富士山世界遺産センター](https://www.fujisan-whc.jp/about/feature.html)、[姫路市の白漆喰に関する資料](https://www.city.himeji.lg.jp/kanko/cmsfiles/contents/0000030/30274/chapter3.pdf#page=11)、[首里城公園の龍頭棟飾](https://oki-park.jp/shurijo/about/3798/3834)
- **寺社と庭**　[法隆寺の五重塔](https://www.horyuji.or.jp/garan/gojyunoto/)、[金閣寺の境内](https://www.shokoku-ji.jp/kinkakuji/guide/)、[東大寺の大仏の寸法](https://www.todaiji.or.jp/information/daibutsuden/)、[毛越寺の浄土庭園](https://motsuji.or.jp/keidai/index.html)
- **暮らしと歴史**　[三内丸山遺跡](https://sannaimaruyama.pref.aomori.jp/about/iseki/)、[飛鳥・藤原の宮都と石舞台古墳](https://asuka-fujiwara.jp/asuka-fujiwara/property/)、[広島市の原爆ドーム解説](https://www.city.hiroshima.lg.jp/atomicbomb-peace/1036664/1021115/1015065.html)
- **産業と建築**　[新潟県の佐渡島の金山](https://www.pref.niigata.lg.jp/site/sado-goldmine-kids/sg-031.html)、[長崎市の端島炭坑](https://www.city.nagasaki.lg.jp/page/3927.html)、[群馬県の富岡製糸場](https://worldheritage.pref.gunma.jp/tomikinu/index.php/kids-tomiokasilkmill/)、[国立西洋美術館の本館解説](https://www.nmwa.go.jp/jp/about/pdf/Brochure_jp_d.pdf)

- **エジプト**　[ユネスコの登録範囲](https://whc.unesco.org/en/list/86/)、[エジプト観光・考古省のギザ台地の解説](https://egymonuments.gov.eg/archaeological-sites/giza-plateau/)と[大ピラミッドの解説](https://egymonuments.gov.eg/en/monuments/the-great-pyramid)。
- **フランス**　[ユネスコの登録情報](https://whc.unesco.org/en/list/80/)、[修道院の歴史](https://www.abbaye-mont-saint-michel.fr/en/discover/history-of-the-monument)、[現地観光局の大潮の解説](https://www.ot-montsaintmichel.com/en/tide-schedules/high-tides-and-the-mascaret/)。
- **オーストラリア**　[ユネスコの登録情報](https://whc.unesco.org/en/list/154/)、[米国海洋大気庁のサンゴの解説](https://oceanservice.noaa.gov/facts/coral.html)。
