import React from "react";

export interface ValueStripProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  "Static · Never expires",
  "Zero uploads · 100% local",
  "SVG · 600 DPI PNG · Print PDF",
  "Works offline",
];

export const ValueStrip: React.FC<ValueStripProps> = ({
  items = DEFAULT_ITEMS,
  className = "",
}) => {
  return (
    <ul
      aria-label="Key guarantees"
      className={`flex flex-wrap items-center gap-1.5 pt-1 ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface border border-border text-[11px] font-medium text-muted"
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-fg/70 shrink-0"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};
