import React from "react";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedProps<T extends string> {
  label?: string;
  value: T;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  className?: string;
}

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
  className = "",
}: SegmentedProps<T>) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-flow-col auto-cols-fr p-1 bg-neutral-100 dark:bg-[#1f1f1f] rounded-xl border border-neutral-200 dark:border-neutral-800"
      >
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(opt.value)}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer select-none ${
                isSelected
                  ? "bg-white dark:bg-[#121212] text-[#141414] dark:text-[#f7f7f6] shadow-sm border border-neutral-200/80 dark:border-neutral-700 font-semibold"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
              }`}
            >
              {opt.icon && <span className="shrink-0">{opt.icon}</span>}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
