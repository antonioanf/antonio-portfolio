import { Code2, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react";
import { useIdioma } from "../context/LanguageContext";
import type { ServicoIcone } from "../data/perfil";
import { techIcons } from "./techIcons";
import { Container, Reveal, SectionHeader } from "./ui";

const servicoIcones: Record<ServicoIcone, LucideIcon> = {
  codigo: Code2,
  painel: LayoutDashboard,
  celular: Smartphone,
};

export default function Stack() {
  const { p } = useIdioma();
  const { titulo, servicos, stackTitulo, stack } = p.criacao;

  return (
    <section id="criacao" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader numero="02" rotulo={p.navegacao[1].rotulo} titulo={titulo} />

        <ul className="grid gap-4 md:grid-cols-3">
          {servicos.map((s, i) => {
            const Icone = servicoIcones[s.icone];
            return (
              <li key={s.icone}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="group h-full rounded-2xl border border-border p-6 transition-colors hover:border-accent active:border-accent lg:p-8">
                    <Icone
                      size={24}
                      strokeWidth={1.75}
                      aria-hidden
                      className="text-accent transition-transform group-hover:-translate-y-0.5 group-active:-translate-y-0.5"
                    />
                    <h3 className="mt-6 text-base font-semibold md:text-lg">{s.titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.frase}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-12 md:mt-16">
          <h3 className="mb-5 font-mono text-xs tracking-[0.2em] text-muted uppercase">{stackTitulo}</h3>
          <ul className="flex flex-wrap gap-2">
            {stack.map((t) => {
              const Icone = techIcons[t.icone];
              return (
                <li
                  key={t.icone}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-2 text-sm font-medium"
                >
                  <Icone size={14} aria-hidden />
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
