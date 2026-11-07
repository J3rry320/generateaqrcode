/**
 * Payload builders: turn form data into the exact string encoded in the QR code.
 * Pure functions, no DOM, fully unit-tested (see payloads.test.ts).
 */
import type { QrType } from "@/content/types";

export interface UrlData { url: string }
export interface TextData { text: string }
export interface EmailData { to: string; subject: string; body: string }
export interface PhoneData { phone: string }
export interface SmsData { phone: string; message: string }
export type WifiSecurity = "WPA" | "WEP" | "nopass";
export interface WifiData { ssid: string; password: string; security: WifiSecurity; hidden: boolean }
export interface VCardData {
  firstName: string;
  lastName: string;
  org: string;
  title: string;
  phoneMobile: string;
  phoneWork: string;
  email: string;
  website: string;
  street: string;
  city: string;
  region: string;
  postcode: string;
  country: string;
  note: string;
}
export interface WhatsAppData { phone: string; message: string }
export interface EventData {
  title: string;
  location: string;
  /** `YYYY-MM-DDTHH:mm` (datetime-local) or `YYYY-MM-DD` when allDay. */
  start: string;
  end: string;
  allDay: boolean;
  description: string;
}

export interface PayloadDataMap {
  url: UrlData;
  text: TextData;
  email: EmailData;
  phone: PhoneData;
  sms: SmsData;
  wifi: WifiData;
  vcard: VCardData;
  whatsapp: WhatsAppData;
  event: EventData;
}

export type AllPayloadData = { [K in QrType]: PayloadDataMap[K] };

export const EMPTY_DATA: AllPayloadData = {
  url: { url: "" },
  text: { text: "" },
  email: { to: "", subject: "", body: "" },
  phone: { phone: "" },
  sms: { phone: "", message: "" },
  wifi: { ssid: "", password: "", security: "WPA", hidden: false },
  vcard: {
    firstName: "", lastName: "", org: "", title: "", phoneMobile: "", phoneWork: "",
    email: "", website: "", street: "", city: "", region: "", postcode: "", country: "", note: "",
  },
  whatsapp: { phone: "", message: "" },
  event: { title: "", location: "", start: "", end: "", allDay: false, description: "" },
};

export interface PayloadResult {
  /** `null` until required fields are filled. */
  payload: string | null;
  /** Field-level problems that block generation. */
  errors: Partial<Record<string, string>>;
  /** Non-blocking advice. */
  warnings: string[];
}

const ok = (payload: string, warnings: string[] = []): PayloadResult => ({ payload, errors: {}, warnings });
const empty = (): PayloadResult => ({ payload: null, errors: {}, warnings: [] });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Keep a leading + and digits only. */
export function normalizePhone(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  const plus = trimmed.startsWith("+") ? "+" : "";
  return plus + trimmed.replace(/\D/g, "");
}

/* ------------------------------------------------------------------ URL */
export function buildUrl({ url }: UrlData): PayloadResult {
  const raw = (url || "").trim();
  if (!raw) return empty();
  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw);
  const candidate = hasScheme ? raw : `https://${raw}`;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { payload: null, errors: { url: "That doesn't look like a web address. Try something like example.com" }, warnings: [] };
  }
  if ((parsed.protocol === "http:" || parsed.protocol === "https:") && !parsed.hostname.includes(".") && parsed.hostname !== "localhost") {
    return { payload: null, errors: { url: "Add the full domain, e.g. example.com" }, warnings: [] };
  }
  const warnings: string[] = [];
  if (parsed.protocol === "http:") warnings.push("This link uses http://, not https://. Some phones show a 'not secure' warning.");
  // Keep the user's text when it already had a scheme (avoid surprising normalisation).
  return ok(hasScheme ? raw : candidate, warnings);
}

/* ----------------------------------------------------------------- Text */
export function buildText({ text }: TextData): PayloadResult {
  const val = text || "";
  return val.length ? ok(val) : empty();
}

