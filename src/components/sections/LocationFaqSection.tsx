/**
 * Objetivo: facilitar a chegada e esclarecer dúvidas antes do contato.
 * Dependências: dados comerciais, URL validada do mapa e acordeão.
 * Estado/Fallback: endereço, telefone e links estão no HTML mesmo sem WebGL.
 * Manutenção: manter os horários e o telefone sincronizados com o JSON-LD.
 */
import Image from "next/image";
import { business } from "@/data/paraiso";
import { env } from "@/lib/env";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import Faq from "../Faq";
import Map from "../Map";

function Details() {
  return (
    <div className="space-y-3 text-on-surface-variant">
      <address className="max-w-[44ch] not-italic">{business.address}</address>
      <p>Segunda a domingo, das <span className="font-mono text-small text-white">{business.interval}</span></p>
    </div>
  );
}

export default function LocationFaqSection() {
  return (
    <div className="shell grid gap-section py-section lg:grid-cols-2">
      <section id="localizacao" aria-labelledby="onde">
        <h2 id="onde" className="mb-5 uppercase">Localização</h2>
        <Details />
        <Map />
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="action bg-primary px-5 hover:bg-primary-deep" href={env.mapsUrl}>Abrir no mapa</a>
          <a className="action gap-2 border border-outline-variant bg-surface-container px-5 hover:bg-surface-container-high" href={`tel:+${business.number}`}>Ligar <span className="font-mono text-xs">{business.phone}</span></a>
        </div>
      </section>
      <section aria-labelledby="duvidas">
        <h2 id="duvidas" className="uppercase">Dúvidas frequentes</h2>
        <Faq />
      </section>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="shell flex flex-col items-start gap-6 py-10 md:flex-row md:items-center">
        <div className="relative size-32 shrink-0 overflow-hidden rounded-full">
          <Image src="/images/lava-jato.jpeg" alt={business.name} fill sizes="200px"
            className="origin-center translate-y-[5%] scale-[1.49] object-cover object-center" />
        </div>
        <Details />
        <div className="flex flex-col items-start gap-3 md:ml-auto">
          <a className="action border border-outline-variant px-5 hover:bg-surface-container-high" href={buildWhatsAppUrl()}>Chamar no WhatsApp</a>
          <a className="action gap-2 border border-outline-variant px-5 hover:bg-surface-container-high" href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Lava Jato Paraíso (abre em nova aba)">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <path d="M17.5 6.5h.01" />
            </svg>
            Instagram
          </a>
        </div>
      </div>
      <div className="border-t border-outline-variant">
        <div className="shell py-4 text-center text-xs text-on-surface-variant">
          Desenvolvido por{" "}
          <a href="https://github.com/rckdemezio" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2">
            Henrique Demézio
          </a>
        </div>
      </div>
    </footer>
  );
}
