import React, { useState, useEffect } from "react";
import type { UrlData } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";
import { Checkbox } from "@/components/ui/Checkbox";
import { cleanUrlTrackingParams, hasTrackingParams } from "@/lib/qr/url-cleaner";

export interface UrlFormProps {
  data: UrlData;
  onChange: (data: UrlData) => void;
  errors?: Partial<Record<string, string>>;
}

const STORAGE_KEY_STRIP = "gaqr_strip_tracking";
const STORAGE_KEY_ORIGINAL = "gaqr_original_url";

export const UrlForm: React.FC<UrlFormProps> = ({ data, onChange, errors }) => {
  const [stripTracking, setStripTracking] = useState<boolean>(false);
  const [originalUrl, setOriginalUrl] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedOriginal = sessionStorage.getItem(STORAGE_KEY_ORIGINAL) || "";
        const isStripActive =
          sessionStorage.getItem(STORAGE_KEY_STRIP) === "true";

        if (isStripActive) setStripTracking(true);
        if (savedOriginal) setOriginalUrl(savedOriginal);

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
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleStrip = (checked: boolean) => {
    setStripTracking(checked);
    try {
      sessionStorage.setItem(STORAGE_KEY_STRIP, checked ? "true" : "false");
    } catch {
      // Ignore
    }

    if (checked) {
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

  const handleInputChange = (newVal: string) => {
    setOriginalUrl(newVal);
    try {
      sessionStorage.setItem(STORAGE_KEY_ORIGINAL, newVal);
    } catch {
      // Ignore
    }

    if (stripTracking && hasTrackingParams(newVal)) {
      const { cleanedUrl } = cleanUrlTrackingParams(newVal);
      onChange({ ...data, url: cleanedUrl });
    } else {
      onChange({ ...data, url: newVal });
    }
  };

  const originalCheck = originalUrl ? cleanUrlTrackingParams(originalUrl) : null;
  const wasCleaned =
    stripTracking && originalCheck?.hasTracking && originalCheck.cleanedUrl === data.url;
  const currentHasTracking = !stripTracking && hasTrackingParams(data.url);
  const showCheckbox = currentHasTracking || wasCleaned || stripTracking;

  return (
    <div className="flex flex-col gap-3">
      <Field
        label="Website URL"
        type="url"
        placeholder="https://example.com"
        value={data.url}
        onChange={(e) => handleInputChange(e.target.value)}
        errorText={errors?.url}
      />

      {showCheckbox && (
        <div className="flex flex-col gap-1 pt-0.5">
          <Checkbox
            checked={stripTracking}
            onChange={handleToggleStrip}
            label="Strip tracking parameters (UTM, click IDs)"
          />
          {wasCleaned && originalCheck && (
            <p className="text-xs text-muted pl-6">
              Removed {originalCheck.removedParams.length} parameter
              {originalCheck.removedParams.length > 1 ? "s" : ""}.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
