type LogoProps = { className?: string };

/*
 * Monograma "AA": dois "A" sem a barra tradicional que dividem a perna central (em azul).
 * O mesmo desenho está em public/favicon.svg e nos ícones do app.
 */

/** Variação A (em uso): o segundo "A" passa por trás da perna direita do primeiro. */
export function LogoA({ className = "w-7" }: LogoProps) {
  return (
    <svg viewBox="0 0 29.4 20" fill="currentColor" aria-hidden className={className}>
      <path d="M0 20 9 0h3.4l-9 20Z" />
      <path d="M17 0h3.4l9 20H26L18.7 3.78 17 7.56 15.3 3.78Z" />
      <path d="M9 0h3.4l9 20H18Z" fill="var(--accent)" />
    </svg>
  );
}

/** Variação B (alternativa): dois "A" espelhados, com a perna central na vertical e uma barra única. */
export function LogoB({ className = "w-7" }: LogoProps) {
  return (
    <svg viewBox="0 0 28 20" fill="none" strokeWidth={3} strokeMiterlimit={10} aria-hidden className={className}>
      <path d="M2 23 14 2 26 23M6 14.5H22" stroke="currentColor" />
      <path d="M14 4V20" stroke="var(--accent)" />
    </svg>
  );
}

export default LogoA;
