"use client";

import {
  useState,
  useDeferredValue,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import type { QrType } from "@/content/types";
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
import {
  SAMPLE_DATA,
  loadDraftState,
  saveDraftState,
  saveQrCode,
  type SavedQrItem,
} from "@/lib/qr/saved-codes";

export const STORAGE_KEY_STYLE = "gaqr_saved_style_v1";
export const STORAGE_KEY_OPTIN = "gaqr_remember_style_optin";

export interface UseQrGeneratorOptions {
  initialType?: QrType;
  initialStyle?: Partial<QrStyle> & { frameTop?: string; frameBottom?: string };
  /** When true (e.g. on SEO /[slug] pages), prioritize initialType over session draft type. */
  lockInitialType?: boolean;
}

function buildInitialStyle(
  initialStyle?: Partial<QrStyle> & { frameTop?: string; frameBottom?: string },
  savedStyle: Partial<QrStyle> = {},
  draftStyle: Partial<QrStyle> = {}
): QrStyle {
  const framePreset = {
    ...(initialStyle?.frameTop ? { top: initialStyle.frameTop } : {}),
    ...(initialStyle?.frameBottom ? { bottom: initialStyle.frameBottom } : {}),
    ...(initialStyle?.frame || {}),
  };
  return {
    ...DEFAULT_STYLE,
    ...savedStyle,
    ...draftStyle,
    ...initialStyle,
    frame: {
      ...DEFAULT_STYLE.frame,
      ...savedStyle.frame,
      ...draftStyle.frame,
      ...initialStyle?.frame,
      ...framePreset,
    },
  };
}

export function useQrGenerator({
  initialType = "url",
  initialStyle,
  lockInitialType = false,
}: UseQrGeneratorOptions = {}) {
  const hydratedRef = useRef(false);

  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [currentType, setCurrentTypeState] = useState<QrType>(initialType);
  const [formData, setFormData] = useState<AllPayloadData>(EMPTY_DATA);
  const [rememberStyle, setRememberStyle] = useState<boolean>(false);
  const [style, setStyle] = useState<QrStyle>(() =>
    buildInitialStyle(initialStyle)
  );

  // Hydrate persisted client draft and saved style after mount to prevent SSR/CSR mismatches
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const draft = loadDraftState();
      let savedStyle: Partial<QrStyle> = {};
      let optin = false;

      try {
        optin = localStorage.getItem(STORAGE_KEY_OPTIN) === "true";
        const saved = localStorage.getItem(STORAGE_KEY_STYLE);
        if (optin && saved) {
          savedStyle = JSON.parse(saved);
        }
      } catch {
        // ignore storage errors
      }

      if (draft?.activeId) setActiveId(draft.activeId);
      if (!lockInitialType && draft?.type) setCurrentTypeState(draft.type);
      if (draft?.formData) setFormData(draft.formData);
      if (optin) setRememberStyle(true);

      const draftStyle = !lockInitialType && draft?.style ? draft.style : {};
      if (
        Object.keys(savedStyle).length > 0 ||
        Object.keys(draftStyle).length > 0
      ) {
        setStyle(buildInitialStyle(initialStyle, savedStyle, draftStyle));
      }

      hydratedRef.current = true;
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setCurrentType = useCallback((nextType: QrType) => {
    setCurrentTypeState(nextType);
    setActiveId(undefined);
  }, []);

  // Keep sessionStorage draft synced so switching between / and /editor is seamless
  useEffect(() => {
    if (!hydratedRef.current) return;
    saveDraftState({
      type: currentType,
      formData,
      style,
      activeId,
    });
  }, [currentType, formData, style, activeId]);

  const handleToggleRemember = (checked: boolean) => {
    setRememberStyle(checked);
    try {
      if (checked) {
        localStorage.setItem(STORAGE_KEY_OPTIN, "true");
        const toSave = {
          fg: style.fg,
          bg: style.bg,
          eyeColor: style.eyeColor,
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
            eyeColor: next.eyeColor,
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

  const fillSampleData = useCallback(
    (targetType?: QrType) => {
      const t = targetType || currentType;
      setFormData((prev) => ({
        ...prev,
        [t]: { ...SAMPLE_DATA[t] },
      }));
    },
    [currentType]
  );

  const deferredType = useDeferredValue(currentType);
  const deferredData = useDeferredValue(formData[currentType]);
  const deferredStyle = useDeferredValue(style);

  const payloadResult: PayloadResult = useMemo(() => {
    return buildPayload(deferredType, deferredData as never);
  }, [deferredType, deferredData]);

  const isEmpty = !payloadResult.payload;
  const effectivePayload = payloadResult.payload;

  const { scene, matrixSize, error } = useMemo<{
    scene: Scene | null;
    matrixSize: number;
    error: string | null;
  }>(() => {
    if (!effectivePayload) {
      return { scene: null, matrixSize: 21, error: null };
    }
    try {
      const { matrix, size } = encodeQr(effectivePayload, deferredStyle.ecc);
      const sc = buildScene(matrix, deferredStyle);
      return { scene: sc, matrixSize: size, error: null };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Encoding error";
      return { scene: null, matrixSize: 21, error: msg };
    }
  }, [effectivePayload, deferredStyle]);

  const saveCurrentQr = useCallback(
    (explicitSave = true, customName?: string): SavedQrItem | null => {
      const immediateResult = buildPayload(
        currentType,
        formData[currentType] as never
      );
      if (!immediateResult.payload) {
        return null;
      }

      const savedItem = saveQrCode({
        id: activeId,
        name: customName,
        type: currentType,
        data: formData[currentType],
        payload: immediateResult.payload,
        style,
        saved: explicitSave,
      });
      setActiveId(savedItem.id);
      return savedItem;
    },
    [activeId, currentType, formData, style]
  );

  return {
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
    isSamplePayload: isEmpty,
    scene,
    matrixSize,
    error,
    fillSampleData,
    saveCurrentQr,
    activeId,
  };
}
