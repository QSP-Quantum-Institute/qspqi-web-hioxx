import { formatDMS } from "../../utils/coordinates";

interface CoordinatesDisplayProps {
  latitude: number | null;
  longitude: number | null;
}

export function CoordinatesDisplay({
  latitude,
  longitude,
}: CoordinatesDisplayProps) {
  if (latitude === null || longitude === null) {
    return null;
  }

  return (
    <div className="mt-2 space-y-2 rounded-control border border-gold/20 bg-paper p-3">
      <div className="space-y-1">
        <p className="text-xs text-ink/50">Latitud</p>
        <div className="flex flex-col space-y-1">
          <p className="text-sm text-ink">{latitude.toFixed(6)}°</p>
          <p className="text-xs text-ink/60">{formatDMS(latitude, true)}</p>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-ink/50">Longitud</p>
        <div className="flex flex-col space-y-1">
          <p className="text-sm text-ink">{longitude.toFixed(6)}°</p>
          <p className="text-xs text-ink/60">{formatDMS(longitude, false)}</p>
        </div>
      </div>
    </div>
  );
}
