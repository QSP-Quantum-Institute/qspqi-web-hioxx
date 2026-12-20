import { useMemo } from "react";
import { Country, State, City } from "country-state-city";
import { Select } from "./Select";

interface CountryStateCitySelectProps {
  country: string | null;
  state: string | null;
  city: string | null;
  onCountryChange: (isoCode: string, name: string) => void;
  onStateChange: (isoCode: string, name: string) => void;
  onCityChange: (city: string) => void;
  errors?: {
    country?: string;
    state?: string;
    city?: string;
  };
}

export function CountryStateCitySelect({
  country,
  state,
  city,
  onCountryChange,
  onStateChange,
  onCityChange,
  errors,
}: CountryStateCitySelectProps) {
  const countryOptions = useMemo(
    () =>
      Country.getAllCountries().map((c) => ({
        value: c.isoCode,
        label: c.name,
      })),
    []
  );

  const stateOptions = useMemo(
    () =>
      country
        ? State.getStatesOfCountry(country).map((s) => ({
            value: s.isoCode,
            label: s.name,
          }))
        : [],
    [country]
  );

  const cityOptions = useMemo(
    () =>
      country && state
        ? City.getCitiesOfState(country, state).map((c) => ({
            value: c.name,
            label: c.name,
          }))
        : [],
    [country, state]
  );

  const handleCountryChange = (isoCode: string) => {
    const selected = countryOptions.find((o) => o.value === isoCode);
    onCountryChange(isoCode, selected?.label ?? isoCode);
    if (isoCode !== country) {
      onStateChange("", "");
      onCityChange("");
    }
  };

  const handleStateChange = (isoCode: string) => {
    const selected = stateOptions.find((o) => o.value === isoCode);
    onStateChange(isoCode, selected?.label ?? isoCode);
    if (isoCode !== state) {
      onCityChange("");
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="w-full">
        <Select
          value={country || ""}
          onValueChange={handleCountryChange}
          options={countryOptions}
          placeholder="País"
          error={!!errors?.country}
          searchable={true}
        />
        {errors?.country && (
          <p className="mt-2 text-sm text-red text-center">{errors.country}</p>
        )}
      </div>

      {country && (
        <div className="w-full">
          <Select
            value={state || ""}
            onValueChange={handleStateChange}
            options={stateOptions}
            placeholder="Estado/Departamento"
            error={!!errors?.state}
            searchable={true}
          />
          {errors?.state && (
            <p className="mt-2 text-sm text-red text-center">{errors.state}</p>
          )}
        </div>
      )}

      {country && state && (
        <div className="w-full">
          <Select
            value={city || ""}
            onValueChange={onCityChange}
            options={cityOptions}
            placeholder="Ciudad"
            error={!!errors?.city}
            searchable={true}
          />
          {errors?.city && (
            <p className="mt-2 text-sm text-red text-center">{errors.city}</p>
          )}
        </div>
      )}
    </div>
  );
}
