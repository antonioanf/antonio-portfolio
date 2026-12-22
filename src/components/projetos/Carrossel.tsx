import { ArrowUpRight } from "lucide-react";
import { useState, type UIEvent } from "react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import type { Traduzido } from "../../data/traducao";
import { externo } from "../ui";
import ImagemProjeto from "./ImagemProjeto";

type Exemplos = NonNullable<Traduzido<Projeto>["exemplos"]>;

/**
 * Capturas em molduras de celular. Mobile: carrossel com cerca de dois à vista.
 * De sm em diante: os três lado a lado, com o do meio 8% maior.
 */
export default function Carrossel({ titulo, exemplos }: { titulo: string; exemplos: Exemplos }) {
  const { ui } = useIdioma().p;
  const [ativo, setAtivo] = useState(0);

  const aoRolar = (e: UIEvent<HTMLUListElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const total = scrollWidth - clientWidth;
    if (total <= 0) return;
    // O último celular não chega à esquerda da tela: ele fica ativo quando o trilho acaba
    const passo = scrollWidth / exemplos.length;
    setAtivo(scrollLeft >= total - 4 ? exemplos.length - 1 : Math.min(Math.round(scrollLeft / passo), exemplos.length - 2));
  };

  return (
    <div>
      {/* No mobile o trilho vai até as bordas da tela (compensa o px-6 do Container) */}
      <ul
        onScroll={aoRolar}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pt-2 pb-1 [scrollbar-width:none] sm:mx-0 sm:items-end sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {exemplos.map((ex, i) => (
          <li
            key={ex.href}
            className={`group relative w-[44vw] max-w-[180px] shrink-0 snap-start text-center sm:w-auto sm:shrink ${
              i === 1 ? "sm:max-w-[200px] sm:flex-[1.08]" : "sm:max-w-[185px] sm:flex-1"
            }`}
          >
            <div
              style={{ background: ex.fundo }}
              className="flex aspect-[9/19.5] flex-col overflow-hidden rounded-[1.75rem] border border-moldura shadow-lg shadow-black/10 transition-transform duration-300 group-hover:-translate-y-1.5"
            >
              <div aria-hidden className="flex h-5 shrink-0 items-end justify-center">
                <span className="h-3 w-11 rounded-full bg-black" />
              </div>
              <div className={`min-h-0 flex-1 [&_img]:object-top ${ex.inteira ? "[&_img]:object-contain" : ""}`}>
                <ImagemProjeto src={ex.imagem} titulo={`${titulo} (${ex.rotulo})`} />
              </div>
            </div>
            {/* O after estica o link: tocar na captura também abre o convite */}
            <a href={ex.href} {...externo} className="mt-3 block after:absolute after:inset-0">
              <span className="block text-sm font-semibold">{ex.rotulo}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-accent">
                {ui.abrir}
                <ArrowUpRight size={12} aria-hidden />
              </span>
              <span className="sr-only">{ui.novaAba}</span>
            </a>
          </li>
        ))}
      </ul>

      <div aria-hidden className="mt-4 flex justify-center gap-2 sm:hidden">
        {exemplos.map((ex, i) => (
          <span key={ex.href} className={`size-1.5 rounded-full transition-colors ${i === ativo ? "bg-fg" : "bg-border"}`} />
        ))}
      </div>
    </div>
  );
}
