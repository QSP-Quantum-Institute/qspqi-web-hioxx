import type { WordLetterBreakdown } from "../../features/calculations/core/letterHomolog.types";
import { cn } from "../../utils/cn";

interface LetterNumberGridProps {
  words: WordLetterBreakdown[];
  fullName: string;
  bgSoftClass?: string;
  borderClass?: string;
  textAccentClass?: string;
}

export function LetterNumberGrid({
  words,
  fullName,
  bgSoftClass = "bg-gold/5",
  borderClass = "border-gold/20",
  textAccentClass = "text-ink",
}: LetterNumberGridProps) {
  return (
    <div className="space-y-6">
      <div
        className={cn(
          "rounded-plate border px-6 py-4 text-center",
          bgSoftClass,
          borderClass
        )}
      >
        <p className="text-lg font-medium tracking-wide text-ink md:text-xl">
          {fullName}
        </p>
      </div>

      <div className="-mx-2 overflow-x-auto px-2 pb-2">
        <div className="inline-flex min-w-full flex-col gap-0">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-6">
            {words.map(({ word, cells }) => (
              <div key={word} className="flex flex-col items-center">
                <div className="mb-2 flex gap-2 md:gap-3">
                  {cells.map((cell, idx) => (
                    <div
                      key={`${word}-letter-${idx}`}
                      className="flex min-w-[1.5rem] flex-col items-center md:min-w-[2rem]"
                    >
                      <span className="display-font text-lg tracking-wider text-ink md:text-xl">
                        {cell.character}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  className={cn(
                    "flex gap-2 rounded-control px-3 py-2 md:gap-3",
                    bgSoftClass
                  )}
                >
                  {cells.map((cell, idx) => (
                    <div
                      key={`${word}-value-${idx}`}
                      className="flex min-w-[1.5rem] flex-col items-center md:min-w-[2rem]"
                    >
                      <span
                        className={cn(
                          "text-base font-medium tabular-nums md:text-lg",
                          textAccentClass
                        )}
                      >
                        {cell.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
