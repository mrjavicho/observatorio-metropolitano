import type { ReactNode } from "react";

export interface Fuente {
  nombre: string;
  url: string;
}

export function Enlace({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}

export function Seccion({
  id,
  ojo,
  titulo,
  children,
  fuentes,
  fechaCorte,
}: {
  id: string;
  ojo: string;
  titulo: string;
  children: ReactNode;
  fuentes: Fuente[];
  fechaCorte: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`}>
      <p className="ojo">{ojo}</p>
      <h2 id={`${id}-titulo`}>{titulo}</h2>
      {children}
      <footer className="pie-seccion">
        <p>
          Fuente:{" "}
          {fuentes.map((fuente, indice) => (
            <span key={fuente.url + fuente.nombre}>
              {indice > 0 ? " · " : null}
              <Enlace href={fuente.url}>{fuente.nombre}</Enlace>
            </span>
          ))}
        </p>
        <p>Fecha de corte: {fechaCorte}.</p>
      </footer>
    </section>
  );
}

export function Aviso({
  tono = "importante",
  titulo,
  children,
}: {
  tono?: "importante" | "nota" | "bien";
  titulo?: string;
  children: ReactNode;
}) {
  return (
    <aside className={`aviso aviso-${tono}`}>
      {titulo ? <p className="aviso-titulo">{titulo}</p> : null}
      <div>{children}</div>
    </aside>
  );
}
