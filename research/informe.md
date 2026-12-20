# Bitácora y reporte de incidencias del Metropolitano: canales de reclamo y arquitectura

Qué mecanismos de reclamo existen hoy para el Metropolitano de Lima, quién responde por cada tipo de problema, qué plazos y códigos de seguimiento tienen, y una propuesta de arquitectura para convertir las quejas del colectivo en reclamos formales con seguimiento.

Corte de las cifras del tablero de la PCM: **14 de diciembre de 2026, 06:06**. Este texto no incluye nombres de personas denunciantes (Ley 29733).

## Resumen

Hoy el canal formal más directo para un problema del servicio del Metropolitano es la Hoja de Reclamaciones virtual del propio Metropolitano, enlazada desde el portal QR de la ATU. Se complementa con los libros físicos en las estaciones, Aló ATU, el WhatsApp de la ATU y el Libro de Reclamaciones de entidades públicas de la PCM, que sí ofrece seguimiento en línea por código. Si no hay respuesta, el usuario puede acudir a la Defensoría del Pueblo o, cuando el reclamo es contra un operador, a Indecopi. El colectivo puede usar pedidos en interés general y solicitudes de acceso a la información.

La automatización total del envío no es viable ni recomendable: los formularios piden DNI, tienen captcha y la respuesta llega a nombre de quien reclama. Lo realista es un flujo asistido: el sistema registra la incidencia, redacta el reclamo, abre el canal correcto con los datos listos y guarda el código que la persona obtiene al enviar. La automatización sí aplica al seguimiento de plazos, a los recordatorios, al escalamiento, a la agregación y a las presentaciones colectivas del propio colectivo.

El primer entregable, ya construido en este repositorio, es el tablero público con la línea base. La PWA de captura viene después.

## Quién responde por qué

| Entidad | Rol frente a una queja |
| --- | --- |
| ATU | Autoridad del transporte urbano de Lima y Callao (Ley 30900). Absorbió a Protransporte, que operaba el Metropolitano. Regula, supervisa y fiscaliza; recibe quejas, reclamos, consultas y sugerencias. |
| Operadores de buses | Según Wikipedia: Lima Bus Internacional 1 S.A., Lima Vías Express S.A., Perú Masivo S.A. y Transvial Lima S.A.C. La hoja del Metropolitano tiene un campo de concesionario. No se encontró un canal de reclamo propio de cada operador. |
| Concesionario de recaudo | ACS Solutions Perú S.A., concesionario de la unidad de recaudo del COSAC I según la RPE 059-2025-ATU/PE. Relevante para tarjeta, saldo o recarga. |
| Indecopi | Protección al consumidor. En la práctica de 2024 a 2026 declara improcedente la denuncia contra la ATU. Puede servir contra un operador. |
| Defensoría del Pueblo | Quejas contra instituciones públicas cuando no se respetan derechos o no hay respuesta. |
| SUTRAN | No se encontró competencia sobre el Metropolitano. No verificado en detalle. |

Como regla práctica: la calidad del servicio (frecuencia, aire, espacio, asientos, estaciones, protocolos) va primero a la ATU o a la Hoja de Reclamaciones del Metropolitano. Lo que afecta a la persona como consumidora de un operador, como la tarjeta o la recarga con ACS Solutions, y queda sin respuesta, puede escalar a Indecopi contra ese operador, no contra la ATU. La falta de respuesta de una entidad pública o un problema estructural puede llevarse a la Defensoría. Acoso, robos o agresiones son además materia policial o penal.

## Canales de reclamo actuales

| Canal | Qué pide y plazo | Seguimiento |
| --- | --- | --- |
| Hoja de Reclamaciones virtual del Metropolitano | En línea. Documento, contacto, tipo (reclamo o queja), fecha y hora, servicio, paradero, tarjeta, placa o bus, concesionario, detalle y pedido de máximo 400 caracteres cada uno, adjuntos y captcha. Plazo de respuesta no verificado. | Permite imprimir. Seguimiento en línea no verificado. |
| Libros físicos en estaciones | En la entrada de las estaciones. Módulos en el norte y el sur de la Estación Central, lunes a sábado de 8:30 a. m. a 7:00 p. m. (ATU, 2024). Pedir copia. | La copia es el cargo. |
| Libro de Reclamaciones de entidades públicas (PCM) | En línea, con la ATU como entidad. La fecha del hecho solo admite unos 30 días hacia atrás. Respuesta en máximo 30 días hábiles (DS 007-2020-PCM). | Sí, por código o por documento. El código llega por correo o celular. |
| Aló ATU, (01) 203-9000, opción 1 | Lunes a sábado de 7 a. m. a 7 p. m.; domingos y feriados de 8 a. m. a 4 p. m. | No verificado si entrega código. |
| WhatsApp ATU | 945 838 534 y 965 845 666. | No verificado. |
| Correo ATU | atencionalciudadano@atu.gob.pe, para consultas. | El hilo del correo. |
| Portal del Ciudadano (mesa de partes virtual) | Solo PDF, máximo 6 MB y 10 archivos, páginas firmadas y foliadas. Disponible 24 horas (TUO Ley 27444, art. 117). Plazo general: 30 días hábiles, salvo norma especial. | Número de ingreso en el cargo. |
| Indecopi, Reclama Virtual | Gratuito. Área de transporte, pruebas y RUC de la empresa reclamada. | Número de reclamo. Si no atienden el libro: sacreclamo@indecopi.gob.pe. |
| Defensoría del Pueblo | En línea, consulta@defensoria.gob.pe, 0800 15170 o presencial. Queja: hasta 120 días hábiles desde la admisión. Petitorio: 20 días hábiles. | Código de expediente. |
| Redes de la ATU y del Metropolitano | Visibles, pero no son un registro formal. | Sin código. |
| Acceso a la información pública (Ley 27806) | Respuesta en hasta 10 días hábiles. Una prórroga excepcional debe comunicarse. | Cargo de la solicitud. |

