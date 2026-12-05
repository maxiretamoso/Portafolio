import { useEffect, useRef, useState } from "react";
import Retrato from "./components/Retrato.jsx";
import Tema from "./components/Tema.jsx";
import { enlaces, idiomas } from "./contenido.js";

const claveIdioma = "portafolio-idioma";
let desplazamiento;

function permiteMovimiento() {
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

function desplazarHasta(seccion) {
  desplazamiento?.abort();
  if (!permiteMovimiento()) {
    seccion.scrollIntoView({ behavior: "instant" });
    return;
  }

  const origen = window.scrollY;
  const margen = Number.parseFloat(getComputedStyle(seccion).scrollMarginTop) || 0;
  const altura = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const destino = Math.min(altura, Math.max(0, origen + seccion.getBoundingClientRect().top - margen));
  if (Math.abs(destino - origen) < 1) return;

  desplazamiento = new AbortController();
  const control = desplazamiento;
  for (const evento of ["wheel", "touchstart", "keydown", "popstate"]) {
    window.addEventListener(evento, () => control.abort(), { passive: true, signal: control.signal });
  }

  const inicio = performance.now();
  function avanzar(ahora) {
    if (control.signal.aborted) return;
    const avance = Math.min((ahora - inicio) / 440, 1);
    const curva = avance * avance * (3 - 2 * avance);
    window.scrollTo({ top: origen + (destino - origen) * curva, behavior: "instant" });
    if (avance < 1) requestAnimationFrame(avanzar);
    else control.abort();
  }
  requestAnimationFrame(avanzar);
}

function navegarASeccion(evento) {
  if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

  const destino = evento.currentTarget.hash;
  const seccion = document.getElementById(destino.slice(1));
  if (!seccion) return;

  evento.preventDefault();
  if (window.location.hash !== destino) history.pushState(null, "", destino);
  if (destino !== "#inicio") seccion.querySelector("h2")?.focus({ preventScroll: true });
  desplazarHasta(seccion);
}

function Flecha({ children = "↗" }) {
  return <span className="arrow" aria-hidden="true">{children}</span>;
}

function EnlaceExterno({ href, children, red }) {
  const icono = red === "linkedin"
    ? "M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.4a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.1c0-1.2-.3-2.1-1.5-2.1s-1.8.9-1.8 2.1V19H9.8V9h2.8v1.3c.5-.8 1.3-1.5 2.8-1.5 2.7 0 3.6 1.7 3.6 4.3Z"
    : "M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.25.77-.54l-.02-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.94.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z";
  return <a className={red ? `text-link social-link social-link--${red}` : "text-link"} href={href}>
    {red && <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d={icono} /></svg>}
    {children}{!red && <Flecha />}
  </a>;
}

function Encabezado({ textos, idioma, cambiarIdioma, listo }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#inicio" aria-label={textos.inicio} onClick={navegarASeccion}><span aria-hidden="true" /></a>
        <nav aria-label={textos.navegacion}>
          <a href="#proyectos" onClick={navegarASeccion}>{textos.proyectos}</a>
          <a href="#formacion" onClick={navegarASeccion}>{textos.formacion}</a>
          <a href="#contacto" onClick={navegarASeccion}>{textos.contacto}</a>
        </nav>
        <div className="header-controls" hidden={!listo}>
          <div className="language-switch" role="group" aria-label={textos.selectorIdioma} data-language={idioma}>
            <button type="button" aria-label={textos.cambiarEspanol} aria-pressed={idioma === "es"} onClick={() => cambiarIdioma("es")}>ES</button>
            <button type="button" aria-label={textos.cambiarIngles} aria-pressed={idioma === "en"} onClick={() => cambiarIdioma("en")}>EN</button>
          </div>
          <Tema titulo={textos.modoOscuro} />
        </div>
      </div>
    </header>
  );
}

function Presentacion({ textos }) {
  return (
    <section className="hero wrap" aria-labelledby="nombre">
      <div className="hero-copy">
        <p className="role">dev_</p>
        <h1 id="nombre">Máximo<br />Retamoso</h1>
        <div className="intro">
          <p><span className="intro-bracket" aria-hidden="true">&lt;</span>{textos.presentacion[0]}</p>
          <p>{textos.presentacion[1]}</p>
          <p>{textos.presentacion[2]}<span className="intro-bracket" aria-hidden="true">&gt;</span></p>
        </div>
        <div className="actions">
          <a className="button" href="#proyectos" onClick={navegarASeccion}>{textos.verProyectos} <Flecha>↓</Flecha></a>
          <EnlaceExterno href={enlaces.github} red="github">GitHub</EnlaceExterno>
        </div>
      </div>
      <Retrato alt={textos.retrato} />
    </section>
  );
}

