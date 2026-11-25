import React from "react";
import Link from "next/link";
import { encode } from "uqr";

type PreviewStyle = "frame" | "dots" | "print" | "classic";

interface UseCaseItem {
  title: string;
  tag: string;
  description: string;
  href: string;
  cta: string;
  payload: string;
  frameText?: string;
  previewStyle: PreviewStyle;
}

const USE_CASES: UseCaseItem[] = [
  {
    title: "Menus & Table Tents",
    tag: "URL",
    description:
      "Send diners straight to your online menu—no redirect link that breaks after a free trial.",
    href: "/url-qr-code-generator",
    cta: "Make a URL QR",
    payload: "https://generateaqrcode.online/url-qr-code-generator",
    frameText: "SCAN FOR MENU",
    previewStyle: "frame",
  },
  {
    title: "Guest Wi-Fi Signs",
    tag: "Wi-Fi",
    description:
      "Let visitors join your network in one camera tap. Passwords stay in your browser, never uploaded.",
    href: "/wifi-qr-code-generator",
    cta: "Make a Wi-Fi QR",
    payload: "WIFI:T:WPA;S:StudioGuest;P:Welcome2026;;",
    frameText: "JOIN GUEST WI-FI",
    previewStyle: "frame",
  },
  {
    title: "Business Cards",
    tag: "vCard",
    description:
      "Share your phone, email, and website as a clean contact card that saves even without internet.",
    href: "/vcard-qr-code-generator",
    cta: "Make a vCard QR",
    payload: "BEGIN:VCARD\nVERSION:3.0\nFN:Alex Morgan\nEND:VCARD",
    previewStyle: "dots",
  },
  {
    title: "Direct WhatsApp Chat",
    tag: "WhatsApp",
    description:
      "Start a pre-filled WhatsApp conversation from shop windows, receipts, or support cards.",
    href: "/whatsapp-qr-code-generator",
    cta: "Make a WhatsApp QR",
    payload: "https://wa.me/15551234567?text=Hi",
    frameText: "CHAT WITH US",
    previewStyle: "frame",
  },
  {
    title: "Packaging & Print Runs",
    tag: "Print PDF",
    description:
      "Export crisp SVG vectors, 300/600 DPI PNGs, or vector PDFs with printer crop marks—zero watermarks.",
    href: "/print-qr-code-generator",
    cta: "Open Print Export",
    payload: "https://generateaqrcode.online/print-qr-code-generator",
    previewStyle: "print",
  },
  {
    title: "Event Posters & Invites",
    tag: "Calendar",
    description:
      "One scan adds your workshop, wedding, or talk straight to Apple or Google Calendar.",
    href: "/calendar-event-qr-code-generator",
    cta: "Make an Event QR",
    payload: "https://generateaqrcode.online/calendar-event-qr-code-generator",
    previewStyle: "classic",
  },
];

function MiniQrArtwork({
  payload,
  previewStyle,
  frameText,
}: {
  payload: string;
  previewStyle: PreviewStyle;
  frameText?: string;
}) {
  const qr = encode(payload, { ecc: "L", border: 0 });
  const n = qr.size;
  const vb = 100;
  const pad = 10;
  const inner = vb - pad * 2;
  const cell = inner / n;

  const rects: React.ReactNode[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.data[r][c]) continue;
      const x = pad + c * cell;
      const y = pad + r * cell;
      const isFinder =
        (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

      if (previewStyle === "dots" && !isFinder) {
        rects.push(
          <circle
            key={`${r}-${c}`}
            cx={x + cell / 2}
            cy={y + cell / 2}
            r={cell * 0.42}
            fill="#141414"
          />
        );
      } else {
        rects.push(
          <rect
            key={`${r}-${c}`}
            x={x}
            y={y}
            width={cell + 0.12}
            height={cell + 0.12}
            rx={previewStyle === "dots" ? cell * 0.25 : 0}
            fill="#141414"
          />
        );
      }
    }
  }

  return (
    <div className="relative w-full h-36 rounded-xl bg-surface-subtle border border-border-subtle flex items-center justify-center overflow-hidden p-3">
      {/* Subtle architectural crop marks for print variant */}
      {previewStyle === "print" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 flex items-center justify-center"
        >
          <div className="relative w-28 h-28">
            <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-muted/70" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-muted/70" />
            <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-muted/70" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-muted/70" />
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-neutral-200 shadow-xs p-1.5 flex flex-col items-center gap-1">
        <svg
          viewBox="0 0 100 100"
          className={frameText ? "w-[74px] h-[74px]" : "w-[88px] h-[88px]"}
          aria-hidden="true"
          shapeRendering="geometricPrecision"
        >
          <rect width="100" height="100" fill="#ffffff" />
          {rects}
        </svg>

        {frameText && (
          <div className="w-full px-1.5 py-0.5 rounded bg-[#141414] text-[#fafaf9] text-[7px] font-bold tracking-[0.12em] text-center leading-tight">
            {frameText}
          </div>
        )}
      </div>

      {previewStyle === "print" && (
        <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-subtle">
          600 DPI · PDF
        </span>
      )}
    </div>
  );
}

export const UseCaseShowcase: React.FC = () => {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Everyday use cases
          </span>
          <h2
            id="use-cases-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
          >
            What you can make in seconds
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            Pick a format, type your details, verify scannability in-browser,
            and download ready for screens or commercial print.
          </p>
        </div>

        <Link
          href="/custom-qr-code-generator"
          className="text-xs font-semibold text-fg hover:underline underline-offset-2 shrink-0"
        >
          Explore custom design options →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {USE_CASES.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group p-4 rounded-2xl bg-surface border border-border hover:border-fg transition-colors flex flex-col gap-3.5"
          >
            <MiniQrArtwork
              payload={item.payload}
              previewStyle={item.previewStyle}
              frameText={item.frameText}
            />

            <div className="flex flex-col gap-1.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-fg">
                  {item.title}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-[10px] font-mono font-medium text-muted">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-2.5 border-t border-border-subtle flex items-center justify-between text-xs font-semibold text-fg">
              <span>{item.cta}</span>
              <span
                aria-hidden="true"
                className="group-hover:translate-x-0.5 transition-transform"
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
