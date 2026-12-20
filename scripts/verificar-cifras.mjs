import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(raiz, "data");
let fallos = 0;
let ok = 0;

function assert(condicion, mensaje) {
  if (!condicion) {
    fallos += 1;
    console.error(`FALLO: ${mensaje}`);
    return;
  }
  ok += 1;
}

function leer(nombre) {
  return JSON.parse(readFileSync(join(dataDir, nombre), "utf8"));
}

function suma(valores) {
  return valores.reduce((total, valor) => total + valor, 0);
}

function redondeo(valor, decimales) {
  const factor = 10 ** decimales;
  return Math.round(valor * factor) / factor;
}

const mensuales = leer("reclamos-mensuales.json");
const anuales = leer("reclamos-anuales.json");
const resultados = leer("resultados.json");
const atencion = leer("atencion.json");
const encuesta = leer("encuesta.json");
const canalesIngreso = leer("canales-ingreso.json");
const motivos = leer("motivos.json");
const resoluciones = leer("resoluciones.json");
const meta = leer("meta.json");

const porAnio = Object.fromEntries(
  mensuales.series.map((serie) => [serie.anio, suma(serie.valores)]),
);

assert(porAnio[2024] === 836, `2024 suma ${porAnio[2024]}, se esperaba 836`);
assert(porAnio[2025] === 1399, `2025 suma ${porAnio[2025]}, se esperaba 1399`);
assert(porAnio[2026] === 2328, `2026 suma ${porAnio[2026]}, se esperaba 2328`);
assert(mensuales.series[2].diciembreParcial === true, "diciembre 2026 debe marcarse parcial");
assert(mensuales.series[2].valores[11] === 208, "diciembre 2026 debe ser 208");
assert(mensuales.series[2].valores[10] === 349, "noviembre 2026 debe ser 349");

for (const item of anuales.serie) {
  if (item.anio >= 2024) {
    assert(item.reclamos === porAnio[item.anio], `el anual ${item.anio} no coincide con los meses`);
  }
}

const totalAnual = suma(anuales.serie.map((item) => item.reclamos));
assert(totalAnual === 7410, `total anual ${totalAnual}, se esperaba 7410`);
assert(anuales.serie.map((item) => item.reclamos).join(",") === "742,1262,843,836,1399,2328", "serie anual");

const fin = resultados.finalizados;
const finalizados = fin.aceptado + fin.archivado + fin.denegado;
assert(finalizados === 7221, `finalizados ${finalizados}`);
assert(fin.aceptado === 251 && fin.archivado === 6112 && fin.denegado === 858, "desglose finalizado");
assert(resultados.abiertos.nuevos === 168 && resultados.abiertos.enEspera === 21, "abiertos");
assert(finalizados + 168 + 21 === 7410, "finalizados más abiertos");

const y2026 = resultados.porAnio.find((item) => item.anio === 2026);
const y2025 = resultados.porAnio.find((item) => item.anio === 2025);
assert(
  y2026.aceptado + y2026.archivado + y2026.denegado + y2026.nuevos + y2026.enEspera === 2328,
  "2026 no cuadra",
);
assert(y2025.aceptado + y2025.archivado + y2025.denegado === 1399, "2025 no cuadra");
assert(y2026.aceptado === 46 && y2026.archivado === 1829 && y2026.denegado === 264, "resultado 2026");

assert(redondeo(((1399 - 836) / 836) * 100, 0) === 67, "variación 2025 no redondea a 67");
assert(redondeo(((2328 - 1399) / 1399) * 100, 0) === 66, "variación 2026 no redondea a 66");
assert(redondeo((251 / 7221) * 100, 1) === 3.5, "aceptados 3,5 %");
assert(redondeo((6112 / 7221) * 100, 1) === 84.6, "archivados 84,6 %");
assert(redondeo((858 / 7221) * 100, 1) === 11.9, "denegados 11,9 %");
assert(redondeo((37 / 1399) * 100, 1) === 2.6, "aceptados 2025");
assert(redondeo((1243 / 1399) * 100, 1) === 88.8, "archivados 2025");
assert(redondeo((119 / 1399) * 100, 1) === 8.5, "denegados 2025");
assert(redondeo((46 / 2328) * 100, 1) === 2.0, "aceptados 2026");
assert(redondeo((1829 / 2328) * 100, 1) === 78.6, "archivados 2026");
assert(redondeo((264 / 2328) * 100, 1) === 11.3, "denegados 2026");
assert(redondeo((168 / 2328) * 100, 1) === 7.2, "nuevos 2026");
assert(redondeo((21 / 2328) * 100, 1) === 0.9, "en espera 2026");

