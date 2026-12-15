import { useId } from 'react';

// O degradê radial acompanha a paleta; cada instância recebe seu próprio identificador.
export function Brand({ compact = false }: { compact?: boolean }) {
  const radialId = `brand-radial-${useId().replace(/:/g, '')}`;
  return (
    <span className="brand">
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs><radialGradient id={radialId} cx="45" cy="10" r="55" gradientUnits="userSpaceOnUse"><stop stopColor="var(--yellow)" /><stop offset=".48" stopColor="var(--accent)" /><stop offset="1" stopColor="#c93f29" /></radialGradient></defs>
        <path d="M49 14a24 24 0 1 0 0 36" stroke={`url(#${radialId})`} strokeWidth="8" strokeLinecap="round" />
        <path d="m22 41 21-15" stroke="var(--brand-detail, #1b1a1f)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="52" cy="23" r="5" fill="var(--yellow)" />
      </svg>
      {!compact && <span>clarideias<small>D I G I T A L</small></span>}
    </span>
  );
}
