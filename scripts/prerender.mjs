import { readFile, writeFile } from "node:fs/promises";
import { render } from "../node_modules/.cache/portafolio/render.js";

const archivo = new URL("../dist/index.html", import.meta.url);
const marca = "<!-- portafolio -->";
const plantilla = await readFile(archivo, "utf8");

if (!plantilla.includes(marca)) {
  throw new Error("Falta el punto de inserción del portafolio en index.html.");
}

await writeFile(archivo, plantilla.replace(marca, () => render()));