### Plazos legales de respuesta

- Libro de Reclamaciones de consumo: 15 días hábiles improrrogables (Ley 31435, que modificó el art. 24 del Código del Consumidor; antes eran 30 días calendario). Una guía no oficial menciona una suspensión de hasta 5 días hábiles si se ofrece una solución no presencial. No se verificó en la norma.
- Libro de Reclamaciones de entidades públicas: 30 días hábiles desde el día siguiente al registro (DS 007-2020-PCM, art. 14).
- Acceso a la información: 10 días hábiles.
- Procedimiento administrativo general: 30 días hábiles, salvo norma especial (TUO Ley 27444).

No se pudo abrir el sitio vigente del Metropolitano para confirmar si su hoja se rige por el plazo de consumo (15 días hábiles) o por el de entidades públicas (30). La copia archivada de enero de 2024 muestra el formato y el pie de Protransporte. Conviene confirmarlo, porque de eso depende el cálculo de vencimientos.

## Acción colectiva y a nombre de terceros

- Denuncia administrativa (TUO Ley 27444, art. 105): cualquier persona puede comunicar hechos contrarios al ordenamiento sin acreditar una afectación propia. El denunciante no es parte del procedimiento.
- Petición en interés general (art. 106 y 108): se pueden pedir mejoras de los servicios públicos. Es la vía natural para un informe agregado del colectivo, por mesa de partes.
- Acumulación (art. 116): varias personas con el mismo interés pueden presentar un solo escrito.
- Asociaciones de consumidores (Código del Consumidor, art. 107): pueden denunciar ante Indecopi en representación de sus asociados o en defensa de intereses colectivos o difusos. Requiere constituirse como asociación civil e inscribirse en el registro de Indecopi.
- Un colectivo informal no tiene esa legitimación especial. Puede actuar como denunciante o peticionario, o con poder de las personas afectadas.

## Datos abiertos como evidencia

- El portal de datos abiertos de la ATU en sistemas.protransporte.gob.pe/DatosAbiertos respondió 403. No se pudo ver si incluye GTFS. Los reportes rpt025 a rpt031, sobre reclamos del Metropolitano, no tienen copia archivada.
- La Plataforma Nacional de Datos Abiertos devolvió error 500 en el grupo de la ATU.
- Plaza Cívica informa que digitalizó datos del transporte de Lima y Callao en GTFS junto con la ATU y que Google Maps los adoptó. Son datos programados, no posiciones en tiempo real.
- La ATU opera el SICM, con GPS de la flota, de gestión interna y sin API pública encontrada.
- Metrovivo muestra buses del Metropolitano con GPS compartido por pasajeros. Es un indicio, no un dato oficial.

Para reclamos de frecuencia, la evidencia más sólida que controla el colectivo es la propia bitácora: hora de llegada, hora de abordaje, ruta y fotos con marca de tiempo, agregadas por estación y franja. Se complementa con pedidos de acceso a la información sobre frecuencias programadas, kilómetros o puntualidad.

## Límites de la automatización

- Identidad: la hoja del Metropolitano y el libro de la PCM piden documento y contacto de quien reclama. Usar datos de otra persona sin autorización compromete la validez y la protección de datos.
- Captcha: la hoja usa captcha de imagen y el libro de la PCM usa reCAPTCHA. Resolverlos de forma automática no es aceptable.
- Términos: no se encontraron condiciones que autoricen envíos automatizados.
- La respuesta llega a quien reclama. El seguimiento depende de que esa persona comparta el código o el resultado.
- El libro de la PCM limita la fecha del hecho a unos 30 días atrás.
- La hoja del Metropolitano admite 400 caracteres en el detalle y 400 en el pedido.

Conclusión: automatizar la redacción, el enrutamiento, los plazos y la agregación. Dejar el envío en manos de la persona o de un voluntario autorizado, con consentimiento registrado.

## Arquitectura propuesta

```mermaid
flowchart TD
  U[Usuarios] --> IN[Captura: PWA / WhatsApp / Telegram / redes]
  IN --> CORE[Bitácora: incidencias, evidencias, consentimiento]
  CORE --> R{Motor de enrutamiento}
  R --> G[Generador de reclamos por canal]
  G --> F[Presentación asistida por el usuario o un voluntario]
  F --> E[ATU / Metropolitano / Indecopi / Defensoría]
  F -->|código de reclamo| T[Seguimiento: plazos en días hábiles]
  T -->|plazo vencido| X[Escalamiento]
  X -.-> E
  CORE --> D[Panel público agregado]
  T --> D
  CORE -->|caso registrado| P[Publicación: borrador, revisión, aprobado]
  P -->|publicado y enlace| S[Redes sociales]
  T -.->|cambio de estado| P
```

