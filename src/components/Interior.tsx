"use client";

import CloseButton from "./CloseButton";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";

const Dashboard = dynamic(() => import("./Dashboard"), { ssr: false });
const pairs = ["Painel", "Porta-copos"];

// A montagem original já traz os rótulos. Uma janela por par conserva a
// comparação mesmo com os diferentes ângulos das fotos do porta-copos.
function Pair({ index, large = false }: { index: number; large?: boolean }) {
  return (
    <span className="relative block aspect-[720/578] overflow-hidden rounded-card">
      <Image src="/images/antes-depois/interior.jpeg" width={720} height={1280}
        alt={`${pairs[index]} antes à esquerda e depois à direita`}
        sizes={large ? "(max-width: 760px) 94vw, 720px" : "(max-width: 767px) 92vw, 546px"}
        className="absolute left-0 h-auto w-full" style={{
          top: index ? "-112.2%" : "-5%",
          // A junção da montagem tem um adesivo entre os dois pares.
          maskImage: index ? "radial-gradient(ellipse 11% 2.4% at 48% 50%, transparent 94%, black 100%)" : undefined,
        }} />
    </span>
  );
}

export default function Interior() {
  const scan = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  return (
    <section className="shell pb-16" aria-labelledby="interior">
      <h2 id="interior" className="display mb-7"><span className="kicker">Interior do carro</span>Antes e depois</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {pairs.map((name, index) => (
          <button key={name} aria-haspopup="dialog" className="group cursor-zoom-in rounded-card text-left"
            onClick={event => { event.currentTarget.focus(); setSelected(index); dialog.current?.showModal(); }}>
            <Pair index={index} />
            <span className="mt-3 flex items-center justify-between font-display text-xl font-bold">
              {name}<span className="text-small text-primary-bright motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">Ampliar ↗</span>
            </span>
          </button>
        ))}
      </div>
      <button className="action mt-6 cursor-pointer gap-3 bg-primary px-6 hover:bg-primary-deep" aria-haspopup="dialog"
        onClick={() => { setShow(true); scan.current?.showModal(); }}>Explorar painel em 3D <span aria-hidden="true">↗</span></button>
      <dialog ref={scan} aria-label="Raio X ilustrativo do painel" onClose={() => setShow(false)}
        className="m-auto w-[min(95vw,720px,93svh)] rounded-card border border-outline-variant bg-surface text-white backdrop:bg-black/90">
        {show && <Dashboard close={() => scan.current?.close()} />}
      </dialog>
      <dialog ref={dialog} aria-label="Antes e depois do interior" className="m-auto w-[min(94vw,720px,96svh)] rounded-card bg-surface text-white backdrop:bg-black/90">
        <div className="flex items-center justify-between px-4 py-2">
          <strong aria-live="polite">{pairs[selected]}</strong>
          <CloseButton label="Fechar foto" onClick={() => dialog.current?.close()} />
        </div>
        <Pair index={selected} large />
        <button className="action w-full cursor-pointer" onClick={() => setSelected(1-selected)}>Ver {pairs[1-selected].toLowerCase()} →</button>
      </dialog>
    </section>
  );
}
