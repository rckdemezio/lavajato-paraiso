import Image from "next/image";
import type { ReactNode } from "react";
import { business } from "@/data/paraiso";

export default function BrandMark({ emblem }: { emblem?: ReactNode }) {
  return (
    <a href="#inicio" aria-label={business.name} className="flex items-center gap-2">
      {emblem ?? (
        <span className="relative size-9 overflow-hidden rounded-full border border-primary-bright bg-black sm:size-11">
          <Image src="/images/emblema.png" alt="" priority fill sizes="110px"
            className="origin-[51%_30%] translate-y-[20%] scale-[2.25] object-contain" />
        </span>
      )}
      <span className="font-display text-small leading-tight font-bold uppercase sm:text-lg">
        Paraíso
        <span className="block text-[10px] leading-[12px] font-medium normal-case text-on-surface-variant sm:text-xs">Lava Jato e<br className="sm:hidden" /> Borracharia</span>
      </span>
    </a>
  );
}
