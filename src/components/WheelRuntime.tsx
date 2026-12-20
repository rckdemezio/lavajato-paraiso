"use client";

import { useEffect, useRef } from "react";
import { ParaisoScene } from "@/three/ParaisoScene";
import type { WheelProps } from "./Wheel";

export default function WheelRuntime({ stage, progress }: WheelProps) {
  const host = useRef<HTMLDivElement>(null);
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
      active.current = null;
      scene.dispose();
      canvas.remove();
    }
    try {
      slot.append(canvas);
      canvas.addEventListener("webglcontextlost", release);
      scene.init(canvas);
      active.current = scene;
      return release;
    } catch {
      release();
    }
  }, []);

  useEffect(() => {
    active.current?.setStage(stage, progress);
  }, [stage, progress]);

  return <div ref={host} className="absolute inset-0" />;
}
