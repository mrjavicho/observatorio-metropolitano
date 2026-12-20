# Reclamos del Metropolitano

Tablero público del colectivo ciudadano de usuarios del Metropolitano de Lima. Este repositorio es el primer entregable de un sistema más grande: deja a la vista los hallazgos de investigación, con la cifra y el enlace de cada fuente, y separa los datos de la interfaz para poder actualizarlos.

Los datos están cortados el **lunes 14 de diciembre de 2026, a las 06:06** (hora de Lima). Diciembre de 2026 está incompleto.

- **Sitio publicado:** <https://mrjavicho.github.io/observatorio-metropolitano/>
- **Repositorio:** <https://github.com/mrjavicho/observatorio-metropolitano>

## Propósito

Hoy no hay una serie pública que aísle los reclamos del Metropolitano. La mejor línea base es el [Tablero de Control de la Gestión de Reclamos](https://www.gob.pe/118032-tablero-de-control-de-la-gestion-de-reclamos) de la PCM, filtrado por la ATU. Cubre toda la ATU (Metropolitano, corredores y otros servicios) y solo el Libro de Reclamaciones digital.

El tablero muestra esa línea base, la compara con las rendiciones y memorias de la ATU, resume 14 resoluciones de Indecopi sobre el Metropolitano (2024–2026), identifica a los cinco concesionarios y deja listos los canales, los plazos y los borradores de acceso a la información.

Regla del colectivo, para cuando exista el módulo de redes: **primero se registra el caso, luego se publica.**

## Cómo verlo

Hace falta Node.js 20 o superior.

```bash
npm install
npm run verificar
npm run dev
```

`npm run dev` abre el sitio en local (Vite indica la dirección, normalmente `http://127.0.0.1:5173`).

Comprobar solo las cifras:

```bash
npm run verificar
```

El script suma los meses, los resultados, los canales y los motivos, y comprueba que las variaciones redondean a +67 % (2025 frente a 2024) y +66 % (2026 frente a 2025, con diciembre parcial).

## Cómo desplegarlo

Es un sitio estático, sin backend.

```bash
npm run build
npm run preview
```

`npm run build` deja la página en `dist/`. Esa carpeta se puede publicar en cualquier hosting de archivos estáticos. Los informes también quedan en `dist/informe.md` y `dist/operadores.md`.

El sitio se publica en GitHub Pages con GitHub Actions (`.github/workflows/deploy-pages.yml`): cada push a `main` corre `npm ci`, `npm run verificar` y `npm run build`, y despliega `dist/`. La configuración usa rutas relativas (`base: "./"` en `vite.config.ts`), así que el mismo build funciona en la raíz y en la subruta `/observatorio-metropolitano/`.

## Cómo actualizar los datos

Las cifras viven en `data/*.json`, no en los componentes. Cada archivo trae:

- `fechaCorte` (hoy `2026-12-14`)
- `fuente` con nombre y URL, y `fuentePowerBi` cuando el dato sale del tablero
- `comentario` en español, con el alcance y la salvedad

Para un corte nuevo:

1. Exportar de nuevo el tablero de la PCM (entidad ATU) y el [Power BI del Libro de Reclamaciones](https://app.powerbi.com/view?r=eyJrIjoiODVlY2I1MjEtMzYxZi00Yjk4LWJlNWItNzM1OGYzOWE1OThjIiwidCI6IjM0YjQ4ZTRlLTI1MTktNDA2MC1hMDllLTViMDVkOTAxYTRkNyJ9).
2. Editar el JSON que corresponda. Los meses van en `data/reclamos-mensuales.json` (doce números por año, en orden de enero a diciembre). Si diciembre sigue abierto, dejar `diciembreParcial` en `true`.
3. Actualizar `fechaCorte` y el comentario. La interfaz calcula totales, porcentajes y variaciones: no hace falta copiarlos a mano.
4. Si aparece una resolución nueva de Indecopi sobre el Metropolitano, añadirla a `data/resoluciones.json` con año, número, órgano, entidades (empresa o institución, nunca la persona denunciante), tema, resultado, motivo y el enlace al [buscador](https://jurisprudencia.indecopi.gob.pe/buscadorResoluciones/).
5. Los operadores, sus estados financieros de 2011 a 2014, el dinero público, los pasajeros y la búsqueda de Indecopi por empresa están en `data/operadores.json`, `data/finanzas-operadores.json`, `data/dinero-publico.json`, `data/pasajeros.json` y `data/indecopi-operadores.json`. El corte de esa investigación es el 15 de diciembre de 2026, salvo la búsqueda de Indecopi, que es del 14.
6. Correr `npm run verificar` y después `npm run build`.

Si cambia la forma del JSON (un campo nuevo obligatorio, otro nombre), ahí sí hay que tocar el componente que lo lee.

## Metodología

- La fuente de verdad narrativa es `research/informe.md` (también servida como `informe.md` junto al sitio, igual que `research/operadores.md` como `operadores.md`).
- Las series de reclamos, resultados, canales, motivos, tiempos y encuesta se copiaron del tablero de la PCM para la ATU, con el corte de las 06:06 del 14 de diciembre de 2026. El sitio no vuelve a descargar el tablero al abrirse.
- Los totales y los porcentajes que muestra la página se calculan desde esos números. +67 % es el redondeo de (1 399 − 836) / 836. +66 % es el redondeo de (2 328 − 1 399) / 1 399.
- La comparación de enero a noviembre (+67,7 %) evita usar el diciembre incompleto de 2026.
- Las 14 resoluciones se buscaron en Indecopi. El texto extraído de los PDF se contrastó con el informe, salvo la 394-2024/SPC, cuyo PDF no estaba entre los documentos revisados. Se excluyeron la 311-2026/PS3 (embargo coactivo) y la 1883-2026/CC2 (papeleta por un servicio en Uber), y el resto de metadatos que no son del Metropolitano.
- No se publican nombres de personas denunciantes (Ley 29733) ni nombres de gerentes o apoderados. Sí se nombran la ATU, los operadores, ACS Solutions (hoy Novvan Perú) y Rímac.
- Los operadores y sus RUC salen del registro de APP del MEF, de las adendas de la ATU y del laudo 0466-2021-CCL. La planilla y el padrón salen de Datos Perú, que cita a SUNAT. Los estados financieros de 2011 a 2014 son los PDF de Datos Perú. De 2015 a 2026 no hay estado público. El detalle está en `research/operadores.md`.

## Limitaciones

- **No son solo del Metropolitano.** Toda cifra del tablero PCM es de la ATU entera.
- **No son todos los canales.** Falta la Hoja de Reclamaciones del Metropolitano, Aló ATU y WhatsApp cuando no pasan por la plataforma de la PCM.
- **Diciembre de 2026 está abierto.** No se compara con diciembre de 2025 como si fuera un mes cerrado.
- **«Archivado» no está definido** por el tablero. No usa fundado, infundado ni improcedente.
- **La encuesta tiene 29 respuestas.** No representa al universo de usuarios.
- **Las fuentes oficiales no coinciden** (tablero, rendición de cuentas y memoria) y ninguna explica la diferencia.
- **La 394-2024/SPC** no tiene PDF entre los documentos revisados. La fecha 14 de febrero de 2024 sale de una cita en la 713-2026/ILN-CPC.
- **El expediente de la 3184-2025/CC2** dice 617-2025/CC2 en el texto y 618-2025/CC2-APE en el metadato del buscador.
- **El plazo de la Hoja del Metropolitano no está verificado** (15 o 30 días hábiles). Los campos descritos salen de una copia archivada de enero de 2024.
- **Los niveles de servicio de los contratos de concesión no están verificados.**
- La memoria 2024 no da un número de reclamos: dice que son el 1 % de 320 450 acciones. El informe lo aproxima a unos 3 200.
- **Los estados financieros públicos llegan solo hasta 2014.** Transvial está convertido de miles de soles. El pasivo de Perú Masivo y de ACS es activos menos patrimonio. La deuda de ACS es una cuenta con una empresa relacionada.
- **El padrón y la planilla no se leyeron en SUNAT.** Datos Perú es fuente secundaria. «Mira a quién le compras» no se consultó. La SMV respondió error 500.
- **Varios montos de dinero público salen de prensa** (reserva del 4 %, laudos, excedente, subsidio). El pago del laudo de Perú Masivo de 2016 no está verificado. La memoria 2024 y el anuario del MTC no coinciden en los pasajeros alimentadores.

## Hoja de ruta

1. **Este tablero (publicado).** Hallazgos, fuentes y línea base, incluida la sección de operadores del Metropolitano. Es lo que está en línea en GitHub Pages.
2. **Bitácora de incidencias (pendiente).** Formulario guiado (PWA), taxonomía (frecuencia, ventilación, capacidad, estado del bus, estaciones, recaudo, protocolos, seguridad), evidencias y consentimiento. Los datos personales solo se piden si la persona va a presentar un reclamo.
3. **Registro y seguimiento de reclamos (pendiente).** Primero se registra el caso. La persona envía el reclamo por el canal oficial, con presentación asistida y no automática, y carga el código. El sistema calcula el vencimiento en días hábiles, recuerda pedir las cámaras antes de 25 días y propone el escalamiento. Indecopi solo contra operadores, por ejemplo ACS Solutions en recaudo; no contra la ATU.
4. **Publicación en redes (pendiente).** Solo después de registrar el caso: borrador, revisión y publicación manual. Cada publicación queda enlazada a su caso y guarda red, autor, texto, material adjunto y fecha. Los casos de seguridad no se publican sin revisión especial ni sin el consentimiento de la persona afectada.

El detalle de canales, arquitectura y borradores de transparencia está en `research/informe.md`.

## Privacidad

Ley 29733 y reglamento (DS 016-2024-JUS, vigente desde el 31 de marzo de 2025). Este sitio solo publica agregados y decisiones administrativas identificadas por número de resolución, órgano y empresa o entidad. Los borradores de transparencia piden estadísticas y muestras con los datos personales tachados.

## Estructura

```
data/                    cifras, con fuente, corte y comentario
research/informe.md      informe de reclamos
research/operadores.md   operadores, finanzas y pasajeros
src/                     interfaz
scripts/verificar-cifras.mjs
```

## Licencia

El código fuente (`src/`, `scripts/`, la configuración de Vite y el workflow) se publica bajo la [licencia MIT](LICENSE). Los textos de investigación (`README.md`, `research/`) y los datos compilados (`data/`) son del colectivo y se pueden citar y reutilizar indicando la fuente: «Observatorio del Metropolitano» y el enlace al sitio. Las cifras y documentos enlazados pertenecen a sus fuentes originales (PCM, ATU, Indecopi, MEF, medios de prensa y otros).