/* ---------------------------------------------------------------- Email */
export function buildEmail({ to, subject, body }: EmailData): PayloadResult {
  const addr = (to || "").trim();
  if (!addr) return empty();
  if (!EMAIL_RE.test(addr)) return { payload: null, errors: { to: "Enter a valid email address, like name@example.com" }, warnings: [] };
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return ok(`mailto:${addr}${params.length ? `?${params.join("&")}` : ""}`);
}

/* ---------------------------------------------------------------- Phone */
function phoneWarnings(n: string): string[] {
  return n.startsWith("+") ? [] : ["Tip: add the country code (e.g. +91) so the number works from anywhere."];
}

export function buildPhone({ phone }: PhoneData): PayloadResult {
  const n = normalizePhone(phone);
  if (!n.replace("+", "")) return empty();
  if (n.replace("+", "").length < 3) return { payload: null, errors: { phone: "That number looks too short." }, warnings: [] };
  return ok(`tel:${n}`, phoneWarnings(n));
}

/* ------------------------------------------------------------------ SMS */
export function buildSms({ phone, message }: SmsData): PayloadResult {
  const n = normalizePhone(phone);
  if (!n.replace("+", "")) return empty();
  if (n.replace("+", "").length < 3) return { payload: null, errors: { phone: "That number looks too short." }, warnings: [] };
  return ok(`SMSTO:${n}:${message || ""}`, phoneWarnings(n));
}

