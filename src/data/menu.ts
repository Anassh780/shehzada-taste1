/**
 * Fixture data transcribed from the shop's printed menu and breakfast banner.
 * Prices are exactly as supplied; breakfast has no set price and is quoted on WhatsApp.
 * Image crops come from the owner's attachments; generated images are marked by filename.
 */
import type { Lang } from "@/lib/i18n";

export type StopId = "breakfast" | "burgers" | "rice";

export type PhotoAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BreakfastDish = {
  id: string;
  urdu: string;
  name: string;
  gloss: string;
  glossUr: string;
  note: string;
  noteUr: string;
  image: PhotoAsset;
};

export type PricedItem = {
  id: string;
  name: string;
  nameUr?: string;
  price: number;
  stop: "burgers" | "rice";
  itemCode: string;
  note?: string;
  noteUr?: string;
  image?: PhotoAsset;
};

export type BoardStop = {
  id: StopId;
  number: string;
  name: string;
  nameUr: string;
  urdu?: string;
  line: string;
  lineUr: string;
  target: `#${StopId}`;
  meta: string;
  metaUr: string;
};

export const SHOP = {
  name: "Shahzada Taste Point",
  urdu: "شہزادہ ٹیسٹ پوائنٹ",
  taglineUrdu: "لذت اور معیار میں ایک نئی جدت کے ساتھ",
  addressLine: "Main Road, Lari Adda, Farooka",
  shortAddress: "Lari Adda, Farooka",
  whatsAppNumber: "923005487475",
  whatsAppDisplay: "0300-5487475",
  heroMessage:
    "Assalam-o-Alaikum Shahzada Taste Point! I'd like to order from Lari Adda, Farooka.",
  heroMessageUr:
    "السلام علیکم شہزادہ ٹیسٹ پوائنٹ! میں لاری اڈہ، فروکہ سے آرڈر کرنا چاہتا ہوں۔",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shahzada%20Taste%20Point%2C%20Main%20Road%2C%20Lari%20Adda%2C%20Farooka",
  facebookName: "Shahzada Taste Point Farooka",
  facebookSearchUrl:
    "https://www.facebook.com/search/top?q=Shahzada%20Taste%20Point%20Farooka",
  contacts: [
    {
      role: "Orders · M. Ashraf",
      roleKey: "ordersAshraf",
      name: "M. Ashraf",
      display: "0300-5487475",
      tel: "+923005487475",
    },
    {
      role: "Orders · Asif Mujtaba",
      roleKey: "ordersAsif",
      name: "Asif Mujtaba",
      display: "0307-7272257",
      tel: "+923077272257",
    },
    {
      role: "Breakfast line",
      roleKey: "breakfast",
      name: "Breakfast line",
      display: "0300-8708562",
      tel: "+923008708562",
    },
  ],
} as const;

export function isFacebookPageUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "facebook.com" && host !== "m.facebook.com") return false;
    const path = url.pathname.replace(/\/+$/, "");
    return path.length > 1 && !path.startsWith("/search") && !path.startsWith("/sharer");
  } catch {
    return false;
  }
}

const configuredFacebookPage = (process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "").trim();

/**
 * The shop's own Facebook page, only when a page URL is configured through
 * NEXT_PUBLIC_FACEBOOK_URL. A search URL is never treated as a verified page.
 */
export const FACEBOOK_PAGE_URL: string | null = isFacebookPageUrl(
  configuredFacebookPage,
)
  ? configuredFacebookPage
  : null;

