import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { Container, ease } from "./ui";

/** Palavra do cargo que troca em loop. A largura acompanha a palavra atual, para a linha continuar centralizada. */
function CargoAnimado({ palavras, className }: { palavras: string[]; className: string }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), 2800);
    return () => window.clearInterval(id);
  }, [reduzir]);

  const palavra = palavras[reduzir ? 0 : i % palavras.length];
  const medida = useRef<HTMLSpanElement>(null);
  const [largura, setLargura] = useState<number>();

  useLayoutEffect(() => {
    const el = medida.current;
    if (!el) return;
    // O observer também refaz a medida quando a fonte carrega ou a tela muda de tamanho
    const obs = new ResizeObserver(() => setLargura(Math.ceil(el.getBoundingClientRect().width)));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span
      aria-live="polite"
      style={{ width: largura }}
      className={`relative inline-grid overflow-hidden transition-[width] duration-450 ease-out ${className}`}
    >
      <span ref={medida} aria-hidden className="invisible absolute">
        {palavra}
      </span>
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

/** Só no tema escuro: um brilho azul grande e suave, parado atrás do nome. */
function Brilho() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_min(90vw,48rem)_min(50svh,30rem)_at_center,rgb(37_99_235/0.1),transparent)] dark:block"
    />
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
  const { antes, cargos, depois } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");

  return (
    <section id="topo" className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden py-20">
      <Brilho />

      <Container className="text-center">
        <h1 className="font-display text-[clamp(3rem,14vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em] md:text-[clamp(4.75rem,10vw,8rem)]">
          <m.span {...entrada(0)} className="block">
            {nome}{" "}
          </m.span>
          <m.span {...entrada(1)} className="block">
            <span className="text-accent">{sobrenome[0]}</span>
            {sobrenome.slice(1)}
          </m.span>
        </h1>

        <m.p
          {...entrada(2)}
          className="mt-6 flex items-center justify-center text-xs whitespace-nowrap uppercase sm:text-sm md:mt-8"
        >
          <span aria-hidden className="mr-3 h-px w-6 shrink-0 bg-fg sm:w-8" />
          {antes && <span className="mr-1 tracking-[0.25em] sm:tracking-[0.35em]">{antes} </span>}
          <CargoAnimado
            key={idioma}
            palavras={cargos}
            className={`font-bold tracking-[0.12em] text-accent ${depois ? "mr-2" : ""}`}
          />
          {depois && <span className="tracking-[0.25em] sm:tracking-[0.35em]"> {depois}</span>}
        </m.p>
      </Container>

      <a
        href="#sobre"
        aria-label={p.ui.rolarParaSobre}
        className="absolute bottom-4 left-1/2 -ml-6 grid size-12 place-items-center text-fg transition-colors hover:text-accent"
      >
        <ChevronDown size={28} strokeWidth={1.25} aria-hidden className="animate-bounce-leve motion-reduce:animate-none" />
      </a>
    </section>
  );
}
