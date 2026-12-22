import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { Container, ease } from "./ui";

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

/** Fundo do hero: um brilho azul bem suave atrás do nome e linhas diagonais finas (3%). */
function Fundo() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute top-1/2 left-1/2 h-[70%] w-[min(130%,70rem)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(37_99_235/0.1),transparent)] blur-3xl" />
      <svg className="absolute inset-0 h-full w-full text-black dark:text-white">
        <defs>
          <pattern id="diagonais" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M.5 0v32" stroke="currentColor" strokeOpacity={0.03} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diagonais)" />
      </svg>
    </div>
  );
}

/** Entrada em sequência, uma vez só: Antonio, Angelo e o subtítulo. */
const entrada = (ordem: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay: ordem * 0.12 },
});

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { antes, cargos, depois } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");

  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 pb-4">
      <Fundo />

      <Container className="flex flex-1 flex-col items-center">
        {/* O bloco tem a largura do nome, para alinhar o subtítulo à direita dele */}
        <div className="my-auto w-fit">
          <h1 className="font-display text-[clamp(3.5rem,25vw,11rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            <m.span {...entrada(0)} className="block">
              {nome}{" "}
            </m.span>
            <m.span {...entrada(1)} className="block">
              <span className="text-accent">{sobrenome[0]}</span>
              {sobrenome.slice(1)}
            </m.span>
          </h1>

          <m.p
            {...entrada(3)}
            className="mt-6 flex items-center justify-end text-xs whitespace-nowrap uppercase sm:text-sm md:mt-8"
          >
            <span aria-hidden className="mr-3 h-px w-8 shrink-0 bg-accent" />
            {antes && <span className="mr-1 tracking-[0.35em]">{antes} </span>}
            <CargoAnimado
              key={idioma}
              palavras={cargos}
              className={`font-bold tracking-[0.12em] text-accent ${depois ? "mr-2 text-right" : "text-left"}`}
            />
            {depois && <span className="mr-[-0.35em] tracking-[0.35em]"> {depois}</span>}
          </m.p>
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
