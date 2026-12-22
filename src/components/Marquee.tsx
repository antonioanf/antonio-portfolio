import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { techIcons } from "./techIcons";
import { Container, Reveal } from "./ui";

/** Faixa azul de ferramentas, de borda a borda. A seção em volta precisa de overflow-x-clip, por causa da inclinação. */
export default function Marquee() {
  const { p } = useIdioma();
  const { ferramentasTitulo, ferramentas } = p.servicos;
  const [pausado, setPausado] = useState(false);

  const grupo = (copia: boolean) => (
    <ul
      aria-hidden={copia || undefined}
      className={`flex min-w-[104vw] shrink-0 items-center justify-around ${copia ? "motion-reduce:hidden" : ""}`}
    >
      {ferramentas.map((t) => {
        const Icone = techIcons[t.icone];
        return (
          <li key={t.icone} className="flex items-center gap-3 px-6 whitespace-nowrap md:px-8">
            <Icone size={24} aria-hidden className="shrink-0" />
            <span className="font-display text-base font-medium md:text-lg">{t.nome}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <Reveal delay={0.16} className="mt-16 md:mt-20">
      <Container className="mb-3 flex items-center justify-between md:mb-8">
        <h3 className="text-sm text-muted">{ferramentasTitulo}</h3>
        <button
          type="button"
          onClick={() => setPausado((v) => !v)}
          aria-label={pausado ? p.ui.continuarFaixa : p.ui.pausarFaixa}
          className="-mr-3.5 grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg motion-reduce:hidden"
        >
          {pausado ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      </Container>

      {/* Com movimento reduzido a faixa fica parada e pode ser arrastada */}
      <div className="faixa overflow-hidden bg-accent py-5 text-white motion-reduce:overflow-x-auto md:-mx-[2vw] md:-rotate-2 md:py-6">
        <div
          className="faixa-trilho flex w-max animate-marquee will-change-transform motion-reduce:animate-none"
          style={pausado ? { animationPlayState: "paused" } : undefined}
        >
          {grupo(false)}
          {grupo(true)}
        </div>
      </div>
    </Reveal>
  );
}
