export default function Map() {
  return (
    <div className="map-cover mt-6 grid h-60 place-items-center overflow-hidden rounded-card border border-outline-variant">
      <div className="flex items-center gap-2 rounded-card bg-surface px-5 py-3 text-small">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" strokeWidth="2">
          <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
        </svg>
        Localização ilustrativa
      </div>
    </div>
  );
}
