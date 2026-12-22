import { useIdioma } from "../context/LanguageContext";
import { Container, Reveal } from "./ui";

/** Faixa compacta, sem número de seção: não entra no menu. */
export default function Processo() {
  const { titulo, etapas } = useIdioma().p.processo;

  return (
    <section id="processo" className="border-t border-border py-16 md:py-20">
      <Container>
        <Reveal>
          <h2 className="mb-8 font-mono text-xs tracking-[0.2em] text-muted uppercase">{titulo}</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {etapas.map((etapa, i) => (
              <li key={etapa.titulo} className="flex gap-4">
                <span aria-hidden className="font-mono text-sm leading-6 text-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium">{etapa.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{etapa.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
