import React, { useRef, useId } from "react";
import type { QrStyle, LogoShape, LogoPadding } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";
import { Checkbox } from "@/components/ui/Checkbox";

export interface LogoPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
  compact?: boolean;
}

export const LogoPanel: React.FC<LogoPanelProps> = ({
  style,
  onChange,
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const logo = style.logo;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Please upload a logo image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        const aspect = img.naturalWidth / img.naturalHeight || 1;
        onChange({
          logo: {
            dataUrl,
            aspect,
            scale: 0.22,
            shape: "square",
            excavate: true,
            padding: "balanced",
            plate: false,
          },
          ecc: "H",
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
    onChange({ logo: null });
  };

  const body = !logo ? (
    <div className="flex flex-col items-center justify-center p-5 border border-dashed border-border rounded-xl hover:border-fg/40 transition-colors text-center bg-surface">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleFileChange}
        className="hidden"
        id={inputId}
      />
      <label
        htmlFor={inputId}
        className="flex flex-col items-center gap-1.5 cursor-pointer w-full"
      >
        <div className="w-8 h-8 rounded-lg bg-surface-subtle text-muted border border-border flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="text-xs font-semibold text-fg">
          Upload logo image
        </span>
        <span className="text-[11px] text-muted">
          PNG, JPG, SVG, or WebP (max 2 MB)
        </span>
      </label>
    </div>
  ) : (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between p-2.5 bg-surface rounded-xl border border-border">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.dataUrl}
            alt="Logo preview"
            className="w-9 h-9 object-contain rounded-lg border border-border bg-white p-0.5"
          />
          <span className="text-xs font-semibold text-fg">
            Center logo active
          </span>
        </div>
        <button
          type="button"
          onClick={removeLogo}
          className="px-2.5 py-1 text-xs text-muted hover:text-fg hover:bg-surface-hover rounded-lg border border-border transition-colors font-medium cursor-pointer"
        >
          Remove
        </button>
      </div>

      <Segmented<LogoShape>
        label="Logo Shape"
        value={logo.shape}
        onChange={(shape) => onChange({ logo: { ...logo, shape } })}
        options={[
          { value: "square", label: "Square" },
          { value: "rounded", label: "Rounded" },
          { value: "circle", label: "Circle" },
        ]}
      />

      <Segmented<LogoPadding>
        label="Spacing around logo"
        value={logo.padding || "balanced"}
        onChange={(padding) => onChange({ logo: { ...logo, padding } })}
        options={[
          { value: "compact", label: "Compact" },
          { value: "balanced", label: "Balanced" },
          { value: "generous", label: "Generous" },
        ]}
      />

      <Checkbox
        checked={Boolean(logo.plate)}
        onChange={(plate) => onChange({ logo: { ...logo, plate } })}
        label="Add clean backing plate behind logo"
      />

      {!compact && (
        <>
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-medium text-fg">
              <span>Size</span>
              <span className="text-muted font-mono">
                {Math.round(logo.scale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.12"
              max="0.30"
              step="0.02"
              value={logo.scale}
              onChange={(e) =>
                onChange({ logo: { ...logo, scale: parseFloat(e.target.value) } })
              }
              className="w-full accent-primary cursor-pointer"
            />
          </div>

          <Checkbox
            checked={logo.excavate}
            onChange={(excavate) => onChange({ logo: { ...logo, excavate } })}
            label="Clear modules behind logo"
          />
        </>
      )}
    </div>
  );

  if (compact) {
    return body;
  }

  return (
    <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-fg">
        <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>Center Logo</span>
      </div>
      {body}
    </div>
  );
};
