import { motion, AnimatePresence } from "framer-motion";
import type { KeyboardEvent } from "react";
import { useStepperStore } from "../store/stepperStore";
import { INTAKE_STEPS } from "../config/steps";
import { StepContent } from "./StepContent";
import type { StepperStep } from "../types/stepper";
import { cn } from "../../../utils/cn";

interface StepperContainerProps {
  steps: StepperStep[];
  onComplete?: () => void;
}

export function StepperContainer({ steps, onComplete }: StepperContainerProps) {
  const { currentStep, nextStep, previousStep, validateStep, errors, data } =
    useStepperStore();

  const stepConfig = INTAKE_STEPS[currentStep];

  const canGoNext = () => {
    if (!stepConfig) return false;
    return stepConfig.canProceed(data, errors);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      if (validateStep(currentStep)) {
        nextStep();
      }
    } else {
      if (validateStep(currentStep)) {
        onComplete?.();
      }
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === "Enter" && canGoNext()) {
      handleNext();
    }
  };

  const nextEnabled = canGoNext();

  return (
    <div
      className="flex h-full min-h-0 flex-col bg-paper"
      onKeyDown={handleKeyPress}
    >
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 md:px-12">
        <div className="mx-auto w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <StepContent stepIndex={currentStep} currentStep={currentStep}>
                {(() => {
                  const CurrentStepComponent = steps[currentStep].component;
                  return <CurrentStepComponent />;
                })()}
              </StepContent>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <footer className="sticky bottom-0 z-20 shrink-0 border-t border-gold/20 bg-paper px-6 py-3 md:px-12">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <p
            className="display-font text-[1.75rem] leading-none tracking-wide text-ink"
            aria-live="polite"
          >
            {currentStep + 1} / {steps.length}
          </p>
          <div className="flex items-center gap-3">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={previousStep}
                aria-label="Atrás"
                className={cn(
                  "cursor-pointer rounded-control border border-ink/10 px-4 py-2",
                  "text-base font-medium text-ink",
                  "hover:border-ink/20",
                  "transition-colors duration-200"
                )}
              >
                Atrás
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              disabled={!nextEnabled}
              aria-label="Continuar"
              className={cn(
                "rounded-cta px-8 py-2 text-base font-semibold",
                "transition-colors duration-200",
                nextEnabled
                  ? "cursor-pointer bg-gold text-ink hover:bg-gold-300"
                  : "cursor-not-allowed bg-ink/10 text-ink/40"
              )}
            >
              Continuar
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
