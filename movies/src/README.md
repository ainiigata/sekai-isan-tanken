# 30秒でわかる日本の世界遺産

3本とも日本語の音声とひらがなの字幕を収録しました。各場面は5秒です。イラストと音楽はこのアプリ用に制作しました。絵は学習用に特徴を強調した図で、実際の地形や縮尺、建物の細部、版画の構図や年輪の数を忠実に再現したものではありません。

## 内容の確認に使った資料

- **富士山**　[山梨県立富士山世界遺産センター](https://www.fujisan-whc.jp/about/feature.html)と[国際連合教育科学文化機関の世界遺産センター](https://whc.unesco.org/ja/list/1418)をもとに、山を神聖な場所と考えて登った人々と、葛飾北斎の版画が海外の画家に与えた影響を紹介しています。
- **姫路城**　[姫路市の子ども向け解説](https://www.city.himeji.lg.jp/himejikids/0000007105.html)と[姫路市の資料](https://www.city.himeji.lg.jp/kanko/cmsfiles/contents/0000030/30274/chapter3.pdf)をもとに、白鷺城の呼び名、壁や屋根瓦の継ぎ目に使われる漆喰の防火機能を紹介しています。
- **屋久島**　[環境省の世界自然遺産解説](https://www.env.go.jp/nature/isan/worldheritage/yakushima/uiversal/index.html)と[鹿児島県立博物館の自然だより](https://www.pref.kagoshima.jp/bc05/hakubutsukan/iimono/documents/105550_20231101104225-1.pdf)をもとに、年輪、樹脂と樹齢の関係を紹介しています。動画では樹脂を子どもに伝わる「あぶら」と表現しています。

## 音声のクレジット

音声合成には [MMDAgent Project Team](https://www.mmdagent.jp/) が提供する HTS Voice “Mei” を使用しました。話速と音量を調整しています。

Copyright © 2009–2013 Nagoya Institute of Technology, Department of Computer Science. [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/). 音声モデルに付属する表示文は [MEI-LICENSE.txt](MEI-LICENSE.txt) です。動画を紹介するときはこのクレジットも添えてください。

## 手元で作り直す

再生には準備は不要です。映像を変更したい場合だけ、下の手順で再生成できます。

1. 新しい空の作業フォルダを作り、その中にこのフォルダを `src` という名前でコピーします。以下は作業フォルダを起点に実行します。動画と同名のファイルがある場合、書き出しは停止します。
2. FFmpeg（libx264、AACが有効なもの）、Python 3.12、Node.js 24 を用意します。macOS ではヒラギノ丸ゴを使用します。ほかの環境では手元にある日本語フォントの絶対パスを環境変数 `JP_FONT` に指定してください。
3. `src/scenes.json` の各組の先頭は表示字幕、後ろは読み上げ用の文です。描画は `src/film.cjs`、音楽とナレーションは `src/sound.py` で変更できます。以下は macOS または Linux 向けの例です。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install 'pyopenjtalk-plus==0.4.1.post11' 'numpy==2.5.5'
npm install --no-save @napi-rs/canvas@0.1.100
.venv/bin/python src/sound.py
node src/film.cjs all --preview
node src/film.cjs all
```

最初の依存ライブラリ取得後、音声合成と映像生成は手元だけで実行できます。字幕ファイル（SRT）と動画ファイル（MP4）は作業フォルダ、音声と確認用の画像は `study` に出力します。特定の1本だけを描画するには `all` を `fuji`、`himeji`、`yakushima` のいずれかに置き換えます。動画は1280 × 720、毎秒24コマ、H.264、AAC、30秒です。サムネイルが必要な場合は次の例で書き出せます。

```sh
ffmpeg -ss 1.8 -i fuji.mp4 -vf scale=960:540 -frames:v 1 -c:v libwebp -q:v 84 -n fuji.webp
```
