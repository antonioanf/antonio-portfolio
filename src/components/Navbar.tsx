import { AnimatePresence, m } from "framer-motion";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import type { Tema } from "../hooks/useTheme";
import Logo from "./Logo";

const classeIcone =
  "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full text-fg transition-colors hover:text-muted";

export default function Navbar({ tema, alternarTema }: { tema: Tema; alternarTema: () => void }) {
  const { p, alternarIdioma } = useIdioma();
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState("");

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca o link da seção visível ("topo" limpa o destaque ao voltar ao início)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const observar = () => document.querySelectorAll("section[id]").forEach((el) => obs.observe(el));
    observar();
    window.addEventListener("secoes-prontas", observar);
    return () => {
      obs.disconnect();
      window.removeEventListener("secoes-prontas", observar);
    };
  }, []);

  // Menu aberto: trava a rolagem, tira o resto da página do foco e fecha com Esc ou ao virar desktop
  useEffect(() => {
    if (!aberto) return;
    const resto = document.querySelectorAll<HTMLElement>("main, footer");
    const desktop = window.matchMedia("(min-width: 768px)");
    const fechar = () => setAberto(false);
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && fechar();

    document.body.style.overflow = "hidden";
    resto.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", tecla);
    desktop.addEventListener("change", fechar);
    return () => {
      document.body.style.overflow = "";
      resto.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", tecla);
      desktop.removeEventListener("change", fechar);
    };
  }, [aberto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          rolou && !aberto ? "border-border bg-bg" : "border-transparent"
        }`}
      >
        <nav
          aria-label={p.ui.menuPrincipal}
          className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6 md:px-8"
        >
          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? p.ui.fecharMenu : p.ui.abrirMenu}
            className="grid size-11 place-items-center rounded-full text-fg md:hidden"
          >
            {aberto ? <X size={24} strokeWidth={1.5} aria-hidden /> : <Menu size={24} strokeWidth={1.5} aria-hidden />}
          </button>

          <a
            href="#topo"
            onClick={() => setAberto(false)}
            aria-label={p.ui.irAoInicio}
            className="flex h-11 min-w-11 items-center justify-center gap-2.5 md:justify-self-start"
          >
            <Logo className="w-[30px] md:w-7" />
            <span className="hidden font-display text-base font-semibold tracking-tight md:inline">{p.nome}</span>
          </a>

          <ul className="hidden items-center gap-2 md:flex">
            {p.navegacao.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={ativa === n.id ? "true" : undefined}
                  className={`inline-flex h-11 items-center px-3 text-sm transition-colors ${
                    ativa === n.id ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {n.rotulo}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-self-end">
            <button type="button" onClick={alternarIdioma} aria-label={p.ui.trocarIdioma} className={`${classeIcone} px-2`}>
              <Globe size={20} strokeWidth={1.5} aria-hidden />
              <span className="font-mono text-xs font-medium">{p.ui.outroIdioma}</span>
            </button>
            <button
              type="button"
              onClick={alternarTema}
              aria-label={tema === "dark" ? p.ui.temaClaro : p.ui.temaEscuro}
              className={classeIcone}
            >
              {tema === "dark" ? <Sun size={20} strokeWidth={1.5} aria-hidden /> : <Moon size={20} strokeWidth={1.5} aria-hidden />}
            </button>
          </div>
        </nav>
      </header>

      {/* Fica atrás do <header>, que continua mostrando o X, o símbolo, o idioma e o tema */}
      <AnimatePresence>
        {aberto && (
          <m.div
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex overflow-y-auto bg-bg px-5 pt-20 pb-8 md:hidden"
          >
            <ul className="my-auto w-full">
              {p.navegacao.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setAberto(false)}
                    className="flex items-baseline gap-5 py-4 font-display text-5xl font-bold tracking-[-0.045em]"
                  >
                    <span className="font-mono text-xs font-normal tracking-widest text-muted">0{i + 1}</span>
                    {n.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
