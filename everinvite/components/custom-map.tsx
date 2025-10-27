import assest from "@/json/assest";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { memo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

interface CustomMapProps {
  coordinates: LatLngExpression; // Ensures the coordinates are correctly typed
}
const customIcon = L.icon({
  iconUrl: assest.locationMapIcon, // Replace with the path to your image
  iconSize: [32, 32], // Size of the icon (width, height)
  iconAnchor: [16, 32], // Anchor of the icon (center bottom of the image)
  popupAnchor: [0, -32] // Position of the popup relative to the marker
});
const CustomMap = ({ coordinates, location }: any) => {
  console.log("coordinates", coordinates);

  return (
    <MapContainer
      center={coordinates}
      // center={[22.6020984, 88.38294549999999]}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "50vh", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        // url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        url="https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png"
      />
      <Marker
        position={coordinates}
        // position={[22.6020984, 88.38294549999999]}
        icon={customIcon}
      >
        {!!location && <Popup>{location}</Popup>}
      </Marker>
    </MapContainer>
  );
};

export default memo(CustomMap);
