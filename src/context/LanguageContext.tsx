import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { perfil } from "../data/perfil";
import { traduzir, type Idioma } from "../data/traducao";

const conteudo = { pt: traduzir(perfil, "pt"), en: traduzir(perfil, "en") };

interface Contexto {
  idioma: Idioma;
  alternarIdioma: () => void;
  /** Conteúdo de perfil.ts já no idioma atual. */
  p: (typeof conteudo)["pt"];
}

const LanguageContext = createContext<Contexto | null>(null);

function lerIdioma(): Idioma {
  try {
    return localStorage.getItem("idioma") === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(lerIdioma);
  const p = conteudo[idioma];

  useEffect(() => {
    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
    document.title = `${p.nome} · ${p.cargo}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", p.descricaoSite);
    try {
      localStorage.setItem("idioma", idioma);
    } catch {
      /* localStorage indisponível (modo privado etc.) */
    }
  }, [idioma, p]);

  const alternarIdioma = useCallback(() => setIdioma((i) => (i === "pt" ? "en" : "pt")), []);
  const valor = useMemo(() => ({ idioma, alternarIdioma, p }), [idioma, alternarIdioma, p]);
  return <LanguageContext value={valor}>{children}</LanguageContext>;
}

export function useIdioma() {
  const contexto = useContext(LanguageContext);
  if (!contexto) throw new Error("useIdioma precisa estar dentro de <LanguageProvider>");
  return contexto;
}
