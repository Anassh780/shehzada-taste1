export type Lang = "en" | "ur";

export const LANG_STORAGE_KEY = "stp-lang";

const en = {
  code: "en",
  switchLabel: "Switch to Urdu",
  switchText: "اردو",
  header: {
    navAria: "Page sections",
    board: "Board",
    breakfast: "Breakfast",
    burgers: "Fast Food",
    rice: "Rice & Specials",
    findUs: "Find Us",
    backToTop: "back to top",
    yourTicket: "Your Ticket",
    openTicket: (count: number) =>
      `Open Your Ticket, ${count} ${count === 1 ? "item" : "items"}`,
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    plate: "The Tastiest Stop at Lari Adda",
    titleFirst: "Shahzada",
    titleSecond: "Taste Point",
    paragraph:
      "Breakfast thali, burgers off the griddle, and biryani plates on the main road at Lari Adda, Farooka. Build your ticket below and send it on WhatsApp.",
    orderWhatsApp: "Order on WhatsApp",
    seeMenu: "See Menu",
    badgeDelivery: "Free home delivery",
    badgeBreakfast: "صبح کا ناشتہ · breakfast line",
    imageAlt:
      "Spread of zinger burger, biryani, samosas, naan, chana and dahi bhallay on an enamel tray",
    plateBadge: "Lari Adda · Farooka",
  },
  board: {
    eyebrow: "Departures · Three Stops",
    heading: "Pick your stop, then board",
    route: "Route: Lari Adda → Farooka",
    listAria: "Menu stops",
    hint: "Tap a stop to jump to its menu · prices in Pakistani rupees",
  },
  breakfast: {
    plate: "Stop 01 · Sunrise",
    heading: "Breakfast",
    intro:
      "Fresh morning plates straight from the counter. Tap a dish on the thali — prices are not printed, so ask on WhatsApp.",
    thaliAria: (dish: string) => `Show ${dish}`,
    nowOnThali: (step: number, total: number) =>
      `Now on the thali · ${step} of ${total}`,
    ask: "Ask price on WhatsApp",
    note: "No printed prices for breakfast — the counter quotes fresh.",
  },
  burgers: {
    plate: "Stop 02 · Griddle",
    heading: "Burgers & Fast Food",
    intro:
      "Tear a ticket — every price is in rupees. The + button adds the item to Your Ticket.",
    empty: "No burgers or fast food are listed right now.",
    askMenu: "Ask today's menu on WhatsApp",
  },
  rice: {
    plate: "Stop 03 · Handi",
    heading: "Rice & Specials",
    intro:
      "Biryani straight from the handi, plus dahi bhallay and fruit chaat. Plates are priced in rupees.",
    empty: "No rice or specials are listed right now.",
    askMenu: "Ask today's menu on WhatsApp",
  },
  delivery: {
    plate: "Free Home Delivery",
    heading: "We ride it to your door.",
    body: "Free home delivery on orders from Farooka. Build your ticket, add your name and address, and send it on WhatsApp — our rider takes it from Lari Adda.",
    cta: "Build your ticket",
    freeBadge: "Delivery: Free",
    photoAlt:
      "Illustration of a delivery rider on a motorbike with a truck-art patterned box at sunset",
    from: "Lari Adda",
    via: "Main Road · Farooka",
    to: "Your door",
    routeAria:
      "A delivery rider travels from Lari Adda along the route to your door as you scroll.",
    hint: "Scroll the page — the rider moves along the Lari Adda route.",
  },
  findUs: {
    plate: "Find Us · Final Stop",
    heading: "Look for Lari Adda.",
    photoAlt:
      "Illustration of a hand-painted bus at a roadside stop with a chai arch at sunrise",
    imagePlate: "Main Road · Lari Adda",
    name: "Shahzada Taste Point",
    addressLine1: "Main Road,",
    addressLine2: "Lari Adda, Farooka",
    body: "On the main road at Lari Adda, Farooka. Tap the button to open directions in Google Maps.",
    maps: "Open in Google Maps",
    call: (phone: string) => `Call ${phone}`,
  },
  footer: {
    logoAlt: "Shahzada Taste Point logo",
    urduName: "شہزادہ ٹیسٹ پوائنٹ",
    blurb:
      "The tastiest stop at Lari Adda. Breakfast, burgers & fast food, and rice & specials on the main road at Farooka.",
    orderHeading: "Order & ask",
    findHeading: "Find & follow",
    address: "Main Road, Lari Adda, Farooka, Pakistan",
    whatsapp: "Message on WhatsApp",
    facebookFind: "Find us on Facebook",
    facebookPage: "Shahzada Taste Point on Facebook",
    roles: {
      ordersAshraf: "Orders · M. Ashraf",
      ordersAsif: "Orders · Asif Mujtaba",
      breakfast: "Breakfast line",
    },
    copyright: "© 2026 Shahzada Taste Point · Lari Adda, Farooka",
    prices: "Prices in Pakistani rupees",
  },
  sticky: {
    aria: "Quick contact",
    call: "Call shop",
    callAria: (phone: string) => `Call shop: Shahzada Taste Point, ${phone}`,
    whatsapp: "WhatsApp",
  },
  ticketBar: {
    aria: "Your Ticket summary",
    summary: (count: number) =>
      `Your Ticket · ${count} ${count === 1 ? "item" : "items"}`,
    send: "Send Order",
    sendAria: (total: string) =>
      `Send order — review Your Ticket, total ${total}`,
  },
  counter: {
    quantityAria: (name: string) => `Quantity for ${name}`,
    removeOne: (name: string) => `Remove one ${name}`,
    addOne: (name: string) => `Add one ${name}`,
  },
  sheet: {
    brand: "Shahzada Taste Point · Lari Adda",
    titleEmpty: "Your Ticket",
    titleSend: "Send your order",
    closeAria: "Close Your Ticket",
    emptyTitle: "Your Ticket is empty",
    emptyBody:
      "Pick a stop from the board and tap + on a burger, biryani or special to add it here. Breakfast prices are asked on WhatsApp.",
    emptyCta: "Browse the three stops",
    each: "each",
    remove: "Remove",
    removeAria: (name: string) => `Remove ${name} from Your Ticket`,
    total: (count: number) =>
      `Total · ${count} ${count === 1 ? "item" : "items"}`,
    freeDelivery: "Free home delivery",
    nameLabel: "Your name",
    namePlaceholder: "e.g. Ahmed Khan",
    addressLabel: "Delivery address",
    addressPlaceholder: "House, street or landmark, Farooka",
    nameError: "Please enter the name for this order.",
    addressError: "Please add a house, street or landmark.",
    itemsError: "Some items in this ticket are not valid.",
    formError: "Order details could not be read.",
    reload: "Reload menu and page",
    submit: "Send Order on WhatsApp",
    submitting: "Saving your order…",
    saved: (id: string) =>
      `Order ${id} saved. WhatsApp opened with your ticket. If it did not open, tap Send Order again.`,
    unsaved:
      "WhatsApp opened with your ticket. The shop's order record could not be reached from this browser, so keep the WhatsApp message as your record.",
    disclaimer:
      "WhatsApp opens with your items, total, name and address. The shop saves your order details for its delivery record. No payment is taken on this site.",
    clear: "Clear ticket",
  },
};

