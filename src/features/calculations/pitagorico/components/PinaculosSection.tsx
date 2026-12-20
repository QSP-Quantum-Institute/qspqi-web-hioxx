import type { PinaculoItem, PitagoricoResult } from "../pitagorico.types";
import type { CalculationTheme } from "../../core/calculationThemes";
import { cn } from "../../../../utils/cn";

interface PinaculosSectionProps {
  result: PitagoricoResult;
  theme: CalculationTheme;
}

const ORDINALS: Record<PinaculoItem["ordinal"], string> = {
  1: "1ª",
  2: "2ª",
  3: "3ª",
  4: "4ª",
};

function ageLabel(item: PinaculoItem): string {
  if (item.ageTo === null) {
    return `${item.ageFrom} años en adelante`;
  }
  return `${item.ageFrom} – ${item.ageTo} años`;
}

function yearLabel(item: PinaculoItem): string {
  if (item.yearTo === null) {
    return `${item.yearFrom} en adelante`;
  }
  return `${item.yearFrom} – ${item.yearTo}`;
}

function Plate({
  item,
  theme,
}: {
  item: PinaculoItem;
  theme: CalculationTheme;
}) {
  return (
    <li
      className={cn(
        "rounded-plate border bg-plate px-4 py-4 text-center",
        theme.borderClass
      )}
    >
      <p className="display-font text-[1.75rem] leading-none tracking-wide text-ink">
        {ORDINALS[item.ordinal]}
      </p>
      <p className="mt-1 text-sm text-ink/60">{ageLabel(item)}</p>
      <p className="text-sm text-ink/60">{yearLabel(item)}</p>
      <p
        className={cn(
          "mt-3 display-font text-2xl tabular-nums md:text-3xl",
          theme.textAccentClass
        )}
      >
        {item.display}
      </p>
    </li>
  );
}

export function PinaculosSection({ result, theme }: PinaculosSectionProps) {
  return (
    <div className="space-y-4">
      <p className="text-center text-sm text-ink/60">
        Pináculos · oportunidades por etapas
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {result.pinaculos.items.map((item) => (
          <Plate key={item.ordinal} item={item} theme={theme} />
        ))}
      </ul>
    </div>
  );
}
