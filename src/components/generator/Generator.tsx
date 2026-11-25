"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { QrType } from "@/content/types";
import type { QrStyle } from "@/lib/qr/types";
import { useQrGenerator } from "./useQrGenerator";
import {
  LevelSwitch,
  normalizeGeneratorLevel,
  type GeneratorLevel,
} from "./ModeSwitch";
import { ValueStrip } from "@/components/marketing/ValueStrip";
import { SimpleWorkspace } from "./SimpleWorkspace";
import { CustomizeWorkspace } from "./CustomizeWorkspace";
import { StudioWorkspace } from "./EditorMode";
import { Preview } from "./Preview";
import { DownloadPanel } from "./DownloadPanel";
import type { EditorSection } from "./SectionNav";
import type { BreadcrumbItem } from "@/components/layout/PageIntro";
import { ALL_TYPES } from "./types-meta";

export interface GeneratorHero {
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  lede?: string;
  showValueStrip?: boolean;
}

export interface GeneratorProps {
  hero?: GeneratorHero;
  initialType?: QrType;
  initialStyle?: Partial<QrStyle> & { frameTop?: string; frameBottom?: string };
  defaultLevel?: GeneratorLevel;
  initialSection?: EditorSection;
  lockInitialType?: boolean;
  syncLevelToUrl?: boolean;
  className?: string;
}

const VALID_TYPES = new Set<string>(ALL_TYPES.map((t) => t.type));

const GeneratorInner: React.FC<GeneratorProps> = ({
  hero,
  initialType = "url",
  initialStyle,
  defaultLevel = "simple",
  initialSection = "content",
  lockInitialType = false,
  syncLevelToUrl = true,
  className = "",
}) => {
  const searchParams = useSearchParams();
  const paramType = searchParams.get("type");
  const paramSection = searchParams.get("section") as EditorSection | null;
  const paramLevel = searchParams.get("level") ?? searchParams.get("mode");

  const [level, setLevel] = useState<GeneratorLevel>(() =>
    normalizeGeneratorLevel(paramLevel, defaultLevel)
  );

  const resolvedInitialType: QrType =
    paramType && VALID_TYPES.has(paramType)
      ? (paramType as QrType)
      : initialType;

  const resolvedSection: EditorSection = paramSection || initialSection;

  const {
    currentType,
    setCurrentType,
    formData,
    setFormData,
    style,
    updateStyle,
    rememberStyle,
    handleToggleRemember,
    payloadResult,
    effectivePayload,
    scene,
    matrixSize,
    error,
    saveCurrentQr,
  } = useQrGenerator({
    initialType: resolvedInitialType,
    initialStyle,
    lockInitialType:
      lockInitialType || Boolean(paramType && VALID_TYPES.has(paramType)),
  });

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

  const previewDock = (
    <>
      <Preview
        scene={scene}
        payload={effectivePayload}
        style={style}
        matrixSize={matrixSize}
        level={level}
      />

      <DownloadPanel
        scene={scene}
        filenamePrefix={`qrcode-${currentType}`}
        variant="compact"
        onSave={handleSave}
        onAutoSave={handleAutoSave}
      />
    </>
  );

  const containerMaxWidth = level === "studio" ? "max-w-7xl" : "max-w-6xl";

  return (
    <div
      className={`w-full ${containerMaxWidth} mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 min-w-0 transition-[max-width] duration-200 ${className}`}
    >
      {/* Clean Header & Level Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1.5 min-w-0">
          {hero?.breadcrumbs && hero.breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-muted flex items-center gap-1.5"
            >
              {hero.breadcrumbs.map((crumb, idx) => {
                const isLast = idx === hero.breadcrumbs!.length - 1;
                return (
                  <React.Fragment key={idx}>
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-fg transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? "text-fg font-medium" : ""}>
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && <span>/</span>}
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-fg">
            {hero?.title || "QR Code Generator"}
          </h1>

          {hero?.lede && (
            <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">
              {hero.lede}
            </p>
          )}

          {hero?.showValueStrip && <ValueStrip />}
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-end">
          <LevelSwitch
            level={level}
            onChange={setLevel}
            syncUrl={syncLevelToUrl}
          />
        </div>
      </div>

      {/* Level 3 renders as a dedicated 3-pane desktop / stacked mobile Pro Editor shell */}
      {level === "studio" ? (
        <StudioWorkspace
          currentType={currentType}
          onTypeChange={setCurrentType}
          formData={formData}
          onFormChange={handleFormChange}
          payloadResult={payloadResult}
          style={style}
          onStyleChange={updateStyle}
          rememberStyle={rememberStyle}
          onToggleRemember={handleToggleRemember}
          scene={scene}
          error={error}
          initialSection={resolvedSection}
          onAutoSave={handleAutoSave}
          previewDock={previewDock}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
          {/* Left Column: Level 1 (Generate) or Level 2 (Customize) */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            {level === "simple" && (
              <SimpleWorkspace
                currentType={currentType}
                onTypeChange={setCurrentType}
                formData={formData}
                onFormChange={handleFormChange}
                payloadResult={payloadResult}
                error={error}
                onCustomizeClick={() => setLevel("customize")}
              />
            )}

            {level === "customize" && (
              <CustomizeWorkspace
                currentType={currentType}
                onTypeChange={setCurrentType}
                formData={formData}
                onFormChange={handleFormChange}
                payloadResult={payloadResult}
                style={style}
                onStyleChange={updateStyle}
                error={error}
                onOpenStudio={() => setLevel("studio")}
              />
            )}
          </div>

          {/* Right Column (stacks below form on mobile): Live Preview & Export Dock */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20 min-w-0">
            <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-xs flex flex-col gap-4 items-center">
              {previewDock}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Generator: React.FC<GeneratorProps> = (props) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-[380px] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse bg-surface-subtle rounded-2xl" />
      }
    >
      <GeneratorInner {...props} />
    </Suspense>
  );
};
