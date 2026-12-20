import { useState } from "react";
import { Aviso, Enlace, Seccion } from "../componentes/Pie";
import { meta, resoluciones } from "../datos";
import { fechaCorta, num } from "../format";

const CORTE = `${meta.fechaCorteTexto}, ${meta.horaCorte}`;
const FUENTES = [resoluciones.fuente];

type Filtro = "todas" | "2024" | "2025" | "2026" | "once";

const FILTROS: { id: Filtro; etiqueta: string }[] = [
  { id: "todas", etiqueta: "Las 14" },
  { id: "2024", etiqueta: "2024" },
  { id: "2025", etiqueta: "2025" },
  { id: "2026", etiqueta: "2026" },
  { id: "once", etiqueta: "Las 11 por «ATU no es proveedor»" },
];

export function Indecopi() {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const lista = resoluciones.resoluciones.filter((item) => {
    if (filtro === "todas") return true;
    if (filtro === "once") return item.enElConteoDeOnce;
    return String(item.anio) === filtro;
  });
  const once = resoluciones.resoluciones.filter((item) => item.enElConteoDeOnce).length;

  return (
    <>
      <Seccion
        id="indecopi"
        ojo="2024 a 2026"
        titulo="14 resoluciones de Indecopi sobre el Metropolitano"
        fuentes={FUENTES}
        fechaCorte={CORTE}
      >
        <p className="prosa">{resoluciones.comentario}</p>
        <Aviso tono="importante" titulo="Sin nombres de personas">
          <p>
            La tabla publica el número, el órgano, la empresa o entidad, el tema y el resultado. No publica
            nombres de denunciantes, en aplicación de la Ley 29733.
          </p>
        </Aviso>
        <p className="prosa">
          Criterio de la Resolución {resoluciones.criterio.numero} ({fechaCorta(resoluciones.criterio.fecha)}
          ): {resoluciones.criterio.enunciado} Entran en el conteo de {num(once)}: las que declaran
          improcedente la denuncia por esa razón. La 536-2026/CC2 también lo hace respecto de la ATU, y
          además entra al fondo contra ACS Solutions, por eso se cuenta aparte.
        </p>
        <div className="filtros" role="group" aria-label="Filtrar resoluciones">
          {FILTROS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filtro === item.id}
              onClick={() => setFiltro(item.id)}
            >
              {item.etiqueta}
            </button>
          ))}
        </div>
        <p className="lectura">
          Mostrando {num(lista.length)} {lista.length === 1 ? "resolución" : "resoluciones"}.
        </p>
        <div className="tabla-contenedor">
          <table className="tabla-resoluciones">
            <caption>
              Resoluciones de Indecopi sobre el Metropolitano. El enlace abre el buscador: hay que buscar el
              número.
            </caption>
            <thead>
              <tr>
                <th scope="col">Resolución</th>
                <th scope="col">Órgano</th>
                <th scope="col">Tema y entidades</th>
                <th scope="col">Resultado y motivo</th>
                <th scope="col">Enlace</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((item) => (
                <tr key={item.numero}>
                  <th scope="row" data-label="Resolución">
                    <span className="res-numero">{item.numero}</span>
                    <span className="sub">
                      {item.anio} · {fechaCorta(item.fecha)}
                      {item.expediente ? ` · Exp. ${item.expediente}` : ""}
                    </span>
                    {item.nota ? <span className="sub">{item.nota}</span> : null}
                  </th>
                  <td data-label="Órgano">{item.organo}</td>
                  <td data-label="Tema">
                    {item.tema}
                    <span className="sub">{item.entidades.join(" · ")}</span>
                  </td>
                  <td data-label="Resultado">
                    <strong>{item.resultado}</strong>
                    <span className="sub">{item.motivo}</span>
                  </td>
                  <td data-label="Enlace">
                    <Enlace href={item.url}>Buscar {item.numero}</Enlace>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Quedaron fuera de las 14</h3>
        <ul className="lista-datos">
          {resoluciones.excluidas.map((item) => (
            <li key={item.numero}>
              <strong>{item.numero}</strong> ({fechaCorta(item.fecha)}). {item.motivo}
            </li>
          ))}
        </ul>
        <p className="prosa">{resoluciones.otrasExcluidas}</p>
      </Seccion>

      <Seccion
        id="rechazos"
        ojo="Hallazgo"
        titulo="¿Por qué se rechazan?"
        fuentes={FUENTES}
        fechaCorte={CORTE}
      >
        <p className="prosa lema">{resoluciones.patron}</p>
        <p className="prosa">
          Ninguna de las 14 dice que el hecho no constituye infracción. La falta de pruebas solo aparece
          cuando el órgano analizó el fondo contra un operador: en la 536-2026/CC2, contra ACS Solutions, y
          en la 1953-2025/CC2, donde los videos ya se habían borrado. La 713-2026/ILN-CPC, sobre frecuencia
          y aforo, se declaró improcedente y se remitió a la ATU.
        </p>
        <ol className="lecciones">
          {resoluciones.lecciones.map((leccion, indice) => (
            <li key={leccion.titulo}>
              <span className="leccion-num" aria-hidden="true">
                {indice + 1}
              </span>
              <div>
                <h3>{leccion.titulo}</h3>
                <p>{leccion.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Seccion>
    </>
  );
}