## Captura de incidencias

- PWA primero: funciona en el celular, sin instalar, y permite cámara, ubicación y modo sin conexión.
- WhatsApp o Telegram después. La API de WhatsApp Business tiene costo por conversación. La API de bots de Telegram es gratuita y más simple para voluntarios.
- Redes: monitoreo de menciones públicas para invitar a reportar en la bitácora, sin recopilar datos personales de perfiles.

### Taxonomía

| Categoría | Ejemplos |
| --- | --- |
| Frecuencia y espera | Demora excesiva, buses que no llegan, intervalos irregulares |
| Ventilación y confort | Falta de aire, calor, ruido |
| Capacidad | Hacinamiento, bus lleno que no se detiene, colas |
| Estado del bus | Asientos rotos, puertas, rampas, limpieza |
| Estaciones | Puertas, escaleras, ascensores, iluminación, baños, seguridad |
| Recaudo | Tarjeta, saldo, recarga, torniquetes |
| Protocolos y personal | Trato, protocolos no seguidos, accesibilidad |
| Seguridad | Acoso, robos, accidentes (derivar a emergencias) |

Campos mínimos: fecha y hora, estación o paradero, ruta, placa o número de bus, sentido, descripción, evidencias, tiempo de espera y consentimiento. Los datos personales se piden solo si la persona quiere un reclamo formal. En ese caso, la lista de verificación exige que la foto o el video muestren estación o ruta y fecha y hora; capturas de saldo e historial cuando el caso es de recaudo; y un recordatorio para pedir las cámaras antes de 25 días.

## Enrutamiento y presentación

| Incidencia | Primer canal | Si no hay respuesta |
| --- | --- | --- |
| Frecuencia, aire, espacio, asientos, buses | Hoja del Metropolitano o libro físico | Defensoría, petición del colectivo o acceso a la información. No Indecopi contra la ATU. |
| Estaciones, protocolos, atención | Hoja del Metropolitano o libro de la PCM | Defensoría del Pueblo |
| Tarjeta, saldo, recarga | Hoja del Metropolitano o Aló ATU | Indecopi contra ACS Solutions, con montos y saldo |
| Problema recurrente o sistémico | Petición del colectivo por el Portal del Ciudadano | Defensoría y acceso a la información |
| Acoso, robo, agresión | Emergencias (PNP) y protocolo de acoso de la ATU | Reclamo adicional por falta de atención |

Pasos: clasificar, validar evidencias, redactar dentro del límite del canal, preparar adjuntos, presentar de forma asistida, registrar el cargo y el código, y agrupar incidencias repetidas en una presentación colectiva.

Los problemas de calidad del servicio se envían a la ATU. Indecopi solo se sugiere contra operadores, como ACS Solutions en tarjeta o recarga, nunca contra la ATU, porque Indecopi declara improcedentes esas denuncias.

## Seguimiento y escalamiento

- Guardar canal, código, fecha de presentación, cargo, plazo y vencimiento.
- Calcular días hábiles excluyendo sábados, domingos, feriados nacionales y días no laborables del sector público.
- Recordar a la persona y al voluntario antes del vencimiento y el día del vencimiento.
- Recordar el pedido de cámaras antes de 25 días, plazo indicado en la Resolución 1953-2025/CC2. La política vigente se confirma con la solicitud de información.
- El estado lo actualiza quien reclama. El seguimiento del libro de la PCM pide código o documento, así que lo hace la propia persona.
- Al vencer: queja a la Defensoría, acceso a la información, o, solo contra un operador como ACS Solutions, copia del cargo a Indecopi.

Ejemplo: un reclamo en el libro de entidades públicas presentado el lunes 14 de diciembre de 2026 empieza a contar el día siguiente. Con el feriado del viernes 25 de diciembre, 30 días hábiles vencen hacia fines de enero de 2027. El sistema debe usar una tabla de feriados actualizada cada año.

## Publicación en redes

Regla: primero se registra el caso en la bitácora y solo después se comparte. El sistema guarda qué se publicó, en qué red, quién lo publicó, cuándo y qué se dijo.

Estados: caso registrado, borrador, revisión, aprobado, publicado y seguimiento. Sin caso registrado no hay borrador. Los casos de seguridad no se publican sin revisión especial ni sin consentimiento explícito de la persona afectada.

| Formato | Qué genera |
| --- | --- |
| X, post o hilo | Texto breve con datos del caso, código y estado |
| Instagram y Facebook, post | Texto y tarjeta cuadrada o vertical |
| Historia 9:16 | Estación, categoría, fecha y estado |
| TikTok | Descripción del video y etiquetas |
| WhatsApp, difusión | Mensaje breve con enlace al caso |

Se autocompletan estación, ruta, fecha, categoría, código, estado y vencimiento. Se quitan nombres, DNI, teléfonos y números de tarjeta, y se difuminan rostros y placas de terceros. Cuentas de la ATU enlazadas desde su portal QR: @ATU_GobPeru en X, ATU.GobPeru en Facebook, atu.gobperu en Instagram y @atuperu en TikTok. La cuenta de Facebook MetropolitanoOficial aparece en búsquedas. La cuenta @Metropolitano_L en X no está verificada.

