import { AnimatePresence } from "framer-motion";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useIdioma } from "../context/LanguageContext";
import type { Tema } from "../hooks/useTheme";
import Logo from "./Logo";
import MenuMobile from "./MenuMobile";

const classeIcone =
  "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full text-fg transition-colors hover:text-muted";

export default function Navbar({ tema, alternarTema }: { tema: Tema; alternarTema: () => void }) {
  const { p, alternarIdioma } = useIdioma();
  const [rolou, setRolou] = useState(false);
  const [sobreContato, setSobreContato] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState("");
  const botaoMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setRolou(window.scrollY > 12);
      // Contato usa o tema oposto: a navbar acompanha enquanto estiver sobre a seção (32px = meio da barra)
      const r = document.getElementById("contato")?.getBoundingClientRect();
      setSobreContato(!!r && r.top <= 0 && r.bottom > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Destaca o link da seção visível ("inicio" é o hero)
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

  // Menu aberto: a classe trava a rolagem e esconde o VLibras (index.css); "inert" prende o foco no menu
  useEffect(() => {
    if (!aberto) return;
    const resto = document.querySelectorAll<HTMLElement>("main, footer, a[href='#conteudo']");
    const desktop = window.matchMedia("(min-width: 768px)");
    const fechar = () => setAberto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      fechar();
      botaoMenu.current?.focus();
    };

    document.body.classList.add("menu-aberto");
    resto.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", tecla);
    desktop.addEventListener("change", fechar);
    return () => {
      document.body.classList.remove("menu-aberto");
      resto.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", tecla);
      desktop.removeEventListener("change", fechar);
    };
  }, [aberto]);

  return (
    // O diálogo inclui o <header>, para o X, o idioma e o tema continuarem acessíveis com o menu aberto
    <div {...(aberto ? { role: "dialog", "aria-modal": true, "aria-label": p.ui.menu } : {})}>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b text-fg transition-colors duration-300 ${
          aberto
            ? "border-transparent bg-bg"
            : sobreContato
              ? "tema-invertido border-border bg-bg/95 backdrop-blur-md"
              : rolou ? "border-border bg-bg" : "border-transparent"
        }`}
      >
        <nav
          aria-label={p.ui.menuPrincipal}
          className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-3 md:flex md:justify-between md:px-10"
        >
          <button
            ref={botaoMenu}
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? p.ui.fecharMenu : p.ui.abrirMenu}
            className="grid size-11 place-items-center rounded-full text-fg md:hidden"
          >
            {aberto ? <X size={20} strokeWidth={1.5} aria-hidden /> : <Menu size={20} strokeWidth={1.5} aria-hidden />}
          </button>

          <a
            href="#inicio"
            onClick={() => setAberto(false)}
            aria-label={p.ui.irAoInicio}
            className="flex h-11 min-w-11 items-center justify-center gap-2.5"
          >
            <Logo />
            <span className="hidden font-display text-base font-semibold tracking-[-0.01em] md:inline">{p.nome}</span>
          </a>

          <div className="flex items-center justify-self-end md:-mr-3 md:gap-4 lg:gap-6">
            <ul className="hidden items-center gap-8 md:flex">
              {p.navegacao.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={ativa === n.id ? "true" : undefined}
                    className={`relative inline-flex h-11 items-center text-sm transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${
                      ativa === n.id ? "text-fg after:scale-x-100" : "text-muted after:scale-x-0 hover:text-fg"
                    }`}
                  >
                    {n.rotulo}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center">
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
          </div>
        </nav>
      </header>

      <AnimatePresence>{aberto && <MenuMobile ativa={ativa} fechar={() => setAberto(false)} />}</AnimatePresence>
    </div>
  );
}
