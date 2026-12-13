import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserLocation } from "../../../../../core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { useUserDetails } from "../../../../../hook/useUserDetails";
import { MapPin, MapPinOff, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const MapClickHandler = ({ setPosition }) => {
  useMapEvents({
    click: (event) => {
      setPosition([event.latlng.lat, event.latlng.lng]);
    },
  });

  return null;
};

const ProfileLocation = () => {
  const { t } = useTranslation("student");
  const { data: user } = useUserDetails();
  // console.log(user?.latitude, user?.longitude);
  const userInitialPosition = [
    user?.latitude ?? 36.5633,
    user?.longitude ?? 53.0601,
  ];

  const [position, setPosition] = useState(userInitialPosition);
  const [hasSelectedLocation, setHasSelectedLocation] = useState(false);
  const mapRef = useRef(null);
  const [isLocating, setIsLocating] = useState(false);

  const handleLocationChange = (newPosition) => {
    setPosition(newPosition);
    setHasSelectedLocation(true);
  };

  useEffect(() => {
    setPosition(userInitialPosition);
    mapRef.current?.flyTo(userInitialPosition, 14);
  }, [user]);

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateUserLocation,

    onSuccess: () => {
      toast.success(t("profile.map.saved"), {
        icon: toastIcon(MapPin),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || t("profile.socialLinks.saveError"),
        {
          icon: toastIcon(MapPinOff),
        },
      );
    },
  });

  const handleGetMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error(t("profile.map.locationError"), {
        icon: toastIcon(MapPinOff),
      });
      return;
    }
    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      (location) => {
        const { latitude, longitude } = location.coords;
        const newPosition = [latitude, longitude];
        handleLocationChange(newPosition);
        mapRef.current?.flyTo(newPosition, 16);
        setIsLocating(false);
      },

      (error) => {
        setIsLocating(false);
        if (error.code === 1) {
          toast.error(t("profile.map.enablePermission"), {
            icon: toastIcon(MapPinOff),
          });
        } else {
          toast.error(t("profile.map.locationError"), {
            icon: toastIcon(MapPinOff),
          });
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  };

  return (
    <section className="w-full min-w-0 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="bold text-(--main-blue)">
          {t("profile.map.instruction")}
        </h2>
        <button
          type="button"
          onClick={handleGetMyLocation}
          disabled={isLocating}
          className="rounded-xl bg-(--main-blue) px-4 py-2 text-sm text-white cursor-pointer disabled:opacity-50"
        >
          {isLocating ? t("profile.map.locating") : t("profile.map.myLocation")}
        </button>
      </div>

      <div className="aspect-2/1 min-h-64 w-full mx-auto overflow-hidden rounded-2xl">
        <MapContainer
          ref={mapRef}
          center={position}
          zoom={13}
          className="size-full"
        >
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
          {/* <span>Latitude: {position[0].toFixed(4)}</span>
          <span>Longitude: {position[1].toFixed(4)}</span> */}
        </div>

        <button
          type="button"
          disabled={!hasSelectedLocation}
          onClick={() => {
            if (!user?.birthDay) {
              toast.error(t("profile.socialLinks.completeAccount"), {
                icon: toastIcon(UserX),
              });
              return;
            }
            mutate({
              birthDay: user?.birthDay,
              Latitude: position[0].toFixed(6),
              Longitude: position[1].toFixed(6),
            });
          }}
          className="rounded-xl bg-(--main-blue) px-5 py-3 text-sm text-(--white) cursor-pointer transition-all disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-90 active:scale-[0.95]"
        >
          {t("profile.map.saveLocation")}
        </button>
      </div>
    </section>
  );
};

export default ProfileLocation;
