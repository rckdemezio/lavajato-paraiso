/**
 * Objetivo: permitir que o cliente peça uma avaliação pelo serviço escolhido.
 * Dependências: catálogo confirmado e mensagens centralizadas de WhatsApp.
 * Estado/Fallback: HTML estático, sem tempo ou destaque quando ausentes.
 * Manutenção: associar novos desenhos ao slug e preservar o filtro de confirmação.
 */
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
  return (
    <section id="servicos" aria-labelledby="catalogo" className="border-t border-outline-variant">
      <div className="shell py-section">
        <h2 id="catalogo" className="mb-7 uppercase">Serviços</h2>
        <div className="grid gap-6 lg:grid-cols-4 lg:gap-4">
          {(["lava-jato", "borracharia"] as const).map(category => {
            const items = confirmedServices.filter(item => item.category === category);
            const wash = category === "lava-jato";
            return items.length > 0 && (
              <div key={category} className={wash ? "flex flex-col lg:col-span-3" : "flex flex-col"}>
                <h3 className="mb-4 flex items-center gap-4 after:h-px after:grow after:bg-outline-variant">
                  {wash ? "Lava Jato" : "Borracharia"}
                </h3>
                <ul className={wash ? "grid grow gap-4 md:grid-cols-3" : "grid grow gap-4"}>
                  {items.map(item => (
                    <li key={item.id} className={`flex flex-col rounded-card border bg-surface-container p-5 ${item.highlight ? "feature" : "border-outline-variant"}`}>
                      <div className="mb-5 flex items-center justify-between">
                        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round" strokeLinecap="round" className="text-primary-bright">
                          <path d={icons[item.slug] ?? icons["lavagem-simples"]} />
                        </svg>
                        {item.highlight && <span className="rounded-badge bg-primary-container px-2 py-1 text-xs text-on-primary-container">Diferencial</span>}
                      </div>
                      <h4 className="font-display text-xl leading-6 font-bold">{item.title}</h4>
                      <p className="mt-2 mb-5 text-small text-on-surface-variant">{item.summary}</p>
                      {item.estimatedTime && <p className="mb-3 font-mono text-small">{item.estimatedTime}</p>}
                      <span className="mt-auto self-start rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 text-xs text-on-surface-variant">{item.pricingNote}</span>
                      <a className="action mt-4 border border-outline-variant bg-surface-container-high hover:bg-primary" href={buildWhatsAppUrl({ serviceSlug: item.slug })}>
                        Pedir no WhatsApp<span className="sr-only"> para {item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        {highlight && (
          <div id="diferencial" className="feature mt-section flex flex-wrap items-center justify-between gap-5 rounded-card border p-6 md:p-9">
            <div>
              <p className="mb-2 font-mono text-small text-on-primary-container">Diferencial da casa</p>
              <h3 className="text-headline-lg">Lavamos banco de couro e estofado</h3>
            </div>
            <a className="action bg-primary px-5 hover:bg-primary-deep" href={buildWhatsAppUrl({ serviceSlug: highlight.slug })}>Avaliar no WhatsApp</a>
          </div>
        )}
      </div>
    </section>
  );
}
