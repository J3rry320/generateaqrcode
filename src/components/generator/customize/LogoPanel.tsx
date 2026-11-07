import React, { useRef } from "react";
import type { QrStyle, LogoShape } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";

export interface LogoPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const LogoPanel: React.FC<LogoPanelProps> = ({ style, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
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
          },
          // Automatically switch damage resistance to H (Maximum) when logo is attached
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

  return (
    <div className="flex flex-col gap-4">
      {!logo ? (
        <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl hover:border-[#141414] dark:hover:border-[#f7f7f6] transition-colors text-center bg-neutral-50/50 dark:bg-[#181818]/40">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            onChange={handleFileChange}
            className="hidden"
            id="logo-upload-input"
          />
          <label
            htmlFor="logo-upload-input"
            className="flex flex-col items-center gap-2 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-[#252525] text-[#141414] dark:text-[#f7f7f6] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
              Upload company logo or icon
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              PNG, JPG, SVG, WebP up to 2 MB. Stays 100% in your browser.
            </span>
          </label>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-[#1e1e1e] rounded-xl border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.dataUrl}
                alt="Logo preview"
                className="w-10 h-10 object-contain rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white"
              />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#141414] dark:text-[#f7f7f6]">
                  Logo Active
                </span>
                <span className="text-[11px] text-neutral-600 dark:text-neutral-400 font-medium">
                  ✓ Damage resistance set to Maximum (H)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={removeLogo}
              className="px-3 py-1.5 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors font-medium cursor-pointer"
            >
              Remove Logo
            </button>
          </div>

          <Segmented<LogoShape>
            label="Logo Frame Shape"
            value={logo.shape}
            onChange={(shape) => onChange({ logo: { ...logo, shape } })}
            options={[
              { value: "square", label: "Square" },
              { value: "rounded", label: "Rounded" },
              { value: "circle", label: "Circular" },
            ]}
          />

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-sm font-medium text-neutral-800 dark:text-neutral-200">
              <span>Logo Size</span>
              <span className="text-xs text-neutral-500 font-mono">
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
              className="w-full accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
            />
            <p className="text-[11px] text-neutral-500">
              Keeping logo size under 25% guarantees high-speed scanning across all camera lenses.
            </p>
          </div>

          <label className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={logo.excavate}
              onChange={(e) =>
                onChange({ logo: { ...logo, excavate: e.target.checked } })
              }
              className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
            />
            <span>Clear modules behind logo (recommended)</span>
          </label>
        </div>
      )}
    </div>
  );
};