En el MVP se comparte a mano, con la Web Share API o un enlace. La publicación por API oficial queda para después: la API de X tiene planes de pago, la Graph API de Meta exige revisión de la app y la API de TikTok exige auditoría para publicar en público.

Cada publicación guarda caso, reclamo, autor, red, formato, enlace, texto, medios y fechas. Un cambio de estado del reclamo puede proponer una publicación de seguimiento.

## Panel público y datos

Además de este tablero de línea base, el panel futuro incluye mapa de calor por estación y ruta, matriz por hora y día, ranking de categorías, indicadores de gestión (presentados, a tiempo, vencidos, escalados) y exportación CSV y PDF con datos agregados y anonimizados.

Entidades previstas del sistema: usuario, incidencia, evidencia, catálogos de estación, ruta y operador, reclamo formal, plazo, evento de seguimiento, escalamiento, presentación colectiva, consentimiento, publicación, plantilla, aprobación, auditoría y mención externa. Toda publicación exige un caso.

## Stack, privacidad y hoja de ruta

- Este entregable: sitio estático (Vite y React). Los datos están en `data/*.json`.
- Lo que viene: PWA, base de datos (Postgres o similar), trabajos programados para vencimientos y un panel propio.
- Código abierto, para que el colectivo pueda mantenerlo y auditarlo.

### Privacidad (Ley 29733)

- Consentimiento libre, previo, expreso, inequívoco e informado, según el DS 016-2024-JUS, vigente desde el 31 de marzo de 2025.
- Consentimientos separados: guardar la incidencia, presentar un reclamo a nombre de la persona, publicar el caso y publicar agregados.
- No pedir DNI salvo para preparar un reclamo. Cifrarlo y borrarlo tras la presentación si es posible.
- Difuminar rostros y placas de terceros. En público, solo agregados.
- Derechos de acceso, rectificación, cancelación y oposición, y plazos de conservación.

### Hoja de ruta

| Fase | Qué es |
| --- | --- |
| Este repositorio | Tablero público de hallazgos, con fuente y fecha de corte. |
| Fase 0 | Confirmar el plazo de la hoja del Metropolitano, probar cada canal y documentar campos y cargos. |
| Fase 1 | PWA de captura, taxonomía, evidencias, generador de texto, registro del código y cálculo de vencimientos. Publicación manual solo desde un caso registrado. |
| Fase 2 | Recordatorios, estados, escalamiento y plantillas. Revisión editorial, tarjetas de imagen y auditoría. |
| Fase 3 | Bot de Telegram y, si hay presupuesto, WhatsApp. |
| Fase 4 | Panel de la bitácora propia, presentaciones colectivas y, si conviene, asociación de consumidores. Publicación directa por API solo después. |

## Línea base de reclamos

La mejor serie pública es el Tablero de Control de la Gestión de Reclamos de la PCM, entidad ATU. Dos límites: abarca toda la ATU, sin poder separar el Metropolitano, y solo cuenta los reclamos de la plataforma digital del Libro de Reclamaciones.

En esa plataforma la ATU registró 1 399 reclamos en 2025 (unos 117 al mes) y 2 328 en 2026 hasta el 14 de diciembre. De los reclamos finalizados de todos los años, el 84,6 % terminó archivado, el 11,9 % denegado y el 3,5 % aceptado.

### Reclamos mensuales, 2024–2026

Fuente: PCM, tablero, datos actualizados el 14 de diciembre de 2026 a las 06:06. Diciembre de 2026 es parcial.

| Mes | 2024 | 2025 | 2026 |
| --- | ---: | ---: | ---: |
| Ene | 58 | 82 | 130 |
| Feb | 27 | 92 | 129 |
| Mar | 46 | 119 | 249 |
| Abr | 41 | 129 | 225 |
| May | 53 | 90 | 168 |
| Jun | 60 | 111 | 198 |
| Jul | 97 | 113 | 140 |
| Ago | 83 | 121 | 164 |
| Set | 94 | 133 | 179 |
| Oct | 102 | 127 | 189 |
| Nov | 101 | 147 | 349 |
| Dic | 74 | 135 | 208 (parcial) |
| Total | 836 | 1 399 | 2 328 (parcial) |

Los reclamos subieron de 836 en 2024 a 1 399 en 2025 (+67 %) y a 2 328 en 2026 (+66 % frente a 2025, con diciembre parcial). El promedio mensual pasó de unos 117 en 2025 a unos 193 entre enero y noviembre de 2026. Noviembre de 2026 fue el mes más alto, con 349. Entre diciembre de 2024 y noviembre de 2026 se registraron 3 593 reclamos.

### Estado y resultado

| Periodo | Aceptado | Archivado | Denegado | Pendiente |
| --- | --- | --- | --- | --- |
| Todos los años (7 410); finalizados 7 221 | 251 (3,5 % de los finalizados) | 6 112 (84,6 %) | 858 (11,9 %) | 168 nuevos y 21 en espera |
| 2025 (1 399) | 37 (2,6 %) | 1 243 (88,8 %) | 119 (8,5 %) | 0 |
| 2026 (2 328) | 46 (2,0 %) | 1 829 (78,6 %) | 264 (11,3 %) | 168 nuevos (7,2 %) y 21 en espera (0,9 %) |

