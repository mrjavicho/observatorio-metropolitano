import { Canales, Brechas, Fuentes } from "./secciones/Canales";
import { Discrepancias, Resultados, SerieAnual, SerieMensual, Tiempos } from "./secciones/Cifras";
import { Indecopi } from "./secciones/Indecopi";
import { Operadores } from "./secciones/Operadores";
import { atencion, encuesta, meta, resultados, serieDe } from "./datos";
import { fechaCorta, num, parte, pct, suma, variacion } from "./format";

const NAV = [
  ["#serie-mensual", "Serie mensual"],
  ["#serie-anual", "Serie anual"],
  ["#resultados", "Resultados"],
  ["#tiempos", "Tiempos"],
  ["#discrepancias", "Discrepancias"],
  ["#indecopi", "Indecopi"],
  ["#rechazos", "Por qué se rechazan"],
  ["#operadores", "Operadores"],
  ["#canales", "Canales"],
  ["#brechas", "Brechas"],
  ["#fuentes", "Fuentes"],
] as const;

export function App() {
  const total2024 = suma(serieDe(2024).valores);
  const total2025 = suma(serieDe(2025).valores);
  const total2026 = suma(serieDe(2026).valores);
  const finalizados = resultados.finalizados;
  const totalFinalizados = finalizados.aceptado + finalizados.archivado + finalizados.denegado;

  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <header className="barra">
        <div className="pagina barra-superior">
          <a className="marca" href="#contenido">
            <span className="marca-sello" aria-hidden="true">
              M
            </span>
            <span>
              <strong>Reclamos del Metropolitano</strong>
              <small>Colectivo ciudadano · Lima</small>
            </span>
          </a>
          <p className="corte">
            <span>Corte</span>
            <strong>{fechaCorta(meta.fechaCorte)}</strong>
            <small>{meta.horaCorte} · Lima</small>
          </p>
        </div>
        <nav className="pagina nav" aria-label="Secciones">
          {NAV.map(([href, etiqueta]) => (
            <a key={href} href={href}>
              {etiqueta}
            </a>
          ))}
        </nav>
      </header>

      <main id="contenido" className="pagina">
        <section className="hero" aria-labelledby="titulo">
          <div className="hero-letrero">
            <p className="ojo">Reclamos del Metropolitano · Lima</p>
            <p className="hero-cifra">{num(total2026)}</p>
            <p className="hero-glosa">reclamos en 2026, hasta el 14 de diciembre</p>
            <div className="kpis-letrero">
              <article>
                <p className="kpi-cifra kpi-sube">{pct(variacion(total2025, total2024), 0)}</p>
                <p>en 2025 respecto de 2024 ({num(total2024)} → {num(total2025)})</p>
              </article>
              <article>
                <p className="kpi-cifra kpi-sube">{pct(variacion(total2026, total2025), 0)}</p>
                <p>en 2026 respecto de 2025, con diciembre parcial</p>
              </article>
              <article>
                <p className="kpi-cifra kpi-bajo">{parte(finalizados.aceptado, totalFinalizados)}</p>
                <p>aceptados entre los finalizados ({num(finalizados.aceptado)} de {num(totalFinalizados)})</p>
              </article>
              <article>
                <p className="kpi-cifra">{num(atencion.promedioDias)} días</p>
                <p>tiempo medio de atención en la ATU, todos los años del tablero</p>
              </article>
              <article>
                <p className="kpi-cifra kpi-bajo">
                  {num(encuesta.muyMala)}/{num(encuesta.respuestas)}
                </p>
                <p>califican la respuesta como «Muy mala». La otra respuesta es «Mala»</p>
              </article>
            </div>
          </div>
          <div className="hero-texto">
          <p className="ojo">Tablero público · datos al {meta.fechaCorteTexto}</p>
          <h1 id="titulo">Los reclamos suben. Casi ninguno se acepta. Indecopi no entra si la denunciada es la ATU.</h1>
          <p className="hero-lead">
            En el Libro de Reclamaciones digital, la ATU pasó de {num(total2024)} reclamos en 2024 a{" "}
            {num(total2025)} en 2025 ({pct(variacion(total2025, total2024), 0)}) y a {num(total2026)} en 2026 (
            {pct(variacion(total2026, total2025), 0)}, con diciembre abierto). De los{" "}
            {num(totalFinalizados)} finalizados desde 2021, solo el {parte(finalizados.aceptado, totalFinalizados)}{" "}
            se aceptó.
          </p>
          <aside className="aviso aviso-importante">
            <p className="aviso-titulo">Estas cifras son de toda la ATU</p>
            <p>
              {meta.alcance} Sirven como línea base del Metropolitano, no como su conteo. Diciembre de 2026
              está incompleto.
            </p>
          </aside>
          </div>
        </section>

        <SerieMensual />
        <SerieAnual />
        <Resultados />
        <Tiempos />
        <Discrepancias />
        <Indecopi />
        <Operadores />
        <Canales />
        <Brechas />
        <Fuentes />
      </main>

      <footer className="colofon">
        <div className="pagina">
          <p className="regla">{meta.reglaPublicacion}</p>
          <p>
            {meta.colectivo}. Este es el primer entregable: el tablero de hallazgos. Después vienen la
            bitácora de incidencias, el registro de reclamos y la publicación en redes, siempre con el caso
            registrado antes del post.
          </p>
          <p>
            No se publican nombres de personas denunciantes (Ley 29733). Los archivos de <code>data/</code> se
            pueden actualizar sin cambiar la interfaz. Corte: {meta.fechaCorteTexto}, {meta.horaCorte}.
          </p>
        </div>
      </footer>
    </>
  );
}
