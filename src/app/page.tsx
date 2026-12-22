import { DepartureBoard } from "@/components/shahzada/DepartureBoard";
import { DeliveryRoute } from "@/components/shahzada/DeliveryRoute";
import { FindUs } from "@/components/shahzada/FindUs";
import { Hero } from "@/components/shahzada/Hero";
import { LanguageProvider } from "@/components/shahzada/LanguageProvider";
import { OrderProvider } from "@/components/shahzada/OrderProvider";
import { OrderSheet } from "@/components/shahzada/OrderSheet";
import { RiceStop } from "@/components/shahzada/RiceStop";
import { SiteFooter } from "@/components/shahzada/SiteFooter";
import { SiteHeader } from "@/components/shahzada/SiteHeader";
import { StickyActions } from "@/components/shahzada/StickyActions";
import { ThaliStop } from "@/components/shahzada/ThaliStop";
import { TicketBar } from "@/components/shahzada/TicketBar";
import { TicketStop } from "@/components/shahzada/TicketStop";
import { buildBoardStops } from "@/data/menu";
import { getMenu } from "@/lib/menu-source";
import { restaurantJsonLd } from "@/lib/seo";

export const revalidate = 60;

export default async function HomePage() {
  const { items } = await getMenu();
  const boardStops = buildBoardStops(items);
  const jsonLd = JSON.stringify(restaurantJsonLd()).replace(/</g, "\\u003c");

  return (
    <LanguageProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <OrderProvider items={items}>
        <SiteHeader />
        <main>
          <Hero />
          <DepartureBoard stops={boardStops} />
          <ThaliStop />
          <TicketStop />
          <RiceStop />
          <DeliveryRoute />
          <FindUs />
          <OrderSheet />
        </main>
        <SiteFooter />
        <TicketBar />
        <StickyActions />
      </OrderProvider>
    </LanguageProvider>
  );
}
