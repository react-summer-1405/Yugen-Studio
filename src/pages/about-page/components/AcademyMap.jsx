import { useTranslation } from "react-i18next";
import { MapPinned } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { icon } from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIconRetina from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

const mapIcon = icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const AcademyMap = ({ coordinates }) => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-bold">
        {t("about.academy.location")}
      </h3>

      <div className="relative isolate w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-(--gray-400)">
        {coordinates ? (
          <MapContainer
            center={coordinates}
            zoom={16}
            scrollWheelZoom={false}
            className="w-full h-full"
          >
            <TileLayer
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            <Marker position={coordinates} icon={mapIcon}>
              <Popup>{t("about.academy.title")}</Popup>
            </Marker>
          </MapContainer>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-(--filter-inputs) text-(--text-secondary)">
            <MapPinned size={32} />

            <span className="text-sm">
              {t("about.notAvailable")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademyMap;