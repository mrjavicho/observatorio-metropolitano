import { useState } from "react";
import { BarrasGrupo } from "../componentes/BarrasGrupo";
import { Aviso, Enlace, Seccion } from "../componentes/Pie";
import { dineroPublico, finanzasOperadores, indecopiOperadores, operadores, pasajeros } from "../datos";
import { fechaLarga, num, soles } from "../format";

const COLORES_ANIO: Record<number, string> = {
  2011: "#a39e96",
  2012: "#8a4b12",
  2013: "#4a453e",
  2014: "#161410",
};

const METRICAS = [
  ["ingresos", "Ingresos"],
  ["utilidadNeta", "Utilidad neta"],
  ["patrimonio", "Patrimonio"],
  ["activos", "Activos"],
  ["deuda", "Deuda"],
] as const;

type Metrica = (typeof METRICAS)[number][0];

const FUENTES = [
  { nombre: "MEF, registro de contratos APP", url: "https://www.mef.gob.pe/contenidos/inv_privada/normas/app/Indice_Contratos_APP_PA.pdf" },
  { nombre: "MTC, Anuario Estadístico 2025", url: pasajeros.anuario.url },
  { nombre: "Buscador de resoluciones de Indecopi", url: indecopiOperadores.buscador },
  { nombre: "Mira a quién le compras", url: indecopiOperadores.mira.url },
];

function empresaDe(id: string) {
  const empresa = operadores.empresas.find((item) => item.id === id);
  if (!empresa) {
    throw new Error(`No está la empresa ${id}`);
  }
  return empresa;
}

function millonesDeSoles(valor: number): string {
  return num(valor / 1_000_000, Math.abs(valor) >= 10_000_000 ? 0 : 1);
}

function celda(valor: number) {
  return <span className={valor < 0 ? "negativo" : undefined}>{soles(valor)}</span>;
}

