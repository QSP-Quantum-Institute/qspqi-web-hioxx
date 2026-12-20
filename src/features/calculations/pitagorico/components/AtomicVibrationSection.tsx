import type { PitagoricoResult } from "../pitagorico.types";
import type { CalculationTheme } from "../../core/calculationThemes";
import { cn } from "../../../../utils/cn";

interface AtomicVibrationSectionProps {
  result: PitagoricoResult;
  theme: CalculationTheme;
}

export function AtomicVibrationSection({
  result,
  theme,
}: AtomicVibrationSectionProps) {
  const { words, totalSum } = result.section2;

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <div className="min-w-[320px]">
          <div
            className={cn(
              "grid gap-px rounded-lg overflow-hidden border",
              theme.borderClass
            )}
            style={{
              gridTemplateColumns: `auto repeat(${words.length}, 1fr)`,
            }}
          >
            <div className={cn("p-3 md:p-4", theme.bgSoftClass)} />
            {words.map((row) => (
              <div
                key={`header-${row.word}`}
                className={cn(
                  "p-3 md:p-4 text-center display-font text-sm md:text-base text-paper",
                  theme.bgSoftClass
                )}
              >
                {row.word}
              </div>
            ))}

            <div
              className={cn(
                "p-3 md:p-4 text-xs md:text-sm text-paper/60 flex items-center",
                "bg-dark-50"
              )}
            >
              Letras por palabra
            </div>
            {words.map((row) => (
              <div
                key={`count-${row.word}`}
                className="p-3 md:p-4 text-center tabular-nums text-paper bg-ink"
              >
                {row.letterCount}
              </div>
            ))}

            <div
              className={cn(
                "p-3 md:p-4 text-xs md:text-sm text-paper/60 flex items-center",
                "bg-dark-50"
              )}
            >
              Suma por palabra
            </div>
            {words.map((row) => (
              <div
                key={`sum-${row.word}`}
                className={cn(
                  "p-3 md:p-4 text-center tabular-nums font-medium bg-ink",
                  theme.textAccentClass
                )}
              >
                {row.letterSum}
              </div>
            ))}

            <div
              className={cn(
                "col-span-full flex justify-between items-center px-4 py-4 border-t",
                theme.borderClass,
                theme.bgSoftClass
              )}
              style={{ gridColumn: "1 / -1" }}
            >
              <span className="text-sm text-paper/70">Suma total</span>
              <span
                className={cn(
                  "tabular-nums text-xl md:text-2xl font-medium display-font",
                  theme.textAccentClass
                )}
              >
                {totalSum}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
