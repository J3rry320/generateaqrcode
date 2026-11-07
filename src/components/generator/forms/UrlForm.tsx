import React, { useState, useEffect, useId } from "react";
import type { UrlData } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";
import { cleanUrlTrackingParams, hasTrackingParams } from "@/lib/qr/url-cleaner";

export interface UrlFormProps {
  data: UrlData;
  onChange: (data: UrlData) => void;
  errors?: Partial<Record<string, string>>;
}

const STORAGE_KEY_STRIP = "gaqr_strip_tracking";
const STORAGE_KEY_ORIGINAL = "gaqr_original_url";

export const UrlForm: React.FC<UrlFormProps> = ({ data, onChange, errors }) => {
  const checkboxId = useId();

  // Load strip preference from sessionStorage
  const [stripTracking, setStripTracking] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(STORAGE_KEY_STRIP) === "true";
    } catch {
      return false;
    }
  });

  // Track the original unstripped URL
  const [originalUrl, setOriginalUrl] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    try {
      return sessionStorage.getItem(STORAGE_KEY_ORIGINAL) || "";
    } catch {
      return "";
    }
  });

  // Restore previous session value if field is initially empty
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedOriginal = sessionStorage.getItem(STORAGE_KEY_ORIGINAL);
      const isStripActive = sessionStorage.getItem(STORAGE_KEY_STRIP) === "true";

      if (!data.url && savedOriginal) {
        if (isStripActive) {
          const { cleanedUrl } = cleanUrlTrackingParams(savedOriginal);
          onChange({ ...data, url: cleanedUrl });
        } else {
          onChange({ ...data, url: savedOriginal });
        }
      }
    } catch {
      // Ignore storage access errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When user toggles the checkbox
  const handleToggleStrip = (checked: boolean) => {
    setStripTracking(checked);
    try {
      sessionStorage.setItem(STORAGE_KEY_STRIP, checked ? "true" : "false");
    } catch {
      // Ignore storage access errors
    }

    if (checked) {
      // Remember current URL before stripping
      const urlToClean = data.url;
      setOriginalUrl(urlToClean);
      try {
        sessionStorage.setItem(STORAGE_KEY_ORIGINAL, urlToClean);
      } catch {
        // Ignore
      }

      const { cleanedUrl } = cleanUrlTrackingParams(urlToClean);
      if (cleanedUrl !== urlToClean) {
        onChange({ ...data, url: cleanedUrl });
      }
    } else {
      // Retrieve the unstripped URL from state or sessionStorage
      let savedOriginal = originalUrl;
      if (!savedOriginal && typeof window !== "undefined") {
        try {
          savedOriginal = sessionStorage.getItem(STORAGE_KEY_ORIGINAL) || "";
        } catch {
          // Ignore
        }
      }

      if (savedOriginal) {
        onChange({ ...data, url: savedOriginal });
      }
    }
  };

  // When user edits the input text
  const handleInputChange = (newVal: string) => {
    if (stripTracking) {
      if (hasTrackingParams(newVal)) {
        // Save raw URL with params into session storage
        setOriginalUrl(newVal);
        try {
          sessionStorage.setItem(STORAGE_KEY_ORIGINAL, newVal);
        } catch {
          // Ignore
        }
        const { cleanedUrl } = cleanUrlTrackingParams(newVal);
        onChange({ ...data, url: cleanedUrl });
      } else {
        // No tracking params; update both original and current
        setOriginalUrl(newVal);
        try {
          sessionStorage.setItem(STORAGE_KEY_ORIGINAL, newVal);
        } catch {
          // Ignore
        }
        onChange({ ...data, url: newVal });
      }
    } else {
      // Not stripping: save as original and emit
      setOriginalUrl(newVal);
      try {
        sessionStorage.setItem(STORAGE_KEY_ORIGINAL, newVal);
      } catch {
        // Ignore
      }
      onChange({ ...data, url: newVal });
    }
  };

  // Inspect removed params for helpful feedback
  const originalCheck = originalUrl ? cleanUrlTrackingParams(originalUrl) : null;
  const wasCleaned = stripTracking && originalCheck?.hasTracking && originalCheck.cleanedUrl === data.url;
  const currentHasTracking = !stripTracking && hasTrackingParams(data.url);

  return (
    <div className="flex flex-col gap-3">
      <Field
        label="Website URL"
        type="url"
        required
        placeholder="https://example.com/menu"
        value={data.url}
        onChange={(e) => handleInputChange(e.target.value)}
        errorText={errors?.url}
        helperText="Enter any website or link. If you omit https://, it will be added automatically."
      />

      <div className="flex flex-col gap-1.5 pt-0.5">
        <label
          htmlFor={checkboxId}
          className="flex items-center gap-2.5 text-xs text-neutral-700 dark:text-neutral-300 cursor-pointer select-none"
        >
          <input
            id={checkboxId}
            type="checkbox"
            checked={stripTracking}
            onChange={(e) => handleToggleStrip(e.target.checked)}
            className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
          />
          <span className="font-medium">
            Remove tracking parameters (clean URL for fewer blocks)
          </span>
        </label>

        {wasCleaned && originalCheck && (
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 pl-6.5">
            ✓ Stripped {originalCheck.removedParams.length} tracking parameter{originalCheck.removedParams.length > 1 ? "s" : ""} ({originalCheck.removedParams.slice(0, 3).join(", ")}{originalCheck.removedParams.length > 3 ? "..." : ""}). Uncheck to restore original URL.
          </p>
        )}

        {currentHasTracking && (
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 pl-6.5">
            Contains tracking parameters (like utm or click IDs) that make the QR pattern denser.
          </p>
        )}
      </div>
    </div>
  );
};
