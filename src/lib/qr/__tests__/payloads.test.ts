import { describe, it, expect } from "vitest";
import {
  buildUrl,
  buildText,
  buildEmail,
  buildPhone,
  buildSms,
  buildWifi,
  buildVCard,
  buildWhatsApp,
  buildEvent,
  normalizePhone,
  escapeWifi,
  escapeText,
} from "../payloads";

describe("QR Payload Builders", () => {
  it("normalizes phone numbers", () => {
    expect(normalizePhone("+91 98765-43210")).toBe("+919876543210");
    expect(normalizePhone("(123) 456-7890")).toBe("1234567890");
  });

  it("escapes Wi-Fi special characters", () => {
    expect(escapeWifi('My "Special" ;Network, Home\\Office:1')).toBe(
      'My \\"Special\\" \\;Network\\, Home\\\\Office\\:1'
    );
  });

  it("escapes vCard text", () => {
    expect(escapeText("Line 1\nLine 2; Semi, Comma\\Backslash")).toBe(
      "Line 1\\nLine 2\\; Semi\\, Comma\\\\Backslash"
    );
  });

  it("builds valid URL payloads", () => {
    expect(buildUrl({ url: "example.com" }).payload).toBe("https://example.com");
    expect(buildUrl({ url: "http://insecure.org" }).payload).toBe("http://insecure.org");
    expect(buildUrl({ url: "https://my-site.in/path?q=1" }).payload).toBe(
      "https://my-site.in/path?q=1"
    );
    expect(buildUrl({ url: "" }).payload).toBeNull();
  });

  it("builds plain text payloads", () => {
    expect(buildText({ text: "Hello World 123" }).payload).toBe("Hello World 123");
    expect(buildText({ text: "" }).payload).toBeNull();
  });

  it("builds mailto email payloads", () => {
    const res = buildEmail({
      to: "support@example.com",
      subject: "Hello World",
      body: "Need help please",
    });
    expect(res.payload).toBe(
      "mailto:support@example.com?subject=Hello%20World&body=Need%20help%20please"
    );
  });

  it("builds tel: phone payloads", () => {
    expect(buildPhone({ phone: "+91 98765 43210" }).payload).toBe("tel:+919876543210");
  });

  it("builds SMSTO: sms payloads", () => {
    expect(buildSms({ phone: "+91 98765 43210", message: "Hi" }).payload).toBe(
      "SMSTO:+919876543210:Hi"
    );
  });

  it("builds WIFI: payloads", () => {
    const res = buildWifi({
      ssid: "HomeOffice",
      password: "secret;password",
      security: "WPA",
      hidden: false,
    });
    expect(res.payload).toBe("WIFI:T:WPA;S:HomeOffice;P:secret\\;password;;");

    const openRes = buildWifi({
      ssid: "GuestNetwork",
      password: "",
      security: "nopass",
      hidden: true,
    });
    expect(openRes.payload).toBe("WIFI:T:nopass;S:GuestNetwork;H:true;;");
  });

  it("builds vCard 3.0 payloads", () => {
    const res = buildVCard({
      firstName: "Jane",
      lastName: "Doe",
      org: "Acme Corp",
      title: "CTO",
      phoneMobile: "+1234567890",
      phoneWork: "+1987654321",
      email: "jane@acme.com",
      website: "acme.com",
      street: "123 Main St",
      city: "Bangalore",
      region: "KA",
      postcode: "560001",
      country: "India",
      note: "Meeting from conf",
    });
    expect(res.payload).toContain("BEGIN:VCARD\r\nVERSION:3.0");
    expect(res.payload).toContain("N:Doe;Jane;;;");
    expect(res.payload).toContain("FN:Jane Doe");
    expect(res.payload).toContain("ORG:Acme Corp");
    expect(res.payload).toContain("EMAIL;TYPE=INTERNET:jane@acme.com");
    expect(res.payload).toContain("URL:https://acme.com");
    expect(res.payload).toContain("END:VCARD");
  });

  it("builds WhatsApp links", () => {
    const res = buildWhatsApp({
      phone: "+91 98765 43210",
      message: "Hello there!",
    });
    expect(res.payload).toBe("https://wa.me/919876543210?text=Hello%20there!");
  });

  it("builds iCalendar VEVENT payloads", () => {
    const res = buildEvent({
      title: "Product Launch",
      location: "HQ Hall A",
      start: "2026-11-15T10:00",
      end: "2026-11-15T12:00",
      allDay: false,
      description: "Annual keynote",
    });
    expect(res.payload).toContain("BEGIN:VEVENT");
    expect(res.payload).toContain("SUMMARY:Product Launch");
    expect(res.payload).toContain("LOCATION:HQ Hall A");
    expect(res.payload).toContain("DTSTART:");
    expect(res.payload).toContain("DTEND:");
    expect(res.payload).toContain("END:VEVENT");
  });
});
