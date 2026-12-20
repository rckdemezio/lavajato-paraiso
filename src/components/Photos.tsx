import { existsSync } from "node:fs";
import Image from "next/image";
import Compare from "./Compare";

// O build só publica pares completos e fotos com legenda revisada.
const gallery: { file: string; alt: string }[] = [];

export function Upholstery() {
  const ready = ["antes", "depois"].every(name => existsSync(`public/images/antes-depois/${name}.webp`));
  if (ready || process.env.NODE_ENV === "development") return <Compare ready={ready} />;
  return (
    <svg viewBox="0 0 500 340" aria-hidden="true" className="seat mx-auto w-full max-w-md" fill="none" strokeWidth="2" strokeLinejoin="round">
      <defs>
        <linearGradient id="leather" x2="1" y2="1">
          <stop stopColor="#484149"/><stop offset=".36" stopColor="#1c1b21"/><stop offset=".92" stopColor="#09090b"/>
        </linearGradient>
        <pattern id="seams" width="34" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 17 0 34 22 17 44Z" stroke="#706671" strokeWidth="1" strokeDasharray="3 2"/>
        </pattern>
      </defs>
      <g transform="translate(20 0) skewX(-10)" stroke="#867f86">
        <path d="M211 52v32m60-32v32" strokeWidth="7"/>
        <path fill="url(#leather)" d="M180 54Q183 12 202 12H276Q297 12 300 54Q301 66 285 66H195Q179 66 180 54Z"/>
        <path fill="url(#leather)" d="M131 246Q115 141 140 99Q149 78 185 79H295Q329 80 341 104Q362 168 338 244Z"/>
        <path fill="url(#seams)" d="M176 94H304Q282 163 306 228H175Q198 163 176 94Z"/>
        <path stroke="#ef4444" strokeDasharray="5 4" d="M161 102Q185 160 159 225M319 102Q295 160 322 225"/>
        <path fill="url(#leather)" d="M130 233Q161 214 183 237H300Q342 211 355 240L402 278Q410 317 380 319H148Q120 319 119 294Z"/>
        <path d="M119 282Q134 273 163 282Q267 296 398 277M183 237 167 278M300 237 349 281"/>
        <path stroke="#ef4444" strokeDasharray="5 4" d="M130 293Q265 317 396 287"/>
      </g>
      <path className="spark" stroke="white" fill="white" d="M388 69Q388 103 418 103Q388 103 388 137Q388 103 358 103Q388 103 388 69Z"/>
    </svg>
  );
}

export function Gallery() {
  const photos = gallery.filter(photo => existsSync("public/images/galeria/" + photo.file));
  if (!photos.length && process.env.NODE_ENV !== "development") return null;
  return (
    <section className="shell py-section">
      <h2 className="mb-6 uppercase">Galeria do local</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {photos.map(({ file, alt }) => (
          <div key={file} className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Image fill src={`/images/galeria/${file}`} alt={alt} sizes="(min-width:1200px) 368px, (min-width:640px) 33vw, 100vw" className="object-cover"/>
          </div>
        ))}
        {!photos.length && process.env.NODE_ENV === "development" && [1,2,3].map(n =>
          <div key={n} className="grid aspect-[4/3] place-items-center border border-dashed">Espaço reservado • foto {n}</div>)}
      </div>
    </section>
  );
}