assert(atencion.promedioDias === 6, "promedio de días");
assert(atencion.dentroDePlazo + atencion.fueraDePlazo === 7221, "plazo no cuadra con finalizados");
assert(redondeo((7123 / 7221) * 100, 1) === 98.6, "98,6 % dentro de plazo");
assert(encuesta.muyMala + encuesta.mala === encuesta.respuestas, "encuesta");
assert(encuesta.respuestas === 29 && encuesta.muyMala === 28 && encuesta.mala === 1, "encuesta 28/1");

assert(suma(canalesIngreso.canales.map((item) => item.reclamos)) === 7410, "canales de ingreso");
assert(suma(motivos.motivos.map((item) => item.reclamos)) === 11670, "motivos");
assert(motivos.sumaPublicada === 11670, "suma publicada de motivos");

assert(resoluciones.resoluciones.length === 14, "deben ser 14 resoluciones");
assert(
  resoluciones.resoluciones.filter((item) => item.enElConteoDeOnce).length === 11,
  "deben ser 11 por el criterio de proveedor",
);
const numeros = resoluciones.resoluciones.map((item) => item.numero);
assert(new Set(numeros).size === 14, "hay números repetidos");
for (const esperado of [
  "242-2024/CC2",
  "394-2024/SPC",
  "523-2025/ILN-CPC",
  "1109-2025/PS3",
  "600-2025/ILN-CPC",
  "1953-2025/CC2",
  "3184-2025/CC2",
  "536-2026/CC2",
  "176-2026/ILN-CPC",
  "726-2026/CC2",
  "381-2026/ILN-CPC",
  "488-2026/ILN-CPC",
  "713-2026/ILN-CPC",
  "2504-2026/CC1",
]) {
  assert(numeros.includes(esperado), `falta ${esperado}`);
}
assert(!numeros.includes("311-2026/PS3") && !numeros.includes("1883-2026/CC2"), "entró una resolución excluida");

const operadores = leer("operadores.json");
const finanzas = leer("finanzas-operadores.json");
const dinero = leer("dinero-publico.json");
const pasajeros = leer("pasajeros.json");
const indecopiOperadores = leer("indecopi-operadores.json");
const brechas = leer("brechas.json");

assert(operadores.empresas.length === 5, "deben ser 5 operadores");
assert(
  operadores.empresas.map((item) => item.ruc).join(",") ===
    "20492418952,20510394918,20492392031,20492404901,20521834642",
  "RUC de operadores",
);
const planilla = {
  "lima-bus-internacional-1": [406, 407, 378],
  "lima-vias-express": [421, 425, 417],
  "peru-masivo": [541, 557, 551],
  "transvial-lima": [480, 485, 509],
  "acs-solutions-peru": [184, 190, 189],
};
for (const empresa of operadores.empresas) {
  assert(
    empresa.trabajadores.map((item) => item.trabajadores).join(",") === planilla[empresa.id].join(","),
    `planilla de ${empresa.id}`,
  );
  assert(!JSON.stringify(empresa).match(/gerente|apoderado/i), `hay un cargo de persona en ${empresa.id}`);
}

assert(finanzas.registros.length === 10, "deben ser 10 estados");
const esperadoFinanzas = [
  ["lima-bus-internacional-1", 2011, 25124887, -23720180, -16265390, 116800010, 127958148],
  ["lima-bus-internacional-1", 2012, 33218360, -5083168, -7289298, 118218268, 120128958],
  ["lima-vias-express", 2013, 38845860, 1349880, 19488782, 112743708, 90394401],
  ["lima-vias-express", 2014, 42451957, 590188, 20010479, 113495171, 90394401],
  ["peru-masivo", 2013, 46281081, 1049299, 15222936, 166029501, 140884901],
  ["peru-masivo", 2014, 51863034, 1182556, 16405492, 162172860, 135105243],
  ["transvial-lima", 2011, 25176000, 5781000, 12948000, 207594000, 182298000],
  ["transvial-lima", 2012, 30277000, -21775000, -8827000, 209919000, 200916000],
  ["acs-solutions-peru", 2013, 22373643, 14726926, 13188268, 65249960, 42578247],
  ["acs-solutions-peru", 2014, 25865227, 4097988, 17254768, 58959819, 38071055],
];
finanzas.registros.forEach((registro, indice) => {
  const esperado = esperadoFinanzas[indice];
  const actual = [
    registro.empresaId,
    registro.anio,
    registro.ingresos,
    registro.utilidadNeta,
    registro.patrimonio,
    registro.activos,
    registro.deuda,
  ];
  assert(actual.join(",") === esperado.join(","), `estado ${registro.empresaId} ${registro.anio}`);
  assert(registro.fuenteUrl.startsWith("https://"), `estado sin enlace ${registro.anio}`);
  if (registro.pasivoTotal != null) {
    const diferencia = registro.activos - registro.patrimonio - registro.pasivoTotal;
    assert(Math.abs(diferencia) <= 1, `pasivo de ${registro.empresaId} ${registro.anio} no cuadra`);
  }
});
assert(finanzas.vacio.includes("2015"), "falta la nota de 2015–2026");
assert(finanzas.notasUnidades.some((nota) => nota.includes("miles")), "falta la nota de unidades de Transvial");

