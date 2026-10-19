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
  const [hasSelectedLocation, setHasSelectedLocation] = useState(false);

  const handleLocationChange = (newPosition) => {
    setPosition(newPosition);
    setHasSelectedLocation(true);
  };

  return (
    <section className="w-full min-w-0 flex  flex-col gap-3">
      <h2 className="bold text-(--main-blue)">
        داخل نقشه موقعیت مکانی محل سکونت خود را انتخاب کنید
      </h2>

      <div className="aspect-2/1 min-h-64 w-full mx-auto overflow-hidden rounded-2xl">
        <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="size-full">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <MapClickHandler setPosition={handleLocationChange} />

          <Marker
            position={position}
            draggable={true}
            eventHandlers={{
              dragend: (event) => {
                const { lat, lng } = event.target.getLatLng();
                handleLocationChange([lat, lng]);
              },
            }}
          />
        </MapContainer>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div
          className="flex flex-wrap gap-4 text-sm text-(--text-secondary)"
          dir="ltr"
        >
          <span>Latitude: {position[0].toFixed(4)}</span>
          <span>Longitude: {position[1].toFixed(4)}</span>
        </div>

        <button
          type="button"
          disabled={!hasSelectedLocation}
          onClick={()=>{console.log(position)}}
          className="rounded-xl bg-(--main-blue) px-5 py-3 text-sm text-(--white) cursor-pointer transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-90 active:scale-[0.95]"
        >
          ثبت موقعیت
        </button>
      </div>
    </section>
  );
};

export default ProfileLocation;
