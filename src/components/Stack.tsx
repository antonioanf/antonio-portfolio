import { useIdioma } from "../context/LanguageContext";
import { techIcons } from "./techIcons";
import { Container, Reveal, SectionHeader } from "./ui";

export default function Stack() {
  const { p } = useIdioma();

  return (
    <section id="criacao" className="border-y border-border py-20 md:py-28">
      <Container>
        <SectionHeader
          numero="02"
          rotulo={p.navegacao[1].rotulo}
          titulo={p.criacao.titulo}
          className="mb-10 text-center md:mb-14"
        />
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {p.criacao.stack.map((t) => {
              const Icone = techIcons[t.icone];
              return (
                <li
                  key={t.icone}
                  className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border px-4 text-sm font-medium"
                >
                  <Icone size={16} aria-hidden />
                  {t.nome}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
