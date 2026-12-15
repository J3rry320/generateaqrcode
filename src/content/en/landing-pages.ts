import type { LandingPage } from "../types";

export const landingPages: LandingPage[] = [
  // ───────────────────────────── Type pages ─────────────────────────────
  {
    slug: "url-qr-code-generator",
    kind: "type",
    type: "url",
    navLabel: "URL",
    cardBlurb: "Turn any website link into a QR code that never expires.",
    title: "Free URL QR Code Generator: No Sign-Up, No Expiration",
    description:
      "Create a free QR code for any website link without sign-up or expiration. Generated in your browser with zero tracking. Download SVG, PNG, WebP, or PDF.",
    h1: "URL QR code generator",
    lede: "Paste a link and get a permanent QR code that opens it on any phone. Free, without sign-up, and with no expiration, because the link is written straight into the code.",
    keywords: [
      "url qr code generator",
      "website qr code",
      "link to qr code",
      "qr code for website",
      "qr code generator without sign up",
      "qr code generator no expiration",
      "static qr code",
      "convert link to qr code",
    ],
    steps: [
      {
        name: "Paste your link",
        text: "Type or paste the full web address, for example https://example.com/menu. If you leave out https://, it is added for you.",
      },
      {
        name: "Style it (optional)",
        text: "Change colors, add a logo or a 'Scan me' frame, and pick square, rounded or dot modules. The preview updates as you go.",
      },
      {
        name: "Check and download",
        text: "Wait for the Verified scannable badge, then download SVG, PNG, WebP or PDF, or copy the image to your clipboard.",
      },
    ],
    sections: [
      {
        heading: "What happens when someone scans a URL QR code",
        body: [
          "A URL QR code simply stores your web address as text. When someone points their phone camera at it, the phone reads the address and shows a small preview, usually the website's domain. One tap opens the page in their browser. Modern iPhones and most Android phones do this from the built-in camera app, with no extra app needed.",
          "Because the code made here is **static**, the address you typed is the exact address the phone sees. There is no short link and no redirect server in the middle. That matters more than it sounds. Many QR websites quietly swap your link for one of their own, so every scan passes through their server first. If that service shuts down or your plan ends, your printed codes can stop working. Ours can't, because there is nothing in between to switch off.",
        ],
      },
      {
        heading: "Popular uses for a website QR code",
        body: [
          "Anywhere people would otherwise have to type a long address, a QR code saves them the effort. Some common examples:",
        ],
        list: [
          "**Restaurant and cafe menus** on table cards, so guests can open your online menu.",
          "**Business cards** linking to your portfolio, LinkedIn profile or booking page.",
          "**Product packaging** pointing to instructions, warranty registration or recipes.",
          "**Posters and flyers** for events, admissions, sales or Google review pages.",
          "**Shop windows** linking to your Instagram, website or Google Maps location.",
          "**Classrooms and presentations** sharing slides, forms or reading lists.",
        ],
      },
      {
        heading: "Tips for links that scan fast and last long",
        body: [
          "**Shorter links make simpler codes.** Every character adds data, and more data means more, smaller squares. A short address like https://yourshop.in/menu prints well even on a business card. A long address full of tracking parameters creates a dense code that needs to be printed larger. If you must use a long link, give it more space or see our [print size guide](/guides/qr-code-size-for-print).",
          "**Use a page you control.** A static code can't be edited after printing. The smart workaround is to point the code at a page on your own domain, such as yoursite.com/offer. Later you can change what that page shows, or redirect it yourself, without reprinting anything. Just remember to keep your domain renewed.",
          "**Always use https.** Phones may show a warning for plain http links, and people trust secure links more. Test the final code on at least one iPhone and one Android phone before a large print run.",
        ],
      },
      {
        heading: "Why a private, static generator is the right choice",
        body: [
          "Your link is turned into a QR code by your own browser. It is never uploaded, logged or stored. We don't run analytics scripts or set cookies, so we don't know what you made or who scans it. Read exactly how on our [how it works](/how-it-works) page.",
          "The flip side is that we can't give you scan statistics. If you need to count visits, use the analytics on your own website, or add a simple campaign tag (like ?src=poster) to the link. That keeps the data with you, not with a QR company. Learn more in [static vs dynamic QR codes](/guides/static-vs-dynamic-qr-codes).",
        ],
      },
    ],
    tips: [
      "Remove unnecessary tracking parameters from long links to get a cleaner, easier-to-scan code.",
      "Print the website address in small text under the code so people know where it leads.",
      "Add a short call to action like 'Scan for menu' using the [text frame](/qr-code-with-text).",
      "For print, download SVG or PDF so the code stays sharp at any size.",
      "Open the link yourself before printing to make sure it isn't a typo or a login-only page.",
    ],
    faqs: [
      {
        q: "Will my website QR code ever stop working?",
        a: "The code itself will not. It is static, so the address is stored inside the pattern and there is no service that can expire. It only stops being useful if the web page goes offline or your domain lapses. See [do QR codes expire?](/guides/do-qr-codes-expire)",
      },
      {
        q: "Can I change the link after printing the code?",
        a: "Not in the code itself, because the link is written directly into it. If you expect changes, point the code at a page on your own website and update that page instead.",
      },
      {
        q: "Do you see or store the links I enter?",
        a: "No. The code is generated in your browser and nothing is sent to us. There are no analytics or cookies. Our [privacy page](/privacy) explains it in plain words.",
      },
      {
        q: "Is there a limit on how many times it can be scanned?",
        a: "No. Scanning a static code never touches our servers, so there is no limit. It can be scanned by millions of people, forever.",
      },
      {
        q: "Can I track how many people scanned my code?",
        a: "Not through us, since we never see scans. You can add a tag such as ?utm_source=flyer to your link and check visits in your own website analytics.",
      },
      {
        q: "Do people need a special app to scan it?",
        a: "Usually not. The camera app on iPhones and most Android phones reads QR codes directly. Google Lens also works. Our guide on [how to scan a QR code](/guides/how-to-scan-a-qr-code) covers every device.",
      },
    ],
    relatedGuides: ["static-vs-dynamic-qr-codes", "do-qr-codes-expire", "qr-code-for-restaurant-menus"],
    updated: "2026-12-13",
  },
  {
    slug: "text-qr-code-generator",
    kind: "type",
    type: "text",
    navLabel: "Text",
    cardBlurb: "Encode a message, note or code as plain text. Readable offline.",
    title: "Text QR Code Generator: Turn Any Text Into a QR Code",
    description:
      "Turn plain text into a QR code for free. Notes, serial numbers or messages that phones read without internet. Made in your browser, never uploaded or stored.",
    h1: "Text QR code generator",
    lede: "Put a message, a note or a reference number inside a QR code. Phones can read plain text without an internet connection, and it never leaves your browser.",
    keywords: [
      "text qr code generator",
      "text to qr code",
      "plain text qr code",
      "qr code message",
      "offline qr code",
      "qr code for notes",
      "free text qr code",
    ],
    steps: [
      {
        name: "Type your text",
        text: "Enter the message, note or code you want to share. Line breaks and most languages and symbols are supported.",
      },
      {
        name: "Adjust the look",
        text: "Pick colors and a module shape. Longer text makes a denser code, so keep the default square modules for very long messages.",
      },
      {
        name: "Download or copy",
        text: "Download as SVG, PNG, WebP or PDF after the Verified scannable check, or copy the image straight to your clipboard.",
      },
    ],
    sections: [
      {
        heading: "How a text QR code works",
        body: [
          "A text QR code holds your words as they are. There is no website behind it. When someone scans it, their phone simply displays the text on screen, often with an option to copy or search it. Because the content lives inside the code, it can be read **with no internet connection at all**. That makes text codes useful in basements, warehouses, rural areas and anywhere signal is weak.",
          "Keep in mind that phones handle text differently. On an iPhone, the camera shows the text in a small banner and lets you copy or search it. On Android, the camera or Google Lens shows the text with copy and share options. If your text happens to look like a web address, phone number or email, the phone may offer to open it. If that's what you want, use the dedicated [URL](/url-qr-code-generator), [phone](/phone-qr-code-generator) or [email](/email-qr-code-generator) generators instead, which encode those actions properly.",
        ],
      },
      {
        heading: "Practical uses for plain text codes",
        body: ["Text codes are the quiet workhorses of QR. People use them for:"],
        list: [
          "**Labels and inventory**: serial numbers, batch codes, shelf locations or asset tags.",
          "**Instructions** on equipment, such as how to reset a machine or who to call.",
          "**Treasure hunts and classroom games** with clues revealed on scan.",
          "**Event badges** with a short bio or a seat number.",
          "**Greeting cards and gifts** with a hidden personal message.",
          "**Museum or garden displays** with a short description that works offline.",
        ],
      },
      {
        heading: "How much text can a QR code hold?",
        body: [
          "In theory a single QR code can hold a few thousand characters. In practice, long text makes a very dense code with tiny squares, which is hard to scan, especially when printed small. For comfortable scanning, aim for a few hundred characters or less. If you need more, link to a web page with the [URL generator](/url-qr-code-generator) instead.",
          "Languages that use non-Latin scripts, such as Hindi, Tamil or Bengali, take more space per character, so the same message makes a denser code than in English. Emoji also take extra space. The generator warns you if the code becomes **too dense for the size you plan to print**, so you can shorten the text or print bigger. You can also lower the damage resistance setting (error correction) to make the code simpler, as long as it won't be printed on something that gets scratched. Our [error correction guide](/guides/qr-code-error-correction-explained) explains the trade-off.",
        ],
      },
      {
        heading: "Private by design",
        body: [
          "Text codes often hold things you wouldn't post online: door codes, internal notes, personal messages. With this generator the text is turned into a code inside your browser. It is never uploaded, never stored on a server and never seen by us. There are no analytics and no cookies. The site even works offline after your first visit.",
          "One honest caution: anyone who scans the printed code can read the text. A QR code is not encryption. Don't put passwords or sensitive personal data on a code displayed in public.",
        ],
      },
    ],
    tips: [
      "Keep messages short. Fewer characters mean bigger squares and faster scans.",
      "Add a label next to the code, such as 'Scan for instructions', so people know it's worth scanning.",
      "For codes on equipment that may get scratched, keep damage resistance at High or Maximum.",
      "Test with both an iPhone and an Android phone, since each shows text a little differently.",
      "Need people to tap a link or call a number? Use the matching QR type so the phone offers the right action.",
    ],
    faqs: [
      {
        q: "Can a text QR code be read without internet?",
        a: "Yes. The text is stored inside the code itself, so any phone can read it offline. Nothing needs to be downloaded.",
      },
      {
        q: "What is the maximum length of text?",
        a: "A QR code can technically hold a few thousand characters, but anything beyond a few hundred gets very dense. For long content, link to a web page instead.",
      },
      {
        q: "Does it support Hindi and other languages?",
        a: "Yes. Text is encoded as UTF-8, so Hindi, Tamil, Arabic, Chinese, emoji and other scripts work on modern phones. They do use more space than English letters.",
      },
      {
        q: "Is my text sent to your servers?",
        a: "No. The code is generated entirely in your browser. We never receive, store or log your text. See [how it works](/how-it-works).",
      },
      {
        q: "Will the code expire?",
        a: "No. The text is part of the code, not stored anywhere else, so there is nothing that can expire or be switched off. It works as long as the print is readable.",
      },
    ],
    relatedGuides: ["qr-code-error-correction-explained", "how-to-scan-a-qr-code", "do-qr-codes-expire"],
    updated: "2026-10-05",
  },
  {
    slug: "email-qr-code-generator",
    kind: "type",
    type: "email",
    navLabel: "Email",
    cardBlurb: "Open a ready-to-send email with address, subject and message filled in.",
    title: "Email QR Code Generator: Pre-Filled Subject and Body",
    description:
      "Make a free email QR code that opens a ready-to-send message with address, subject and body filled in. Private, made in your browser, and it never expires.",
    h1: "Email QR code generator",
    lede: "Create a QR code that opens a new email with the address, subject and message already written. The person scanning just taps Send.",
    keywords: [
      "email qr code generator",
      "mailto qr code",
      "qr code for email",
      "email address qr code",
      "qr code to send email",
      "pre-filled email qr code",
      "feedback qr code",
    ],
    steps: [
      {
        name: "Enter the email details",
        text: "Add the recipient address, and optionally a subject line and message body you want pre-filled.",
      },
      {
        name: "Customise the design",
        text: "Choose colors, add a frame with text like 'Email us', or place your logo in the middle.",
      },
      {
        name: "Download and share",
        text: "After the Verified scannable check, download SVG, PNG, WebP or PDF for print or screens.",
      },
    ],
    sections: [
      {
        heading: "What happens when someone scans an email QR code",
        body: [
          "An email QR code stores a **mailto** link. That's the same standard format used by 'email us' links on websites. It looks like mailto:hello@example.com?subject=Order&body=Hi. When scanned, the phone offers to open its default email app with a new message. The recipient, subject and body are already filled in. The person can edit the message before sending, and nothing is sent until they tap Send.",
          "This works with the built-in mail apps on iPhone and Android, as well as Gmail, Outlook and most other email apps set as the default. If someone has no email account set up on their phone, they may be asked to choose or set up an app first. The generator handles the technical part, such as encoding spaces and special characters in your subject and body, so you can type normally.",
        ],
      },
      {
        heading: "Where email QR codes are useful",
        body: [
          "Email codes are great when you want a written message, not a phone call. Common uses include:",
        ],
        list: [
          "**Customer feedback** on receipts, table cards or packaging, with a subject like 'Feedback for Koramangala branch'.",
          "**Support requests** on products or manuals, with the model number pre-filled in the subject.",
          "**Job applications** on recruitment posters, with 'Application: Sales Executive' ready to go.",
          "**Event RSVPs** on printed invitations.",
          "**Sign-up requests** for newsletters or waiting lists at a stall or counter.",
          "**Reporting issues** in buildings, like a broken light, with the room number in the body.",
        ],
      },
      {
        heading: "Writing a subject and body that work",
        body: [
          "A clear subject line helps you sort incoming mail. Including a location, product or campaign in it, like 'Feedback: Pune store' or 'Warranty: Model X200', tells you where the scan came from without any tracking. It's a simple, private way to see which poster or branch is working.",
          "Keep the pre-filled body short. A line such as 'Hi, I'd like to know more about...' gives people a starting point. Long bodies make the code denser and harder to scan, and people tend to delete long text anyway. If you need structured answers, a form linked with the [URL generator](/url-qr-code-generator) may suit you better.",
          "Double-check the address. A single typo means every message goes nowhere, and a printed code can't be corrected. Test it by scanning and sending yourself a message before printing.",
        ],
      },
      {
        heading: "Static and private, so your inbox stays yours",
        body: [
          "The code contains your email address directly. There's no redirect service in between, so it never expires, has no scan limit and can't be disabled by anyone. Because it is generated in your browser, the address and message are never uploaded to us. We use no analytics and no cookies.",
          "Do remember that a printed email address is public. Anyone who scans the code can see it, and automated tools can read QR codes too. Consider using a dedicated address like feedback@ or support@ rather than your personal inbox.",
        ],
      },
    ],
    tips: [
      "Put a location or campaign name in the subject so you know which code sent each email.",
      "Use a shared role address such as support@ instead of a personal one for public codes.",
      "Keep the body to one or two lines to keep the code simple.",
      "Add an 'Email us' call to action with the [text frame](/qr-code-with-text).",
      "Send a test message from the scanned code before you print.",
    ],
    faqs: [
      {
        q: "Does scanning the code send an email automatically?",
        a: "No. It only opens a draft in the person's email app. They can read, edit or delete it. Nothing is sent until they tap Send.",
      },
      {
        q: "Does it work with Gmail and Outlook?",
        a: "Yes. The code uses the standard mailto format, which opens whatever email app is set as the default on the phone, including Gmail, Outlook and Apple Mail.",
      },
      {
        q: "Can I add more than one recipient?",
        a: "The form is designed for one main recipient. For a team, we suggest a shared address that forwards to several people.",
      },
      {
        q: "Do you keep a copy of my email address or message?",
        a: "No. Everything is generated in your browser, and nothing is sent to us or stored on a server. See our [privacy page](/privacy).",
      },
      {
        q: "Will my email QR code stop working one day?",
        a: "Not on its own. The address is stored in the code itself, so there's nothing to expire. It only stops being useful if you close that email account.",
      },
    ],
    relatedGuides: ["email-sms-and-phone-qr-codes", "qr-code-design-best-practices", "do-qr-codes-expire"],
    updated: "2026-12-13",
  },
  {
    slug: "phone-qr-code-generator",
    kind: "type",
    type: "phone",
    navLabel: "Phone",
    cardBlurb: "One tap to call. Dial your number directly from posters and cards.",
    title: "Phone Number QR Code Generator: One Tap to Call",
    description: "Create a free QR code that dials your phone number on scan. Free, private and instant. No sign-up, no redirects. Download SVG, PNG or print PDF.",
    h1: "Phone number QR code generator",
    lede: "Let customers call you with a single tap. The phone number is encoded directly with tel:, so there is no middleman and codes never expire.",
    keywords: ["phone qr code generator", "qr code for phone number", "call qr code", "dial qr code", "contact qr code"],
    steps: [
      { name: "Enter phone number", text: "Type your number including country code (e.g. +91 98765 43210 for India) so it works worldwide." },
      { name: "Style your code", text: "Choose high-contrast colors, add a 'Call Us' frame or place your logo at the center." },
      { name: "Download", text: "Export as SVG, high-resolution PNG, WebP or vector PDF ready for signage." },
    ],
    sections: [
      {
        heading: "How a phone number QR code works",
        body: [
          "When a smartphone scans this code, it reads the standard **tel:** protocol. The phone immediately opens its dialer app with your number already keyed in. The user just taps the green call button to connect. It does not start the call automatically without their consent.",
          "Because our generator is completely static and client-side, your phone number is burned directly into the black and white modules. It never routes through an external tracking server, meaning your callers are never tracked and your code will work indefinitely.",
        ],
      },
      {
        heading: "Best practices for printed phone codes",
        body: [
          "Always include the international country code (+91 in India, +1 in the US/Canada, +44 in the UK). Without it, visitors with foreign SIM cards or people traveling won't be able to dial your number.",
          "Print your actual phone number in legible text below or inside the frame. If someone is on a laptop or their camera is smudge-prone, they can still read and dial manually.",
        ],
      },
    ],
    tips: [
      "Always start with '+' and your country code.",
      "Add a 'Call Us' call-to-action text band around the code.",
      "Test scanning with both an iPhone and an Android phone before mass printing.",
      "Use vector SVG or PDF format for large roadside banners or shopfronts.",
    ],
    faqs: [
      { q: "Does scanning immediately start a phone call?", a: "No. The dialer app opens with the number filled in. The caller must tap the call button themselves." },
      { q: "Does the phone QR code expire?", a: "No, never. The phone number is embedded directly into the code without intermediate servers." },
      { q: "Is my phone number stored or recorded?", a: "Never. The QR code is drawn directly in your browser. We have no servers, no databases, and no trackers." },
    ],
    relatedGuides: ["email-sms-and-phone-qr-codes", "qr-code-size-for-print", "do-qr-codes-expire"],
    updated: "2026-12-13",
  },
  {
    slug: "sms-qr-code-generator",
    kind: "type",
    type: "sms",
    navLabel: "SMS",
    cardBlurb: "Pre-filled text messages sent with one scan. Ideal for customer service.",
    title: "SMS QR Code Generator: Pre-filled Text Messages",
    description: "Generate a free SMS QR code with pre-filled text and phone number. Works on iOS and Android without sign-up or tracking. Download SVG/PNG/PDF.",
    h1: "SMS QR code generator",
    lede: "Create a QR code that opens the Messages app with your number and a pre-written message. Perfect for support, opt-ins, and feedback.",
    keywords: ["sms qr code generator", "text message qr code", "qr code for sms", "prefilled sms qr code"],
    steps: [
      { name: "Enter number and message", text: "Enter your phone number with country code, and write the starting message text." },
      { name: "Customize appearance", text: "Pick colors, module style, or add a 'Text Us' frame around the QR code." },
      { name: "Download & test", text: "Verify with the on-screen scanner check, then download in your preferred format." },
    ],
    sections: [
      {
        heading: "How SMS QR codes operate",
        body: [
          "SMS QR codes use the universal **SMSTO:** format. When scanned, the smartphone opens its native Messages app, selects your number as the recipient, and inputs your predefined message in the text box. The sender can edit the message or simply press send.",
          "This is great for customer support kiosks, product warranty registrations, and competition entries where you want standardized message formats.",
        ],
      },
    ],
    tips: [
      "Keep pre-filled messages concise to keep the QR code simple and easy to scan.",
      "Include a prompt like 'Text HELP to get started' in the frame text.",
      "Make sure the phone number includes international area code.",
    ],
    faqs: [
      { q: "Does scanning automatically send the SMS?", a: "No, the user must tap the send button in their messaging app." },
      { q: "Does this require an internet connection to scan?", a: "No. Reading the QR code and opening the SMS app is entirely offline on the user's phone." },
      { q: "Are SMS messages free?", a: "Standard carrier SMS rates apply to the person sending the message, depending on their mobile plan." },
    ],
    relatedGuides: ["email-sms-and-phone-qr-codes", "how-to-scan-a-qr-code", "static-vs-dynamic-qr-codes"],
    updated: "2026-12-13",
  },
  {
    slug: "wifi-qr-code-generator",
    kind: "type",
    type: "wifi",
    navLabel: "Wi-Fi",
    cardBlurb: "Connect guests to Wi-Fi instantly without typing long passwords.",
    title: "Free Wi-Fi QR Code Generator: No Sign-Up, 100% Private",
    description:
      "Create a permanent Wi-Fi QR code for guests, cafes, and offices without sign-up. Passwords stay in your browser—never uploaded. Export SVG, PNG, or PDF.",
    h1: "Wi-Fi QR code generator",
    lede: "Help guests join your wireless network in one camera scan with no sign-up, no expiration, and your Wi-Fi password never leaving your browser.",
    keywords: [
      "wifi qr code generator",
      "wi-fi qr code generator",
      "qr code for wifi",
      "wifi password qr code",
      "guest wifi qr code",
      "free wifi qr code without sign up",
    ],
    steps: [
      {
        name: "Enter Wi-Fi details",
        text: "Type your Network Name (SSID), pick the security type (WPA/WPA2/WPA3, WEP, or Open), and enter your password.",
      },
      {
        name: "Add a clear sign label",
        text: "Optionally switch to Style & Logo to add a 'Scan for Wi-Fi' frame, brand colors, or your cafe or office logo.",
      },
      {
        name: "Verify and print",
        text: "Check the Verified scannable badge, then download a crisp SVG, 300/600 DPI PNG, or print-ready PDF.",
      },
    ],
    sections: [
      {
        heading: "One-tap guest Wi-Fi on iPhone and Android",
        body: [
          "A Wi-Fi QR code uses the standard `WIFI:T:WPA;S:SSID;P:PASSWORD;;` payload supported natively by Apple iOS and Android camera apps. When a visitor points their camera at the printed code, a prompt asks to join your network—no typing 16-character passwords or confusing zeros with the letter O.",
          "Our generator automatically escapes special characters like semicolons, colons, quotes, and backslashes in your network name or password so phones read them cleanly on the first try. Read our step-by-step [Wi-Fi QR code sharing guide](/guides/how-to-share-wifi-with-a-qr-code) for device tips.",
        ],
      },
      {
        heading: "Best uses for cafes, Airbnbs, offices, and homes",
        body: [
          "Printed Wi-Fi QR signs save staff and hosts from repeating passwords every day while keeping onboarding smooth:",
        ],
        list: [
          "**Cafes and restaurants**: Print on table tents alongside your [restaurant menu QR code](/guides/qr-code-for-restaurant-menus).",
          "**Airbnb and vacation rentals**: Frame by the front door or nightstand so guests connect as soon as they arrive.",
          "**Offices and meeting rooms**: Display a dedicated Guest SSID inside conference rooms without exposing your internal LAN.",
          "**Home guest rooms**: Put a small laminated card on the desk or fridge for visiting family and friends.",
        ],
      },
      {
        heading: "Your Wi-Fi password never leaves your device",
        body: [
          "Many online QR sites send your router SSID and password to a remote server to render the image. **GenerateAQRCode.online runs 100% client-side.** Encoding happens in your browser memory with zero uploads, zero cookies, and zero analytics. You can even disconnect from the internet after loading the page and generate your Wi-Fi QR code completely offline.",
          "Because the code is static, it has **no expiration date** and no scan limit. It keeps working for years—until you intentionally change your router password. Learn more in [private client-side QR generation](/guides/client-side-qr-code-privacy).",
        ],
      },
    ],
    tips: [
      "Wi-Fi network names (SSID) and passwords are case-sensitive—copy them directly from a connected phone to avoid typos.",
      "Set up a separate Guest Wi-Fi network on your router before displaying a code in public areas like cafes or lobbies.",
      "Print the code at least 3.5 to 4 cm wide so guests can scan comfortably from table height.",
      "Use WPA2/WPA3 transition mode on your router if older guest devices struggle to join a WPA3-only network.",
      "Write the network name in small text under the frame so visitors know which SSID they are joining.",
    ],
    faqs: [
      {
        q: "Is my Wi-Fi password uploaded or stored anywhere?",
        a: "Never. Your network name and password are encoded directly inside your browser using JavaScript. Nothing is transmitted to any server, and you can verify zero network requests on our [how it works](/how-it-works) page.",
      },
      {
        q: "Does a Wi-Fi QR code ever expire?",
        a: "No. Static Wi-Fi QR codes have no expiration date or scan limit. A printed code only stops connecting if you rename your network or change the Wi-Fi password later.",
      },
      {
        q: "Does it work with WPA3 and hidden networks?",
        a: "Yes. Choose the WPA/WPA2/WPA3 option for modern routers, and check the 'Hidden network' box if your router does not broadcast its SSID.",
      },
      {
        q: "Do guests need a special app on iPhone or Android?",
        a: "No. Modern iPhones (iOS 11+) and Android phones read Wi-Fi QR codes directly from the built-in Camera app or Google Lens.",
      },
      {
        q: "Can anyone who scans the code see my password?",
        a: "Yes—QR codes encode text rather than encrypting it. Treat a printed Wi-Fi QR code like a written password and use a separate guest network for visitors.",
      },
    ],
    relatedGuides: [
      "how-to-share-wifi-with-a-qr-code",
      "client-side-qr-code-privacy",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "vcard-qr-code-generator",
    kind: "type",
    type: "vcard",
    navLabel: "vCard",
    cardBlurb: "Digital business card. Save contact details straight to smartphone address books.",
    title: "Free vCard QR Code Generator: Digital Business Card",
    description: "Create a digital business card QR code (vCard 3.0). Save name, phone, email, company, and address directly to phone contacts. Private and free.",
    h1: "vCard QR code generator",
    lede: "Turn your contact details into a digital business card. Scanning immediately prompts phones to save your contact to their address book.",
    keywords: ["vcard qr code generator", "digital business card qr", "contact qr code", "qr code for business cards"],
    steps: [
      { name: "Fill out contact info", text: "Enter your name, organization, job title, phone numbers, email, website and address." },
      { name: "Brand your code", text: "Add your corporate brand colors, round the modules, or add your company logo." },
      { name: "Print on business cards", text: "Download print-ready vector PDF or 600 DPI PNG with embedded print dimensions." },
    ],
    sections: [
      {
        heading: "Why vCard QR codes beat paper business cards",
        body: [
          "Over 88% of paper business cards get lost or thrown away within a week. A vCard QR code eliminates manual data entry. When someone scans your card, their iPhone or Android contacts app opens with your full profile populated: full name, mobile, office direct, email, website, and office address.",
          "With one tap of 'Create New Contact', you are permanently stored in their phone—even offline inside a conference hall.",
        ],
      },
    ],
    tips: [
      "Only include essential fields to keep the code density manageable for 2 cm business card printing.",
      "Choose High (Q) or Maximum (H) error correction if you add your profile photo or company logo in the center.",
      "Download in SVG or PDF format for crisp offset or digital card printing.",
    ],
    faqs: [
      { q: "Does vCard work on both iPhone and Android?", a: "Yes. We generate standard vCard 3.0 format natively supported across iOS Contacts and Android Google Contacts." },
      { q: "Do my contact details get saved in your database?", a: "No. The code is created inside your browser. No contact info is ever sent across the wire." },
      { q: "Can I update my phone number later?", a: "Static vCard codes encode details directly. To update, you generate a new code. If you prefer dynamic updates, link to a bio webpage instead." },
    ],
    relatedGuides: [
      "how-to-create-a-vcard-qr-code",
      "qr-codes-for-business",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "whatsapp-qr-code-generator",
    kind: "type",
    type: "whatsapp",
    navLabel: "WhatsApp",
    cardBlurb: "Direct WhatsApp chat links with optional pre-filled greeting message.",
    title: "Free WhatsApp QR Code Generator: Direct Chat Link",
    description:
      "Create a free WhatsApp QR code with a pre-filled message—no sign-up and no expiration. Works with WhatsApp and WhatsApp Business. Export SVG, PNG, or PDF.",
    h1: "WhatsApp QR code generator",
    lede: "Let customers start a WhatsApp or WhatsApp Business chat in one scan with a pre-filled message, free, without sign-up, and with no expiration.",
    keywords: [
      "whatsapp qr code generator",
      "free whatsapp qr code generator",
      "qr code for whatsapp",
      "whatsapp chat qr code",
      "whatsapp business qr code",
      "wa.me qr code",
    ],
    steps: [
      {
        name: "Enter your WhatsApp number",
        text: "Type your phone number with international country code—digits only, no '+', spaces, or leading zeros (for example, 14155550199 or 919876543210).",
      },
      {
        name: "Add a pre-filled greeting",
        text: "Write a short starter message such as 'Hi! I saw your storefront sign and have a quick question' so customers only tap Send.",
      },
      {
        name: "Customize and download",
        text: "Add a 'Scan to Chat' frame or your logo, check the Verified scannable badge, and download SVG, high-DPI PNG, or print PDF.",
      },
    ],
    sections: [
      {
        heading: "Start WhatsApp chats without saving a phone number",
        body: [
          "Asking a customer to manually type a 10-digit phone number, save it to their contacts, and then find it in WhatsApp kills conversions. A WhatsApp QR code uses the official `https://wa.me/<number>` link format so one camera scan opens a direct chat thread with your account immediately.",
          "It works identically with personal WhatsApp and **WhatsApp Business** on iPhone, Android, and WhatsApp Web—making it a go-to channel for storefronts, restaurants, clinics, real estate signs, and product support cards.",
        ],
      },
      {
        heading: "Use pre-filled messages to qualify and attribute leads",
        body: [
          "Adding a short pre-filled message removes blank-box friction and doubles as privacy-friendly attribution without any third-party tracking server:",
        ],
        list: [
          "**Shop windows & walk-ins**: \"Hi! I'm outside your store and would like to check availability.\"",
          "**Product packaging & manuals**: \"Hi! I need setup help with Order / Model X.\"",
          "**Flyers & local ads**: Mention the neighborhood or offer name in the greeting so your team knows which print run drove the inquiry.",
          "**Table tents & bookings**: \"Hi! I'd like to reserve a table for tonight.\"",
        ],
      },
      {
        heading: "Permanent static wa.me links with zero tracking",
        body: [
          "Every WhatsApp QR code generated here is **static** and created 100% in your browser. Your phone number and pre-filled message are encoded directly into the QR squares—never routed through a middleman shortener that expires after a 14-day trial.",
          "Read our complete [WhatsApp QR code for business guide](/guides/whatsapp-qr-code-for-business) for formatting rules, message templates, and storefront sizing.",
        ],
      },
    ],
    tips: [
      "Always include your international country code and omit '+', dashes, spaces, or a leading '0'.",
      "Keep pre-filled greetings under 120 characters so the QR pattern stays clean and fast to scan.",
      "Add a clear bottom label like 'CHAT ON WHATSAPP' using the [text frame tool](/qr-code-with-text).",
      "Download vector SVG or print PDF for shop windows, packaging inserts, and stickers.",
      "Scan your finished code on a second phone to confirm the exact chat thread opens before printing.",
    ],
    faqs: [
      {
        q: "Does this WhatsApp QR code generator work for WhatsApp Business?",
        a: "Yes. Official `wa.me` links open both personal WhatsApp and WhatsApp Business accounts identically on iOS and Android.",
      },
      {
        q: "Does my WhatsApp QR code ever expire?",
        a: "No. There is no expiration date and no scan cap. Because the `wa.me` link is encoded directly inside the static QR code, it works as long as your number stays active on WhatsApp.",
      },
      {
        q: "Do you store my phone number or see customer chats?",
        a: "Never. Everything is generated locally in your browser without sign-up, and scans open the official WhatsApp app directly—nothing routes through our servers.",
      },
      {
        q: "Why did my WhatsApp link say the phone number isn't on WhatsApp?",
        a: "This usually happens when the international country code is missing or a leading local trunk '0' was left in. Use digits only, starting with your country code (for example `44` for UK, `1` for US/Canada, `91` for India).",
      },
      {
        q: "Can I add my business logo to a WhatsApp QR code?",
        a: "Yes. Switch to Style & Logo or open the [QR code generator with logo](/qr-code-with-logo) to place your brand mark in the center with automatic Level H error protection.",
      },
    ],
    relatedGuides: [
      "whatsapp-qr-code-for-business",
      "qr-code-call-to-action-frames",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "calendar-event-qr-code-generator",
    kind: "type",
    type: "event",
    navLabel: "Event",
    cardBlurb: "Add appointments, webinars, and celebrations directly to digital calendars.",
    title: "Calendar Event QR Code Generator: Add to Calendar",
    description: "Generate a free calendar QR code (iCalendar VEVENT). Add meetings, conferences, or weddings directly to Google, Apple, and Outlook calendars.",
    h1: "Calendar event QR code generator",
    lede: "Make it effortless for guests to save your event. Scanning automatically prompts Apple Calendar, Google Calendar, and Outlook to add the event.",
    keywords: ["calendar qr code generator", "event qr code", "add to calendar qr", "icalendar qr code", "wedding qr code"],
    steps: [
      { name: "Enter event details", text: "Specify event title, start and end dates/times, venue or address, and description." },
      { name: "Style the invitation", text: "Match your event theme with custom colors and elegant rounded corners." },
      { name: "Download & print", text: "Export as high-resolution PNG or PDF for print invitations, flyers, or banners." },
    ],
    sections: [
      {
        heading: "Universal calendar invites on paper",
        body: [
          "Event QR codes format information using the standard **iCalendar VEVENT** standard. When scanned, smartphones recognize the date, time, and location, giving the attendee an 'Add to Calendar' button.",
          "Say goodbye to missed appointments, forgotten webinar times, and confusion about wedding or conference dates.",
        ],
      },
    ],
    tips: [
      "Ensure start and end times include correct AM/PM and time zone adjustments.",
      "Keep descriptions concise to maintain high scanning reliability.",
      "Include the physical venue address so calendar apps can offer GPS navigation.",
    ],
    faqs: [
      { q: "Which calendar apps support this?", a: "All major calendar apps: Apple Calendar on iOS and macOS, Google Calendar on Android, and Microsoft Outlook." },
      { q: "Can I create all-day events?", a: "Yes. Toggle the 'All-day event' option when setting up your dates." },
      { q: "Are event details sent to a cloud server?", a: "No. Event formatting happens locally in your browser with zero data transmission." },
    ],
    relatedGuides: [
      "qr-code-for-calendar-events",
      "how-to-scan-a-qr-code",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  // ───────────────────────────── Business, Design & Print pages ─────────────────────────────
  {
    slug: "qr-code-generator-for-business",
    kind: "feature",
    type: "url",
    defaultLevel: "simple",
    navLabel: "For Business",
    cardBlurb: "Permanent commercial QR codes for menus, packaging, signage, and teams.",
    title: "QR Code Generator for Business: Free, No Expiration",
    description:
      "Create permanent QR codes for business use—menus, packaging, signage, vCards, and WhatsApp. Without sign-up, no expiration, free SVG and print PDF.",
    h1: "QR code generator for business",
    stepsHeading: "How to create QR codes for your business",
    lede: "Build permanent, watermark-free QR codes for menus, packaging, business cards, and storefronts without sign-up, monthly subscriptions, or expiration traps.",
    keywords: [
      "qr code generator for business",
      "business qr code generator",
      "commercial qr code generator",
      "free business qr code",
      "qr code generator no expiration",
      "qr code generator without sign up",
    ],
    steps: [
      {
        name: "Pick your business QR format",
        text: "Choose URL for menus and landing pages, vCard for team business cards, Wi-Fi for guest access, or WhatsApp for direct customer chat.",
      },
      {
        name: "Match your brand identity",
        text: "Upload your company logo (Error Correction Level H turns on automatically), set brand colors with live contrast checks, and add a call-to-action frame.",
      },
      {
        name: "Export print-ready files",
        text: "Verify the code scans in your browser, then download vector SVG, 300/600 DPI PNG, or a print-ready PDF with crop marks.",
      },
    ],
    sections: [
      {
        heading: "Why businesses switch to permanent static QR codes",
        body: [
          "Nothing hurts a brand faster than printing 5,000 product inserts, table tents, or business cards only to discover two weeks later that a 'free' QR tool locked your codes behind a monthly paywall. Every code generated on GenerateAQRCode.online is **static**—your destination is encoded directly into the pattern with **no expiration** and **unlimited scans**.",
          "Want the flexibility to update a promotion or menu later without paying a QR middleman? Point your static code at a clean URL on your own domain (such as `yourbrand.com/menu` or `yourbrand.com/start`), and update or redirect that page whenever you like. See our [static vs. dynamic QR code guide](/guides/static-vs-dynamic-qr-codes) for the full playbook.",
        ],
      },
      {
        heading: "Where teams deploy QR codes every day",
        body: [
          "Switch between all 9 formats right inside the generator above to cover every customer and internal touchpoint:",
        ],
        list: [
          "**Menus & retail signage**: Link straight to menus, lookbooks, or review pages with the [URL QR code generator](/url-qr-code-generator).",
          "**Sales & networking**: Give every team member a scannable offline contact card via the [vCard QR code generator](/vcard-qr-code-generator).",
          "**Customer support & orders**: Launch pre-filled chats from receipts and packaging with the [WhatsApp QR code generator](/whatsapp-qr-code-generator).",
          "**Guest Wi-Fi**: Let cafe diners, hotel guests, and office visitors connect in one tap using the [Wi-Fi QR code generator](/wifi-qr-code-generator).",
          "**Packaging & commercial print**: Export exact physical dimensions and crop marks with the [QR code generator for print](/print-qr-code-generator).",
        ],
      },
      {
        heading: "Brand styling with guaranteed commercial print quality",
        body: [
          "Generic black squares often get ignored. Place your company mark inside the code with our [QR code with logo](/qr-code-with-logo) controls, add crisp action banners like `SCAN FOR MENU` or `REGISTER WARRANTY`, and check WCAG contrast in real time so brand colors never break scans.",
          "When your design is ready for designers or commercial print houses, download clean single-path **SVG vectors**, **300/600 DPI PNGs** with embedded physical dimensions, or **vector PDFs** with hairline printer crop marks—completely free with zero watermarks.",
        ],
      },
      {
        heading: "Privacy and IT compliance built in",
        body: [
          "Because GenerateAQRCode.online runs 100% inside your browser, staff contact lists, internal URLs, guest Wi-Fi passphrases, and unreleased brand logos never touch an external server. There are no accounts to manage, no cookies, and no third-party scan trackers monitoring your customers. Verify the architecture on our [how it works](/how-it-works) page.",
        ],
      },
    ],
    tips: [
      "Point printed marketing codes at a clean page on your own domain so you can update offers later without reprinting.",
      "Add simple UTM tags (like `?utm_source=packaging`) to measure campaign visits inside your own website analytics.",
      "Always export vector SVG or PDF when sending artwork to a commercial print shop or packaging vendor.",
      "Use matte finishes on menus, stickers, and table tents to prevent overhead lighting glare.",
      "Print one physical proof at actual size and test it on both an iPhone and an Android phone before approving a bulk print run.",
    ],
    faqs: [
      {
        q: "Are these QR codes free for commercial and business use?",
        a: "Yes. Every QR code you generate here is 100% free for commercial print, packaging, advertising, client work, and internal operations—with no license fees, watermarks, or attribution required.",
      },
      {
        q: "Will our printed business QR codes ever expire?",
        a: "No. Every code is static and encodes your data directly inside the pattern. There is no expiration date, no trial period, and no scan cap—even if you print a million copies.",
      },
      {
        q: "Can we update where a printed business QR code points later?",
        a: "Static QR patterns cannot change after printing, so the cleanest business practice is pointing the code at a stable URL on your own website (like `yourcompany.com/go`) and updating or redirecting that page on your own server whenever needed.",
      },
      {
        q: "How can we track QR code scans without a dynamic subscription?",
        a: "Append standard campaign parameters such as `?utm_source=flyer&utm_campaign=spring` to your own website link before generating the code, then view traffic directly in your existing analytics tool.",
      },
      {
        q: "Do we need to create a company account or sign up?",
        a: "No. Everything works immediately without sign-up, and you can use the Saved tab to bookmark brand styles or recent codes locally inside your browser.",
      },
      {
        q: "Can we add our company logo and export vector files for print?",
        a: "Yes. Upload an SVG, PNG, JPG, or WebP logo right in the Customize tab and export free vector SVG, 300/600 DPI PNG, or vector PDF with crop marks.",
      },
    ],
    relatedGuides: [
      "qr-codes-for-business",
      "static-vs-dynamic-qr-codes",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "qr-code-with-logo",
    kind: "feature",
    type: "url",
    openPanel: "logo",
    navLabel: "With Logo",
    cardBlurb: "Add your company brand or icon to the center with automatic error protection.",
    title: "QR Code Generator with Logo: Free, No Sign-Up",
    description:
      "Create a free QR code with your logo in the center—without sign-up, watermarks, or expiration. Automatic Level H error correction. Export SVG, PNG, or PDF.",
    h1: "QR code generator with logo",
    stepsHeading: "How to create a QR code with a logo",
    lede: "Place your brand icon or logo inside any QR code without sign-up or watermarks. Your image stays in your browser and Level H error correction turns on automatically.",
    keywords: [
      "qr code generator with logo",
      "qr code with logo",
      "free qr code generator with logo",
      "custom qr code with logo",
      "branded qr code generator",
    ],
    steps: [
      {
        name: "Enter your link or content",
        text: "Paste your website URL or switch to Wi-Fi, vCard, WhatsApp, or any other QR format.",
      },
      {
        name: "Upload and tune your logo",
        text: "Choose a PNG, JPG, WebP, or SVG logo from your device. Adjust logo size, center padding, and backing plate—Error Correction Level H enables automatically.",
      },
      {
        name: "Verify scannability and download",
        text: "Confirm the Verified scannable badge turns green, then export crisp SVG, high-DPI PNG, WebP, or print PDF.",
      },
    ],
    sections: [
      {
        heading: "How QR codes with logos stay 100% scannable",
        body: [
          "QR codes include built-in **Reed-Solomon error correction**, which stores mathematical redundancy across the grid so a camera can decode the pattern even when part of it is covered. As soon as you add a logo, our generator automatically upgrades to **Error Correction Level H (30% recovery)** and clears the modules behind your mark.",
          "Before you download, our in-browser scanner actually decodes your styled image in real time—giving you a live **Verified scannable** confirmation rather than guessing whether the logo is too big.",
        ],
      },
      {
        heading: "Logo size, padding, and backing plate tips",
        body: [
          "Small visual adjustments make the difference between an instant scan and a finicky camera:",
        ],
        list: [
          "**Stay in the 15%–22% sweet spot**: Keeps your brand recognizable while leaving plenty of error-correction headroom for real-world print wear or glare.",
          "**Turn on a backing plate for complex marks**: A clean solid backing plate stops transparent outlines or thin strokes from visually colliding with neighboring QR modules.",
          "**Give the mark breathing room**: Use the logo spacing slider so surrounding squares don't crowd the edges of your icon.",
          "**Never obscure the three corner eyes**: The three finder patterns stay clear automatically so cameras lock onto orientation immediately.",
        ],
      },
      {
        heading: "Your brand assets stay private and codes never expire",
        body: [
          "Most logo QR tools upload your brand files to cloud storage and require an account before downloading vector files. GenerateAQRCode reads your logo strictly in local browser memory (`FileReader`) with zero server uploads, zero watermarks, and **no expiration** on the finished static QR code. Dive deeper in our [QR code with logo best practices guide](/guides/qr-code-with-logo-best-practices).",
        ],
      },
    ],
    tips: [
      "Use a bold icon or monogram rather than a wide horizontal wordmark—square or circular marks stay legible at print sizes.",
      "Keep logo width between 15% and 22% of the QR code so cameras focus quickly in dim lighting.",
      "Enable a white or background-matched backing plate when uploading transparent PNG or SVG icons.",
      "Export as SVG or Print PDF so both the QR pattern and crisp edges scale cleanly on packaging and signage.",
      "Test the final code on two different phones at real print size before sending to press.",
    ],
    faqs: [
      {
        q: "Does adding a logo make a QR code harder to scan?",
        a: "Not when sized properly with Level H error correction. Keeping the logo around 15%–22% with clean padding scans instantaneously on modern iPhones and Android devices, and our built-in scan check verifies it live.",
      },
      {
        q: "Is there any watermark or sign-up required?",
        a: "Never. There are no watermarks, no accounts, no ads, and no expiration dates on your branded QR codes.",
      },
      {
        q: "Which logo image formats are supported?",
        a: "You can upload SVG, PNG, JPG, or WebP files (up to 2 MB). Transparent PNGs and clean SVGs usually give the sharpest result.",
      },
      {
        q: "Does my logo stay embedded when I download SVG or PDF?",
        a: "Yes. Your center logo, padding, and backing plate are preserved cleanly across SVG, PNG, WebP, and print-ready PDF exports.",
      },
      {
        q: "Is my company logo uploaded to your servers?",
        a: "No. Your logo file is read locally inside your browser and never leaves your device.",
      },
    ],
    relatedGuides: [
      "qr-code-with-logo-best-practices",
      "qr-code-error-correction-explained",
      "qr-code-design-best-practices",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "qr-code-with-text",
    kind: "feature",
    type: "url",
    openPanel: "frame",
    preset: { frameBottom: "SCAN ME" },
    navLabel: "With Text & Frame",
    cardBlurb: "Add 'Scan Me' frames or custom labels on top, bottom, and sides.",
    title: "QR Code with Text & 'Scan Me' Frame: Free Generator",
    description: "Create a QR code with custom text frames on top, bottom, or sides. Add 'Scan Me', instructions, or brand names. 100% free, private, no ads.",
    h1: "QR code with text and frame",
    stepsHeading: "How to create a QR code with text and a frame",
    lede: "Boost scan rates with clear call-to-action text frames. Add independent text banners to top, bottom, left, or right sides, free and without sign-up.",
    keywords: ["qr code with text", "qr code with scan me", "qr code frame generator", "custom text qr code"],
    steps: [
      { name: "Enter your destination", text: "Provide your URL, Wi-Fi, or contact data." },
      { name: "Configure text frames", text: "Add text to top, bottom, left, or right banners. Choose matching colors and fonts." },
      { name: "Export & print", text: "Download crisp vector SVG or high-resolution PNG ready for your marketing materials." },
    ],
    sections: [
      {
        heading: "Why call-to-action frames increase scans",
        body: [
          "A bare black-and-white QR code leaves people guessing what will happen if they scan it. Adding a simple frame like 'SCAN FOR MENU' or 'CONNECT TO WI-FI' gives users immediate clarity and confidence.",
          "Our generator lets you add customizable frame banners on any of the four sides, with automatic 90-degree rotation for side text while keeping the quiet zone intact.",
        ],
      },
    ],
    tips: [
      "Keep your call to action short: 2 to 4 words (e.g. 'SCAN FOR MENU', 'JOIN WI-FI', 'CHAT WITH US').",
      "Ensure high contrast between the frame banner background and text color.",
    ],
    faqs: [
      { q: "Can I put text on multiple sides?", a: "Yes. You can have independent text on top, bottom, left, and right borders simultaneously." },
      { q: "Will the text stay sharp when scaled?", a: "Yes. Text is rendered crisply in vector SVG and PDF exports, remaining sharp at any print size." },
      { q: "Is this feature free?", a: "Yes, 100% free with no account required." },
    ],
    relatedGuides: [
      "qr-code-call-to-action-frames",
      "qr-code-design-best-practices",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "custom-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "colors",
    preset: { moduleShape: "rounded", eyeShape: "rounded", fg: "#1e3a8a" },
    navLabel: "Custom Design",
    cardBlurb: "Custom colors, rounded modules, and eye styles to match your brand.",
    title: "Custom QR Code Generator: Colors, Shapes & Styles",
    description: "Design custom QR codes with brand colors, rounded corners, dots, and styled eyes. Free, private, client-side, with built-in contrast validation.",
    h1: "Custom QR code generator",
    stepsHeading: "How to design a custom QR code",
    lede: "Make your QR code match your brand aesthetic. Customize foreground, background, and corner eye colors, pick module shapes, and check contrast in real time.",
    keywords: ["custom qr code generator", "colored qr code", "rounded qr code", "design qr code", "brand qr code"],
    steps: [
      { name: "Fill in content", text: "Enter your link, Wi-Fi credentials, or contact card." },
      { name: "Customize styles", text: "Select custom color palettes, module and corner eye shapes, and quiet zone margins." },
      { name: "Check scan health", text: "Verify color contrast score and live scanner readability before downloading." },
    ],
    sections: [
      {
        heading: "Design freedom with guaranteed readability",
        body: [
          "Customizing your QR code shouldn't break its ability to scan. Our real-time scan-health engine monitors WCAG contrast ratios, quiet zone thickness, and module geometry.",
          "If a chosen color combination has poor contrast or inverted colors that budget smartphones struggle with, you get immediate guidance.",
        ],
      },
    ],
    tips: [
      "Always maintain a contrast ratio of at least 4.0:1 between dark modules and light background.",
      "Avoid light foreground on dark background unless thoroughly tested on various smartphone models.",
    ],
    faqs: [
      { q: "Can I save my custom color palette?", a: "Yes! You can toggle 'Remember my style on this device' to keep your brand colors saved in your browser." },
      { q: "Do rounded modules scan as well as square ones?", a: "Yes. Our rounded, dot, diamond, and leaf modules are calculated to preserve the center-point sampling area that camera decoders use." },
      { q: "Can I use transparent backgrounds?", a: "Yes. Toggle 'Transparent background' for seamless placement over existing graphics." },
    ],
    relatedGuides: [
      "qr-code-contrast-and-scannability",
      "qr-code-shapes-dots-and-corner-eyes",
      "qr-code-design-best-practices",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "svg-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "advanced",
    navLabel: "Free SVG / Vector",
    cardBlurb: "Infinite-resolution vector SVG export for Figma, Illustrator, web, and print.",
    title: "Free SVG QR Code Generator: Vector Export, No Sign-Up",
    description:
      "Generate clean, scalable vector SVG QR codes for free without sign-up or expiration. Ready for Figma, Illustrator, Canva, web, and large-format print.",
    h1: "Free SVG QR code generator",
    stepsHeading: "How to create a free SVG QR code",
    lede: "Download lightweight, mathematically sharp vector SVG QR codes without sign-up, paywalls, or expiration, ready for Figma, Illustrator, Canva, and large-format signage.",
    keywords: [
      "free svg qr code generator",
      "svg qr code generator",
      "vector qr code generator free",
      "qr code svg download",
      "scalable vector qr code",
      "qr code generator without sign up",
    ],
    steps: [
      {
        name: "Enter your QR content",
        text: "Paste a URL or switch to Wi-Fi, vCard, WhatsApp, or any of the 9 static QR formats.",
      },
      {
        name: "Customize vector geometry",
        text: "Pick Square, Rounded, Dots, Diamond, or Leaf modules, set custom colors or a logo, and adjust your quiet zone margin.",
      },
      {
        name: "Download clean SVG",
        text: "Verify scannability in-browser and click Download SVG for a standalone vector file with zero sign-up or watermarks.",
      },
    ],
    sections: [
      {
        heading: "Why designers and printers choose SVG vector QR codes",
        body: [
          "Raster image formats like PNG or JPG are built from a fixed pixel grid—enlarge them for a storefront sign or trade-show banner and the edges turn blurry. An **SVG (Scalable Vector Graphics)** QR code stores mathematical path geometry, so it scales from a 20 mm product label to a 10-meter billboard with razor-sharp precision.",
          "Many QR websites let you download a low-resolution PNG for free and lock SVG export behind a paid subscription. Here, **free SVG QR code export** is unlocked for every format, style, and commercial project without creating an account.",
        ],
      },
      {
        heading: "Clean SVG output ready for Figma, Illustrator, and web",
        body: [
          "Our SVG generator outputs compact, standards-compliant markup with an explicit `viewBox` that preserves your quiet zone margin:",
        ],
        list: [
          "**Figma & Sketch**: Drag and drop the `.svg` directly onto your canvas—all shapes stay crisp vector layers.",
          "**Adobe Illustrator, InDesign & Inkscape**: Open cleanly to convert colors to CMYK or Pantone spot inks for offset printing.",
          "**Canva & presentation decks**: Upload SVG for crisp resizing on flyers, pitch decks, and social templates.",
          "**Websites & React/HTML apps**: Lightweight files (typically a few kilobytes) stay retina-sharp on every display density.",
          "**Laser engraving & vinyl cutting**: Square modules render with exact right-angle geometry for plotters and CNC/laser tools.",
        ],
      },
      {
        heading: "SVG vs. Print PDF vs. high-DPI PNG",
        body: [
          "Choose **SVG** whenever you are placing the QR code inside a design tool, website, or signage layout. If you are emailing a standalone print file straight to a local print shop with trim guides, switch to **Print PDF** in our [QR code generator for print](/print-qr-code-generator). Need a universal bitmap for Word or Google Docs? Export a 300 or 600 DPI PNG instead. Compare every format in [SVG vs. PNG vs. PDF for QR codes](/guides/svg-vs-png-for-qr-codes).",
        ],
      },
    ],
    tips: [
      "Keep the quiet zone at 4 modules so the SVG `viewBox` protects the white margin when placed over artwork.",
      "If placing a transparent SVG over a colored brochure background, make sure the contrast ratio stays above 4:1.",
      "In Adobe Illustrator, convert black RGB modules (`#000000`) to `100% K` black before commercial CMYK printing.",
      "Use standard Square modules when sending SVG files to vinyl cutters or laser engravers.",
      "Always keep the original static payload short so vector paths stay clean and scannable at small sizes.",
    ],
    faqs: [
      {
        q: "Is SVG QR code download really free without sign-up?",
        a: "Yes. You can generate and download unlimited vector SVG QR codes for free, without an account, watermark, or expiration date—including for commercial client projects.",
      },
      {
        q: "Does the SVG open cleanly in Adobe Illustrator, Figma, and Canva?",
        a: "Yes. Every exported `.svg` uses clean standards-compliant XML and vector paths that import directly into Illustrator, Figma, Inkscape, Affinity Designer, and Canva.",
      },
      {
        q: "Can I embed the exported SVG directly in HTML or React?",
        a: "Yes. The SVG file is lightweight and self-contained, so it works cleanly in `<img>` tags or inline HTML/JSX.",
      },
      {
        q: "Does the SVG file preserve my quiet zone and custom colors?",
        a: "Yes. The `viewBox` includes your chosen quiet zone margin, custom foreground/background colors, corner eyes, frames, and center logo.",
      },
      {
        q: "Will my SVG QR code ever expire?",
        a: "Never. Every code generated here is static, so your URL or data is encoded directly inside the vector pattern with no redirect server.",
      },
    ],
    relatedGuides: [
      "svg-vs-png-for-qr-codes",
      "print-ready-qr-code-pdf-crop-marks",
      "qr-code-size-for-print",
    ],
    updated: "2026-12-13",
  },
  {
    slug: "print-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "advanced",
    navLabel: "For Print",
    cardBlurb: "300/600 DPI PNG with exact physical size and vector PDF with crop marks.",
    title: "QR Code Generator for Print: 300/600 DPI, SVG & PDF",
    description:
      "Create high-resolution QR codes for print with exact cm/inch sizing, 300/600 DPI PNGs, vector SVG, and print PDFs with crop marks. Free, no expiration.",
    h1: "QR code generator for print",
    stepsHeading: "How to create a print-ready QR code",
    lede: "Built for flyers, packaging, business cards, and commercial print runs. Set exact cm or inch dimensions and export 300/600 DPI PNGs or vector PDFs with crop marks, free and permanent.",
    keywords: [
      "qr code generator for print",
      "print qr code generator",
      "print ready qr code",
      "high resolution qr code generator",
      "300 dpi qr code",
      "600 dpi qr code",
      "qr code pdf crop marks",
    ],
    steps: [
      {
        name: "Enter your static QR content",
        text: "Add your website link, menu URL, Wi-Fi login, or business vCard. Every code is static so printed materials never expire.",
      },
      {
        name: "Set physical print size and DPI",
        text: "Open Print Studio Export to pick exact cm or inch dimensions (such as 2 cm card, 5 cm flyer, or 10 cm poster) and 300 or 600 DPI.",
      },
      {
        name: "Download Vector PDF, SVG, or high-DPI PNG",
        text: "Check the Verified scannable badge, optionally toggle hairline printer crop marks, and download press-ready files.",
      },
    ],
    sections: [
      {
        heading: "Exact physical sizing and embedded DPI metadata",
        body: [
          "One of the most common print mistakes is downloading a 72 DPI screen PNG and stretching it inside Word, Canva, or InDesign—producing blurry modules that cameras reject. Our print engine calculates exact pixel dimensions for your physical width in **centimeters or inches** and writes standard PNG `pHYs` (pixels-per-meter) metadata directly into the file.",
          "When you drop that 300 DPI or 600 DPI PNG into layout software, it lands at the exact physical millimeter size you chose—no manual scaling guesswork.",
        ],
      },
      {
        heading: "Vector PDF with crop marks vs. SVG vs. high-DPI PNG",
        body: [
          "Pick the print format that matches your printer's workflow:",
        ],
        list: [
          "**Vector PDF with crop marks**: Ideal for sending directly to commercial print shops. Modules remain mathematically sharp at any zoom, and optional 0.15 mm corner crop marks show trim guides outside the quiet zone.",
          "**Vector SVG**: Best when a graphic designer is placing the QR code into Illustrator, InDesign, or Figma. Open the dedicated [free SVG QR code generator](/svg-qr-code-generator) anytime.",
          "**300 DPI PNG**: Standard commercial print crispness for flyers, menus, brochures, and posters.",
          "**600 DPI PNG**: Ultra-sharp raster export for small 2 cm business card codes, packaging micro-labels, and offset plates.",
        ],
      },
      {
        heading: "Paper stock, contrast, and scanning distance rules",
        body: [
          "Paper behaves differently than a backlit phone screen. Always keep dark modules on a light background (black on white is safest), maintain a 4-module quiet zone, and choose matte stock or matte lamination over glossy plastic sleeves that reflect overhead lighting.",
          "Follow the **10:1 distance rule**—a code scanned from 50 cm away should be at least 5 cm wide—and keep printed codes at least 2 cm × 2 cm on business cards. Read our complete [QR code size for print](/guides/qr-code-size-for-print) and [print-ready PDF & crop marks](/guides/print-ready-qr-code-pdf-crop-marks) guides before ordering a bulk run.",
        ],
      },
    ],
    tips: [
      "Follow the 10:1 scanning distance rule: code width should be at least one-tenth of the typical scanning distance.",
      "Never print a QR code smaller than 2 cm (0.8 inches), and keep individual modules at least 0.4 mm wide.",
      "Use matte paper or matte lamination on menus and table tents to prevent overhead glare.",
      "Enable Level Q or Level H damage resistance for outdoor signs, packaging, or high-handling flyers.",
      "Always print one physical test proof at 100% scale and scan it on both iPhone and Android before mass printing.",
    ],
    faqs: [
      {
        q: "What is the best file format for printing a QR code?",
        a: "Vector **PDF** or **SVG** is best because vectors never pixelate at any size. If your printer or layout app requires an image file, export a **300 DPI or 600 DPI PNG** at your exact final physical width.",
      },
      {
        q: "What is the difference between 300 DPI and 600 DPI?",
        a: "300 DPI is the commercial print standard for flyers, brochures, menus, and posters. 600 DPI delivers extra-crisp module edges for small 2 cm business cards, product seals, and fine offset printing.",
      },
      {
        q: "Can I add printer crop marks to my PDF export?",
        a: "Yes. In Print Studio Export, toggle 'Printer crop marks' to include clean 4-corner trim lines outside the QR quiet zone for paper cutters and print shops.",
      },
      {
        q: "Will my printed QR codes ever expire?",
        a: "Never. Every code generated here is static—your link or data is stored inside the printed squares themselves, with no expiration date and no subscription required.",
      },
      {
        q: "Are high-resolution print exports free for commercial print runs?",
        a: "Yes. Unlimited 300/600 DPI PNGs, vector SVGs, and print PDFs are completely free without sign-up or watermarks, including for commercial packaging and client work.",
      },
    ],
    relatedGuides: [
      "print-ready-qr-code-pdf-crop-marks",
      "qr-code-size-for-print",
      "svg-vs-png-for-qr-codes",
    ],
    updated: "2026-12-13",
  },
];