function ProyectoDestacado({ proyecto, textos, captura, tecnologias, demo, codigo, demoGestion }) {
  return (
    <article className="featured">
      <div className="featured-body">
        <p className="category">{proyecto.categoria}</p>
        <h3>{proyecto.nombre}</h3>
        <p>{proyecto.descripcion}</p>
        <ul className="stack" aria-label={textos.tecnologias}>
          {tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
        </ul>
        <div className="actions">
          <a className="button button-light" href={demo}>{demoGestion ? textos.verCartelera : textos.abrirDemo} <Flecha /></a>
          {demoGestion && <EnlaceExterno href={demoGestion}>{textos.verDemoGestion}</EnlaceExterno>}
          <EnlaceExterno href={codigo}>{textos.codigoFuente}</EnlaceExterno>
        </div>
      </div>
      <div className="project-image-frame">
        <img className="project-image" src={captura} width="1320" height="840"
          loading="lazy" decoding="async" alt={proyecto.captura} />
      </div>
    </article>
  );
}

function Proyectos({ textos }) {
  const seccion = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const observador = new IntersectionObserver((entradas) => {
      entradas.filter((entrada) => entrada.isIntersecting).forEach(({ target }) => {
        target.classList.add("proyecto-en-vista");
        observador.unobserve(target);
      });
    }, { threshold: 0.14 });
    seccion.current.querySelectorAll("article").forEach((articulo) => observador.observe(articulo));
    return () => observador.disconnect();
  }, []);
  return (
    <section className="section wrap" id="proyectos" aria-labelledby="titulo-proyectos" ref={seccion}>
      <div className="section-heading"><h2 id="titulo-proyectos" tabIndex={-1}>{textos.proyectos}</h2></div>
      <ProyectoDestacado proyecto={textos.gim} textos={textos} captura="./images/incidencias-dashboard.png"
        tecnologias={["JavaScript", "Express", "PostgreSQL", "Bootstrap"]} demo={enlaces.gim} codigo={enlaces.codigoGim} />
      <ProyectoDestacado proyecto={textos.rutas} textos={textos} captura="./images/rutas-cartelera.png"
        tecnologias={["Java", "Spring Boot", "PostgreSQL", "React"]} demo={enlaces.rutas}
        demoGestion={enlaces.demoGestionRutas} codigo={enlaces.codigoRutas} />
      <article className="project">
        <p className="category">Python</p>
        <h3>{textos.estructuras.nombre}</h3>
        <p>{textos.estructuras.descripcion}</p>
        <EnlaceExterno href={enlaces.codigoEstructuras}>{textos.verCodigo}</EnlaceExterno>
      </article>
    </section>
  );
}

function Formacion({ textos }) {
  return (
    <section className="section wrap" id="formacion" aria-labelledby="titulo-formacion">
      <div className="section-heading"><h2 id="titulo-formacion" tabIndex={-1}>{textos.formacion}</h2></div>
      <div className="formation-grid">
        <dl className="education">
          {textos.estudios.map(([titulo, descripcion]) => (
            <div key={titulo}><dt>{titulo}</dt><dd>{descripcion}</dd></div>
          ))}
        </dl>
        <div className="skills">
          <h3>{textos.conocimientos}</h3>
          <dl>
            {textos.habilidades.map(([area, detalle]) => (
              <div key={area}><dt>{area}</dt><dd>{detalle}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contacto({ textos }) {
  return (
    <footer id="contacto" className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h2 tabIndex={-1}>{textos.contacto}</h2>
          <div className="contact-details">
            <a href={`mailto:${enlaces.correo}`}>{enlaces.correo}</a>
            <a href={`tel:${enlaces.telefono}`}>{enlaces.telefonoVisible}</a>
          </div>
        </div>
        <ul>
          <li><EnlaceExterno href={enlaces.linkedin} red="linkedin">LinkedIn</EnlaceExterno></li>
        </ul>
      </div>
    </footer>
  );
}

export default function App() {
  const [idioma, setIdioma] = useState("es");
  const [listo, setListo] = useState(false);
  const textos = idiomas[idioma];

  useEffect(() => {
    try {
      if (localStorage.getItem(claveIdioma) === "en") setIdioma("en");
    } catch {
      // El español sigue disponible si el navegador bloquea el almacenamiento.
    }
    setListo(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = textos.codigo;
    document.title = textos.titulo;
  }, [textos]);

  function cambiarIdioma(siguiente) {
    if (siguiente === idioma) return;
    setIdioma(siguiente);
    if (permiteMovimiento()) {
      document.getElementById("contenido")?.animate?.([
        { opacity: 0.88, transform: "translateY(3px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], {
        duration: 260,
        easing: "ease-out",
      });
    }
    try {
      localStorage.setItem(claveIdioma, siguiente);
    } catch {
      // El idioma sigue activo durante esta visita.
    }
  }

  return (
    <>
      <a className="skip-link" href="#contenido">{textos.saltar}</a>
      <Encabezado textos={textos} idioma={idioma} cambiarIdioma={cambiarIdioma} listo={listo} />
      <main id="contenido" tabIndex={-1}>
        <Presentacion textos={textos} />
        <Proyectos textos={textos} />
        <Formacion textos={textos} />
      </main>
      <Contacto textos={textos} />
    </>
  );
}
