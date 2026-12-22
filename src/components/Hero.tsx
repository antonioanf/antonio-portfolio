import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { useAjusteTexto } from "../hooks/useAjusteTexto";
import Logo from "./Logo";
import { Container, ease } from "./ui";

/** Palavra que troca em loop, com um sublinhado que se desenha a cada troca. A largura acompanha a palavra. */
function PalavraAnimada({ palavras }: { palavras: string[] }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);
  const medida = useRef<HTMLSpanElement>(null);
  const [largura, setLargura] = useState<number>();
  const palavra = palavras[reduzir ? 0 : i % palavras.length];

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), 2800);
    return () => window.clearInterval(id);
  }, [reduzir]);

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
        className="relative inline-grid overflow-hidden pb-1 align-baseline whitespace-nowrap text-accent transition-[width] duration-450 ease-out"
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
        <m.span
          key={`traco-${palavra}`}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.25 }}
        />
      </span>
    </>
  );
}

/** Logo enorme no canto superior direito, cortada pela borda, com um brilho azul atrás (só no tema escuro). */
function MarcaDagua() {
  return (
    <m.div
      aria-hidden
      initial={{ opacity: 0, rotate: -6 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 1.2, ease }}
      className="pointer-events-none absolute -top-[14vw] -right-[34vw] -z-10 size-[120vw] md:-top-[9vw] md:-right-[12vw] md:size-[60vw]"
    >
      <div className="absolute inset-0 hidden bg-[radial-gradient(closest-side,rgb(37_99_235/0.1),transparent)] dark:block" />
      <Logo size={640} className="relative h-full w-full opacity-5 dark:opacity-4" />
    </m.div>
  );
}

/** Duas manchas azuis que se movem devagar. O desfoque fica no filho: é desenhado uma vez, e só a camada de fora se move. */
function Aurora() {
  // Aba em segundo plano: a classe pausa as animações contínuas do site (index.css)
  useEffect(() => {
    const aoMudar = () => document.documentElement.classList.toggle("aba-oculta", document.hidden);
    aoMudar();
    document.addEventListener("visibilitychange", aoMudar);
    return () => document.removeEventListener("visibilitychange", aoMudar);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="aurora aurora-1">
        <div />
      </div>
      <div className="aurora aurora-2">
        <div />
      </div>
    </div>
  );
}

/** Entrada de baixo para cima, em sequência, uma vez só. */
const entrada = (ordem: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay: 0.25 + ordem * 0.1 },
});

const classeLink = "group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium";
const classeSeta = "transition-transform group-hover:translate-x-1 group-active:translate-x-1";

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { antes, palavras, depois, frase, verProjetos, contato } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");
  const { bloco, texto, tamanho, traco } = useAjusteTexto();

  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-20 pb-24 md:pb-16"
    >
      <Aurora />
      <MarcaDagua />
      {/* O azul some antes da seção Sobre */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-bg to-transparent" />

      <Container>
        <div ref={bloco}>
          {/* Traço com a largura exata do "A" */}
          <m.div aria-hidden {...entrada(0)} style={traco} className="mb-4 h-[3px] bg-accent" />

          <h1
            style={tamanho ? { fontSize: tamanho } : undefined}
            className="pb-[0.06em] font-display text-[clamp(4.25rem,22vw,10rem)] leading-[0.9] font-bold tracking-[-0.045em]"
          >
            <m.span {...entrada(1)} className="block">
              <span ref={texto} className="block w-fit">
                {nome}{" "}
              </span>
            </m.span>
            <m.span {...entrada(2)} className="block">
              <span className="text-accent">{sobrenome[0]}</span>
              <span className="texto-contorno">{sobrenome.slice(1)}</span>
            </m.span>
          </h1>

          <m.p {...entrada(3)} className="mt-6 text-lg leading-snug font-semibold md:text-2xl md:leading-snug">
            {antes && <>{antes} </>}
            <PalavraAnimada key={idioma} palavras={palavras} />
            {depois && <> {depois}</>}
          </m.p>

          <m.p {...entrada(4)} className="mt-3 max-w-md text-base leading-relaxed text-pretty text-muted">
            {frase}
          </m.p>

          <m.div {...entrada(5)} className="mt-8 flex flex-wrap items-center gap-6">
            <a href="#projetos" className={`${classeLink} text-accent`}>
              {verProjetos}
              <ArrowRight size={16} aria-hidden className={classeSeta} />
            </a>
            <a href="#contato" className={`${classeLink} text-fg`}>
              {contato}
              <ArrowRight size={16} aria-hidden className={classeSeta} />
            </a>
          </m.div>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-4 flex justify-end">
        <a
          href="#sobre"
          aria-label={p.ui.rolarParaSobre}
          className="-mr-3 grid size-11 place-items-center text-fg transition-colors hover:text-accent"
        >
          <ChevronDown size={20} strokeWidth={1.5} aria-hidden className="animate-bounce-leve motion-reduce:animate-none" />
        </a>
      </Container>
    </section>
  );
}
