/** Ilustración simple de cada modelo, hecha en SVG (sin fotos del proyecto real). */
export function House({ levels, className = "" }: { levels: number; className?: string }) {
  const h = levels === 1 ? 70 : 110;
  const y = 150 - h;
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true" className={className}>
      <rect x="0" y="150" width="240" height="20" fill="#d9ccb8" />
      <rect x="40" y={y} width="160" height={h} fill="#fffaf2" stroke="#1f2a24" strokeWidth="2" />
      <polygon points={`30,${y} 120,${y - 40} 210,${y}`} fill="#9c4a32" />
      <rect x="105" y="110" width="30" height="40" fill="#2f4a3a" />
      <rect x="58" y="105" width="30" height="24" fill="#b9d2dc" stroke="#1f2a24" strokeWidth="1.5" />
      <rect x="152" y="105" width="30" height="24" fill="#b9d2dc" stroke="#1f2a24" strokeWidth="1.5" />
      {levels > 1 && (
        <>
          <rect x="58" y={y + 14} width="30" height="24" fill="#b9d2dc" stroke="#1f2a24" strokeWidth="1.5" />
          <rect x="105" y={y + 14} width="30" height="24" fill="#b9d2dc" stroke="#1f2a24" strokeWidth="1.5" />
          <rect x="152" y={y + 14} width="30" height="24" fill="#b9d2dc" stroke="#1f2a24" strokeWidth="1.5" />
        </>
      )}
      <circle cx="20" cy="132" r="16" fill="#2f4a3a" />
      <rect x="18" y="140" width="4" height="12" fill="#5b4632" />
      <circle cx="222" cy="128" r="14" fill="#3f6150" />
      <rect x="220" y="136" width="4" height="14" fill="#5b4632" />
    </svg>
  );
}
