import type { PitagoricoResult } from "../pitagorico.types";
import type { CalculationTheme } from "../../core/calculationThemes";
import { cn } from "../../../../utils/cn";

interface DestinosSectionProps {
  result: PitagoricoResult;
  theme: CalculationTheme;
}

function Plate({
  label,
  subtitle,
  value,
  theme,
}: {
  label: string;
  subtitle?: string;
  value: string;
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
        {label}
      </p>
      {subtitle ? (
        <p className="mt-1 text-sm text-ink/60">{subtitle}</p>
      ) : null}
      <p
        className={cn(
          "mt-3 display-font text-2xl tabular-nums md:text-3xl",
          theme.textAccentClass
        )}
      >
        {value}
      </p>
    </li>
  );
}

export function DestinosSection({ result, theme }: DestinosSectionProps) {
  const { destinos, ciclos } = result;

  return (
    <div className="space-y-4">
      <p className="text-center text-sm text-ink/60">
        Sendero de vida · fecha de nacimiento
      </p>
      <ul className="grid gap-3 sm:grid-cols-3">
        <Plate
          label="Día"
          value={String(destinos.dayReduced)}
          theme={theme}
        />
        <Plate
          label="Mes"
          value={String(destinos.monthReduced)}
          theme={theme}
        />
        <Plate
          label="Año"
          subtitle="Primera reducción"
          value={String(destinos.yearFirstReduction)}
          theme={theme}
        />
      </ul>
      <ul className="grid gap-3 sm:grid-cols-2">
        <Plate
          label="Suma"
          subtitle="Día + mes + año"
          value={String(destinos.raw)}
          theme={theme}
        />
        <Plate
          label="Destino"
          subtitle="Sendero de vida"
          value={destinos.display}
          theme={theme}
        />
      </ul>

      <p className="pt-2 text-center text-sm text-ink/60">
        Ciclos · año {ciclos.calculationYear}
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        <Plate
          label="Personal"
          subtitle="Ciclo anual"
          value={ciclos.personalYear.display}
          theme={theme}
        />
        <Plate
          label="Universal"
          subtitle="Año"
          value={ciclos.universalYear.display}
          theme={theme}
        />
      </ul>
    </div>
  );
}
