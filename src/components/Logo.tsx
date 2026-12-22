type LogoProps = { size?: number; className?: string };

/** Símbolo "AA" unido pela barra azul. O mesmo desenho está em scripts/gerar-icones.mjs (favicon e ícones do app). */
export default function Logo({ size = 28, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Antonio Angelo"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    >
      <path
        d="M6 52 L18 12 L30 52 M34 52 L46 12 L58 52"
        stroke="currentColor"
        strokeWidth={6.5}
        fill="none"
        strokeLinejoin="miter"
        strokeMiterlimit={10}
      />
      <path d="M10 38 H54" stroke="#2563eb" strokeWidth={6.5} />
    </svg>
  );
}
