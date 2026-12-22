import { Globe, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { useIdioma } from "../context/LanguageContext";
import type { ServicoIcone, TechIcone } from "../data/perfil";
import { techCores, techIcons } from "./techIcons";
import { Container, Reveal, SectionHeader } from "./ui";

const servicoIcones: Record<ServicoIcone, LucideIcon> = {
  site: Globe,
  painel: LayoutDashboard,
  celular: Smartphone,
};

/** Ícone cinza que ganha a cor oficial da marca quando o elemento `group/tec` em volta recebe hover ou toque. */
function IconeTec({ icone, tamanho }: { icone: TechIcone; tamanho: number }) {
  const Icone = techIcons[icone];
  return (
    <span
      style={{ "--marca": techCores[icone] ?? "var(--fg)" } as CSSProperties}
      className="shrink-0 text-muted transition-colors group-hover/tec:text-(--marca) group-active/tec:text-(--marca)"
    >
      <Icone size={tamanho} aria-hidden />
    </span>
  );
}

export default function Servicos() {
  const { p } = useIdioma();
  const { titulo, lista, ferramentasTitulo, ferramentas } = p.servicos;

  return (
    <section id="servicos" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader rotulo={p.navegacao[2].rotulo} titulo={titulo} linha2Suave />

        <ul className="grid gap-4 md:grid-cols-3">
          {lista.map((s, i) => {
            const Icone = servicoIcones[s.icone];
            return (
              <li key={s.icone}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-border p-6 transition-colors hover:border-accent/50 active:border-accent/50">
                    <span className="grid size-11 place-items-center rounded-xl border border-border text-accent transition-transform group-hover:-translate-y-0.5 group-active:-translate-y-0.5">
                      <Icone size={22} strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg leading-snug font-semibold">{s.titulo}</h3>
                    <p className="mt-2 mb-6 text-sm leading-relaxed text-muted">{s.frase}</p>
                    <ul
                      aria-label={p.ui.tecnologias}
                      className="mt-auto grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-5 md:grid-cols-1 lg:grid-cols-2"
                    >
                      {s.tecnologias.map((t) => (
                        <li key={t.icone} className="group/tec flex items-center gap-2 text-xs text-muted">
                          <IconeTec icone={t.icone} tamanho={18} />
                          {t.nome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-12 md:mt-16">
          <h3 className="mb-6 text-center text-sm text-muted md:text-left">{ferramentasTitulo}</h3>
          <ul className="grid grid-cols-6 place-items-center gap-y-6 md:flex md:flex-wrap md:justify-between">
            {ferramentas.map((t) => (
              <li key={t.icone} title={t.nome} className="group/tec">
                <IconeTec icone={t.icone} tamanho={28} />
                <span className="sr-only">{t.nome}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