export function Operadores() {
  const [metrica, setMetrica] = useState<Metrica>("ingresos");
  const etiqueta = METRICAS.find((item) => item[0] === metrica)?.[1] ?? "Ingresos";
  const anio2024 = pasajeros.anuario.anios.indexOf(2024);
  const memoria2024 = pasajeros.memoria.find((item) => item.anio === 2024);
  const troncalAnuario = pasajeros.anuario.troncal[anio2024] / 1000;
  const alimentadoraAnuario = pasajeros.anuario.alimentadora[anio2024] / 1000;
  const centavos = (valor: number) => Math.round(valor * 100);
  const sumaCentavos = dineroPublico.devolucionReserva.pagos.reduce(
    (total, pago) => total + centavos(pago.monto),
    0,
  );
  const sumaPagos = sumaCentavos / 100;
  const diferencia = (centavos(dineroPublico.devolucionReserva.montoAnunciado) - sumaCentavos) / 100;

  return (
    <Seccion
      id="operadores"
      ojo="Quién opera el servicio"
      titulo="Operadores del Metropolitano"
      fuentes={FUENTES}
      fechaCorte={`${fechaLarga(operadores.fechaCorte)}. La búsqueda de Indecopi por operador es del ${fechaLarga(indecopiOperadores.fechaCorte)}`}
    >
      <p className="prosa">{operadores.comentario}</p>
      <div className="fichas-empresa">
        {operadores.empresas.map((empresa) => {
          const reciente = empresa.trabajadores[empresa.trabajadores.length - 1];
          const anterior = empresa.trabajadores[empresa.trabajadores.length - 2];
          return (
            <article key={empresa.id} className="ficha-empresa">
              <p className="ojo">{empresa.rol === "recaudo" ? "Recaudo" : "Buses"}</p>
              <h3>{empresa.razonSocial}</h3>
              {"tambien" in empresa && empresa.tambien ? <p>{empresa.tambien}</p> : null}
              <p className="ficha-ruc">RUC {empresa.ruc}</p>
              <dl>
                <dt>Rol</dt>
                <dd>{empresa.rolTexto}</dd>
                <dt>Inicio de actividades</dt>
                <dd>{fechaLarga(empresa.inicioActividades)}</dd>
                <dt>Grupo o matriz</dt>
                <dd>{empresa.grupo}</dd>
                <dt>Trabajadores en planilla</dt>
                <dd>
                  {num(reciente.trabajadores)} en {reciente.etiqueta}. {num(anterior.trabajadores)} en{" "}
                  {anterior.etiqueta}.
                </dd>
              </dl>
              <p className="sub">
                {empresa.fuentes.map((fuente) => (
                  <span key={fuente.url}>
                    <Enlace href={fuente.url}>{fuente.nombre}</Enlace>
                    {". "}
                  </span>
                ))}
              </p>
            </article>
          );
        })}
      </div>
      <Aviso tono="nota" titulo="Planilla y padrón, por una fuente secundaria">
        <p>
          El estado «activo / habido», el inicio de actividades y la planilla salen de Datos Perú, que cita a
          SUNAT con corte al 31 de octubre de 2026. La consulta RUC de SUNAT pide captcha y no se hizo. La
          planilla no incluye prestadores de servicios. No se publican nombres de gerentes ni de apoderados.
        </p>
      </Aviso>
      <ul className="lista-datos">
        {operadores.notas.map((nota) => (
          <li key={nota}>{nota}</li>
        ))}
      </ul>
      <h3>Otros concesionarios del COSAC I</h3>
      <p className="prosa">
        Están en el registro del MEF y no atienden al pasajero. No tienen RUC en este corte.
      </p>
      <ul className="lista-datos">
        {operadores.otros.map((otro) => (
          <li key={otro.razonSocial}>
            <strong>{otro.razonSocial}.</strong> {otro.rol}.{" "}
            <Enlace href={otro.url}>Registro de contratos APP</Enlace>
          </li>
        ))}
      </ul>

      <h3 id="finanzas-operadores">Estados financieros, 2011 a 2014</h3>
      <p className="prosa">{finanzasOperadores.comentario}</p>
      <Aviso tono="importante" titulo="2015–2026 no es público">
        <p>
          {finanzasOperadores.vacio} El pedido de acceso a la información, más abajo, los pide a la ATU por
          las cláusulas 8.13 del contrato de buses y 8.15 del contrato de recaudo.
        </p>
      </Aviso>
      <div className="filtros" role="group" aria-label="Cifra del gráfico">
        {METRICAS.map(([clave, nombre]) => (
          <button
            key={clave}
            type="button"
            aria-pressed={metrica === clave}
            onClick={() => setMetrica(clave)}
          >
            {nombre}
          </button>
        ))}
      </div>
      <BarrasGrupo
        barras={finanzasOperadores.registros.map((registro) => ({
          grupo: registro.empresaId,
          serie: String(registro.anio),
          valor: registro[metrica],
          color: COLORES_ANIO[registro.anio],
        }))}
        grupos={operadores.empresas.map((empresa) => ({ id: empresa.id, etiqueta: empresa.nombreCorto }))}
        leyenda={[2011, 2012, 2013, 2014].map((anio) => ({
          serie: String(anio),
          etiqueta: String(anio),
          color: COLORES_ANIO[anio],
        }))}
        titulo={`Gráfico de ${etiqueta.toLowerCase()} en soles, 2011 a 2014. Cada empresa solo tiene los años publicados. La tabla tiene las cifras.`}
        formatearEje={millonesDeSoles}
        formatearValor={(valor) => soles(valor)}
      />
      <p className="lectura">
        {etiqueta}, en soles. El eje está en millones. La tabla de abajo tiene cada cifra y el enlace al estado.
      </p>
      {metrica === "deuda" ? (
        <p className="prosa">
          En los operadores de buses la barra es el pasivo financiero no corriente. En ACS es la cuenta por
          pagar a una empresa relacionada.
        </p>
      ) : null}
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>
            Cifras en soles. El enlace abre el estado publicado por Datos Perú. Donde el año no existe, no hay
            fila.
          </caption>
          <thead>
            <tr>
              <th scope="col">Empresa</th>
              <th scope="col">Año</th>
              <th scope="col" className="num">Ingresos</th>
              <th scope="col" className="num">Utilidad neta</th>
              <th scope="col" className="num">Patrimonio</th>
              <th scope="col" className="num">Activos</th>
              <th scope="col" className="num">Deuda</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {finanzasOperadores.registros.map((registro) => {
              const empresa = empresaDe(registro.empresaId);
              return (
                <tr key={`${registro.empresaId}-${registro.anio}`}>
                  <th scope="row" data-label="Empresa">{empresa.razonSocial}</th>
                  <td data-label="Año">{registro.anio}</td>
                  <td className="num" data-label="Ingresos">
                    {celda(registro.ingresos)}
                    {registro.ingresosNota ? <span className="sub">{registro.ingresosNota}</span> : null}
                  </td>
                  <td className="num" data-label="Utilidad neta">{celda(registro.utilidadNeta)}</td>
                  <td className="num" data-label="Patrimonio">{celda(registro.patrimonio)}</td>
                  <td className="num" data-label="Activos">{celda(registro.activos)}</td>
                  <td className="num" data-label="Deuda">
                    {celda(registro.deuda)}
                    <span className="sub">{registro.deudaConcepto}</span>
                  </td>
                  <td data-label="Estado">
                    <Enlace href={registro.fuenteUrl}>{registro.fuenteNombre}</Enlace>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ul className="lista-datos">
        {finanzasOperadores.notasUnidades.map((nota) => (
          <li key={nota}>{nota}</li>
        ))}
      </ul>

      <h3 id="dinero-publico">Dinero público</h3>
      <p className="prosa">{dineroPublico.comentario}</p>
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>
            Devolución de la reserva del 4&nbsp;% para infraestructura. Fecha de la nota:{" "}
            {fechaLarga(dineroPublico.devolucionReserva.fecha)}.
          </caption>
          <thead>
            <tr>
              <th scope="col">Empresa</th>
              <th scope="col" className="num">Monto</th>
              <th scope="col">Detalle</th>
            </tr>
          </thead>
          <tbody>
            {dineroPublico.devolucionReserva.pagos.map((pago) => (
              <tr key={pago.empresaId}>
                <th scope="row" data-label="Empresa">{empresaDe(pago.empresaId).razonSocial}</th>
                <td className="num" data-label="Monto">{soles(pago.monto)}</td>
                <td data-label="Detalle">
                  {pago.detalle
                    ? pago.detalle.map((parte) => soles(parte)).join(" + ")
                    : "Un solo pago en la nota"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" data-label="Empresa">Suma de los pagos</th>
              <td className="num" data-label="Monto">{soles(sumaPagos)}</td>
              <td data-label="Detalle">
                El total anunciado es {soles(dineroPublico.devolucionReserva.montoAnunciado)}. La diferencia es{" "}
                {soles(diferencia)}.
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="prosa">
        {dineroPublico.devolucionReserva.concepto} {dineroPublico.devolucionReserva.notaFondo}{" "}
        <Enlace href={dineroPublico.devolucionReserva.fuente.url}>
          {dineroPublico.devolucionReserva.fuente.nombre}
        </Enlace>
      </p>
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>Otros montos publicados sobre el sistema. Cada fila lleva su fecha y su fuente.</caption>
          <thead>
            <tr>
              <th scope="col">Concepto</th>
              <th scope="col" className="num">Monto</th>
              <th scope="col">Fecha</th>
              <th scope="col">Fuente</th>
            </tr>
          </thead>
          <tbody>
            {dineroPublico.partidas.map((partida) => (
              <tr key={partida.id}>
                <th scope="row" data-label="Concepto">
                  {partida.concepto}
                  {"nota" in partida && partida.nota ? <span className="sub">{partida.nota}</span> : null}
                </th>
                <td className="num" data-label="Monto">
                  {partida.monto == null
                    ? "Sin monto público"
                    : `${partida.prefijo ? `${partida.prefijo} ` : ""}${soles(partida.monto)}`}
                </td>
                <td data-label="Fecha">{fechaLarga(partida.fecha)}</td>
                <td data-label="Fuente">
                  <Enlace href={partida.fuente.url}>{partida.fuente.nombre}</Enlace>
                  {"fuenteExtra" in partida && partida.fuenteExtra ? (
                    <>
                      {" "}
                      <Enlace href={partida.fuenteExtra.url}>{partida.fuenteExtra.nombre}</Enlace>
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 id="pasajeros-sistema">Pasajeros del sistema, 2021 a 2025</h3>
      <p className="prosa">{pasajeros.comentario}</p>
      <BarrasGrupo
        barras={pasajeros.anuario.anios.flatMap((anio, indice) => [
          {
            grupo: String(anio),
            serie: "troncal",
            valor: pasajeros.anuario.troncal[indice],
            color: "#161410",
          },
          {
            grupo: String(anio),
            serie: "alimentadora",
            valor: pasajeros.anuario.alimentadora[indice],
            color: "#8a4b12",
          },
        ])}
        grupos={pasajeros.anuario.anios.map((anio) => ({ id: String(anio), etiqueta: String(anio) }))}
        leyenda={[
          { serie: "troncal", etiqueta: "Troncal", color: "#161410" },
          { serie: "alimentadora", etiqueta: "Alimentadora", color: "#8a4b12" },
        ]}
        titulo="Pasajeros del Metropolitano, troncal y alimentadora, 2021 a 2025, en miles según el Anuario Estadístico 2025 del MTC. La tabla convierte a millones."
        formatearEje={(valor) => num(valor / 1000, 0)}
        formatearValor={(valor) => `${num(valor / 1000, 3)} millones`}
      />
      <p className="lectura">Eje en millones de pasajeros. Incluye pases libres.</p>
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>
            Miles de pasajeros del anuario, y el equivalente en millones.{" "}
            <Enlace href={pasajeros.anuario.url}>{pasajeros.anuario.fuenteNombre}</Enlace>
          </caption>
          <thead>
            <tr>
              <th scope="col">Año</th>
              <th scope="col" className="num">Troncal</th>
              <th scope="col" className="num">Alimentadora</th>
              <th scope="col" className="num">Total</th>
            </tr>
          </thead>
          <tbody>
            {pasajeros.anuario.anios.map((anio, indice) => {
              const troncal = pasajeros.anuario.troncal[indice];
              const alimentadora = pasajeros.anuario.alimentadora[indice];
              return (
                <tr key={anio}>
                  <th scope="row" data-label="Año">{anio}</th>
                  <td className="num" data-label="Troncal">
                    {num(troncal)} miles
                    <span className="sub">{num(troncal / 1000, 3)} millones</span>
                  </td>
                  <td className="num" data-label="Alimentadora">
                    {num(alimentadora)} miles
                    <span className="sub">{num(alimentadora / 1000, 3)} millones</span>
                  </td>
                  <td className="num" data-label="Total">
                    {num(troncal + alimentadora)} miles
                    <span className="sub">{num((troncal + alimentadora) / 1000, 3)} millones</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {memoria2024 && memoria2024.alimentadorMillones != null && memoria2024.troncalMillones != null ? (
        <Aviso tono="importante" titulo="La memoria 2024 no coincide con el anuario">
          <p>
            La Memoria Anual 2024 de la ATU da {num(memoria2024.totalMillones ?? 0, 1)} millones de
            validaciones: {num(memoria2024.troncalMillones, 2)} millones en el troncal y{" "}
            {num(memoria2024.alimentadorMillones, 2)} millones en el alimentador, con un promedio diario de{" "}
            {num(memoria2024.promedioDiario ?? 0)}. El anuario, que cita a la ATU, da {num(troncalAnuario, 3)}{" "}
            millones en el troncal y {num(alimentadoraAnuario, 3)} millones en la alimentadora (
            {num(troncalAnuario + alimentadoraAnuario, 3)} millones en total). El troncal casi coincide. El
            alimentador de la memoria supera al anuario en {num(memoria2024.alimentadorMillones - alimentadoraAnuario, 3)}{" "}
            millones. La memoria de 2025 da {num(pasajeros.memoria.find((item) => item.anio === 2025)?.troncalMillones ?? 0, 1)}{" "}
            millones en el troncal y un crecimiento de {pasajeros.memoria.find((item) => item.anio === 2025)?.crecimientoTroncal}.{" "}
            <Enlace href={memoria2024.url}>{memoria2024.fuenteNombre}</Enlace>
          </p>
        </Aviso>
      ) : null}
      <p className="prosa">
        {pasajeros.recaudacionSoles} {pasajeros.reparto}{" "}
        <Enlace href={pasajeros.fideicomisoUrl}>Contrato de buses, copia no oficial en Law Insider</Enlace>
      </p>

      <h3 id="indecopi-operadores">Indecopi por operador</h3>
      <p className="prosa">{indecopiOperadores.comentario}</p>
      <ul className="lista-datos">
        {indecopiOperadores.contraOperadores.map((caso) => (
          <li key={caso.numero}>
            <Enlace href={indecopiOperadores.buscador}>{caso.numero}</Enlace> ({fechaLarga(caso.fecha)}).{" "}
            {caso.empresa}. {caso.resultado} {caso.motivo}
          </li>
        ))}
      </ul>
      <p className="prosa">
        {indecopiOperadores.notaAntecedentes} El detalle de las 14 resoluciones de 2024 a 2026 está en la
        sección Indecopi.
      </p>
      <div className="tabla-contenedor">
        <table className="tabla-fichas">
          <caption>Antecedentes anteriores a 2024. No se leyó el texto de la resolución.</caption>
          <thead>
            <tr>
              <th scope="col">Resolución</th>
              <th scope="col">Qué dice la sumilla</th>
            </tr>
          </thead>
          <tbody>
            {indecopiOperadores.antecedentes.map((caso) => (
              <tr key={caso.numero}>
                <th scope="row" data-label="Resolución">
                  <Enlace href={indecopiOperadores.buscador}>{caso.numero}</Enlace>
                </th>
                <td data-label="Qué dice la sumilla">{caso.nota}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="prosa">{indecopiOperadores.falsosPositivos}</p>
      <Aviso tono="nota" titulo="«Mira a quién le compras» no se consultó">
        <p>
          {indecopiOperadores.mira.motivo} {indecopiOperadores.mira.queMuestra} Para revisarlo a mano, búsqueda
          simple con estos RUC: {indecopiOperadores.mira.rucs.join(", ")}.{" "}
          <Enlace href={indecopiOperadores.mira.url}>Abrir Mira a quién le compras</Enlace>. También está la{" "}
          <Enlace href={indecopiOperadores.mira.paginaGob}>página de gob.pe sobre empresas sancionadas</Enlace>.
        </p>
      </Aviso>
      <p className="prosa">
        La nota de esta investigación está en <a href={`${import.meta.env.BASE_URL}operadores.md`}>operadores.md</a>.
      </p>
    </Seccion>
  );
}
