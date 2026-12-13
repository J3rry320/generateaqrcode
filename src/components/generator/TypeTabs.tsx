"use client";

import React from "react";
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
  const isSecondaryActive = SECONDARY_SET.has(currentType);

  const visibleTypes =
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

  return (
    <div className={`w-full max-w-full min-w-0 ${className}`}>
      <div
        role="tablist"
        aria-label="QR Code Type"
        className="flex flex-wrap items-center gap-1.5"
      >
        {visibleTypes.map((meta) => {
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
