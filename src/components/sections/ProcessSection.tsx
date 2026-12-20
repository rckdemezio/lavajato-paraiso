/**
 * Objetivo: apresentar as três etapas confirmadas na ordem do atendimento.
 * Dependências: processSteps e o canvas compartilhado com o hero.
 * Estado/Fallback: a lista permanece legível sem JavaScript e com movimento reduzido.
 * Manutenção: data-stage identifica a pose de câmera de cada item.
 */
import { processSteps } from "@/data/paraiso";

export default function ProcessSection() {
  return (
    <section id="processo" aria-labelledby="como" className="border-y border-outline-variant bg-surface-container-low">
      <div className="shell py-section">
        <h2 id="como" className="mb-6 uppercase">Como funciona</h2>
        <div className="steps">
          <div id="process-wheel" aria-hidden="true" />
          <ol>
            {processSteps.map(({ stage, title, description }, index) => (
              <li key={stage} data-stage={stage} className="flex items-center gap-4 border-t border-outline-variant py-6">
                <span aria-hidden="true" className="font-mono text-headline-md text-primary-bright">0{index+1}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="mt-2 max-w-md text-on-surface-variant">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
