import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import letraA from "../data/letraA.json";
import { useAjusteTexto } from "../hooks/useAjusteTexto";
import { Container, ease } from "./ui";

/** Palavra que troca em loop: sai para cima, a nova entra de baixo e a largura acompanha. */
function PalavraAnimada({ palavras, intervalo, className = "" }: { palavras: string[]; intervalo: number; className?: string }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);
  const medida = useRef<HTMLSpanElement>(null);
  const [largura, setLargura] = useState<number>();
  const palavra = palavras[reduzir ? 0 : i % palavras.length];

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), intervalo);
    return () => window.clearInterval(id);
  }, [reduzir, intervalo]);

  useLayoutEffect(() => {
    const el = medida.current;
    if (!el) return;
    // O observer também refaz a medida quando a fonte carrega ou o tamanho muda
    const obs = new ResizeObserver(() => setLargura(Math.ceil(el.getBoundingClientRect().width)));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Leitores de tela recebem a lista de uma vez, sem anúncios a cada troca */}
      <span className="sr-only">{palavras.join(", ")}</span>
      <span
        aria-hidden
        style={{ width: largura }}
        className={`relative inline-grid overflow-hidden whitespace-nowrap transition-[width] duration-450 ease-out ${className}`}
      >
        <span ref={medida} className="invisible absolute">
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
    </>
  );
}

/** Curvas paralelas, de cima-esquerda para baixo-direita, em uma área de 1440×900. */
const curvas = Array.from({ length: 58 }, (_, i) => {
  const x = -1060 + i * 44;
  return `M${x} -20C${x + 330} 130 ${x + 270} 330 ${x + 520} 450S${x + 710} 770 ${x + 1040} 920`;
}).join("");

function Linhas() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full fill-none stroke-black/5 dark:stroke-white/4"
    >
      <path d={curvas} strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** O "A" de Angelo como símbolo: 1,25× a altura das maiúsculas (0,7em), descendo abaixo da linha de base. */
function LetraA() {
  return (
    <svg viewBox={`0 0 ${letraA.largura} ${letraA.altura}`} className="block h-[0.875em] w-[0.77em] fill-accent">
      <path d={letraA.desenho} />
    </svg>
  );
}

/** Entrada de baixo para cima, uma vez só. */
const entrada = (atraso: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay: atraso },
});

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { antes, cargos, depois, chamada } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");
  const { bloco, texto, tamanho = 0 } = useAjusteTexto();

  // Com o nome grande, o cargo cabe ao lado da perna do "g", na faixa em que o "A" desce. No celular, vai logo abaixo.
  const naFaixa = tamanho >= 180;
  const estiloCargo = "whitespace-nowrap tracking-[0.32em]";

  return (
    <section id="topo" className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden pt-20 pb-16">
      <Linhas />

      <Container>
        <div ref={bloco} className="mx-auto max-w-5xl">
          <div
            style={tamanho ? { fontSize: tamanho } : undefined}
            className={`relative mx-auto w-fit text-[clamp(4.25rem,22vw,10rem)] ${naFaixa ? "pb-[0.11em]" : ""}`}
          >
            <h1 className="font-display leading-[0.88] font-extrabold tracking-[-0.045em]">
              <span className="sr-only">{p.nome}</span>
              <m.span {...entrada(0)} aria-hidden className="relative z-10 block w-fit">
                <span ref={texto} className="block w-fit">
                  {nome}
                </span>
              </m.span>
              <span aria-hidden className="flex items-baseline">
                <m.span
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease, delay: 0.2 }}
                  className="relative top-[0.175em] shrink-0"
                >
                  <span className="absolute top-1/2 left-1/2 -z-10 hidden size-[4em] -translate-1/2 bg-[radial-gradient(closest-side,rgb(37_99_235/0.08),transparent)] dark:block" />
                  <LetraA />
                </m.span>
                <m.span {...entrada(0.1)} className="relative block">
                  {sobrenome.slice(1)}
                </m.span>
              </span>
            </h1>

            <div className={naFaixa ? "absolute right-0 bottom-[0.029em]" : "pt-[0.17em]"}>
              <m.p
                {...entrada(0.45)}
                style={naFaixa ? { fontSize: Math.min(16, tamanho * 0.066) } : undefined}
                className={`flex items-center justify-end leading-none uppercase ${naFaixa ? "" : "text-xs"}`}
              >
                {antes && <span className={estiloCargo}>{antes}&nbsp;</span>}
                <PalavraAnimada
                  key={idioma}
                  palavras={cargos}
                  intervalo={2800}
                  className={`font-bold tracking-[0.06em] text-accent ${depois ? "mr-[0.6em]" : ""}`}
                />
                {depois && <span className={`${estiloCargo} mr-[-0.32em]`}>{depois}</span>}
              </m.p>
            </div>
          </div>
        </div>

        <m.div {...entrada(0.6)} className="mt-14 text-center">
          <p className="flex flex-col items-center gap-3 text-2xl leading-tight font-semibold tracking-[-0.02em]">
            <span>{chamada.antes} </span>
            <span className="inline-flex rounded-xl border border-caixa-borda bg-caixa px-4 py-1.5">
              <PalavraAnimada key={idioma} palavras={chamada.palavras} intervalo={2600} />
            </span>
          </p>
          <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-balance text-muted">{chamada.frase}</p>
        </m.div>
      </Container>

      <a
        href="#sobre"
        aria-label={p.ui.rolarParaSobre}
        className="absolute bottom-3 left-1/2 -ml-6 grid size-12 place-items-center text-fg transition-colors hover:text-accent"
      >
        <ChevronDown size={28} strokeWidth={1.25} aria-hidden className="animate-bounce-leve motion-reduce:animate-none" />
      </a>
    </section>
  );
}
