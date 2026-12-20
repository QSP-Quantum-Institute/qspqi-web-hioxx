import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils";
import { filterOptionsByFoldedSearch } from "../../features/intake/utils/foldAscii";

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps {
  value: string | number | "";
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
  className?: string;
  searchable?: boolean;
}

export function Select({
  value,
  onValueChange,
  options,
  placeholder = "Seleccionar",
  error = false,
  className,
  searchable = false,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const selectRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      if (searchable && searchInputRef.current) {
        setTimeout(() => searchInputRef.current?.focus(), 100);
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, searchable]);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));
  const displayLabel = selectedOption?.label ?? (value !== "" ? String(value) : "");

  const filteredOptions =
    searchable && searchQuery
      ? filterOptionsByFoldedSearch(options, searchQuery)
      : options;

  const handleSelect = (optionValue: string) => {
    onValueChange(optionValue);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleOpen = () => {
    setIsOpen(true);
    setSearchQuery("");
  };

  return (
    <div ref={selectRef} className="relative w-full">
      <button
        type="button"
        onClick={handleOpen}
        className={cn(
          "w-full",
          "px-3 py-3",
          "text-base md:text-lg",
          "text-center",
          "bg-transparent",
          "border-0",
          "border-b-2",
          "focus:outline-none",
          "transition-all duration-200",
          "flex items-center justify-between",
          "cursor-pointer",
          error
            ? "border-red/50 text-paper"
            : "border-dark-200 text-paper focus:border-gold/50 hover:border-gold/30",
          className
        )}
      >
        <span className={cn("flex-1", !displayLabel && "text-paper/35")}>
          {displayLabel || placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 opacity-50 ml-2" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute",
              "top-full",
              "left-0",
              "right-0",
              "mt-2",
              "overflow-hidden",
              "bg-ink",
              "rounded-lg",
              "shadow-xl",
              "border border-dark-200",
              "z-50",
              "max-h-64",
              "flex flex-col"
            )}
          >
            {searchable && (
              <div className="p-2 border-b border-dark-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-paper/50" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar..."
                    className={cn(
                      "w-full",
                      "pl-10 pr-4 py-2",
                      "text-base",
                      "bg-transparent",
                      "border-0",
                      "border-b border-dark-200",
                      "focus:outline-none",
                      "focus:border-gold/50",
                      "transition-colors",
                      "text-paper",
                      "placeholder:text-paper/35"
                    )}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            )}
            <div className={cn("overflow-y-auto", searchable ? "max-h-48" : "max-h-64")}>
              <div className="p-2">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((option) => {
                    const isSelected = String(option.value) === String(value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelect(String(option.value))}
                        className={cn(
                          "w-full",
                          "relative",
                          "flex items-center justify-center",
                          "px-4 py-2.5",
                          "text-base md:text-lg",
                          "text-paper",
                          "rounded-md",
                          "cursor-pointer",
                          "outline-none",
                          "transition-colors",
                          "hover:bg-gold/10",
                          "focus:bg-gold/10",
                          isSelected && "bg-gold/20 text-gold"
                        )}
                      >
                        {option.label}
                        {isSelected && (
                          <Check className="absolute right-2 w-5 h-5 text-gold" />
                        )}
                      </button>
                    );
                  })
                ) : (
                  <div className="px-4 py-3 text-center text-paper/50 text-base">
                    No se encontraron resultados
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
