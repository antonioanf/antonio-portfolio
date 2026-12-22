import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useIdioma } from "../../context/LanguageContext";
import type { Projeto } from "../../data/perfil";
import type { Traduzido } from "../../data/traducao";
import { GithubIcon } from "../icons";
import { Botao, ease, externo } from "../ui";
import Carrossel from "./Carrossel";
import ImagemProjeto from "./ImagemProjeto";

const bloco: Variants = {
  oculto: { opacity: 0, y: 24 },
  visivel: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Revela da esquerda para a direita. A folga de 48px evita cortar o brilho da borda. */
const imagemVariantes: Variants = {
  oculto: { clipPath: "inset(-48px 100% -48px -48px)" },
  visivel: { clipPath: "inset(-48px -48px -48px -48px)", transition: { duration: 0.9, ease, delay: 0.1 } },
};

export default function ProjetoCard({ projeto, indice }: { projeto: Traduzido<Projeto>; indice: number }) {
  const { ui, projetos } = useIdioma().p;
  const reduzir = useReducedMotion();
  const { titulo, tipo, ano, funcao, descricao, tecnologias, imagem, linkSite, linkCodigo, exemplos } = projeto;
  const { rotulos } = projetos;
  const invertido = indice % 2 === 1;
  const metadados = [
    { rotulo: rotulos.tipo, valor: tipo },
    { rotulo: rotulos.ano, valor: ano },
    { rotulo: rotulos.funcao, valor: funcao },
  ].filter((d) => d.valor);
  const complemento = (
    <span className="sr-only">
      {titulo} {ui.novaAba}
    </span>
  );

  return (
    <m.article
      variants={bloco}
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      className={`grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-8 ${
        indice > 0 ? "border-t border-border pt-14 lg:border-t-0 lg:pt-0" : ""
      }`}
    >
      <m.div
        variants={reduzir ? undefined : imagemVariantes}
        className={`min-w-0 lg:col-span-7 ${invertido ? "lg:order-2" : ""}`}
      >
        {exemplos ? (
          <Carrossel titulo={titulo} exemplos={exemplos} />
        ) : (
          <div className="group aspect-[4/3] overflow-hidden rounded-2xl border border-border transition-[border-color,box-shadow] duration-500 hover:border-accent/60 hover:shadow-[0_0_40px_-8px_rgb(37_99_235/0.45)] lg:aspect-[16/10]">
            <div className="h-full origin-left transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <ImagemProjeto src={imagem} titulo={titulo} />
            </div>
          </div>
        )}
      </m.div>

      <div className={`min-w-0 lg:col-span-5 ${invertido ? "lg:pr-8" : "lg:pl-8"}`}>
        <div className="flex items-start gap-4 md:gap-5">
          <span aria-hidden className="font-display text-5xl leading-[0.8] font-bold tracking-tight text-moldura md:text-6xl md:leading-[0.8]">
            {String(indice + 1).padStart(2, "0")}
          </span>
          <h3 className="min-w-0 font-display text-2xl leading-tight font-semibold tracking-tight text-balance md:text-4xl md:leading-tight">
            {titulo}
          </h3>
        </div>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{descricao}</p>

        <dl className="mt-6 flex justify-between gap-x-4 border-y border-border py-4 text-xs">
          {metadados.map((d) => (
            <div key={d.rotulo}>
              <dt className="tracking-wider text-muted uppercase">{d.rotulo}</dt>
              <dd className="mt-1.5 leading-snug text-fg">{d.valor}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label={ui.tecnologias} className="mt-5 flex flex-wrap gap-1.5">
          {tecnologias.map((t) => (
            <li key={t} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>

        {(linkSite || linkCodigo) && (
          <div className="mt-6 flex flex-wrap items-center gap-5">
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
    </m.article>
  );
}
