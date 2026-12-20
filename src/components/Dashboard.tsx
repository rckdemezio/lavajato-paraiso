"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import CloseButton from "./CloseButton";
import Image from "next/image";

// Coordenadas da face do painel no quadrante superior direito da montagem.
// A profundidade é ilustrativa. Só as superfícies visíveis foram desenhadas.
const layers = [
  { name: "Moldura", z: 0, depth: 12, path: "M18 99 Q169 117 328 112 L270 463 Q262 483 239 483 L53 472 Q32 470 29 448 Z" },
  { name: "Rádio", z: 160, depth: 26, path: "M44 151 L304 165 L285 271 L43 258 Z" },
  { name: "Teclas", z: 218, depth: 9, path: "M48 266 L280 281 L276 310 L47 296 Z" },
  { name: "Climatização", z: 120, depth: 18, path: "M43 305 L276 320 L253 449 L43 440 Z" },
];

function face(i: number): ReactNode {
  switch (i) {
    case 0: return <>
      <path d="M32 119 311 134 253 462 46 452Z M44 151 304 165 285 271 43 258Z M43 305 276 320 253 449 43 440Z" />
      {[0,1,2,3,4,5].map(j => <path key={j} d={`M${47+j*40} 138l22 1`}/>)}
    </>;
    case 1: return <>
      <path fill="#05070b" d="M92 163 254 172 245 248 89 239Z"/>
      <path stroke="#ef4444" d="M111 197 220 203M111 207 173 211"/>
      {[0,1,2,3].map(j => <path key={j} d={`M55 ${170+j*21}l23 1m${188-j*3} 11l19 1`}/>)}
    </>;
    case 2: return <>{[0,1,2,3,4].map(j => <path key={j} d={`M${84+j*38} ${269+j*2.5}l-2 28`}/>)}</>;
    default: return <>
      <path d="M130 324h52l-5 31h-47Z"/><path d="M154 329l-9 17h18Z" stroke="#ff6464"/>
      {[0,1,2].map(j => <circle key={j} cx={80+j*71} cy={389+j*6} r="32" strokeDasharray="2 4"/>)}
    </>;
  }
}

function Diagram({ value }: { value: number }) {
  const open = Math.max(0, (value - 32) / 68);
  const scan = Math.min(1, value / 32);
  const angle = open * .98;
  // Projeção ortográfica de cada plano, com giro em Y e leve inclinação em X.
  const c = Math.cos(angle), s = Math.sin(angle), tilt = .21 * open;
  const matrix = (z: number) => `translate(280 210) scale(${1-.17*open}) translate(-280 -210) matrix(${c} ${s*tilt} 0 ${Math.cos(tilt)} ${280-180*c+(z-150)*s} ${210-300*Math.cos(tilt)-180*s*tilt-z*c*tilt})`;
  return (
    <div className="blueprint relative aspect-[4/3] w-full overflow-hidden rounded-card">
      <div className="absolute inset-y-0 left-[17.86%] w-[64.28%] overflow-hidden" style={{opacity: 1-scan*.84-open*.16}}>
        <Image alt="Painel do carro após a limpeza" src="/images/antes-depois/interior.jpeg" width={720} height={1280}
          className="absolute top-[-21.43%] right-0 h-auto w-[200%] max-w-none" sizes="(max-width: 700px) 128vw, 720px" />
      </div>
      <svg aria-hidden="true" className="absolute inset-0" viewBox="0 0 560 420" fill="none" stroke="#f5eeee" strokeWidth="1.6" strokeLinejoin="round">
        <defs>
          <clipPath id="scan"><rect width="560" height={420*scan}/></clipPath>
          <linearGradient id="metal" x2=".9" y2="1"><stop stopColor="#454750"/><stop offset=".55" stopColor="#101017"/><stop offset="1" stopColor="#292934"/></linearGradient>
        </defs>
        <g clipPath="url(#scan)">
          {layers.map(({name, z, depth, path}, i) => (
            <g key={name}>
              {[0,1,2,3,4].map(n => <path key={n} d={path} transform={matrix(z-depth+n*depth/5)} fill="#15151a" stroke="#d55151" strokeWidth="1"/>)}
              <g transform={matrix(z)}>
                <path d={path} fill="url(#metal)"/>
                {face(i)}
              </g>
            </g>
          ))}
          {[0,1,2].map(n => {
            const x = 80+n*71, y = 389+n*6;
            // O eixo de cada botão acompanha a mesma rotação dos planos.
            const dz = 156+n*13;
            const dx = dz*s/c;
            const dy = -(dz*c+dx*s)*tilt/Math.cos(tilt);
            return <g key={n}>
              <path d={`M${x} ${y}l${dx} ${dy}`} transform={matrix(120)} stroke="#ff7272" strokeDasharray="5 5"/>
              {[0,1,2,3,4].map(k => <circle key={k} transform={matrix(276+n*13+k*5)} cx={x} cy={y} r="26" fill="#131319" stroke="#9898a4"/>)}
              <g transform={matrix(300+n*13)}>
                <circle cx={x} cy={y} r="26" fill="url(#metal)"/>
                <circle cx={x} cy={y} r="21" stroke="#ef4444"/>
                <path d={`M${x} ${y-17}v12`} strokeWidth="4"/>
              </g>
            </g>;
          })}
        </g>
        {scan < 1 && <path d={`M90 ${420*scan}H470`} stroke="#ff5959" strokeWidth="3"/>}
      </svg>
    </div>
  );
}

export default function Dashboard({ close }: { close: () => void }) {
  const [value, setValue] = useState(0);
  const frame = useRef(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { cancelAnimationFrame(frame.current); setValue(100); };
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min(1, (now-start)/3300);
      setValue(100*t*t*(3-2*t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    }
    if (motion.matches) stop();
    else frame.current = requestAnimationFrame(tick);
    motion.addEventListener("change", stop);
    return () => { cancelAnimationFrame(frame.current); motion.removeEventListener("change", stop); };
  }, []);

  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <strong>Raio X do painel</strong>
        <CloseButton label="Fechar ilustração" onClick={close} />
      </div>
      <Diagram value={value}/>
      <input className="h-10 w-full cursor-ew-resize accent-primary-bright" type="range" min="0" max="100" value={Math.round(value)}
        aria-label="Separação das peças do painel" onPointerDown={() => cancelAnimationFrame(frame.current)}
        onChange={event => { cancelAnimationFrame(frame.current); setValue(event.target.valueAsNumber); }}/>
      <div className="flex justify-between font-mono text-xs"><span>Foto</span><span>Vista explodida</span></div>
      <p className="mt-4 text-small text-on-surface-variant">Ilustração 3D baseada na foto, com profundidade aproximada.</p>
    </div>
  );
}
