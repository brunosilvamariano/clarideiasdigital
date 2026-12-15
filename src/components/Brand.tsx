// O desenho original é preservado; as cores acompanham os tokens da página.
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M49 14a24 24 0 1 0 0 36" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" />
        <path d="m22 41 21-15" stroke="var(--brand-detail, #1b1a1f)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="52" cy="23" r="5" fill="var(--yellow)" />
      </svg>
      {!compact && <span>clarideias<small>D I G I T A L</small></span>}
    </span>
  );
}
