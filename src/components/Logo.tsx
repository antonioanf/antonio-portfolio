import simbolo from "../data/simbolo.json";

type LogoProps = { className?: string };

/**
 * LogoA (em uso): um "A" em dois blocos sólidos, separados por um corte diagonal.
 * O desenho fica em src/data/simbolo.json, de onde saem também os ícones (npm run icones).
 */
export function LogoA({ className = "w-7" }: LogoProps) {
  return (
    <svg viewBox={`0 0 ${simbolo.largura} ${simbolo.altura}`} aria-hidden className={`fill-accent ${className}`}>
      <path d={simbolo.caminho} />
    </svg>
  );
}

/** LogoB (alternativa): bloco único, com o corte diagonal abrindo o vão interno. */
export function LogoB({ className = "w-7" }: LogoProps) {
  return (
    <svg viewBox="0 0 22 20" aria-hidden className={`fill-accent ${className}`}>
      <path d="M8 0h6L9.2 12h3.6l2.5-6.25L22 20h-6.8l-1.1-3H7.2L6 20H0Z" />
    </svg>
  );
}

export default LogoA;
