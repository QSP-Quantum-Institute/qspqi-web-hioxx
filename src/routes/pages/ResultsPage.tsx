import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useHioxxSessionStore } from "../../stores/hioxxSessionStore";
import { useStepperStore } from "../../features/intake/store/stepperStore";
import { getModule } from "../../features/calculations/core/registry";
import { AppRoutes } from "../../common/enums";
import type {
  CalculationType,
  HioxxProfile,
} from "../../features/calculations/core/types";
import { cn } from "../../utils/cn";

export function ResultsPage() {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>();
  const { profile, resetSession } = useHioxxSessionStore();
  const { reset: resetStepper } = useStepperStore();

  const module = getModule(type as CalculationType);

  const result = useMemo(() => {
    if (!module || !profile.fullName) return null;
    return module.calculate(profile as HioxxProfile);
  }, [module, profile]);

  if (!module || !result) return null;

  const ResultsView = module.ResultsView;

  const handleNewCalculation = () => {
    navigate(AppRoutes.CALCULATION_SELECT);
  };

  const handleRestart = () => {
    resetSession();
    resetStepper();
    navigate(AppRoutes.HOME);
  };

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-dark p-4 text-paper">
      <div className="mx-auto w-full max-w-5xl py-6">
        <ResultsView result={result} profile={profile as HioxxProfile} />

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleNewCalculation}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium",
              "border border-dark-200 text-paper",
              "hover:border-gold/40 hover:text-gold",
              "transition-colors duration-200 cursor-pointer"
            )}
          >
            Nuevo cálculo
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium",
              "bg-gold text-dark hover:bg-gold-50",
              "transition-colors duration-200 cursor-pointer"
            )}
          >
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}
