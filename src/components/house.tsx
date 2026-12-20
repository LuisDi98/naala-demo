/** Ilustración de cada modelo al atardecer, hecha en SVG (sin fotos del proyecto real). */
export function House({ levels, className = "" }: { levels: number; className?: string }) {
  const h = levels === 1 ? 70 : 110;
  const y = 150 - h;
  const id = `l${levels}`;
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ece6da" />
          <stop offset="1" stopColor="#cfc8bb" />
        </linearGradient>
        <linearGradient id={`${id}-roof`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a404b" />
          <stop offset="1" stopColor="#1f242c" />
        </linearGradient>
        <linearGradient id={`${id}-win`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3dca8" />
          <stop offset="1" stopColor="#c9a96e" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#c9a96e" stopOpacity="0.3" />
          <stop offset="1" stopColor="#c9a96e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="115" rx="120" ry="60" fill={`url(#${id}-glow)`} />
      <rect x="0" y="151" width="240" height="19" fill="#151a22" />
      <line x1="0" y1="150.5" x2="240" y2="150.5" stroke="#b9bfc8" strokeOpacity="0.5" />

      <rect x="40" y={y} width="160" height={h} fill={`url(#${id}-wall)`} />
      <polygon points={`30,${y} 120,${y - 40} 210,${y}`} fill={`url(#${id}-roof)`} />
      <polyline points={`30,${y} 120,${y - 40} 210,${y}`} fill="none" stroke="#c9a96e" strokeWidth="1.5" />

      <rect x="105" y="110" width="30" height="40" fill="#1b1f27" />
      <circle cx="129" cy="131" r="1.6" fill="#e2c88f" />

      <Win x={58} y={105} id={id} />
      <Win x={152} y={105} id={id} />
      {levels > 1 && (
        <>
          <Win x={58} y={y + 14} id={id} />
          <Win x={105} y={y + 14} id={id} />
          <Win x={152} y={y + 14} id={id} />
        </>
      )}

      <circle cx="20" cy="132" r="16" fill="#4c5560" />
      <rect x="18" y="140" width="4" height="12" fill="#2a2f37" />
      <circle cx="222" cy="128" r="14" fill="#5d6772" />
      <rect x="220" y="136" width="4" height="14" fill="#2a2f37" />
    </svg>
  );
}

function Win({ x, y, id }: { x: number; y: number; id: string }) {
  return (
    <>
      <rect x={x} y={y} width="30" height="24" fill={`url(#${id}-win)`} />
      <rect x={x} y={y} width="30" height="24" fill="none" stroke="#2a2f37" strokeWidth="1.5" />
      <line x1={x + 15} y1={y} x2={x + 15} y2={y + 24} stroke="#2a2f37" strokeWidth="1" />
    </>
  );
}
