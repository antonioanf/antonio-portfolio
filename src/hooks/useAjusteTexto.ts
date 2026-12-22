import { useLayoutEffect, useRef, useState } from "react";

/** Altura do hero que não é nome: navbar, local, cargo, frase, links e respiros. */
const ALTURA_RESERVADA = 392;
/** Altura do nome em duas linhas, em relação ao font-size. */
const LINHAS = 1.86;
const MINIMO_POR_ALTURA = 160;

/**
 * Calcula o font-size (px) que faz o texto ocupar exatamente a largura do bloco.
 * Em telas largas e baixas, a altura limita o tamanho, para o hero caber sem rolagem.
 */
export function useAjusteTexto() {
  const bloco = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLSpanElement>(null);
  const [tamanho, setTamanho] = useState<number>();

  useLayoutEffect(() => {
    const b = bloco.current;
    const t = texto.current;
    if (!b || !t) return;

    const ajustar = () => {
      const proporcao = t.offsetWidth / parseFloat(getComputedStyle(t).fontSize);
      const porLargura = b.clientWidth / proporcao;
      const porAltura = Math.max(MINIMO_POR_ALTURA, (window.innerHeight - ALTURA_RESERVADA) / LINHAS);
      const novo = Math.floor(Math.min(porLargura, porAltura));
      // Diferenças de 1px vêm do arredondamento da medida: ignorar evita recalcular em círculo
      setTamanho((atual) => (atual && Math.abs(atual - novo) <= 1 ? atual : novo));
    };

    ajustar();
    // Observar o texto refaz a conta quando a fonte termina de carregar
    const obs = new ResizeObserver(ajustar);
    obs.observe(b);
    obs.observe(t);
    window.addEventListener("resize", ajustar);
    return () => {
      obs.disconnect();
      window.removeEventListener("resize", ajustar);
    };
  }, []);

  return { bloco, texto, tamanho };
}
