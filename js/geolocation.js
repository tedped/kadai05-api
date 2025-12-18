//1．位置情報の取得に成功した時の処理
function mapsInit(position) {
  //　以下、Geolocation.js
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const acc = position.coords.accuracy;
  const date = new Date(position.timestamp);
  const html =
    "緯度" +
    lat +
    ",  " +
    "経度" +
    lon +
    ",  " +
    "距離" +
    acc +
    ",  " +
    "時間" +
    date;

  //　以下、OverpassAPI
  //　現在位置半径1km以内にあるスタバの位置情報を取得する処理を設定
  const buildOverpassQuery = (lat, lon, radius = 2000) => `
  [out:json];
  (node
    ["amenity"="cafe"]
    ["name"~"Starbucks|スターバックス"]
    (around:${radius},${lat},${lon});
  );
  out;`;

  //　buildOverpassQuery処理を使い、スタバの位置情報を取得
  const fetchStarbucks = async (lat, lon) => {
    const query = buildOverpassQuery(lat, lon);
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: query,
    });
    const data = await res.json();
    return data.elements;
  };

  //　以下、Leaflet.js
  //　ベースとなるマップを設定、OpenStreetMapを使用
  const map = L.map("map", {
    zoomControl: true,
  }).setView([lat, lon], 18);
  const baseMap = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      minZoom: 15,
      tileSize: 256,
      attribution: "&copy; OpenStreetMap contributors",
    }
  );

  //   現在地のアイコンを設定
  //   const icon = L.icon({
  //     iconUrl: "pin.png",
  //     iconSize: [64, 64],
  //     iconAnchor: [16, 32],
  //   });

  //   現在地のマーカーを設定
  const marker = L.marker(
    [lat, lon]
    //  ,{ icon }
  )
    .addTo(map)
    .bindPopup("現在地");

  //   現在地を中心とした円を設定
  const accuracyCircle = L.circle([lat, lon], {
    radius: acc,
    color: "blue",
    fillColor: "blue",
    fillOpacity: 0.15,
  }).addTo(map);

  //　スタバのアイコンを設定
  //   const icon = L.icon({
  //     iconUrl: "pin.png",
  //     iconSize: [64, 64],
  //     iconAnchor: [16, 32],
  //   });

  //  スタバの位置情報を基にマーカーする機能を設定
  const addStarbucksMarkers = (map, shops) => {
    shops.forEach((shop) => {
      const { lat, lon, tags } = shop;
      L.marker(
        [lat, lon]
        //  ,{ icon }
      )
        .addTo(map)
        .bindPopup(tags.name || "Starbucks");
    });
  };

  //  取得したスタバの位置情報を基にマーカーを設定
  const initStarbucks = async (map, lat, lon) => {
    const shops = await fetchStarbucks(lat, lon);
    addStarbucksMarkers(map, shops);
  };

  //  ベースとなるマップにレイヤー表示するLeaflet.jsの土台を実装
  baseMap.addTo(map);
  //  現在地を表すマーカーを実装
  marker.setLatLng([lat, lon]);
  //　現在地を中心とした円を実装
  accuracyCircle.setLatLng([lat, lon]);
  accuracyCircle.setRadius(acc);
  //　Leaflet.jsのマーカーをクリックした時のイベントを実装
  marker.on("click", () => {
    marker.bindPopup(`緯度:${lat}<br>経度:${lon}`).openPopup();
  });
  //　Flyto=演出付き移動を実装
  map.flyTo([lat, lon], 17);
  //  周囲にあるスタバの位置を表すマーカーを実装
  initStarbucks(map, lat, lon);
  //  緯度、経度、距離、測位時日時の表示を実装
  document.querySelector("#coords").textContent = html;
}

//2． 位置情報の取得に失敗した場合の処理
function mapsError(error) {
  let e = "";
  if (error.code == 1) {
    //1＝位置情報取得が許可されてない（ブラウザの設定）
    e = "位置情報が許可されてません";
  }
  if (error.code == 2) {
    //2＝現在地を特定できない
    e = "現在位置を特定できません";
  }
  if (error.code == 3) {
    //3＝位置情報を取得する前にタイムアウトになった場合
    e = "位置情報を取得する前にタイムアウトになりました";
  }
  alert("エラー：" + e);
}

//3.位置情報取得オプション
const set = {
  enableHighAccuracy: true, //より高精度な位置を求める
  timeout: 10000, //10秒以内に現在地情報を取得できなければ、処理を終了
  maximumAge: 20000, //最後の現在地情報取得が20秒以内であればその情報を再利用する設定
};