export const BREAKFAST_DISHES: BreakfastDish[] = [
  {
    id: "chawal",
    urdu: "چاول",
    name: "Chawal",
    gloss: "Rice & chickpea plate",
    glossUr: "چاول اور چنوں کی پلیٹ",
    note: "Yellow rice and chickpeas with onion.",
    noteUr: "زرد چاول اور چنے، پیاز کے ساتھ۔",
    image: {
      src: "/images/dish-chawal.webp",
      alt: "Plate of chawal with yellow rice, chickpeas and onion",
      width: 240,
      height: 127,
    },
  },
  {
    id: "chana",
    urdu: "چنے",
    name: "Chane",
    gloss: "Chickpea curry",
    glossUr: "چنوں کا سالن",
    note: "Chickpea curry topped with coriander and onion.",
    noteUr: "چنوں کا سالن، ہرا دھنیا اور پیاز اوپر۔",
    image: {
      src: "/images/dish-chana.webp",
      alt: "Bowl of chane chickpea curry with coriander and onion",
      width: 240,
      height: 120,
    },
  },
  {
    id: "murgh-chana",
    urdu: "مرغ چنے",
    name: "Murgh Chane",
    gloss: "Chicken & chickpea curry",
    glossUr: "چکن اور چنوں کا سالن",
    note: "Chicken leg in a chickpea curry.",
    noteUr: "چنوں کے سالن میں چکن ٹانگ۔",
    image: {
      src: "/images/dish-murgh-chana.webp",
      alt: "Bowl of murgh chane with a chicken leg and chickpeas",
      width: 240,
      height: 142,
    },
  },
  {
    id: "naan",
    urdu: "نان",
    name: "Naan",
    gloss: "Stacked flatbread",
    glossUr: "گرم نان کا ڈھیر",
    note: "Griddled flatbread, stacked warm.",
    noteUr: "تازہ گرم نان، ڈھیر لگا کر۔",
    image: {
      src: "/images/dish-naan.webp",
      alt: "Stack of warm griddled naan bread",
      width: 240,
      height: 158,
    },
  },
  {
    id: "beef-paye",
    urdu: "بیف پائے",
    name: "Beef Paye",
    gloss: "Beef trotter curry",
    glossUr: "بیف پائے کا سالن",
    note: "Beef paye in a rich curry with herb garnish.",
    noteUr: "بیف پائے کا بھرپور سالن، ہری بھوتی کے ساتھ۔",
    image: {
      src: "/images/dish-beef-paye.webp",
      alt: "Bowl of beef paye curry with herb garnish",
      width: 240,
      height: 159,
    },
  },
];

export const FAST_FOOD_ITEMS: PricedItem[] = [
  {
    id: "zinger-burger",
    name: "Zinger Burger",
    nameUr: "زنگر برگر",
    price: 300,
    stop: "burgers",
    itemCode: "FF-01",
  },
  {
    id: "zinger-shawarma",
    name: "Zinger Shawarma",
    nameUr: "زنگر شوارما",
    price: 300,
    stop: "burgers",
    itemCode: "FF-02",
  },
  {
    id: "chicken-egg-burger",
    name: "Chicken Egg Burger",
    nameUr: "چکن ایگ برگر",
    price: 250,
    stop: "burgers",
    itemCode: "FF-03",
  },
  {
    id: "double-egg-burger",
    name: "Double Egg Burger",
    nameUr: "ڈبل ایگ برگر",
    price: 200,
    stop: "burgers",
    itemCode: "FF-04",
  },
  {
    id: "chicken-burger",
    name: "Chicken Burger",
    nameUr: "چکن برگر",
    price: 200,
    stop: "burgers",
    itemCode: "FF-05",
  },
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    nameUr: "چکن شوارما",
    price: 150,
    stop: "burgers",
    itemCode: "FF-06",
    image: {
      src: "/images/dish-shawarma.webp",
      alt: "Chicken shawarma wraps with chicken pieces and vegetables",
      width: 198,
      height: 150,
    },
  },
  {
    id: "shami-burger",
    name: "Shami Burger",
    nameUr: "شامی برگر",
    price: 150,
    stop: "burgers",
    itemCode: "FF-07",
  },
  {
    id: "chicken-sandwich",
    name: "Chicken Sandwich",
    nameUr: "چکن سینڈوچ",
    price: 70,
    stop: "burgers",
    itemCode: "FF-08",
  },
  {
    id: "chicken-samosa",
    name: "Chicken Samosa",
    nameUr: "چکن سموسہ",
    price: 50,
    stop: "burgers",
    itemCode: "FF-09",
  },
  {
    id: "samosa-plate",
    name: "Samosa Plate",
    nameUr: "سموسہ پلیٹ",
    price: 120,
    stop: "burgers",
    itemCode: "FF-10",
    image: {
      src: "/images/dish-samosa.webp",
      alt: "Plate of golden samosas with green chutney",
      width: 208,
      height: 128,
    },
  },
];

