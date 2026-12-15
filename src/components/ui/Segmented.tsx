"use client";

import React, { useRef } from "react";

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
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const count = options.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      buttonsRef.current[nextIndex]?.focus();
      onChange(options[nextIndex].value);
    }
  };

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <span className="text-sm font-medium text-fg">
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-label={label}
        className={`${
          options.length === 2 || options.length >= 4
            ? "grid grid-cols-2 sm:grid-flow-col sm:auto-cols-fr"
            : "flex flex-wrap sm:grid sm:grid-flow-col sm:auto-cols-fr"
        } gap-1 sm:gap-0 p-1 bg-surface-subtle rounded-xl border border-border`}
      >
        {options.map((opt, idx) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                buttonsRef.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(opt.value)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex-1 min-w-0 min-h-[38px] sm:min-h-0 flex items-center justify-center gap-1.5 py-2 sm:py-1.5 px-2.5 sm:px-3 rounded-lg text-xs sm:text-sm font-medium leading-tight text-center transition-colors cursor-pointer select-none sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring ${
                isSelected
                  ? "bg-surface text-fg shadow-xs border border-border font-semibold"
                  : "text-muted hover:text-fg"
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
