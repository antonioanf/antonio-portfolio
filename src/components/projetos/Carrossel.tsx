import { ArrowUpRight } from "lucide-react";
import { useState, type UIEvent } from "react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import type { Traduzido } from "../../data/traducao";
import { externo } from "../ui";
import ImagemProjeto from "./ImagemProjeto";

type Exemplos = NonNullable<Traduzido<Projeto>["exemplos"]>;

/** Capturas de celular. Mobile: arrasta e encaixa, com ~1,3 à vista. De sm em diante: lado a lado. */
export default function Carrossel({ titulo, exemplos }: { titulo: string; exemplos: Exemplos }) {
  const { ui } = useIdioma().p;
  const [ativo, setAtivo] = useState(0);

  const aoRolar = (e: UIEvent<HTMLUListElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const total = scrollWidth - clientWidth;
    if (total > 0) setAtivo(Math.round((scrollLeft / total) * (exemplos.length - 1)));
  };

  return (
    <div>
      {/* No mobile o trilho vai até as bordas da tela (compensa o px-5 do Container) */}
      <ul
        onScroll={aoRolar}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:gap-4 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {exemplos.map((ex) => (
          <li key={ex.href} className="relative w-[78%] shrink-0 snap-start sm:w-auto sm:flex-1">
            <div className="aspect-[311/590] overflow-hidden rounded-2xl border border-border bg-surface">
              <ImagemProjeto src={ex.imagem} titulo={`${titulo} (${ex.rotulo})`} />
            </div>
            {/* O after estica o link: tocar na captura também abre o convite */}
            <a
              href={ex.href}
              {...externo}
              className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 pt-1 text-sm after:absolute after:inset-0"
            >
              <span>{ex.rotulo}</span>
              <span className="inline-flex items-center gap-1 font-medium text-accent">
                {ui.abrir}
                <ArrowUpRight size={14} aria-hidden />
              </span>
              <span className="sr-only">{ui.novaAba}</span>
            </a>
          </li>
        ))}
      </ul>

      <div aria-hidden className="mt-2 flex justify-center gap-2 sm:hidden">
        {exemplos.map((ex, i) => (
          <span key={ex.href} className={`size-1.5 rounded-full transition-colors ${i === ativo ? "bg-accent" : "bg-border"}`} />
        ))}
      </div>
    </div>
  );
}
