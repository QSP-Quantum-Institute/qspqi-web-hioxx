import type { PitagoricoResult } from "../pitagorico.types";
import type { CalculationTheme } from "../../core/calculationThemes";
import { cn } from "../../../../utils/cn";

interface EspectrosSectionProps {
  result: PitagoricoResult;
  theme: CalculationTheme;
}

export function EspectrosSection({ result, theme }: EspectrosSectionProps) {
  return (
    <div className="overflow-x-auto">
      <div
        className={cn(
          "grid min-w-[320px] grid-cols-9 gap-px overflow-hidden rounded-plate border bg-ink/10",
          theme.borderClass
        )}
      >
        {result.espectros.map((count, index) => {
          const digit = index + 1;
          return (
            <div key={digit} className="bg-plate text-center">
              <p
                className={cn(
                  "display-font border-b px-1 py-2 text-sm tracking-wide text-ink md:text-base",
                  theme.borderClass
                )}
              >
                {digit}
              </p>
              <p className="px-1 py-3 text-base tabular-nums text-ink md:text-lg">
                {count}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
