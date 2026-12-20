import { useId } from "react";

export interface Barra {
  grupo: string;
  serie: string;
  valor: number;
  color: string;
}

export interface LeyendaBarra {
  serie: string;
  etiqueta: string;
  color: string;
}

const ANCHO = 760;
const ALTO = 300;
const MARGEN = { izq: 52, der: 12, arr: 16, aba: 40 };

export function BarrasGrupo({
  barras,
  grupos,
  leyenda,
  titulo,
  formatearEje,
  formatearValor,
}: {
  barras: Barra[];
  grupos: { id: string; etiqueta: string }[];
  leyenda: LeyendaBarra[];
  titulo: string;
  formatearEje: (valor: number) => string;
  formatearValor: (valor: number) => string;
}) {
  const tituloId = useId();
  const valores = barras.map((barra) => barra.valor);
  const minimoDato = Math.min(0, ...valores);
  const maximoDato = Math.max(0, ...valores);
  const amplitud = maximoDato - minimoDato || 1;
  const minimo = minimoDato < 0 ? minimoDato - amplitud * 0.08 : 0;
  const maximo = maximoDato + amplitud * 0.12;
  const ancho = ANCHO - MARGEN.izq - MARGEN.der;
  const alto = ALTO - MARGEN.arr - MARGEN.aba;
  const y = (valor: number) => MARGEN.arr + ((maximo - valor) / (maximo - minimo)) * alto;
  const yCero = y(0);
  const anchoGrupo = ancho / grupos.length;
  const marcas = minimoDato < 0 ? [minimoDato, 0, maximoDato] : [0, maximoDato / 2, maximoDato];

  return (
    <figure className="grafico">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-labelledby={tituloId}>
        <title id={tituloId}>{titulo}</title>
        {marcas.map((marca) => (
          <g key={marca}>
            <line
              x1={MARGEN.izq}
              x2={ANCHO - MARGEN.der}
              y1={y(marca)}
              y2={y(marca)}
              stroke="#e3d5c2"
            />
            <text x={MARGEN.izq - 8} y={y(marca) + 4} textAnchor="end" fontSize="12" fill="#5c564c">
              {formatearEje(marca)}
            </text>
          </g>
        ))}
        <line x1={MARGEN.izq} x2={ANCHO - MARGEN.der} y1={yCero} y2={yCero} stroke="#1d1a16" />
        {grupos.map((grupo, indice) => {
          const delGrupo = barras.filter((barra) => barra.grupo === grupo.id);
          const anchoBarra = Math.min(26, (anchoGrupo - 24) / Math.max(delGrupo.length, 1));
          const origen = MARGEN.izq + indice * anchoGrupo + (anchoGrupo - delGrupo.length * anchoBarra) / 2;
          return (
            <g key={grupo.id}>
              {delGrupo.map((barra, posicion) => {
                const yValor = y(barra.valor);
                const techo = Math.min(yValor, yCero);
                return (
                  <rect
                    key={`${barra.serie}-${posicion}`}
                    x={origen + posicion * anchoBarra}
                    y={techo}
                    width={Math.max(anchoBarra - 4, 4)}
                    height={Math.max(Math.abs(yValor - yCero), 1.5)}
                    fill={barra.color}
                    rx="2"
                  >
                    <title>
                      {grupo.etiqueta}, {barra.serie}: {formatearValor(barra.valor)}
                    </title>
                  </rect>
                );
              })}
              <text
                x={MARGEN.izq + indice * anchoGrupo + anchoGrupo / 2}
                y={ALTO - 14}
                textAnchor="middle"
                fontSize="13"
                fill="#1d1a16"
              >
                {grupo.etiqueta}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="leyenda">
        {leyenda.map((item) => (
          <li key={item.serie}>
            <span className="muestra" style={{ background: item.color }} />
            {item.etiqueta}
          </li>
        ))}
      </ul>
    </figure>
  );
}
