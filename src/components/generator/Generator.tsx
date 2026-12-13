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
import { normalizeEditorSection, type EditorSection } from "./SectionNav";
import type { BreadcrumbItem } from "@/components/layout/PageIntro";
import type { QrThemeKey } from "@/lib/accents";
import { ALL_TYPES } from "./types-meta";

export interface GeneratorHero {
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  lede?: string;
  showValueStrip?: boolean;
  accentKind?: "type" | "feature";
}

export interface GeneratorProps {
  hero?: GeneratorHero;
  initialType?: QrType;
  initialStyle?: Partial<QrStyle> & { frameTop?: string; frameBottom?: string };
  defaultLevel?: GeneratorLevel;
  initialSection?: EditorSection;
  lockInitialType?: boolean;
  isDedicatedType?: boolean;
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
  isDedicatedType = false,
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

  const [studioSection, setStudioSection] = useState<EditorSection>(() =>
    normalizeEditorSection(paramSection || initialSection)
  );

  const resolvedInitialType: QrType =
    paramType && VALID_TYPES.has(paramType)
      ? (paramType as QrType)
      : initialType;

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

  const handleLevelChange = (nextLevel: GeneratorLevel, targetSection?: EditorSection) => {
    if (targetSection) {
      setStudioSection(normalizeEditorSection(targetSection));
    } else if (nextLevel === "studio" && level === "customize") {
      // Logical continuation: moving from Style & Logo into Print Studio opens Style & Colors
      // rather than snapping back to Content.
      setStudioSection((prev) =>
        normalizeEditorSection(prev) === "content" ? "design" : prev
      );
    }
    setLevel(nextLevel);
  };

  const themeKey: QrThemeKey = currentType;

  return (
    <div data-qr-theme={themeKey} className="relative w-full">
      <div
        className={`relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-16 min-w-0 ${className}`}
      >
        {/* Serene, Fixed Hero Header */}
        <div className="flex flex-col gap-2 min-w-0 mb-8 sm:mb-10">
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

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg text-balance">
            {hero?.title || "QR Code Generator"}
          </h1>

          {hero?.lede && (
            <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
              {hero.lede}
            </p>
          )}

          {hero?.showValueStrip && <ValueStrip />}
        </div>

        {/* Fixed 12-Column Shell Across ALL 3 Modes — Zero Layout Shift */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
          {/* Left Column: Unified 3-Way Editor Card */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-3xl bg-surface border border-border shadow-sm overflow-hidden">
              {/* Integrated 3-Way Switcher Header */}
              <div className="px-4 sm:px-7 py-3.5 border-b border-border-subtle bg-surface-subtle/45 flex items-center justify-between gap-3">
                <LevelSwitch
                  level={level}
                  onChange={(next) => handleLevelChange(next)}
                  syncUrl={syncLevelToUrl}
                />
              </div>

              <div className="p-4 sm:p-7">
                <div key={level} className="animate-panel-in">
                  {level === "simple" && (
                    <SimpleWorkspace
                      currentType={currentType}
                      onTypeChange={setCurrentType}
                      formData={formData}
                      onFormChange={handleFormChange}
                      payloadResult={payloadResult}
                      error={error}
                      isDedicatedType={isDedicatedType}
                      onCustomizeClick={() => handleLevelChange("customize")}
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
                      hasContent={Boolean(effectivePayload)}
                      isDedicatedType={isDedicatedType}
                      onOpenStudio={() => handleLevelChange("studio", "design")}
                    />
                  )}

                  {level === "studio" && (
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
                      matrixSize={matrixSize}
                      error={error}
                      activeSection={studioSection}
                      onSectionChange={setStudioSection}
                      isDedicatedType={isDedicatedType}
                      onAutoSave={handleAutoSave}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Stationary Live Preview & Export Dock positioned comfortably below top bar */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:mt-8 lg:sticky lg:top-28 min-w-0">
            <div className="p-4 sm:p-6 rounded-3xl bg-surface border border-border shadow-sm flex flex-col gap-5 items-center">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Generator: React.FC<GeneratorProps> = (props) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-[420px] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-surface-subtle/50 rounded-3xl" />
      }
    >
      <GeneratorInner {...props} />
    </Suspense>
  );
};
