import { useNavigate } from "react-router-dom";
import { useHioxxSessionStore } from "../../stores/hioxxSessionStore";
import { AppRoutes } from "../../common/enums";
import { formatDMS } from "../../utils/coordinates";
import { cn } from "../../utils/cn";

function SummaryField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-gold/20 py-3 sm:flex-row sm:items-baseline sm:justify-between">
      <span className="text-sm text-ink/50">{label}</span>
      <span className="text-base text-ink">{value}</span>
    </div>
  );
}

export function SummaryPage() {
  const navigate = useNavigate();
  const { profile, setPhase } = useHioxxSessionStore();

  const bloodDisplay =
    profile.bloodType === "OTRA"
      ? `OTRA (${profile.bloodTypeOther})`
      : profile.bloodType ?? "";

  const locationDisplay = [profile.city, profile.stateName, profile.countryName]
    .filter(Boolean)
    .join(", ");

  const coordsDisplay =
    profile.latitude !== null &&
    profile.latitude !== undefined &&
    profile.longitude !== null &&
    profile.longitude !== undefined
      ? `${formatDMS(profile.latitude, true)} / ${formatDMS(profile.longitude, false)}`
      : "No disponible";

  const handleContinue = () => {
    setPhase("calculation-select");
    navigate(AppRoutes.CALCULATION_SELECT);
  };

  const handleEdit = () => {
    setPhase("intake");
    navigate(AppRoutes.HOME);
  };

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-paper p-6 text-ink md:p-12">
      <div className="mx-auto flex min-h-full w-full max-w-lg flex-col justify-center py-6">
        <h1 className="mb-2 text-center text-xl font-semibold tracking-normal text-ink md:text-2xl">
          Resumen
        </h1>
        <p className="mb-8 text-center text-base text-ink/60">
          Verifica tu información antes de continuar
        </p>

        <div className="rounded-plate border border-gold/20 bg-plate p-6 md:p-8">
          <SummaryField label="Nombre completo" value={profile.fullName ?? ""} />
          <SummaryField label="Fecha de nacimiento" value={profile.birthDate ?? ""} />
          <SummaryField label="Hora de nacimiento" value={profile.birthTime ?? ""} />
          <SummaryField label="Lugar de nacimiento" value={locationDisplay} />
          <SummaryField label="Coordenadas" value={coordsDisplay} />
          <SummaryField label="RH" value={bloodDisplay} />
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleEdit}
            aria-label="Atrás"
            className={cn(
              "cursor-pointer rounded-control border border-ink/10 px-4 py-2",
              "text-base font-medium text-ink hover:border-ink/20",
              "transition-colors duration-200"
            )}
          >
            Editar datos
          </button>
          <button
            type="button"
            onClick={handleContinue}
            aria-label="Continuar"
            className={cn(
              "cursor-pointer rounded-cta bg-gold px-8 py-2",
              "text-base font-semibold text-ink hover:bg-gold-300",
              "transition-colors duration-200"
            )}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
