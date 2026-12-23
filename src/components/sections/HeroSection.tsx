/**
 * Objetivo: oferecer orçamento direto antes da primeira interação.
 * Dependências: dados da casa, link de WhatsApp e cena assíncrona.
 * Estado/Fallback: o servidor entrega a chamada e a imagem com espaço reservado.
 * Manutenção: preservar a ordem visual da roda no celular e o CTA no HTML inicial.
 */
import { business } from "@/data/paraiso";
import { demoContactHref } from "@/lib/whatsapp";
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
        <p className="mt-4 max-w-[48ch] text-on-surface-variant">Cuidado completo para o seu carro em {business.city}, com demonstração de atendimento pelo WhatsApp.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={demoContactHref} className="action gap-3 bg-primary px-5 hover:bg-primary-deep">
            Simular orçamento no WhatsApp
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
          </a>
          <a href="#servicos" className="action border border-outline-variant bg-surface-container px-5 hover:bg-surface-container-high">Ver serviços</a>
        </div>
      </div>
      <div className="dial order-first mx-auto w-full max-w-[min(40svh,400px)] lg:order-last lg:max-w-none">
        <ScrollWheel />
        {/* O SVG já vem no HTML e não depende do download de Three ou do WebP. */}
        <div className="wheel-loader" aria-hidden="true">
          <svg viewBox="-52 -52 104 104" width="100" height="100" fill="none">
            <circle r="48" stroke="#45454b" strokeWidth="5" strokeDasharray="4 2"/>
            <circle r="41" stroke="#18181d" strokeWidth="10"/>
            <circle r="35" stroke="#ef4444" strokeWidth="2"/>
            {[0,72,144,216,288].map(angle => (
              <path key={angle} transform={`rotate(${angle})`} d="M-4 -7 -12 -31 -8 -33 0 -17 8 -33 12 -31 4 -7Z" fill="#dedee4"/>
            ))}
            <circle r="9" fill="#18181d" stroke="#aaaab0" strokeWidth="2"/>
            <circle r="4" fill="#ef4444"/>
          </svg>
          <span>Carregando</span>
        </div>
      </div>
    </section>
  );
}
