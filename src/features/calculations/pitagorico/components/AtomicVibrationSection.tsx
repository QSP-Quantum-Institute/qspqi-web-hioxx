import type { PitagoricoResult } from "../pitagorico.types";
import type { CalculationTheme } from "../../core/calculationThemes";
import { cn } from "../../../../utils/cn";

interface AtomicVibrationSectionProps {
  result: PitagoricoResult;
  theme: CalculationTheme;
}

const PERSONALIDAD = [
  { key: "nucleo" as const, label: "Núcleo", subtitle: "Deseo profundo" },
  { key: "protones" as const, label: "Protones", subtitle: "Realización" },
  { key: "neutron" as const, label: "Neutrón", subtitle: "Personalidad" },
];

export function AtomicVibrationSection({
  result,
  theme,
}: AtomicVibrationSectionProps) {
  const { words, totalSum, nucleo, protones, neutron } = result.section2;
  const personalidad = { nucleo, protones, neutron };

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

      <ul className="grid gap-3 sm:grid-cols-3">
        {PERSONALIDAD.map((item) => (
          <li
            key={item.key}
            className={cn(
              "rounded-plate border bg-plate px-4 py-4 text-center",
              theme.borderClass
            )}
          >
            <p className="display-font text-[1.75rem] leading-none tracking-wide text-ink">
              {item.label}
            </p>
            <p className="mt-1 text-sm text-ink/60">{item.subtitle}</p>
            <p
              className={cn(
                "mt-3 display-font text-2xl tabular-nums md:text-3xl",
                theme.textAccentClass
              )}
            >
              {personalidad[item.key]}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
