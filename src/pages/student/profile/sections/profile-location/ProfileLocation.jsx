import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapClickHandler = ({ setPosition }) => {
  useMapEvents({
    click: (event) => {
      setPosition([event.latlng.lat, event.latlng.lng]);
    },
  });

  return null;
};

const ProfileLocation = () => {
  const [position, setPosition] = useState([36.5633, 53.0601]);

  return (
    <section className="w-full min-w-0 flex  flex-col gap-5">
      <h2 className="bold text-(--main-blue)">
        داخل نقشه موقعیت مکانی محل سکونت خود را انتخاب کنید
      </h2>

      <div className="aspect-2/1 min-h-64 w-full overflow-hidden rounded-2xl">
        <MapContainer center={position} zoom={13} className="size-full">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <MapClickHandler setPosition={setPosition} />

          <Marker
            position={position}
            draggable={true}
            eventHandlers={{
              dragend: (event) => {
                const { lat, lng } = event.target.getLatLng();
                setPosition([lat, lng]);
              },
            }}
          />
        </MapContainer>
      </div>
    </section>
  );
};

export default ProfileLocation;
