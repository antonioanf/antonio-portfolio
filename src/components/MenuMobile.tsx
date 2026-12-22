import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { useIdioma } from "../context/LanguageContext";
import type { CanalId } from "../data/perfil";
import { ease, externo } from "./ui";

const redes: CanalId[] = ["linkedin", "github", "whatsapp"];

/** Menu em tela cheia. Fica atrás do <header>, que mantém X, símbolo, idioma e tema no mesmo lugar. */
export default function MenuMobile({ ativa, fechar }: { ativa: string; fechar: () => void }) {
  const { p } = useIdioma();
  const primeiroLink = useRef<HTMLAnchorElement>(null);
  const { canais } = p.contato;
  const email = canais.find((c) => c.id === "email");

  useEffect(() => primeiroLink.current?.focus({ preventScroll: true }), []);

  return (
    <m.div
      id="menu-mobile"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-x-0 top-0 z-40 flex h-dvh flex-col overflow-y-auto bg-bg px-6 pt-24 md:hidden"
    >
      <ul className="border-t border-border">
        {p.navegacao.map((n, i) => (
          <m.li
            key={n.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease, delay: 0.05 * (i + 1) }}
            className="border-b border-border"
          >
            <a
              ref={i === 0 ? primeiroLink : undefined}
              href={`#${n.id}`}
              onClick={fechar}
              aria-current={ativa === n.id ? "true" : undefined}
              className="group flex items-center py-5"
            >
              <span
                className={`flex-1 font-display text-2xl leading-tight font-semibold tracking-[-0.01em] ${
                  ativa === n.id ? "text-accent" : "text-fg"
                }`}
              >
                {n.rotulo}
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden
                className="shrink-0 text-muted transition-colors group-hover:text-accent group-active:text-accent"
              />
            </a>
          </m.li>
        ))}
      </ul>

      <div className="mt-auto pt-10 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="border-t border-border pt-5">
          <p className="text-sm font-medium text-muted">{p.navegacao[4].rotulo}</p>
          {email && (
            <a href={email.href} className="flex min-h-11 items-center text-base text-fg">
              {email.valor}
            </a>
          )}
          <ul className="flex items-center text-sm text-muted">
            {redes
              .flatMap((id) => canais.filter((c) => c.id === id && c.href))
              .map((c, i) => (
                <li key={c.id} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden className="px-2.5">
                      ·
                    </span>
                  )}
                  <a href={c.href} {...externo} className="inline-flex min-h-11 items-center transition-colors hover:text-fg">
                    {c.rotulo}
                    <span className="sr-only"> {p.ui.novaAba}</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </m.div>
  );
}
