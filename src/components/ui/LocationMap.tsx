import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Vite/React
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
  const [isReady, setIsReady] = useState(false);
  const [mapKey, setMapKey] = useState<string>("");
  const previousCoordsRef = useRef<string>("");
  const initializationAttemptedRef = useRef(false);

  const hasLocationSelection =
    country != null && state != null && city != null;
  const hasCoordinates = latitude !== null && longitude !== null;

  const shouldRenderMap = hasLocationSelection;

  const displayCenter: [number, number] = hasCoordinates
    ? [latitude!, longitude!]
    : WORLD_CENTER;
  const displayZoom = hasCoordinates ? DETAIL_ZOOM : WORLD_ZOOM;

  const coordsKey = hasCoordinates
    ? `${latitude!.toFixed(4)}-${longitude!.toFixed(4)}`
    : `pending-${country}-${state}-${city}`;

  useEffect(() => {
    if (!shouldRenderMap) {
      setTimeout(() => {
        setIsReady(false);
      }, 0);
      initializationAttemptedRef.current = false;
      previousCoordsRef.current = "";
      return;
    }

    if (coordsKey === previousCoordsRef.current && isReady) {
      return;
    }

    if (
      initializationAttemptedRef.current &&
      coordsKey === previousCoordsRef.current
    ) {
      return;
    }

    previousCoordsRef.current = coordsKey;
    initializationAttemptedRef.current = true;

    setTimeout(() => {
      setMapKey(
        `map-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      );
      setTimeout(() => {
        setIsReady(true);
      }, 0);
    }, 0);
  }, [shouldRenderMap, coordsKey, isReady]);

  if (!shouldRenderMap || !isReady) {
    return null;
  }

  if (!mapKey) {
    return null;
  }

  return (
    <div
      key={mapKey}
      className="w-full h-64 md:h-96 rounded-lg overflow-hidden border border-gold/20 shadow-sm bg-white/50"
      style={{
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      }}
    >
      <MapContainer
        key={mapKey}
        center={displayCenter}
        zoom={displayZoom}
        scrollWheelZoom={false}
        className="w-full h-full rounded-lg"
        style={{ zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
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