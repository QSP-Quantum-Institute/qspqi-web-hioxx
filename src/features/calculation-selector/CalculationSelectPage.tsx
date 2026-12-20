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

  const handleSelect = (type: CalculationType, status: string) => {
    if (status !== "active") return;
    setSelectedCalculation(type);
    navigate(`${AppRoutes.CALCULATION}/${type}`);
  };

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-dark p-4 text-paper">
      <div className="mx-auto w-full max-w-3xl py-6">
        <h1 className="mb-2 text-center text-xl md:text-2xl font-medium text-paper">
          Tipo de cálculo
        </h1>
        <p className="mb-8 text-center text-paper/60">
          Selecciona el tipo de cálculo que deseas realizar
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((mod) => {
            const isActive = mod.status === "active";
            return (
              <button
                key={mod.type}
                type="button"
                onClick={() => handleSelect(mod.type, mod.status)}
                disabled={!isActive}
                className={cn(
                  "relative p-5 rounded-xl text-left transition-colors duration-200",
                  "border",
                  isActive
                    ? "bg-ink border-gold/30 hover:border-gold/60 cursor-pointer"
                    : "bg-dark-50 border-dark-200 cursor-not-allowed opacity-60"
                )}
              >
                {!isActive && (
                  <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-dark-100 text-paper/60">
                    Próximamente
                  </span>
                )}
                <h3 className="mb-2 text-lg text-paper">{mod.label}</h3>
                <p className="text-sm text-paper/60">{mod.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate(AppRoutes.SUMMARY)}
            aria-label="Atrás"
            className="text-sm text-paper/60 hover:text-gold transition-colors cursor-pointer"
          >
            Volver al resumen
          </button>
        </div>
      </div>
    </div>
  );
}
