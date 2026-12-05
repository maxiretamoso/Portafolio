function inclinar(evento) {
  if (evento.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    return;
  }

  const marco = evento.currentTarget;
  const { left, top, width, height } = marco.getBoundingClientRect();
  const x = (evento.clientX - left) / width - 0.5;
  const y = (evento.clientY - top) / height - 0.5;
  marco.style.setProperty("--inclinacion-x", `${(-y * 5).toFixed(2)}deg`);
  marco.style.setProperty("--inclinacion-y", `${(x * 6).toFixed(2)}deg`);
}

function centrar(evento) {
  const marco = evento.currentTarget;
  marco.style.removeProperty("--inclinacion-x");
  marco.style.removeProperty("--inclinacion-y");
}

export default function Retrato({ alt }) {
  return (
    <div className="portrait-stage" onPointerMove={inclinar} onPointerLeave={centrar}>
      <figure className="portrait">
        <img src="./images/retrato-pixel.webp" width="768" height="768" alt={alt} fetchPriority="high" />
      </figure>
    </div>
  );
}
