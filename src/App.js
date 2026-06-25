import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 12);
  }, [position, map]);

  return null;
}

export default function App() {
  const [position, setPosition] = useState([34.0837, 74.7973]); // Srinagar
const [gpsStatus, setGpsStatus] = useState("Connected");
const [accuracy, setAccuracy] = useState("1.5 m");
const [satellites, setSatellites] = useState(12);
const [direction, setDirection] = useState("North-East");
// TEMPORARILY DISABLE GPS
// useEffect(() => {
// }, []);

  // useEffect(() => {
  //   navigator.geolocation.watchPosition(
  //     (pos) => {
  //       setPosition([
  //         pos.coords.latitude,
  //         pos.coords.longitude,
  //       ]);
  //     },
  //     (err) => console.log(err),
  //     {
  //       enableHighAccuracy: true,
  //     }
  //   );
  // }, []);

  return (
  <div
    style={{
      height: "100vh",
      width: "100%",
      position: "relative"
    }}
  >
    <div
  style={{
    position: "absolute",
    top: "10px",
    right: "10px",
    zIndex: 1000,
    background: "white",
    padding: "12px",
    border: "2px solid black",
    borderRadius: "8px",
    fontWeight: "bold",
    minWidth: "250px",
    lineHeight: "1.8"
  }}
>
  <div>Latitude : {position[0].toFixed(6)}</div>
  <div>Longitude : {position[1].toFixed(6)}</div>
  <div>Direction : {direction}</div>
  <div>Satellites : {satellites}</div>
  <div>GPS Accuracy : {accuracy}</div>
  <div>GPS Status : {gpsStatus}</div>
</div>
  <MapContainer
        center={position}
        zoom={12}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          
  url="/tiles/{z}/{x}/{y}.png"
  maxZoom={16}
/>
        

        <Marker position={position}>
          
            <Popup>
  <b>Current GPS Position</b>

  <br /><br />

  Latitude : {position[0].toFixed(6)}
  <br />
  Longitude : {position[1].toFixed(6)}
  <br />
  Direction : {direction}
  <br />
  Satellites : {satellites}
  <br />
  GPS Accuracy : {accuracy}
  <br />
  GPS Status : {gpsStatus}
</Popup>
        </Marker>

        <RecenterMap position={position} />
      </MapContainer>
    </div>
  );
}