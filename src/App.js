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
    map.setView(position, 15);
  }, [position, map]);

  return null;
}

export default function App() {
  const [position, setPosition] = useState([20.5937, 78.9629]);

  useEffect(() => {
    navigator.geolocation.watchPosition(
      (pos) => {
        setPosition([
          pos.coords.latitude,
          pos.coords.longitude,
        ]);
      },
      (err) => console.log(err),
      {
        enableHighAccuracy: true,
      }
    );
  }, []);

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
    padding: "10px",
    border: "2px solid black",
    borderRadius: "5px",
    fontWeight: "bold"
  }}
>
  Latitude: {position[0].toFixed(6)}
  <br />
  Longitude: {position[1].toFixed(6)}
</div>  <MapContainer
        center={position}
        zoom={15}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            Latitude: {position[0]}
            <br />
            Longitude: {position[1]}
          </Popup>
        </Marker>

        <RecenterMap position={position} />
      </MapContainer>
    </div>
  );
}