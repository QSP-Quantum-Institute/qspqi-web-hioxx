import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface IconDefaultPrototype {
  _getIconUrl?: string;
}

const iconPrototype = L.Icon.Default.prototype as IconDefaultPrototype;
if (iconPrototype._getIconUrl !== undefined) {
  delete iconPrototype._getIconUrl;
}

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const WORLD_CENTER: [number, number] = [20, 0];
const WORLD_ZOOM = 2;
const DETAIL_ZOOM = 13;

interface LocationMapProps {
  latitude: number | null;
  longitude: number | null;
  city?: string | null;
  country?: string | null;
  state?: string | null;
  onPositionChange?: (lat: number, lon: number) => void;
}

function MapUpdater({
  latitude,
  longitude,
}: {
  latitude: number | null;
  longitude: number | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (latitude !== null && longitude !== null) {
      map.setView([latitude, longitude], DETAIL_ZOOM);
    }
  }, [latitude, longitude, map]);

  return null;
}

function MapClickHandler({
  onPositionChange,
}: {
  onPositionChange: (lat: number, lon: number) => void;
}) {
  useMapEvents({
    click(event) {
      onPositionChange(event.latlng.lat, event.latlng.lng);
    },
  });
  return null;
}

export function LocationMap({
  latitude,
  longitude,
  city,
  country,
  state,
  onPositionChange,
}: LocationMapProps) {
  const [mounted, setMounted] = useState(false);

  const hasLocationSelection =
    country != null && state != null && city != null;
  const hasCoordinates = latitude !== null && longitude !== null;

  useEffect(() => {
    if (!hasLocationSelection) {
      const timeoutId = window.setTimeout(() => setMounted(false), 0);
      return () => window.clearTimeout(timeoutId);
    }
    const timeoutId = window.setTimeout(() => setMounted(true), 0);
    return () => {
      window.clearTimeout(timeoutId);
      setMounted(false);
    };
  }, [hasLocationSelection]);

  if (!hasLocationSelection || !mounted) {
    return null;
  }

  const displayCenter: [number, number] = hasCoordinates
    ? [latitude!, longitude!]
    : WORLD_CENTER;
  const displayZoom = hasCoordinates ? DETAIL_ZOOM : WORLD_ZOOM;

  return (
    <div className="h-60 w-full overflow-hidden rounded-plate border border-gold/20 bg-plate">
      <MapContainer
        center={displayCenter}
        zoom={displayZoom}
        scrollWheelZoom={false}
        className="h-full w-full rounded-plate"
        style={{ zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {hasCoordinates && (
          <Marker
            position={[latitude!, longitude!]}
            draggable={onPositionChange !== undefined}
            eventHandlers={
              onPositionChange
                ? {
                    dragend: (event) => {
                      const latlng = event.target.getLatLng();
                      onPositionChange(latlng.lat, latlng.lng);
                    },
                  }
                : undefined
            }
          />
        )}
        {onPositionChange && (
          <MapClickHandler onPositionChange={onPositionChange} />
        )}
        <MapUpdater latitude={latitude} longitude={longitude} />
      </MapContainer>
    </div>
  );
}
