import { habitaciones } from "../data/habitaciones";

export default function Servicios() {
  return (
    <section className="card shell">
      <h1 style={{margin:"6px 0 8px"}}>Servicios</h1>
      <p style={{margin:"0 0 12px", color:"var(--muted)"}}>
        Conocé nuestras habitaciones y comodidades disponibles.
      </p>

      <div className="grid">
        {habitaciones.map((h) => (
          <article key={h.id} className="room">
            <div className="room-media">
              <img src={h.imagen} alt={h.nombre} loading="lazy" />
              <span className="price-chip">${h.precio.toLocaleString("es-AR")}</span>
            </div>

            <div className="room-body">
              <header className="room-head">
                <h3 className="room-title">{h.nombre}</h3>
              </header>

              <p className="room-meta">
                {h.camas} · {h.huespedes} huésped{h.huespedes > 1 ? "es" : ""}
              </p>

              <div className="tags">
                {h.servicios.map((s, i) => (
                  <span className="tag" key={i}>{s}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
