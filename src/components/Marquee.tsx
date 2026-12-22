import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import { techIcons } from "./techIcons";

export default function Marquee() {
  const { p } = useIdioma();
  const [pausado, setPausado] = useState(false);

  const grupo = (copia: boolean) => (
    <ul aria-hidden={copia || undefined} className={`flex shrink-0 items-center ${copia ? "motion-reduce:hidden" : ""}`}>
      {p.marquee.map((t) => {
        const Icone = techIcons[t.icone];
        return (
          <li key={t.icone} className="flex items-center gap-2.5 px-5 whitespace-nowrap">
            <Icone size={18} aria-hidden className="shrink-0" />
            <span className="text-sm font-medium">{t.nome}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-label={p.ui.tecnologiasQueUso} className="flex h-12 items-center bg-azul text-white">
      {/* Com movimento reduzido a faixa fica parada e pode ser arrastada */}
      <div className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className="marquee-track flex w-max animate-marquee motion-reduce:animate-none"
          style={pausado ? { animationPlayState: "paused" } : undefined}
        >
          {grupo(false)}
          {grupo(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPausado((v) => !v)}
        aria-label={pausado ? p.ui.continuarFaixa : p.ui.pausarFaixa}
        className="grid size-12 shrink-0 place-items-center transition-colors hover:bg-white/15 focus-visible:outline-white focus-visible:-outline-offset-4 motion-reduce:hidden"
      >
        {pausado ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </section>
  );
}
