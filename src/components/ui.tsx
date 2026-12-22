import { m } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Titulo } from "../data/traducao";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Atributos de links que abrem em outra aba. */
export const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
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

/** Título grande em duas linhas. */
export function TituloDuplo({ linhas: [linha1, linha2] }: { linhas: Titulo }) {
  return (
    <h2 className="font-display text-[clamp(2rem,9.2vw,3.75rem)] leading-none font-bold tracking-[-0.045em] text-fg">
      <span className="block">{linha1} </span>
      <span className="block">{linha2}</span>
    </h2>
  );
}

export function SectionHeader({
  numero,
  rotulo,
  titulo,
  className = "mb-10 md:mb-14",
}: {
  numero: string;
  rotulo: string;
  titulo: Titulo;
  className?: string;
}) {
  return (
    <Reveal className={className}>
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
