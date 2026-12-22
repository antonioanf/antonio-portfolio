import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import { Botao, Container, externo, Reveal, Secao, SectionHeader } from "../ui";
import ProjetoCard from "./ProjetoCard";

export default function Projetos() {
  const { p } = useIdioma();
  const { titulo, lista, verTodos, linkTodos } = p.projetos;
  const visiveis = lista.filter((x) => x.exibir);

  return (
    <Secao id="projetos" malha="grade">
      <Container>
        <SectionHeader rotulo={p.navegacao[3].rotulo} titulo={titulo} />

        <div className="space-y-14 lg:space-y-28">
          {visiveis.map((x, i) => (
            <ProjetoCard key={x.id} projeto={x} indice={i} />
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center lg:mt-28">
          <Botao href={linkTodos} {...externo} className="group px-6 py-3">
            {verTodos}
            <ArrowUpRight
              size={16}
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5"
            />
            <span className="sr-only">{p.ui.novaAba}</span>
          </Botao>
        </Reveal>
      </Container>
    </Secao>
  );
}
