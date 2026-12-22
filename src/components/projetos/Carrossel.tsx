import { ArrowUpRight } from "lucide-react";
import { useState, type UIEvent } from "react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import type { Traduzido } from "../../data/traducao";
import { externo } from "../ui";
import ImagemProjeto from "./ImagemProjeto";

type Exemplos = NonNullable<Traduzido<Projeto>["exemplos"]>;

/**
 * Capturas em molduras de celular. Mobile: um por vez, centralizado, com as bordas dos vizinhos à vista.
 * De sm em diante: lado a lado, com o do meio maior e à frente.
 */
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
      {/* No mobile o trilho vai até as bordas da tela (compensa o px-6 do Container). --cel é a largura do celular. */}
      <ul
        onScroll={aoRolar}
        className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc((100vw-var(--cel))/2)] pt-2 pb-1 [--cel:min(64vw,16rem)] [scrollbar-width:none] sm:mx-0 sm:items-end sm:gap-0 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {exemplos.map((ex, i) => {
          const meio = i === 1;
          return (
            <li
              key={ex.href}
              className={`group relative w-(--cel) shrink-0 snap-center sm:w-auto sm:shrink ${
                meio ? "sm:z-10 sm:-mx-3 sm:flex-[1.2]" : "sm:flex-1"
              }`}
            >
              <div
                className={`rounded-[2rem] border border-border bg-surface p-1.5 transition-transform duration-300 group-hover:-translate-y-2 ${
                  meio ? "shadow-xl shadow-black/20" : "shadow-lg shadow-black/10"
                }`}
              >
                <div className="overflow-hidden rounded-[1.6rem]" style={{ background: ex.fundo }}>
                  <div aria-hidden className="flex h-6 items-end justify-center">
                    <span className="h-4 w-14 rounded-full bg-black" />
                  </div>
                  <div className="aspect-[264/515] [&_img]:object-top">
                    <ImagemProjeto src={ex.imagem} titulo={`${titulo} (${ex.rotulo})`} />
                  </div>
                </div>
              </div>
              {/* O after estica o link: tocar na captura também abre o convite */}
              <a
                href={ex.href}
                {...externo}
                className="mt-2 flex min-h-11 flex-wrap items-center justify-center gap-x-2.5 text-sm after:absolute after:inset-0"
              >
                <span>{ex.rotulo}</span>
                <span className="inline-flex items-center gap-1 font-medium text-accent">
                  {ui.abrir}
                  <ArrowUpRight size={14} aria-hidden />
                </span>
                <span className="sr-only">{ui.novaAba}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div aria-hidden className="mt-2 flex justify-center gap-2 sm:hidden">
        {exemplos.map((ex, i) => (
          <span key={ex.href} className={`size-1.5 rounded-full transition-colors ${i === ativo ? "bg-accent" : "bg-border"}`} />
        ))}
      </div>
    </div>
  );
}