Por año: 2021, 742; 2022, 1 262; 2023, 843; 2024, 836; 2025, 1 399; 2026, 2 328. El tablero no define «archivado».

### Canal, motivo y tiempo

| Canal (todos los años) | Reclamos | Parte |
| --- | ---: | ---: |
| Sede física | 4 524 | 61,1 % |
| Página web | 1 119 | 15,1 % |
| Correo | 635 | 8,6 % |
| Teléfono | 625 | 8,4 % |
| Red social | 396 | 5,3 % |
| Chat | 111 | 1,5 % |

Motivos (un reclamo puede tener más de uno; suman 11 670): trato profesional 2 177, procedimiento 1 858, otro 1 694, tiempo 1 545, resultado 1 404, información 1 099, confianza 946, disponibilidad 633, infraestructura 314. Son categorías de atención al ciudadano, no las del servicio del Metropolitano.

Tiempo de atención en la ATU: promedio de 6 días (mínimo 0, máximo 63). 7 123 reclamos dentro de plazo y 98 fuera: 98,6 % de los finalizados. El promedio nacional del tablero es de 15 días. Solución previa con la entidad: no en el 93,45 % y sí en el 6,55 %.

En la encuesta de percepción del mismo tablero, de 29 respuestas, 28 calificaron la respuesta como «Muy mala» y 1 como «Mala».

### Otras cifras y diferencias

| Fuente | Periodo | Dato publicado |
| --- | --- | --- |
| PCM, tablero | 2024 y 2025 | 836 y 1 399 reclamos en la plataforma digital. |
| ATU, rendición de cuentas 2024 | 2024 | 356 reclamos; 53 denegados; 8 aceptados; 4 días hábiles. |
| ATU, rendición de cuentas 2025 | 2025 | 286 reclamos; 10 denegados; 1 aceptado; 9 días hábiles. |
| ATU, Memoria anual 2025 | 2025 | 2 178 atenciones clasificadas como reclamos y denuncias, dentro de 539 584 acciones. |
| ATU, Memoria anual 2024 | 2024 | Reclamos y denuncias: 1 % de 320 450 acciones, unos 3 200 (aproximado). |

Para 2024, 836 frente a 356. Para 2025, 1 399 frente a 286. Ninguna fuente explica la diferencia. La solicitud de información pide esa aclaración.

### Vacíos

- No hay cifras separadas para el Metropolitano ni por tipo de problema del servicio.
- El tablero no cubre la hoja del Metropolitano, Aló ATU ni WhatsApp.
- Los reportes abiertos rpt025 a rpt031 respondieron 403.
- Indecopi y la Defensoría no publican cifras específicas del Metropolitano.

## ¿Por qué se rechazan los reclamos?

Se revisaron las resoluciones públicas de Indecopi sobre el Metropolitano de 2024 a 2026, en el buscador https://jurisprudencia.indecopi.gob.pe/buscadorResoluciones/. Hay 14: 2 de 2024, 5 de 2025 (incluida una apelación) y 7 de 2026.

11 de las 14 declaran la denuncia improcedente porque, desde la Resolución 783-2023/SPC, la Sala considera que la ATU no es proveedora, al cumplir una función pública. Ninguna dice que el hecho no constituye infracción.

No entran en esas once, y se explican aparte:

- 713-2026/ILN-CPC, sobre frecuencia y hacinamiento: improcedente y remitida a la ATU, aunque la denuncia también nombraba a los operadores.
- 536-2026/CC2: improcedente contra la ATU e infundada contra ACS Solutions por falta de pruebas. Las fotos no identificaban la estación, la hoja se trató como declaración de parte y no se acreditaron las cantidades.
- 1953-2025/CC2: infundada. Los hechos no se acreditaron y los videos se habían borrado tras 25 días de almacenamiento.

La 536 también declara improcedente el extremo contra la ATU. Se cuenta aparte porque ahí sí hubo análisis de fondo contra el operador.

| Año | Resolución | Hecho | Resultado | Motivo |
| --- | --- | --- | --- | --- |
| 2024 | 242-2024/CC2 | Puerta del bus cerrada sobre el brazo y falta de atención | Improcedente | ATU sin legitimidad para obrar pasiva |
| 2024 | 394-2024/SPC | Persona con discapacidad no pudo abordar en Naranjal y Los Alisos | Improcedente (apelación) | ATU no es proveedora; nulidad de la sanción previa |
| 2025 | 523-2025/ILN-CPC | Empujones en la ruta A y demora en la atención médica | Improcedente | ATU sin legitimidad para obrar pasiva |
| 2025 | 1109-2025/PS3 | No se entregó factura electrónica por una recarga de S/ 50 | Improcedente | ATU no es proveedora |
| 2025 | 600-2025/ILN-CPC | Caída en el Expreso 3, falta de auxilio y pedido de grabaciones | Improcedente | ATU no es proveedora |
| 2025 | 1953-2025/CC2 | Cobro del pasaje completo con carné de medio pasaje y negativa a entregar el Libro | Infundada | Hechos no acreditados; videos borrados tras 25 días |
| 2025 | 3184-2025/CC2 | Apelación del caso de la factura por recarga | Confirma la improcedencia | Sin relación de consumo con la ATU |
| 2026 | 536-2026/CC2 | Máquina de recarga inoperativa y atención en taquilla | ATU improcedente; ACS infundada | Falta de legitimidad pasiva de la ATU; contra ACS, falta de pruebas |
| 2026 | 176-2026/ILN-CPC | Caída entre la estación Colmena y el bus | Improcedente | ATU sin legitimidad; se remite a la ATU |
| 2026 | 726-2026/CC2 | Bus mal estacionado en Javier Prado, caída y reclamo denegado por la ATU | Improcedente | ATU sin legitimidad para obrar pasiva |
| 2026 | 381-2026/ILN-CPC | Trato del personal en la fila preferencial de la estación UNI | Improcedente | ATU sin legitimidad; se remite a la ATU |
| 2026 | 488-2026/ILN-CPC | Accidente en un alimentador | Improcedente | ATU no es proveedora; se remite a la ATU |
| 2026 | 713-2026/ILN-CPC | Frecuencia, colas y hacinamiento | Improcedente | Competencia de la ATU; se remite a la ATU |
| 2026 | 2504-2026/CC1 | Accidente en un vehículo de la concesión y negativa de cobertura del SOAT por Rímac. El fondo era el seguro | Improcedente contra la ATU | ATU sin legitimidad; el SOAT se derivó a Susalud |

