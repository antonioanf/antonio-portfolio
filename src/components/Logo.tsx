import { useId } from "react";
import logo from "../data/logo.json";

/** Espaço de cada lado do traço que passa por cima, em unidades do desenho (64×64). */
const VAO = 2.5;

const area = { maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 64, height: 64 } as const;

/**
 * Dois "A" entrelaçados: o azul passa por cima no topo, e o branco, na barra de baixo.
 * Abaixo de 32px entra a versão simplificada: traço mais grosso e o azul inteiro por cima, com um só recorte.
 * O desenho fica em src/data/logo.json, usado também nos ícones do app (npm run icones).
 */
export default function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  const id = useId();
  const simples = size < 32;
  const traco = simples ? 7 : 6;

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
      <mask id={`${id}topo`} {...area}>
        <path d="M0 0H64V64H0Z" fill="#fff" />
        <path d={logo.pernaAzul} stroke="#000" strokeWidth={traco + VAO * 2} />
      </mask>
      {!simples && (
        <mask id={`${id}base`} {...area}>
          <path d="M0 0H64V64H0Z" fill="#fff" />
          <path d={logo.cruzamentoBase} fill="#000" />
        </mask>
      )}
      <g fill="none" strokeWidth={traco} strokeMiterlimit={10}>
        <path d={logo.branco} stroke="currentColor" mask={`url(#${id}topo)`} />
        <path d={logo.azul} stroke="#2563eb" mask={simples ? undefined : `url(#${id}base)`} />
      </g>
    </svg>
  );
}