function centavos(valor) {
  return Math.round(valor * 100);
}
const pagos = dinero.devolucionReserva.pagos;
const sumaPagos = pagos.reduce((total, pago) => total + centavos(pago.monto), 0);
assert(sumaPagos === 3368008891, `suma de la reserva ${sumaPagos}`);
assert(centavos(dinero.devolucionReserva.montoAnunciado) === 3368017890, "total anunciado de la reserva");
assert(centavos(dinero.devolucionReserva.montoAnunciado) - sumaPagos === 8999, "diferencia de S/ 89,99");
const peru = pagos.find((pago) => pago.empresaId === "peru-masivo");
assert(
  peru.detalle.reduce((total, parte) => total + centavos(parte), 0) === centavos(peru.monto),
  "los tres pagos de Perú Masivo no suman",
);
const porId = Object.fromEntries(dinero.partidas.map((partida) => [partida.id, partida]));
assert(porId["laudos-conjunto"].monto === 800000000 && porId["laudos-conjunto"].aproximado, "laudos de 800 millones");
assert(porId["laudo-peru-masivo"].monto === 56400000, "laudo de Perú Masivo");
assert(porId["laudo-0466"].monto === null, "el laudo 0466 no tiene monto");
assert(porId["excedente"].monto === 287000000 && porId["excedente"].prefijo === "más de", "excedente");
assert(porId["subsidio-covid"].monto === 13433659, "subsidio DU 091-2020");
assert(porId["adenda-estructural"].monto === null && porId["adenda-estructural"].fecha === "2026-11-15", "adenda");

assert(pasajeros.anuario.troncal.join(",") === "71499,103607,115142,122456,127750", "troncal");
assert(pasajeros.anuario.alimentadora.join(",") === "21785,30869,34925,28248,38957", "alimentadora");
const memoria2024 = pasajeros.memoria.find((item) => item.anio === 2024);
assert(memoria2024.troncalMillones === 122.47 && memoria2024.alimentadorMillones === 41.23, "memoria 2024");
assert(memoria2024.totalMillones === 163.7 && memoria2024.promedioDiario === 528898, "total memoria 2024");
assert(redondeo(41.23 - 28248 / 1000, 3) === 12.982, "brecha del alimentador");
assert(redondeo((122456 + 28248) / 1000, 3) === 150.704, "total anuario 2024");

assert(indecopiOperadores.nuevas.length === 0, "no debía haber resoluciones nuevas");
assert(indecopiOperadores.antecedentes.length === 15, "deben ser 15 antecedentes");
assert(
  indecopiOperadores.contraOperadores.map((item) => item.numero).join(",") === "536-2026/CC2,713-2026/ILN-CPC",
  "casos contra operadores",
);
assert(indecopiOperadores.mira.consultado === false, "Mira a quién le compras debe quedar sin consultar");
assert(indecopiOperadores.mira.url.includes("miraaquienlecompras"), "falta el enlace de Mira");

const pedido = brechas.solicitudes[0].texto;
for (const frase of ["cláusula 8.13", "cláusula 8.15", "cláusula 11.4", "Tribunal de Transparencia", "Concesionario"]) {
  assert(pedido.includes(frase), `el pedido a la ATU no incluye ${frase}`);
}
assert(
  brechas.siNoResponde.some((paso) => paso.detalle.includes("reserva")),
  "falta la apelación si deniegan por reserva",
);

const texto = JSON.stringify({
  resoluciones,
  canales: leer("canales.json"),
  brechas,
  operadores,
  finanzas,
  dinero,
  indecopiOperadores,
});
assert(!texto.includes("getDocSecure"), "hay un token de documento");
assert(!/DENUNCIANTE\s*:/.test(texto), "hay un rótulo de denunciante");

for (const archivo of readdirSync(dataDir).filter((nombre) => nombre.endsWith(".json"))) {
  const json = leer(archivo);
  const plano = JSON.stringify(json);
  assert(typeof json.fechaCorte === "string" && /^\d{4}-\d{2}-\d{2}$/.test(json.fechaCorte), `${archivo} sin fecha de corte`);
  if (archivo !== "meta.json") {
    assert(plano.includes("https://"), `${archivo} sin URL de fuente`);
  }
}

assert(meta.fechaCorte === "2026-12-14", "meta");
assert(meta.alcance.toLowerCase().includes("toda la atu"), "el alcance debe decir que es toda la ATU");

if (fallos > 0) {
  console.error(`${fallos} comprobaciones fallaron, ${ok} pasaron`);
  process.exit(1);
}

console.log(`${ok} comprobaciones pasaron`);
