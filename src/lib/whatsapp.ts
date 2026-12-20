import { business, confirmedServices } from "../data/paraiso.ts";
import { env } from "./env.ts";

/** NEXT_PUBLIC_WHATSAPP_NUMBER usa 55 + DDD + número, só dígitos.
 * O contexto identifica a origem do clique sem alterar o texto aprovado.
 * Slugs antigos ou pendentes sempre levam ao orçamento geral.
 */
export function buildWhatsAppUrl({ serviceSlug }: { serviceSlug?: string; context?: string } = {}) {
  const service = confirmedServices.find(({ slug }) => slug === serviceSlug);
  const message = service
    ? `Olá! Quero orçamento para ${service.title}.`
    : `Olá! Quero pedir um orçamento no ${business.name}.`;
  return `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
