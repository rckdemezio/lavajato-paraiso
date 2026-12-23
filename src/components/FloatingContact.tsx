"use client";

import { useEffect, useRef } from "react";

export default function FloatingContact({ href }: { href: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const button = link.current;
    if (!button) return;
    const obstacles = Array.from(document.querySelectorAll("main a, main input, main iframe, main button, main h1, main h2, main h3, main h4, main p, main address, main li span, footer"));
    let frame = 0;
    function check() {
      if (!button) return;
      const box = button.getBoundingClientRect();
      const covered = obstacles.some(node => {
        const r = node.getBoundingClientRect();
        return r.top < box.bottom + 10 && r.bottom > box.top - 10 &&
          r.left < box.right + 10 && r.right > box.left - 10;
      });
      // A visibilidade preserva as dimensões para o próximo teste de colisão.
      button.style.visibility = covered ? "hidden" : "visible";
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(check);
    };
    const bounds = new ResizeObserver(schedule);
    bounds.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    check();
    return () => {
      bounds.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a ref={link} href={href} aria-label="Simular orçamento no WhatsApp"
      className="invisible fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-12 place-items-center rounded-full bg-whatsapp text-white motion-safe:hover:scale-105">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
        <path fillRule="evenodd" d="M12 1a10.7 10.7 0 0 0-9.32 16L1 23l6.16-1.62A10.7 10.7 0 1 0 12 1Zm0 2a8.7 8.7 0 1 1-4.54 16.12l-3.6.95.98-3.47A8.7 8.7 0 0 1 12 3Z"/>
        <path d="M8 6.8q.8-.2 1.1.5l1 2.3q.2.4-.2.9l-.7.8q1.1 2.2 3.8 3.2l1-1.2q.3-.4.9-.1l2.2 1q.5.2.3.9c-.3 1.8-2.2 2.3-3.7 1.9-3.4-.9-7.3-4.6-7.3-7.6q0-1.7 1.6-2.6Z"/>
      </svg>
    </a>
  );
}
