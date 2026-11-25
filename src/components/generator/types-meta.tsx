import React from "react";
import type { QrType } from "@/content/types";

export interface TypeMeta {
  type: QrType;
  label: string;
  shortLabel: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  description: string;
}

export const ALL_TYPES: TypeMeta[] = [
  {
    type: "url",
    label: "Website Link",
    shortLabel: "Link",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    description: "Open any web address or landing page.",
  },
  {
    type: "text",
    label: "Plain Text",
    shortLabel: "Text",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
    description: "Display an offline message, note, or code.",
  },
  {
    type: "wifi",
    label: "Wi-Fi Network",
    shortLabel: "Wi-Fi",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    description: "Connect to Wi-Fi without typing passwords.",
  },
  {
    type: "vcard",
    label: "Contact Card",
    shortLabel: "Contact",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
    description: "Save name, phone, email & job to address book.",
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    shortLabel: "WhatsApp",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    description: "Start a WhatsApp chat with prefilled message.",
  },
  {
    type: "email",
    label: "Email",
    shortLabel: "Email",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    description: "Compose email with recipient and subject line.",
  },
  {
    type: "phone",
    label: "Phone Call",
    shortLabel: "Phone",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    description: "Dial phone number directly.",
  },
  {
    type: "sms",
    label: "SMS Text",
    shortLabel: "SMS",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    description: "Send SMS text message.",
  },
  {
    type: "event",
    label: "Calendar Event",
    shortLabel: "Event",
    icon: (p) => (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...p}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    description: "Add an event with dates and location to calendar.",
  },
];

export const PRIMARY_TYPES: QrType[] = ["url", "text", "wifi", "vcard", "whatsapp"];
export const SECONDARY_TYPES: QrType[] = ["email", "phone", "sms", "event"];
