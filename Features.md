# GenerateAQRCode — Features

GenerateAQRCode is a 100% client-side, privacy-first QR code generator built with Next.js static export. Every QR code is static—encoded directly in your browser with no sign-up, no watermarks, no scan caps, and no server uploads.

---

## 1. Privacy, Permanence & Offline Support
- **100% Client-Side Encoding**: Links, Wi-Fi passwords, contact cards, and uploaded logos never leave your device.
- **Static & Permanent**: Data is stored directly inside the QR pattern with no redirect middleman, so codes never expire or hit trial paywalls.
- **Zero Tracking**: No accounts, no cookies, and no analytics scripts.
- **Offline-Ready PWA**: Precached via a generated service worker (`sw.js`) so you can create and export QR codes even without an internet connection.

---

## 2. Nine Dedicated QR Code Formats
Each format includes dedicated fields, validation, and its own solid Light/Dark theme palette:
- **Website Link (`url`)**: Automatic `https://` handling plus an optional **tracking parameter cleaner** (strips `utm_*`, click IDs, etc.) for simpler, faster-scanning codes.
- **Plain Text (`text`)**: UTF-8 offline messages, notes, or serial codes.
- **Wi-Fi Network (`wifi`)**: Supports WPA/WPA2/WPA3, WEP, and Open networks, plus hidden SSIDs.
- **Contact Card (`vcard`)**: Standard vCard 3.0 with name, phone, email, company, role, website, and address.
- **WhatsApp (`whatsapp`)**: Direct `wa.me` chat links with optional pre-filled greeting messages.
- **Email (`email`)**: `mailto:` links with recipient, subject, and body pre-filled.
- **Phone Call (`phone`)**: Direct `tel:` dialing links.
- **SMS (`sms`)**: `SMSTO:` links with recipient and starting message.
- **Calendar Event (`event`)**: Universal iCalendar (`VEVENT`) invites supporting start/end times, all-day events, location, and description.

---

## 3. Unified 3-Way Editor (`Quick Create` · `Style & Logo` · `Print Studio`)
- **Seamless Mode Switching**: Switch between `Quick Create`, `Style & Logo`, and `Print Studio` inside a single stationary layout with zero layout shift.
- **1-Click Starter Looks**: Apply curated combinations (`Clean`, `Café Menu`, `Modern Tech`, `Botanical`, `Dark Badge`) in one tap.
- **Pattern & Corner Eye Shapes**:
  - **5 Module Shapes**: `Square`, `Rounded`, `Dots`, `Diamond`, and `Leaf`.
  - **4 Corner Eye Shapes**: `Square`, `Rounded`, `Circle`, and `Leaf`.
- **Flexible Color Controls**:
  - Separate **Dots & pattern** and **Corner eyes** color pickers (with a `"Corner eyes match dot color"` toggle).
  - Curated high-contrast foreground and background swatches, color pair presets, and **Transparent background** support.
- **Center Logo Support**:
  - Upload local PNG, JPG, SVG, or WebP logos (up to 2 MB) with automatic boost to **Maximum (H)** error correction.
  - Choose `Square`, `Rounded`, or `Circle` logo framing.
  - Adjustable **Logo Spacing** (`Compact`, `Balanced`, `Generous`) with symmetric vertical and horizontal clearance.
  - Optional **solid backing plate** behind the logo for crisp contrast.
- **4-Sided Custom Frames**:
  - Independent text banners on `Top`, `Bottom`, `Left`, and `Right` sides with quick presets (`SCAN ME`, `SCAN FOR MENU`, `CONNECT TO WI-FI`, `SAVE CONTACT`).
  - Custom band & text colors, `"Match QR color"` shortcut, `Sans`/`Mono` font toggle, banner text scale slider, and **Rounded outer corners** toggle.
- **Remember Style**: Optional browser-local persistence for your preferred colors, shapes, and frame settings.

---

## 4. Real-Time Scannability & Print Health
- **In-Browser Scan Verification**: Live verification using `BarcodeDetector` / `jsQR` to confirm your code decodes cleanly before downloading.
- **Scan Health Telemetry**: Real-time WCAG contrast ratio check (for both pattern dots and custom corner eyes), inverted-color detection, quiet zone check, minimum recommended print size (`cm`), and recommended scanning distance.

---

## 5. Print-Ready & Screen Exports
- **Unified Export Builder**: Select `PNG Image`, `SVG Vector`, `Print PDF`, or `WebP`, configure format-specific options, and download with one clear action—or copy straight to clipboard.
- **Vector `SVG` & `PDF`**: Infinitely scalable vector paths for Figma, Illustrator, Canva, and commercial print.
- **Print-Shop `PDF` & High-DPI `PNG`**:
  - Physical width presets (`2 cm Card`, `3 cm Tag`, `5 cm Flyer`, `10 cm Poster`) or custom `cm` sizing.
  - Optional hairline **printer crop marks** on PDF exports.
  - **300 / 600 DPI PNG** exports with embedded `pHYs` physical dimension headers.

---

## 6. Saved History, Guides & Themes
- **Saved on This Device (`/saved`)**: Auto-recorded and explicitly bookmarked QR codes stored in `localStorage` with rename, bookmark, and one-click reload into the editor.
- **Light & Dark Mode**: Warm paper Light theme and espresso Dark theme with per-format solid color tokens.
- **Dedicated Tool Pages & Guides**: 14 dedicated `/[slug]` generator routes and plain-English QR & print guides (`/guides`).
