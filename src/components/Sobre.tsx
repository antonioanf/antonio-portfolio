import { useIdioma } from "../context/LanguageContext";
import { Botao, Container, Reveal, SectionHeader } from "./ui";

export default function Sobre() {
  const { p } = useIdioma();
  const { titulo, subtitulo, paragrafos, numeros, trajetoriaTitulo, trajetoria, baixarCurriculo } = p.sobre;

  return (
    <section id="sobre" className="py-20 md:py-28">
      <Container>
        <SectionHeader numero="01" rotulo={p.navegacao[0].rotulo} titulo={titulo} className="mb-6" />

        <Reveal className="mb-10 md:mb-14">
          <p className="max-w-2xl font-display text-2xl leading-snug font-medium tracking-tight text-balance">{subtitulo}</p>
        </Reveal>

        <Reveal className="grid gap-5 text-base leading-relaxed text-muted md:grid-cols-2 md:gap-12">
          {paragrafos.map((texto, i) => (
            <p key={i}>{texto}</p>
          ))}
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {numeros.map((n) => (
              <div key={n.rotulo} className="flex flex-col-reverse justify-end rounded-2xl border border-border p-4">
                <dt className="mt-1 text-sm leading-snug text-muted">{n.rotulo}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight">{n.valor}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {p.curriculo && (
          <Reveal className="mt-8">
            <Botao href={p.curriculo} download variante="secundario">
              <span aria-hidden className="size-1.5 rounded-full bg-fg" />
              {baixarCurriculo}
            </Botao>
          </Reveal>
        )}

        <Reveal className="mt-14 md:mt-20">
          <h3 className="mb-8 font-mono text-xs tracking-[0.2em] text-muted uppercase">{trajetoriaTitulo}</h3>
          <ol className="ml-1 border-l border-border">
            {trajetoria.map((t) => (
              <li key={t.titulo} className="relative pb-8 pl-6 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-8 md:pl-10">
                <span aria-hidden className="absolute top-1.5 -left-[4.5px] size-2 rounded-full bg-fg" />
                <p className="font-mono text-xs leading-6 text-muted">
                  {t.periodo}
                  {t.detalhe && <span className="text-fg"> · {t.detalhe}</span>}
                </p>
                <div>
                  <p className="font-medium">{t.titulo}</p>
                  {t.local && <p className="mt-0.5 text-sm text-muted">{t.local}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
