/**
 * Utility functions for detecting and stripping analytics/marketing tracking parameters from URLs.
 * Keeps legitimate query parameters intact while removing bloat that makes QR codes unnecessarily dense.
 */

const TRACKING_PARAM_PATTERNS: RegExp[] = [
  /^utm_/i,
  /^ga_/i,
  /^fbclid$/i,
  /^gclid$/i,
  /^gclsrc$/i,
  /^dclid$/i,
  /^wbraid$/i,
  /^gbraid$/i,
  /^msclkid$/i,
  /^twclid$/i,
  /^igshid$/i,
  /^ttclid$/i,
  /^yclid$/i,
  /^li_fat_id$/i,
  /^mc_cid$/i,
  /^mc_eid$/i,
  /^_hsenc$/i,
  /^_hsmi$/i,
  /^hsCtaTracking$/i,
  /^ref_src$/i,
  /^ref_url$/i,
  /^ref$/i,
  /^ref_/i,
  /^si$/i,
  /^epik$/i,
  /^rdt_cid$/i,
  /^_openstat$/i,
];

/**
 * Checks whether a query parameter key is a known tracking or analytics parameter.
 */
export function isTrackingParam(key: string): boolean {
  return TRACKING_PARAM_PATTERNS.some((pattern) => pattern.test(key));
}

export interface CleanUrlResult {
  cleanedUrl: string;
  removedParams: string[];
  hasTracking: boolean;
}

/**
 * Checks if a URL string contains any known tracking parameters.
 */
export function hasTrackingParams(rawUrl: string): boolean {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed || !trimmed.includes("?")) return false;

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    for (const key of parsed.searchParams.keys()) {
      if (isTrackingParam(key)) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Strips known tracking parameters from a URL while preserving legitimate queries and fragments.
 */
export function cleanUrlTrackingParams(rawUrl: string): CleanUrlResult {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) {
    return { cleanedUrl: trimmed, removedParams: [], hasTracking: false };
  }

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    const removedParams: string[] = [];
    const keys = Array.from(parsed.searchParams.keys());

    for (const key of keys) {
      if (isTrackingParam(key)) {
        removedParams.push(key);
        parsed.searchParams.delete(key);
      }
    }

    if (removedParams.length === 0) {
      return { cleanedUrl: trimmed, removedParams: [], hasTracking: false };
    }

    let result = parsed.toString();

    if (!hasScheme) {
      // Remove dummy protocol
      result = result.replace(/^https:\/\//i, "");
      // If the original URL did not end in a slash before query (e.g. example.com?utm=1), don't introduce one
      if (!trimmed.replace(/^[^/?#]+/i, "").startsWith("/") && parsed.pathname === "/" && !parsed.search && !parsed.hash) {
        result = result.replace(/\/$/, "");
      }
    } else {
      // If original URL did not have slash after host (e.g. https://example.com?utm=1), avoid trailing slash
      const withoutScheme = trimmed.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
      if (!withoutScheme.replace(/^[^/?#]+/i, "").startsWith("/") && parsed.pathname === "/" && !parsed.search && !parsed.hash) {
        result = result.replace(/\/$/, "");
      }
    }

    return {
      cleanedUrl: result,
      removedParams,
      hasTracking: true,
    };
  } catch {
    return { cleanedUrl: trimmed, removedParams: [], hasTracking: false };
  }
}
