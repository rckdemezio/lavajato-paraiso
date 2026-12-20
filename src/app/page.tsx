import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import { business, confirmedServices } from "@/data/paraiso";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { env } from "@/lib/env";

export default function Home() {
  const highlight = confirmedServices.find(service => service.highlight);
  return (
    <>
      <SiteHeader quote={buildWhatsAppUrl()} />
      <main>
        <HeroSection />
        <section id="servicos" className="border-t border-outline-variant">
          <div className="shell py-section">
            <h2 className="uppercase">Serviços</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {confirmedServices.map(service => (
                <li key={service.id} className="flex flex-col rounded-card border border-outline-variant bg-surface-container p-5">
                  <span className="font-mono text-xs text-on-surface-variant">{service.pricingNote}</span>
                  <h3 className="my-3">{service.title}</h3>
                  <p className="mb-4 text-small text-on-surface-variant">{service.summary}</p>
                  <a className="mt-auto py-2 text-small font-bold text-primary-bright" href={buildWhatsAppUrl({ serviceSlug: service.slug })}>Pedir no WhatsApp ↗</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {highlight && (
          <section id="diferencial" className="shell pb-section">
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-card border border-primary-container bg-[radial-gradient(ellipse_at_top_right,#410002,#111115)] p-6">
              <div>
                <p className="mb-2 font-mono text-small text-on-primary-container">Diferencial da casa</p>
                <h2>Lavamos banco de couro e estofado</h2>
              </div>
              <a className="action bg-primary px-5 hover:bg-primary-deep" href={buildWhatsAppUrl({ serviceSlug: highlight.slug })}>Avaliar no WhatsApp</a>
            </div>
          </section>
        )}
        <ProcessSection />
        <section id="localizacao" className="shell py-section">
          <h2 className="uppercase">Localização</h2>
          <address className="my-4 not-italic text-on-surface-variant">{business.address}</address>
          <a className="action border border-outline-variant px-5" href={env.mapsUrl}>Abrir no mapa</a>
        </section>
      </main>
    </>
  );
}
