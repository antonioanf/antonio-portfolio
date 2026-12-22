export type Idioma = "pt" | "en";

/** Um valor escrito nos dois idiomas. */
export type Bilingue<T = string> = { pt: T; en: T };

/** Título de seção em duas linhas: a primeira em destaque, a segunda em cinza. */
export type Titulo = [linha1: string, linha2: string];

/** O mesmo formato de T, com cada { pt, en } trocado pelo valor de um só idioma. */
export type Traduzido<T> = T extends { pt: infer P; en: unknown }
  ? P
  : T extends (infer U)[]
    ? Traduzido<U>[]
    : T extends object
      ? { [K in keyof T]: Traduzido<T[K]> }
      : T;

/** Percorre o conteúdo e escolhe o idioma em cada campo { pt, en }. */
export function traduzir<T>(valor: T, idioma: Idioma): Traduzido<T> {
  const visitar = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(visitar);
    if (v === null || typeof v !== "object") return v;
    if ("pt" in v && "en" in v) return (v as Bilingue<unknown>)[idioma];
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, visitar(x)]));
  };
  return visitar(valor) as Traduzido<T>;
}

/** Troca {nome} no texto. Ex.: comNome("Código de {nome}", "CIDUP"). */
export const comNome = (texto: string, nome: string) => texto.replace("{nome}", nome);
