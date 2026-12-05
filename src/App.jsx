import Retrato from "./components/Retrato.jsx";
import Tema from "./components/Tema.jsx";
import { enlaces, formacion, conocimientos } from "./contenido.js";

function Flecha({ children = "↗" }) {
  return <span className="arrow" aria-hidden="true">{children}</span>;
}

function EnlaceExterno({ href, children }) {
  return <a className="text-link" href={href}>{children} <Flecha /></a>;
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
        <p className="intro">Soy estudiante avanzado de la Licenciatura en Sistemas en la Universidad Nacional de Entre Ríos. Vivo en Concordia, Entre Ríos, y me interesa el desarrollo de software. Acá podés ver mis proyectos.</p>
        <div className="actions">
          <a className="button" href="#proyectos">Ver proyectos <Flecha>↓</Flecha></a>
          <EnlaceExterno href={enlaces.github}>GitHub</EnlaceExterno>
        </div>
      </div>
      <Retrato />
    </section>
  );
}

function Proyectos() {
  return (
    <section className="section wrap" id="proyectos" aria-labelledby="titulo-proyectos">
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
          <li><EnlaceExterno href={enlaces.github}>GitHub</EnlaceExterno></li>
          <li><EnlaceExterno href={enlaces.linkedin}>LinkedIn</EnlaceExterno></li>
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
