"use client";

import React, { useState, useDeferredValue } from "react";
import type { QrType, CustomizePanel } from "@/content/types";
import type { QrStyle } from "@/lib/qr/types";
import { DEFAULT_STYLE } from "@/lib/qr/types";
import {
  EMPTY_DATA,
  buildPayload,
  type AllPayloadData,
  type PayloadResult,
} from "@/lib/qr/payloads";
import { encodeQr } from "@/lib/qr/encode";
import { buildScene, type Scene } from "@/lib/qr/scene";

import { TypeSelector, TYPES } from "./TypeSelector";
import { UrlForm } from "./forms/UrlForm";
import { TextForm } from "./forms/TextForm";
import { EmailForm } from "./forms/EmailForm";
import { PhoneForm } from "./forms/PhoneForm";
import { SmsForm } from "./forms/SmsForm";
import { WifiForm } from "./forms/WifiForm";
import { VCardForm } from "./forms/VCardForm";
import { WhatsAppForm } from "./forms/WhatsAppForm";
import { EventForm } from "./forms/EventForm";

import { Accordion } from "@/components/ui/Accordion";
import { ColorsPanel } from "./customize/ColorsPanel";
import { FramePanel } from "./customize/FramePanel";
import { LogoPanel } from "./customize/LogoPanel";
import { ShapePanel } from "./customize/ShapePanel";
import { AdvancedPanel } from "./customize/AdvancedPanel";

import { Preview } from "./Preview";
import { DownloadPanel } from "./DownloadPanel";
import { TrustBadge } from "./TrustBadge";

export interface GeneratorProps {
  initialType?: QrType;
  initialStyle?: Partial<QrStyle> & { frameTop?: string; frameBottom?: string };
  openPanel?: CustomizePanel;
  mode?: "standard" | "focused";
  className?: string;
}

const STORAGE_KEY_STYLE = "gaqr_saved_style_v1";
const STORAGE_KEY_OPTIN = "gaqr_remember_style_optin";

