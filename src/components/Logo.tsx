import letraA from "../data/letraA.json";

/** Espaço entre os dois "A": eles nunca se encostam. */
const VAO = 24;
const LARGURA = letraA.largura * 2 + VAO;

type LogoProps = { /** Altura em px; a largura é o dobro. */ size?: number; className?: string };

/** Dois "A" iguais ao do hero: o primeiro na cor do texto, o segundo em azul. */
export default function Logo({ size = 24, className = "" }: LogoProps) {
  return (
    <svg
      viewBox={`0 0 ${LARGURA} ${letraA.altura}`}
      role="img"
      aria-label="Antonio Angelo"
      width={(size * LARGURA) / letraA.altura}
      height={size}
      className={`shrink-0 ${className}`}
    >
      <path d={letraA.desenho} className="fill-fg" />
      <path d={letraA.desenho} transform={`translate(${letraA.largura + VAO})`} className="fill-accent" />
    </svg>
  );
}
