import React from "react";
import Link from "next/link";
import { encode } from "uqr";
import { QR_COLOR_CONFIG, type QrThemeKey } from "@/lib/accents";

type MockupVariant = "menu" | "wifi" | "vcard" | "whatsapp" | "print" | "event";

interface UseCaseItem {
  title: string;
  description: string;
  href: string;
  cta: string;
  payload: string;
  themeKey: QrThemeKey;
  variant: MockupVariant;
  frameText?: string;
}

const USE_CASES: UseCaseItem[] = [
  {
    title: "Menus & Table Tents",
    description:
      "Send guests straight to your online menu—no redirect link that breaks after a free trial.",
    href: "/url-qr-code-generator",
    cta: "Create a Link QR",
    payload: "https://generateaqrcode.online/url-qr-code-generator",
    themeKey: "url",
    variant: "menu",
    frameText: "SCAN FOR MENU",
  },
  {
    title: "Guest Wi-Fi Signs",
    description:
      "Let visitors join your Wi-Fi in one camera tap. Your password stays private on your device.",
    href: "/wifi-qr-code-generator",
    cta: "Wi-Fi QR generator",
    payload: "WIFI:T:WPA;S:StudioGuest;P:Welcome2026;;",
    themeKey: "wifi",
    variant: "wifi",
    frameText: "JOIN GUEST WI-FI",
  },
  {
    title: "Business Cards",
    description:
      "Share your phone, email, and website as a contact card that saves even without internet.",
    href: "/vcard-qr-code-generator",
    cta: "vCard QR generator",
    payload: "BEGIN:VCARD\nVERSION:3.0\nFN:Alex Morgan\nEND:VCARD",
    themeKey: "vcard",
    variant: "vcard",
  },
  {
    title: "Direct WhatsApp Chat",
    description:
      "Start a pre-filled WhatsApp chat from shop windows, receipts, or support cards.",
    href: "/whatsapp-qr-code-generator",
    cta: "WhatsApp QR generator",
    payload: "https://wa.me/15551234567?text=Hi",
    themeKey: "whatsapp",
    variant: "whatsapp",
    frameText: "CHAT WITH US",
  },
  {
    title: "Packaging & Print Runs",
    description:
      "Export free SVG vectors, 300/600 DPI PNGs, or print PDFs with crop marks—zero watermarks.",
    href: "/print-qr-code-generator",
    cta: "Print QR generator",
    payload: "https://generateaqrcode.online/print-qr-code-generator",
    themeKey: "feature",
    variant: "print",
  },
  {
    title: "Event Posters & Invites",
    description:
      "One scan adds your workshop, wedding, or talk straight to Apple or Google Calendar.",
    href: "/calendar-event-qr-code-generator",
    cta: "Create an Event QR",
    payload: "https://generateaqrcode.online/calendar-event-qr-code-generator",
    themeKey: "event",
    variant: "event",
  },
];

function QrSvg({
  payload,
  ink,
  dots = false,
  className = "w-[74px] h-[74px]",
}: {
  payload: string;
  ink: string;
  dots?: boolean;
  className?: string;
}) {
  const qr = encode(payload, { ecc: "L", border: 0 });
  const n = qr.size;
  const vb = 100;
  const pad = 8;
  const inner = vb - pad * 2;
  const cell = inner / n;

  const shapes: React.ReactNode[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.data[r][c]) continue;
      const x = pad + c * cell;
      const y = pad + r * cell;
      const isFinder =
        (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

      if (dots && !isFinder) {
        shapes.push(
          <circle
            key={`${r}-${c}`}
            cx={x + cell / 2}
            cy={y + cell / 2}
            r={cell * 0.42}
            fill={ink}
          />
        );
      } else {
        shapes.push(
          <rect
            key={`${r}-${c}`}
            x={x}
            y={y}
            width={cell + 0.12}
            height={cell + 0.12}
            rx={dots ? cell * 0.25 : 0}
            fill={ink}
          />
        );
      }
    }
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      shapeRendering="geometricPrecision"
    >
      <rect width="100" height="100" fill="#ffffff" />
      {shapes}
    </svg>
  );
}

