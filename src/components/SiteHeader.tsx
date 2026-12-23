"use client";

import { useEffect, useRef, useState } from "react";
import CloseButton from "./CloseButton";
import BrandMark from "./BrandMark";

const links = [
  ["servicos", "Serviços"], ["processo", "Processo"],
  ["diferencial", "Diferencial"], ["localizacao", "Localização"],
];

function Navigation({ close }: { close?: () => void }) {
  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-1 lg:flex-row lg:gap-7">
      {links.map(([id, label], index) => (
        <a key={id} href={`#${id}`} onClick={close} className="nav-link relative flex items-center gap-4 py-3 text-small font-medium">
          {close && <span aria-hidden="true" className="font-mono text-xs text-primary-bright">0{index+1}</span>}
          {label}
          {close && <span aria-hidden="true" className="ml-auto text-lg">↘</span>}
        </a>
      ))}
    </nav>
  );
}

export default function SiteHeader({ quote }: { quote: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
      <div className="shell flex h-20 items-center justify-between gap-2">
        <BrandMark />
        <div className="hidden lg:block"><Navigation /></div>
        <div className="flex items-center gap-2">
          <a href={quote} className="action bg-primary px-2 text-xs hover:bg-primary-deep sm:px-5 sm:text-small">Simular orçamento</a>
          <button type="button" aria-label="Abrir menu" aria-controls="menu" aria-expanded={open}
            onClick={(event) => { event.currentTarget.focus(); dialog.current?.showModal(); setOpen(true); }}
            className="burger grid size-11 cursor-pointer place-content-center gap-[5px] rounded-button border border-outline-variant bg-surface-container lg:hidden">
            <span /><span /><span />
          </button>
        </div>
      </div>
      {/* showModal torna o fundo inerte e restaura o foco no acionador ao fechar com Esc. */}
      <dialog ref={dialog} id="menu" aria-label="Menu" onClose={() => setOpen(false)}
        className="drawer m-0 ml-auto max-h-none w-[min(92vw,390px)] max-w-none rounded-bl-3xl border border-outline-variant bg-surface p-6 text-white backdrop:bg-black/75"
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientY > rect.bottom) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a");
          const first = items[0], last = items[items.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}>
        <div className="mb-5 flex items-center justify-between">
          <span className="kicker !mb-0">Paraíso</span>
          <CloseButton label="Fechar menu" onClick={() => dialog.current?.close()} />
        </div>
        <Navigation close={() => dialog.current?.close()} />
        <a className="action mt-6 w-full gap-3 bg-primary" href={quote} onClick={() => dialog.current?.close()}>Simular orçamento <span aria-hidden="true">↗</span></a>
      </dialog>
    </header>
  );
}
