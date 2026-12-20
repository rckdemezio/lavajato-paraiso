"use client";

import { useState } from "react";
import { business } from "@/data/paraiso";

export default function Map() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="map-cover mt-6 grid h-60 place-items-center overflow-hidden rounded-card border border-outline-variant">
      {loaded ? (
        <iframe title="Localização no Google Maps" className="size-full" loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`} />
      ) : (
        <button className="action cursor-pointer gap-2 bg-white px-5 text-surface" onClick={() => setLoaded(true)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" strokeWidth="2">
            <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          Carregar Google Maps
        </button>
      )}
    </div>
  );
}
