import { Aviso, Enlace, Seccion } from "../componentes/Pie";
import { brechas, canales, fuentes, meta } from "../datos";

const CORTE = `${meta.fechaCorteTexto}, ${meta.horaCorte}`;

const FUENTES_CANALES = [
  { nombre: "ATU, canales de atención del Metropolitano", url: "https://www.gob.pe/institucion/atu/noticias/1054706" },
  { nombre: "ATU, contacto", url: "https://www.gob.pe/institucion/atu/contacto-y-numeros-de-emergencias" },
  { nombre: "Libro de Reclamaciones de la ATU", url: "https://reclamos.servicios.gob.pe/?institution_id=27" },
  { nombre: "DS 007-2020-PCM", url: "https://www.sunat.gob.pe/institucional/contactenos/libroReclamaciones/normas/ds007-2020-PCM.pdf" },
  { nombre: "Ley 31435", url: "https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/31435-TXM.pdf" },
];

export function Canales() {
  return (
    <Seccion
      id="canales"
      ojo="A dónde ir"
      titulo="Canales de reclamo y plazos legales"
      fuentes={FUENTES_CANALES}
      fechaCorte={CORTE}
    >
      <p className="prosa">{canales.comentario}</p>
      <h3>Quién responde por qué</h3>
      <div className="tabla-contenedor">
        <table>
          <caption>Entidades y su papel frente a una queja del Metropolitano.</caption>
          <thead>
            <tr>
              <th scope="col">Entidad</th>
              <th scope="col">Rol</th>
            </tr>
          </thead>
          <tbody>
            {canales.actores.map((actor) => (
              <tr key={actor.entidad}>
                <th scope="row">{actor.entidad}</th>
                <td>{actor.rol}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Canales</h3>
      <div className="tabla-contenedor">
        <table>
          <caption>Canales de reclamo, qué piden y cómo se hace el seguimiento.</caption>
          <thead>
            <tr>
              <th scope="col">Canal</th>
              <th scope="col">Qué pide y plazo</th>
              <th scope="col">Seguimiento</th>
            </tr>
          </thead>
          <tbody>
            {canales.canales.map((canal) => (
              <tr key={canal.nombre}>
                <th scope="row">
                  <Enlace href={canal.url}>{canal.nombre}</Enlace>
                  <span className="sub">{canal.urlNombre}</span>
                </th>
                <td>{canal.pide}</td>
                <td>{canal.seguimiento}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Plazos legales</h3>
      <div className="tabla-contenedor">
        <table>
          <caption>Plazos de respuesta y si están verificados en la norma citada.</caption>
          <thead>
            <tr>
              <th scope="col">Régimen</th>
              <th scope="col">Plazo</th>
              <th scope="col">Norma</th>
            </tr>
          </thead>
          <tbody>
            {canales.plazos.map((plazo) => (
              <tr key={plazo.nombre}>
                <th scope="row">{plazo.nombre}</th>
                <td>
                  {plazo.plazo}
                  {plazo.nota ? <span className="sub">{plazo.nota}</span> : null}
                  {!plazo.verificado ? <span className="sub">No verificado.</span> : null}
                </td>
                <td>
                  <Enlace href={plazo.url}>{plazo.urlNombre}</Enlace>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>A qué canal va cada incidencia</h3>
      <div className="tabla-contenedor">
        <table>
          <caption>Enrutamiento práctico según el tipo de problema.</caption>
          <thead>
            <tr>
              <th scope="col">Incidencia</th>
              <th scope="col">Primer canal</th>
              <th scope="col">Si no hay respuesta</th>
            </tr>
          </thead>
          <tbody>
            {canales.enrutamiento.map((fila) => (
              <tr key={fila.incidencia}>
                <th scope="row">{fila.incidencia}</th>
                <td>{fila.canal}</td>
                <td>{fila.siNoHayRespuesta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Seccion>
  );
}

export function Brechas() {
  return (
    <Seccion
      id="brechas"
      ojo="Lo que todavía no se sabe"
      titulo="Brechas de datos y solicitudes de transparencia"
      fuentes={[
        { nombre: "Portal SAIP de la ATU", url: brechas.solicitudes[0].url },
        { nombre: "Indecopi, acceso a la información", url: brechas.solicitudes[1].url },
        {
          nombre: "Directiva RGG 093-2025-ATU/GG",
          url: "https://cdn.www.gob.pe/uploads/document/file/8343368/6947304-rgg-093-2025-atu-gg.pdf",
        },
        {
          nombre: "TUO de la Ley 27806",
          url: "https://cdn.www.gob.pe/uploads/document/file/9503343/7779376-tuo-de-ley-de-transparencia-y-acceso-a-la-informacion-publica-y-su-reglamento.pdf",
        },
      ]}
      fechaCorte={CORTE}
    >
      <p className="prosa">{brechas.comentario}</p>
      <h3>Vacíos</h3>
      <ul className="lista-datos">
        {brechas.vacios.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Pendientes por verificar</h3>
      <ul className="lista-datos">
        {brechas.pendientes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {brechas.solicitudes.map((solicitud) => (
        <article key={solicitud.id} className="borrador">
          <h3>Borrador para {solicitud.destinatario}</h3>
          <p>
            <strong>{solicitud.estado}</strong> {solicitud.donde} Plazo: {solicitud.plazo}{" "}
            <Enlace href={solicitud.url}>{solicitud.urlNombre}</Enlace>
          </p>
          <details>
            <summary>Leer el texto del pedido</summary>
            <pre>{solicitud.texto}</pre>
          </details>
        </article>
      ))}
      <h3>Si la ATU no responde</h3>
      <ol className="pasos">
        {brechas.siNoResponde.map((paso) => (
          <li key={paso.titulo}>
            <strong>{paso.titulo}.</strong> {paso.detalle}
          </li>
        ))}
      </ol>
    </Seccion>
  );
}

export function Fuentes() {
  return (
    <Seccion
      id="fuentes"
      ojo="De dónde sale cada dato"
      titulo="Fuentes"
      fuentes={[{ nombre: "PCM, tablero de reclamos", url: fuentes.grupos[0].enlaces[0].url }]}
      fechaCorte={CORTE}
    >
      <p className="prosa">{fuentes.comentario}</p>
      {fuentes.grupos.map((grupo) => (
        <div key={grupo.nombre}>
          <h3>{grupo.nombre}</h3>
          <ul className="lista-fuentes">
            {grupo.enlaces.map((enlace) => (
              <li key={enlace.url}>
                <Enlace href={enlace.url}>{enlace.titulo}</Enlace>
                {enlace.nota ? <span className="sub">{enlace.nota}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Aviso tono="nota" titulo="Informe completo">
        <p>
          La narrativa, la arquitectura propuesta y los borradores están en{" "}
          <a href={`${import.meta.env.BASE_URL}informe.md`}>informe.md</a>, copia del archivo <code>research/informe.md</code> del
          repositorio.
        </p>
      </Aviso>
    </Seccion>
  );
}
