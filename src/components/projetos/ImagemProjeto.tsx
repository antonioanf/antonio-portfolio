import { useState } from "react";
import { useIdioma } from "../../context/LanguageContext";
import { comNome } from "../../data/traducao";

/** Imagem do projeto. Se o arquivo não existir, mostra o nome no lugar. */
export default function ImagemProjeto({ src, titulo }: { src: string; titulo: string }) {
  const { p } = useIdioma();
  const [falhou, setFalhou] = useState(!src);

  if (falhou)
    return <div className="grid h-full w-full place-items-center p-4 text-center font-medium text-muted">{titulo}</div>;
  return (
    <img
      src={src}
      alt={comNome(p.ui.capturaDe, titulo)}
      loading="lazy"
      decoding="async"
      onError={() => setFalhou(true)}
      className="h-full w-full object-cover object-left-top"
    />
  );
}
