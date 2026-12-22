import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ServiceWorkerRegister } from "@/components/shahzada/ServiceWorkerRegister";
import { SHARE_IMAGE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const TITLE = "Shahzada Taste Point — Lari Adda, Farooka | شہزادہ ٹیسٹ پوائنٹ";
const DESCRIPTION =
  "Shahzada Taste Point at Main Road, Lari Adda, Farooka: صبح کا ناشتہ breakfast, burgers & fast food, biryani and rice specials. Free home delivery in Farooka. Order on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Shahzada Taste Point",
  },
  description: DESCRIPTION,
  applicationName: "Shahzada Taste Point",
  keywords: [
    "Shahzada Taste Point",
    "شہزادہ ٹیسٹ پوائنٹ",
    "Lari Adda Farooka",
    "لاری اڈہ فروکہ",
    "restaurant Farooka",
    "breakfast Farooka",
    "biryani Farooka",
    "burgers Farooka",
    "home delivery Farooka",
    "food Lari Adda Sial Dholka Road",
  ],
  category: "restaurant",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "Shahzada",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: TITLE,
    description:
      "Breakfast thali, burgers & fast food, biryani and rice specials at Lari Adda, Farooka. Order on WhatsApp with free home delivery in Farooka.",
    type: "website",
    locale: "en_PK",
    alternateLocale: ["ur_PK"],
    siteName: "Shahzada Taste Point",
    url: "/",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Breakfast thali, burgers & fast food, biryani and rice specials at Lari Adda, Farooka. Order on WhatsApp with free home delivery in Farooka.",
    images: [SHARE_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#241A6B",
  width: "device-width",
  initialScale: 1,
};

const LANG_BOOTSTRAP = `(function(){try{var l=localStorage.getItem('stp-lang');if(l!=='ur'&&l!=='en'){l=(navigator.language||'').toLowerCase().indexOf('ur')===0?'ur':'en';}var d=document.documentElement;d.lang=l==='ur'?'ur-PK':'en';d.dir=l==='ur'?'rtl':'ltr';}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOTSTRAP }} />
      </head>
      <body>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
