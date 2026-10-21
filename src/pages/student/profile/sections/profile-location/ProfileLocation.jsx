import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMutation } from "@tanstack/react-query";
import { updateUserLocation } from "../../../../../core/services/user/user.service";
import { toast } from "react-toastify";
import { data } from "react-router-dom";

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

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateUserLocation,
  });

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
        <MapContainer center={position} zoom={13} className="size-full">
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
          onClick={async () => {
            const data = {
              Latitude: position[0].toFixed(6),
              Longitude: position[1].toFixed(6),
            };
            try {
              const response = await mutateAsync(data);
              toast.success("اطلاعات لوکیشن با موفقیت ثبت شد");
            } catch (error) {
              toast.error(
                error.response?.data?.message || "ثبت اطلاعات شکست خورد"
              );
            }
          }}
          className="rounded-xl bg-(--main-blue) px-5 py-3 text-sm text-(--white) cursor-pointer transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-90 active:scale-[0.95]"
        >
          ثبت موقعیت
        </button>
      </div>
    </section>
  );
};

export default ProfileLocation;
