// TASK 1: Paste map creation code here
 const map = L.map("map").setView([27.5, 90.4], 8);

// TASK 2: Paste basemap code here
const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);
 

// TASK 3: Paste layer group code here

const dzongkhagLayer = L.layerGroup().addTo(map);
const gpslayer = L.layerGroup().addTo(map);

// GPSicon
const gpsIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -28],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [40, 40]
});


// TASK 4: Paste zoom function here
function zoomToBhutan() {
  map.setView([27.5, 90.4], 8);
}

// TASK 5: Paste GeoJSON layer loading code here
fetch("../data/bhutan_dzong_web.geojson")
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {
      style: {
        color: "black",
        weight: 1,
        fillColor: "orange",
        fillOpacity: 0.3
      },
      onEachFeature: function(feature, layer) {
        layer.bindPopup("Dzongkhag Boundary");
      }
    }).addTo(dzongkhagLayer);
  });

fetch("../data/gps_first_order.geojson")
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {

      // THIS is the key fix
      pointToLayer: function (feature, latlng) {
        return L.marker(latlng, { icon: gpsIcon });
      },

      onEachFeature: function(feature, layer) {
        layer.bindPopup("GPS station");
      }

    }).addTo(gpslayer);
  });



// TASK 6: Paste layer control code here
const overlayMaps = {
  "Dzongkhag Boundary": dzongkhagLayer,
  "GPS station": gpslayer,
  
};

L.control.layers(null, overlayMaps).addTo(map);
