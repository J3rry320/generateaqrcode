import type { Faq, ContentSection } from "../types";

export const homeSections: ContentSection[] = [
  {
    heading: "Static vs dynamic: why our codes never expire",
    body: [
      "Many QR code websites make **dynamic** codes. The code holds a short link to their server, and their server forwards each scan to your real address. That lets them count scans, but it also means your printed code only works while their server, and often your paid plan, keeps running. When the plan ends, the code can stop working.",
      "Every code made here is **static**. Your link, Wi-Fi details or contact card is written straight into the pattern itself. There is no middleman, so there is nothing to switch off. A static code never expires, has no scan limit and works for as long as the thing it points to exists.",
      "The honest trade-off: a static code can't be edited after you print it, and it can't give you scan statistics. If your link might change, point the code at a page on your own website that you can update. Read more in our guide to [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes).",
    ],
  },
  {
    heading: "Designed for print and screens",
    body: [
      "A QR code that looks fine on your screen can fail on a printed card. So the generator checks your design as you go. It warns you about weak contrast, a missing quiet zone (the blank border around the code), a logo that is too large, or a code too dense for the size you plan to print.",
      "Before you download, a **Verified scannable** check reads the code in your browser, the same way a phone would. For the web, download PNG or WebP. For print, choose SVG or a vector PDF, or set an exact physical size in centimetres or inches and export a 300 or 600 DPI PNG. The PDF can include crop marks for your printer. See our [print size guide](/guides/qr-code-size-for-print) for recommended sizes.",
    ],
  },
  {
    heading: "Built by CodeMediaLabs, for everyone",
    body: [
      "GenerateAQRCode.online is made by [CodeMediaLabs](https://codemedialabs.in), a small digital agency. We built it for the betterment of users: a simple thing done simply, without ads or paywalls.",
      "Everything happens in your browser. Nothing you type is uploaded, there are no analytics scripts and no cookies. If you choose, your style preferences can be saved in your own browser, but never the content of your codes. After your first visit the site works offline, and you can install it like an app.",
      "The full source code is public and MIT licensed on [GitHub](https://github.com/J3rry320/generateaqrcode), so anyone can check exactly how it works. Questions or ideas? Write to us at hello@codemedialabs.in.",
    ],
  },
];

export const homeFaqs: Faq[] = [
  {
    q: "Is this QR code generator really free?",
    a: "Yes. Every QR type, every design option and every download format is free. There is no sign-up, no watermark, no trial period and no premium tier. We don't show ads either. The site is a public service from [CodeMediaLabs](https://codemedialabs.in).",
  },
  {
    q: "Do the QR codes expire?",
    a: "No. Every code made here is static, which means your data is stored inside the pattern itself, not on a server. Nobody can switch it off and there is no scan limit. A code only stops being useful if what it points to changes, for example a website that goes offline or a Wi-Fi password you later change. Learn more in [Do QR codes expire?](/guides/do-qr-codes-expire)",
  },
  {
    q: "Is my data uploaded anywhere?",
    a: "No. The QR code is created by your own browser. Your links, passwords, contact details and logos never leave your device. We use no analytics scripts and no cookies. Read the details on our [privacy page](/privacy) and [how it works](/how-it-works).",
  },
  {
    q: "Can I use the QR codes for business or commercial use?",
    a: "Yes. You can use the codes on products, packaging, menus, business cards, ads and anything else, free of charge. No attribution is required.",
  },
  {
    q: "Can I add my logo to a QR code?",
    a: "Yes. Upload a PNG, JPG, SVG or WebP logo and adjust its size. The logo stays in your browser. When you add one, damage resistance switches to Maximum so the code still scans with part of it covered. See [QR code with logo](/qr-code-with-logo).",
  },
  {
    q: "What is the best format for printing a QR code?",
    a: "Use **SVG** or **PDF**. Both are vector formats, so they stay perfectly sharp at any size. If your printer needs an image file, use the print-ready export to make a 300 or 600 DPI PNG at the exact size you need. Our [print-ready QR code generator](/print-qr-code-generator) walks you through it.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. After your first visit the site is saved by your browser, so you can make QR codes without an internet connection. You can also install it as an app on your phone or computer from your browser's menu.",
  },
  {
    q: "Who made GenerateAQRCode.online?",
    a: "It was built by [CodeMediaLabs](https://codemedialabs.in), a digital agency, as a free tool for everyone. The source code is open and MIT licensed on [GitHub](https://github.com/J3rry320/generateaqrcode). You can reach us at hello@codemedialabs.in.",
  },
];
