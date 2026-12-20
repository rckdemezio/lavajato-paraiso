import { business } from "@/data/paraiso";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center gap-6 px-gutter py-section">
      <p className="font-mono text-small text-primary-bright">{business.name}</p>
      <h1 className="uppercase">Lavagem e borracharia no mesmo lugar</h1>
      <p className="text-on-surface-variant">{business.address}</p>
      <p className="font-mono text-small">Aberto todos os dias, das {business.interval}</p>
      <a className="rounded-button bg-whatsapp px-5 py-4 font-bold hover:bg-green-800" href={buildWhatsAppUrl()}>
        Pedir orçamento no WhatsApp
      </a>
    </main>
  );
}
