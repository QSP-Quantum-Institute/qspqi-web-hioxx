import type { HioxxProfile } from "../core/types";
import type { PitagoricoResult } from "./pitagorico.types";
import { getCalculationTheme } from "../core/calculationThemes";
import { CalculationThemeProvider } from "../core/CalculationThemeProvider";
import { CalculationAccordion } from "../../../components/ui/CalculationAccordion";
import { LetterHomologSection } from "./components/LetterHomologSection";
import { AtomicVibrationSection } from "./components/AtomicVibrationSection";
import { EspectrosSection } from "./components/EspectrosSection";
import { DestinosSection } from "./components/DestinosSection";
import { PinaculosSection } from "./components/PinaculosSection";
import { cn } from "../../../utils/cn";

interface Props {
  result: PitagoricoResult;
  profile: HioxxProfile;
}

export function PitagoricoResultsView({ result, profile }: Props) {
  const theme = getCalculationTheme("pitagorico");

  return (
    <CalculationThemeProvider theme={theme}>
      <div className="w-full space-y-8">
        <header className="space-y-2 text-center">
          <h2 className="display-font text-[1.75rem] leading-none tracking-wide text-ink md:text-[2.25rem]">
            Cálculo Pitagórico
          </h2>
          <p className="text-base text-ink/70">
            Resultado para{" "}
            <span className={cn("font-medium", theme.textAccentClass)}>
              {profile.fullName}
            </span>
          </p>
        </header>

        <CalculationAccordion
          borderClass={theme.borderClass}
          textAccentClass="text-ink"
          items={[
            {
              id: "section1",
              title: "Homólogo letra-número",
              defaultOpen: true,
              content: <LetterHomologSection result={result} theme={theme} />,
            },
            {
              id: "section2",
              title: "Estructura de Vibración Atómica",
              defaultOpen: true,
              content: <AtomicVibrationSection result={result} theme={theme} />,
            },
            {
              id: "espectros",
              title: "Espectros",
              defaultOpen: true,
              content: <EspectrosSection result={result} theme={theme} />,
            },
            {
              id: "destinos",
              title: "Destinos y ciclos",
              defaultOpen: true,
              content: <DestinosSection result={result} theme={theme} />,
            },
            {
              id: "pinaculos",
              title: "Pináculos (oportunidades)",
              defaultOpen: true,
              content: <PinaculosSection result={result} theme={theme} />,
            },
            {
              id: "section-future",
              title: "Calendario mensual",
              disabled: true,
              content: null,
            },
          ]}
        />
      </div>
    </CalculationThemeProvider>
  );
}
