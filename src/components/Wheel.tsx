"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SceneStage } from "@/three/contract";

const Runtime = dynamic(() => import("./WheelRuntime").catch(() => () => null), { ssr: false });

export interface WheelProps {
  stage: SceneStage;
  progress: number;
}

/** A imagem permanece montada durante o download e em caso de perda do WebGL. */
export default function Wheel(props: WheelProps) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const check = () => setEnabled(motion.matches && !!window.WebGL2RenderingContext);
    check();
    motion.addEventListener("change", check);
    return () => motion.removeEventListener("change", check);
  }, []);

  return (
    <div aria-hidden="true" className="wheel relative aspect-square w-full bg-[radial-gradient(closest-side,#93000b99,transparent)]">
      <Image src="/images/roda.webp" alt="" fill unoptimized sizes="(max-width: 640px) 100vw, 600px" />
      {enabled && <Runtime {...props} />}
    </div>
  );
}
