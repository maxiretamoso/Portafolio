import { useEffect, useRef } from "react";
import Retrato from "./components/Retrato.jsx";
import Tema from "./components/Tema.jsx";
import { enlaces, formacion, conocimientos } from "./contenido.js";

function Flecha({ children = "↗" }) {
  return <span className="arrow" aria-hidden="true">{children}</span>;
}

function EnlaceExterno({ href, children, red }) {
  const icono = red === "linkedin"
    ? "M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.4a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.1c0-1.2-.3-2.1-1.5-2.1s-1.8.9-1.8 2.1V19H9.8V9h2.8v1.3c.5-.8 1.3-1.5 2.8-1.5 2.7 0 3.6 1.7 3.6 4.3Z"
    : "M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.25.77-.54l-.02-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.94.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z";
  return <a className={red ? "text-link social-link" : "text-link"} href={href}>
    {red && <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d={icono} /></svg>}
    {children}{!red && <Flecha />}
  </a>;
}

function Encabezado() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#inicio" aria-label="Máximo Retamoso, inicio"><span aria-hidden="true" /></a>
        <nav aria-label="Navegación principal">
          <a href="#proyectos">Proyectos</a>
          <a href="#formacion">Formación</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <Tema />
      </div>
    </header>
  );
}

function Presentacion() {
  return (
    <section className="hero wrap" aria-labelledby="nombre">
      <div className="hero-copy">
        <p className="role">Desarrollador<span aria-hidden="true">_</span></p>
        <h1 id="nombre">Máximo<br />Retamoso</h1>
        <p className="intro">Soy estudiante avanzado de la Licenciatura en Sistemas en la Universidad Nacional de Entre Ríos y me interesa el desarrollo de software. Acá podés ver mis proyectos.</p>
        <div className="actions">
          <a className="button" href="#proyectos">Ver proyectos <Flecha>↓</Flecha></a>
          <EnlaceExterno href={enlaces.github} red="github">GitHub</EnlaceExterno>
        </div>
      </div>
      <Retrato />
    </section>
  );
}

function Proyectos() {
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
      <div className="section-heading"><h2 id="titulo-proyectos">Proyectos</h2></div>
      <article className="featured">
        <div className="featured-body">
          <p className="category">Programación IV · UNER</p>
          <h3>Gestión de Incidencias Municipales</h3>
          <p>Aplicación web para registrar, asignar y resolver incidencias. Incluye permisos por rol, historial y reportes en PDF.</p>
          <ul className="stack" aria-label="Tecnologías">
            {["JavaScript", "Express", "PostgreSQL", "Bootstrap"].map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
          </ul>
          <div className="actions">
            <a className="button button-light" href={enlaces.gim}>Abrir demo <Flecha /></a>
            <EnlaceExterno href={enlaces.codigoGim}>Código</EnlaceExterno>
          </div>
        </div>
        <div className="project-image-frame">
          <img className="project-image" src="./images/incidencias-dashboard.png"
            width="1320" height="840" fetchPriority="low" decoding="async"
            alt="Panel de incidencias con resumen por estado, prioridad y área" />
        </div>
      </article>
      <article className="project">
        <p className="category">Java · Spring Boot · PostgreSQL</p>
        <h3>Rutas S.A.</h3>
        <p>Cartelera pública de viajes y gestión privada de recorridos, vehículos y choferes.</p>
        <div className="actions">
          <EnlaceExterno href={enlaces.rutas}>Abrir demo</EnlaceExterno>
          <EnlaceExterno href={enlaces.codigoRutas}>Código</EnlaceExterno>
        </div>
      </article>
      <article className="project">
        <p className="category">Python</p>
        <h3>Estructuras de datos</h3>
        <p>Implementaciones de árboles binarios, colas de prioridad y heaps.</p>
        <EnlaceExterno href={enlaces.codigoEstructuras}>Ver código</EnlaceExterno>
      </article>
    </section>
  );
}

function Formacion() {
  return (
    <section className="section wrap" id="formacion" aria-labelledby="titulo-formacion">
      <div className="section-heading"><h2 id="titulo-formacion">Formación</h2></div>
      <div className="formation-grid">
        <dl className="education">
          {formacion.map(([titulo, descripcion]) => (
            <div key={titulo}><dt>{titulo}</dt><dd>{descripcion}</dd></div>
          ))}
        </dl>
        <div className="skills">
          <h3>Conocimientos</h3>
          <dl>
            {conocimientos.map(([area, detalle]) => (
              <div key={area}><dt>{area}</dt><dd>{detalle}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contacto() {
  return (
    <footer id="contacto" className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <h2>Contacto</h2>
          <div className="contact-details">
            <a href={`mailto:${enlaces.correo}`}>{enlaces.correo}</a>
            <a href={`tel:${enlaces.telefono}`}>{enlaces.telefonoVisible}</a>
          </div>
        </div>
        <ul>
          <li><EnlaceExterno href={enlaces.github} red="github">GitHub</EnlaceExterno></li>
          <li><EnlaceExterno href={enlaces.linkedin} red="linkedin">LinkedIn</EnlaceExterno></li>
        </ul>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <Encabezado />
      <main id="contenido" tabIndex={-1}>
        <Presentacion />
        <Proyectos />
        <Formacion />
      </main>
      <Contacto />
    </>
  );
}