export const RICE_SPECIALS_ITEMS: PricedItem[] = [
  {
    id: "biryani-full",
    name: "Biryani Full",
    nameUr: "بریانی فل",
    price: 250,
    stop: "rice",
    itemCode: "RS-01",
    note: "Full plate",
    noteUr: "پوری پلیٹ",
    image: {
      src: "/images/dish-biryani.webp",
      alt: "Plate of chicken biryani with spiced rice and chicken",
      width: 240,
      height: 195,
    },
  },
  {
    id: "biryani-half",
    name: "Biryani Half",
    nameUr: "بریانی ہاف",
    price: 200,
    stop: "rice",
    itemCode: "RS-02",
    note: "Half plate",
    noteUr: "آدھی پلیٹ",
    image: {
      src: "/images/dish-biryani.webp",
      alt: "Plate of chicken biryani with spiced rice and chicken",
      width: 240,
      height: 195,
    },
  },
  {
    id: "dahi-bhallay",
    name: "Dahi Bhallay",
    nameUr: "دہی بھلے",
    price: 150,
    stop: "rice",
    itemCode: "RS-03",
    image: {
      src: "/images/dish-dahi-bhallay.webp",
      alt: "Bowl of dahi bhallay topped with yogurt, chutney and herbs",
      width: 204,
      height: 126,
    },
  },
  {
    id: "fruit-chaat",
    name: "Fruit Chaat",
    nameUr: "فروٹ چاٹ",
    price: 200,
    stop: "rice",
    itemCode: "RS-04",
    image: {
      src: "/images/dish-fruit-chaat.webp",
      alt: "Bowl of fruit chaat with banana, apple, grapes and kiwi",
      width: 208,
      height: 130,
    },
  },
];

export const ALL_PRICED_ITEMS: PricedItem[] = [
  ...FAST_FOOD_ITEMS,
  ...RICE_SPECIALS_ITEMS,
];

export const PRICED_ITEM_MAP: Record<string, PricedItem> = Object.fromEntries(
  ALL_PRICED_ITEMS.map((item) => [item.id, item]),
);

export function itemName(
  item: { name: string; nameUr?: string },
  lang: Lang,
): string {
  return lang === "ur" ? (item.nameUr ?? item.name) : item.name;
}

export function itemNote(
  item: { note?: string; noteUr?: string },
  lang: Lang,
): string | undefined {
  return lang === "ur" ? (item.noteUr ?? item.note) : item.note;
}

