import { useIdioma } from "../context/LanguageContext";
import { Botao, Container, Reveal, Secao, SectionHeader } from "./ui";

export default function Sobre() {
  const { p } = useIdioma();
  const { titulo, subtitulo, paragrafos, numeros, trajetoriaTitulo, trajetoria, baixarCurriculo } = p.sobre;

  return (
    <Secao id="sobre" malha="grade" className="min-h-svh md:min-h-0">
      <Container>
        <SectionHeader rotulo={p.navegacao[1].rotulo} titulo={titulo} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Reveal delay={0.16} className="max-w-2xl space-y-5 text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">
              <p className="font-medium text-fg">{subtitulo}</p>
              {paragrafos.map((texto, i) => (
                <p key={i}>{texto}</p>
              ))}
            </Reveal>

            <Reveal delay={0.24} className="mt-10">
              <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {numeros.map((n) => (
                  <div key={n.rotulo} className="flex flex-col-reverse justify-end rounded-2xl border border-border p-4">
                    <dt className="mt-1.5 text-xs leading-snug text-muted">{n.rotulo}</dt>
                    <dd className="font-display text-3xl font-bold tracking-tight whitespace-nowrap">{n.valor}</dd>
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
          </div>

          <Reveal delay={0.24} className="lg:col-span-5 lg:pl-8">
            <h3 className="mb-6 text-sm font-medium text-muted">{trajetoriaTitulo}</h3>
            {/* Do mais recente para o mais antigo: o primeiro item leva o marcador em destaque */}
            <ol className="ml-1 border-l border-border">
              {trajetoria.map((t, i) => (
                <li key={t.titulo} className="relative pb-6 pl-6 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute top-1 -left-[4.5px] size-2 rounded-full ring-4 ring-bg ${i === 0 ? "bg-fg" : "bg-border"}`}
                  />
                  <p className="font-mono text-xs text-muted">
                    {t.periodo}
                    {t.detalhe && ` · ${t.detalhe}`}
                  </p>
                  <p className="mt-1 text-base leading-snug font-semibold">{t.titulo}</p>
                  {t.local && <p className="mt-1 text-sm text-muted">{t.local}</p>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </Secao>
  );
}
