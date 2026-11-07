import { describe, it, expect } from "vitest";
import { buildPayload, type AllPayloadData } from "../payloads";
import { encodeQr } from "../encode";
import { buildScene } from "../scene";
import { renderSvg } from "../render-svg";
import { DEFAULT_STYLE, type QrType } from "../types";

const ALL_TYPES: QrType[] = [
  "url",
  "text",
  "email",
  "phone",
  "sms",
  "wifi",
  "vcard",
  "whatsapp",
  "event",
];

const SAMPLE_DATA: AllPayloadData = {
  url: { url: "https://codemedialabs.in" },
  text: { text: "Meeting notes and secret key 987654" },
  email: { to: "hello@codemedialabs.in", subject: "Inquiry", body: "Hello" },
  phone: { phone: "+919876543210" },
  sms: { phone: "+919876543210", message: "Hi there" },
  wifi: { ssid: "CodeMediaLabs_5G", password: "SecurePassword123!", security: "WPA", hidden: false },
  vcard: {
    firstName: "Jerry",
    lastName: "Joseph",
    org: "CodeMediaLabs",
    title: "Lead Architect",
    phoneMobile: "+919876543210",
    phoneWork: "",
    email: "jerry@codemedialabs.in",
    website: "codemedialabs.in",
    street: "",
    city: "Bengaluru",
    region: "",
    postcode: "",
    country: "India",
    note: "",
  },
  whatsapp: { phone: "919876543210", message: "Hello! I am interested in your services." },
  event: {
    title: "Global Tech Summit 2026",
    location: "Online",
    start: "2026-12-01T10:00",
    end: "2026-12-01T12:00",
    allDay: false,
    description: "Keynote presentation",
  },
};

describe("Full 9-Type QR Code Generation Matrix", () => {
  for (const type of ALL_TYPES) {
    it(`correctly encodes and builds vector scene for type: ${type}`, () => {
      const data = SAMPLE_DATA[type];
      const { payload, errors } = buildPayload(type, data);

      expect(errors).toEqual({});
      expect(payload).toBeTruthy();

      const { matrix, size } = encodeQr(payload!, "M");
      expect(size).toBeGreaterThanOrEqual(21);
      expect(matrix.length).toBe(size);

      const scene = buildScene(matrix, {
        ...DEFAULT_STYLE,
        moduleShape: "rounded",
        eyeShape: "rounded",
        frame: {
          ...DEFAULT_STYLE.frame,
          bottom: "SCAN ME",
        },
      });

      expect(scene.modulesPath).toBeTruthy();
      expect(scene.eyesPath).toBeTruthy();
      expect(scene.frameBands.length).toBe(1);

      const svg = renderSvg(scene, { pixelSize: 1024 });
      expect(svg).toContain("<svg");
      expect(svg).toContain("</svg>");
      expect(svg).toContain("SCAN ME");
    });
  }
});