La 394-2024/SPC no está en el archivo de textos extraídos ni en los metadatos descargados. Figura en este informe. La 713-2026/ILN-CPC la cita, junto con la fecha 14 de febrero de 2024. El texto de la 3184-2025/CC2 consigna el expediente 617-2025/CC2-APELACIÓN; el metadato del buscador decía 618-2025/CC2-APE.

Quedaron fuera por no tratar del servicio del Metropolitano: 311-2026/PS3 (embargo coactivo) y 1883-2026/CC2 (papeleta por un servicio en la plataforma Uber). El resto de metadatos revisados corresponde a otros servicios.

### Lecciones para el colectivo

- Los problemas de calidad del servicio se dirigen a la ATU, no a Indecopi contra la ATU.
- Indecopi solo tiene sentido contra operadores, por ejemplo ACS Solutions en tarjeta o recarga. Incluir a los operadores en una denuncia de frecuencia no bastó en la 713-2026/ILN-CPC.
- Las evidencias deben mostrar estación, ruta, fecha y hora. Conviene guardar saldo, historial y montos.
- Pedir las grabaciones dentro de los 25 días.
- Conservar la hoja completa y la respuesta de la ATU.
- Citar la Ordenanza 873, el artículo 6 de la Ley 30900 y los contratos de concesión. Los niveles de servicio de esos contratos no están verificados.

## Solicitud de acceso a la información a la ATU (borrador)

Dónde presentarla: portal SAIP de la ATU (soluciones.atu.gob.pe/saip_portal, con reCAPTCHA), Portal del Ciudadano o mesa de partes. La directiva RGG 093-2025-ATU/GG indica que la mesa de partes recibe solicitudes físicas, digitales o por correo. Plazo: 10 días hábiles desde el día siguiente hábil. Procesar datos que ya existen no cuenta como crear información, así que no es motivo para denegar.

El borrador no se ha enviado. Hay que completar los datos de quien firma.

