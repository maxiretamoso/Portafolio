import { useEffect, useState } from "react";

const clave = "portafolio-tema";

export default function Tema({ titulo }) {
  const [oscuro, setOscuro] = useState(null);

  useEffect(() => {
    const sistema = window.matchMedia("(prefers-color-scheme: dark)");
    const actualizar = () => {
      const tema = document.documentElement.dataset.theme;
      setOscuro(tema ? tema === "dark" : sistema.matches);
    };
    actualizar();
    sistema.addEventListener("change", actualizar);
    return () => sistema.removeEventListener("change", actualizar);
  }, []);

  function cambiarTema() {
    const tema = oscuro ? "light" : "dark";
    document.documentElement.dataset.theme = tema;
    setOscuro(!oscuro);
    try {
      window.localStorage.setItem(clave, tema);
    } catch {
      // La preferencia visual sigue activa durante esta visita.
    }
  }

  return (
    <button className="theme-button" id="tema" type="button" aria-label={titulo} title={titulo}
      aria-pressed={oscuro === true} hidden={oscuro === null} onClick={cambiarTema}>
      <span className="theme-icon" aria-hidden="true" />
    </button>
  );
}
