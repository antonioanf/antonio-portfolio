import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export type TipoMalha = "grade" | "tracos";

/** Distância entre as linhas: a mesma de .malha-grade e .malha-tracos (index.css). */
const PASSO: Record<TipoMalha, number> = { grade: 64, tracos: 96 };
const RAIO = 200;
const FEIXE = 120;

const sortear = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Fundo das seções: grade ou traços verticais, um feixe de luz que percorre uma linha a cada 4–6s
 * e, no desktop, linhas mais visíveis perto do cursor. Só transform e opacity mudam.
 */
export default function Malha({ tipo }: { tipo: TipoMalha }) {
  const reduzir = useReducedMotion();
  const raiz = useRef<HTMLDivElement>(null);
  const foco = useRef<HTMLDivElement>(null);
  const linhas = useRef<HTMLDivElement>(null);
  const feixe = useRef<HTMLDivElement>(null);
  const passo = PASSO[tipo];

  // Feixe: só enquanto a seção está na tela e a aba, visível
  useEffect(() => {
    const area = raiz.current;
    const el = feixe.current;
    if (reduzir || !area || !el) return;
    let espera = 0;
    let naTela = false;
    let animacao: Animation | undefined;

    const parar = () => {
      window.clearTimeout(espera);
      animacao?.cancel();
    };
    const agendar = () => {
      window.clearTimeout(espera);
      if (naTela && !document.hidden) espera = window.setTimeout(percorrer, sortear(4000, 6000));
    };
    const percorrer = () => {
      const r = area.getBoundingClientRect();
      const topo = Math.max(0, -r.top);
      const base = Math.min(r.height, window.innerHeight - r.top);
      const vertical = tipo === "tracos" || Math.random() < 0.5;
      // Uma linha qualquer da parte visível, longe das bordas, onde a malha some
      const linha = (min: number, max: number) => Math.round(sortear(min, max) / passo) * passo;
      const [de, ate] = vertical
        ? [[linha(r.width * 0.15, r.width * 0.85), topo - FEIXE], [0, base]]
        : [[-FEIXE, linha(topo + (base - topo) * 0.2, topo + (base - topo) * 0.8)], [r.width, 0]];
      if (vertical) ate[0] = de[0];
      else ate[1] = de[1];

      el.dataset.direcao = vertical ? "vertical" : "horizontal";
      const distancia = Math.abs(ate[0] - de[0]) + Math.abs(ate[1] - de[1]);
      animacao = el.animate(
        [
          { transform: `translate3d(${de[0]}px, ${de[1]}px, 0)`, opacity: 0 },
          { opacity: 1, offset: 0.25 },
          { opacity: 1, offset: 0.75 },
          { transform: `translate3d(${ate[0]}px, ${ate[1]}px, 0)`, opacity: 0 },
        ],
        { duration: Math.min(3600, Math.max(1800, distancia * 3)), easing: "linear" },
      );
      agendar();
    };
    const aoMudarAba = () => (document.hidden ? parar() : agendar());

    const obs = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting;
      if (naTela) agendar();
      else parar();
    });
    obs.observe(area);
    document.addEventListener("visibilitychange", aoMudarAba);
    return () => {
      parar();
      obs.disconnect();
      document.removeEventListener("visibilitychange", aoMudarAba);
    };
  }, [reduzir, tipo, passo]);

  // Destaque perto do cursor: só mouse
  useEffect(() => {
    const secao = raiz.current?.parentElement;
    if (reduzir || !secao || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let quadro = 0;
    let cx = 0;
    let cy = 0;

    const desenhar = () => {
      quadro = 0;
      if (!foco.current || !linhas.current) return;
      const r = secao.getBoundingClientRect();
      const x = Math.round(cx - r.left) - RAIO;
      const y = Math.round(cy - r.top) - RAIO;
      const resto = (n: number) => ((n % passo) + passo) % passo;
      foco.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Compensa o deslocamento, para as linhas coincidirem com as da malha fixa
      linhas.current.style.transform = `translate3d(${resto(-x)}px, ${resto(-y)}px, 0)`;
      foco.current.style.opacity = "1";
    };
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cx = e.clientX;
      cy = e.clientY;
      quadro ||= requestAnimationFrame(desenhar);
    };
    const apagar = () => {
      cancelAnimationFrame(quadro);
      quadro = 0;
      if (foco.current) foco.current.style.opacity = "0";
    };

    secao.addEventListener("pointermove", mover, { passive: true });
    secao.addEventListener("pointerleave", apagar);
    return () => {
      apagar();
      secao.removeEventListener("pointermove", mover);
      secao.removeEventListener("pointerleave", apagar);
    };
  }, [reduzir, passo]);

  return (
    <div ref={raiz} aria-hidden className="pointer-events-none absolute inset-0 -z-1 overflow-hidden">
      <div className={`malha-${tipo} malha-mascara absolute inset-0`} />
      <div ref={foco} className="malha-foco">
        <div ref={linhas} style={{ inset: -passo }} className={`malha-${tipo} absolute`} />
      </div>
      <div ref={feixe} className="feixe" />
    </div>
  );
}
