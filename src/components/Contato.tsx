import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../context/LanguageContext";
import { Container, externo, Reveal, Secao, SectionHeader } from "./ui";

export default function Contato() {
  const { p } = useIdioma();
  const { titulo, frase, escolha, canais } = p.contato;

  return (
    <Secao id="contato" className="tema-invertido isolate min-h-svh bg-bg text-fg md:min-h-0">
      <div aria-hidden className="malha-pontos malha-centro absolute inset-0 -z-1" />
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <SectionHeader inteiro rotulo={p.navegacao[4].rotulo} titulo={titulo} className="mb-6" />
          <Reveal delay={0.16}>
            <p className="max-w-md text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">{frase}</p>
          </Reveal>
        </div>

        <Reveal delay={0.24} className="lg:col-span-6">
          <h3 className="mb-5 text-sm font-medium text-muted">{escolha}</h3>
          <ul className="border-t border-border">
            {canais
              .filter((c) => c.valor && c.href)
              .map((c) => {
                const abreAba = !c.href.startsWith("mailto:");
                return (
                  <li key={c.id} className="border-b border-border">
                    <a href={c.href} {...(abreAba ? externo : {})} className="group flex items-center gap-5 py-5">
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-semibold transition-colors group-hover:text-accent">{c.rotulo}</span>
                        <span className="mt-0.5 block text-sm break-all text-muted">{c.valor}</span>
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
    </Secao>
  );
}
