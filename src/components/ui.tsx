import { m } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Titulo } from "../data/traducao";
import Aurora from "./Aurora";
import Malha, { type TipoMalha } from "./Malha";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Atributos de links que abrem em outra aba. */
export const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>{children}</div>;
}

/** Entrada discreta ao aparecer na tela. O MotionConfig do App tira o movimento com prefers-reduced-motion. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease, delay }}
    >
      {children}
    </m.div>
  );
}

/** Linha azul no topo da seção, que se abre do centro quando ela entra na tela. */
function Divisor() {
  return (
    <m.div
      aria-hidden
      initial="apagado"
      whileInView="aceso"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className="absolute inset-x-0 top-0 h-px"
    >
      <m.div
        variants={{ apagado: { scaleX: 0 }, aceso: { scaleX: 1 } }}
        transition={{ duration: 1.2, ease }}
        className="h-full bg-linear-to-r from-transparent via-accent/60 to-transparent"
      />
    </m.div>
  );
}

/** Seção de fundo sólido, com divisor no topo e grade ou traços atrás do conteúdo. `aurora`: manchas azuis por baixo da malha. */
export function Secao({
  id,
  malha,
  aurora = false,
  className = "",
  children,
}: {
  id: string;
  malha: TipoMalha;
  aurora?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative isolate bg-bg py-24 md:py-32 ${className}`}>
      {aurora && (
        <>
          <Aurora />
          {/* O azul surge aos poucos, a partir do fundo da seção anterior */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/5 bg-linear-to-b from-bg to-transparent" />
        </>
      )}
      <Malha tipo={malha} />
      <Divisor />
      {children}
    </section>
  );
}

/** Título grande em duas linhas (`linha2Suave`: a segunda em cinza). */
export function TituloDuplo({ linhas: [linha1, linha2], linha2Suave }: { linhas: Titulo; linha2Suave?: boolean }) {
  return (
    <h2 className="font-display text-[min(2.25rem,9.2vw)] leading-none font-bold tracking-[-0.045em] md:text-6xl md:leading-none text-fg">
      <span className="block">{linha1} </span>
      <span className={`block ${linha2Suave ? "text-muted" : ""}`}>{linha2}</span>
    </h2>
  );
}

/** Rótulo e título em sequência (o conteúdo da seção entra depois, com delay de 0.16), à esquerda em 7 das 12 colunas (`inteiro`: ocupa toda a coluna em que está). */
export function SectionHeader({
  rotulo,
  titulo,
  inteiro = false,
  linha2Suave,
  className = "mb-10 md:mb-14",
}: {
  rotulo: string;
  titulo: Titulo;
  inteiro?: boolean;
  linha2Suave?: boolean;
  className?: string;
}) {
  return (
    <div className={`${inteiro ? "" : "lg:w-7/12"} ${className}`}>
      <Reveal>
        <p className="mb-3 text-sm font-medium text-accent">{rotulo}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <TituloDuplo linhas={titulo} linha2Suave={linha2Suave} />
      </Reveal>
    </div>
  );
}

type BotaoProps = ComponentPropsWithoutRef<"a"> & { variante?: "primario" | "secundario" };

export function Botao({ variante = "primario", className = "", children, ...rest }: BotaoProps) {
  const estilos =
    variante === "primario"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-border text-fg hover:border-muted";
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${estilos} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
