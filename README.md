# ① 課題名

スタバ検索型　地図アプリ

## ② 課題内容（どんな作品か）

- 地図アプリです。
- 現在地の半径 2km 以内にあるスタバの所在地を視覚的に把握できます。

## ③ アプリのデプロイ URL

- https://tedped.github.io/kadai05-api/

## ④ アプリのログイン用 ID または Password（ある場合）

- ID: なし
- PW: なし

## ⑤ 工夫した点・こだわった点

- Geolocation.js、Leaflet.js、OpenStreetMap を組み合わせて作成しました。
- 具体的には、現在地の把握が可能となる「Geolocation.js」、任意の地図アプリに情報を付加できる「Leaflet.js」、オープンソース地図アプリ「OpenStreetMap」、広範な情報を地図に付加できる OpenStreetMap の API「OverpassAPI」の 4 点を活用しました。

## ⑥ 難しかった点・次回トライしたいこと（又は機能）

- お店の詳細情報や、お店まで移動する所要時間など、色々機能を拡張させてみたいと思います。

## ⑦ フリー項目（感想、シェアしたいこと等なんでも）

[感想]

- 本講義以外にも取り組み始めるようになり徐々に負荷が増してきましたが笑、まあ楽しいので仕方ないです。

[参考記事]

- 1.地図に情報をレイヤー配置させる JS ライブラリ 「Leaflet.js」の説明<br>https://leafletjs.com/examples/quick-start/
- 2.OpenStreetMap 公式 API「OverpassAPI」に関する記事 Overpass API のススメ<br>https://qiita.com/K-Sakanoshita/items/0c610d76bba2e7245ea5
