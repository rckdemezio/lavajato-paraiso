"use client";

import { useEffect, useState } from "react";
import { afterPaint } from "@/lib/afterPaint";
import Wheel, { type WheelProps } from "./Wheel";
import { processSteps } from "@/data/paraiso";

const initial: WheelProps = { stage: "hero", progress: 0 };

export default function ScrollWheel() {
  const [pose, setPose] = useState(initial);
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const process = document.getElementById("processo");
    if (!process) return;

    async function connect(section: HTMLElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const list = section.querySelector("ol")!;
          const steps = list.querySelectorAll("li");
          section.classList.add("interactive");
          // Um intervalo contínuo também cobre saltos por âncora e rolagem reversa.
          // O limite inferior mantém a última etapa acessível em telas altas.
          let readingStart = 0;
          let readingEnd = 1;
          function update(trigger: { progress: number }) {
            if (trigger.progress === 0) {
              setPose(initial);
              steps.forEach(step => step.removeAttribute("aria-current"));
              return;
            }
            const position = (window.scrollY - readingStart) / (readingEnd - readingStart);
            const scaled = gsap.utils.clamp(0, 1, position) * steps.length;
            const index = Math.min(Math.floor(scaled), steps.length - 1);
            steps.forEach((step, i) => {
              if (i === index) step.setAttribute("aria-current", "step");
              else step.removeAttribute("aria-current");
            });
            setPose({ stage: processSteps[index].stage, progress: scaled - index });
          }
          ScrollTrigger.create({
            trigger: section, start: "top 95%", end: "clamp(bottom 25%)",
            onUpdate: update,
            onRefresh(trigger) {
              // No celular a roda ocupa o alto da tela. A linha de leitura
              // fica abaixo dela, enquanto no desktop fica ao centro.
              const line = window.innerHeight * (window.innerWidth < 768 ? .66 : .51);
              readingStart = list.getBoundingClientRect().top + window.scrollY - line;
              readingEnd = Math.max(readingStart + 1,
                Math.min(readingStart + list.offsetHeight, trigger.end));
              update(trigger);
            },
          });
          let frame = 0;
          const resize = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => ScrollTrigger.refresh());
          };
          window.addEventListener("resize", resize);
          const bounds = new ResizeObserver(resize);
          bounds.observe(section);
          return () => {
            window.removeEventListener("resize", resize);
            bounds.disconnect();
            cancelAnimationFrame(frame);
            section.classList.remove("interactive");
            steps.forEach(step => step.removeAttribute("aria-current"));
            if (!cancelled) setPose(initial);
          };
        });
      }, section);
      cleanup = () => { media.revert(); context.revert(); };
    }

    // A lista já existe no HTML. Antecipamos o download apenas quando
    // o visitante se aproxima da seção ou entra diretamente pela âncora.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      connect(process).catch(() => { if (!cancelled) setPose(initial); });
    }, { rootMargin: "640px" });
    const cancel = afterPaint(() => observer.observe(process));
    return () => { cancelled = true; cancel(); observer.disconnect(); cleanup?.(); };
  }, []);

  return <Wheel {...pose} target={pose.stage === "hero" ? undefined : "process-wheel"} />;
}