export const Generator: React.FC<GeneratorProps> = ({
  initialType = "url",
  initialStyle,
  openPanel,
  mode = "standard",
  className = "",
}) => {
  const [currentType, setCurrentType] = useState<QrType>(initialType);
  const [formData, setFormData] = useState<AllPayloadData>(EMPTY_DATA);
  const [showTypeSwitcher, setShowTypeSwitcher] = useState(false);

  // Read saved state on initialization without cascading renders in useEffect
  const [rememberStyle, setRememberStyle] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(STORAGE_KEY_OPTIN) === "true";
    } catch {
      return false;
    }
  });

  const [style, setStyle] = useState<QrStyle>(() => {
    let savedStyle: Partial<QrStyle> = {};
    if (typeof window !== "undefined") {
      try {
        const optin = localStorage.getItem(STORAGE_KEY_OPTIN);
        const saved = localStorage.getItem(STORAGE_KEY_STYLE);
        if (optin === "true" && saved) {
          savedStyle = JSON.parse(saved);
        }
      } catch {
        // ignore
      }
    }
    const framePreset = {
      ...(initialStyle?.frameTop ? { top: initialStyle.frameTop } : {}),
      ...(initialStyle?.frameBottom ? { bottom: initialStyle.frameBottom } : {}),
      ...(initialStyle?.frame || {}),
    };
    return {
      ...DEFAULT_STYLE,
      ...savedStyle,
      ...initialStyle,
      frame: {
        ...DEFAULT_STYLE.frame,
        ...savedStyle.frame,
        ...initialStyle?.frame,
        ...framePreset,
      },
    };
  });

  const handleToggleRemember = (checked: boolean) => {
    setRememberStyle(checked);
    try {
      if (checked) {
        localStorage.setItem(STORAGE_KEY_OPTIN, "true");
        const toSave = {
          fg: style.fg,
          bg: style.bg,
          transparentBg: style.transparentBg,
          moduleShape: style.moduleShape,
          eyeShape: style.eyeShape,
          margin: style.margin,
          ecc: style.ecc,
          frame: style.frame,
        };
        localStorage.setItem(STORAGE_KEY_STYLE, JSON.stringify(toSave));
      } else {
        localStorage.removeItem(STORAGE_KEY_OPTIN);
        localStorage.removeItem(STORAGE_KEY_STYLE);
      }
    } catch {
      // Ignore
    }
  };

  const updateStyle = (patch: Partial<QrStyle>) => {
    setStyle((prev) => {
      const next = { ...prev, ...patch };
      if (rememberStyle) {
        try {
          const toSave = {
            fg: next.fg,
            bg: next.bg,
            transparentBg: next.transparentBg,
            moduleShape: next.moduleShape,
            eyeShape: next.eyeShape,
            margin: next.margin,
            ecc: next.ecc,
            frame: next.frame,
          };
          localStorage.setItem(STORAGE_KEY_STYLE, JSON.stringify(toSave));
        } catch {
          // Ignore
        }
      }
      return next;
    });
  };

  // Deferred value ensures typing remains buttery-smooth while QR matrix computes
  const deferredType = useDeferredValue(currentType);
  const deferredData = useDeferredValue(formData[currentType]);
  const deferredStyle = useDeferredValue(style);

  // Build payload
  const payloadResult: PayloadResult = React.useMemo(() => {
    return buildPayload(deferredType, deferredData as never);
  }, [deferredType, deferredData]);

  // Compute Scene
  const { scene, matrixSize, error } = React.useMemo<{
    scene: Scene | null;
    matrixSize: number;
    error: string | null;
  }>(() => {
    if (!payloadResult.payload) {
      return { scene: null, matrixSize: 21, error: null };
    }
    try {
      const { matrix, size } = encodeQr(payloadResult.payload, deferredStyle.ecc);
      const sc = buildScene(matrix, deferredStyle);
      return { scene: sc, matrixSize: size, error: null };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Encoding error";
      return { scene: null, matrixSize: 21, error: msg };
    }
  }, [payloadResult.payload, deferredStyle]);

  const activeTypeInfo = TYPES.find((t) => t.type === currentType);

  return (
    <div className={`w-full flex flex-col gap-8 ${className}`}>
      {/* 1. Type Navigation */}
      {mode === "focused" ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1 py-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-200/80 dark:bg-[#202020] text-xs font-semibold text-[#141414] dark:text-[#f7f7f6]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#141414] dark:bg-[#f7f7f6]" />
                {activeTypeInfo?.label || "QR Code"} Mode
              </span>
              <span className="hidden sm:inline text-xs text-neutral-500">
                100% Client-Side Engine
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowTypeSwitcher(!showTypeSwitcher)}
              className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#141414] dark:hover:text-[#f7f7f6] underline underline-offset-2 cursor-pointer"
            >
              {showTypeSwitcher ? "Hide other types" : "Switch type"}
            </button>
          </div>
          {showTypeSwitcher && (
            <div className="pt-2 animate-in fade-in duration-150">
              <TypeSelector currentType={currentType} onChange={setCurrentType} />
            </div>
          )}
        </div>
      ) : (
        <TypeSelector currentType={currentType} onChange={setCurrentType} />
      )}

      {/* 2. Main Two-Column Work Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form & Customization (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Active Type Form */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-5">
            <h2 className="text-base font-bold text-[#141414] dark:text-[#f7f7f6] flex items-center justify-between">
              <span>{activeTypeInfo?.label} Details</span>
              <span className="text-xs font-normal text-neutral-500 dark:text-neutral-400">
                Instant preview • Never uploaded
              </span>
            </h2>

            {currentType === "url" && (
              <UrlForm
                data={formData.url}
                onChange={(url) => setFormData({ ...formData, url })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "text" && (
              <TextForm
                data={formData.text}
                onChange={(text) => setFormData({ ...formData, text })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "email" && (
              <EmailForm
                data={formData.email}
                onChange={(email) => setFormData({ ...formData, email })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "phone" && (
              <PhoneForm
                data={formData.phone}
                onChange={(phone) => setFormData({ ...formData, phone })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "sms" && (
              <SmsForm
                data={formData.sms}
                onChange={(sms) => setFormData({ ...formData, sms })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "wifi" && (
              <WifiForm
                data={formData.wifi}
                onChange={(wifi) => setFormData({ ...formData, wifi })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "vcard" && (
              <VCardForm
                data={formData.vcard}
                onChange={(vcard) => setFormData({ ...formData, vcard })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "whatsapp" && (
              <WhatsAppForm
                data={formData.whatsapp}
                onChange={(whatsapp) => setFormData({ ...formData, whatsapp })}
                errors={payloadResult.errors}
              />
            )}
            {currentType === "event" && (
              <EventForm
                data={formData.event}
                onChange={(event) => setFormData({ ...formData, event })}
                errors={payloadResult.errors}
              />
            )}

            {payloadResult.warnings.length > 0 && (
              <div className="p-3 rounded-xl bg-neutral-100 dark:bg-[#202020] border border-neutral-200 dark:border-neutral-700 text-xs text-[#141414] dark:text-[#f7f7f6] flex flex-col gap-1">
                {payloadResult.warnings.map((w, idx) => (
                  <p key={idx}>ℹ {w}</p>
                ))}
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300">
                ⚠ {error}
              </div>
            )}
          </div>

          {/* Customization Accordions */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 px-1">
              Design &amp; Styling
            </h3>

            <Accordion
              title="Colors & Background"
              description="Pattern foreground, background, and transparency"
              defaultOpen={openPanel === "colors"}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              }
            >
              <ColorsPanel style={style} onChange={updateStyle} />
            </Accordion>

            <Accordion
              title="Text Frame & Borders"
              description="Add 'Scan Me' and custom labels on any side"
              defaultOpen={openPanel === "frame" || !!initialStyle?.frame?.bottom || !!initialStyle?.frameBottom}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              }
            >
              <FramePanel style={style} onChange={updateStyle} />
            </Accordion>

            <Accordion
              title="Center Logo or Icon"
              description="Upload your company logo with auto error recovery"
              defaultOpen={openPanel === "logo"}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            >
              <LogoPanel style={style} onChange={updateStyle} />
            </Accordion>

            <Accordion
              title="Module & Eye Shapes"
              description="Square, smooth rounded, or circular dot patterns"
              defaultOpen={openPanel === "shape"}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
                </svg>
              }
            >
              <ShapePanel style={style} onChange={updateStyle} />
            </Accordion>

            <Accordion
              title="Quiet Zone & Damage Resistance"
              description="Border thickness and Reed-Solomon error correction"
              defaultOpen={openPanel === "advanced"}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
            >
              <AdvancedPanel style={style} onChange={updateStyle} />
            </Accordion>
          </div>

          {/* Privacy & Style Memory Option */}
          <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#181818]/60 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs">
            <label className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberStyle}
                onChange={(e) => handleToggleRemember(e.target.checked)}
                className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
              />
              <div>
                <span className="font-semibold block text-[#141414] dark:text-[#f7f7f6]">
                  Remember my design on this device
                </span>
                <span className="text-neutral-500 dark:text-neutral-400">
                  Saves your styling preferences in browser memory. Content is never saved.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Right Column: Sticky Preview & Download (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-8">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-6">
            <Preview
              scene={scene}
              payload={payloadResult.payload}
              style={style}
              matrixSize={matrixSize}
            />

            <DownloadPanel
              scene={scene}
              filenamePrefix={`qrcode-${currentType}`}
            />
          </div>

          <TrustBadge />
        </div>
      </div>
    </div>
  );
};
