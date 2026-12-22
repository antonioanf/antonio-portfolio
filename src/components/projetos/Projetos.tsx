import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import { Botao, Container, externo, Reveal, Secao, SectionHeader } from "../ui";
import ProjetoCard from "./ProjetoCard";

export default function Projetos() {
  const { p } = useIdioma();
  const { titulo, lista, contador, verTodos, linkTodos } = p.projetos;
  const visiveis = lista.filter((x) => x.exibir);

  return (
    <Secao id="projetos" alternada>
      <Container>
        <div className="relative">
          <SectionHeader inteiro rotulo={p.navegacao[3].rotulo} titulo={titulo} className="mb-12 md:mb-20" />
          {/* Mobile: na linha do rótulo. Desktop: na base do título. */}
          <Reveal delay={0.16} className="absolute top-0 right-0 md:top-auto md:bottom-1">
            <p className="text-sm text-muted">
              {String(visiveis.length).padStart(2, "0")} {contador}
            </p>
          </Reveal>
        </div>

        <div className="space-y-14 lg:space-y-28">
          {visiveis.map((x, i) => (
            <ProjetoCard key={x.id} projeto={x} indice={i} />
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center lg:mt-28">
          <Botao href={linkTodos} {...externo} variante="secundario">
            {verTodos}
            <ArrowUpRight size={16} aria-hidden />
            <span className="sr-only">{p.ui.novaAba}</span>
          </Botao>
        </Reveal>
      </Container>
    </Secao>
  );
}
