import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import type { Traduzido } from "../../data/traducao";
import { GithubIcon } from "../icons";
import { Botao, externo, Reveal } from "../ui";
import Carrossel from "./Carrossel";
import ImagemProjeto from "./ImagemProjeto";

export default function ProjetoCard({ projeto, invertido }: { projeto: Traduzido<Projeto>; invertido: boolean }) {
  const { ui } = useIdioma().p;
  const { titulo, categoria, ano, descricao, tecnologias, imagem, linkSite, linkCodigo, exemplos } = projeto;
  const complemento = (
    <span className="sr-only">
      {titulo} {ui.novaAba}
    </span>
  );

  return (
    <Reveal>
      <article className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-x-8">
        <div className={`min-w-0 lg:col-span-7 ${invertido ? "lg:order-2" : ""}`}>
          {exemplos ? (
            <Carrossel titulo={titulo} exemplos={exemplos} />
          ) : (
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
              <ImagemProjeto src={imagem} titulo={titulo} />
            </div>
          )}
        </div>

        <div className={`min-w-0 lg:col-span-5 ${invertido ? "lg:pr-8" : "lg:pl-8"}`}>
          <p className="font-mono text-xs text-muted">
            {categoria} · {ano}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{titulo}</h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">{descricao}</p>

          <ul aria-label={ui.tecnologias} className="mt-4 flex flex-wrap gap-1.5">
            {tecnologias.map((t) => (
              <li key={t} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          {(linkSite || linkCodigo) && (
            <div className="mt-5 flex flex-wrap items-center gap-5">
              {linkSite && (
                <Botao href={linkSite} {...externo}>
                  {ui.verSite}
                  <ArrowUpRight size={16} aria-hidden />
                  {complemento}
                </Botao>
              )}
              {linkCodigo && (
                <a
                  href={linkCodigo}
                  {...externo}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
                >
                  <GithubIcon width={16} height={16} />
                  {ui.codigo}
                  {complemento}
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
