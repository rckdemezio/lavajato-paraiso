"use client";

import { useEffect, useRef } from "react";
import { ParaisoScene } from "@/three/ParaisoScene";
import type { WheelProps } from "./Wheel";

export default function WheelRuntime({ stage, progress, target }: WheelProps) {
  const host = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement | null>(null);
  const active = useRef<ParaisoScene | null>(null);

  useEffect(() => {
    const slot = host.current;
    if (!slot) return;
    // O Strict Mode remonta efeitos. Cada ciclo precisa de um canvas novo,
    // pois dispose libera explicitamente o contexto anterior.
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full opacity-0";
    const scene = new ParaisoScene();
    function release() {
      canvas.removeEventListener("webglcontextlost", release);
      surface.current = null;
      active.current = null;
      scene.dispose();
      canvas.remove();
    }
    try {
      slot.append(canvas);
      canvas.addEventListener("webglcontextlost", release);
      scene.init(canvas);
      if (canvas.isConnected) surface.current = canvas;
      active.current = scene;
      return release;
    } catch {
      release();
    }
  }, []);

  useEffect(() => {
    // Mover o próprio nó preserva o contexto WebGL e os observadores da cena.
    const slot = target ? document.getElementById(target) : host.current;
    if (slot && surface.current) {
      slot.append(surface.current);
      active.current?.resize();
    }
  }, [target]);

  useEffect(() => {
    const hero = host.current?.closest("#inicio");
    if (!hero || stage !== "hero") {
      active.current?.setStage(stage, progress);
      return;
    }
    // Apenas muda o alvo da câmera. O loop da cena interpola no próximo quadro.
    const rotate = () => active.current?.setStage("hero", window.scrollY / (window.innerHeight * .56));
    rotate();
    window.addEventListener("scroll", rotate, { passive: true });
    return () => window.removeEventListener("scroll", rotate);
  }, [stage, progress]);

  return <div ref={host} className="absolute inset-0" />;
}
