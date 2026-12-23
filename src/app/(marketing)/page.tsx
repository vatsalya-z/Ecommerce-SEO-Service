import { CtaBand } from "@/components/content/cta-band";
import { Hero } from "@/components/home/hero";
import {
  AiSearch, CaseStudies, Industries, Locations, Platforms, Pricing, Problems, Process,
  ProductVisibility, Resources, Services, Testimonials, TrustBar,
} from "@/components/home/sections";
import { JsonLd } from "@/components/schema/json-ld";
import { getStaticPage } from "@/content/registry";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/");

export const metadata = buildMetadata(page);

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <Hero title={page.h1} />
      <TrustBar />
      <Problems />
      <Services />
      <Platforms />
      <Industries />
      <Process />
      <ProductVisibility />
      <AiSearch />
      <CaseStudies />
      <Testimonials />
      <Pricing />
      <Resources />
      <Locations />
      <CtaBand
        title="Ready to Grow Your Ecommerce Store Organically?"
        text="Get a detailed review of your ecommerce website and discover opportunities to improve product visibility, technical performance and organic growth."
      />
    </>
  );
}
