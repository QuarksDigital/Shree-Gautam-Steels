import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import CraftStory from "@/components/sections/CraftStory";
import ProductRange from "@/components/sections/ProductRange";
import WhyPartner from "@/components/sections/WhyPartner";
import Numbers from "@/components/sections/Numbers";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Enquiry from "@/components/sections/Enquiry";
import JsonLd from "@/components/seo/JsonLd";
import { getProducts } from "@/lib/product-service";
import { FAQS } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  offerCatalogSchema,
  webPageSchema,
} from "@/lib/seo";

/**
 * Title, description and the full Open Graph / Twitter block are inherited from
 * the root layout — only the canonical is route-specific. Re-declaring
 * `openGraph` here would replace the inherited object wholesale and drop
 * og:site_name / og:type / og:locale.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const products = await getProducts();
  const breadcrumb = breadcrumbSchema("/", [{ name: "Home", path: "/" }]);

  return (
    <div className="select-none">
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <CraftStory />
        <ProductRange products={products} />
        <WhyPartner />
        <Numbers />
        <Testimonials />
        <Faq />
        <Enquiry />
      </main>
      <Footer />

      <JsonLd
        id="ld-home"
        data={graph(
          webPageSchema({
            path: "/",
            name: SITE.titleDefault,
            description: SITE.description,
            breadcrumbId: breadcrumb["@id"],
          }),
          breadcrumb,
          offerCatalogSchema(products),
          faqSchema([...FAQS]),
        )}
      />
    </div>
  );
}
