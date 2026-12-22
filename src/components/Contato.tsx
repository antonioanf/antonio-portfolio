import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../context/LanguageContext";
import { Container, externo, Reveal, SectionHeader } from "./ui";

export default function Contato() {
  const { p } = useIdioma();
  const { titulo, frase, escolha, canais } = p.contato;

  return (
    <section id="contato" className="tema-invertido border-t border-border bg-bg py-24 text-fg md:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <SectionHeader inteiro numero="04" rotulo={p.navegacao[3].rotulo} titulo={titulo} className="mb-6" />
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">{frase}</p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6">
          <h3 className="mb-5 font-mono text-xs tracking-[0.2em] text-muted uppercase">{escolha}</h3>
          <ul className="border-t border-border">
            {canais
              .filter((c) => c.valor && c.href)
              .map((c, i) => {
                const abreAba = !c.href.startsWith("mailto:");
                return (
                  <li key={c.id} className="border-b border-border">
                    <a href={c.href} {...(abreAba ? externo : {})} className="group flex items-center gap-5 py-5 md:gap-8">
                      <span aria-hidden className="font-mono text-xs text-muted">
                        0{i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-semibold transition-colors group-hover:text-accent">{c.rotulo}</span>
                        <span className="mt-0.5 block font-mono text-xs break-all text-muted">{c.valor}</span>
                        {abreAba && <span className="sr-only"> {p.ui.novaAba}</span>}
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="shrink-0 text-muted transition-colors group-hover:text-accent"
                      />
                    </a>
                  </li>
                );
              })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
