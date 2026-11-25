"use client";

import React, { useRef } from "react";

export type EditorSection =
  | "content"
  | "design"
  | "frame"
  | "logo"
  | "export"
  // Legacy / Direct panel aliases
  | "colors"
  | "shape"
  | "reliability";

export interface SectionMeta {
  id: "content" | "design" | "frame" | "logo" | "export";
  label: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export const EDITOR_TABS: SectionMeta[] = [
  {
    id: "content",
    label: "Content",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    id: "design",
    label: "Style & Colors",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    id: "frame",
    label: "Frame",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
  {
    id: "logo",
    label: "Logo",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "export",
    label: "Print & Export",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
];

export function normalizeEditorSection(
  section: EditorSection
): "content" | "design" | "frame" | "logo" | "export" {
  if (section === "colors" || section === "shape") return "design";
  if (section === "reliability") return "export";
  return section;
}

export interface SectionNavProps {
  activeSection: EditorSection;
  onChange: (section: EditorSection) => void;
  className?: string;
}

export const SectionNav: React.FC<SectionNavProps> = ({
  activeSection,
  onChange,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const normalizedActive = normalizeEditorSection(activeSection);

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let nextIndex = currentIndex;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % EDITOR_TABS.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + EDITOR_TABS.length) % EDITOR_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = EDITOR_TABS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextSection = EDITOR_TABS[nextIndex].id;
    onChange(nextSection);
    const buttons = containerRef.current?.querySelectorAll<HTMLButtonElement>(
      "button[role='tab']"
    );
    buttons?.[nextIndex]?.focus();
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label="Pro Editor tools"
      className={`flex lg:flex-col items-center lg:items-stretch gap-1 overflow-x-auto lg:overflow-visible no-scrollbar min-w-0 ${className}`}
    >
      {EDITOR_TABS.map((meta, idx) => {
        const isSelected = normalizedActive === meta.id;
        return (
          <button
            key={meta.id}
            role="tab"
            type="button"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(meta.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`inline-flex items-center lg:justify-start justify-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-ring ${
              isSelected
                ? "bg-primary text-primary-fg font-semibold shadow-2xs"
                : "text-muted hover:text-fg hover:bg-surface-hover"
            }`}
          >
            <meta.icon className="w-4 h-4 shrink-0" />
            <span>{meta.label}</span>
          </button>
        );
      })}
    </div>
  );
};