/* ---------------------------------------------------------------- Wi-Fi */
/** Escape special characters per the de-facto ZXing Wi-Fi spec. */
export const escapeWifi = (s: string) => (s || "").replace(/([\\;,:"])/g, "\\$1");

export function buildWifi({ ssid, password, security, hidden }: WifiData): PayloadResult {
  if (!ssid) return empty();
  if (security !== "nopass" && !password) {
    return { payload: null, errors: { password: "Enter the Wi-Fi password, or choose 'No password'." }, warnings: [] };
  }
  const warnings: string[] = [];
  if (security === "WEP") warnings.push("WEP is outdated and insecure. Switch your router to WPA2/WPA3 if you can.");
  if (security === "WPA" && password.length < 8) warnings.push("WPA passwords are at least 8 characters. Double-check it.");
  const parts = [`T:${security}`, `S:${escapeWifi(ssid)}`];
  if (security !== "nopass") parts.push(`P:${escapeWifi(password)}`);
  if (hidden) parts.push("H:true");
  return ok(`WIFI:${parts.join(";")};;`, warnings);
}

/* ---------------------------------------------------------------- vCard */
/** Escape a vCard 3.0 / iCalendar TEXT value. */
export const escapeText = (s: string) =>
  (s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export function buildVCard(d: VCardData): PayloadResult {
  const first = (d.firstName || "").trim();
  const last = (d.lastName || "").trim();
  const org = (d.org || "").trim();
  if (!first && !last && !org) return empty();
  const errors: Record<string, string> = {};
  if (d.email && !EMAIL_RE.test(d.email.trim())) errors.email = "Enter a valid email address.";
  if (Object.keys(errors).length) return { payload: null, errors, warnings: [] };

  const fn = [first, last].filter(Boolean).join(" ") || org;
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${escapeText(last)};${escapeText(first)};;;`, `FN:${escapeText(fn)}`];
  if (org) lines.push(`ORG:${escapeText(org)}`);
  if (d.title?.trim()) lines.push(`TITLE:${escapeText(d.title.trim())}`);
  if (normalizePhone(d.phoneMobile)) lines.push(`TEL;TYPE=CELL:${normalizePhone(d.phoneMobile)}`);
  if (normalizePhone(d.phoneWork)) lines.push(`TEL;TYPE=WORK,VOICE:${normalizePhone(d.phoneWork)}`);
  if (d.email?.trim()) lines.push(`EMAIL;TYPE=INTERNET:${d.email.trim()}`);
  if (d.website?.trim()) {
    const site = d.website.trim();
    lines.push(`URL:${/^[a-z][a-z0-9+.-]*:/i.test(site) ? site : `https://${site}`}`);
  }
  const adr = [d.street, d.city, d.region, d.postcode, d.country].map((s) => escapeText((s || "").trim()));
  if (adr.some(Boolean)) lines.push(`ADR;TYPE=WORK:;;${adr.join(";")}`);
  if (d.note?.trim()) lines.push(`NOTE:${escapeText(d.note.trim())}`);
  lines.push("END:VCARD");
  return ok(lines.join("\r\n"));
}

/* ------------------------------------------------------------- WhatsApp */
export function buildWhatsApp({ phone, message }: WhatsAppData): PayloadResult {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return empty();
  const warnings: string[] = [];
  if (digits.startsWith("0")) warnings.push("Remove the leading 0 and start with the country code (e.g. 91 for India).");
  else if (digits.length <= 10) warnings.push("Include the country code (e.g. 91 98765 43210), or WhatsApp may open the wrong number.");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return ok(`https://wa.me/${digits.replace(/^0+/, "")}${text}`, warnings);
}

/* ---------------------------------------------------------------- Event */
const pad = (n: number) => String(n).padStart(2, "0");

/** Local `YYYY-MM-DDTHH:mm` → UTC `YYYYMMDDTHHMMSSZ`. */
export function toIcsUtc(local: string): string | null {
  const d = new Date(local);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

/** `YYYY-MM-DD` (+ optional day offset) → `YYYYMMDD`. */
export function toIcsDate(date: string, addDays = 0): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + addDays));
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
}

export function buildEvent(d: EventData): PayloadResult {
  if (!d.title.trim() || !d.start) return empty();
  const lines = ["BEGIN:VEVENT", `SUMMARY:${escapeText(d.title.trim())}`];
  if (d.allDay) {
    const s = toIcsDate(d.start);
    if (!s) return { payload: null, errors: { start: "Pick a valid date." }, warnings: [] };
    // DTEND is exclusive for all-day events.
    const e = toIcsDate(d.end || d.start, 1);
    if (d.end && d.end.slice(0, 10) < d.start.slice(0, 10)) return { payload: null, errors: { end: "The end date is before the start date." }, warnings: [] };
    lines.push(`DTSTART;VALUE=DATE:${s}`, `DTEND;VALUE=DATE:${e}`);
  } else {
    const s = toIcsUtc(d.start);
    if (!s) return { payload: null, errors: { start: "Pick a valid start time." }, warnings: [] };
    lines.push(`DTSTART:${s}`);
    if (d.end) {
      const e = toIcsUtc(d.end);
      if (!e) return { payload: null, errors: { end: "Pick a valid end time." }, warnings: [] };
      if (new Date(d.end) <= new Date(d.start)) return { payload: null, errors: { end: "The end time must be after the start time." }, warnings: [] };
      lines.push(`DTEND:${e}`);
    }
  }
  if (d.location.trim()) lines.push(`LOCATION:${escapeText(d.location.trim())}`);
  if (d.description.trim()) lines.push(`DESCRIPTION:${escapeText(d.description.trim())}`);
  lines.push("END:VEVENT");
  return ok(lines.join("\r\n"));
}

/* ------------------------------------------------------------- dispatch */
const BUILDERS: { [K in QrType]: (d: PayloadDataMap[K]) => PayloadResult } = {
  url: buildUrl,
  text: buildText,
  email: buildEmail,
  phone: buildPhone,
  sms: buildSms,
  wifi: buildWifi,
  vcard: buildVCard,
  whatsapp: buildWhatsApp,
  event: buildEvent,
};

export function buildPayload<K extends QrType>(type: K, data: PayloadDataMap[K]): PayloadResult {
  return BUILDERS[type](data);
}
