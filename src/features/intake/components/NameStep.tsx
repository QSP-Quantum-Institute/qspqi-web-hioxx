import { useState, useEffect, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { useStepperStore } from "../store/stepperStore";
import {
  FORBIDDEN_NAME_CHARS_MESSAGE,
  fullNameSchema,
} from "../schemas/stepperSchemas";
import { hasForbiddenNameChars } from "../utils/foldAscii";
import { cn } from "../../../utils/cn";
import { StepTitle } from "../../../components/ui/StepTitle";

export function NameStep() {
  const { data, updateData, errors, setError } = useStepperStore();
  const [localValue, setLocalValue] = useState(data.fullName);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (hasInteracted && localValue.trim().length > 0) {
      const result = fullNameSchema.safeParse(localValue);
      if (!result.success) {
        setError("fullName", result.error.issues[0]?.message || "Error");
      } else {
        setError("fullName", null);
        updateData("fullName", localValue);
      }
    } else if (hasInteracted && localValue.trim().length === 0) {
      setError("fullName", null);
    }
  }, [localValue, hasInteracted, updateData, setError]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setHasInteracted(true);
    const next = e.target.value.toUpperCase();
    setLocalValue(next);
    if (hasForbiddenNameChars(next)) {
      setError("fullName", FORBIDDEN_NAME_CHARS_MESSAGE);
    }
  };

  const handleBlur = () => {
    if (localValue.trim().length > 0) {
      const result = fullNameSchema.safeParse(localValue);
      if (!result.success) {
        setError("fullName", result.error.issues[0]?.message || "Error");
      } else {
        setError("fullName", null);
        updateData("fullName", localValue);
      }
    }
  };

  return (
    <div className="w-full">
      <StepTitle>¿Cuál es tu nombre completo?</StepTitle>

      <div className="relative">
        <input
          type="text"
          value={localValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Nombre completo"
          autoFocus
          autoComplete="name"
          className={cn(
            "w-full",
            "px-0 py-3",
            "text-lg md:text-xl",
            "text-center",
            "bg-transparent",
            "border-0",
            "border-b-2",
            "focus:outline-none",
            "transition-all duration-200",
            "placeholder:text-paper/35",
            errors.fullName
              ? "border-red/50 text-paper"
              : "border-dark-200 text-paper focus:border-gold/50"
          )}
        />
      </div>

      {errors.fullName && hasInteracted && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm text-red text-center"
        >
          {errors.fullName}
        </motion.p>
      )}
    </div>
  );
}
