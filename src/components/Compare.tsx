"use client";

import Image from "next/image";
import { useState } from "react";

export default function Compare({ ready }: { ready: boolean }) {
  const [split, setSplit] = useState(50);
  return (
    <div className="relative focus-within:ring-2 focus-within:ring-white aspect-[4/3] overflow-hidden rounded-card bg-surface-container">
      {["Depois", "Antes"].map((label, index) => (
        <div key={label} className="absolute inset-0 grid place-items-center odd:bg-zinc-800 even:bg-zinc-950"
          style={index ? { clipPath: `inset(0 ${100-split}% 0 0)` } : undefined}>
          {ready ? <Image fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover"
            src={`/images/antes-depois/${label.toLowerCase()}.webp`} alt={`${label} da lavagem do estofado`} />
            : process.env.NODE_ENV === "development" && <span className="text-xs">Espaço reservado • sem foto</span>}
          <span className={`absolute top-4 rounded bg-black px-3 py-1 ${index ? "left-4" : "right-4"}`}>{label}</span>
        </div>
      ))}
      <div aria-hidden="true" className="absolute inset-y-0 grid w-px place-items-center bg-white" style={{ left: split+"%" }}>
        <span className="grid size-10 -translate-x-1/2 place-items-center rounded-full bg-white text-black">↔</span>
      </div>
      <input type="range" min="0" max="100" value={split} aria-label="Comparar antes e depois"
        aria-valuetext={`${split}% da foto anterior`} onChange={event => setSplit(event.target.valueAsNumber)}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
    </div>
  );
}
