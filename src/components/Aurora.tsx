import { useEffect } from "react";

/** Fundo do hero e de Contato: duas manchas azuis que se movem devagar. O desfoque fica no filho: é desenhado uma vez, e só a camada de fora se move. */
export default function Aurora() {
  // Aba em segundo plano: a classe pausa as animações contínuas do site (index.css)
  useEffect(() => {
    const aoMudar = () => document.documentElement.classList.toggle("aba-oculta", document.hidden);
    aoMudar();
    document.addEventListener("visibilitychange", aoMudar);
    return () => document.removeEventListener("visibilitychange", aoMudar);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="aurora aurora-1">
        <div />
      </div>
      <div className="aurora aurora-2">
        <div />
      </div>
    </div>
  );
}
