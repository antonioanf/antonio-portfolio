import { useState, type ReactNode } from "react";
import { useIdioma } from "../../context/LanguageContext";
import { comNome } from "../../data/traducao";

/** Moldura de navegador com o domínio do projeto na barra. */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-border-strong" />
          <span className="size-2 rounded-full bg-border-strong" />
        </div>
        <span className="truncate font-mono text-[11px] text-muted">{url}</span>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden md:aspect-video lg:aspect-[4/3]">{children}</div>
    </div>
  );
}

/** Imagem do projeto. Se o arquivo não existir, mostra o nome no lugar. */
export function ImagemProjeto({ src, titulo, className = "" }: { src: string; titulo: string; className?: string }) {
  const { p } = useIdioma();
  const [falhou, setFalhou] = useState(!src);

  if (falhou)
    return (
      <div className="grid h-full w-full place-items-center bg-surface-2 p-4 text-center font-display font-semibold text-muted">
        {titulo}
      </div>
    );
  return (
    <img
      src={src}
      alt={comNome(p.ui.capturaDe, titulo)}
      loading="lazy"
      decoding="async"
      onError={() => setFalhou(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