export function buildBoardStops(items: PricedItem[]): BoardStop[] {
  const burgers = items.filter((item) => item.stop === "burgers");
  const rice = items.filter((item) => item.stop === "rice");

  const highest = burgers[0]
    ? burgers.reduce((best, item) => (item.price > best.price ? item : best))
    : null;
  const lowest = burgers[0]
    ? burgers.reduce((best, item) => (item.price < best.price ? item : best))
    : null;
  const burgerLine =
    burgers.length === 0 || !highest || !lowest
      ? "Ask today's burgers and rolls on WhatsApp"
      : highest.id === lowest.id
        ? `${highest.name} ${highest.price}`
        : `${highest.name} ${highest.price} down to ${lowest.name} ${lowest.price}`;
  const burgerLineUr =
    burgers.length === 0 || !highest || !lowest
      ? "آج کے برگر اور رول واٹس ایپ پر پوچھیں"
      : highest.id === lowest.id
        ? `${itemName(highest, "ur")} ${highest.price}`
        : `${itemName(highest, "ur")} ${highest.price} سے ${itemName(lowest, "ur")} ${lowest.price} تک`;
  const burgerMeta =
    burgers.length === 1 ? "1 ticket" : `${burgers.length} tickets`;
  const burgerMetaUr = `${burgers.length} ٹکٹ`;

  const riceNames = Array.from(
    new Set(rice.map((item) => item.name.replace(/ (Full|Half)$/i, ""))),
  );
  const riceNamesUr = Array.from(
    new Set(
      rice.map((item) =>
        (item.nameUr ?? item.name).replace(/ (فل|ہاف)$/, ""),
      ),
    ),
  );
  const riceLine =
    riceNames.length === 0
      ? "Ask today's rice and specials on WhatsApp"
      : riceNames.join(", ");
  const riceLineUr =
    riceNamesUr.length === 0
      ? "آج کے چاول اور اسپیشل واٹس ایپ پر پوچھیں"
      : riceNamesUr.join("، ");
  const riceMeta =
    rice.length === 1 ? "1 plate" : `${rice.length} plates`;
  const riceMetaUr = `${rice.length} پلیٹ`;

  return [
    {
      id: "breakfast",
      number: "01",
      name: "Breakfast",
      nameUr: "ناشتہ",
      urdu: "صبح کا ناشتہ",
      line: "Chawal, chane, naan & beef paye — ask price on WhatsApp",
      lineUr: "چاول، چنے، نان اور بیف پائے — قیمت واٹس ایپ پر پوچھیں",
      target: "#breakfast",
      meta: "Ask price",
      metaUr: "قیمت پوچھیں",
    },
    {
      id: "burgers",
      number: "02",
      name: "Burgers & Fast Food",
      nameUr: "برگر اور فاسٹ فوڈ",
      line: burgerLine,
      lineUr: burgerLineUr,
      target: "#burgers",
      meta: burgerMeta,
      metaUr: burgerMetaUr,
    },
    {
      id: "rice",
      number: "03",
      name: "Rice & Specials",
      nameUr: "چاول اور اسپیشل",
      line: riceLine,
      lineUr: riceLineUr,
      target: "#rice",
      meta: riceMeta,
      metaUr: riceMetaUr,
    },
  ];
}

export const BOARD_STOPS: BoardStop[] = buildBoardStops(ALL_PRICED_ITEMS);

export function formatRs(amount: number, lang: Lang = "en"): string {
  const value = amount.toLocaleString("en-US");
  return lang === "ur" ? `${value} روپے` : `Rs ${value}`;
}

export function whatsAppLink(message: string): string {
  return `https://wa.me/${SHOP.whatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export function heroWhatsAppLink(lang: Lang = "en"): string {
  return whatsAppLink(lang === "ur" ? SHOP.heroMessageUr : SHOP.heroMessage);
}

export function breakfastAskLink(
  dish: BreakfastDish,
  lang: Lang = "en",
): string {
  const message =
    lang === "ur"
      ? `السلام علیکم شہزادہ ٹیسٹ پوائنٹ! صبح کا ناشتہ میں ${dish.urdu} کی قیمت کیا ہے؟`
      : `Assalam-o-Alaikum Shahzada Taste Point! What is the price for ${dish.name} (${dish.urdu}) from صبح کا ناشتہ?`;
  return whatsAppLink(message);
}

export type OrderLine = {
  name: string;
  quantity: number;
  lineTotal: number;
};

export function buildOrderText(input: {
  name: string;
  address: string;
  lines: OrderLine[];
  lang?: Lang;
}): string {
  const lang = input.lang ?? "en";
  const total = input.lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const itemLines = input.lines.map(
    (line) =>
      `- ${line.name} × ${line.quantity} = ${formatRs(line.lineTotal, lang)}`,
  );

  if (lang === "ur") {
    return [
      "السلام علیکم شہزادہ ٹیسٹ پوائنٹ!",
      "",
      "میں یہ آرڈر دینا چاہتا ہوں:",
      ...itemLines,
      "",
      `کل: ${formatRs(total, "ur")}`,
      `نام: ${input.name.trim()}`,
      `پتہ: ${input.address.trim()}`,
      "",
      "شہزادہ ٹیسٹ پوائنٹ کی ویب سائٹ سے بھیجا گیا۔",
    ].join("\n");
  }

  return [
    "Assalam-o-Alaikum Shahzada Taste Point!",
    "",
    "I'd like to place an order:",
    ...itemLines,
    "",
    `Total: ${formatRs(total)}`,
    `Name: ${input.name.trim()}`,
    `Address: ${input.address.trim()}`,
    "",
    "Sent from the Shahzada Taste Point website.",
  ].join("\n");
}
