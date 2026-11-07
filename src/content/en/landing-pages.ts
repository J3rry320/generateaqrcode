import type { LandingPage } from "../types";

export const landingPages: LandingPage[] = [
  // ───────────────────────────── Type pages ─────────────────────────────
  {
    slug: "url-qr-code-generator",
    kind: "type",
    type: "url",
    navLabel: "URL",
    cardBlurb: "Turn any website link into a QR code that never expires.",
    title: "Free URL QR Code Generator: Link to Any Website",
    description:
      "Create a free QR code for any website link. Generated in your browser, no sign-up, no tracking. Static codes never expire. Download SVG, PNG, WebP or PDF.",
    h1: "URL QR code generator",
    lede: "Paste a link and get a QR code that opens it on any phone. Free, private and permanent: the link is written straight into the code, with no redirect in between.",
    keywords: [
      "url qr code generator",
      "website qr code",
      "link to qr code",
      "qr code for website",
      "free qr code generator no sign up",
      "static qr code",
      "qr code that never expires",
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
    relatedGuides: ["static-vs-dynamic-qr-codes", "do-qr-codes-expire", "qr-code-size-for-print"],
    updated: "2026-10-05",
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
    relatedGuides: ["qr-code-design-best-practices", "do-qr-codes-expire", "how-to-scan-a-qr-code"],
    updated: "2026-10-05",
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
    relatedGuides: ["how-to-scan-a-qr-code", "qr-code-size-for-print", "do-qr-codes-expire"],
    updated: "2026-10-05",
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
    relatedGuides: ["how-to-scan-a-qr-code", "static-vs-dynamic-qr-codes"],
    updated: "2026-10-05",
  },
  {
    slug: "wifi-qr-code-generator",
    kind: "type",
    type: "wifi",
    navLabel: "Wi-Fi",
    cardBlurb: "Connect guests to Wi-Fi instantly without typing long passwords.",
    title: "Free Wi-Fi QR Code Generator: Instant Network Connect",
    description: "Create a private Wi-Fi QR code for guests and customers. Connect instantly without typing passwords. 100% in-browser, no data saved or uploaded.",
    h1: "Wi-Fi QR code generator",
    lede: "Help guests join your wireless network in seconds. Points your camera, taps 'Join', and connects. Passwords stay private in your browser.",
    keywords: ["wifi qr code generator", "qr code for wifi", "wifi password qr code", "connect to wifi qr", "guest wifi qr code"],
    steps: [
      { name: "Enter Wi-Fi details", text: "Type your Network Name (SSID), select security type (WPA/WPA2/WPA3, WEP, or Open), and enter the password." },
      { name: "Design your sign", text: "Add a 'Connect to Wi-Fi' frame and choose high-contrast colors." },
      { name: "Print and display", text: "Download print-quality PDF or PNG, frame it, and place on your counter or guest table." },
    ],
    sections: [
      {
        heading: "Instant connection without typing complex passwords",
        body: [
          "Wi-Fi codes use the standard `WIFI:S:SSID;T:WPA;P:PASSWORD;;` syntax recognized by Apple iOS, Google Android, and modern operating systems. When scanned, a pop-up appears: 'Join Wi-Fi Network?'. One tap connects the phone automatically.",
          "No more repeating complicated 16-character passwords with special symbols to every visiting customer or dinner guest.",
        ],
      },
      {
        heading: "Your Wi-Fi password never leaves your device",
        body: [
          "Many online QR tools transmit your sensitive Wi-Fi credentials to their servers. **GenerateAQRCode.online does not.** The entire encoding happens in your browser's memory using JavaScript.",
          "You can even turn off your internet connection, generate the code, and print it — it will work seamlessly.",
        ],
      },
    ],
    tips: [
      "Wi-Fi network names (SSID) are case-sensitive. Check capital letters carefully.",
      "For guest spaces, set up a dedicated Guest Wi-Fi network rather than sharing your primary network.",
      "Print at least 4 cm wide so phones can scan comfortably from table height.",
    ],
    faqs: [
      { q: "Is my Wi-Fi password safe?", a: "Yes. The code is generated 100% client-side in your browser. Nothing is ever sent to any server or recorded anywhere." },
      { q: "Can anyone read the password from the code?", a: "Yes, anyone who scans the code can view the plain text password. Only display Wi-Fi QR codes intended for guests you trust." },
      { q: "Does it work with hidden SSIDs?", a: "Yes. Check the 'Hidden network' box so devices know to probe for the hidden network name." },
    ],
    relatedGuides: ["how-to-share-wifi-with-a-qr-code", "are-qr-codes-safe", "qr-code-size-for-print"],
    updated: "2026-10-05",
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
          "With one tap of 'Create New Contact', you are permanently stored in their phone.",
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
    relatedGuides: ["qr-code-size-for-print", "qr-code-design-best-practices", "static-vs-dynamic-qr-codes"],
    updated: "2026-10-05",
  },
  {
    slug: "whatsapp-qr-code-generator",
    kind: "type",
    type: "whatsapp",
    navLabel: "WhatsApp",
    cardBlurb: "Direct WhatsApp chat links with optional pre-filled greeting message.",
    title: "WhatsApp QR Code Generator: Direct Chat Link",
    description: "Create a free WhatsApp QR code with pre-filled message. Opens direct WhatsApp chat without saving contacts. 100% private in-browser generator.",
    h1: "WhatsApp QR code generator",
    lede: "Let customers message your WhatsApp or WhatsApp Business instantly with a pre-filled greeting. No middleman and no expiration.",
    keywords: ["whatsapp qr code generator", "qr code for whatsapp", "whatsapp chat qr", "whatsapp business qr code"],
    steps: [
      { name: "Enter WhatsApp number", text: "Include your international country code without spaces or symbols (e.g. 919876543210 for India)." },
      { name: "Add pre-filled message", text: "Optionally specify a message like 'Hi! I saw your catalog and want to know more'." },
      { name: "Download & share", text: "Export in PNG, SVG or WebP format for print flyers, product tags, or your storefront." },
    ],
    sections: [
      {
        heading: "Start conversations without saving contact numbers",
        body: [
          "Normally, messaging someone on WhatsApp requires saving their number to phone contacts first. A WhatsApp QR code bypasses this friction using official `wa.me` links. The user scans the code and WhatsApp immediately launches a chat window with your business.",
          "It is the single most effective conversion tool for retail stores, restaurants, services, and online sellers in India, Latin America, and Europe.",
        ],
      },
    ],
    tips: [
      "Never put a leading '0' or '+' in the WhatsApp number field.",
      "Craft a warm greeting message so customers only have to hit Send.",
      "Use our 'Scan to Chat' text frame for maximum visual clarity.",
    ],
    faqs: [
      { q: "Does this work for WhatsApp Business?", a: "Yes, it works identically for personal WhatsApp and WhatsApp Business accounts." },
      { q: "Can you see my customer chat logs?", a: "No. The QR code directly launches the official WhatsApp application on the user's phone. We never intercept or route anything." },
      { q: "Does the WhatsApp link expire?", a: "No. Static links never expire as long as your phone number remains active on WhatsApp." },
    ],
    relatedGuides: ["how-to-scan-a-qr-code", "qr-code-design-best-practices"],
    updated: "2026-10-05",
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
    relatedGuides: ["how-to-scan-a-qr-code", "qr-code-size-for-print"],
    updated: "2026-10-05",
  },
  {
    slug: "qr-code-with-logo",
    kind: "feature",
    type: "url",
    openPanel: "logo",
    navLabel: "With logo",
    cardBlurb: "Add your company brand or icon to the center with automatic error protection.",
    title: "QR Code Generator with Logo: Free, Private, Custom",
    description: "Create a custom QR code with your logo in the center for free. Client-side, automatic error-correction boost, no watermark, no tracking. Export SVG/PNG/PDF.",
    h1: "QR code generator with logo",
    lede: "Build brand trust by placing your logo or icon inside your QR code. Your image never uploads to any server, and error correction adjusts automatically.",
    keywords: ["qr code with logo", "custom qr code with logo", "logo qr code generator free", "branded qr code"],
    steps: [
      { name: "Enter your link or content", text: "Paste your website address or choose any other QR type." },
      { name: "Upload your logo", text: "Select your PNG, JPG, WebP, or SVG logo. It is rendered directly in your browser without uploading." },
      { name: "Download branded code", text: "Check the scannability badge and export in high-resolution PNG, SVG, or print PDF." },
    ],
    sections: [
      {
        heading: "How QR codes work with logos without breaking",
        body: [
          "QR codes have built-in Reed-Solomon error correction that allows codes to be read even if up to 30% of the pattern is obscured or damaged. By excavating modules under your logo and automatically boosting error correction to Level H (Maximum), your code remains 100% readable.",
          "Our generator tests the result in real time to ensure reliable scanning across all mobile cameras.",
        ],
      },
      {
        heading: "Your logo stays completely private",
        body: [
          "Most QR tools upload your logo file to their cloud storage. GenerateAQRCode reads your logo locally using browser memory (`FileReader`). It never touches our servers or third-party CDNs.",
        ],
      },
    ],
    tips: [
      "Use high-contrast logos with simple silhouettes for the cleanest look.",
      "Keep logo size between 15% and 25% of the total QR width for best scanning speed.",
      "Square or circular framed logos look the most polished.",
    ],
    faqs: [
      { q: "Does adding a logo make the QR code harder to scan?", a: "A properly sized logo with High (H) error correction scans instantly on modern phones. Our scan-health checker alerts you if the logo is too large." },
      { q: "Is there any watermark added?", a: "Never. No watermarks, no branding, and no hidden ads." },
      { q: "Which image formats can I upload?", a: "You can upload SVG, PNG, JPG, or WebP files up to 2 MB." },
    ],
    relatedGuides: ["qr-code-error-correction-explained", "qr-code-design-best-practices"],
    updated: "2026-10-05",
  },
  {
    slug: "qr-code-with-text",
    kind: "feature",
    type: "url",
    openPanel: "frame",
    preset: { frameBottom: "SCAN ME" },
    navLabel: "With text",
    cardBlurb: "Add 'Scan Me' frames or custom labels on top, bottom, and sides.",
    title: "QR Code with Text & 'Scan Me' Frame: Free Generator",
    description: "Create a QR code with custom text frames on top, bottom, or sides. Add 'Scan Me', instructions, or brand names. 100% free, private, no ads.",
    h1: "QR code with text and frame",
    lede: "Boost scan rates by up to 80% with clear call-to-action text frames. Add independent text banners to top, bottom, left, or right sides.",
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
          "Our generator lets you add customizable frame banners on any of the four sides, with automatic 90-degree rotation for side text.",
        ],
      },
    ],
    tips: [
      "Keep your call to action short: 2 to 4 words (e.g. 'SCAN FOR MENU', 'PAY HERE', 'GET APP').",
      "Ensure high contrast between the frame banner background and text color.",
    ],
    faqs: [
      { q: "Can I put text on multiple sides?", a: "Yes. You can have independent text on top, bottom, left, and right borders simultaneously." },
      { q: "Will the text stay sharp when scaled?", a: "Yes. Text is rendered as vector paths in SVG and PDF, remaining pin-sharp at any print size." },
      { q: "Is this feature free?", a: "Yes, 100% free with no account required." },
    ],
    relatedGuides: ["qr-code-design-best-practices", "qr-code-size-for-print"],
    updated: "2026-10-05",
  },
  {
    slug: "custom-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "colors",
    preset: { moduleShape: "rounded", eyeShape: "rounded", fg: "#1e3a8a" },
    navLabel: "Custom design",
    cardBlurb: "Custom colors, rounded modules, and eye styles to match your brand.",
    title: "Custom QR Code Generator: Colors, Shapes & Styles",
    description: "Design custom QR codes with brand colors, rounded corners, dots, and styled eyes. Free, private, client-side, with built-in contrast validation.",
    h1: "Custom QR code generator",
    lede: "Make your QR code match your brand aesthetic. Customize foreground and background colors, choose rounded or dotted modules, and check contrast in real time.",
    keywords: ["custom qr code generator", "colored qr code", "rounded qr code", "design qr code", "brand qr code"],
    steps: [
      { name: "Fill in content", text: "Enter your link, Wi-Fi credentials, or contact card." },
      { name: "Customize styles", text: "Select custom color palettes, round corners, and adjust quiet zone margins." },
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
      { q: "Do rounded modules scan as well as square ones?", a: "Yes. Our rounded modules are mathematically calculated to preserve the center-point sampling area that camera decoders use." },
      { q: "Can I use transparent backgrounds?", a: "Yes. Toggle 'Transparent background' for seamless placement over existing graphics." },
    ],
    relatedGuides: ["qr-code-design-best-practices", "qr-code-error-correction-explained"],
    updated: "2026-10-05",
  },
  {
    slug: "svg-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "advanced",
    navLabel: "SVG / vector",
    cardBlurb: "Infinite resolution vector SVG export for designers and print shops.",
    title: "SVG QR Code Generator: Free Vector QR Codes",
    description: "Export clean, scalable vector SVG QR codes. Infinitely sharp for billboards, brochures, and laser engraving. Free, private, no registration required.",
    h1: "SVG QR code generator",
    lede: "Generate lightweight, mathematically precise vector SVG QR codes. Scale from a business card to a highway billboard without losing a single pixel of sharpness.",
    keywords: ["svg qr code generator", "vector qr code", "qr code vector free", "scalable qr code", "qr code eps svg"],
    steps: [
      { name: "Input information", text: "Type your URL, text, or Wi-Fi information." },
      { name: "Refine vector styling", text: "Adjust quiet zones, corners, and color settings." },
      { name: "Download SVG", text: "Download a clean standalone .svg file ready for Figma, Illustrator, or web embedding." },
    ],
    sections: [
      {
        heading: "Why professionals demand vector SVG",
        body: [
          "Unlike raster image formats like PNG or JPG that become blurry or pixelated when enlarged, SVG files contain mathematical path definitions. You can scale an SVG to any size — whether for a 20mm stamp or a 10-meter vinyl banner — with absolute, crisp perfection.",
          "Our SVG output uses combined single-path strings, making the file ultra-compact (typically under 4 KB) and easy to edit in Adobe Illustrator, Inkscape, or Figma.",
        ],
      },
    ],
    tips: [
      "Open the downloaded SVG in Figma or Illustrator to apply custom print spot colors.",
      "Use crispEdges rendering mode for razor-sharp laser cutting and engraving.",
    ],
    faqs: [
      { q: "Is the SVG compatible with Adobe Illustrator?", a: "Yes. It opens cleanly in Illustrator, Inkscape, CorelDraw, and Figma without nested bloat." },
      { q: "Can I embed the SVG directly in HTML?", a: "Yes. The SVG code can be pasted directly into website templates or React components." },
      { q: "Does the SVG include the quiet zone margin?", a: "Yes, the viewBox encompasses the specified quiet zone margin." },
    ],
    relatedGuides: ["qr-code-size-for-print", "qr-code-design-best-practices"],
    updated: "2026-10-05",
  },
  {
    slug: "print-qr-code-generator",
    kind: "feature",
    type: "url",
    openPanel: "advanced",
    navLabel: "Print-ready",
    cardBlurb: "300/600 DPI PNG with embedded physical size and vector PDF with crop marks.",
    title: "Print-Ready QR Code Generator: High-Res 300 & 600 DPI",
    description: "Create print-quality QR codes at 300 or 600 DPI with exact physical dimensions in cm/inches, embedded pHYs metadata, and vector PDF with crop marks.",
    h1: "Print-ready QR code generator",
    lede: "Professional export for print shops and prepress. Get exact physical sizing in centimeters or inches, 300/600 DPI metadata, and vector PDFs with trim crop marks.",
    keywords: ["print qr code generator", "high resolution qr code", "300 dpi qr code", "600 dpi qr code", "qr code for print"],
    steps: [
      { name: "Input your data", text: "Enter your URL, vCard, or network information." },
      { name: "Click 'Print-ready export'", text: "Choose your physical print size (e.g. 3 cm business card, 5 cm flyer) and target resolution (300 or 600 DPI)." },
      { name: "Download PDF or high-res PNG", text: "Export a vector PDF with printer crop marks or a high-DPI PNG with embedded dimension metadata." },
    ],
    sections: [
      {
        heading: "Eliminate print shop scaling mistakes",
        body: [
          "A common printing disaster happens when a design file is placed into Word or InDesign without DPI metadata, causing it to print at an accidental, unreadable size. Our print engine embeds standard PNG `pHYs` chunks (pixels per meter), so printing software automatically detects the correct physical dimensions.",
          "For commercial print workflows, our vector PDF export includes standard 0.15mm hairline crop marks and bleed margins.",
        ],
      },
    ],
    tips: [
      "Follow the 10:1 distance rule: a code scanned from 50 cm away should be at least 5 cm wide.",
      "Never print a QR code smaller than 2 cm (0.8 inches) on paper.",
      "Always print a test proof on your office printer before approving an expensive print run.",
    ],
    faqs: [
      { q: "What is the difference between 300 DPI and 600 DPI?", a: "300 DPI is standard commercial print quality for brochures and flyers. 600 DPI is ultra-sharp quality for fine art, micro-labels, and offset plates." },
      { q: "Do the PDF exports have crop marks?", a: "Yes, you can toggle 'Printer crop marks' to include 4-corner trim lines for paper cutters." },
      { q: "Are print exports free?", a: "Yes, completely free with no paywalls or print limitations." },
    ],
    relatedGuides: ["qr-code-size-for-print", "qr-code-error-correction-explained"],
    updated: "2026-10-05",
  },
];
