import { createRoot, hydrateRoot } from "react-dom/client";
import "../css/style.css";
import App from "./App.jsx";

const root = document.getElementById("portafolio");
if (root.firstElementChild) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
