import { useNavigate } from "react-router-dom";
import { useHioxxSessionStore } from "../../stores/hioxxSessionStore";
import { AppRoutes } from "../../common/enums";
import { formatDMS } from "../../utils/coordinates";
import { cn } from "../../utils/cn";

function SummaryField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 py-3 border-b border-dark-200">
      <span className="text-sm text-paper/50">{label}</span>
      <span className="text-base text-paper">{value}</span>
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
    <div className="h-full min-h-0 overflow-y-auto bg-dark p-4 text-paper">
      <div className="mx-auto flex min-h-full w-full max-w-lg flex-col justify-center py-6">
        <h1 className="mb-2 text-center text-xl md:text-2xl font-medium text-paper">
          Resumen
        </h1>
        <p className="mb-8 text-center text-paper/60">
          Verifica tu información antes de continuar
        </p>

        <div className="rounded-xl border border-dark-200 bg-ink p-6 md:p-8">
          <SummaryField label="Nombre completo" value={profile.fullName ?? ""} />
          <SummaryField label="Fecha de nacimiento" value={profile.birthDate ?? ""} />
          <SummaryField label="Hora de nacimiento" value={profile.birthTime ?? ""} />
          <SummaryField label="Lugar de nacimiento" value={locationDisplay} />
          <SummaryField label="Coordenadas" value={coordsDisplay} />
          <SummaryField label="RH" value={bloodDisplay} />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleEdit}
            aria-label="Atrás"
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium",
              "border border-dark-200 text-paper",
              "hover:border-gold/40 hover:text-gold",
              "transition-colors duration-200 cursor-pointer"
            )}
          >
            Editar datos
          </button>
          <button
            type="button"
            onClick={handleContinue}
            aria-label="Continuar"
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium",
              "bg-gold text-dark hover:bg-gold-50",
              "transition-colors duration-200 cursor-pointer"
            )}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
