"use client";

import React, { useRef } from "react";

export type GeneratorLevel = "simple" | "customize" | "studio";

export interface LevelOption {
  value: GeneratorLevel;
  label: string;
  shortLabel: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export const GENERATOR_LEVELS: LevelOption[] = [
  {
    value: "simple",
    label: "Quick Create",
    shortLabel: "Quick",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    value: "customize",
    label: "Style & Logo",
    shortLabel: "Style",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
  {
    value: "studio",
    label: "Print Studio",
    shortLabel: "Studio",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
      </svg>
    ),
  },
];

export function normalizeGeneratorLevel(
  raw: string | null | undefined,
  fallback: GeneratorLevel = "simple"
): GeneratorLevel {
  if (raw === "simple" || raw === "quick") return "simple";
  if (raw === "customize") return "customize";
  if (raw === "studio" || raw === "editor") return "studio";
  return fallback;
}

export interface LevelSwitchProps {
  level: GeneratorLevel;
  onChange: (level: GeneratorLevel) => void;
  syncUrl?: boolean;
  className?: string;
}

export const LevelSwitch: React.FC<LevelSwitchProps> = ({
  level,
  onChange,
  syncUrl = true,
  className = "",
}) => {
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSelect = (nextLevel: GeneratorLevel) => {
    onChange(nextLevel);
    if (syncUrl && typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        if (nextLevel === "simple") {
          url.searchParams.delete("level");
          url.searchParams.delete("mode");
        } else {
          url.searchParams.set("level", nextLevel);
          url.searchParams.delete("mode");
        }
        window.history.replaceState(null, "", url.toString());
      } catch {
        // Ignore URL replace errors
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = GENERATOR_LEVELS.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      buttonsRef.current[nextIdx]?.focus();
      handleSelect(GENERATOR_LEVELS[nextIdx].value);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Customization level"
      className={`grid grid-cols-3 sm:inline-flex items-center gap-1 sm:gap-0.5 p-1 bg-surface border border-border rounded-2xl sm:rounded-full w-full sm:w-auto ${className}`}
    >
      {GENERATOR_LEVELS.map((opt, idx) => {
        const isSelected = level === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonsRef.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={opt.label}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => handleSelect(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`min-h-[40px] sm:min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring ${
              isSelected
                ? "bg-primary text-primary-fg font-semibold shadow-2xs"
                : "text-muted hover:text-fg"
            }`}
          >
            <opt.icon className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">{opt.shortLabel}</span>
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
