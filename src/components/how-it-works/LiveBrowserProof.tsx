"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQrGenerator } from "@/components/generator/useQrGenerator";
import { useQrVerification } from "@/components/generator/useQrVerification";
import { SimpleWorkspace } from "@/components/generator/SimpleWorkspace";
import { Preview } from "@/components/generator/Preview";
import { DownloadPanel } from "@/components/generator/DownloadPanel";

export const LiveBrowserProof: React.FC = () => {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(true);
  const [swActive, setSwActive] = useState(false);

  const {
    currentType,
    setCurrentType,
    formData,
    setFormData,
    style,
    payloadResult,
    effectivePayload,
    scene,
    matrixSize,
    error,
    saveCurrentQr,
  } = useQrGenerator({ initialType: "url" });

  const verificationState = useQrVerification(
    scene,
    effectivePayload,
    style,
    matrixSize
  );

  useEffect(() => {
    let cancelled = false;

    const syncStatus = async () => {
      let cached = false;
      if ("serviceWorker" in navigator) {
        try {
          if (navigator.serviceWorker.controller) {
            cached = true;
          } else {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg?.active) cached = true;
          }
        } catch {
          // Ignore service worker query errors
        }
      }
      if (cancelled) return;
      setOnline(navigator.onLine);
      setSwActive(cached);
      setReady(true);
    };

    const handleConnectionChange = () => {
      setOnline(navigator.onLine);
      setReady(true);
    };

    void syncStatus();
    window.addEventListener("online", handleConnectionChange);
    window.addEventListener("offline", handleConnectionChange);

    return () => {
      cancelled = true;
      window.removeEventListener("online", handleConnectionChange);
      window.removeEventListener("offline", handleConnectionChange);
    };
  }, []);

  const handleFormChange = (patch: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const handleSave = () => {
    saveCurrentQr(true);
  };

  const handleAutoSave = () => {
    if (effectivePayload) {
      saveCurrentQr(false);
    }
  };

  const statusLabel = !ready
    ? "Checking connection"
    : online
      ? "Connected"
      : "Offline, still working";

  const statusDotClass = !ready
    ? "bg-subtle"
    : online
      ? "bg-emerald-600 dark:bg-emerald-400"
      : "bg-amber-600 dark:bg-amber-400";

  return (
    <section
      aria-label="Live offline QR generator proof"
      data-qr-theme={currentType}
      className="w-full rounded-3xl bg-surface border border-border shadow-sm overflow-hidden"
    >
      {/* Straight-and-Sweet Live Status Bar */}
      <div className="px-4 sm:px-7 py-4 border-b border-border-subtle bg-surface-subtle/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-fg">
            Try it right here, even offline
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Turn on Airplane Mode or open your browser&apos;s Network tab, type
            anything below, and download a QR code with zero network requests.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 self-start sm:self-center shrink-0 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-medium text-fg">
          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full ${statusDotClass}`}
          />
          <span>{statusLabel}</span>
        </span>
      </div>

      {/* Integrated Simple Generator */}
      <div className="p-4 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
        <div className="lg:col-span-7 min-w-0">
          <SimpleWorkspace
            currentType={currentType}
            onTypeChange={setCurrentType}
            formData={formData}
            onFormChange={handleFormChange}
            payloadResult={payloadResult}
            error={error}
            onCustomizeClick={() => router.push("/?level=customize")}
          />
        </div>

        <div className="lg:col-span-5 min-w-0 p-4 sm:p-5 rounded-2xl bg-surface-subtle/50 border border-border-subtle flex flex-col gap-5 items-center">
          <Preview
            scene={scene}
            payload={effectivePayload}
            style={style}
            matrixSize={matrixSize}
            level="simple"
            verificationState={verificationState}
          />

          <DownloadPanel
            scene={scene}
            filenamePrefix={`qrcode-${currentType}`}
            variant="compact"
            onSave={handleSave}
            onAutoSave={handleAutoSave}
          />
        </div>
      </div>

      {/* Minimal Footer Note */}
      <div className="px-4 sm:px-7 py-3 border-t border-border-subtle bg-surface-subtle/35 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          Computed locally in your browser ·{" "}
          {swActive ? "Offline cache active" : "Ready for offline use"}
        </span>
        <span>Your draft carries straight into Style &amp; Logo or Print Studio</span>
      </div>
    </section>
  );
};
