import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { Botao, Container, ease } from "./ui";

/** Palavra do cargo que troca em loop. Todas ocupam a mesma célula, então a largura é sempre a da maior. */
function CargoAnimado({ palavras, className }: { palavras: string[]; className: string }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), 2800);
    return () => window.clearInterval(id);
  }, [reduzir]);

  const palavra = palavras[reduzir ? 0 : i % palavras.length];

  return (
    <span aria-live="polite" className={`inline-grid overflow-hidden ${className}`}>
      {palavras.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <m.span
          key={palavra}
          className="col-start-1 row-start-1"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {palavra}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

/** Linha de terminal: digita o texto uma vez (~40ms por letra) e deixa só o cursor piscando. */
function Terminal({ texto }: { texto: string }) {
  const reduzir = useReducedMotion();
  const [n, setN] = useState(0);
  const digitadas = reduzir ? texto.length : n;

  useEffect(() => {
    if (digitadas >= texto.length) return;
    // A primeira letra espera a entrada da linha terminar
    const id = window.setTimeout(() => setN(digitadas + 1), digitadas === 0 ? 900 : 40);
    return () => window.clearTimeout(id);
  }, [digitadas, texto]);

  return (
    <>
      <span className="sr-only">{texto}</span>
      {/* O trecho que falta já ocupa espaço (invisível), para nada pular durante a digitação */}
      <span aria-hidden>
        &gt; {texto.slice(0, digitadas)}
        <span className="relative">
          <span className="absolute left-0 animate-cursor text-accent">_</span>
        </span>
        <span className="invisible">{texto.slice(digitadas)}_</span>
      </span>
    </>
  );
}

/** Fundo do hero: grid fino visível só no centro e um brilho azul que se move devagar e segue de leve o mouse. */
function Fundo() {
  const reduzir = useReducedMotion();
  const brilho = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduzir || !window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches) return;
    const alvo = { x: 0, y: 0 };
    const atual = { x: 0, y: 0 };
    let quadro = 0;

    const animar = () => {
      atual.x += (alvo.x - atual.x) * 0.05;
      atual.y += (alvo.y - atual.y) * 0.05;
      if (brilho.current) brilho.current.style.transform = `translate3d(${atual.x}px, ${atual.y}px, 0)`;
      const parado = Math.abs(alvo.x - atual.x) + Math.abs(alvo.y - atual.y) < 0.5;
      quadro = parado ? 0 : requestAnimationFrame(animar);
    };
    const mover = (e: PointerEvent) => {
      alvo.x = (e.clientX - window.innerWidth / 2) * 0.2;
      alvo.y = (e.clientY - window.innerHeight / 2) * 0.2;
      if (!quadro) quadro = requestAnimationFrame(animar);
    };

    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      cancelAnimationFrame(quadro);
    };
  }, [reduzir]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="grid-fino absolute inset-0" />
      <div ref={brilho} className="absolute inset-0">
        <div className="absolute top-[45%] left-1/2 -mt-[24rem] -ml-[min(75vw,32rem)] h-[48rem] w-[min(150vw,64rem)] animate-brilho bg-[radial-gradient(closest-side,rgb(37_99_235/0.12),transparent)] motion-reduce:animate-none" />
      </div>
    </div>
  );
}

/** Entrada em sequência, uma vez só, de cima para baixo. */
const entrada = (ordem: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay: ordem * 0.1 },
});

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { disponivel, antes, cargos, depois, terminal, verProjetos, contato } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");

  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 pb-4">
      <Fundo />

      <Container className="flex flex-1 flex-col items-center">
        {/* Bloco centralizado na tela, com tudo alinhado à esquerda dentro dele */}
        <div className="my-auto w-full py-6 md:w-fit">
          <m.p {...entrada(0)} className="flex items-center gap-3 font-mono text-xs text-muted md:text-sm">
            <span aria-hidden className="relative grid size-2 shrink-0 place-items-center">
              <span className="absolute size-2 animate-ping rounded-full bg-accent motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {disponivel}
          </m.p>

          <h1 className="mt-5 -ml-[0.04em] font-display text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] md:mt-6 md:text-[clamp(4.5rem,9.5vw,7.5rem)]">
            <m.span {...entrada(1)} className="block">
              {nome}{" "}
            </m.span>
            <m.span {...entrada(2)} className="block">
              <span className="text-accent">{sobrenome[0]}</span>
              {sobrenome.slice(1)}
            </m.span>
          </h1>

          <m.p {...entrada(3)} className="mt-6 flex items-center text-xs whitespace-nowrap uppercase sm:text-sm">
            <span aria-hidden className="mr-3 h-px w-6 shrink-0 bg-accent sm:w-8" />
            {antes && <span className="mr-1 tracking-[0.25em] sm:tracking-[0.35em]">{antes} </span>}
            <CargoAnimado
              key={idioma}
              palavras={cargos}
              className={`font-bold tracking-[0.12em] text-accent ${depois ? "mr-2" : ""}`}
            />
            {depois && <span className="tracking-[0.25em] sm:tracking-[0.35em]"> {depois}</span>}
          </m.p>

          <m.p {...entrada(4)} className="mt-5 font-mono text-sm leading-relaxed text-muted">
            <Terminal texto={terminal} />
          </m.p>

          <m.div {...entrada(5)} className="mt-8 flex flex-wrap items-center gap-3">
            <Botao href="#projetos">{verProjetos}</Botao>
            <Botao href="#contato" variante="secundario">
              {contato}
            </Botao>
          </m.div>
        </div>

        <a
          href="#sobre"
          aria-label={p.ui.rolarParaSobre}
          className="grid size-12 shrink-0 place-items-center text-fg transition-colors hover:text-accent"
        >
          <ChevronDown size={28} strokeWidth={1.25} aria-hidden className="animate-bounce-leve motion-reduce:animate-none" />
        </a>
      </Container>
    </section>
  );
}
