import { useCallback, useEffect, useState } from "react";

export type Tema = "dark" | "light";

/** Escolha salva ou, na primeira visita, a preferência do sistema. */
function lerTema(): Tema {
  try {
    const salvo = localStorage.getItem("tema");
    if (salvo === "light" || salvo === "dark") return salvo;
  } catch {
    /* localStorage indisponível (modo privado etc.) */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function useTheme() {
  const [tema, setTema] = useState<Tema>(lerTema);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tema === "dark" ? "#09090b" : "#ffffff");
  }, [tema]);

  // Só salva quando a pessoa escolhe; até lá, vale a preferência do sistema.
  const alternar = useCallback(() => {
    const novo: Tema = tema === "dark" ? "light" : "dark";
    setTema(novo);
    try {
      localStorage.setItem("tema", novo);
    } catch {
      /* localStorage indisponível */
    }
  }, [tema]);

  return { tema, alternar };
}
