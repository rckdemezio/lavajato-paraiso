"use client";

import { useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";

const links = [
  ["servicos", "Serviços"], ["processo", "Processo"],
  ["diferencial", "Diferencial"], ["localizacao", "Localização"],
];

function Navigation({ close }: { close?: () => void }) {
  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-1 lg:flex-row lg:gap-7">
      {links.map(([id, label]) => (
        <a key={id} href={`#${id}`} onClick={close} className="py-3 text-small font-medium hover:text-primary-bright">
          {label}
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
          <a href={quote} className="action bg-primary px-2 text-xs hover:bg-primary-deep sm:px-5 sm:text-small">Pedir orçamento</a>
          <button type="button" aria-label="Abrir menu" aria-controls="menu" aria-expanded={open}
            onClick={(event) => { event.currentTarget.focus(); dialog.current?.showModal(); setOpen(true); }}
            className="grid size-11 cursor-pointer place-items-center rounded-button border border-outline-variant bg-surface-container lg:hidden">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 5h16M2 10h16M2 15h16" />
            </svg>
          </button>
        </div>
      </div>
      {/* showModal torna o fundo inerte e restaura o foco no acionador ao fechar com Esc. */}
      <dialog ref={dialog} id="menu" aria-label="Menu" onClose={() => setOpen(false)}
        className="m-auto w-80 rounded-card border border-outline-variant bg-surface-container p-6 text-white backdrop:bg-black/80"
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a");
          const first = items[0], last = items[items.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}>
        <button className="mb-3 min-h-11 cursor-pointer font-bold" onClick={() => dialog.current?.close()}>Fechar menu ×</button>
        <Navigation close={() => dialog.current?.close()} />
      </dialog>
    </header>
  );
}
