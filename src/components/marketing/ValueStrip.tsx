import React from "react";

export interface ValueStripProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  "No expiration",
  "Without sign-up or ads",
  "Free SVG & print PDF",
  "Private on your device",
];

export const ValueStrip: React.FC<ValueStripProps> = ({
  items = DEFAULT_ITEMS,
  className = "",
}) => {
  return (
    <ul
      aria-label="Key guarantees"
      className={`grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 pt-1 ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted"
        >
          <svg
            aria-hidden="true"
            className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};
