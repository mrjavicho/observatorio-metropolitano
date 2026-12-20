import anuales from "../data/reclamos-anuales.json";
import atencion from "../data/atencion.json";
import brechas from "../data/brechas.json";
import canales from "../data/canales.json";
import canalesIngreso from "../data/canales-ingreso.json";
import dineroPublico from "../data/dinero-publico.json";
import discrepancias from "../data/discrepancias.json";
import encuesta from "../data/encuesta.json";
import finanzasOperadores from "../data/finanzas-operadores.json";
import fuentes from "../data/fuentes.json";
import indecopiOperadores from "../data/indecopi-operadores.json";
import mensuales from "../data/reclamos-mensuales.json";
import meta from "../data/meta.json";
import motivos from "../data/motivos.json";
import operadores from "../data/operadores.json";
import pasajeros from "../data/pasajeros.json";
import resoluciones from "../data/resoluciones.json";
import resultados from "../data/resultados.json";

export {
  anuales,
  atencion,
  brechas,
  canales,
  canalesIngreso,
  dineroPublico,
  discrepancias,
  encuesta,
  finanzasOperadores,
  fuentes,
  indecopiOperadores,
  mensuales,
  meta,
  motivos,
  operadores,
  pasajeros,
  resoluciones,
  resultados,
};

export function serieDe(anio: number) {
  const serie = mensuales.series.find((item) => item.anio === anio);
  if (!serie) {
    throw new Error(`No hay serie mensual de ${anio}`);
  }
  return serie;
}
