import {
  ALL_PRICED_ITEMS,
  BREAKFAST_DISHES,
  FACEBOOK_PAGE_URL,
  SHOP,
  itemName,
} from "@/data/menu";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SHARE_IMAGE = {
  url: "/generated/hero-feast-1110.webp",
  width: 1110,
  height: 832,
  alt: "Zinger burger, biryani, samosas, naan, chana and dahi bhallay on an enamel tray at Shahzada Taste Point",
};

export function restaurantJsonLd() {
  const priced = (stop: "burgers" | "rice") =>
    ALL_PRICED_ITEMS.filter((item) => item.stop === stop).map((item) => ({
      "@type": "MenuItem",
      name: itemName(item, "ur"),
      alternateName: item.name,
      ...(item.note ? { description: item.note } : {}),
      offers: {
        "@type": "Offer",
        price: item.price,
        priceCurrency: "PKR",
      },
    }));

  const sameAs = FACEBOOK_PAGE_URL ? [FACEBOOK_PAGE_URL] : [];

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: SHOP.name,
    alternateName: [SHOP.urdu, "Shahzada Taste Point Farooka"],
    description:
      "Shahzada Taste Point on Main Road, Lari Adda, Farooka: صبح کا ناشتہ breakfast thali, burgers & fast food, biryani and rice specials. Free home delivery in Farooka; order on WhatsApp.",
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/images/logo-shahzada.webp"),
    image: [
      absoluteUrl("/generated/hero-feast-1110.webp"),
      absoluteUrl("/generated/lari-adda-1280.webp"),
    ],
    telephone: SHOP.contacts[0].tel,
    priceRange: "Rs 50–300",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash on delivery",
    servesCuisine: ["Pakistani", "Fast Food", "Breakfast", "Biryani"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Main Road, Lari Adda",
      addressLocality: "Farooka",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.885318,
      longitude: 72.417232,
    },
    hasMap: SHOP.mapsUrl,
    areaServed: {
      "@type": "Place",
      name: "Farooka, Punjab, Pakistan",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    hasMenu: {
      "@type": "Menu",
      name: "Shahzada Taste Point Menu",
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: "صبح کا ناشتہ — Breakfast",
          description:
            "Breakfast thali: chawal, chane, murgh chane, naan and beef paye. Prices quoted on WhatsApp.",
          hasMenuItem: BREAKFAST_DISHES.map((dish) => ({
            "@type": "MenuItem",
            name: `${dish.urdu} (${dish.name})`,
            description: `${dish.gloss}. ${dish.note}`,
          })),
        },
        {
          "@type": "MenuSection",
          name: "Burgers & Fast Food",
          hasMenuItem: priced("burgers"),
        },
        {
          "@type": "MenuSection",
          name: "Rice & Specials",
          hasMenuItem: priced("rice"),
        },
      ],
    },
  };
}
