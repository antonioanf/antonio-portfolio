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

export default function Servicos() {
  const { p } = useIdioma();
  const { titulo, lista, stackTitulo, stack } = p.servicos;

  return (
    <section id="servicos" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader rotulo={p.navegacao[2].rotulo} titulo={titulo} />

        <ul className="grid gap-4 md:grid-cols-3">
          {lista.map((s, i) => {
            const Icone = servicoIcones[s.icone];
            return (
              <li key={s.icone}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="group h-full rounded-2xl border border-border p-6 transition-colors hover:border-fg active:border-fg lg:p-8">
                    <Icone
                      size={24}
                      strokeWidth={1.75}
                      aria-hidden
                      className="text-fg transition-transform group-hover:-translate-y-0.5 group-active:-translate-y-0.5"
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
          <h3 className="mb-5 text-sm font-medium text-muted">{stackTitulo}</h3>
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
