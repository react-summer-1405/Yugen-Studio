import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUserDetails,
  updateUserLocation,
} from "../../../../../core/services/user/user.service";
import { toast } from "react-toastify";
import { data } from "react-router-dom";
import { useUserDetails } from "../../../../../hook/useUserDetails";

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

  const { data } = useUserDetails();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateUserLocation,

    onSuccess: () => {
      toast.success("اطلاعات لوکیشن با موفقیت ثبت شد");

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "ثبت اطلاعات شکست خورد");
    },
  });

  const handleLocationChange = (newPosition) => {
    setPosition(newPosition);
    setHasSelectedLocation(true);
  };

  return (
    <section className="w-full min-w-0 flex  flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="bold text-(--main-blue)">
          داخل نقشه موقعیت مکانی محل سکونت خود را انتخاب کنید
        </h2>
        <button
        onClick={()=>{}}
        >لوکیشن من</button>
      </div>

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
          onClick={() => {
            if (!data?.birthDay) {
              toast.error("لطفا بخش اطلاعات حساب کاربری را تکمیل کنید");
              return;
            }
            mutate({
              birthDay: data?.birthDay,
              Latitude: position[0].toFixed(6),
              Longitude: position[1].toFixed(6),
            });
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
