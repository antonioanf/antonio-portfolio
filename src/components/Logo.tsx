import logo from "../data/logo.json";

/**
 * Monograma "AA" em um quadrado de 64×64: dois "A" separados e uma barra azul embaixo, de ponta a ponta.
 * O desenho fica em src/data/logo.json, de onde saem também o favicon e os ícones do app (npm run icones).
 */
export default function Logo({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`shrink-0 ${className}`}>
      <path d={logo.letras} className="fill-fg" />
      <path d={logo.barra} className="fill-accent" />
    </svg>
  );
}
