/**
 * Objetivo: oferecer orçamento direto antes da primeira interação.
 * Dependências: dados da casa, link de WhatsApp e cena assíncrona.
 * Estado/Fallback: o servidor entrega a chamada e a imagem com espaço reservado.
 * Manutenção: preservar a ordem visual da roda no celular e o CTA no HTML inicial.
 */
import { business } from "@/data/paraiso";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import ScrollWheel from "../ScrollWheel";

export default function HeroSection() {
  return (
    <section id="inicio" aria-labelledby="titulo" className="hero shell grid items-center gap-4 pb-section lg:grid-cols-[.96fr_1.04fr] lg:py-section">
      <div className="relative z-10">
        <p className="mb-4 flex items-center gap-2 font-mono text-xs text-on-surface-variant sm:text-small">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-primary-bright">
            <circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>
          </svg>
          Aberto todos os dias, das {business.interval}
        </p>
        <h1 id="titulo" className="max-w-[22ch] text-balance uppercase">Lavagem e borracharia <span className="inline-block text-primary-bright">no mesmo lugar</span></h1>
        <p className="mt-4 max-w-[48ch] text-on-surface-variant">Cuidado completo para o seu carro em Palmeira dos Índios, com atendimento direto no WhatsApp.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={buildWhatsAppUrl()} className="action gap-3 bg-primary px-5 hover:bg-primary-deep">
            Pedir orçamento no WhatsApp
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
          </a>
          <a href="#servicos" className="action border border-outline-variant bg-surface-container px-5 hover:bg-surface-container-high">Ver serviços</a>
        </div>
      </div>
      <div className="dial order-first mx-auto w-full max-w-[min(40svh,400px)] lg:order-last lg:max-w-none">
        <ScrollWheel />
      </div>
    </section>
  );
}
