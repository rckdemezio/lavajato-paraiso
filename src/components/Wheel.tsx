"use client";

import { afterPaint } from "@/lib/afterPaint";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SceneStage } from "@/three/contract";

const Runtime = dynamic(() => import("./WheelRuntime").catch(() => () => null), { ssr: false });

export interface WheelProps {
  target?: string;
  stage: SceneStage;
  progress: number;
}

/** A imagem permanece montada durante o download e em caso de perda do WebGL. */
export default function Wheel(props: WheelProps) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let cancel: (() => void) | undefined;
    const events = ["touchstart", "pointerdown", "scroll", "keydown", "wheel"];
    // Em telas menores, o WebP cobre a fase de leitura sem disputar CPU
    // com a hidratação. A página de diagnóstico ainda inicia imediatamente.
    let requested = !document.getElementById("inicio") || window.innerWidth >= 768 || window.scrollY > 0;
    const activate = () => {
      requested = true;
      for (const name of events) window.removeEventListener(name, activate);
      if (motion.matches && window.WebGL2RenderingContext) setEnabled(true);
    };
    const check = () => {
      cancel?.();
      if (!motion.matches || !window.WebGL2RenderingContext) {
        setEnabled(false);
        return;
      }
      // Reserva uma pintura completa para o texto e os links antes de importar Three.
      cancel = afterPaint(() => {
        if (requested || window.scrollY > 0) activate();
        else for (const name of events) window.addEventListener(name, activate, { passive: true });
      });
    };
    check();
    motion.addEventListener("change", check);
    return () => {
      cancel?.();
      for (const name of events) window.removeEventListener(name, activate);
      motion.removeEventListener("change", check);
    };
  }, []);

  return (
    <div aria-hidden="true" className="wheel relative aspect-square w-full bg-[radial-gradient(closest-side,#93000b99,transparent)]">
      <Image src="/images/roda.webp" alt="" loading="eager" fill unoptimized sizes="(max-width: 640px) 100vw, 600px" />
      {enabled && <Runtime {...props} />}
    </div>
  );
}
