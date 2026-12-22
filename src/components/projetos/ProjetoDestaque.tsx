import { m } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { useIdioma } from "../../context/LanguageContext";
import type { ProjetoDestaque as TProjeto } from "../../data/perfil";
import { comNome, type Traduzido } from "../../data/traducao";
import { GithubIcon } from "../icons";
import { Botao, externo, Reveal } from "../ui";
import { BrowserFrame, ImagemProjeto } from "./Mockup";

export default function ProjetoDestaque({ projeto, invertido }: { projeto: Traduzido<TProjeto>; invertido: boolean }) {
  const { ui } = useIdioma().p;
  const [aberto, setAberto] = useState(false);
  const idDetalhes = useId();
  const { titulo, exemplos = [], destaques = [], linkSite, linkCodigo } = projeto;
  const dominio = projeto.dominio ?? linkSite.replace(/^https?:\/\/|\/$/g, "");
  const sites = exemplos.length > 0 ? exemplos : linkSite ? [{ rotulo: ui.verSite, href: linkSite }] : [];

  return (
    <Reveal>
      <article className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className={`relative ${invertido ? "lg:order-2" : ""}`}>
          <BrowserFrame url={dominio}>
            {exemplos.length > 0 ? (
              // Telas de celular lado a lado; no mobile sobra espaço embaixo para o selo
              <div className="flex h-full items-start justify-center gap-[3.5%] bg-surface-2 pt-[4%] lg:items-center lg:pt-0">
                {exemplos.map((ex) => (
                  <a
                    key={ex.href}
                    href={ex.href}
                    {...externo}
                    aria-label={`${comNome(ui.abrirConvite, ex.rotulo)} ${ui.novaAba}`}
                    className="aspect-[311/590] h-[72%] overflow-hidden rounded-md border border-border-strong transition-colors hover:border-accent md:rounded-lg lg:h-[66%]"
                  >
                    <ImagemProjeto src={ex.imagem} titulo={`${titulo} (${ex.rotulo})`} className="object-top" />
                  </a>
                ))}
              </div>
            ) : (
              <ImagemProjeto src={projeto.imagem} titulo={titulo} className="object-left-top" />
            )}
          </BrowserFrame>
          {/* Selo com o nome: no desktop o título fica ao lado da imagem */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/85 px-3.5 py-1.5 text-sm font-medium text-white lg:hidden"
          >
            {titulo}
          </span>
        </div>

        <div>
          <h3 className="sr-only font-display text-3xl font-bold tracking-tight lg:not-sr-only lg:mb-4 lg:block">{titulo}</h3>
          <p className="font-mono text-xs text-muted">
            {projeto.categoria} · {projeto.ano}
          </p>
          <p className={`mt-3 leading-relaxed text-muted ${aberto ? "" : "line-clamp-3 lg:line-clamp-none"}`}>
            {projeto.descricao}
          </p>

          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-controls={idDetalhes}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent lg:hidden"
          >
            {aberto ? ui.verMenos : ui.verMais}
            <span className="sr-only">: {titulo}</span>
            <ChevronDown size={16} aria-hidden className={`transition-transform ${aberto ? "rotate-180" : ""}`} />
          </button>

          {/* No mobile anima a altura; no lg+ as classes com "!" vencem o estilo inline e tudo fica visível. */}
          <m.div
            id={idDetalhes}
            initial={false}
            animate={
              aberto
                ? { height: "auto", opacity: 1, visibility: "visible" }
                : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }
            }
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden lg:visible! lg:h-auto! lg:opacity-100!"
          >
            <ul className="space-y-1.5 pt-2 text-sm lg:pt-5">
              {[projeto.contexto, projeto.status === "andamento" ? ui.andamento : ui.concluido, ...destaques].map((d) => (
                <li key={d} className="flex items-center gap-2.5">
                  <span aria-hidden className="size-1 rounded-full bg-accent" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="pt-4 font-mono text-xs leading-relaxed text-muted">
              <span className="sr-only">{ui.tecnologias}: </span>
              {projeto.tecnologias.join(" · ")}
            </p>
          </m.div>

          {(sites.length > 0 || linkCodigo) && (
            <div className="mt-4 flex flex-wrap gap-2 lg:mt-7">
              {sites.map((s) => (
                <Botao key={s.href} href={s.href} {...externo}>
                  {s.rotulo}
                  <ArrowUpRight size={16} aria-hidden />
                  <span className="sr-only">
                    {titulo} {ui.novaAba}
                  </span>
                </Botao>
              ))}
              {linkCodigo && (
                <Botao href={linkCodigo} {...externo} variante="secundario">
                  <GithubIcon width={16} height={16} /> {ui.codigo}
                  <span className="sr-only">
                    {titulo} {ui.novaAba}
                  </span>
                </Botao>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
