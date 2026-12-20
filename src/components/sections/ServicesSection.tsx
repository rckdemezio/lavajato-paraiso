/**
 * Objetivo: permitir que o cliente peça uma avaliação pelo serviço escolhido.
 * Dependências: catálogo confirmado e mensagens centralizadas de WhatsApp.
 * Estado/Fallback: HTML estático, sem tempo ou destaque quando ausentes.
 * Manutenção: associar novos desenhos ao slug e preservar o filtro de confirmação.
 */
import Image from "next/image";
import { Upholstery } from "../Photos";
import Interior from "../Interior";
import { confirmedServices } from "@/data/paraiso";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const icons: Record<string, string> = {
  "lavagem-simples": "M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM9 15q0 3 3 3",
  "lavagem-completa": "M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6m-3 12v5m-2.5-2.5h5",
  "estofado-couro": "M5 3h4v5H5zM6 8v2m-2 0h5l2 6h8a2 2 0 0 1 2 2v2H8q-2 0-2-2zM9 20v2m9-2v2",
  "vulcanizacao-interna": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2",
};

export default function ServicesSection() {
  const highlight = confirmedServices.find(service => service.highlight);
  const wash = confirmedServices.filter(item => item.category === "lava-jato");
  const repairs = confirmedServices.filter(item => item.category === "borracharia");
  const notice = <p className="text-small text-on-surface-variant">Orçamento na avaliação, sem compromisso</p>;
  return (
    <>
      <div className="stripe">
        <ul className="shell flex flex-wrap justify-between gap-3 py-5 font-mono text-xs uppercase sm:text-small">
          {["Palmeira dos Índios • AL", "Segunda a domingo", "Lava Jato e Borracharia"].map(fact =>
            <li key={fact} className="flex items-center gap-3"><span aria-hidden="true" className="text-primary-bright">✦</span>{fact}</li>)}
        </ul>
      </div>
      <section id="servicos" className="shell py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <h2 className="display"><span className="kicker">Serviços</span>Lava Jato</h2>
          {notice}
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {wash.map(item => (
            <li key={item.id} className={`wash flex flex-col rounded-card border bg-surface-container p-6 ${item.highlight ? "feature" : "border-outline-variant"}`}>
              <div className="mb-6 flex items-center justify-between">
                <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round" className="text-primary-bright">
                  <path d={icons[item.slug] ?? icons["lavagem-simples"]} />
                </svg>
                {item.highlight && <span className="rounded-badge bg-primary-container px-2 py-1 text-xs text-on-primary-container">Diferencial</span>}
              </div>
              <h3>{item.title}</h3>
              <p className="mt-2 mb-5 text-on-surface-variant">{item.summary}</p>
              {item.estimatedTime && <p className="mb-3 font-mono text-small">{item.estimatedTime}</p>}
              <a className="quote mt-auto" href={buildWhatsAppUrl({ serviceSlug: item.slug })}>
                Pedir no WhatsApp<span className="sr-only"> para {item.title}</span><span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Interior />
      {highlight && (
        <section id="diferencial" className="feature border-y">
          <div className="shell grid items-center gap-8 py-12 md:grid-cols-2">
            <div>
              <h2 className="display"><span className="kicker">Diferencial da casa</span>Lavamos banco de couro e estofado</h2>
              <p className="my-5 text-on-surface-variant">Peça uma avaliação presencialmente ou pelo WhatsApp.</p>
              <a className="action bg-primary px-5 hover:bg-primary-deep" href={buildWhatsAppUrl({ serviceSlug: highlight.slug })}>Avaliar no WhatsApp</a>
            </div>
            <Upholstery />
          </div>
        </section>
      )}
      {repairs.length > 0 && (
        <section id="borracharia" className="shell grid items-center gap-5 py-12 md:grid-cols-2">
          <div id="tire-wheel" aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[460px]">
            <Image src="/images/roda.webp" alt="" fill unoptimized sizes="(min-width:768px) 460px, 100vw"/>
          </div>
          <div>
            <h2 className="kicker">Borracharia</h2>
            {repairs.map(item => (
              <div key={item.id}>
                <h3 className="display">{item.title}</h3>
                <p className="mt-4 mb-2">{item.summary}</p>
                {item.estimatedTime && <p>{item.estimatedTime}</p>}
                <a className="quote" href={buildWhatsAppUrl({ serviceSlug: item.slug })}>Pedir no WhatsApp<span className="sr-only"> para {item.title}</span><span aria-hidden="true">↗</span></a>
              </div>
            ))}
            {notice}
          </div>
        </section>
      )}
    </>
  );
}
