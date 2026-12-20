/**
 * Dibujos de línea tipo plano arquitectónico, hechos a mano en SVG para cada
 * modelo ficticio. Ningún dibujo viene del proyecto real.
 * Con la clase `draw` las líneas se trazan al aparecer (solo si la persona no
 * pidió menos movimiento; ver globals.css).
 */
import type { HomeModel } from "@/data/catalog";

const SILVER = "#b9bfc8";
const GOLD = "#c9a96e";

type Props = { model: HomeModel; animate?: boolean; dims?: boolean; className?: string; title?: string };

export function Elevation({ model, animate = false, dims = true, className = "", title }: Props) {
  const spec = facades[model.id] ?? facades.cedro;
  return (
    <svg
      viewBox={dims ? "0 0 400 244" : "0 20 400 186"}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`${animate ? "draw" : ""} ${className}`}
    >
      {/* vidrio con luz encendida, muy tenue */}
      <g className="fade" fill={GOLD} fillOpacity="0.14">
        {spec.glass}
      </g>
      <g fill="none" stroke={SILVER} strokeWidth="1.25" strokeLinejoin="round">
        <line x1="6" y1="200" x2="394" y2="200" pathLength={1} />
        {spec.lines}
        {spec.tree > 0 && <Tree x={spec.tree} />}
      </g>
      <g fill="none" stroke={GOLD} strokeWidth="1.25">
        {spec.door}
      </g>
      {dims && (
        <g className="fade">
          <Dim x1={spec.w[0]} x2={spec.w[1]} label={model.front} />
          <DimV y1={200} y2={spec.top} label={model.height} />
        </g>
      )}
    </svg>
  );
}

function Tree({ x }: { x: number }) {
  return (
    <>
      <line x1={x} y1="200" x2={x} y2="172" pathLength={1} />
      <circle cx={x} cy="156" r="17" pathLength={1} />
    </>
  );
}

function Dim({ x1, x2, label }: { x1: number; x2: number; label: string }) {
  const y = 218;
  return (
    <g stroke={SILVER} strokeOpacity="0.55" strokeWidth="0.75">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <line x1={x1 - 3} y1={y + 3} x2={x1 + 3} y2={y - 3} />
      <line x1={x2 - 3} y1={y + 3} x2={x2 + 3} y2={y - 3} />
      <text x={(x1 + x2) / 2} y={y + 16} textAnchor="middle" className="dim-text" stroke="none">
        {label}
      </text>
    </g>
  );
}

function DimV({ y1, y2, label }: { y1: number; y2: number; label: string }) {
  const x = 386;
  return (
    <g stroke={SILVER} strokeOpacity="0.55" strokeWidth="0.75">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 5} y1={y1} x2={x + 5} y2={y1} />
      <line x1={x - 5} y1={y2} x2={x + 5} y2={y2} />
      <text
        x={x - 8}
        y={(y1 + y2) / 2}
        textAnchor="middle"
        className="dim-text"
        stroke="none"
        transform={`rotate(-90 ${x - 8} ${(y1 + y2) / 2})`}
      >
        {label}
      </text>
    </g>
  );
}

const P = { pathLength: 1 } as const;

const facades: Record<
  string,
  { lines: React.ReactNode; glass: React.ReactNode; door: React.ReactNode; w: [number, number]; top: number; tree: number }
