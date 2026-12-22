import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { Botao, Container, ease } from "./ui";

/** Palavra em destaque do cargo que troca em loop (sobe e some, a próxima entra de baixo). */
function PalavraAnimada({ palavras, aDireita }: { palavras: string[]; aDireita: boolean }) {
  const reduzir = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduzir) return;
    const id = window.setInterval(() => setI((n) => n + 1), 2500);
    return () => window.clearInterval(id);
  }, [reduzir]);

  const palavra = palavras[reduzir ? 0 : i % palavras.length];

  return (
    // Todas as palavras ficam invisíveis na mesma célula, reservando a largura da maior
    <span className={`inline-grid overflow-hidden align-bottom font-bold text-accent ${aDireita ? "text-right" : "text-left"}`}>
      {palavras.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">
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
          transition={{ duration: 0.4, ease }}
        >
          {palavra}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

const entrada = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
});

export default function Hero() {
  const { p, idioma } = useIdioma();
  const { antes, palavras, depois, frase, verProjetos, entrarEmContato } = p.hero;
  const [nome, sobrenome] = p.nome.split(" ");

  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 pb-6">
      <div aria-hidden className="bg-diagonal pointer-events-none absolute inset-0 -z-10" />

      <Container className="flex flex-1 flex-col items-center">
        <div className="my-auto flex flex-col items-center">
          {/* O bloco tem a largura do nome, para alinhar o cargo à direita dele */}
          <m.div {...entrada(0)} className="w-fit">
            <h1 className="font-display text-[clamp(3.25rem,21vw,9rem)] leading-[0.86] font-bold tracking-[-0.055em]">
              <span className="block">{nome} </span>
              <span className="block">
                <span className="text-accent">{sobrenome[0]}</span>
                {sobrenome.slice(1)}
              </span>
            </h1>
            <p className="mt-5 text-right text-xs tracking-[0.18em] whitespace-nowrap uppercase sm:text-base">
              <span className="sr-only">{[antes, palavras[0], depois].filter(Boolean).join(" ")}</span>
              <span aria-hidden>
                {antes} <PalavraAnimada key={idioma} palavras={palavras} aDireita={!!depois} /> {depois}
              </span>
            </p>
          </m.div>

          <m.p {...entrada(0.1)} className="mt-10 max-w-sm text-center text-base leading-relaxed text-balance text-muted md:max-w-md md:text-lg">
            {frase}
          </m.p>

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
          className="grid size-12 place-items-center rounded-full text-muted transition-colors hover:text-accent"
        >
          <ChevronDown size={26} aria-hidden />
        </a>
      </Container>
    </section>
  );
}
