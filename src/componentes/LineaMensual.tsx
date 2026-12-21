import { useId, useState } from "react";
import { num } from "../format";

interface Serie {
  anio: number;
  valores: number[];
  diciembreParcial: boolean;
  color: string;
}

const ANCHO = 760;
const ALTO = 348;
const MARGEN = { izq: 44, der: 16, arr: 26, aba: 32 };

export function LineaMensual({
  meses,
  mesesLargos,
  series,
  maximo,
}: {
  meses: string[];
  mesesLargos: string[];
  series: Serie[];
  maximo: number;
}) {
  const tituloId = useId();
  const [activo, setActivo] = useState(10);
  const ancho = ANCHO - MARGEN.izq - MARGEN.der;
  const alto = ALTO - MARGEN.arr - MARGEN.aba;
  const x = (indice: number) => MARGEN.izq + (indice / (meses.length - 1)) * ancho;
  const y = (valor: number) => MARGEN.arr + (1 - valor / maximo) * alto;
  const marcas = [0, 100, 200, 300, 400];

  return (
    <figure className="grafico">
      <div className="grafico-lienzo">
        <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-labelledby={tituloId}>
          <title id={tituloId}>
            Reclamos mensuales de la ATU de 2024 a 2026. La tabla que sigue tiene las mismas cifras.
          </title>
          {marcas.map((marca) => (
            <g key={marca}>
              <line
                x1={MARGEN.izq}
                x2={ANCHO - MARGEN.der}
                y1={y(marca)}
                y2={y(marca)}
                stroke="#efece6"
                strokeWidth="1"
              />
              <text
                x={MARGEN.izq - 8}
                y={y(marca) + 4}
                textAnchor="end"
                fill="#4a453e"
                fontSize="12"
                fontFamily="IBM Plex Sans, sans-serif"
              >
                {marca}
              </text>
            </g>
          ))}
          <line
            x1={x(activo)}
            x2={x(activo)}
            y1={MARGEN.arr}
            y2={MARGEN.arr + alto}
            stroke="#161410"
            strokeOpacity="0.18"
          />
          {meses.map((mes, indice) => (
            <text
              key={mes}
              x={x(indice)}
              y={ALTO - 8}
              textAnchor="middle"
              fill={indice === activo ? "#161410" : "#4a453e"}
              fontSize="12"
              fontWeight={indice === activo ? 700 : 400}
              fontFamily="IBM Plex Sans, sans-serif"
            >
              {mes}
            </text>
          ))}
          {series.map((serie) => {
            const ultimo = serie.valores.length - 1;
            const hasta = serie.diciembreParcial ? ultimo : ultimo + 1;
            const solido = serie.valores
              .slice(0, hasta)
              .map((valor, indice) => `${x(indice)},${y(valor)}`)
              .join(" ");
            return (
              <g key={serie.anio}>
                <polyline
                  points={solido}
                  fill="none"
                  stroke={serie.color}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {serie.diciembreParcial ? (
                  <line
                    x1={x(ultimo - 1)}
                    y1={y(serie.valores[ultimo - 1])}
                    x2={x(ultimo)}
                    y2={y(serie.valores[ultimo])}
                    stroke={serie.color}
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                  />
                ) : null}
                {serie.valores.map((valor, indice) => {
                  const parcial = serie.diciembreParcial && indice === ultimo;
                  const encendido = indice === activo;
                  return (
                    <circle
                      key={`${serie.anio}-${indice}`}
                      cx={x(indice)}
                      cy={y(valor)}
                      r={encendido ? 5.5 : 3.5}
                      fill={parcial ? "#ffffff" : serie.color}
                      stroke={serie.color}
                      strokeWidth="2"
                      onMouseEnter={() => setActivo(indice)}
                    >
                      <title>
                        {serie.anio} {mesesLargos[indice]}: {valor} reclamos
                        {parcial ? ", mes parcial" : ""}
                      </title>
                    </circle>
                  );
                })}
              </g>
            );
          })}
          {series
            .filter((serie) => serie.anio === 2026)
            .map((serie) => (
              <text
                key="pico"
                x={x(10)}
                y={y(serie.valores[10]) - 10}
                textAnchor="middle"
                fill="#161410"
                fontSize="13"
                fontWeight="700"
                fontFamily="IBM Plex Sans, sans-serif"
              >
                349
              </text>
            ))}
        </svg>
        <div className="grafico-meses" aria-hidden="true">
          {meses.map((mes, indice) => (
            <button
              key={mes}
              type="button"
              className={indice === activo ? "mes-activo" : undefined}
              onClick={() => setActivo(indice)}
            >
              {mes}
            </button>
          ))}
        </div>
      </div>
      <ul className="leyenda">
        {series.map((serie) => (
          <li key={serie.anio}>
            <span className="muestra" style={{ background: serie.color }} />
            {serie.anio}
            {serie.diciembreParcial ? " · diciembre en línea punteada, mes parcial" : ""}
          </li>
        ))}
      </ul>
      <p className="lectura" aria-live="polite">
        <strong>{mesesLargos[activo]}.</strong>{" "}
        {series.map((serie, indice) => {
          const parcial = serie.diciembreParcial && activo === serie.valores.length - 1;
          return (
            <span key={serie.anio}>
              {indice > 0 ? " · " : null}
              {serie.anio}: {num(serie.valores[activo])}
              {parcial ? " (parcial)" : ""}
            </span>
          );
        })}
      </p>
    </figure>
  );
}
