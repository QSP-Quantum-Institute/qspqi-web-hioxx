import { motion } from "framer-motion";
import { cn } from "../../utils";

interface StepTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function StepTitle({ children, className }: StepTitleProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "text-xl md:text-2xl",
        "font-medium",
        "tracking-normal",
        "text-center",
        "mb-6",
        "text-paper",
        className
      )}
    >
      {children}
    </motion.h2>
  );
}
