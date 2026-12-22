import logo from "../data/logo.json";

type LogoProps = { className?: string };

/*
 * Monograma "AA" em um quadrado de 64×64. Os desenhos ficam em src/data/logo.json,
 * de onde saem também o favicon e os ícones do app (npm run icones).
 */

/** Conceito 1 (em uso no site): dois "A" que dividem a perna do meio, com uma barra azul contínua. */
export function LogoConectado({ className = "size-8" }: LogoProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d={logo.conectado.pernas} className="fill-fg" />
      <path d={logo.conectado.barra} className="fill-accent" />
    </svg>
  );
}

/** Conceito 2 (em uso no favicon e nos ícones do app): selo azul com o "AA" em branco. */
export function LogoSelo({ className = "size-8" }: LogoProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx={logo.selo.raio} className="fill-accent" />
      <path d={logo.selo.letras} fill="#fff" />
    </svg>
  );
}

export default LogoConectado;