```
SOLICITUD DE ACCESO A LA INFORMACIÓN PÚBLICA

Señores
Autoridad de Transporte Urbano para Lima y Callao (ATU)
Funcionario Responsable de Acceso a la Información Pública

Yo, [NOMBRES Y APELLIDOS], identificado/a con [DNI N.° ______], con domicilio en [DIRECCIÓN] y correo electrónico [CORREO], en ejercicio del derecho de acceso a la información pública reconocido en el TUO de la Ley N.° 27806, aprobado por DS N.° 021-2019-JUS, solicito la siguiente información estadística, sin datos personales de los reclamantes:

Sobre los reclamos y quejas referidos al servicio del Metropolitano (buses troncales, alimentadores, estaciones y sistema de recaudo), para cada mes desde diciembre de 2024 hasta noviembre de 2026:

1. Número total de reclamos y quejas registrados, desagregado por canal de ingreso: Hoja o Libro de Reclamaciones virtual del Metropolitano, libros físicos en estaciones, Aló ATU, WhatsApp de la ATU, correo electrónico, módulos de atención, mesa de partes y plataforma del Libro de Reclamaciones de entidades públicas de la PCM.
2. Desagregación por tipo o motivo (por ejemplo: frecuencia o demoras, ventilación, hacinamiento, estado de los buses o asientos, estaciones, recaudo o tarjetas, trato del personal, accesibilidad y otros según la clasificación que use la ATU).
3. Desagregación por resultado o estado: atendido o fundado, infundado, improcedente, denegado, archivado, pendiente o en trámite, o las categorías equivalentes que use la ATU.
4. Tiempo promedio de respuesta, en días hábiles, por mes.
5. Número de reclamos respondidos dentro del plazo legal y fuera de él, por mes.
6. Si existiera, el número de reclamos derivados a los concesionarios de operación o de recaudo.
7. Para cada reclamo archivado o denegado en el mismo periodo: la causa o fundamento del archivo o la denegación, clasificado por categorías, y el número de reclamos por cada causa y por mes.
8. Una muestra de respuestas anonimizadas, por ejemplo 30 respuestas elegidas al azar por año, con los datos personales de los reclamantes tachados.
9. La política de conservación de las grabaciones de las cámaras de videovigilancia de estaciones y buses del Metropolitano: plazo de almacenamiento, procedimiento y plazo para solicitarlas.
10. Una aclaración de qué reclamos cuentan los reportes anuales de la ATU, para explicar las diferencias con el tablero de la PCM.
11. Reclamos y quejas del servicio del Metropolitano, de enero de 2024 a diciembre de 2026, desagregados por mes, por concesionario (el campo «Concesionario» de la Hoja de Reclamaciones del Metropolitano) y por resultado o estado.
12. Estados financieros auditados anuales y estados financieros trimestrales, de 2015 a 2025, de cada concesionario de buses del COSAC I (Lima Bus Internacional 1 S.A., RUC 20492418952; Lima Vías Express S.A., RUC 20510394918; Perú Masivo S.A., RUC 20492392031; Transvial Lima S.A.C., RUC 20492404901) y del concesionario de la unidad de recaudo (ACS Solutions Perú S.A., hoy Novvan Perú S.A., RUC 20521834642). La cláusula 8.13 del contrato de concesión de buses troncales y alimentadores y la cláusula 8.15 del contrato de concesión de la unidad de recaudo obligan al concesionario a entregar al concedente los estados financieros auditados del ejercicio anterior, dentro de los 90 días de iniciado el año, y los estados financieros de cada trimestre, dentro de los 15 días de terminado el trimestre. La cláusula 20 del contrato de buses pide, además, la comparación de ingresos y costos con los periodos anteriores.
13. Recaudación anual en soles del Metropolitano, el contrato del fideicomiso de administración, los informes del fiduciario y el reparto de esa recaudación por operador, por los años que obren en poder de la ATU y, en particular, de 2015 a 2025.
14. Relación de laudos arbitrales de los contratos del Metropolitano, con tribunal, partes, fecha, monto y estado de pago.
15. Reportes, informes y estadísticas de reclamos que los concesionarios entregan a la ATU por la cláusula 11.4 de los contratos de buses y de recaudo, de 2024 a 2026.

Si alguna parte se deniega por reserva, secreto comercial, secreto tributario u otra excepción, solicito que la denegatoria sea expresa, motivada y con la base legal aplicable. En ese caso apelaré ante el Tribunal de Transparencia y Acceso a la Información Pública.

Solicito que la información se entregue en formato abierto (Excel o CSV), al correo electrónico indicado. Si parte de la información no obra en poder de la ATU, solicito que se me indique y, de ser el caso, se derive conforme a ley. Si la información existiera con otra denominación o agrupación, solicito que se entregue tal como esté registrada.

Atentamente,
[NOMBRES Y APELLIDOS]
[DNI]
[FECHA]
```

### Si la ATU no responde

1. Guardar el cargo: número de expediente y fecha.
2. Esperar 10 días hábiles. Si hay prórroga, la entidad debe comunicarla.
3. Sin respuesta, el pedido se considera denegado (TUO Ley 27806, art. 11).
4. Apelar al Tribunal de Transparencia. Ante denegatoria expresa, incluida la que invoque reserva, secreto comercial o secreto tributario, 15 días hábiles. Ante denegatoria tácita no hay plazo perentorio. La apelación puede presentarse ante la ATU o ante el Tribunal.
5. Agotada la vía administrativa, cabe el proceso de hábeas data.

## Solicitud paralela a Indecopi (borrador)

Se puede presentar en el portal de solicitudes de acceso público de Indecopi o por su mesa de partes virtual, con el mismo plazo de 10 días hábiles. Tampoco se ha enviado.

```
SOLICITUD DE ACCESO A LA INFORMACIÓN PÚBLICA

Señores
Instituto Nacional de Defensa de la Competencia y de la Protección de la Propiedad Intelectual (Indecopi)
Funcionario Responsable de Acceso a la Información Pública

Yo, [NOMBRES Y APELLIDOS], identificado/a con [DNI N.° ______], con correo electrónico [CORREO], en ejercicio del derecho de acceso a la información pública (TUO de la Ley N.° 27806, DS N.° 021-2019-JUS), solicito, sin datos personales de los consumidores:

1. Número mensual de reclamos presentados mediante Reclama Virtual, conciliaciones y denuncias en materia de protección al consumidor contra la Autoridad de Transporte Urbano para Lima y Callao (ATU) y contra los operadores del Metropolitano (Lima Bus Internacional 1 S.A., Lima Vías Express S.A., Perú Masivo S.A., Transvial Lima S.A.C.) y el concesionario de recaudo ACS Solutions Perú S.A. (RUC 20521834642; también figura como Novvan Perú S.A.), desde diciembre de 2024 hasta noviembre de 2026.
2. Desagregación por proveedor, por motivo del reclamo y por resultado (acuerdo conciliatorio, sin acuerdo, desistimiento, archivo, fundado, infundado, improcedente u otras categorías que use Indecopi).
3. Número de casos referidos a la falta de atención de reclamos del Libro de Reclamaciones por parte de dichos proveedores.

Solicito la entrega en formato Excel o CSV al correo indicado.

Atentamente,
[NOMBRES Y APELLIDOS]
[FECHA]
```

## Pendientes por verificar

