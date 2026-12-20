import { useNavigate } from "react-router-dom";
import { useHioxxSessionStore } from "../../stores/hioxxSessionStore";
import { getAllModules } from "../calculations/core/registry";
import { AppRoutes } from "../../common/enums";
import { cn } from "../../utils/cn";
import type { CalculationType } from "../calculations/core/types";

export function CalculationSelectPage() {
  const navigate = useNavigate();
  const { setSelectedCalculation } = useHioxxSessionStore();
  const modules = getAllModules();
  const featured = modules.filter((mod) => mod.status === "active");
  const forthcoming = modules.filter((mod) => mod.status !== "active");

  const handleSelect = (type: CalculationType, status: string) => {
    if (status !== "active") return;
    setSelectedCalculation(type);
    navigate(`${AppRoutes.CALCULATION}/${type}`);
  };

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-paper p-6 text-ink md:p-12">
      <div className="mx-auto w-full max-w-3xl py-6">
        <h1 className="mb-2 text-center text-xl font-semibold tracking-normal text-ink md:text-2xl">
          Tipo de cálculo
        </h1>
        <p className="mb-8 text-center text-base text-ink/60">
          Selecciona el tipo de cálculo que deseas realizar
        </p>

        <div className="flex flex-col gap-6">
          {featured.map((mod) => (
            <button
              key={mod.type}
              type="button"
              onClick={() => handleSelect(mod.type, mod.status)}
              className={cn(
                "relative cursor-pointer rounded-plate border border-gold/20 bg-plate p-8 text-left",
                "transition-colors duration-200 hover:border-gold/40"
              )}
            >
              <p className="display-font mb-3 text-[1.75rem] leading-none tracking-wide text-ink">
                Disponible
              </p>
              <h3 className="mb-2 text-xl font-semibold text-ink">{mod.label}</h3>
              <p className="text-base text-ink/70">{mod.description}</p>
            </button>
          ))}

          <ul className="flex flex-col gap-2">
            {forthcoming.map((mod) => (
              <li
                key={mod.type}
                className="flex items-baseline justify-between gap-4 rounded-control px-4 py-3 text-ink/40"
              >
                <div>
                  <h3 className="text-base font-medium">{mod.label}</h3>
                  <p className="text-sm">{mod.description}</p>
                </div>
                <span className="shrink-0 text-sm">Próximamente</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate(AppRoutes.SUMMARY)}
            aria-label="Atrás"
            className={cn(
              "cursor-pointer rounded-control border border-ink/10 px-4 py-2",
              "text-base font-medium text-ink hover:border-ink/20",
              "transition-colors duration-200"
            )}
          >
            Volver al resumen
          </button>
        </div>
      </div>
    </div>
  );
}
