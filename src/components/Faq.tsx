"use client";

import { useState } from "react";
import { faq } from "@/data/paraiso";

export default function Faq() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
      {faq.map(({ question, answer }, index) => {
        const expanded = active === index;
        return (
          <div key={question}>
            <h3 className="text-body">
              <button className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                aria-expanded={expanded} aria-controls={`resposta-${index}`} onClick={() => setActive(expanded ? null : index)}>
                {question}
                <span aria-hidden="true" className={`text-xl text-primary-bright motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out ${expanded ? "rotate-45" : ""}`}>+</span>
              </button>
            </h3>
            <p id={`resposta-${index}`} hidden={!expanded} className="answer pb-5 text-on-surface-variant">{answer}</p>
          </div>
        );
      })}
    </div>
  );
}
