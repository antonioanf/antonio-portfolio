import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import Logo from "./Logo";
import { Botao, Container, ease } from "./ui";

/** Palavra que troca em loop. Todas ocupam a mesma célula, então a largura é sempre a da maior. */
function PalavraAnimada({ palavras, intervalo, className }: { palavras: string[]; intervalo: number; className: string }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), intervalo);
    return () => window.clearInterval(id);
  }, [reduzir, intervalo]);

  const palavra = palavras[reduzir ? 0 : i % palavras.length];

  return (
    <span className={`inline-grid overflow-hidden ${className}`}>
      {palavras.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <m.span
          key={palavra}
          className="col-start-1 row-start-1"
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          {palavra}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

/** Linhas diagonais finas: preto a 4% no claro, branco a 4% no escuro. */
function Diagonais() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-black dark:text-white">
      <defs>
        <pattern id="diagonais" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M.5 0v32" stroke="currentColor" strokeOpacity={0.04} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#diagonais)" />
    </svg>
  );
}

const entrada = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease, delay },
});

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { antes, cargos, depois, transformo, entregas, frase, verProjetos, entrarEmContato } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");

  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 pb-4">
      <Diagonais />

      <Container className="flex flex-1 flex-col items-center">
        <div className="my-auto flex flex-col items-center">
          {/* O bloco tem a largura do nome, para alinhar o cargo à direita dele */}
          <m.div {...entrada(0)} className="w-fit">
            <h1 className="font-display text-[clamp(3.5rem,25.5vw,11rem)] leading-[0.88] font-bold tracking-[-0.055em]">
              <span className="sr-only">{p.nome}</span>
              <span aria-hidden className="block">
                {nome}
              </span>
              {/* O símbolo faz o papel do "A": 0.7em é a altura das maiúsculas da Space Grotesk */}
              <span aria-hidden className="block whitespace-nowrap">
                <Logo className="mr-[-0.03em] inline-block h-[0.7em] w-auto align-baseline" />
                {sobrenome.slice(1)}
              </span>
            </h1>
            <p className="mt-5 text-right text-xs whitespace-nowrap uppercase sm:text-sm">
              <span className="sr-only">{[antes, cargos[0], depois].filter(Boolean).join(" ")}</span>
              <span aria-hidden className="tracking-[0.35em]">
                {antes}{" "}
                <PalavraAnimada
                  key={idioma}
                  palavras={cargos}
                  intervalo={2600}
                  className={`align-bottom font-bold tracking-[0.12em] ${depois ? "mr-[0.5em] text-right" : "text-left"}`}
                />
                {depois}
              </span>
            </p>
          </m.div>

          <m.div {...entrada(0.1)} className="mt-12 flex flex-col items-center text-center">
            <p className="flex flex-col items-center gap-3 text-2xl font-semibold tracking-tight">
              {transformo}{" "}
              <span className="sr-only">{entregas.join(", ")}</span>
              <span aria-hidden className="rounded-lg border border-border px-4 py-1.5">
                <PalavraAnimada key={idioma} palavras={entregas} intervalo={3200} className="align-bottom" />
              </span>
            </p>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-balance text-muted sm:max-w-none">{frase}</p>
          </m.div>

          <m.div {...entrada(0.2)} className="mt-8 hidden gap-3 md:flex">
            <Botao href="#projetos">{verProjetos}</Botao>
            <Botao href="#contato" variante="secundario">
              {entrarEmContato}
            </Botao>
          </m.div>
        </div>

        <a
          href="#sobre"
          aria-label={p.ui.rolarParaSobre}
          className="grid size-12 shrink-0 place-items-center text-fg transition-colors hover:text-accent"
        >
          <ChevronDown size={28} strokeWidth={1.25} aria-hidden />
        </a>
      </Container>
    </section>
  );
}
