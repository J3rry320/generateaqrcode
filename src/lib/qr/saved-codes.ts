import type { QrType } from "@/content/types";
import type { QrStyle } from "./types";
import {
  EMPTY_DATA,
  buildPayload,
  type AllPayloadData,
  type PayloadDataMap,
} from "./payloads";

export const STORAGE_KEY_SAVED_CODES = "gaqr_saved_codes_v1";
export const STORAGE_KEY_DRAFT_STATE = "gaqr_draft_state_v1";
export const SAVED_CODES_EVENT = "gaqr-saved-codes-updated";

const MAX_SAVED_ITEMS = 50;

export interface SavedQrItem<K extends QrType = QrType> {
  id: string;
  name: string;
  type: K;
  data: PayloadDataMap[K];
  payload: string;
  style: QrStyle;
  createdAt: number;
  updatedAt: number;
  /** True if explicitly saved by user; false if auto-recorded on download/copy. */
  saved: boolean;
}

export interface DraftQrState {
  type: QrType;
  formData: AllPayloadData;
  style?: QrStyle;
  activeId?: string;
}

/** Default sample data per type so the preview always renders a live QR code out of the box. */
export const SAMPLE_DATA: AllPayloadData = {
  url: { url: "https://generateaqrcode.online" },
  text: { text: "Scan to view plain text offline." },
  email: {
    to: "hello@example.com",
    subject: "Quick Inquiry",
    body: "Hi, I scanned your QR code.",
  },
  phone: { phone: "+15551234567" },
  sms: { phone: "+15551234567", message: "Hi! I scanned your QR code." },
  wifi: {
    ssid: "GuestWiFi",
    password: "password123",
    security: "WPA",
    hidden: false,
  },
  vcard: {
    firstName: "Alex",
    lastName: "Morgan",
    org: "Acme Studio",
    title: "Product Designer",
    phoneMobile: "+15551234567",
    phoneWork: "",
    email: "alex@example.com",
    website: "https://example.com",
    street: "",
    city: "",
    region: "",
    postcode: "",
    country: "",
    note: "",
  },
  whatsapp: {
    phone: "15551234567",
    message: "Hi! I scanned your QR code.",
  },
  event: {
    title: "Product Launch",
    location: "Main Hall",
    start: "2026-12-01T10:00",
    end: "2026-12-01T11:00",
    allDay: false,
    description: "Annual product showcase",
  },
};

export function getSamplePayload(type: QrType): string {
  const res = buildPayload(type, SAMPLE_DATA[type] as never);
  return res.payload || "https://generateaqrcode.online";
}

export function deriveQrName<K extends QrType>(
  type: K,
  data: PayloadDataMap[K],
  payload: string
): string {
  switch (type) {
    case "url": {
      const raw = (data as PayloadDataMap["url"]).url?.trim() || payload;
      try {
        const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
        const p = u.pathname !== "/" ? u.pathname : "";
        return `${u.hostname}${p}`.slice(0, 42);
      } catch {
        return raw.slice(0, 42) || "Website Link";
      }
    }
    case "text": {
      const t = (data as PayloadDataMap["text"]).text?.trim() || payload;
      return t.length > 36 ? `${t.slice(0, 36)}…` : t || "Plain Text";
    }
    case "wifi": {
      const ssid = (data as PayloadDataMap["wifi"]).ssid?.trim();
      return ssid ? `Wi-Fi: ${ssid}` : "Wi-Fi Network";
    }
    case "vcard": {
      const v = data as PayloadDataMap["vcard"];
      const full = [v.firstName, v.lastName].filter(Boolean).join(" ").trim();
      return full || v.org?.trim() || "Contact Card";
    }
    case "whatsapp": {
      const w = data as PayloadDataMap["whatsapp"];
      return w.phone ? `WhatsApp: ${w.phone}` : "WhatsApp Chat";
    }
    case "email": {
      const e = data as PayloadDataMap["email"];
      return e.to ? `Email: ${e.to}` : "Email";
    }
    case "phone": {
      const p = data as PayloadDataMap["phone"];
      return p.phone ? `Call: ${p.phone}` : "Phone Call";
    }
    case "sms": {
      const s = data as PayloadDataMap["sms"];
      return s.phone ? `SMS: ${s.phone}` : "SMS Message";
    }
    case "event": {
      const ev = data as PayloadDataMap["event"];
      return ev.title ? `Event: ${ev.title}` : "Calendar Event";
    }
    default:
      return payload.slice(0, 36) || "QR Code";
  }
}

function notifySavedCodesChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(SAVED_CODES_EVENT));
  }
}

export function getSavedQrCodes(): SavedQrItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SAVED_CODES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedQrItem =>
        item &&
        typeof item.id === "string" &&
        typeof item.type === "string" &&
        typeof item.payload === "string" &&
        typeof item.style === "object"
    );
  } catch {
    return [];
  }
}

function writeSavedQrCodes(items: SavedQrItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_SAVED_CODES, JSON.stringify(items));
    notifySavedCodesChanged();
  } catch {
    // Ignore storage quota errors
  }
}

export interface SaveQrInput<K extends QrType = QrType> {
  id?: string;
  name?: string;
  type: K;
  data: PayloadDataMap[K];
  payload: string;
  style: QrStyle;
  saved?: boolean;
}

export function saveQrCode<K extends QrType>(input: SaveQrInput<K>): SavedQrItem<K> {
  const existing = getSavedQrCodes();
  const now = Date.now();
  const name =
    input.name?.trim() || deriveQrName(input.type, input.data, input.payload);

  // Check if matching ID or identical payload + type already exists
  const matchIdx = existing.findIndex(
    (item) =>
      (input.id && item.id === input.id) ||
      (item.type === input.type && item.payload === input.payload)
  );

  if (matchIdx !== -1) {
    const prev = existing[matchIdx];
    const updated: SavedQrItem<K> = {
      ...(prev as SavedQrItem<K>),
      name: input.name?.trim() ? input.name.trim() : prev.name || name,
      type: input.type,
      data: input.data,
      payload: input.payload,
      style: input.style,
      updatedAt: now,
      saved: input.saved !== undefined ? input.saved || prev.saved : prev.saved,
    };
    const next = [
      updated,
      ...existing.slice(0, matchIdx),
      ...existing.slice(matchIdx + 1),
    ].slice(0, MAX_SAVED_ITEMS);
    writeSavedQrCodes(next);
    return updated;
  }

  const newItem: SavedQrItem<K> = {
    id:
      input.id ||
      `qr_${now.toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    type: input.type,
    data: input.data,
    payload: input.payload,
    style: input.style,
    createdAt: now,
    updatedAt: now,
    saved: input.saved ?? true,
  };

  const next = [newItem, ...existing].slice(0, MAX_SAVED_ITEMS);
  writeSavedQrCodes(next);
  return newItem;
}

export function deleteSavedQrCode(id: string): SavedQrItem[] {
  const next = getSavedQrCodes().filter((item) => item.id !== id);
  writeSavedQrCodes(next);
  return next;
}

export function renameSavedQrCode(id: string, newName: string): SavedQrItem[] {
  const trimmed = newName.trim();
  if (!trimmed) return getSavedQrCodes();
  const next = getSavedQrCodes().map((item) =>
    item.id === id ? { ...item, name: trimmed, updatedAt: Date.now() } : item
  );
  writeSavedQrCodes(next);
  return next;
}

export function toggleBookmarkQrCode(id: string): SavedQrItem[] {
  const next = getSavedQrCodes().map((item) =>
    item.id === id ? { ...item, saved: !item.saved, updatedAt: Date.now() } : item
  );
  writeSavedQrCodes(next);
  return next;
}

export function clearSavedQrCodes(): void {
  writeSavedQrCodes([]);
}

/* ------------------------------------------------------------------ Draft state handoff */

export function saveDraftState(draft: DraftQrState): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY_DRAFT_STATE, JSON.stringify(draft));
  } catch {
    // Ignore
  }
}

export function loadDraftState(): DraftQrState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_DRAFT_STATE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.type !== "string" || !parsed.formData) {
      return null;
    }
    return {
      type: parsed.type as QrType,
      formData: {
        ...EMPTY_DATA,
        ...parsed.formData,
      },
      style: parsed.style,
      activeId: parsed.activeId,
    };
  } catch {
    return null;
  }
}

export function loadSavedItemIntoDraft(item: SavedQrItem): void {
  const currentDraft = loadDraftState();
  const baseFormData = currentDraft?.formData || EMPTY_DATA;
  saveDraftState({
    type: item.type,
    formData: {
      ...baseFormData,
      [item.type]: item.data,
    },
    style: item.style,
    activeId: item.id,
  });
}