function PhysicalMockupScene({ item }: { item: UseCaseItem }) {
  const theme = QR_COLOR_CONFIG[item.themeKey];

  return (
    <div
      className={`relative w-full h-40 rounded-2xl ${theme.surfaceSoft} border border-border flex items-center justify-center overflow-hidden p-4`}
    >
      {item.variant === "vcard" ? (
        <div className="w-full max-w-[216px] rounded-xl bg-white border border-indigo-200 shadow-sm p-3 flex items-center justify-between gap-3 transition-transform duration-200 group-hover:-translate-y-0.5">
          <div className="flex flex-col gap-1 min-w-0 text-left">
            <span className="text-[11px] font-bold text-stone-900 truncate">
              Alex Morgan
            </span>
            <span className="text-[10px] text-stone-600 truncate">
              Studio Designer
            </span>
            <span className="mt-1.5 inline-block w-12 h-1 rounded-full bg-indigo-200" />
            <span className="inline-block w-8 h-1 rounded-full bg-stone-200" />
          </div>
          <div className="rounded-lg border border-stone-200 p-1 bg-white shrink-0">
            <QrSvg
              payload={item.payload}
              ink={theme.qrInk}
              dots
              className="w-[64px] h-[64px]"
            />
          </div>
        </div>
      ) : item.variant === "print" ? (
        <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
          <div aria-hidden="true" className="relative p-2.5">
            <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-fuchsia-500 dark:border-fuchsia-300" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-fuchsia-500 dark:border-fuchsia-300" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-fuchsia-500 dark:border-fuchsia-300" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-fuchsia-500 dark:border-fuchsia-300" />
            <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-1.5">
              <QrSvg
                payload={item.payload}
                ink={theme.qrInk}
                className="w-[82px] h-[82px]"
              />
            </div>
          </div>
        </div>
      ) : item.variant === "event" ? (
        <div className="w-[144px] rounded-xl bg-white border border-orange-200 shadow-sm overflow-hidden flex flex-col items-center transition-transform duration-200 group-hover:-translate-y-0.5">
          <div
            className="w-full py-1 px-2 text-[8px] font-bold tracking-wider text-white text-center"
            style={{ backgroundColor: theme.frameBg }}
          >
            SAVE THE DATE
          </div>
          <div className="p-2 flex flex-col items-center">
            <QrSvg
              payload={item.payload}
              ink={theme.qrInk}
              className="w-[74px] h-[74px]"
            />
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-2 flex flex-col items-center gap-1.5 transition-transform duration-200 group-hover:-translate-y-0.5">
          <QrSvg
            payload={item.payload}
            ink={theme.qrInk}
            className={item.frameText ? "w-[74px] h-[74px]" : "w-[84px] h-[84px]"}
          />
          {item.frameText && (
            <div
              className="w-full px-2 py-0.5 rounded-md text-white text-[7.5px] font-bold tracking-[0.11em] text-center leading-tight"
              style={{ backgroundColor: theme.frameBg }}
            >
              {item.frameText}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const UseCaseShowcase: React.FC = () => {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border flex flex-col gap-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h2
            id="use-cases-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
          >
            Print once, scan forever
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl">
            Create permanent codes for menus, guest Wi-Fi, WhatsApp chats,
            business cards, and retail packaging right in your browser—even
            offline—without tracking redirects or surprise subscriptions.
          </p>
        </div>

        <Link
          href="/qr-code-generator-for-business"
          className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4 shrink-0"
        >
          QR codes for business →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {USE_CASES.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group p-4 rounded-3xl bg-surface border border-border hover:border-fg/40 hover:shadow-md transition-all flex flex-col gap-4"
          >
            <PhysicalMockupScene item={item} />

            <div className="flex flex-col gap-1.5 flex-1 px-1">
              <h3 className="text-base font-bold text-fg">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="px-1 pt-3 border-t border-border-subtle flex items-center justify-between text-xs font-semibold text-fg">
              <span>{item.cta}</span>
              <span
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform"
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
