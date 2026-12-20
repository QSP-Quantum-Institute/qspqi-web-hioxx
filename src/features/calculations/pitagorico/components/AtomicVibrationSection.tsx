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
              "grid gap-px overflow-hidden rounded-plate border bg-ink/10",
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
                  "display-font p-3 text-center text-sm tracking-wide text-ink md:p-4 md:text-base",
                  theme.bgSoftClass
                )}
              >
                {row.word}
              </div>
            ))}

            <div
              className={cn(
                "flex items-center p-3 text-xs text-ink/60 md:p-4 md:text-sm",
                theme.bgSoftClass
              )}
            >
              Letras por palabra
            </div>
            {words.map((row) => (
              <div
                key={`count-${row.word}`}
                className="bg-plate p-3 text-center tabular-nums text-ink md:p-4"
              >
                {row.letterCount}
              </div>
            ))}

            <div
              className={cn(
                "flex items-center p-3 text-xs text-ink/60 md:p-4 md:text-sm",
                theme.bgSoftClass
              )}
            >
              Suma por palabra
            </div>
            {words.map((row) => (
              <div
                key={`sum-${row.word}`}
                className={cn(
                  "bg-plate p-3 text-center font-medium tabular-nums md:p-4",
                  theme.textAccentClass
                )}
              >
                {row.letterSum}
              </div>
            ))}

            <div
              className={cn(
                "col-span-full flex items-center justify-between border-t px-4 py-4",
                theme.borderClass,
                theme.bgSoftClass
              )}
              style={{ gridColumn: "1 / -1" }}
            >
              <span className="text-sm text-ink/70">Suma total</span>
              <span
                className={cn(
                  "display-font text-xl font-medium tabular-nums md:text-2xl",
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
