"use client";

import { useState } from "react";
import Wheel from "@/components/Wheel";
import type { SceneStage } from "@/three/contract";

const labels = { hero: "Abertura", foam: "Espuma", finish: "Acabamento", tire: "Pneu" };

export default function Controls() {
  const [stage, setStage] = useState<SceneStage>("hero");
  const [progress, setProgress] = useState(0);

  return (
    <>
      <div className="my-5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Etapas">
        {(["hero", "foam", "finish", "tire"] as const).map((key) => (
          <button key={key} aria-pressed={key === stage} onClick={() => setStage(key)}
            className="cursor-pointer rounded-button bg-surface-container-high py-3 aria-pressed:bg-primary">
            {labels[key]}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-4 font-mono text-small">
        Progresso
        <input type="range" min="0" max="100" value={progress} className="min-w-0 flex-1 accent-primary-bright"
          onChange={(event) => setProgress(event.target.valueAsNumber)} />
        {progress}%
      </label>
      <Wheel stage={stage} progress={progress / 100} />
    </>
  );
}
