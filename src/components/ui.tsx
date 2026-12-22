import { m } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Titulo } from "../data/traducao";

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
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease, delay }}
    >
      {children}
    </m.div>
  );
}

/** Título grande em duas linhas, a segunda em cinza. */
export function TituloDuplo({ linhas: [linha1, linha2] }: { linhas: Titulo }) {
  return (
    <h2 className="font-display text-[min(2.25rem,9.2vw)] leading-none font-bold tracking-[-0.045em] md:text-6xl md:leading-none text-fg">
      <span className="block">{linha1} </span>
      <span className="block text-muted">{linha2}</span>
    </h2>
  );
}

/** Rótulo numerado e título, à esquerda em 7 das 12 colunas (`inteiro`: ocupa toda a coluna em que está). */
export function SectionHeader({
  numero,
  rotulo,
  titulo,
  inteiro = false,
  className = "mb-10 md:mb-14",
}: {
  numero: string;
  rotulo: string;
  titulo: Titulo;
  inteiro?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`${inteiro ? "" : "lg:w-7/12"} ${className}`}>
      <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase">
        <span className="mr-3 text-muted">{numero}</span>
        <span className="text-accent">{rotulo}</span>
      </p>
      <TituloDuplo linhas={titulo} />
    </Reveal>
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
