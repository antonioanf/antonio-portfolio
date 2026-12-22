import { useIdioma } from "../../context/LanguageContext";
import { Container, Reveal, SectionHeader } from "../ui";
import ProjetoCard from "./ProjetoCard";
import ProjetoDestaque from "./ProjetoDestaque";

export default function Projetos() {
  const { p } = useIdioma();
  const destaques = p.projetos.destaques.filter((x) => x.exibir);
  const academicos = p.projetos.academicos.filter((x) => x.exibir);

  return (
    <section id="projetos" className="py-24 md:py-32">
      <Container>
        <SectionHeader numero="03" rotulo={p.navegacao[2].rotulo} titulo={p.projetos.titulo} />

        <div className="space-y-20 md:space-y-28">
          {destaques.map((x, i) => (
            <ProjetoDestaque key={x.id} projeto={x} invertido={i % 2 === 1} />
          ))}
        </div>

        {academicos.length > 0 && (
          <div className="mt-24 md:mt-32">
            <h3 className="mb-8 font-mono text-xs tracking-[0.2em] text-muted uppercase">{p.projetos.academicosTitulo}</h3>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {academicos.map((x) => (
                <Reveal key={x.id}>
                  <ProjetoCard projeto={x} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
