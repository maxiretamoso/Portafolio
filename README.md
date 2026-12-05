# Portafolio de Máximo Retamoso

Sitio personal de proyectos, formación y contacto. Incluye Gestión de Incidencias Municipales y una selección de trabajos de programación.

[GitHub Pages](https://maxiretamoso.github.io/Portafolio/) · [Vercel](https://portafolio-maximo-retamoso.vercel.app/)

## Desarrollo local

Con Node.js 24, ejecutá:

```sh
npm ci
npm run dev
```

Para probar la versión de producción en tu computadora:

```sh
npm run build
npm run preview
```

## Estructura

| Archivo o carpeta | Contenido |
|---|---|
| `src/contenido.js` | Formación, conocimientos y enlaces. |
| `src/App.jsx` | Presentación, proyectos, formación y contacto. |
| `src/components/` | Controles de tema y retrato interactivo. |
| `css/style.css` | Tema claro y oscuro, diseño adaptable y movimiento reducido. |
| `public/images/` | Retrato, captura del proyecto y favicon. |
| `scripts/prerender.mjs` | Generación del HTML para la compilación estática. |

React y Vite generan el sitio estático en `dist/`. El HTML incluye la información y los enlaces desde la primera carga. React activa el selector de tema y los efectos compatibles con las preferencias del visitante.

## Publicación

GitHub Actions compila y publica desde `main` en GitHub Pages. Vercel usa el mismo comando de compilación y entrega la carpeta `dist/`. Las rutas relativas permiten usar el mismo resultado en la raíz de Vercel y bajo `/Portafolio/` en Pages.
