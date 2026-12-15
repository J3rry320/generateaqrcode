"use client";

import React, { useEffect, useRef } from "react";
import type { QrType } from "@/content/types";
import { ALL_TYPES, PRIMARY_TYPES, SECONDARY_TYPES } from "./types-meta";
import { Menu } from "@/components/ui/Menu";

export interface TypeTabsProps {
  currentType: QrType;
  onChange: (type: QrType) => void;
  variant?: "compact" | "expanded";
  className?: string;
}

const PRIMARY_SET = new Set<QrType>(PRIMARY_TYPES);
const SECONDARY_SET = new Set<QrType>(SECONDARY_TYPES);

export const TypeTabs: React.FC<TypeTabsProps> = ({
  currentType,
  onChange,
  variant = "compact",
  className = "",
}) => {
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const mobileTabRefs = useRef<Partial<Record<QrType, HTMLButtonElement | null>>>({});

  const isSecondaryActive = SECONDARY_SET.has(currentType);

  const desktopVisibleTypes =
    variant === "expanded"
      ? ALL_TYPES
      : ALL_TYPES.filter(
          (meta) => PRIMARY_SET.has(meta.type) || meta.type === currentType
        );

  const secondaryItems = ALL_TYPES.filter((meta) =>
    SECONDARY_SET.has(meta.type)
  ).map((meta) => ({
    id: meta.type,
    label: meta.label,
    icon: <meta.icon className="w-4 h-4" />,
    onClick: () => onChange(meta.type),
  }));

  useEffect(() => {
    const activeEl = mobileTabRefs.current[currentType];
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [currentType]);

  const handleMobileKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = ALL_TYPES.length;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextType = ALL_TYPES[nextIdx].type;
      onChange(nextType);
      mobileTabRefs.current[nextType]?.focus();
    }
  };

  return (
    <div className={`w-full max-w-full min-w-0 ${className}`}>
      {/* Mobile (< sm): Single-row swipeable horizontal rail exposing all 9 QR types */}
      <div className="relative sm:hidden">
        <div
          ref={mobileRailRef}
          role="tablist"
          aria-label="QR Code Type"
          className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-proximity py-0.5 pr-6"
        >
          {ALL_TYPES.map((meta, idx) => {
            const isSelected = currentType === meta.type;
            return (
              <button
                key={meta.type}
                ref={(el) => {
                  mobileTabRefs.current[meta.type] = el;
                }}
                role="tab"
                type="button"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onChange(meta.type)}
                onKeyDown={(e) => handleMobileKeyDown(e, idx)}
                className={`snap-start shrink-0 min-h-[38px] inline-flex items-center gap-1.5 py-2 px-3.5 rounded-full text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap border focus-visible:outline-2 focus-visible:outline-ring ${
                  isSelected
                    ? "bg-primary text-primary-fg border-primary font-semibold shadow-2xs"
                    : "bg-surface-subtle text-muted border-border hover:text-fg hover:bg-surface-hover"
                }`}
              >
                <meta.icon className="w-3.5 h-3.5 shrink-0" />
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-surface to-transparent"
        />
      </div>

      {/* Tablet & Desktop (sm+): Clean wrapped pills + More dropdown in compact mode */}
      <div
        role="tablist"
        aria-label="QR Code Type"
        className="hidden sm:flex flex-wrap items-center gap-1.5"
      >
        {desktopVisibleTypes.map((meta) => {
          const isSelected = currentType === meta.type;

          return (
            <button
              key={meta.type}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => onChange(meta.type)}
              className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap border focus-visible:outline-2 focus-visible:outline-ring ${
                isSelected
                  ? "bg-primary text-primary-fg border-primary font-semibold shadow-2xs"
                  : "bg-surface-subtle text-muted border-border hover:text-fg hover:bg-surface-hover"
              }`}
            >
              <meta.icon className="w-3.5 h-3.5 shrink-0" />
              <span>{meta.shortLabel}</span>
            </button>
          );
        })}

        {variant === "compact" && (
          <Menu
            align="left"
            trigger={({ isOpen, toggle }) => (
              <button
                type="button"
                onClick={toggle}
                aria-expanded={isOpen}
                aria-label="More QR code types"
                className={`inline-flex items-center gap-1 py-1.5 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer select-none whitespace-nowrap border focus-visible:outline-2 focus-visible:outline-ring ${
                  isSecondaryActive
                    ? "bg-surface text-fg border-border hover:bg-surface-hover"
                    : "bg-surface text-muted border-border hover:text-fg hover:bg-surface-hover"
                }`}
              >
                <span>More</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            )}
            items={secondaryItems}
          />
        )}
      </div>
    </div>
  );
};
