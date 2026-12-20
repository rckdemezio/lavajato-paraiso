import type { Metadata } from "next";
import { Gallery } from "@/components/Photos";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import LocationFaqSection, { SiteFooter } from "@/components/sections/LocationFaqSection";
import FloatingContact from "@/components/FloatingContact";
import { business, confirmedServices } from "@/data/paraiso";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { env } from "@/lib/env";

const title = `${business.name} | ${business.city}, AL`;
const description = `Lavagem de carros, estofados e bancos de couro e vulcanização por dentro em ${business.city}. Todos os dias, das ${business.interval}. Peça orçamento no WhatsApp.`;
const image = { url: new URL("/capa.png", env.siteUrl).href, width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: env.siteUrl },
  openGraph: { type: "website", locale: "pt_BR", siteName: business.name, title, description, url: env.siteUrl, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: business.name,
  description,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de lava jato e borracharia",
    itemListElement: confirmedServices.map(service => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.summary },
    })),
  },
  url: env.siteUrl,
  image: image.url,
  telephone: `+${business.number}`,
  sameAs: [business.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street, addressLocality: business.city,
    addressRegion: business.state, addressCountry: "BR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: business.hours.days.map(day => `https://schema.org/${day}`),
    opens: business.hours.opens, closes: business.hours.closes,
  },
};

export default function Home() {
  const quote = buildWhatsAppUrl();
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
