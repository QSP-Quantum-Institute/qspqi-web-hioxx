import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useStepperStore } from "../store/stepperStore";
import { StepTitle } from "../../../components/ui/StepTitle";
import { CountryStateCitySelect } from "../../../components/ui/CountryStateCitySelect";
import { LocationMap } from "../../../components/ui/LocationMap";
import { CoordinatesDisplay } from "../../../components/ui/CoordinatesDisplay";
import { ErrorBoundary } from "../../../components/common/ErrorBoundary";
import { geocodeCity } from "../../../services/geocoding";

const GEOCODE_FAIL_COPY =
  "No se pudo ubicar la ciudad. Haz clic en el mapa para colocar el pin, o vuelve a elegir la ciudad.";

export function LocationStep() {
  const { data, updateData, errors, setError } = useStepperStore();
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodingError, setGeocodingError] = useState<string | null>(null);

  const geocodeRequestIdRef = useRef(0);
  const userPinActiveRef = useRef(false);

  const isLocationComplete = Boolean(data.country && data.state && data.city);

  useEffect(() => {
    if (!isLocationComplete || userPinActiveRef.current) {
      return;
    }

    if (data.latitude !== null && data.longitude !== null) {
      return;
    }

    const city = data.city!;
    const state = data.stateName || data.state!;
    const country = data.countryName || data.country!;

    let cancelled = false;
    const requestId = ++geocodeRequestIdRef.current;

    geocodeCity(city, state, country)
      .then((result) => {
        if (cancelled || requestId !== geocodeRequestIdRef.current) {
          return;
        }
        if (userPinActiveRef.current) {
          setIsGeocoding(false);
          return;
        }
        updateData("latitude", result.lat);
        updateData("longitude", result.lon);
        setIsGeocoding(false);
      })
      .catch((error) => {
        if (cancelled || requestId !== geocodeRequestIdRef.current) {
          return;
        }
        console.error("Geocoding failed:", error);
        setGeocodingError(GEOCODE_FAIL_COPY);
        setIsGeocoding(false);
      });

    const loading = window.setTimeout(() => {
      if (!cancelled) {
        setIsGeocoding(true);
        setGeocodingError(null);
      }
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(loading);
    };
  }, [
    isLocationComplete,
    data.country,
    data.state,
    data.city,
    data.countryName,
    data.stateName,
    data.latitude,
    data.longitude,
    updateData,
  ]);

  const resetCoordinates = () => {
    userPinActiveRef.current = false;
    updateData("latitude", null);
    updateData("longitude", null);
  };

  const handleCountryChange = (isoCode: string, name: string) => {
    updateData("country", isoCode || null);
    updateData("countryName", name || null);
    setError("country", null);
    resetCoordinates();
  };

  const handleStateChange = (isoCode: string, name: string) => {
    updateData("state", isoCode || null);
    updateData("stateName", name || null);
    setError("state", null);
    resetCoordinates();
  };

  const handleCityChange = (city: string) => {
    updateData("city", city || null);
    setError("city", null);
    resetCoordinates();
  };

  return (
    <div className="w-full space-y-4">
      <StepTitle>¿Dónde naciste?</StepTitle>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <div className="w-full">
          <CountryStateCitySelect
            country={data.country}
            state={data.state}
            city={data.city}
            onCountryChange={handleCountryChange}
            onStateChange={handleStateChange}
            onCityChange={handleCityChange}
            errors={{
              country: errors.country,
              state: errors.state,
              city: errors.city,
            }}
          />

          {isGeocoding && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-center"
            >
              <p className="text-sm text-ink/60">Obteniendo ubicación...</p>
            </motion.div>
          )}

          {geocodingError && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm text-gold text-center"
            >
              {geocodingError}
            </motion.p>
          )}
        </div>

        <div className="w-full space-y-3">
          {isLocationComplete ? (
            <ErrorBoundary
              fallback={
                <div className="flex h-60 w-full items-center justify-center overflow-hidden rounded-plate border border-gold/20 bg-paper">
                  <p className="px-4 text-center text-ink/50">
                    No se pudo cargar el mapa. Por favor, intenta seleccionar la
                    ubicación nuevamente.
                  </p>
                </div>
              }
            >
              <LocationMap
                latitude={data.latitude}
                longitude={data.longitude}
                city={data.city}
                country={data.countryName || data.country}
                state={data.stateName || data.state}
                onPositionChange={(lat, lon) => {
                  userPinActiveRef.current = true;
                  updateData("latitude", lat);
                  updateData("longitude", lon);
                  setGeocodingError(null);
                }}
              />
              {data.latitude !== null && data.longitude !== null && (
                <CoordinatesDisplay
                  latitude={data.latitude}
                  longitude={data.longitude}
                />
              )}
            </ErrorBoundary>
          ) : (
            <div className="flex h-60 w-full items-center justify-center overflow-hidden rounded-plate border border-gold/20 bg-paper">
              <p className="px-4 text-center text-ink/50">
                Selecciona país, estado y ciudad para ver el mapa
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
