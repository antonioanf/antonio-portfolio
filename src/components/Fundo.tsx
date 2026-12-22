import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const RAIO = 180;
/** Distância entre os pontos: a mesma de .malha-pontos (index.css). */
const PASSO = 28;

const resto = (n: number) => ((n % PASSO) + PASSO) % PASSO;

/**
 * Fundo fixo atrás do site: duas manchas azuis que se movem devagar e uma malha de pontos,
 * mais visível perto do cursor ou do toque. Só transform e opacity mudam, para não pesar na rolagem.
 */
export default function Fundo() {
  const reduzir = useReducedMotion();
  const foco = useRef<HTMLDivElement>(null);
  const pontos = useRef<HTMLDivElement>(null);

  // Aba em segundo plano: a classe pausa as animações contínuas (index.css)
  useEffect(() => {
    const aoMudar = () => document.documentElement.classList.toggle("aba-oculta", document.hidden);
    aoMudar();
    document.addEventListener("visibilitychange", aoMudar);
    return () => document.removeEventListener("visibilitychange", aoMudar);
  }, []);

  useEffect(() => {
    if (reduzir) return;
    let quadro = 0;
    let x = 0;
    let y = 0;

    const desenhar = () => {
      quadro = 0;
      if (!foco.current || !pontos.current) return;
      foco.current.style.transform = `translate3d(${x - RAIO}px, ${y - RAIO}px, 0)`;
      // Compensa o deslocamento do foco, para os pontos coincidirem com os da malha fixa
      pontos.current.style.transform = `translate3d(${resto(RAIO - x)}px, ${resto(RAIO - y)}px, 0)`;
      foco.current.style.opacity = "1";
    };
    const mover = (p: { clientX: number; clientY: number }) => {
      x = Math.round(p.clientX);
      y = Math.round(p.clientY);
      quadro ||= requestAnimationFrame(desenhar);
    };
    const apagar = () => {
      cancelAnimationFrame(quadro);
      quadro = 0;
      if (foco.current) foco.current.style.opacity = "0";
    };
    const aoMouse = (e: PointerEvent) => e.pointerType === "mouse" && mover(e);
    const aoToque = (e: TouchEvent) => mover(e.touches[0]);

    const ouvir = { passive: true } as const;
    window.addEventListener("pointermove", aoMouse, ouvir);
    window.addEventListener("touchstart", aoToque, ouvir);
    window.addEventListener("touchmove", aoToque, ouvir);
    window.addEventListener("touchend", apagar, ouvir);
    window.addEventListener("touchcancel", apagar, ouvir);
    document.documentElement.addEventListener("pointerleave", apagar);
    return () => {
      apagar();
      window.removeEventListener("pointermove", aoMouse);
      window.removeEventListener("touchstart", aoToque);
      window.removeEventListener("touchmove", aoToque);
      window.removeEventListener("touchend", apagar);
      window.removeEventListener("touchcancel", apagar);
      document.documentElement.removeEventListener("pointerleave", apagar);
    };
  }, [reduzir]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-1 h-lvh overflow-hidden">
      {/* O desfoque fica no filho: é desenhado uma vez, e só a camada de fora se move */}
      <div className="aurora aurora-1">
        <div />
      </div>
      <div className="aurora aurora-2">
        <div />
      </div>
      <div className="malha-pontos malha-centro absolute inset-0" />
      <div ref={foco} className="malha-foco">
        <div ref={pontos} className="malha-pontos absolute -inset-7" />
      </div>
    </div>
  );
}
