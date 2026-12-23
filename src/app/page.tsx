import type { Metadata } from "next";
import { Gallery } from "@/components/Photos";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import LocationFaqSection, { SiteFooter } from "@/components/sections/LocationFaqSection";
import FloatingContact from "@/components/FloatingContact";
import { business } from "@/data/paraiso";
import { demoContactHref } from "@/lib/whatsapp";
import { env } from "@/lib/env";

const title = `${business.name} | Demonstração`;
const description = `Lavagem de carros, estofados e bancos de couro e vulcanização por dentro em uma página demonstrativa. Dados de contato e endereço fictícios.`;
const image = { url: new URL("/images/emblema.png", env.siteUrl).href, alt: title };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: env.siteUrl },
  openGraph: { type: "website", locale: "pt_BR", siteName: business.name, title, description, url: env.siteUrl, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: business.name,
  url: env.siteUrl,
  image: image.url,
  description,
};

export default function Home() {
  const quote = demoContactHref;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-surface focus:p-3">Pular para o conteúdo</a>
      <SiteHeader quote={quote} />
      <main id="conteudo">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <Gallery />
        <LocationFaqSection />
      </main>
      <FloatingContact href={quote} />
      <SiteFooter />
    </>
  );
}
