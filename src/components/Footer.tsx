import { useIdioma } from "../context/LanguageContext";
import Logo from "./Logo";
import { Container, externo, TituloDuplo } from "./ui";

export default function Footer() {
  const { p } = useIdioma();
  const { titulo, frase, navegacao, mais, curriculo, direitos } = p.rodape;
  const secoes = p.navegacao.map((n) => ({ rotulo: n.rotulo, href: `#${n.id}` }));
  const colunas = [
    { titulo: navegacao, links: secoes.slice(0, 3) },
    { titulo: mais, links: [...secoes.slice(3), ...(p.curriculo ? [{ rotulo: curriculo, href: p.curriculo }] : [])] },
  ];
  const redes = p.contato.canais.filter((c) => (c.id === "linkedin" || c.id === "github") && c.href);

  return (
    <footer className="tema-escuro border-t border-border bg-bg py-24 dark:bg-transparent text-fg md:py-32">
      <Container>
        <TituloDuplo linhas={titulo} />

        <div className="mt-12 grid gap-10 rounded-2xl border border-border p-6 md:mt-16 md:grid-cols-2 md:p-10">
          <div>
            <p className="flex items-center gap-2.5 font-display text-base font-semibold tracking-[-0.01em]">
              <span aria-hidden className="contents">
                <Logo />
              </span>
              {p.nome}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{frase}</p>
          </div>
          <nav aria-label={p.ui.menuRodape} className="grid grid-cols-2 gap-6">
            {colunas.map((c) => (
              <div key={c.titulo}>
                <h3 className="mb-2 text-sm font-medium text-muted">{c.titulo}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="flex min-h-11 items-center text-sm transition-colors hover:text-accent">
                        {l.rotulo}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 text-sm leading-relaxed text-muted">
          <p>{direitos}</p>
          <ul className="mt-2 flex items-center">
            {redes.map((c, i) => (
              <li key={c.id} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="px-3">
                    ·
                  </span>
                )}
                <a href={c.href} {...externo} className="inline-flex min-h-11 items-center text-fg transition-colors hover:text-accent">
                  {c.rotulo}
                  <span className="sr-only"> {p.ui.novaAba}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
