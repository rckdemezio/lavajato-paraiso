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
          const tire = document.getElementById("borracharia");

          // Um único relógio de rolagem evita que gatilhos concorrentes mudem
          // o destino do canvas na volta para o topo ou em saltos por âncora.
          let start = 0, end = 1, handoff = 0, tireStart = 0;
          function update() {
            const y = window.scrollY;
            const clamp = gsap.utils.clamp(0, 1);
            let current = -1;
            if (y >= handoff) {
              const scaled = clamp((y - start) / (end - start)) * steps.length;
              current = Math.min(Math.floor(scaled), steps.length - 1);
              setPose({ stage: processSteps[current].stage, progress: scaled - current, target: "process-wheel" });
            } else if (tire && y >= tireStart) {
              setPose({ stage: "tire", progress: clamp((y - tireStart) / Math.max(1, handoff - tireStart)), target: "tire-wheel" });
            } else {
              setPose(initial);
            }
            steps.forEach((step, i) => {
              if (i === current) step.setAttribute("aria-current", "step");
              else step.removeAttribute("aria-current");
            });
          }
          ScrollTrigger.create({
            start: 0, end: "max", onUpdate: update,
            onRefresh(trigger) {
              const height = window.innerHeight;
              tireStart = (tire?.offsetTop ?? 0) - height;
              handoff = section.offsetTop - height * .63;
              start = window.innerWidth < 768 ? section.offsetTop - 110 : list.getBoundingClientRect().top + window.scrollY - height * .51;
              end = Math.max(start + 1, Math.min(start + list.offsetHeight, trigger.end));
              update();
            },
          });
          gsap.fromTo(section.querySelector("h2"), { x: -24 }, {
            x: 0, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top 65%", scrub: true },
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

    // A roda do hero já responde à rolagem sem carregar a biblioteca.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      connect(process).catch(() => { if (!cancelled) setPose(initial); });
    }, { rootMargin: "640px" });
    const cancel = afterPaint(() => observer.observe(document.getElementById("borracharia") ?? process));
    return () => { cancelled = true; cancel(); observer.disconnect(); cleanup?.(); };
  }, []);

  return <Wheel {...pose} />;
}