> = {
  // Modelo A: una planta, losa inclinada, ventanal corrido y pérgola.
  brisa: {
    w: [74, 334],
    top: 104,
    tree: 0,
    glass: (
      <>
        <rect x="94" y="142" width="100" height="40" />
        <rect x="256" y="142" width="58" height="40" />
      </>
    ),
    lines: (
      <>
        <rect x="74" y="124" width="260" height="76" {...P} />
        <polygon points="60,124 348,110 348,104 60,118" {...P} />
        <rect x="94" y="142" width="100" height="40" {...P} />
        <line x1="119" y1="142" x2="119" y2="182" {...P} />
        <line x1="144" y1="142" x2="144" y2="182" {...P} />
        <line x1="169" y1="142" x2="169" y2="182" {...P} />
        <rect x="256" y="142" width="58" height="40" {...P} />
        <line x1="285" y1="142" x2="285" y2="182" {...P} />
        {/* pérgola */}
        <line x1="26" y1="200" x2="26" y2="134" {...P} />
        <line x1="16" y1="134" x2="74" y2="134" {...P} />
        {[34, 44, 54, 64].map((x) => (
          <line key={x} x1={x} y1="130" x2={x} y2="138" {...P} />
        ))}
      </>
    ),
    door: <rect x="212" y="146" width="26" height="54" {...P} />,
  },
  // Modelo B: dos niveles, techo a dos aguas y sala a doble altura.
  cedro: {
    w: [90, 310],
    top: 34,
    tree: 40,
    glass: (
      <>
        <rect x="106" y="98" width="56" height="102" />
        <rect x="186" y="100" width="40" height="28" />
        <rect x="248" y="100" width="44" height="28" />
        <rect x="248" y="156" width="44" height="30" />
      </>
    ),
    lines: (
      <>
        <rect x="90" y="84" width="220" height="116" {...P} />
        <polyline points="76,84 200,34 324,84" {...P} />
        <line x1="170" y1="142" x2="310" y2="142" {...P} />
        <rect x="106" y="98" width="56" height="102" {...P} />
        <line x1="134" y1="98" x2="134" y2="200" {...P} />
        <line x1="106" y1="140" x2="162" y2="140" {...P} />
        <line x1="106" y1="170" x2="162" y2="170" {...P} />
        <rect x="186" y="100" width="40" height="28" {...P} />
        <line x1="206" y1="100" x2="206" y2="128" {...P} />
        <rect x="248" y="100" width="44" height="28" {...P} />
        <line x1="270" y1="100" x2="270" y2="128" {...P} />
        <rect x="248" y="156" width="44" height="30" {...P} />
        <line x1="270" y1="156" x2="270" y2="186" {...P} />
      </>
    ),
    door: <rect x="192" y="150" width="28" height="50" {...P} />,
  },
  // Modelo C: volúmenes de techo plano y terraza en el segundo nivel.
  colina: {
    w: [50, 350],
    top: 66,
    tree: 372,
    glass: (
      <>
        <rect x="66" y="86" width="64" height="32" />
        <rect x="150" y="86" width="76" height="32" />
        <rect x="66" y="150" width="110" height="50" />
        <rect x="252" y="150" width="78" height="30" />
      </>
    ),
    lines: (
      <>
        <rect x="50" y="134" width="300" height="66" {...P} />
        <rect x="46" y="130" width="308" height="4" {...P} />
        <rect x="50" y="72" width="196" height="58" {...P} />
        <rect x="46" y="66" width="204" height="6" {...P} />
        <line x1="246" y1="112" x2="350" y2="112" {...P} />
        {[262, 278, 294, 310, 326, 342].map((x) => (
          <line key={x} x1={x} y1="112" x2={x} y2="130" {...P} />
        ))}
        <rect x="66" y="86" width="64" height="32" {...P} />
        {[74, 82, 90, 98, 106, 114, 122].map((x) => (
          <line key={x} x1={x} y1="86" x2={x} y2="118" {...P} />
        ))}
        <rect x="150" y="86" width="76" height="32" {...P} />
        <line x1="188" y1="86" x2="188" y2="118" {...P} />
        <rect x="66" y="150" width="110" height="50" {...P} />
        <line x1="102" y1="150" x2="102" y2="200" {...P} />
        <line x1="139" y1="150" x2="139" y2="200" {...P} />
        <rect x="252" y="150" width="78" height="30" {...P} />
        <line x1="291" y1="150" x2="291" y2="180" {...P} />
      </>
    ),
    door: <rect x="198" y="152" width="26" height="48" {...P} />,
  },
};

type Room = { x: number; y: number; w: number; h: number; label: string; outside?: boolean };

const plans: Record<string, Room[]> = {
  brisa: [
    { x: 0, y: 0, w: 100, h: 60, label: "Sala y comedor" },
    { x: 100, y: 0, w: 80, h: 40, label: "Cocina" },
    { x: 100, y: 40, w: 80, h: 70, label: "Principal" },
    { x: 0, y: 60, w: 60, h: 50, label: "Dormitorio" },
    { x: 60, y: 60, w: 40, h: 25, label: "Baño" },
    { x: 60, y: 85, w: 40, h: 25, label: "Baño" },
  ],
  cedro: [
    { x: 0, y: 0, w: 90, h: 70, label: "Sala a doble altura" },
    { x: 90, y: 0, w: 50, h: 45, label: "Comedor" },
    { x: 140, y: 0, w: 40, h: 45, label: "Cocina" },
    { x: 140, y: 45, w: 40, h: 25, label: "Pilas" },
    { x: 90, y: 45, w: 50, h: 25, label: "Medio baño" },
    { x: 0, y: 70, w: 40, h: 40, label: "Escalera" },
    { x: 40, y: 70, w: 140, h: 40, label: "Jardín", outside: true },
  ],
  colina: [
    { x: 0, y: 0, w: 110, h: 65, label: "Sala y comedor" },
    { x: 110, y: 0, w: 70, h: 45, label: "Cocina" },
    { x: 0, y: 65, w: 60, h: 45, label: "Estudio" },
    { x: 60, y: 65, w: 35, h: 45, label: "Baño" },
    { x: 95, y: 65, w: 40, h: 45, label: "Escalera" },
    { x: 135, y: 45, w: 45, h: 65, label: "Pilas" },
  ],
};

export function FloorPlan({ model, className = "" }: { model: HomeModel; className?: string }) {
  const rooms = plans[model.id] ?? plans.cedro;
  return (
    <svg viewBox="-6 -6 192 122" className={className} role="img" aria-label={`Planta baja del ${model.name}`}>
      <g fill="none" stroke={SILVER} strokeWidth="1">
        {rooms.map((r) => (
          <rect
            key={r.label + r.x + r.y}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            strokeDasharray={r.outside ? "3 3" : undefined}
            strokeOpacity={r.outside ? 0.5 : 1}
          />
        ))}
        <rect x="0" y="0" width="180" height="110" strokeWidth="2.5" />
      </g>
      {rooms.map((r) => (
        <text
          key={`t-${r.label}${r.x}${r.y}`}
          x={r.x + r.w / 2}
          y={r.y + r.h / 2 + 2.5}
          textAnchor="middle"
          className="plan-text"
        >
          {r.label.length > 14 && r.w < 90 ? r.label.split(" ")[0] : r.label}
        </text>
      ))}
    </svg>
  );
}
