import { useEffect, useRef } from "react";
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

const WORLD_CENTER: L.LatLngExpression = [20, 0];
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

/**
 * Leaflet must init once per DOM node. react-leaflet MapContainer remounts on
 * StrictMode and on lat/lon hydrate ("Map container is already initialized").
 */
export function LocationMap({
  latitude,
  longitude,
  onPositionChange,
}: LocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const onPositionChangeRef = useRef(onPositionChange);
  const latitudeRef = useRef(latitude);
  const longitudeRef = useRef(longitude);

  useEffect(() => {
    onPositionChangeRef.current = onPositionChange;
    latitudeRef.current = latitude;
    longitudeRef.current = longitude;
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) {
      return;
    }

    const startLat = latitudeRef.current;
    const startLon = longitudeRef.current;
    const hasStart = startLat !== null && startLon !== null;

    const map = L.map(el, {
      center: hasStart ? [startLat, startLon] : WORLD_CENTER,
      zoom: hasStart ? DETAIL_ZOOM : WORLD_ZOOM,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    map.on("click", (event: L.LeafletMouseEvent) => {
      onPositionChangeRef.current?.(event.latlng.lat, event.latlng.lng);
    });

    mapRef.current = map;

    const rafId = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });
    const onResize = () => {
      map.invalidateSize();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    if (latitude === null || longitude === null) {
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }
      return;
    }

    const next: L.LatLngExpression = [latitude, longitude];
    map.setView(next, DETAIL_ZOOM);

    if (markerRef.current) {
      markerRef.current.setLatLng(next);
      return;
    }

    const marker = L.marker(next, {
      draggable: onPositionChangeRef.current !== undefined,
    });
    marker.on("dragend", () => {
      const latlng = marker.getLatLng();
      onPositionChangeRef.current?.(latlng.lat, latlng.lng);
    });
    marker.addTo(map);
    markerRef.current = marker;
  }, [latitude, longitude]);

  return (
    <div className="h-60 w-full overflow-hidden rounded-plate border border-gold/20 bg-plate">
      <div
        ref={containerRef}
        className="h-full w-full rounded-plate"
        style={{ zIndex: 0 }}
        role="application"
        aria-label="Mapa de ubicación"
      />
    </div>
  );
}