export type Copy = typeof en;

const ur: Copy = {
  code: "ur",
  switchLabel: "Switch to English",
  switchText: "English",
  header: {
    navAria: "صفحے کے حصے",
    board: "بورڈ",
    breakfast: "ناشتہ",
    burgers: "فاسٹ فوڈ",
    rice: "چاول و اسپیشل",
    findUs: "ہماری جگہ",
    backToTop: "اوپر جائیں",
    yourTicket: "آپ کا ٹکٹ",
    openTicket: (count) => `آپ کا ٹکٹ کھولیں، ${count} اشیاء`,
    openMenu: "مینو کھولیں",
    closeMenu: "مینو بند کریں",
  },
  hero: {
    plate: "لاری اڈے کا سب سے مزیدار پڑاؤ",
    titleFirst: "شہزادہ",
    titleSecond: "ٹیسٹ پوائنٹ",
    paragraph:
      "لاری اڈہ، فروکہ کی مین روڈ پر ناشتے کی تھالی، توے سے گرم برگر اور بریانی کی پلیٹیں۔ نیچے اپنا ٹکٹ بنائیں اور واٹس ایپ پر بھیجیں۔",
    orderWhatsApp: "واٹس ایپ پر آرڈر کریں",
    seeMenu: "مینو دیکھیں",
    badgeDelivery: "مفت گھر تک ڈیلیوری",
    badgeBreakfast: "صبح کا ناشتہ · ناشتہ لائن",
    imageAlt: "تھالی پر زنگر برگر، بریانی، سموسے، نان، چنے اور دہی بھلے",
    plateBadge: "لاری اڈہ · فروکہ",
  },
  board: {
    eyebrow: "روانگیاں · تین پڑاؤ",
    heading: "اپنا پڑاؤ چنیں، پھر سوار ہوں",
    route: "روٹ: لاری اڈہ ← فروکہ",
    listAria: "مینو کے پڑاؤ",
    hint: "کسی پڑاؤ پر ٹیپ کریں اور اس کا مینو دیکھیں · قیمتیں پاکستانی روپوں میں",
  },
  breakfast: {
    plate: "پڑاؤ 01 · طلوع",
    heading: "ناشتہ",
    intro:
      "صبح کی تازہ پلیٹیں سیدھی کاؤنٹر سے۔ تھالی پر کسی ڈش پر ٹیپ کریں — قیمتیں مقرر نہیں، واٹس ایپ پر پوچھیں۔",
    thaliAria: (dish) => `${dish} دکھائیں`,
    nowOnThali: (step, total) => `تھالی میں · ${total} میں سے ${step}`,
    ask: "واٹس ایپ پر قیمت پوچھیں",
    note: "ناشتے کی کوئی چھپی قیمت نہیں — کاؤنٹر تازہ قیمت بتاتا ہے۔",
  },
  burgers: {
    plate: "پڑاؤ 02 · توا",
    heading: "برگر اور فاسٹ فوڈ",
    intro:
      "ٹکٹ چیر لیں — ہر قیمت روپوں میں ہے۔ + بٹن سے چیز آپ کے ٹکٹ میں شامل ہو جاتی ہے۔",
    empty: "اس وقت کوئی برگر یا فاسٹ فوڈ درج نہیں۔",
    askMenu: "آج کا مینو واٹس ایپ پر پوچھیں",
  },
  rice: {
    plate: "پڑاؤ 03 · ہانڈی",
    heading: "چاول اور اسپیشل",
    intro:
      "ہانڈی سے سیدھی بریانی، ساتھ دہی بھلے اور فروٹ چاٹ۔ پلیٹوں کی قیمتیں روپوں میں ہیں۔",
    empty: "اس وقت کوئی چاول یا اسپیشل درج نہیں۔",
    askMenu: "آج کا مینو واٹس ایپ پر پوچھیں",
  },
  delivery: {
    plate: "مفت گھر تک ڈیلیوری",
    heading: "ہم آپ کے دروازے تک لاتے ہیں۔",
    body: "فروکہ کے اندر آرڈرز پر مفت ہوم ڈیلیوری۔ اپنا ٹکٹ بنائیں، نام اور پتہ لکھیں اور واٹس ایپ پر بھیجیں — ہمارا رائیڈر لاری اڈے سے پہنچا دیتا ہے۔",
    cta: "اپنا ٹکٹ بنائیں",
    freeBadge: "ڈیلیوری: مفت",
    photoAlt:
      "غروب آفتاب میں ٹرک آرٹ ڈبے کے ساتھ موٹر سائیکل پر ڈیلیوری رائیڈر",
    from: "لاری اڈہ",
    via: "مین روڈ · فروکہ",
    to: "آپ کا دروازہ",
    routeAria:
      "اسکرول کرنے پر ڈیلیوری رائیڈر لاری اڈے سے آپ کے دروازے تک سفر کرتا ہے۔",
    hint: "صفحہ اسکرول کریں — رائیڈر لاری اڈے کے روٹ پر آگے بڑھتا ہے۔",
  },
  findUs: {
    plate: "ہماری جگہ · آخری پڑاؤ",
    heading: "لاری اڈے پر تشریف لائیں۔",
    photoAlt:
      "طلوع آفتاب میں چائے کے محراب والے سڑک کنارے پڑاؤ پر ہاتھ سے پینٹ کی گئی بس",
    imagePlate: "مین روڈ · لاری اڈہ",
    name: "شہزادہ ٹیسٹ پوائنٹ",
    addressLine1: "مین روڈ،",
    addressLine2: "لاری اڈہ، فروکہ",
    body: "فروکہ میں لاری اڈے کی مین روڈ پر۔ گوگل میپس میں راستہ کھولنے کے لیے بٹن دبائیں۔",
    maps: "گوگل میپس میں کھولیں",
    call: (phone) => `\u2066${phone}\u2069 پر کال کریں`,
  },
  footer: {
    logoAlt: "شہزادہ ٹیسٹ پوائنٹ کا لوگو",
    urduName: "شہزادہ ٹیسٹ پوائنٹ",
    blurb:
      "لاری اڈے کا سب سے مزیدار پڑاؤ۔ فروکہ کی مین روڈ پر ناشتہ، برگر اور فاسٹ فوڈ، اور چاول و اسپیشل۔",
    orderHeading: "آرڈر اور پوچھ گچھ",
    findHeading: "ہماری جگہ اور فالو کریں",
    address: "مین روڈ، لاری اڈہ، فروکہ، پاکستان",
    whatsapp: "واٹس ایپ پر پیغام بھیجیں",
    facebookFind: "ہمیں فیس بک پر تلاش کریں",
    facebookPage: "شہزادہ ٹیسٹ پوائنٹ فیس بک پر",
    roles: {
      ordersAshraf: "آرڈرز · ایم اشرف",
      ordersAsif: "آرڈرز · آصف مجتبیٰ",
      breakfast: "ناشتہ لائن",
    },
    copyright: "© 2026 شہزادہ ٹیسٹ پوائنٹ · لاری اڈہ، فروکہ",
    prices: "قیمتیں پاکستانی روپوں میں",
  },
  sticky: {
    aria: "فوری رابطہ",
    call: "دکان پر کال کریں",
    callAria: (phone) => `دکان پر کال کریں: شہزادہ ٹیسٹ پوائنٹ، ${phone}`,
    whatsapp: "واٹس ایپ",
  },
  ticketBar: {
    aria: "آپ کے ٹکٹ کا خلاصہ",
    summary: (count) => `آپ کا ٹکٹ · ${count} اشیاء`,
    send: "آرڈر بھیجیں",
    sendAria: (total) => `آرڈر بھیجیں — آپ کا ٹکٹ دیکھیں، کل ${total}`,
  },
  counter: {
    quantityAria: (name) => `${name} کی تعداد`,
    removeOne: (name) => `${name} ایک کم کریں`,
    addOne: (name) => `${name} ایک زیادہ کریں`,
  },
  sheet: {
    brand: "شہزادہ ٹیسٹ پوائنٹ · لاری اڈہ",
    titleEmpty: "آپ کا ٹکٹ",
    titleSend: "اپنا آرڈر بھیجیں",
    closeAria: "آپ کا ٹکٹ بند کریں",
    emptyTitle: "آپ کا ٹکٹ خالی ہے",
    emptyBody:
      "بورڈ سے کوئی پڑاؤ چنیں اور برگر، بریانی یا اسپیشل پر + دبا کر یہاں شامل کریں۔ ناشتے کی قیمتیں واٹس ایپ پر پوچھی جاتی ہیں۔",
    emptyCta: "تینوں پڑاؤ دیکھیں",
    each: "فی عدد",
    remove: "ہٹائیں",
    removeAria: (name) => `${name} کو ٹکٹ سے ہٹائیں`,
    total: (count) => `کل · ${count} اشیاء`,
    freeDelivery: "مفت ہوم ڈیلیوری",
    nameLabel: "آپ کا نام",
    namePlaceholder: "مثلاً احمد خان",
    addressLabel: "ڈیلیوری کا پتہ",
    addressPlaceholder: "گھر، گلی یا نشانی، فروکہ",
    nameError: "براہ کرم اس آرڈر کا نام لکھیں۔",
    addressError: "براہ کرم گھر، گلی یا نشانی لکھیں۔",
    itemsError: "اس ٹکٹ کی کچھ اشیاء درست نہیں ہیں۔",
    formError: "آرڈر کی تفصیل پڑھی نہیں جا سکی۔",
    reload: "مینو اور صفحہ دوبارہ لوڈ کریں",
    submit: "واٹس ایپ پر آرڈر بھیجیں",
    submitting: "آپ کا آرڈر محفوظ ہو رہا ہے…",
    saved: (id) =>
      `آرڈر ${id} محفوظ ہو گیا۔ واٹس ایپ آپ کے ٹکٹ کے ساتھ کھل گیا۔ اگر نہ کھلا ہو تو دوبارہ آرڈر بھیجیں دبائیں۔`,
    unsaved:
      "واٹس ایپ آپ کے ٹکٹ کے ساتھ کھل گیا۔ اس براؤزر سے دکان کا آرڈر ریکارڈ نہیں پہنچ سکا، اس لیے واٹس ایپ پیغام کو اپنا ریکارڈ رکھیں۔",
    disclaimer:
      "واٹس ایپ میں آپ کی اشیاء، کل، نام اور پتہ کھل جاتا ہے۔ دکان آپ کے آرڈر کی تفصیل ڈیلیوری ریکارڈ کے لیے محفوظ کرتی ہے۔ اس سائٹ پر کوئی ادائیگی نہیں لی جاتی۔",
    clear: "ٹکٹ صاف کریں",
  },
};

export const COPY: Record<Lang, Copy> = { en, ur };

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ur";
}

export function dirFor(lang: Lang): "ltr" | "rtl" {
  return lang === "ur" ? "rtl" : "ltr";
}

export function htmlLangFor(lang: Lang): string {
  return lang === "ur" ? "ur-PK" : "en";
}
