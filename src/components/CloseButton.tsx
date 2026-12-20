export default function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="close-icon grid size-11 cursor-pointer place-items-center rounded-full border border-outline-variant bg-surface-container-high">
      <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M5 5l14 14M5 19 19 5"/>
      </svg>
    </button>
  );
}
