const MESES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "set",
  "oct",
  "nov",
  "dic",
];

export function num(valor: number, decimales = 0): string {
  const negativo = valor < 0;
  const fijo = Math.abs(valor).toFixed(decimales);
  const [entero, frac] = fijo.split(".");
  const agrupado = entero.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return (negativo ? "−" : "") + agrupado + (frac ? "," + frac : "");
}

export function pct(ratio: number, decimales = 0): string {
  const valor = ratio * 100;
  const signo = valor > 0 ? "+" : valor < 0 ? "−" : "";
  return `${signo}${num(Math.abs(valor), decimales)} %`;
}

export function parte(valor: number, total: number, decimales = 1): string {
  return `${num((valor / total) * 100, decimales)} %`;
}

export function variacion(actual: number, base: number): number {
  return (actual - base) / base;
}

export function suma(valores: readonly number[]): number {
  return valores.reduce((total, valor) => total + valor, 0);
}

export function fechaCorta(iso: string): string {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return `${dia} ${MESES[mes - 1]} ${anio}`;
}

const MESES_LARGOS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "setiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function fechaLarga(iso: string): string {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES_LARGOS[mes - 1]} de ${anio}`;
}

export function soles(valor: number): string {
  const decimales = Number.isInteger(valor) ? 0 : 2;
  return `S/ ${num(valor, decimales)}`;
}
