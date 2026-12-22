import { useLayoutEffect, useRef, useState } from "react";

/** Altura do hero que não é nome: navbar, local, cargo, frase, links e respiros. */
const ALTURA_RESERVADA = 392;
/** Altura do nome em duas linhas, em relação ao font-size. */
const LINHAS = 1.86;
const MINIMO_POR_ALTURA = 160;

const CORPO = 400;

/**
 * Início e largura do desenho da primeira letra (sem os respiros laterais da fonte), em relação ao font-size.
 * Lê os pixels da letra: o measureText arredonda para fora e deixaria o traço uns 3px mais largo.
 */
function medirInicial(el: HTMLElement) {
  const tela = document.createElement("canvas");
  tela.width = CORPO * 1.5;
  tela.height = CORPO * 1.5;
  const ctx = tela.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  const { fontWeight, fontFamily } = getComputedStyle(el);
  const origem = CORPO / 4;
  ctx.font = `${fontWeight} ${CORPO}px ${fontFamily}`;
  ctx.fillText(el.textContent?.trim()[0] ?? "", origem, CORPO * 1.1);

  const { data, width } = ctx.getImageData(0, 0, tela.width, tela.height);
  let esquerda = width;
  let direita = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 128) continue;
    const x = ((i - 3) / 4) % width;
    if (x < esquerda) esquerda = x;
    if (x >= direita) direita = x + 1;
  }
  return direita > esquerda ? { inicio: (esquerda - origem) / CORPO, largura: (direita - esquerda) / CORPO } : undefined;
}

/**
 * Calcula o font-size (px) que faz o texto ocupar exatamente a largura do bloco.
 * Em telas largas e baixas, a altura limita o tamanho, para o hero caber sem rolagem.
 */
export function useAjusteTexto() {
  const bloco = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLSpanElement>(null);
  const [tamanho, setTamanho] = useState<number>();
  const [inicial, setInicial] = useState<ReturnType<typeof medirInicial>>();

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

    const ajustarTudo = () => {
      ajustar();
      setInicial(medirInicial(t));
    };

    ajustarTudo();
    // Observar o texto refaz a conta quando a fonte termina de carregar
    const obs = new ResizeObserver(ajustarTudo);
    obs.observe(b);
    obs.observe(t);
    window.addEventListener("resize", ajustar);
    return () => {
      obs.disconnect();
      window.removeEventListener("resize", ajustar);
    };
  }, []);

  // Em px, para alinhar o traço azul do hero com a letra
  const traco = tamanho && inicial ? { marginLeft: inicial.inicio * tamanho, width: inicial.largura * tamanho } : undefined;

  return { bloco, texto, tamanho, traco };
}
