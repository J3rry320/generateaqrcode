import React from "react";
import type { QrType } from "@/content/types";

export interface TypeSelectorProps {
  currentType: QrType;
  onChange: (type: QrType) => void;
  className?: string;
}

interface TypeItem {
  type: QrType;
  label: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export const TYPES: TypeItem[] = [
  {
    type: "url",
    label: "URL Link",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
  },
  {
    type: "text",
    label: "Plain Text",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
  },
  {
    type: "email",
    label: "Email",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    type: "phone",
    label: "Phone Call",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    type: "sms",
    label: "SMS Text",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    type: "wifi",
    label: "Wi-Fi",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
  },
  {
    type: "vcard",
    label: "vCard Contact",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
  {
    type: "event",
    label: "Event Calendar",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export const TypeSelector: React.FC<TypeSelectorProps> = ({ currentType, onChange, className = "" }) => {
  return (
    <div className={`w-full ${className}`}>
      <div
        role="tablist"
        aria-label="QR Code Type"
        className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1.5 p-1.5 bg-neutral-100 dark:bg-[#1a1a1a] rounded-2xl border border-neutral-200 dark:border-neutral-800"
      >
        {TYPES.map((t) => {
          const isSelected = t.type === currentType;
          return (
            <button
              key={t.type}
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChange(t.type)}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] shadow-sm font-semibold"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-[#141414] dark:hover:text-[#f7f7f6] hover:bg-neutral-200/60 dark:hover:bg-[#222222]"
              }`}
            >
              <t.icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full">{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