- Plazo legal de la Hoja de Reclamaciones del Metropolitano (15 o 30 días hábiles) y si ofrece consulta de estado.
- Campos actuales de esa hoja: lo descrito viene de una copia archivada de enero de 2024.
- Si Aló ATU o el WhatsApp entregan un código de seguimiento.
- Contenido del portal de datos abiertos y existencia de GTFS o GPS público.
- Competencia exacta de SUTRAN, que no parece aplicar al Metropolitano.

## Fuentes

- ATU, canales de atención del Metropolitano: https://www.gob.pe/institucion/atu/noticias/1054706
- ATU, contacto: https://www.gob.pe/institucion/atu/contacto-y-numeros-de-emergencias
- Portal QR de la ATU: https://portal.atu.gob.pe/QR/
- Hoja de Reclamaciones, copia de enero de 2024: https://web.archive.org/web/2024/https://www.metropolitano.gob.pe/atencion-al-usuario/hoja-de-reclamaciones/
- Libro de Reclamaciones de la ATU: https://reclamos.servicios.gob.pe/?institution_id=27
- Reclamos ante una entidad pública: https://www.gob.pe/reclamos
- DS 007-2020-PCM: https://www.sunat.gob.pe/institucional/contactenos/libroReclamaciones/normas/ds007-2020-PCM.pdf
- Indecopi, Libro de Reclamaciones: https://consumidor.gob.pe/libro-de-reclamaciones/
- Ley 31435: https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/31435-TXM.pdf
- Código del Consumidor, 3.ª edición oficial: https://cdn.www.gob.pe/uploads/document/file/3429986/3.%20Tercera%20Edicio%CC%81n%20Oficial%20del%20Codigo%20de%20Proteccio%CC%81n%20y%20Defensa%20del%20Consumidor%20y%20Normas%20Complementarias.pdf.pdf
- Indecopi, Reclama Virtual: https://www.gob.pe/10430-reclamar-de-forma-virtual
- Defensoría del Pueblo: https://www.gob.pe/10179-presentar-queja-ante-la-defensoria-del-pueblo
- ATU, mesa de partes virtual: https://www.gob.pe/12413-acceder-a-la-mesa-de-partes-virtual-de-la-atu
- Acceso a la información pública: https://www.gob.pe/es/20399-solicitar-acceso-a-la-informacion-publica
- TUO Ley 27444 (julio 2026): https://cdn.www.gob.pe/uploads/document/file/10399631/8441836-tuo-ley-27444-ley-procedimiento-administrativo-general-julio-2026-ok.pdf
- RPE 059-2025-ATU/PE: https://cdn.www.gob.pe/uploads/document/file/7631298/6470640-059-2025-atu-pe.pdf
- Wikipedia, Metropolitano (Lima): https://es.wikipedia.org/wiki/Metropolitano_(Lima)
- Indecopi, asociaciones de consumidores: https://repositorio.indecopi.gob.pe/backend/api/core/bitstreams/96d410e8-2fe4-40c5-a3c3-1da2dc2a8a07/content
- ATU, SICM: https://www.gob.pe/institucion/atu/campa%C3%B1as/144354-monitoreamos-la-flota-en-tiempo-real-conoce-el-sicm-de-la-atu
- Plaza Cívica, GTFS: https://plazacivica.pe/casos/digitalizacion-de-datos-de-transporte-urbano-en-lima-y-callao/
- Metrovivo: https://metrovivo.com/
- Consentimiento y DS 016-2024-JUS: https://estudiougaz.com/publicaciones/el-consentimiento-en-el-nuevo-reglamento-de-proteccion-de-datos-personales/
- Feriados 2026: https://musuq.pe/blog/feriados-2026-peru/
- ATU, rendición de cuentas 2024: https://cdn.www.gob.pe/uploads/document/file/7855606/6621682-informe-de-rendicion-de-cuentas-de-titulares-por-periodo-anual-ano-2024.pdf
- ATU, memorias y rendiciones: https://transparencia.atu.gob.pe/PTE/Memoria/
- Datos abiertos rpt027 (respondió 403): https://sistemas.protransporte.gob.pe/DatosAbiertos/Metropolitano/rpt027
- PCM, tablero de reclamos: https://www.gob.pe/118032-tablero-de-control-de-la-gestion-de-reclamos
- Power BI del Libro de Reclamaciones: https://app.powerbi.com/view?r=eyJrIjoiODVlY2I1MjEtMzYxZi00Yjk4LWJlNWItNzM1OGYzOWE1OThjIiwidCI6IjM0YjQ4ZTRlLTI1MTktNDA2MC1hMDllLTViMDVkOTAxYTRkNyJ9
- Manual del tablero: https://www.gob.pe/institucion/pcm/informes-publicaciones/6290499-manual-de-uso-tablero-de-informacion-del-ldr-digital
- Directiva RGG 093-2025-ATU/GG: https://cdn.www.gob.pe/uploads/document/file/8343368/6947304-rgg-093-2025-atu-gg.pdf
- Indecopi, acceso público: https://servicio.indecopi.gob.pe/appSACTransparencia/pgw_inicio.seam
- TUO Ley 27806: https://cdn.www.gob.pe/uploads/document/file/9503343/7779376-tuo-de-ley-de-transparencia-y-acceso-a-la-informacion-publica-y-su-reglamento.pdf
- Buscador de resoluciones de Indecopi: https://jurisprudencia.indecopi.gob.pe/buscadorResoluciones/
