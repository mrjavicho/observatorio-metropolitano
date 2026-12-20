import { LineaMensual } from "../componentes/LineaMensual";
import { Aviso, Enlace, Seccion } from "../componentes/Pie";
import {
  anuales,
  atencion,
  canalesIngreso,
  discrepancias,
  encuesta,
  mensuales,
  meta,
  motivos,
  resultados,
  serieDe,
} from "../datos";
import { num, parte, pct, suma, variacion } from "../format";

const CORTE = `${meta.fechaCorteTexto}, ${meta.horaCorte}`;
const COLORES: Record<number, string> = {
  2024: "#6b645b",
  2025: "#c05621",
  2026: "#0f6a4a",
};

const s2024 = serieDe(2024);
const s2025 = serieDe(2025);
const s2026 = serieDe(2026);
const total2024 = suma(s2024.valores);
const total2025 = suma(s2025.valores);
const total2026 = suma(s2026.valores);
const eneroNoviembre2025 = suma(s2025.valores.slice(0, 11));
const eneroNoviembre2026 = suma(s2026.valores.slice(0, 11));
const fuentesTablero = [mensuales.fuente, mensuales.fuentePowerBi];

export function SerieMensual() {
  const deDiciembreANoviembre = s2024.valores[11] + total2025 + eneroNoviembre2026;

  return (
    <Seccion
      id="serie-mensual"
      ojo="Línea base"
      titulo="Reclamos mensuales, 2024 a 2026"
      fuentes={fuentesTablero}
      fechaCorte={CORTE}
    >
      <p className="prosa">{mensuales.comentario}</p>
      <div className="comparaciones">
        <article>
          <p className="comparacion-cifra">{pct(variacion(total2025, total2024), 0)}</p>
          <p>
            2025 frente a 2024: de {num(total2024)} a {num(total2025)}. El cálculo fino es{" "}
            {pct(variacion(total2025, total2024), 1)}; el informe lo redondea a +67 %.
          </p>
        </article>
        <article>
          <p className="comparacion-cifra">{pct(variacion(total2026, total2025), 0)}</p>
          <p>
            2026 frente a 2025: de {num(total2025)} a {num(total2026)}. El cálculo fino es{" "}
            {pct(variacion(total2026, total2025), 1)}, con diciembre abierto.
          </p>
        </article>
        <article>
          <p className="comparacion-cifra">{pct(variacion(eneroNoviembre2026, eneroNoviembre2025), 1)}</p>
          <p>
            Enero a noviembre, el tramo comparable: {num(eneroNoviembre2025)} en 2025 y{" "}
            {num(eneroNoviembre2026)} en 2026.
          </p>
        </article>
      </div>
      <LineaMensual
        meses={[...mensuales.meses]}
        mesesLargos={[...mensuales.mesesLargos]}
        maximo={400}
        series={mensuales.series.map((serie) => ({
          anio: serie.anio,
          valores: [...serie.valores],
          diciembreParcial: serie.diciembreParcial,
          color: COLORES[serie.anio],
        }))}
      />
      <Aviso tono="nota" titulo="Diciembre de 2026 no es un mes cerrado">
        <p>
          {mensuales.notaDiciembre} El promedio pasó de unos {num(Math.round(total2025 / 12))} reclamos
          al mes en 2025 ({num(total2025 / 12, 1)}) a unos {num(Math.round(eneroNoviembre2026 / 11))} entre
          enero y noviembre de 2026 ({num(eneroNoviembre2026 / 11, 1)}). Noviembre de 2026 fue el mes más
          alto, con 349. Entre diciembre de 2024 y noviembre de 2026 se registraron{" "}
          {num(deDiciembreANoviembre)} reclamos.
        </p>
      </Aviso>
      <div className="tabla-contenedor">
        <table className="tabla-meses tabla-fichas">
          <caption>Reclamos mensuales de la ATU y variación respecto del mismo mes del año anterior.</caption>
          <thead>
            <tr>
              <th scope="col">Mes</th>
              <th scope="col" className="num">2024</th>
              <th scope="col" className="num">2025</th>
              <th scope="col" className="num">2026</th>
              <th scope="col" className="num">2025 vs 2024</th>
              <th scope="col" className="num">2026 vs 2025</th>
            </tr>
          </thead>
          <tbody>
            {mensuales.mesesLargos.map((mes, indice) => {
              const a = s2024.valores[indice];
              const b = s2025.valores[indice];
              const c = s2026.valores[indice];
              const diciembre = indice === 11;
              return (
                <tr key={mes} className={diciembre ? "fila-parcial" : undefined}>
                  <th scope="row" data-label="Mes">{mes}</th>
                  <td className="num" data-label="2024">{num(a)}</td>
                  <td className="num" data-label="2025">{num(b)}</td>
                  <td className="num" data-label="2026">
                    {num(c)}
                    {diciembre ? " · parcial" : ""}
                  </td>
                  <td className="num" data-label="2025 vs 2024">{pct(variacion(b, a), 0)}</td>
                  <td className="num" data-label="2026 vs 2025">
                    {diciembre ? "no comparable" : pct(variacion(c, b), 0)}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" data-label="Mes">Total</th>
              <td className="num" data-label="2024">{num(total2024)}</td>
              <td className="num" data-label="2025">{num(total2025)}</td>
              <td className="num" data-label="2026">{num(total2026)} · parcial</td>
              <td className="num" data-label="2025 vs 2024">{pct(variacion(total2025, total2024), 0)}</td>
              <td className="num" data-label="2026 vs 2025">
                {pct(variacion(total2026, total2025), 0)} · parcial
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Seccion>
  );
}

export function SerieAnual() {
  const total = suma(anuales.serie.map((item) => item.reclamos));
  const maximo = Math.max(...anuales.serie.map((item) => item.reclamos));

  return (
    <Seccion
      id="serie-anual"
      ojo="2021 a 2026"
      titulo="Serie anual"
      fuentes={[anuales.fuente, anuales.fuentePowerBi]}
      fechaCorte={CORTE}
    >
      <p className="prosa">
        {anuales.comentario} En el corte hay {num(total)} reclamos acumulados desde 2021.
      </p>
      <div className="barras" aria-hidden="true">
        {anuales.serie.map((item) => (
          <div className="barra-fila" key={item.anio}>
            <span className="barra-nombre">
              {item.anio}
              {item.parcial ? " · parcial" : ""}
            </span>
            <span className="barra-pista">
              <span
                className="barra-lleno"
                style={{
                  width: `${(item.reclamos / maximo) * 100}%`,
                  background: item.parcial ? "#0f6a4a" : "#1d1a16",
                }}
              />
            </span>
            <span className="barra-cifra">{num(item.reclamos)}</span>
          </div>
        ))}
      </div>
      <div className="tabla-contenedor">
        <table>
          <caption>Reclamos anuales de la ATU. La variación de 2026 usa un año todavía abierto.</caption>
          <thead>
            <tr>
              <th scope="col">Año</th>
              <th scope="col" className="num">Reclamos</th>
              <th scope="col" className="num">Frente al año anterior</th>
            </tr>
          </thead>
          <tbody>
            {anuales.serie.map((item, indice) => {
              const anterior = anuales.serie[indice - 1];
              return (
                <tr key={item.anio}>
                  <th scope="row">
                    {item.anio}
                    {item.parcial ? " (parcial)" : ""}
                  </th>
                  <td className="num">{num(item.reclamos)}</td>
                  <td className="num">
                    {anterior
                      ? `${pct(variacion(item.reclamos, anterior.reclamos), 1)}${item.parcial ? " · parcial" : ""}`
                      : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Seccion>
  );
}

export function Resultados() {
  const fin = resultados.finalizados;
  const totalFinalizados = fin.aceptado + fin.archivado + fin.denegado;
  const abiertos = resultados.abiertos.nuevos + resultados.abiertos.enEspera;
  const anio2026 = resultados.porAnio.find((item) => item.anio === 2026);
  const anio2025 = resultados.porAnio.find((item) => item.anio === 2025);
  if (!anio2026 || !anio2025) {
    throw new Error("Faltan los resultados de 2025 o 2026");
  }
  const finalizados2026 = anio2026.aceptado + anio2026.archivado + anio2026.denegado;
  const partesGlobal = [
    { nombre: "Archivado", valor: fin.archivado, color: "#c4b8a5" },
    { nombre: "Denegado", valor: fin.denegado, color: "#9f1d14" },
    { nombre: "Aceptado", valor: fin.aceptado, color: "#1c5c45" },
  ];
  const partes2026 = [
    { nombre: "Archivado", valor: anio2026.archivado, color: "#c4b8a5" },
    { nombre: "Denegado", valor: anio2026.denegado, color: "#9f1d14" },
    { nombre: "Nuevos", valor: anio2026.nuevos, color: "#1d4e68" },
    { nombre: "Aceptado", valor: anio2026.aceptado, color: "#1c5c45" },
    { nombre: "En espera", valor: anio2026.enEspera, color: "#8a5a12" },
  ];
  const maxMotivo = Math.max(...motivos.motivos.map((item) => item.reclamos));
  const totalCanales = suma(canalesIngreso.canales.map((item) => item.reclamos));

  return (
    <Seccion
      id="resultados"
      ojo="Qué pasó con el reclamo"
      titulo="Resultados: aceptado, archivado y denegado"
      fuentes={[resultados.fuente, resultados.fuentePowerBi]}
      fechaCorte={CORTE}
    >
      <p className="prosa">{resultados.comentario}</p>
      <div className="dos-columnas">
        <article>
          <h3>Todos los años, finalizados</h3>
          <p className="prosa">
            {num(totalFinalizados)} de {num(totalFinalizados + abiertos)} están cerrados. Quedan{" "}
            {num(resultados.abiertos.nuevos)} nuevos y {num(resultados.abiertos.enEspera)} en espera.
          </p>
          <BarraPartes partes={partesGlobal} total={totalFinalizados} />
        </article>
        <article>
          <h3>2026, todos los estados</h3>
          <p className="prosa">
            {num(anio2026.registrados)} reclamos, diciembre incluido hasta el corte. {num(finalizados2026)} ya
            tienen resultado.
          </p>
          <BarraPartes partes={partes2026} total={anio2026.registrados} />
        </article>
      </div>
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>
            Resultado de los reclamos. Los porcentajes son sobre los reclamos del periodo, salvo la fila de
            finalizados históricos.
          </caption>
          <thead>
            <tr>
              <th scope="col">Periodo</th>
              <th scope="col" className="num">Aceptado</th>
              <th scope="col" className="num">Archivado</th>
              <th scope="col" className="num">Denegado</th>
              <th scope="col">Pendiente</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" data-label="Periodo">
                Finalizados, todos los años ({num(totalFinalizados)})
              </th>
              <td className="num" data-label="Aceptado">
                {num(fin.aceptado)}
                <span className="sub">{parte(fin.aceptado, totalFinalizados)}</span>
              </td>
              <td className="num" data-label="Archivado">
                {num(fin.archivado)}
                <span className="sub">{parte(fin.archivado, totalFinalizados)}</span>
              </td>
              <td className="num" data-label="Denegado">
                {num(fin.denegado)}
                <span className="sub">{parte(fin.denegado, totalFinalizados)}</span>
              </td>
              <td data-label="Pendiente">—</td>
            </tr>
            {[anio2025, anio2026].map((item) => (
              <tr key={item.anio}>
                <th scope="row" data-label="Periodo">
                  {item.anio} ({num(item.registrados)}
                  {item.anio === 2026 ? ", parcial" : ""})
                </th>
                <td className="num" data-label="Aceptado">
                  {num(item.aceptado)}
                  <span className="sub">{parte(item.aceptado, item.registrados)}</span>
                </td>
                <td className="num" data-label="Archivado">
                  {num(item.archivado)}
                  <span className="sub">{parte(item.archivado, item.registrados)}</span>
                </td>
                <td className="num" data-label="Denegado">
                  {num(item.denegado)}
                  <span className="sub">{parte(item.denegado, item.registrados)}</span>
                </td>
                <td data-label="Pendiente">
                  {item.nuevos + item.enEspera === 0
                    ? "0"
                    : `${num(item.nuevos)} nuevos (${parte(item.nuevos, item.registrados)}) y ${num(item.enEspera)} en espera (${parte(item.enEspera, item.registrados)})`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Aviso tono="nota" titulo="La baja del archivado en 2026 todavía no es una mejora">
        <p>
          Entre los ya finalizados de 2026 ({num(finalizados2026)}), el archivado es{" "}
          {parte(anio2026.archivado, finalizados2026)}, el denegado{" "}
          {parte(anio2026.denegado, finalizados2026)} y el aceptado{" "}
          {parte(anio2026.aceptado, finalizados2026)}. En 2025, con el año cerrado, fue{" "}
          {parte(anio2025.archivado, anio2025.registrados)} archivado,{" "}
          {parte(anio2025.denegado, anio2025.registrados)} denegado y{" "}
          {parte(anio2025.aceptado, anio2025.registrados)} aceptado. {resultados.notaArchivado}
        </p>
      </Aviso>

      <h3>Por dónde ingresaron</h3>
      <p className="prosa">{canalesIngreso.comentario}</p>
      <div className="tabla-contenedor">
        <table>
          <caption>Canal de ingreso de los {num(totalCanales)} reclamos de la ATU en el tablero.</caption>
          <thead>
            <tr>
              <th scope="col">Canal</th>
              <th scope="col" className="num">Reclamos</th>
              <th scope="col" className="num">Parte</th>
            </tr>
          </thead>
          <tbody>
            {canalesIngreso.canales.map((canal) => (
              <tr key={canal.nombre}>
                <th scope="row">{canal.nombre}</th>
                <td className="num">{num(canal.reclamos)}</td>
                <td className="num">{parte(canal.reclamos, totalCanales)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Motivos marcados</h3>
      <p className="prosa">{motivos.comentario}</p>
      <ul className="lista-barras">
        {motivos.motivos.map((motivo) => (
          <li key={motivo.nombre}>
            <span>{motivo.nombre}</span>
            <span className="barra-pista" aria-hidden="true">
              <span
                className="barra-lleno"
                style={{ width: `${(motivo.reclamos / maxMotivo) * 100}%`, background: "#1d4e68" }}
              />
            </span>
            <span className="num">{num(motivo.reclamos)}</span>
          </li>
        ))}
      </ul>
      <p className="prosa">
        Los motivos suman {num(suma(motivos.motivos.map((item) => item.reclamos)))}, frente a{" "}
        {num(totalFinalizados + abiertos)} reclamos.
      </p>

      <h3>Indicadores base para el colectivo</h3>
      <div className="tabla-contenedor">
        <table>
          <caption>Indicadores de la plataforma PCM y la señal que buscaría el colectivo.</caption>
          <thead>
            <tr>
              <th scope="col">Indicador</th>
              <th scope="col">Valor base</th>
              <th scope="col">Qué señalaría un cambio</th>
            </tr>
          </thead>
          <tbody>
            {resultados.indicadores.map((fila) => (
              <tr key={fila.id}>
                <th scope="row">{fila.indicador}</th>
                <td>{valorIndicador(fila.id, finalizados2026, anio2026, anio2025)}</td>
                <td>{fila.impacto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="prosa">
        Un aumento de reclamos puede ser más problemas, más gente que reclama o una campaña del colectivo.
        Se lee junto con los resultados y, cuando exista, con la bitácora propia. Estas cifras se recalculan
        solo para el Metropolitano cuando la ATU responda la solicitud de información.
      </p>
    </Seccion>
  );
}

function valorIndicador(
  id: string,
  finalizados2026: number,
  anio2026: (typeof resultados.porAnio)[number],
  anio2025: (typeof resultados.porAnio)[number],
): string {
  if (id === "ritmo") {
    return `Unos ${num(Math.round(total2025 / 12))} al mes en 2025 y unos ${num(Math.round(eneroNoviembre2026 / 11))} de enero a noviembre de 2026.`;
  }
  if (id === "aceptados") {
    return `${parte(anio2025.aceptado, anio2025.registrados)} en 2025 y ${parte(anio2026.aceptado, anio2026.registrados)} en 2026.`;
  }
  if (id === "archivados") {
    return `${parte(anio2025.archivado, anio2025.registrados)} en 2025 y ${parte(anio2026.archivado, anio2026.registrados)} en 2026.`;
  }
  if (id === "denegados") {
    return `${parte(anio2025.denegado, anio2025.registrados)} en 2025 y ${parte(anio2026.denegado, anio2026.registrados)} en 2026.`;
  }
  if (id === "pendientes") {
    const pendientes = anio2026.nuevos + anio2026.enEspera;
    return `${num(pendientes)} en 2026 (${num(anio2026.nuevos)} nuevos y ${num(anio2026.enEspera)} en espera), ${parte(pendientes, anio2026.registrados)} del año.`;
  }
  if (id === "tiempo") {
    return `${num(atencion.promedioDias)} días en la ATU, todos los años del tablero. ${num(atencion.fueraDePlazo)} atenciones fuera de plazo.`;
  }
  return String(finalizados2026);
}

function BarraPartes({
  partes,
  total,
}: {
  partes: { nombre: string; valor: number; color: string }[];
  total: number;
}) {
  return (
    <div>
      <div
        className="apilada"
        aria-hidden="true"
      >
        {partes.map((parteItem) => (
          <span
            key={parteItem.nombre}
            style={{ width: `${(parteItem.valor / total) * 100}%`, background: parteItem.color }}
            title={`${parteItem.nombre}: ${parteItem.valor}`}
          />
        ))}
      </div>
      <ul className="leyenda">
        {partes.map((parteItem) => (
          <li key={parteItem.nombre}>
            <span className="muestra" style={{ background: parteItem.color }} />
            {parteItem.nombre}: {num(parteItem.valor)} ({parte(parteItem.valor, total)})
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Tiempos() {
  const cerrados = atencion.dentroDePlazo + atencion.fueraDePlazo;
  return (
    <Seccion
      id="tiempos"
      ojo="Atención y percepción"
      titulo="Tiempo de atención y encuesta"
      fuentes={[atencion.fuente, atencion.fuentePowerBi]}
      fechaCorte={CORTE}
    >
      <div className="dos-columnas">
        <article>
          <h3>Tiempo de atención</h3>
          <p className="cifra-grande">
            {num(atencion.promedioDias)} <span>días en promedio</span>
          </p>
          <p className="prosa">{atencion.comentario}</p>
          <ul className="lista-datos">
            <li>Mínimo {num(atencion.minimoDias)} días y máximo {num(atencion.maximoDias)}.</li>
            <li>
              {num(atencion.dentroDePlazo)} dentro de plazo y {num(atencion.fueraDePlazo)} fuera:{" "}
              {parte(atencion.dentroDePlazo, cerrados)} de los finalizados.
            </li>
            <li>El promedio nacional que publica el tablero es de {num(atencion.promedioNacionalDias)} días.</li>
            <li>
              Solución previa con la entidad: no en el {num(atencion.solucionPreviaNo, 2)} % de los casos y
              sí en el {num(atencion.solucionPreviaSi, 2)} %. {atencion.comentarioSolucionPrevia}
            </li>
          </ul>
        </article>
        <article>
          <h3>Encuesta del tablero</h3>
          <p className="cifra-grande">
            {num(encuesta.muyMala)} <span>de {num(encuesta.respuestas)} dicen «Muy mala»</span>
          </p>
          <p className="prosa">{encuesta.comentario}</p>
          <p className="puntos-encuesta" aria-hidden="true">
            {Array.from({ length: encuesta.respuestas }, (_, indice) => (
              <span key={indice} className={indice < encuesta.muyMala ? "punto-muy-mala" : "punto-mala"} />
            ))}
          </p>
          <p>
            {num(encuesta.muyMala)} respuestas «Muy mala» y {num(encuesta.mala)} «Mala». No hay ninguna
            calificación positiva en lo que publica el tablero.
          </p>
        </article>
      </div>
    </Seccion>
  );
}

export function Discrepancias() {
  return (
    <Seccion
      id="discrepancias"
      ojo="Las fuentes no dicen lo mismo"
      titulo="Discrepancias entre el tablero, las rendiciones y las memorias"
      fuentes={fuentesDeDiscrepancias()}
      fechaCorte={CORTE}
    >
      <p className="prosa">{discrepancias.comentario}</p>
      <Aviso tono="importante">
        <p>
          Para 2024 el tablero da {num(836)} y la rendición de cuentas {num(356)}: el tablero es{" "}
          {num(836 / 356, 1)} veces esa rendición. Para 2025, {num(1399)} frente a {num(286)} (
          {num(1399 / 286, 1)} veces). La memoria de 2025 habla de {num(2178)} reclamos y denuncias,{" "}
          {num(2178 / 1399, 1)} veces la cifra del tablero. Es un cálculo del colectivo a partir de los
          números publicados, no una explicación de la ATU.
        </p>
      </Aviso>
      {discrepancias.filas.map((fila) => (
        <div key={fila.periodo}>
          <h3>{fila.periodo}</h3>
          <div className="tabla-contenedor">
            <table>
              <caption>Cifras publicadas para {fila.periodo} y el enlace de cada una.</caption>
              <thead>
                <tr>
                  <th scope="col">Fuente</th>
                  <th scope="col">Dato publicado</th>
                </tr>
              </thead>
              <tbody>
                {fila.celdas.map((celda) => (
                  <tr key={celda.fuente}>
                    <th scope="row">
                      <Enlace href={celda.url}>{celda.fuente}</Enlace>
                      {celda.notaEnlace ? <span className="sub">{celda.notaEnlace}</span> : null}
                    </th>
                    <td>{celda.dato}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </Seccion>
  );
}

function fuentesDeDiscrepancias() {
  const vistas = new Map<string, { nombre: string; url: string }>();
  for (const fila of discrepancias.filas) {
    for (const celda of fila.celdas) {
      vistas.set(celda.url, { nombre: celda.fuente, url: celda.url });
    }
  }
  return [...vistas.values()];
}
