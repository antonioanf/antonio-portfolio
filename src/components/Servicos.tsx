import { Globe, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react";
import { useIdioma } from "../context/LanguageContext";
import type { ServicoIcone } from "../data/perfil";
import Marquee from "./Marquee";
import { Container, Reveal, Secao, SectionHeader } from "./ui";

const servicoIcones: Record<ServicoIcone, LucideIcon> = {
  site: Globe,
  painel: LayoutDashboard,
  celular: Smartphone,
};

export default function Servicos() {
  const { p } = useIdioma();
  const { titulo, lista } = p.servicos;

  return (
    <Secao id="servicos" malha="tracos" className="min-h-svh overflow-x-clip md:min-h-0">
      <Container>
        <SectionHeader rotulo={p.navegacao[2].rotulo} titulo={titulo} linha2Suave />

        <ul className="grid gap-4 md:grid-cols-3">
          {lista.map((s, i) => {
            const Icone = servicoIcones[s.icone];
            return (
              <li key={s.icone}>
                <Reveal delay={0.16 + i * 0.08} className="h-full">
                  <div className="group h-full rounded-2xl border border-border p-6 transition-colors hover:border-accent/50 active:border-accent/50">
                    <span className="grid size-11 place-items-center rounded-xl border border-border text-accent transition-transform group-hover:-translate-y-0.5 group-active:-translate-y-0.5">
                      <Icone size={22} strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg leading-snug font-semibold">{s.titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.frase}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>

      <Marquee />
    </Secao>
  );
}
