import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import { Botao, Container, externo, Reveal, SectionHeader } from "../ui";
import ProjetoCard from "./ProjetoCard";

export default function Projetos() {
  const { p } = useIdioma();
  const { titulo, lista, verTodos, linkTodos } = p.projetos;

  return (
    <section id="projetos" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader numero="03" rotulo={p.navegacao[2].rotulo} titulo={titulo} />

        <div className="space-y-16 lg:space-y-24">
          {lista
            .filter((x) => x.exibir)
            .map((x, i) => (
              <ProjetoCard key={x.id} projeto={x} invertido={i % 2 === 1} />
            ))}
        </div>

        <Reveal className="mt-16 lg:mt-24">
          <Botao href={linkTodos} {...externo} variante="secundario">
            {verTodos}
            <ArrowUpRight size={16} aria-hidden />
            <span className="sr-only">{p.ui.novaAba}</span>
          </Botao>
        </Reveal>
      </Container>
    </section>
  );
}
