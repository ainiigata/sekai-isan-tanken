# 世界遺産たんけん隊

[図鑑](index.html) ・ [せかいの たび](world.html) ・ [海外編の動画](index.html#world-films)

しば犬のポチと、日本27件と海外3件の世界遺産をめぐる絵ずかんです。海の向こうへ行くには「せかいへ！」を押してください。

![富士山としば犬のポチ](images/japan.webp)

## あそびかた

1. 「日本の ちず」なら地方、「せかいへ！」なら国を選びます。図鑑の「がいこく」で海外の絵だけを表示できます。サイコロは表示中の候補のうち、まだ読んでいない場所を優先します。
2. 解説を読んだら、絵を大きくしたり、県名の横の「ちずで見る」で場所を確かめたりしてみましょう。「よみあげ」で解説を声で聞けます。
3. [どうがシアター](index.html#theater)には全30件、各30秒の字幕付きオリジナルアニメがあります。種類や「まだ見ていない」作品で絞り込めます。YouTube は全30件に関連動画のリンクを設けました。確認画面の先は外部サイトです。保護者の方と一緒にご覧ください。
4. 3択問題に正解すると、スタンプが1個もらえます。海外編は3問。ほかに5問のコースや絵当てもあります。音楽と効果音は最初オフです。上のスピーカーで切り替えます。動画音声と読み上げは別に操作できます。

ブラウザ内に、読んだ場所・ハート・スタンプ・視聴済みのアニメ・クリアした回数を保存します。会員登録は不要です。端末間の同期はありません。ブラウザの保存データが消えると記録もなくなります。読み上げはあらかじめ用意した音声ファイルを再生します。聞きやすいよう図鑑の文章を一部言いかえています。

## せかいの たび・第1弾

| 国 | 絵ずかん | アニメの問い |
| --- | --- | --- |
| エジプト | [ギザのピラミッド](https://whc.unesco.org/en/list/86/) | ピラミッドを上から見たら？ |
| フランス | [モン・サン・ミシェルとその湾](https://whc.unesco.org/en/list/80/) | 海の真ん中にお城？ |
| オーストラリア | [グレート・バリア・リーフ](https://whc.unesco.org/en/list/154/) | サンゴは石？ 動物？ |

地図の点は学習用の代表地点です。日本は東京からの出発を示し、点線は場所をつなぐ目印です。登録地域の境界や実際の航路は示していません。地図は [Natural Earth の陸地データ](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) を加工しました。

## 手元で動かす

フォルダ構成を保ったまま `index.html` を開きます。ローカル配信で確認する場合は、このフォルダで `python3 -m http.server 8080 --bind 127.0.0.1` を実行し、[ローカル版](http://127.0.0.1:8080/) を開きます。ビルド手順や追加パッケージは不要です。

| ファイル | 内容 |
| --- | --- |
| `scripts/places.js` | 日本の1〜27は文化庁掲載順、海外は28以降。全30件の解説、問題、出典、動画情報。正答番号は0から始まります。 |
| `scripts/app.js` | 画面、移動、絞り込み、読み上げ、クイズ、記録 |
| `scripts/world.js`、`styles/world.css`、`images/land.svg` | 海外3か国と日本の位置、地図の拡大・縮小、海外スタンプ |
| `scripts/map.js` と `styles/map.css` | 9エリアの地図と代表地点 |
| `scripts/motion.js` と `scripts/sound.js` | 花びらや光、紙吹雪、7場面の音楽と10種類の効果音 |
| `scripts/films.js` と `voices/` | 作品の一覧と図鑑の読み上げ音声 |
| `movies/` | 動画、字幕、サムネイル。[再制作の手順と出典](movies/src/README.md) |
| `styles/main.css` | 画面とアニメーション。端末の「視差効果を減らす」に対応 |
| `check.cjs` | `node check.cjs` でデータ・画像・動画・地図の対応を検査 |

静的ファイルを GitHub Pages の main ブランチ、ルートから配信しています。JavaScript・CSS・画像などは相対パスです。

## 資料と表現

[文化庁の一覧](https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html)と[外務省の資料](https://www.mofa.go.jp/mofaj/gaiko/culture/kyoryoku/unesco/isan/world/isan_2.html)を参照し、2026年12月に日本の文化遺産22件、自然遺産5件を確認しました。各登録名と詳細資料は図鑑の「もっと くわしく」から開けます。絵ずかんの見出しは読みやすい短い名前です。

絵は OpenAI の画像生成を使用したイメージです。景色の組み合わせ、建物や生きものの細部、縮尺は実物と異なります。首里城はかつての姿を描いています。地図は学習用に簡略化し、複数の地域からなる遺産では代表地点を示しました。動画のリンク先は各配信元が管理しています。視聴時に広告や関連コンテンツが表示されることがあります。

- 地図は Natural Earth の [Admin 0](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/) と [Admin 1](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/) を加工しました（[Public Domain](https://www.naturalearthdata.com/about/terms-of-use/)）。
- 書体は [Zen Maru Gothic](fonts/Maru-LICENSE.txt)、[Mochiy Pop One](fonts/Mochiy-LICENSE.txt) の文字を絞った版です。新しい漢字を追加する場合、収録されていない文字には端末の書体が使われます。
- アイコンは [Lucide](scripts/icons-LICENSE.txt) とオリジナルの図案です。
- 動画のナレーションと図鑑の読み上げには [VOICEVOX Nemo](https://voicevox.hiroshiba.jp/nemo/)（女声6）を使用しました。[利用規約](https://voicevox.hiroshiba.jp/nemo/term/) に従い、音声を含む動画などを別の場所で使用する際にも「VOICEVOX Nemo」の表記を添えてください。

## 海外の世界遺産を追加するとき

1. 既存の番号はそのままにし、`scripts/places.js` で末尾に次の番号を付けます。国を表す `country` と、代表地点の `pin`（経度、緯度の順）を設定し、地図上の文字の重なりを確認します。
2. 絵を `images/番号.webp` に加え、`movies/src/guide.json` に読み上げ文を追加します。動画の台本と作画は [制作手順](movies/src/README.md) に沿い、`film.cjs` と `sound.py` に新しい台本の名前を登録します。
3. `scripts/films.js` の日本編より前に作品を加えます。図鑑の並び、総数、海外スタンプとクイズはデータから決まります。音声や字幕を含めて `node check.cjs` で照合し、実際の再生も確認します。
