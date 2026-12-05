import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/instrument-sans";
import "../css/style.css";
import App from "./App.jsx";

const root = document.getElementById("portafolio");
if (root.firstElementChild) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
