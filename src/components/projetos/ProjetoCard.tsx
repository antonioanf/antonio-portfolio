import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import { comNome, type Traduzido } from "../../data/traducao";
import { GithubIcon } from "../icons";
import { externo } from "../ui";
import { ImagemProjeto } from "./Mockup";

const classeIcone = "grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-accent";

export default function ProjetoCard({ projeto }: { projeto: Traduzido<Projeto> }) {
  const { ui } = useIdioma().p;
  const { titulo, descricao, imagem, linkSite, linkCodigo } = projeto;

  return (
    <article className="overflow-hidden rounded-2xl border border-border">
      <div className="aspect-[16/10] border-b border-border bg-surface-2">
        <ImagemProjeto src={imagem} titulo={titulo} className="object-left" />
      </div>
      <div className="flex items-center gap-2 py-3 pr-2 pl-4">
        <div className="min-w-0 flex-1">
          <h4 className="font-medium">{titulo}</h4>
          <p className="mt-0.5 text-sm text-muted">{descricao}</p>
        </div>
        <div className="flex shrink-0">
          {linkCodigo && (
            <a href={linkCodigo} {...externo} aria-label={`${comNome(ui.codigoDe, titulo)} ${ui.novaAba}`} className={classeIcone}>
              <GithubIcon />
            </a>
          )}
          {linkSite && (
            <a href={linkSite} {...externo} aria-label={`${comNome(ui.verSiteDe, titulo)} ${ui.novaAba}`} className={classeIcone}>
              <ArrowUpRight size={20} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
