# Plan de trabajo: aws-trainer

Web pública y estática con apuntes de estudio de servicios de AWS para certificaciones,
servida con GitHub Pages en `https://arquitechthor.github.io/aws-trainer/`.

Este fichero sirve para **retomar el trabajo en cualquier momento**: antes de empezar una
sesión, lee "Estado actual"; al terminar, marca las tareas hechas y actualiza "Próximo paso".

---

## Estado actual

- **Cola de estudio (27/11/2026, pedido por el usuario), sin probar en el navegador:** botón «＋ Añadir a la
  cola» en cada guía (`assets/cola-boton.js`, en la fila de "Escuchar la guía"; ya en la cola dice su posición y
  pulsarlo la quita) y página `cola.html` (Mi estudio › Cola, noindex) con los servicios del primero añadido al
  último, la fecha en que se añadió cada uno, cómo va su cuestionario y "Quitar". Clave `apuntes-aws.cola`
  (`{ id: fecha ISO }`), sincronizada con la cuenta Kopi (el backend acepta claves nuevas sin cambios). Igual en
  Tech Trainer (`spider.cola`); las dos colas son independientes.
- **SageMaker AI, servicio clave (24/11/2026, pedido por el usuario), sin probar en el navegador:** sección "A
  fondo" centrada en el AIF-C01 (límites de cada opción de inferencia, SageMaker AI frente a Bedrock, gobernanza con
  Model Registry, Model Cards, MLflow y pruebas en sombra, seguridad y costes) y 3 difíciles nuevas (011–013). Al
  investigar salió que **desde el 30/07/2026 Ground Truth, A2I, Model Monitor, Clarify, Debugger, Profiler, Role
  Manager, Geospatial y Studio Lab no admiten clientes nuevos**, y que la guía v1.2 del AIF-C01 ya no los cita: aviso
  en la guía y preguntas 005 y 007 reescritas. **Pendiente:** otras guías y preguntas siguen dando A2I como respuesta
  (`textract`, `rekognition`, pregunta `textract-005`) o citan Clarify y Model Monitor en las explicaciones de sus
  distractores (`artifact`, `cloudtrail`, `config`, `cost-explorer`, `inspector`, `lake-formation`, `macie`,
  `trusted-advisor`, `data-exchange`, `bedrock-agentcore`); revisarlas cuando el usuario lo decida.
- **SAP-C03, propuestas 1–4 (19/11/2026, pedido por el usuario), hechas:**
  (1) `scripts/revisar_preguntas.py` avisa cuando la respuesta correcta es claramente la opción más
  larga y cuando una difícil tiene un enunciado corto (menos de 350 caracteres), y con `--dominios`
  compara las difíciles de cada dominio con las que pide un simulacro completo. Se reescribieron 53
  difíciles de SAP-C03 (distractores igual de largos y concretos, enunciados con varias restricciones):
  la correcta pasa de ser la más larga en el 80 % al 32 % (39 % contando las nuevas). **Las no
  difíciles siguen con el mismo sesgo (80 %)**: pendiente de que el usuario decida si se revisan.
  (2) y (3) 51 difíciles nuevas: 5 por servicio de la cola 5.A (`eks`, `ec2`, `codedeploy`, `ecs`,
  `fargate`, `codepipeline`, `codebuild`, `codeartifact`), con su sección "A fondo", más 11 en
  `savings-plans`, `compute-optimizer`, `backup`, `elastic-disaster-recovery`, `cloudformation`,
  `systems-manager` y `config` para cubrir costes, resiliencia y operaciones. SAP-C03 tiene 107
  difíciles de respuesta única o múltiple: costes 14, resiliencia 17, operaciones 23, nativas 27 y
  seguridad 29; el simulacro completo de solo difíciles (75) se llena sin avisos (tarea 5.4).
  (4) Tres escenarios avanzados de Arquitecto solo de SAP-C03: `inspeccion-centralizada`,
  `perimetro-datos` y `activo-activo` (17 en total), comprobados en el navegador (ninguna flecha cruza
  un nodo). Glosario: VGW, MPI, ENA, EFA, RGPD, JDK, ARC, BTEQ, CKN, CAK, DHCP.
- **AIF-C01, conceptos en Tech Trainer (19/11/2026), enfoque confirmado por el usuario, sin empezar:** el usuario
  propone un menú nuevo "Conceptos" con un submenú "AIF-C01": una ficha que enlaza a las fichas teóricas
  de IA de Tech Trainer (`../tech-trainer/temas/`) y a su evaluación. Recomendación: la teoría y
  las preguntas viven solo en Tech Trainer (mismo formato de pregunta y mismo origen,
  `arquitechthor.github.io`); allí cada pregunta útil para AIF lleva además `"certificaciones":
  ["AIF-C01"]` y `"dominio"`, y el simulacro de este sitio las lee en solo lectura de
  `../tech-trainer/data/preguntas/<tema>.json` (lista de temas en un JSON de aquí). Así no se
  duplican preguntas y cuentan para el simulacro. **Paso (1) hecho el 20/11/2026:** Tech Trainer publica
  `prompt-engineering`, `rag`, `fine-tuning`, `tokens-context-window`, `hallucinations`, `model-selection` y
  los nodos nuevos `model-evaluation-metrics` y `responsible-ai`, con 83 preguntas etiquetadas
  `"certificaciones": ["AIF-C01"]` y `"dominio"` (mismos nombres de dominio que `data/certificaciones.json`),
  alineadas con la guía del examen v1.2 (29/10/2026).
- **Idiomas: inglés e italiano (16/11/2026, petición del usuario), solo planificado:** el español sigue
  siendo el idioma por defecto. Plan completo en [`PLAN-IDIOMAS.md`](PLAN-IDIOMAS.md): traducción de
  interfaz, catálogo, siglas, guías, preguntas y escenarios, y voces por idioma (lectura y audios de
  Kopi). Pendiente de que el usuario resuelva sus decisiones I1–I8.
- **Audios desde Kopi (11/11/2026, decisión del usuario):** los resúmenes en audio nuevos **no se suben
  al repo** (con 177 servicios se superaría el límite de GitHub). Son recursos públicos de un tema de
  Conocimiento de Kopi y se leen de su API pública al pulsar "▶ Escuchar" (`assets/audio-kopi.js`,
  enlace temporal de S3 que se renueva si caduca). El primero es **CodeArtifact** (luego **Bedrock** y **SageMaker AI**); S3 conserva su
  fichero local. Los demás audios del tema AWS de Kopi tratan la SAP-C02, ya retirada, y no se usan.
  Para añadir otro: subirlo a un tema de Conocimiento en Kopi Media Admin, copiar el id del recurso al
  `data-kopi` de la guía, poner `"audio": true` en `servicios.json` y ejecutar
  `python scripts/importar_aws.py` en Tech Trainer (allí sale como insignia 🎧). Aviso legal actualizado.
- **Mi telaraña de AWS (11/11/2026, decisión del usuario), publicada:** en Mi progreso (`progreso.html`,
  sección `#mi-telarana`) se dibujan todos los servicios con AWS en el centro, las categorías en el primer
  anillo y sus servicios en el segundo, en verde (finalizado ✓), ámbar (en curso) o gris (sin empezar).
  Una categoría se pone verde cuando están todos finalizados. Al pulsar una categoría se ve de cerca
  (`?cat=<categoria>`) y al pulsar un servicio se abre su guía. `assets/telarana.js` (`AwsTelarana`)
  está **copiado** de Tech Trainer (solo dibuja): un arreglo en el dibujo hay que llevarlo a los dos
  repos. El catálogo enlaza a ella. Parte del plan conjunto con Tech Trainer (su `docs/PLAN.md` 5.6): ahora
  Spider tiene como nodos `externo` los 177 servicios con estas mismas categorías y lee, sin modificarlo,
  `apuntes-aws.progreso` para marcarlos (aviso legal actualizado en las dos webs). **Si se publica un
  servicio nuevo o cambia una categoría**, hay que ejecutar `python scripts/importar_aws.py` en Tech
  Spider (su validador avisa de los que faltan). Pendiente de que el usuario lo pruebe en producción.
- **Cuenta Kopi (06/11/2026, decisión del usuario), activa desde el 07/11/2026** (bootstrap hecho y `CONFIG` relleno; falta la prueba real con login, ver la lista en el PLAN de Tech Trainer): el progreso
  (`apuntes-aws.progreso`) y los simulacros (`apuntes-aws.simulacros`) se pueden guardar también en la
  cuenta Kopi, igual que en Tech Trainer (su `docs/PLAN.md` 4.5.1 es la referencia; allí está la lista de
  pasos para terminarlo). `assets/cuenta.js` (copiado de Tech Trainer; solo cambia el bloque `SITIO`),
  `cuenta.html` + `assets/pagina-cuenta.js`, aviso en Mi progreso, aviso legal. Desactivado mientras
  `CONFIG.dominio` y `CONFIG.clientId` estén vacíos en `assets/cuenta.js`: se rellenan con lo que imprime
  `kopi-media-admin/documentation/scripts/bootstrap-study-progress.ps1`. Sesión compartida con Tech Trainer
  (`kopi.estudio.sesion`). Probado con `fetch` simulado (unión de progreso e intentos de simulacro,
  subida tras guardar); falta la prueba real.
- **Lectura en voz alta (04/11/2026, pedido por el usuario):** botón "🔊 Escuchar la guía" al final de la
  cabecera de cada guía (`assets/lectura.js`, copiado y adaptado de Tech Trainer). Web Speech API del
  navegador: gratis, sin librerías ni peticiones propias. Lee nombre, "En una frase" y el texto por bloques
  frase a frase con resaltado; se salta `<pre>`, el audio de NotebookLM, "Preguntas de práctica",
  "Fuentes" y `[data-sin-lectura]`. Barra fija (anterior/pausar/siguiente/parar, velocidad, voz en español
  con las no locales marcadas "(en línea)"; Google primero por decisión del usuario el 04/11/2026), preferencias en `apuntes-aws.lectura`. Pronunciación de siglas:
  diccionario `LEER` de `scripts/revisar_texto.py`, exportado como `leer` en `data/siglas.json`; las demás
  se deletrean. Pausa el audio de NotebookLM al empezar y se pausa si este arranca. Pendiente de que el
  usuario lo pruebe en producción.
- **Audio y "Números interesantes" (29/10/2026, pedido por el usuario):** S3 estrena las dos cosas.
  (1) Un resumen en audio generado con NotebookLM (`assets/audios/s3.m4a`, 13 MB, 26 min) en un
  `<audio preload="none">` antes de "Qué es"; los servicios con `"audio": true` llevan el chip 🎧 en el
  catálogo y se filtran con "🎧 Con audio" (`audio=1`, en el grupo "Destacados"). (2) Sección
  `id="numeros"` "Números interesantes" tras "Qué es": seis fichas (`.numeros` / `.numero-ficha`) con
  cifras contrastadas en la documentación actual.
- **Norma para los audios (29/10/2026):** antes de subir un audio, recomprimirlo a **AAC mono a 64 kbps**
  (unos 0,5 MB por minuto; el de S3 bajó de 51 a 13 MB sin pérdida apreciable en la voz):
  `ffmpeg -i entrada -vn -map_metadata -1 -ac 1 -ar 44100 -c:a aac -b:a 64k -movflags +faststart assets/audios/<id>.m4a`
  (ffmpeg instalado con `winget install Gyan.FFmpeg`). Motivos: GitHub avisa por encima de 50 MB por
  fichero y rechaza más de 100 MB, Pages tiene un límite flexible de 100 GB de transferencia al mes y 1 GB
  de sitio, y cada versión de un audio se queda para siempre en el historial (no reemplazar un audio sin
  necesidad). Pages no sirve ficheros de Git LFS. Si los audios llegan a cientos de MB en total, valorar
  alojarlos fuera (y reflejarlo en el aviso legal, que hoy dice que se sirven desde el propio sitio).
- **Guías nuevas SAP-C03 y DVA-C03 (28/10/2026, tarea 0.9):** pasan a `vigente` con sus dominios,
  examen y servicios, y **se quitan SAP-C02 y DVA-C02** del sitio aunque aún se puedan presentar
  (decisión del usuario). Las preguntas de SAP-C02 pasan a SAP-C03 reclasificadas en los cinco
  dominios nuevos (por palabras clave y revisión a mano) y las de DVA-C02 a DVA-C03 ("Implementación"
  → "Pruebas e implementación"). Las de servicios que salen del alcance de SAP o DVA se
  **reparten** (28/10/2026, a petición del usuario) entre las guías vigentes que incluyen su servicio y
  cuyo temario encaja con la pregunta: 83 preguntas, que suman 48 a SAA-C03, 63 a CLF-C02, 12 a AIF-C01 y 5 a
  DVA-C03 (una pregunta puede ir a varias, con `dominios`). Solo quedan sin certificación las 57 de los 11
  servicios que no están en ningún examen. La dificultad se revisará más adelante: según el usuario, que ha
  presentado SAA y SAP-C02, las preguntas reales son bastante más difíciles que las marcadas aquí como
  difíciles. **19 servicios nuevos en `pendiente`**
  (Prioridad 6 de la cola). Los servicios que ya no entran en ningún examen **siguen en el sitio**
  (IoT, App Runner, Kendra…), salvo los retirados o integrados en otro servicio, que **se quitan**:
  IoT 1-Click, IoT Events, IoT Things Graph, Proton, Pinpoint y Managed Blockchain (y con él la
  categoría Blockchain). Ver la decisión "Servicios fuera de los exámenes".
- **Fase 2 completa (03/10/2026):** publicados los **164 de 164** servicios, con 1044 preguntas (1066 desde el 08/10/2026; todos con al menos 5 desde el 06/10/2026). Los 12 que usa
  Kopi (IAM, Cognito, API Gateway, Lambda, DynamoDB, S3, CloudFront, Route 53, SES, Bedrock, ACM y
  CloudWatch) y, con ellos, los **17 comunes a las cinco certificaciones con guía** (se añadieron
  EC2, VPC, RDS, Aurora, ElastiCache, ECS, EKS, KMS, Secrets Manager, CloudTrail y OpenSearch
  Service, con 9 preguntas cada uno que cubren CLF, AIF, SAA, DVA y SAP). Los 12 de Kopi ya tienen
  preguntas de todas las guías en las que aparecen (completado el 03/10/2026; Bedrock solo aparece en
  AIF-C01). La tarea 0.9 sigue programada para el 27/10/2026.
- **Fase 4 (juego de memoria):** publicada el 2026-10-02 en `memoria.html` con los dos modos
  (categorías y funciones). **Fase 4 completa** desde el 2026-10-06 (tarea 4.11 cerrada con la
  revisión a mano de las frases que se confundían).
- **Fase 3 completa (06/10/2026)** salvo la 3.6 (más certificaciones), aplazada por decisión del
  usuario: simulacro por certificación (`simulacro.html`), progreso y repaso de falladas
  (`progreso.html`), `sitemap.xml` + `robots.txt` (en la raíz del dominio), enlace desde `kopi-web`
  y preguntas de ordenar y emparejar. Además, etiqueta ⚠ "Pregunta difícil" (`"dificil": true`).
- **Prioridad 6 completa (28/10/2026):** publicados los 19 servicios nuevos de SAP-C03 y DVA-C03; el catálogo
  tiene **177 servicios, todos publicados**.
- **Tarea 5.1 hecha (12/11/2026):** criterio de "pregunta difícil" en `CLAUDE.md` (sección "Hard
  questions"), la sección "A fondo" de la plantilla es la misma para servicios clave y Fase 5, y
  revisadas a mano las 265 preguntas de SAP-C03 sin marcar: 15 cumplen el criterio y pasan a
  `"dificil": true` (54 difíciles de 304). El resto tiene distractores descartables a simple vista o
  nivel de Associate; no se reescriben aquí, eso lo hace la cola de la Fase 5 con preguntas nuevas.
- **Cola práctica (12/11/2026, decisión del usuario):** el usuario también usa el sitio para aprender los
  servicios de AWS de su trabajo, así que en paralelo a la Fase 5 hay una cola de secciones "Comandos de
  ejemplo" (`id="comandos"`), en este orden: ~~`iam-identity-center`~~, ~~`sts`~~ (hechos el 12/11/2026),
  `ecr`, `secrets-manager`, `sqs`, `s3`, ~~`bedrock`~~ (hecho el 12/11/2026), `eks`. Antes ya estaba
  ~~`codeartifact`~~. Ejemplos siempre genéricos: nada del empleador en el repo, que es público.
- **Bedrock, servicio clave (12/11/2026, pedido por el usuario):** sección "A fondo" (cuotas y
  `max_tokens`, inferencia entre regiones y SCP, gobierno multicuenta con guardrails obligatorios, acceso
  privado, diseño de RAG y opciones de consumo) y 5 preguntas difíciles de SAP-C03, una por dominio.
- **Próximo paso (siguiente sesión):** seguir con el enfoque de AIF-C01 ya confirmado (ver "AIF-C01,
  conceptos en Tech Trainer" arriba): (1) ~~escribir en Tech Trainer los temas que faltaban~~ (hecho el
  20/11/2026) y ~~marcar las útiles de las fichas que ya estaban publicadas~~ (63, hecho el 20/11/2026: Tech
  Spider tiene 146 de AIF-C01, con 39 de "Fundamentos de IA generativa", que aquí solo tiene 5);
  (2) ~~aquí, `data/spider.json` y `simulacro.js` leyendo esas preguntas en solo lectura~~ (hecho el
  20/11/2026: el simulacro de AIF-C01 tiene 244 preguntas, 146 de Tech Trainer); (3) ~~el menú "Conceptos" › "AIF-C01"~~
  (hecho el 20/11/2026: `conceptos-aif-c01.html`, generada con `scripts/generar_conceptos.py`). **Plan de
  AIF-C01 con Tech Trainer completo.**
  Preguntar al usuario si se revisa el sesgo de longitud de las preguntas no difíciles de SAP-C03 (la
  correcta es la más larga en el 80 %). Después, la cola 5.B
  (ordenándola por lo que falte en cada dominio según `revisar_preguntas.py --dominios`) y la cola práctica con `ecr`. Resuelto el hueco de AIF-C01 en "Fundamentos de IA generativa": con
  las de Tech Trainer hay 44 (un simulacro completo pide 16).
  **Avisos con fecha que hay que pasar a pasado cuando llegue el día:** `support` (planes antiguos) el 01/01/2027. La nota "Examen disponible a partir del…"
  de SAP-C03 (17/11/2026) y DVA-C03 (01/12/2026) desaparece sola al llegar la fecha (`examenDesde`).
- **Juegos (11/10/2026):** el modo funciones sale del juego de memoria y pasa a ser el juego
  **Empareja** (`empareja.html`); menú desplegable "Juegos" (Memoria, Empareja, Clasificación) y
  **clasificación** local con el top 10 de tiempos por juego, tamaño y modo difícil
  (`clasificacion.html`). Ver la decisión "Juegos y clasificación".
- **Memoria, tabla de comparación (12/10/2026):** pedida por el usuario. Sobre el tablero (dentro
  del marcador pegado) una tabla 2×2: al voltear la primera carta se rellena la fila 1 (servicio y
  categoría) y con la segunda la fila 2; las categorías se pintan en verde si son pareja y en rojo
  si no. Sigue a la vista hasta la siguiente jugada. En modo difícil los nombres no aparecen hasta
  voltear la segunda carta.
- **Más juegos (12/10/2026):** cinco propuestas guardadas en la **Fase 6**. El usuario eligió hacer
  primero **¿Quién soy?** (6.A, tareas 6.1–6.4) y después **Arquitecto** (6.B, tareas 6.5–6.8). Las
  otras tres (Supervivencia, Clasificador, Siglas) quedan en cola.
- **Arquitecto publicado (13/10/2026):** el usuario lo pidió antes que ¿Quién soy?, **sin puntuación
  ni clasificación** y con un botón **?** en cada hueco que dice la categoría del servicio que falta.
  `arquitecto.html` + `assets/arquitecto.js` + `data/escenarios.json` (14 escenarios, validados con
  `scripts/revisar_escenarios.py`). Ver la decisión "Juego Arquitecto". 6.A (¿Quién soy?) sigue
  pendiente. Ese mismo día, a petición del usuario, **la solución en PDF de una hoja A4** (tarea 6.9):
  solo con la solución completa y solo en escenarios resueltos.
- **Servicios clave (08/10/2026):** pedidos por el usuario, que irá diciendo cuáles son mientras
  prueba la web. Hechos: `vpc`, `organizations`, `s3`, `lambda`, `iam` (el 16/10/2026) y `bedrock` (el 12/11/2026) (resaltado en catálogo y guía, filtro `clave=1`,
  sección "A fondo: temas avanzados" y 5 preguntas difíciles cada uno). Ver la decisión
  "Servicios clave" y `CLAUDE.md`.
- **Cómo se publica una guía:** flujo de `CLAUDE.md`; siglas con tooltip y enlaces con
  `python scripts/revisar_texto.py --escribir <id>` y `--publicado <id>`.
- **Última actualización:** 2026-11-20

---

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Stack | HTML/CSS/JS puro, sin framework ni build ni `package.json`, igual que `kopi-web`. |
| Estilo | Paleta y componentes de `kopi-web/styles.css` (`--cyan`, `--violet`, `--magenta`, `--gradient-brand`), **copiados** porque los repos son independientes. |
| Hosting | Solo GitHub Pages (`arquitechthor.github.io/aws-trainer/`). Sin dominio propio ni Route 53. |
| Nombre del repo | `aws-trainer` (antes `knowledgement-aws`). |
| Certificaciones | **CLF-C02** (Cloud Practitioner), **AIF-C01** (AI Practitioner), **SAA-C03** (Solutions Architect – Associate), **DVA-C03** (Developer – Associate) y **SAP-C03** (Solutions Architect – Professional). Verificado el 2026-09-25 (SAA, AIF), el 2026-09-26 (CLF) y el 2026-10-28 (SAP-C03, DVA-C03) con las guías oficiales. En `certificaciones.json` van ordenadas por nivel. |
| SAP-C03 y DVA-C03 | Decidido el 2026-10-28 (tarea 0.9). Al salir las guías nuevas, **SAP-C02 y DVA-C02 se quitan del sitio** aunque aún se puedan presentar (último día 16/11/2026 y 30/11/2026), a petición del usuario. SAP-C03 (examen desde el 17/11/2026): 75 preguntas (65 puntúan), 180 min, aprobado 720, cinco dominios. DVA-C03 (examen desde el 01/12/2026): 65 (50), 130 min, 720, cuatro dominios. `examenDesde` en `certificaciones.json` muestra "Examen disponible a partir del…" hasta esa fecha. **Alcance:** la lista de la guía; además, las funciones de un servicio padre de la lista (la guía de SAP-C03 dice que los incluye implícitamente: `s3-glacier`, `ec2-auto-scaling`, `auto-scaling`, `iam-identity-center`, `sts`) y servicios citados en las tareas (`artifact`, `bedrock-agentcore` en SAP; `fargate` en DVA). "AWS VPN" → Site-to-Site VPN + Client VPN; "Amazon Kinesis" → Kinesis Data Streams; "CloudWatch Logs" → `cloudwatch`. **Preguntas:** las de SAP-C02 pasan a SAP-C03 con dominio nuevo (señales en enunciado y respuestas, servicio y dominio antiguo, y revisión a mano siguiendo la tabla de recategorización de la guía); las de servicios fuera de alcance quedan con `certificaciones: []` y `dominio: ""`. Los servicios sin ninguna certificación siguen publicados con "Ninguna de las guías vigentes" en la cabecera. CLF-C02 sigue vigente sin nueva versión anunciada. |
| Idioma | Español. Los nombres de servicio van en inglés, como los usa AWS. Las categorías usan la **traducción oficial de AWS** (guías en `es_es`) **con su nombre en inglés** como referencia, por ejemplo "Computación (*Compute*)". |
| Servicios fuera de los exámenes | Decidido por el usuario el 2026-10-28: un servicio que ya no entra en ninguna guía **sigue en el sitio** (guía, preguntas sin certificación y juegos), **salvo que AWS lo haya retirado** (o tenga fecha de cierre anunciada) **o lo haya integrado en otro servicio**: entonces se borran su página, sus preguntas, su icono y su entrada en `servicios.json`, y se quitan los enlaces que apunten a él. Aplicado ese día a `iot-1-click`, `iot-events`, `iot-things-graph`, `proton` (retirados), `pinpoint` (cierra el 30/10/2026; sus canales siguen en End User Messaging) y `managed-blockchain` (cierra el 29/09/2027); la categoría Blockchain se queda sin servicios y se quita. Un servicio retirado que **sí** sigue en una guía vigente (p. ej. Elastic Transcoder en SAA-C03) se mantiene. |
| Categorías | 20 categorías (21 hasta el 2026-10-28, cuando se quitó Blockchain), la unión de las usadas en las guías ("Habilitación de clientes" (*Customer Enablement*) entró con CLF-C02, solo para AWS Support). "AWS Cost Management" (SAA) y "Cloud Financial Management" (SAP/AIF) se unifican como "Administración financiera en la nube". Cada servicio tiene una `categoria` principal (la más usada en las guías; si hay empate, la de SAP) y opcionalmente `categoriasAdicionales`. El filtro busca en ambas, así que "Sin servidor" (*Serverless*) muestra Lambda y Fargate aunque su categoría principal sea Computación. |
| Alias y fusiones | Las guías nombran el mismo servicio de formas distintas ("Amazon S3" / "Amazon Simple Storage Service (Amazon S3)"), así que se unifican en un id. Las funcionalidades que las guías listan aparte se fusionan en su servicio (`incluye`): Aurora Serverless → Aurora, CloudWatch Logs → CloudWatch, ECS Anywhere → ECS, EKS Anywhere/Distro → EKS, SageMaker JumpStart → SageMaker AI. "AWS VPN" (SAP) cubre Site-to-Site VPN y Client VPN. "Amazon Kinesis" (SAA) → Kinesis Data Streams. Amazon QuickSight aparece como Amazon Quick (nombre actual) con alias de búsqueda. |
| Licencia | **CC BY-SA 4.0** para todo el repo (sustituye a la GPL-3.0 inicial). |
| Derechos de autor | Nada de copiar documentación de AWS: se resume con palabras propias y se enlaza la fuente. Si algo debe ser literal (una definición, un límite), va entre comillas o en `<blockquote>` con cita y enlace a la fuente. |
| Iconos de AWS | Se usan los **AWS Architecture Icons oficiales** (paquete del 31/07/2025 en `data/asset-package/`) **junto al nombre de cada servicio y categoría** (tarjetas del catálogo, filtro de categoría y cabecera de las páginas de servicio; ampliado el 2026-09-26) y en el juego de memoria (Fase 4). Un servicio sin icono oficial muestra el de su categoría. AWS los permite para diagramas y materiales como presentaciones y pósteres, y sus *Trademark Guidelines* aceptan el uso limitado con fines educativos y sin ánimo de lucro; ni el catálogo ni un juego están citados de forma explícita: es una zona gris que se asume por ser un sitio personal, educativo y no comercial. Condiciones: iconos **sin modificar** (ni recolorear ni recortar), nada que sugiera patrocinio o afiliación con AWS, aviso de marcas en el pie y en el aviso legal, y quedan **fuera de la licencia CC BY-SA** (se indica en `README` y en el aviso legal). Si AWS lo pidiera, se retiran y se muestran solo los nombres. |
| Paquete de iconos en git | `data/asset-package/` (29 MB, con basura de macOS) está en `.gitignore`. Solo se versionan los SVG de 64 px de los servicios y categorías del catálogo, copiados a `assets/iconos/servicios/<id>.svg` y `assets/iconos/categorias/<id>.svg`. |
| Preguntas | Solo preguntas **originales** tipo examen. Nunca preguntas reales de examen, que están bajo NDA. |
| Enlaces a Kopi | "Sobre mí" → `https://arquitechthor.github.io/` (web personal aparte, repo `arquitechthor.github.io`) en el menú, como **primer enlace**, y en el pie; "Kopi" → `https://kopitools.link` solo en el pie. Desde el 2026-09-28 el menú sigue el patrón común de las tres webs (política "Mismo menú y pie en las tres webs" de `kopi-docs/politicas.md`): sin el botón "Ir a Kopi". `kopi-web` y la web personal enlazan a este sitio. |
| Flujo git | Directo a `main`, sin pull requests (igual que el resto de proyectos kopi). |
| Progreso del usuario | **Actualizado el 2026-11-06:** además, opcionalmente, en la cuenta Kopi (ver "Estado actual"). Sin cuenta, el progreso vive en `localStorage` (clave `apuntes-aws.progreso`, un objeto por servicio con las preguntas acertadas, el total y la fecha de finalización). Un servicio publicado pasa a **Finalizado** cuando se han acertado todas sus preguntas al menos una vez; si luego se añaden preguntas, vuelve a estar en curso. "Finalizado" no es un `estado` de `servicios.json`: se calcula en el navegador. |
| Filtro de certificaciones | Con varias marcadas, modo **Intersección** (todas, por defecto) o **Unión** (al menos una), en la URL como `modo=union`. Desde el 2026-10-08 el modo vale también para los chips de "Destacados" (servicios clave y usados en Kopi), a petición del usuario: se aplica dentro de cada grupo y entre grupos siempre se exigen los dos. Las certificaciones con `estado: "guia-pendiente"` (SAP-C03, DVA-C03) **no salen como filtro** hasta tener guía y servicios; solo se ven en su tarjeta, y un `cert=` suyo en la URL se ignora. |
| Campo `frase` ("En una frase") | Confirmado por el usuario el 2026-09-26. Cada servicio del catálogo (todos, no solo los que tienen icono) tiene un campo `frase` en `servicios.json`: una frase de 60–90 caracteres, en español, con palabras propias, **sin el nombre, la sigla ni el id del servicio** y que lo distinga de sus vecinos parecidos (SQS/SNS, EBS/EFS, Athena/Redshift). Se usa en **cuatro sitios**: (1) fila **"En una frase:"** en la cabecera de cada guía, al nivel de Categoría, Certificaciones y Documentación oficial, con tooltips en sus siglas; (2) la misma fila en la página "Próximamente"; (3) las **tarjetas del catálogo**, donde **sustituye al `resumen`** para que las 164 tarjetas tengan texto; (4) las cartas de función del juego de memoria (modo funciones). El `resumen` se conserva solo para la meta description y Open Graph (ahí sí conviene nombrar el servicio). En las cartas del juego, mejor pocas siglas (no hay tooltip cómodo). Una comprobación automática rechaza frases que contengan el nombre, la sigla o el id del servicio. |
| Simulacro (Fase 3) | Decidido el 2026-10-06. Preguntas de los servicios publicados de la certificación que llevan esa certificación, **repartidas por dominio según su peso** (cuota por mayor resto; si un dominio no llega, se completa con otros y se avisa). Tres duraciones: completo (puntuables + sin puntuar, p. ej. 75 en 180 min en SAP-C02), medio y rápido (10 preguntas), con el tiempo en proporción al examen real. Una pregunta cada vez, marcar para revisar, corrección solo al final y resultado en % por dominio; la nota de corte se muestra solo como referencia orientativa (puntuación mínima / 10 %), porque AWS usa una escala de 100 a 1000 sin equivalencia pública. Encima de la configuración, una ficha de la certificación elegida (descripción, formato del examen oficial, fecha de retirada y dominios con su peso y nombre en inglés, con enlace a la guía); la introducción aclara que las preguntas son originales, no del examen real. Las respuestas cuentan para el progreso igual que en las guías. Historial de los 20 últimos en `localStorage` (`apuntes-aws.simulacros`). |
| Repaso y falladas (3.2) | Una pregunta está "fallada" si su **último** intento fue incorrecto (`fallos` en `apuntes-aws.progreso`); sale del repaso al acertarla. El repaso (`simulacro.html?repaso=1[&cert=]`) no tiene tiempo límite. `progreso.html` resume todo y permite borrarlo; lleva `noindex` porque solo muestra datos locales. |
| Preguntas difíciles | Pedido por el usuario el 2026-10-06: `"dificil": true` en el JSON muestra la etiqueta ⚠ "Pregunta difícil" (ámbar) en guías y simulacros, y el simulacro puede limitarse a ellas. Criterio en la Fase 5. |
| Servicios clave | Pedido por el usuario el 2026-10-08; él decide cuáles son (primeros: Amazon VPC y AWS Organizations; después, Amazon S3 y AWS Lambda; el 16/10/2026, AWS IAM). `"clave": true` en `servicios.json`. (1) **Resaltado**: borde con el degradado de la marca y chip "★ Servicio clave" en su tarjeta del catálogo, y aviso "★ Servicio clave" en la cabecera de su guía (lo escribe `revisar_texto.py`). (2) **Filtro** "★ Servicios clave" en el grupo "Destacados" del catálogo (antes "En la práctica", junto a "Usados en Kopi"), `clave=1` en la URL. (3) **Guía más larga y profunda**: sección `id="a-fondo"` "A fondo: temas avanzados" antes de "Modelo de precios" (la misma sección que prevé la Fase 5). (4) **Al menos 2 preguntas difíciles** (`"dificil": true`). `revisar_texto.py` avisa si faltan (3) o (4). |
| Juego Arquitecto | Pedido por el usuario el 2026-10-13 (Fase 6.B), **sin puntos ni clasificación**. Cada escenario de `data/escenarios.json` tiene `id`, `titulo`, `nivel` (básico, intermedio, avanzado), `certificaciones`, `kopi` (opcional), `enunciado`, `requisitos`, `nodos` (`col`/`fila` en la rejilla; fijos con `texto` y/o `servicio`, o `hueco` con `validos`, `explicacion` y `noVale` {servicio: por qué no}), `flechas` (`de`, `a`, `texto` opcional y corto) y `distractores` / `distractoresDificil`. Fichas: el primer válido de cada hueco más las de distracción (el modo difícil añade `distractoresDificil`); una ficha de distracción nunca es válida en ningún hueco. Interacción: arrastrar con ratón, o tocar hueco y ficha en cualquier orden (táctil y teclado); dos huecos seguidos intercambian sus fichas. El botón **?** de cada hueco muestra la categoría (o categorías) de sus servicios válidos. "Comprobar" marca cada hueco y explica el acierto, o por qué la ficha puesta no vale (`noVale` o, si no hay, la `frase` del servicio), sin revelar la respuesta hasta "Ver la solución". Diagrama: rejilla con flechas en SVG (escritorio) y lista de pasos con sus conexiones escritas (≤ 760 px). En `localStorage` (`apuntes-aws.arquitecto`): última configuración y escenarios resueltos (✓ en el selector). `scripts/revisar_escenarios.py` valida el fichero. **PDF de la solución** (pedido el 13/10/2026): botón "Descargar la solución (PDF A4)" **solo con la solución completa y solo en escenarios resueltos** (al acertarlo todo, en el resultado; y en la cabecera de un escenario ya resuelto en ese navegador; "Ver la solución" no lo desbloquea). Una hoja A4 apaisada generada en el navegador con **jsPDF** (copia local en `assets/vendor/`, MIT, sin peticiones a terceros) en `assets/arquitecto-pdf.js`: cabecera con el logo, el caso y los requisitos, el diagrama resuelto con los iconos oficiales sin modificar, la explicación de cada hueco (con "También vale") y pie con enlace, licencia y aviso de marcas. Si no cabe, la letra baja hasta el 80 %; para garantizar una sola hoja, `revisar_escenarios.py` impone topes (rejilla 5 × 4, 8 huecos, 7 requisitos, título 60, caso 900, explicación 320, explicaciones con "También vale" 1400, texto de nodo 60/40, flecha 15 caracteres), comprobados con escenarios de prueba en el límite. |
| Juegos y clasificación | Pedido por el usuario el 2026-10-11. (1) El juego de memoria se queda **solo con el modo categorías**; el modo funciones pasa a ser un juego aparte, **Empareja** (`empareja.html`): servicios (icono y nombre; en modo difícil solo icono) a la izquierda y sus frases a la derecha, **todo a la vista**; se elige uno de cada lado. Cuenta el **tiempo** y el **porcentaje de acierto** (parejas / intentos). Para que nadie lea el tablero con el reloj parado, las columnas aparecen al pulsar "Empezar", que arranca el tiempo. Al fallar no se dice de quién era la frase (lo resolvería); se revela en "Tus fallos" al final. (2) Menú desplegable **"Juegos"** con Memoria, Empareja y Clasificación en todas las páginas. (3) **Clasificación** (`clasificacion.html`, noindex): top 10 por tiempo, **una tabla interna por juego, tamaño de tablero y modo difícil**, pero al usuario se le muestran solo dos (Memoria y Empareja) según un desplegable de tamaño y una casilla de modo difícil. Como el desplegable es común, los dos juegos comparten **7 niveles**: Memoria 6×6, 6×8, 8×8, 8×10, 10×10, 10×12, 12×12 ↔ Empareja 6, 8, 10, 12, 16, 20, 24 parejas. Si un tiempo entra en el top 10 se pide el nombre (se recuerda el último); se guardan nombre, fecha, tiempo (en ms, se muestra con décimas) y, en Empareja, el acierto. Los filtros de certificación y categoría no separan tablas; los tableros reducidos (filtros con pocos servicios) no entran. Todo en `localStorage` (`apuntes-aws.clasificacion`); las antiguas "mejores marcas" por movimientos del juego de memoria se descartan. |
| `robots.txt` | Los buscadores solo leen `/robots.txt` en la raíz del dominio, así que vive en el repo `arquitechthor.github.io` y anuncia el `sitemap.xml` de los dos sitios. Este repo solo genera su `sitemap.xml` (`scripts/generar_sitemap.py`). |
| Servicios pendientes | Sin archivos vacíos: un servicio con `estado: "pendiente"` enlaza a la página genérica `servicio.html?id=<id>` ("Próximamente disponible"). Al publicarlo se crea `servicios/<id>.html`. |

---

## Arquitectura prevista

```
aws-trainer/
├── index.html                # portada: buscador + filtros + tarjetas de servicios
├── servicio.html             # "Próximamente disponible" genérica (?id=<id>)
├── memoria.html              # juego de memoria por categorías (Fase 4)
├── empareja.html             # juego Empareja: servicio ↔ función, a la vista
├── arquitecto.html           # juego Arquitecto: completa el diagrama (Fase 6.B)
├── clasificacion.html        # top 10 de tiempos de los juegos (noindex)
├── simulacro.html            # simulacro por certificación y repaso de falladas (Fase 3)
├── progreso.html             # mi progreso: resumen, falladas, simulacros (Fase 3, noindex)
├── sitemap.xml               # generado con scripts/generar_sitemap.py
├── servicios/<id>.html       # una página por servicio publicado
├── data/
│   ├── servicios.json        # catálogo: única fuente de verdad
│   ├── categorias.json       # id, nombre en español y nombre en inglés
│   ├── certificaciones.json  # código, nombre, nivel, enlace a la guía oficial
│   ├── preguntas/<id>.json   # preguntas de práctica por servicio
│   ├── escenarios.json       # escenarios del juego Arquitecto
│   └── fuentes/<código>.txt  # listas originales de servicios en alcance de cada guía
├── assets/
│   ├── catalogo.js           # filtros, tarjetas y estado de filtros en la URL
│   ├── servicio.js           # página genérica "Próximamente"
│   ├── preguntas.js          # componente común: pinta, corrige y registra los 4 tipos de pregunta
│   ├── quiz.js               # preguntas de cada guía (usa preguntas.js)
│   ├── simulacro.js          # simulacro y repaso (usa preguntas.js)
│   ├── progreso.js           # página "Mi progreso"
│   ├── memoria.js            # juego de memoria (Fase 4)
│   ├── empareja.js           # juego Empareja
│   ├── arquitecto.js         # juego Arquitecto
│   ├── arquitecto-pdf.js     # PDF A4 de la solución de un escenario (usa vendor/jspdf)
│   ├── vendor/jspdf.umd.min.js  # jsPDF 2.5.2 (MIT), copia local
│   ├── juegos.js             # niveles y clasificación comunes a los juegos
│   ├── clasificacion.js      # página de clasificación
│   ├── iconos/servicios/<id>.svg   # iconos oficiales de AWS (servicios)
│   ├── iconos/categorias/<id>.svg  # iconos oficiales de AWS (categorías)
│   └── nav.js                # menú móvil
├── plantillas/servicio.html  # plantilla base para cada servicio
├── styles.css
├── .mcp.json                 # MCP de AWS (aws-knowledge) para la Fase 2
├── CLAUDE.md                 # reglas del proyecto y flujo "rellenar un servicio"
├── PLAN.md                   # este fichero
├── LICENSE                   # CC BY-SA 4.0
└── README.md
```

### Modelo de datos

`data/servicios.json` tiene una entrada por servicio:

```json
{
  "id": "ecs",
  "nombre": "Amazon ECS",
  "nombreCompleto": "Amazon Elastic Container Service (Amazon ECS)",
  "categoria": "contenedores",
  "icono": true,
  "certificaciones": ["SAA-C03", "SAP-C02", "AIF-C01"],
  "incluye": ["Amazon ECS Anywhere"],
  "estado": "pendiente",
  "resumen": ""
}
```

`nombreCompleto`, `categoriasAdicionales`, `incluye` y `alias` son opcionales.
`documentacion` es la URL de la documentación oficial principal del servicio (comprobada con una
petición HTTP 200 el 2026-09-26); solo falta en servicios retirados sin documentación publicada
(`elastic-transcoder`, `iot-events`), que enlazan a la búsqueda de docs.aws.amazon.com. `clave: true` marca los servicios clave (decisión "Servicios clave"). `kopi: true` marca los
servicios que usa Kopi (su guía incluye "Así lo uso en Kopi") y alimenta el filtro "Usados en
Kopi" (`kopi=1` en la URL). `audio: true` indica que existe `assets/audios/<id>.m4a`: la guía lo
muestra antes de "Qué es", la tarjeta lleva el chip 🎧 y alimenta el filtro "🎧 Con audio" del grupo
"Destacados" (`audio=1` en la URL). `icono: true`
indica que existe `assets/iconos/servicios/<id>.svg`; si falta, se usa el icono de la categoría.
Todas las categorías tienen icono en `assets/iconos/categorias/<id>.svg`. `resumen` se
redacta al publicar el servicio en la Fase 2. `data/fuentes/<código>.txt` guarda la lista
original de cada guía, con su URL y fecha de extracción, para poder comparar cuando cambie.

`data/categorias.json`:

```json
{ "id": "computacion", "nombre": "Computación", "nombreEn": "Compute" }
```

`data/preguntas/<id>.json` contiene una lista de preguntas:

```json
{
  "id": "ec2-001",
  "tipo": "unica",
  "certificaciones": ["SAA-C03"],
  "dominio": "Diseñar arquitecturas resilientes",
  "enunciado": "…",
  "opciones": ["…", "…", "…", "…"],
  "correctas": [2],
  "explicacion": "Por qué la opción correcta lo es y por qué las demás no.",
  "fuentes": ["https://docs.aws.amazon.com/…"]
}
```

`tipo` puede ser:
- `"unica"`: una respuesta; `"multiple"`: elegir 2 o más, como en el examen (`correctas` con
  todas).
- `"ordenar"` (*ordering*, lo usa AIF-C01): `opciones` son los pasos en cualquier orden (nunca
  ya ordenados) y `correctas` sus índices en el orden correcto. Se ordenan con botones ↑ ↓.
- `"emparejar"` (*matching*): `opciones` son los elementos, `destinos` las descripciones (puede
  sobrar alguna) y `correctas[i]` el índice del destino de `opciones[i]`.

Campos opcionales: `"dificil": true` (etiqueta ⚠ "Pregunta difícil") y `"dominios":
{"SAP-C03": "…"}` cuando una pregunta de varias certificaciones necesita otro dominio en alguna
de ellas (el simulacro puntúa por el dominio de la certificación elegida). Ejemplos de los dos
tipos nuevos: `sagemaker-ai-009` y `bedrock-007`.

`data/certificaciones.json` incluye, por certificación: código, nombre, `descripcion` (qué evalúa,
con palabras propias; la muestra la ficha del simulacro), nivel, estado
(`vigente`, `retirandose`, `guia-pendiente`), fechas, enlace a la guía, formato del examen y
dominios con su nombre en español/inglés y su peso (%).

### Estructura fija de cada página de servicio

1. **Cabecera:** nombre del servicio, **categoría (en español + inglés)** y chips con las
   certificaciones en las que entra, cada uno enlazado a la portada ya filtrada.
2. **Qué es:** 2–3 frases.
3. **Conceptos clave:** componentes, tipos, límites relevantes.
   - **Comandos de ejemplo** (opcional, desde el 12/11/2026, pedido por el usuario): comandos de la
     CLI o configuración en bloques `<pre><code>`, con nombres inventados. Primera guía: CodeArtifact.
4. **Casos de uso típicos** y **cuándo NO usarlo**.
5. **Comparativa con servicios parecidos**, por ejemplo EC2 vs Lambda vs Fargate.
6. **Modelo de precios:** cómo se cobra, sin cifras.
7. **Seguridad y alta disponibilidad.**
8. **Trampas de examen:** palabras clave del enunciado que apuntan a este servicio.
9. **Así lo uso en Kopi** (opcional, solo si Kopi usa el servicio): uso real y lección
   práctica, sin identificadores sensibles (cuenta, buckets, ARN).
10. **Preguntas de práctica**, cargadas desde `data/preguntas/<id>.json`.
11. **Fuentes:** enlaces a la documentación oficial y citas de lo que sea literal.
12. **Pie de página** con navegación: Kopi, Sobre mí, licencia CC BY-SA 4.0.

### Filtros de la portada

- Texto libre (nombre del servicio).
- Categoría (chips o desplegable, con el nombre en español y el inglés como referencia; busca en `categoria` y `categoriasAdicionales`).
- Certificación (chips de selección múltiple).
- Estado: todos o solo publicados.
- El estado de los filtros se refleja en la URL (`?cert=SAA-C03&cat=computacion&q=ec2`), para
  poder compartir y enlazar vistas filtradas.

### Consideraciones técnicas

- GitHub Pages sirve el sitio bajo `/aws-trainer/`, así que **todas las rutas deben ser
  relativas** (`data/servicios.json`, nunca `/data/...`).
- Los `fetch` de JSON no funcionan con `file://`. Para verlo en local:
  `npx serve .` o `python -m http.server`.
- Se añade un fichero `.nojekyll` para que GitHub Pages sirva los archivos tal cual.

---

## Fase 0: definir el alcance

Objetivo: tener el catálogo completo de servicios y categorías de las 3 certificaciones.

- [x] **0.1** Renombrar el repo en GitHub: `knowledgement-aws` → `aws-trainer`
      (Settings → General → Repository name). Después, actualizar el remoto local y renombrar la carpeta.
      *Hecho: remoto `https://github.com/arquitechthor/aws-trainer.git`, carpeta `kopi/aws-trainer/`.*
- [x] **0.2** Configurar el MCP de AWS en el proyecto (`.mcp.json`):
      `claude mcp add --transport http --scope project aws-knowledge https://knowledge-mcp.global.api.aws`
      *Hecho: `.mcp.json` creado y endpoint probado (responde a `tools/list`). Claude Code lo carga
      al arrancar una sesión en esta carpeta y pide aprobarlo la primera vez.*
- [x] **0.3** Verificar los códigos vigentes de las 3 certificaciones (SAA-C03, SAP-C02,
      AIF-C01) y localizar la guía de examen oficial de cada una.
      *Hecho: SAA-C03 y AIF-C01 vigentes, sin nueva versión anunciada. SAP-C02 se retira el
      17/11/2026 y SAP-C03 abre el 27/10/2026 (ver decisiones). Enlaces en `certificaciones.json`.*
- [x] **0.4** Extraer de cada guía los dominios y sus pesos (%), que se usarán para etiquetar las preguntas.
      *Hecho: en `certificaciones.json`, junto con el formato del examen.*
- [x] **0.5** Extraer de cada guía el apéndice de servicios en alcance (*in-scope services*)
      por categoría.
      *Hecho: `data/fuentes/SAA-C03.txt` (16 categorías), `SAP-C02.txt` (19) y `AIF-C01.txt` (11).*
- [x] **0.6** Unificar las categorías de las 3 guías en `categorias.json`, con nombre en
      español + inglés. Decidir qué hacer con los servicios que aparecen en categorías distintas
      según la guía (propuesta: una categoría principal por servicio).
      *Hecho: 20 categorías; principal + adicionales (ver decisiones).*
- [x] **0.7** Construir `servicios.json` completo, todo en `pendiente`, con la lista de
      certificaciones de cada servicio.
      *Hecho: 155 servicios únicos tras unificar alias.*
- [x] **0.8** Definir el orden de prioridad para la Fase 2 (propuesta: primero los servicios
      que comparten SAA y SAP, luego los de AIF) y volcarlo en la cola de la Fase 2 de este fichero.
      *Hecho: núcleo primero y después por número de guías. Lo exclusivo de SAP va antes que lo
      de AIF por la fecha límite de SAP-C02.*
- [x] **0.9** **A partir del 27/10/2026:** descargar las guías SAP-C03 y DVA-C03, guardar sus listas en
      `data/fuentes/SAP-C03.txt` y `DVA-C03.txt`, añadir `SAP-C03`/`DVA-C03` a los servicios que
      corresponda (y crear los nuevos), completar sus dominios y examen en `certificaciones.json`,
      cambiar su `estado` a `"vigente"` y añadir a la cola los servicios nuevos.
      *Hecho el 2026-10-28, quitando además SAP-C02 y DVA-C02 (decisión "SAP-C03 y DVA-C03").*
- [x] **0.10** Añadir CLF-C02 y DVA-C02 (y DVA-C03 como pendiente de guía).
      *Hecho el 2026-09-26: `data/fuentes/CLF-C02.txt` (111 servicios, 19 categorías) y
      `DVA-C02.txt` (47, 10), dominios y examen en `certificaciones.json`, 9 servicios nuevos (164
      en total) y la categoría "Habilitación de clientes". Nombres genéricos de las guías: "Amazon
      Kinesis" → Kinesis Data Streams + Data Firehose (como en SAA), "AWS VPN" → Site-to-Site VPN +
      Client VPN, "Amazon Q Developer" → Amazon Q. Los chips de certificación y la meta
      description de las páginas ya publicadas se regeneraron desde `servicios.json`.*

## Fase 1: esqueleto publicado

Objetivo: el sitio navegable en GitHub Pages, con todos los servicios en "Próximamente".

- [x] **1.1** Sustituir `LICENSE` por el texto de CC BY-SA 4.0 y actualizar `README.md`.
- [x] **1.2** `styles.css`: copiar variables y componentes base de `kopi-web` y añadir los
      estilos de filtros, chips, tarjetas de servicio y quiz.
- [x] **1.3** Navegación y pie comunes: enlaces a Kopi (`https://kopitools.link`), Sobre mí
      (`https://kopitools.link/#sobre-mi`, luego `https://arquitechthor.github.io/` — ver 3.5), licencia y repo. Incluir `nav.js` con el menú móvil.
- [x] **1.4** `index.html` + `catalogo.js`: hero breve, filtros, contador de resultados y
      tarjetas (nombre, categoría es/en, certificaciones, badge de estado).
- [x] **1.5** `servicio.html` + `servicio.js`: página genérica "Próximamente disponible" que
      lee `?id=`, muestra el nombre, la categoría y las certificaciones del servicio y enlaza de vuelta al catálogo.
- [x] **1.6** `plantillas/servicio.html` con la estructura fija de 11 secciones y `quiz.js`
      (preguntas de opción única y múltiple, corrección, explicación, fuentes).
- [x] **1.7** Favicon y metadatos (`<title>`, `description`, Open Graph) en español.
- [x] **1.8** `CLAUDE.md` del repo: reglas del proyecto y el flujo paso a paso de "rellenar un servicio".
- [x] **1.9** Añadir el proyecto a la tabla de `kopi/CLAUDE.md` (workspace).
- [x] **1.10** Añadir `.nojekyll` y comprobar que el sitio carga y los filtros funcionan en producción.
- [x] **1.11** Mostrar en la tarjeta de cada certificación su estado: "Se retira el 17/11/2026"
      en SAP-C02 y "Guía disponible a partir del 27/10/2026" en SAP-C03.
- [x] **1.12** Guardas legales: `aviso-legal.html` (naturaleza personal, educativa y no
      comercial; sin afiliación con AWS; marcas e iconos; preguntas originales y NDA de los
      exámenes; sin garantía de exactitud ni de aprobar; limitación de responsabilidad, incluidos
      cargos en cuentas de AWS; licencia y exclusiones; solicitudes de retirada; enlaces externos;
      privacidad: sin cookies ni analítica, `localStorage` solo local, registros de GitHub Pages;
      cambios; contacto por GitHub Issues). Pie legal resumido en todas las páginas y aviso en el
      `README.md`. *No es asesoramiento jurídico: si el sitio creciera o se monetizara, conviene
      revisarlo con un profesional.*

GitHub Pages quedó activado a mano (Settings → Pages → Deploy from a branch → `main` / root).
Cada push a `main` redespliega el sitio.

## Fase 2: rellenar servicios (iterativa)

Objetivo: publicar servicios uno a uno. Flujo por servicio:

1. Consultar la documentación con el MCP `aws-knowledge` (`search_documentation`, `read_documentation`).
   Comprobar también si el servicio está **discontinuado o cerrado a nuevos clientes**: la guía
   SAP-C02 incluye algunos antiguos (por ejemplo IoT Things Graph, IoT 1-Click, Elastic Transcoder
   o Proton). Si lo está, se indica con un aviso en la página y se explica qué lo sustituye.
2. Copiar `plantillas/servicio.html` a `servicios/<id>.html` y redactar las secciones con
   palabras propias, citando lo literal.
3. Crear `data/preguntas/<id>.json` con 5–15 preguntas originales etiquetadas por certificación y dominio.
4. Cambiar `estado` a `"publicado"` en `servicios.json`.
5. Revisar en local (`npx serve .`), hacer commit y push a `main` y marcar el servicio aquí.

### Cola de servicios

Se rellenará en la tarea 0.8. El estado real de cada servicio vive en `servicios.json`;
esta lista es solo el orden de trabajo.

#### Prioridad 0: núcleo (base para todo lo demás, en este orden) (20)

- [x] `iam` AWS IAM — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `organizations` AWS Organizations — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `vpc` Amazon VPC — Redes y entrega de contenido (SAA-C03, SAP-C02, AIF-C01)
- [x] `ec2` Amazon EC2 — Computación (SAA-C03, SAP-C02, AIF-C01)
- [x] `ebs` Amazon EBS — Almacenamiento (SAA-C03, SAP-C02)
- [x] `elb` Elastic Load Balancing (ELB) — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `ec2-auto-scaling` Amazon EC2 Auto Scaling — Computación (SAA-C03, SAP-C02)
- [x] `s3` Amazon S3 — Almacenamiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `efs` Amazon EFS — Almacenamiento (SAA-C03, SAP-C02)
- [x] `rds` Amazon RDS — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `aurora` Amazon Aurora — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `dynamodb` Amazon DynamoDB — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `lambda` AWS Lambda — Computación (SAA-C03, SAP-C02, AIF-C01)
- [x] `route-53` Amazon Route 53 — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `cloudfront` Amazon CloudFront — Redes y entrega de contenido (SAA-C03, SAP-C02, AIF-C01)
- [x] `sqs` Amazon SQS — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `sns` Amazon SNS — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `kms` AWS KMS — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `cloudwatch` Amazon CloudWatch — Administración y gobernanza (SAA-C03, SAP-C02, AIF-C01)
- [x] `cloudtrail` AWS CloudTrail — Administración y gobernanza (SAA-C03, SAP-C02, AIF-C01)

#### Prioridad 1: resto de servicios en las tres guías (SAA + SAP + AIF) (30)

- [x] `budgets` AWS Budgets — Administración financiera en la nube (SAA-C03, SAP-C02, AIF-C01)
- [x] `cost-explorer` AWS Cost Explorer — Administración financiera en la nube (SAA-C03, SAP-C02, AIF-C01)
- [x] `config` AWS Config — Administración y gobernanza (SAA-C03, SAP-C02, AIF-C01)
- [x] `trusted-advisor` AWS Trusted Advisor — Administración y gobernanza (SAA-C03, SAP-C02, AIF-C01)
- [x] `well-architected-tool` AWS Well-Architected Tool — Administración y gobernanza (SAA-C03, SAP-C02, AIF-C01)
- [x] `s3-glacier` Amazon S3 Glacier — Almacenamiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `data-exchange` AWS Data Exchange — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `emr` Amazon EMR — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `glue` AWS Glue — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `lake-formation` AWS Lake Formation — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `opensearch-service` Amazon OpenSearch Service — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `quick` Amazon Quick — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `redshift` Amazon Redshift — Análisis (SAA-C03, SAP-C02, AIF-C01)
- [x] `documentdb` Amazon DocumentDB — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `elasticache` Amazon ElastiCache — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `neptune` Amazon Neptune — Base de datos (SAA-C03, SAP-C02, AIF-C01)
- [x] `ecs` Amazon ECS — Contenedores (SAA-C03, SAP-C02, AIF-C01)
- [x] `eks` Amazon EKS — Contenedores (SAA-C03, SAP-C02, AIF-C01)
- [x] `comprehend` Amazon Comprehend — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `lex` Amazon Lex — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `polly` Amazon Polly — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `rekognition` Amazon Rekognition — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `sagemaker-ai` Amazon SageMaker AI — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `textract` Amazon Textract — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `transcribe` Amazon Transcribe — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `translate` Amazon Translate — Machine learning (SAA-C03, SAP-C02, AIF-C01)
- [x] `artifact` AWS Artifact — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `inspector` Amazon Inspector — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `macie` Amazon Macie — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)
- [x] `secrets-manager` AWS Secrets Manager — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02, AIF-C01)

#### Prioridad 2: SAA-C03 + SAP-C02 (64)

- [x] `cost-and-usage-report` AWS Cost and Usage Report — Administración financiera en la nube (SAA-C03, SAP-C02)
- [x] `savings-plans` Savings Plans — Administración financiera en la nube (SAA-C03, SAP-C02)
- [x] `cli` AWS CLI — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `cloudformation` AWS CloudFormation — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `compute-optimizer` AWS Compute Optimizer — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `control-tower` AWS Control Tower — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `health-dashboard` AWS Health Dashboard — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `license-manager` AWS License Manager — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `managed-grafana` Amazon Managed Grafana — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `managed-service-for-prometheus` Amazon Managed Service for Prometheus — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `management-console` AWS Management Console — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `service-catalog` AWS Service Catalog — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `systems-manager` AWS Systems Manager — Administración y gobernanza (SAA-C03, SAP-C02)
- [x] `backup` AWS Backup — Almacenamiento (SAA-C03, SAP-C02)
- [x] `fsx` Amazon FSx — Almacenamiento (SAA-C03, SAP-C02)
- [x] `storage-gateway` AWS Storage Gateway — Almacenamiento (SAA-C03, SAP-C02)
- [x] `athena` Amazon Athena — Análisis (SAA-C03, SAP-C02)
- [x] `data-firehose` Amazon Data Firehose — Análisis (SAA-C03, SAP-C02)
- [x] `kinesis-data-streams` Amazon Kinesis Data Streams — Análisis (SAA-C03, SAP-C02)
- [x] `msk` Amazon MSK — Análisis (SAA-C03, SAP-C02)
- [x] `keyspaces` Amazon Keyspaces — Base de datos (SAA-C03, SAP-C02)
- [x] `auto-scaling` AWS Auto Scaling — Computación (SAA-C03, SAP-C02)
- [x] `batch` AWS Batch — Computación (SAA-C03, SAP-C02)
- [x] `elastic-beanstalk` AWS Elastic Beanstalk — Computación (SAA-C03, SAP-C02)
- [x] `fargate` AWS Fargate — Computación (SAA-C03, SAP-C02)
- [x] `outposts` AWS Outposts — Computación (SAA-C03, SAP-C02)
- [x] `serverless-application-repository` AWS Serverless Application Repository — Computación (SAA-C03)
- [x] `vmware-cloud-on-aws` VMware Cloud on AWS — Computación (SAA-C03)
- [x] `wavelength` AWS Wavelength — Computación (SAA-C03, SAP-C02)
- [x] `ecr` Amazon ECR — Contenedores (SAA-C03, SAP-C02)
- [x] `api-gateway` Amazon API Gateway — Frontend web y móvil (SAA-C03, SAP-C02)
- [x] `amplify` AWS Amplify — Frontend web y móvil (SAA-C03, SAP-C02)
- [x] `device-farm` AWS Device Farm — Frontend web y móvil (SAA-C03, SAP-C02)
- [x] `x-ray` AWS X-Ray — Herramientas para desarrolladores (SAA-C03, SAP-C02)
- [x] `appflow` Amazon AppFlow — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `eventbridge` Amazon EventBridge — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `mq` Amazon MQ — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `step-functions` AWS Step Functions — Integración de aplicaciones (SAA-C03, SAP-C02)
- [x] `application-migration-service` AWS Application Migration Service — Migración y transferencia (SAA-C03, SAP-C02)
- [x] `dms` AWS DMS — Migración y transferencia (SAA-C03, SAP-C02)
- [x] `datasync` AWS DataSync — Migración y transferencia (SAA-C03, SAP-C02)
- [x] `snow-family` AWS Snow Family — Migración y transferencia (SAA-C03, SAP-C02)
- [x] `transfer-family` AWS Transfer Family — Migración y transferencia (SAA-C03, SAP-C02)
- [x] `client-vpn` AWS Client VPN — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `direct-connect` AWS Direct Connect — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `global-accelerator` AWS Global Accelerator — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `privatelink` AWS PrivateLink — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `site-to-site-vpn` AWS Site-to-Site VPN — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `transit-gateway` AWS Transit Gateway — Redes y entrega de contenido (SAA-C03, SAP-C02)
- [x] `acm` AWS Certificate Manager (ACM) — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `cloudhsm` AWS CloudHSM — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `cognito` Amazon Cognito — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `detective` Amazon Detective — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `directory-service` AWS Directory Service — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `firewall-manager` AWS Firewall Manager — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `guardduty` Amazon GuardDuty — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `iam-identity-center` AWS IAM Identity Center — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `network-firewall` AWS Network Firewall — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `ram` AWS RAM — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `security-hub` AWS Security Hub — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `shield` AWS Shield — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `waf` AWS WAF — Seguridad, identidad y cumplimiento (SAA-C03, SAP-C02)
- [x] `elastic-transcoder` Amazon Elastic Transcoder — Servicios multimedia (SAA-C03, SAP-C02)
- [x] `kinesis-video-streams` Amazon Kinesis Video Streams — Servicios multimedia (SAA-C03, SAP-C02)

#### Prioridad 3: solo SAP-C02 (fecha límite 17/11/2026) (33)

- [x] `proton` AWS Proton — Administración y gobernanza (SAP-C02)
- [x] `service-quotas` Service Quotas — Administración y gobernanza (SAP-C02)
- [x] `elastic-disaster-recovery` AWS Elastic Disaster Recovery — Almacenamiento (SAP-C02)
- [x] `managed-service-for-apache-flink` Amazon Managed Service for Apache Flink — Análisis (SAP-C02)
- [x] `ses` Amazon SES — Aplicaciones empresariales (SAP-C02)
- [x] `timestream` Amazon Timestream — Base de datos (SAP-C02)
- [x] `managed-blockchain` Amazon Managed Blockchain — Blockchain (SAP-C02)
- [x] `app-runner` AWS App Runner — Computación (SAP-C02)
- [x] `lightsail` Amazon Lightsail — Computación (SAP-C02)
- [x] `appstream-2-0` Amazon AppStream 2.0 — Computación para usuarios finales (SAP-C02)
- [x] `workspaces` Amazon WorkSpaces — Computación para usuarios finales (SAP-C02)
- [x] `pinpoint` Amazon Pinpoint — Frontend web y móvil (SAP-C02)
- [x] `codeartifact` AWS CodeArtifact — Herramientas para desarrolladores (SAP-C02)
- [x] `codebuild` AWS CodeBuild — Herramientas para desarrolladores (SAP-C02)
- [x] `codedeploy` AWS CodeDeploy — Herramientas para desarrolladores (SAP-C02)
- [x] `codeguru` Amazon CodeGuru — Herramientas para desarrolladores (SAP-C02)
- [x] `codepipeline` AWS CodePipeline — Herramientas para desarrolladores (SAP-C02)
- [x] `appsync` AWS AppSync — Integración de aplicaciones (SAP-C02)
- [x] `iot-1-click` AWS IoT 1-Click — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-core` AWS IoT Core — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-device-defender` AWS IoT Device Defender — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-device-management` AWS IoT Device Management — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-events` AWS IoT Events — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-greengrass` AWS IoT Greengrass — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-sitewise` AWS IoT SiteWise — Internet de las cosas (IoT) (SAP-C02)
- [x] `iot-things-graph` AWS IoT Things Graph — Internet de las cosas (IoT) (SAP-C02)
- [x] `fraud-detector` Amazon Fraud Detector — Machine learning (SAP-C02)
- [x] `kendra` Amazon Kendra — Machine learning (SAP-C02)
- [x] `application-discovery-service` AWS Application Discovery Service — Migración y transferencia (SAP-C02)
- [x] `migration-hub` AWS Migration Hub — Migración y transferencia (SAP-C02)
- [x] `sct` AWS SCT — Migración y transferencia (SAP-C02)
- [x] `audit-manager` AWS Audit Manager — Seguridad, identidad y cumplimiento (SAP-C02)
- [x] `sts` AWS STS — Seguridad, identidad y cumplimiento (SAP-C02)

#### Prioridad 4: AI Practitioner (AIF-C01) (8)

- [x] `glue-databrew` AWS Glue DataBrew — Análisis (AIF-C01)
- [x] `kiro` Kiro — Herramientas para desarrolladores (AIF-C01)
- [x] `strands-agents` Strands Agents — Herramientas para desarrolladores (AIF-C01)
- [x] `bedrock` Amazon Bedrock — Machine learning (AIF-C01)
- [x] `bedrock-agentcore` Amazon Bedrock AgentCore — Machine learning (AIF-C01)
- [x] `nova` Amazon Nova — Machine learning (AIF-C01)
- [x] `personalize` Amazon Personalize — Machine learning (SAP-C02, AIF-C01)
- [x] `transform` AWS Transform — Machine learning (AIF-C01)

#### Prioridad 6: nuevos con SAP-C03 y DVA-C03 (19)

Añadidos el 28/10/2026 (tarea 0.9) en `pendiente`, sin icono propio (el paquete de iconos no está
en este equipo: copiar el SVG de cada uno cuando se publique, si lo tiene).

- [x] `vpc-lattice` Amazon VPC Lattice — Redes y entrega de contenido (SAP-C03)
- [x] `cloud-wan` AWS Cloud WAN — Redes y entrega de contenido (SAP-C03)
- [x] `verified-access` AWS Verified Access — Seguridad, identidad y cumplimiento (SAP-C03)
- [x] `verified-permissions` Amazon Verified Permissions — Seguridad, identidad y cumplimiento (SAP-C03)
- [x] `security-lake` Amazon Security Lake — Seguridad, identidad y cumplimiento (SAP-C03)
- [x] `private-ca` AWS Private CA — Seguridad, identidad y cumplimiento (DVA-C03)
- [x] `sam` AWS SAM — Herramientas para desarrolladores (DVA-C03)
- [x] `application-auto-scaling` AWS Application Auto Scaling — Computación (SAP-C03)
- [x] `local-zones` AWS Local Zones — Computación (SAP-C03)
- [x] `memorydb` Amazon MemoryDB — Base de datos (SAP-C03)
- [x] `resilience-hub` AWS Resilience Hub — Administración y gobernanza (SAP-C03)
- [x] `fault-injection-service` AWS Fault Injection Service — Administración y gobernanza (SAP-C03; en la guía, categoría *Testing and Resilience*)
- [x] `clean-rooms` AWS Clean Rooms — Análisis (SAP-C03)
- [x] `cost-categories` AWS Cost Categories — Administración financiera en la nube (SAP-C03)
- [x] `reserved-instances` Reserved Instances — Administración financiera en la nube (SAP-C03)
- [x] `data-lifecycle-manager` Amazon Data Lifecycle Manager — Almacenamiento (SAP-C03)
- [x] `codecommit` AWS CodeCommit — Herramientas para desarrolladores (SAP-C03)
- [x] `distro-for-opentelemetry` AWS Distro for OpenTelemetry — Herramientas para desarrolladores (SAP-C03)
- [x] `data-transfer-terminal` AWS Data Transfer Terminal — Migración y transferencia (SAP-C03)

#### Prioridad 5: nuevos con CLF-C02 y DVA-C02 (9)

Primero los de DVA-C02 por su fecha límite (01/12/2026). Las certificaciones entre paréntesis del
resto de la cola son las de cuando se creó; las actuales están en `servicios.json`.

- [x] `amazon-q` Amazon Q — Machine learning (CLF-C02, DVA-C02)
- [x] `appconfig` AWS AppConfig — Administración y gobernanza (DVA-C02)
- [x] `cdk` AWS CDK — Administración y gobernanza (DVA-C02)
- [x] `cloudshell` AWS CloudShell — Herramientas para desarrolladores (DVA-C02)
- [x] `connect` Amazon Connect — Aplicaciones empresariales (CLF-C02)
- [x] `marketplace` AWS Marketplace — Administración financiera en la nube (CLF-C02)
- [x] `migration-evaluator` Migration Evaluator — Migración y transferencia (CLF-C02)
- [x] `support` AWS Support — Habilitación de clientes (CLF-C02)
- [x] `workspaces-secure-browser` Amazon WorkSpaces Secure Browser — Computación para usuarios finales (CLF-C02)

## Fase 3: extras (completa salvo la 3.6)

- [x] **3.1** Simulacro por certificación: mezcla preguntas de todos los servicios, con
      temporizador y puntuación por dominio. → `simulacro.html` + `assets/simulacro.js` (06/10/2026;
      ver la decisión "Simulacro"). Botón "Simulacro" en cada tarjeta de certificación y enlace en el menú.
- [x] **3.2** Progreso personal en `localStorage`: servicios estudiados, preguntas falladas y repaso.
      → `progreso.html` + `assets/progreso.js` y `simulacro.html?repaso=1` (06/10/2026).
- [x] **3.3** `sitemap.xml` + `robots.txt`. → `sitemap.xml` generado por
      `scripts/generar_sitemap.py` (168 URL; repetirlo al publicar o cambiar páginas) y `robots.txt`
      en la raíz del dominio, repo `arquitechthor.github.io` (06/10/2026).
- [x] **3.4** Enlace a este sitio desde `kopi-web` (en otro repo). → Ya existía: pie común
      "AWS Trainer" y la sección de stack de `kopi-web` enlaza a las guías de los servicios de Kopi
      (comprobado el 06/10/2026).
- [x] **3.5** Cambiar "Sobre mí" a la futura web independiente cuando exista. → `https://arquitechthor.github.io/` (26/09/2026).
- [ ] **3.6** Ampliar a más certificaciones si hace falta (el modelo ya lo permite). **Aplazada**
      por decisión del usuario (06/10/2026): de momento no se añaden certificaciones.
- [x] **3.7** Tipos de pregunta "ordenar" y "emparejar" en `quiz.js` (los usa AIF-C01). → En el
      componente común `assets/preguntas.js` (guías, simulacro y repaso), también en la exportación
      a Noria; primeras preguntas: `sagemaker-ai-009` y `bedrock-007` (06/10/2026).

## Fase 4: juego de memoria (modos categorías y funciones)

> **Desde el 2026-10-11** el modo 2 (funciones) es un juego aparte, **Empareja**, con todas las
> cartas a la vista y clasificación por tiempo: ver la decisión "Juegos y clasificación". Lo que
> sigue describe la Fase 4 tal como se hizo.

Objetivo: un juego tipo memoria (memorama) en `memoria.html` con dos modos: **categorías**
(aprender a qué categoría pertenece cada servicio) y **funciones** (aprender qué hace cada
servicio). Los dos comparten tablero, filtros, accesibilidad y pantalla final. Solo depende de la Fase 1 (catálogo y estilos), no del contenido de la
Fase 2, así que puede hacerse en cualquier momento después de la Fase 1.

### Modo 1: categorías

**Reglas:**
- Las cartas empiezan boca abajo. Cada carta es **un servicio distinto** y muestra su
  **icono oficial** y su nombre.
- Se voltean dos cartas por turno. Son **pareja si los dos servicios son de la misma categoría**
  (se compara con `categoria`, la principal), por ejemplo Amazon EC2 + AWS Lambda (Computación).
- **Puede haber muchos servicios de la misma categoría en el tablero**, y una carta puede
  emparejarse con cualquiera de ellos: no hay una pareja "correcta" única. Esto es lo que
  sube la dificultad, porque obliga a razonar la categoría en vez de recordar un icono.
- Al acertar, las cartas quedan descubiertas y se muestra la categoría en español e inglés.
  Al fallar, se vuelven a tapar tras una pausa breve y se muestran las categorías de ambas,
  para aprender del error.
- Al terminar: movimientos, aciertos a la primera, tiempo y botón de revancha.

**Configuración:**
- **Tamaño del tablero**: el mínimo es **6×6 (36 cartas)** y sube hasta el máximo que permitan
  los servicios con icono del filtro elegido: 6×6 (36), 6×8 (48), 8×8 (64), 8×10 (80),
  10×10 (100), 10×12 (120) y 12×12 (144). Solo se ofrecen los tamaños que caben en el filtro.
  Con el catálogo completo (unos 150 servicios con icono) se llega a 10×12 o 12×12, según
  cuántos iconos casen en la tarea 4.1. Con AIF-C01 (50 servicios) solo cabe 6×6 o 6×8.
- **Filtro por certificación** (SAA-C03, SAP-C02, SAP-C03 o AIF-C01, o todo el catálogo) y,
  opcionalmente, por un subconjunto de categorías.
- **Modo difícil:** solo icono, sin nombre del servicio.
- La configuración se refleja en la URL (`memoria.html?tablero=8x8&cert=SAA-C03&dificil=1`)
  y la última usada se recuerda en `localStorage` (ya cubierto en la sección de privacidad
  del aviso legal).

**Generación del tablero:** se eligen al azar N servicios distintos del filtro, con la
condición de que **cada categoría aparezca un número par de veces**. Así el tablero siempre
se puede vaciar por completo, sin cartas huérfanas. El tamaño máximo ofrecido es la suma, por
categoría, de su número de servicios redondeado hacia abajo a par. En cada partida se eligen
servicios distintos.

**Tamaños grandes y móvil:** el tamaño del tablero fija el **número de cartas**, no la
disposición. En pantallas estrechas las columnas se reducen (máximo 6 en móvil) y el tablero
crece en vertical: **nunca desplazamiento horizontal**. Las cartas tienen un tamaño mínimo
táctil de unos 56 px; en modo normal el nombre puede truncarse con el nombre completo en
`aria-label`/tooltip.

### Modo 2: funciones (servicio ↔ qué hace)

Idea: emparejar cada servicio con la frase que describe lo que hace. Se juega igual (cartas boca
abajo, dos por turno), pero hay **dos tipos de carta**:

- **Carta de servicio:** icono oficial y nombre del servicio.
- **Carta de función:** una sola frase con lo que hace el servicio, sin nombrarlo, por ejemplo
  "Colas de mensajes para desacoplar componentes que procesan a su ritmo" (SQS).

**Reglas:**
- Cada servicio del tablero aporta **una carta de servicio y una de función**; la única pareja
  correcta es un servicio con **su** frase (a diferencia del modo 1, aquí sí hay una pareja única).
- Dos cartas del mismo tipo nunca son pareja: si se voltean dos servicios o dos frases, se tapan.
- Las dos caras se distinguen a simple vista (color o marca de tipo) para no confundirlas.
- Al acertar, las cartas quedan descubiertas y la de servicio enlaza a su guía (o a
  "Próximamente"). Al fallar, se muestra brevemente a qué servicio pertenecía la frase volteada,
  para aprender del error.
- Pantalla final como en el modo 1 (movimientos, aciertos a la primera, tiempo, revancha) y la
  lista de parejas con su frase, para repasar.

**Configuración:**
- **Tamaño del tablero más pequeño** que en el modo 1, porque las frases necesitan espacio:
  12, 16, 20 o 24 cartas (6 a 12 servicios). En móvil, las cartas de función ocupan el ancho de
  una columna doble si hace falta; nunca desplazamiento horizontal.
- **Filtros** iguales al modo 1: certificación y categorías (con una sola categoría el juego se
  vuelve difícil, porque las funciones se parecen).
- **Modo difícil:** la carta de servicio solo muestra el icono, sin nombre.
- En la URL: `memoria.html?modo=funciones&tablero=16&cert=DVA-C03&dificil=1`.

**De dónde sale la frase:** un campo nuevo `frase` en `servicios.json`, no el `resumen`, porque:
el resumen solo existe en los servicios publicados (el juego no debe depender de la Fase 2), a
veces nombra el propio servicio y es algo largo para una carta. Reglas de redacción de `frase`:
- Una frase de 60 a 90 caracteres, en español y con palabras propias.
- **Sin el nombre del servicio, sin su sigla y sin palabras que lo delaten** (por ejemplo, no
  decir "cola" en SQS si otra frase del tablero también habla de colas; mejor centrarse en lo que
  la distingue). Una comprobación automática rechaza frases que contengan el nombre, la sigla o
  el id del servicio.
- Que distinga el servicio de sus vecinos más parecidos (SQS frente a SNS, EBS frente a EFS,
  Athena frente a Redshift): el juego enseña justo esas diferencias.

**Tareas (modo 2):**
- [x] **4.11** Campo `frase` para **todos** los servicios (unos 164) según la
      decisión "Campo `frase`": ~~escribir las frases; comprobación automática (sin nombre, sigla ni
      id del servicio; 60–90 caracteres) en `scripts/`~~ (hecho el 2026-09-28: 164 frases de 65 a
      89 caracteres, `scripts/revisar_frases.py` sin errores); ~~fila "En una frase:" en la cabecera de las
      guías publicadas (y en la plantilla y el generador de páginas) y en `servicio.html`
      ("Próximamente"); las tarjetas del catálogo (`catalogo.js`) muestran la `frase` en lugar del
      `resumen`; aplicar `revisar_texto.py` para que las siglas de la fila lleven tooltip (hoy el
      script solo procesa el `<article>`: ampliarlo a esa fila)~~ (hecho el 2026-09-28:
      `revisar_texto.py` inserta la fila desde `servicios.json` y marca sus siglas; 15 siglas
      nuevas en el glosario); ~~revisar a mano las parejas que se
      confunden fácilmente~~ (hecho el 2026-10-06: 22 frases reescritas, ver registro).
- [x] **4.12** Selector de modo (categorías / funciones) en el panel de configuración y en la URL.
- [x] **4.13** Generador del modo funciones: N servicios al azar del filtro que tengan icono y
      `frase`, dos cartas por servicio, barajadas; tamaños 12 a 24 cartas.
- [x] **4.14** Diseño de las dos caras (servicio y función) legible a 375 px y en modo difícil.
- [x] **4.15** Accesibilidad del modo 2: `aria-label` con el tipo de carta ("Servicio: Amazon SQS"
      / "Función: …") y juego completo con teclado.

**Tareas (comunes y modo 1):**
- [x] **4.1** Mapear cada servicio de `servicios.json` a su icono del paquete
      (`Architecture-Service-Icons_07312025/Arch_<Categoría>/64/Arch_<Servicio>_64.svg`) con un
      script puntual, y revisar a mano los que no casen por nombre.
- [x] **4.2** Copiar solo esos SVG a `assets/iconos/servicios/<id>.svg` (y los 20 de categoría a
      `assets/iconos/categorias/<id>.svg`) y añadir el campo `icono` en `servicios.json`. Hecho el
      2026-09-26 junto con los iconos del catálogo: 145 de 155 tienen icono. Sin icono oficial en
      el paquete del 31/07/2025, y por tanto fuera del juego: `bedrock-agentcore`, `iot-1-click`,
      `iot-things-graph`, `kiro`, `quick`, `sct`, `service-quotas`, `strands-agents`, `sts` y
      `vmware-cloud-on-aws`. Mapeos a mano: `snow-family` → AWS Snowball, `outposts` → AWS Outposts
      family, `workspaces` → Amazon WorkSpaces Family.
- [x] **4.3** Aviso de marcas (el aviso legal general ya existe desde la tarea 1.12): "Amazon Web Services, AWS y los iconos de sus servicios son marcas
      de Amazon.com, Inc. o sus filiales. Este sitio no está afiliado ni patrocinado por AWS."
      Va en el pie del juego y del sitio, con la excepción de licencia en `LICENSE`/`README`.
- [x] **4.4** `memoria.html` + `memoria.js`: tablero con CSS grid responsive (columnas
      según el ancho, máximo 6 en móvil, solo desplazamiento vertical), animación de volteo,
      contador de movimientos y temporizador.
- [x] **4.5** Panel de configuración: tamaño de tablero, certificación, categorías, modo difícil.
- [x] **4.6** Generador de tablero: N servicios distintos al azar con un número par por
      categoría; cálculo del tamaño máximo disponible para el filtro elegido.
- [x] **4.7** Pantalla final con resumen y, para cada pareja acertada, enlace a la página
      del servicio (o a "Próximamente" si aún está pendiente).
- [x] **4.8** Accesibilidad: cartas como `<button>` con `aria-label` ("Carta boca abajo" /
      nombre y categoría al voltear) y juego completo con teclado.
- [x] **4.9** Enlace al juego en la navegación y en la portada.
- [x] **4.10** Opcional: mejores marcas por tamaño de tablero en `localStorage`.
      *Hecho el 2026-10-02 junto con 4.4–4.9 y 4.12–4.15. Detalles de implementación: clave
      `apuntes-aws.memoria` (`config` y `marcas` por modo, número de cartas y modo difícil); filtro de
      categorías en la URL como `cat=a,b`; si el filtro no llega al tamaño mínimo (36 o 12 cartas)
      se ofrece un único tablero con las cartas que haya; en móvil (≤480 px) el modo categorías usa
      4 columnas con nombres y 6 en modo difícil, y el modo funciones 2 columnas; el marcador y el
      mensaje de cada jugada quedan pegados bajo el menú; en modo difícil el nombre aparece al
      acertar la pareja; solo en el modo funciones la carta de servicio acertada pasa a ser enlace
      (en el modo categorías los enlaces están en la pantalla final).*

---

## Fase 5: profundización para SAP-C02 (ahora SAP-C03)

Desde el 28/10/2026 el objetivo es **SAP-C03** (SAP-C02 se quitó del sitio); donde abajo dice
SAP-C02, léase SAP-C03, con sus cinco dominios. Pedido por el usuario el 2026-10-06. Algunos servicios pesan mucho en SAP-C02 y sus guías y
preguntas actuales tienen nivel de Associate. En esos servicios se añade **contenido más concreto,
profundo y complejo, adaptado a SAP-C02**, y **preguntas de mucha más complejidad**, parecidas a
las de esa certificación, marcadas con `"dificil": true`. SAP-C02 se retira el 17/11/2026, así que
la cola va por orden de peso en el examen; lo escrito servirá también para SAP-C03 (guía el
27/10/2026, tarea 0.9).

**Qué cambia en cada servicio de la cola:**
- Sección nueva en la guía, **"A fondo: temas avanzados"** (`id="a-fondo"`, la misma que en los
  servicios clave, justo antes de "Modelo de precios"; unificado en la tarea 5.1): patrones multicuenta y multirregión, límites y cuotas que deciden un diseño,
  decisiones con sus compromisos (coste, esfuerzo operativo, disponibilidad, seguridad),
  integración con los servicios vecinos y las "trampas" típicas de los escenarios del examen, con
  tablas de decisión cuando ayuden. Mismas reglas de siempre: palabras propias, siglas con
  tooltip, enlaces a los demás servicios y datos contrastados con la documentación actual.
- **5–10 preguntas nuevas de nivel SAP-C02** por servicio, todas con `"dificil": true`,
  repartidas por los cinco dominios de SAP-C03, con la respuesta correcta en posiciones variadas.

**Criterio de "pregunta difícil"** (también para marcar las que ya existen):
- Escenario largo con **varias restricciones a la vez** (p. ej. multicuenta + cumplimiento + menor
  esfuerzo operativo + coste), como en el examen.
- **Todas las opciones son técnicamente posibles**; solo una (o las 2–3 de una respuesta múltiple)
  cumple todas las restricciones. Distractores cercanos, nada descartable a simple vista.
- Pide combinar **dos o más servicios** o conocer un límite, una cuota o un comportamiento concreto.
- Respuesta múltiple ("Elige 2/3") frecuente.

**Tareas:**
- [x] **5.1** Añadir la sección "A fondo para SAP-C02" (opcional, comentada) a
      `plantillas/servicio.html` y documentar el criterio en `CLAUDE.md`. Revisar las preguntas de
      SAP-C02 que ya existen y marcar `"dificil": true` en las que cumplan el criterio. → Hecho el
      12/11/2026: la plantilla ya tenía la sección `a-fondo` de los servicios clave y se reutiliza;
      criterio en `CLAUDE.md`; 15 de 265 preguntas de SAP-C03 marcadas (`cloud-wan-003`, `-004`,
      `codepipeline-003`, `directory-service-005`, `ecs-008`, `memorydb-001`, `organizations-007`,
      `route-53-004`, `s3-glacier-005`, `sct-002`, `secrets-manager-009`, `site-to-site-vpn-004`,
      `transit-gateway-004`, `vpc-lattice-006`, `vpc-lattice-007`).
- [x] **5.2** Cola 5.A (pedidos por el usuario), en este orden: ~~`organizations`~~ (hecho el
      08/10/2026 al hacerlo servicio clave: sección "A fondo" y 5 preguntas difíciles), ~~`iam`~~ (hecho el 16/10/2026 como servicio clave). Reordenada
      el 12/11/2026 a petición del usuario, según lo que usa en su trabajo: `eks`, `ec2`, `codedeploy`,
      `ecs`, `fargate`, `codepipeline`, `codebuild` y, al final, `codeartifact` (su parte práctica ya está
      hecha). También hecho `bedrock` (12/11/2026, como servicio clave). → Hecha entera el 19/11/2026:
      sección "A fondo" y 5 difíciles en cada uno de los ocho.
- [ ] **5.3** Cola 5.B (aprobada por el usuario el 19/11/2026; ya tienen alguna difícil nueva
      `cloudformation`, `systems-manager`, `config`, `backup`, `elastic-disaster-recovery`, sin "A fondo"): `control-tower`, `iam-identity-center`, `ram`, `transit-gateway`,
      `direct-connect`, ~~`vpc`~~ (hecho el 08/10/2026 como servicio clave), `privatelink`, `route-53`, `cloudformation`, `service-catalog`,
      `systems-manager`, `config`, `kms`, ~~`s3`~~ (hecho el 08/10/2026 como servicio clave), `aurora`, `dynamodb`, ~~`lambda`~~ (hecho el 08/10/2026 como servicio clave), `api-gateway`,
      `cloudfront`, `elastic-disaster-recovery`, `backup`, `dms`, `application-migration-service`.
- [x] **5.4** Con la cola 5.A hecha: que el simulacro de SAP-C02 "solo difíciles" pueda llegar a
      65 preguntas repartidas por los cuatro dominios. → Hecho el 19/11/2026: el completo de SAP-C03 pide
      75 y hay difíciles de sobra en los cinco dominios (`python scripts/revisar_preguntas.py --dominios`).

---

## Fase 6: más juegos

Propuestas del 2026-10-12, pedidas por el usuario, que eligió empezar por **6.A (¿Quién soy?)** y
después **6.B (Arquitecto)**. Las otras tres (6.C–6.E) quedan en cola sin fecha. Todas siguen lo que
ya hacen Memoria y Empareja: HTML/CSS/JS puro, entrada en el menú desplegable "Juegos", panel de
configuración reflejado en la URL, filtros de certificación y categoría, modo difícil, repaso al final
con enlaces a las guías, sin desplazamiento horizontal a 375 px, y aviso legal (privacidad) y
`sitemap.xml` actualizados al publicar cada una.

**Clasificación:** hoy se ordena por tiempo, con 7 niveles comunes. Los juegos nuevos puntúan de otra
forma (puntos, racha, aciertos), así que cada uno necesita su propia tabla en `clasificacion.html` con
su propia métrica. Decidirlo en la primera tarea de cada juego.

### 6.A ¿Quién soy?: adivina el servicio con pistas (primero)

Se van dando pistas de la más vaga a la más clara y el jugador escribe el servicio con
autocompletado sobre los 164 (nombre y alias). Cuantas menos pistas use, más puntos gana. Al fallar o
rendirse, se revela el servicio con un enlace a su guía.

- Pistas a partir de los datos que ya hay en `servicios.json`, por ejemplo: (1) categoría (icono y
  nombre), (2) certificaciones en las que aparece, (3) si es clave o lo usa Kopi, (4) una sigla
  relacionada (`siglas.json`), (5) la `frase`. Al escribir las pistas, comprobar que ninguna revela el
  nombre (p. ej. una sigla que *es* el servicio).
- Modos: **partida** (N servicios seguidos, con puntuación total) y **reto del día** (el mismo
  servicio para todos, elegido a partir de la fecha, una sola partida al día y resultado para
  compartir sin destripar la respuesta).
- Modo difícil: sin la pista de la `frase` y el autocompletado solo se activa tras 3 letras.

**Tareas:**
- [ ] **6.1** Diseño: orden y texto de las pistas, puntos por pista, cuántos servicios por partida y
      métrica de la clasificación. Comprobar que el autocompletado distingue bien servicios con
      nombres casi iguales (Kinesis, IoT, WorkSpaces, Q).
- [ ] **6.2** `quien-soy.html` + `assets/quien-soy.js`: partida, autocompletado accesible con
      teclado, repaso final y tabla propia en la clasificación.
- [ ] **6.3** Reto del día: servicio determinista a partir de la fecha, guardado local del resultado
      de ese día y texto para compartir.
- [ ] **6.4** Menú "Juegos", portada, aviso legal, `sitemap.xml`, `CLAUDE.md`; prueba en navegador a
      escritorio y 375 px.

### 6.B Arquitecto: completa el diagrama (hecho el 13/10/2026)

> **Cambios del usuario al pedirlo:** sin puntuación ni clasificación, y un botón **?** en cada hueco
> que dice la categoría del servicio que falta (en lugar de mostrarla en el hueco). El modo difícil
> solo añade fichas de distracción. Ver la decisión "Juego Arquitecto".

Se plantea un caso ("web estática con login y API sin servidores") junto a un diagrama con huecos
(usuario → ? → ? → ? → datos). El jugador arrastra (o elige con teclado o toque) fichas de servicios a
cada hueco. Un hueco puede admitir varias respuestas válidas. Al corregir, cada hueco se explica con
una línea y un enlace a la guía. Es el juego más cercano a los escenarios de diseño de SAA-C03 y
SAP-C02 y encaja con la Fase 5.

- Escenarios escritos a mano en un fichero nuevo, `data/escenarios.json`: enunciado, certificaciones,
  dificultad, nodos y flechas del diagrama, huecos con sus servicios válidos (y, si hace falta, por
  qué un distractor cercano no vale) y fichas de distracción.
- Primer escenario: **la arquitectura de Kopi** (CloudFront + S3 + Cognito + API Gateway + Lambda +
  DynamoDB, con Route 53, ACM y SES), con un enlace a sus guías "Así lo uso en Kopi".
- Diagrama en SVG inline que se vea bien en claro y en oscuro y que en móvil pase a una lista
  vertical de pasos con sus huecos.
- Puntuación: huecos acertados al primer intento y tiempo. En modo difícil, más fichas de
  distracción y sin el nombre de la categoría en los huecos.

**Tareas:**
- [x] **6.5** Diseño: formato de `escenarios.json`, interacción (arrastrar en escritorio; tocar
      hueco y luego ficha en móvil y con teclado) y métrica de la clasificación.
      *Hecho: sin clasificación por decisión del usuario.*
- [x] **6.6** Escribir 10–20 escenarios originales repartidos entre CLF, SAA, DVA y SAP (Kopi,
      sitio estático, API sin servidores, procesamiento por eventos con colas, data lake,
      multirregión con DR, conectividad híbrida, multicuenta con Organizations…), contrastados con la
      documentación actual.
      *Hecho: 13 escenarios (Kopi, web estática, pedidos con colas, fotos con Rekognition, tres
      capas, lago de datos, tiempo real, DR multirregión, conectividad híbrida, multicuenta,
      migración, CI/CD de contenedores y RAG con Bedrock). El 13/10/2026 se añadió el 14.º, **SignMad**
      (pedido por el usuario): inspirado en la arquitectura actual de Xigmad con otro nombre.*
- [x] **6.7** `arquitecto.html` + `assets/arquitecto.js`: diagrama, colocación de fichas, corrección
      con explicaciones y tabla propia en la clasificación. *Sin tabla de clasificación.*
- [x] **6.8** Menú "Juegos", portada, aviso legal, `sitemap.xml`, `CLAUDE.md`; prueba en navegador a
      escritorio y 375 px.
- [x] **6.9** (pedida el 13/10/2026) Descargar la solución de un escenario resuelto en PDF de una
      hoja A4, con topes de longitud en el validador que lo garantizan. Ver la decisión "Juego Arquitecto".

### 6.C Supervivencia: preguntas hasta fallar tres veces (en cola)

Preguntas seguidas del banco (todas o filtradas por certificación) con 3 vidas. Cada 5 aciertos sube
la dificultad: primero entran las de `"dificil": true` y después las de los servicios clave.
Puntuación = aciertos. Reutiliza `assets/preguntas.js` tal cual, y los fallos se añaden al repaso de
falladas de `progreso.html`. Es la más barata de las cinco.

### 6.D Clasificador: lluvia de servicios por categoría (en cola)

Caen nombres de servicios y hay que mandarlos a su categoría (teclas o columnas que se tocan) antes
de que lleguen abajo. La velocidad sube con el tiempo. En modo difícil salen alias y nombres
antiguos (p. ej. "Application Migration Service" para Transform MGN). Puntuación = racha o aciertos.
Usa solo `categoria` y `alias`.

### 6.E Siglas: descifra el acrónimo (en cola)

Aparece una sigla de `data/siglas.json` (SCP, VPC, KMS, RPO/RTO, ALB…) y hay que elegir o escribir
su significado. En modo inverso se da el nombre y se escribe la sigla. Al fallar, se enlaza a una
guía donde aparece. Coste muy bajo.

---

## Registro de sesiones

| Fecha | Qué se hizo |
|---|---|
| 2026-12-16 | **Progreso solo con cuenta Kopi** (decisión del usuario): sin cuenta se puede leer todo pero no evaluarse (guías, simulacro, juegos, clasificación, Mi progreso y cola piden la cuenta con `AwsDatos.exigirCuenta`); el progreso se carga de la cuenta y cada cambio se guarda directamente en ella (nada en `localStorage`; lo local anterior se descarta). `assets/cuenta.js` y `assets/pagina-cuenta.js` pasan a ser comunes e idénticos en todas las webs de estudio; cada web declara `window.KOPI_SITIO`. Política «Progreso solo con cuenta Kopi» en kopi-docs. |
| 2026-12-16 | **Los conceptos de IA de AIF-C01 se leen de AI Trainer** (las fichas de IA salieron de Tech Trainer a su propio repo, `ai-trainer`): `data/spider.json` (`raiz: ../ai-trainer/`), `conceptos-aif-c01.html` (enlaces y textos), `scripts/generar_conceptos.py` y textos del simulacro. Pie con AI Trainer, English Trainer e Italian Trainer. |
| 2026-11-30 | Pie del resumen en audio (pedido por el usuario, igual que en Tech Trainer): queda solo «(conversación generada con NotebookLM)» en Bedrock, CodeArtifact y SageMaker AI (sus dos audios). |
| 2026-11-27 | **Cola de estudio** (pedida por el usuario, a la vez que en Tech Trainer): `assets/cola-boton.js` en las 177 guías y la plantilla, `cola.html` + `assets/cola.js`, enlace «Cola» en Mi estudio en las 190 páginas, helpers `leerCola/ordenCola/posicionEnCola/ponerEnCola` en `datos.js`, clave `cola` sincronizada en `cuenta.js`, aviso legal, `cuenta.html` y `CLAUDE.md`. Lógica probada en Node; sin probar en navegador. |
| 2026-11-27 | **SageMaker AI con dos audios** (pedido por el usuario): el recurso `cbb9ef18-…` («(1/2)») pasa a ser el principal y el anterior («(2/2)») va bajo "A fondo". |
| 2026-11-24 | **Audio de SageMaker AI desde Kopi** (pedido por el usuario): recurso `6d1eeddd-3dc2-4b61-a3d4-b3c7a200f188` (AUDIO, «Amazon SageMaker AI», comprobado en la API pública) antes de "Qué es", `audio-kopi.js` y `"audio": true`. |
| 2026-11-24 | **SageMaker AI pasa a servicio clave** (pedido por el usuario): "A fondo", aviso de las piezas sin clientes nuevos desde el 30/07/2026, preguntas 005 y 007 reescritas, 010–013 nuevas (3 difíciles), siglas A2I y SHAP. |
| 2026-11-11 | **Audio de CodeArtifact desde Kopi** (decisión del usuario: leer los audios de la API pública de Kopi en vez de subirlos): `assets/audio-kopi.js`, guía de CodeArtifact, `"audio": true`, estilos y aviso legal. Probado con la API simulada (desde localhost no hay CORS), también el caso de error. |
| 2026-11-11 | **Mi telaraña de AWS** en Mi progreso (decisión del usuario): `assets/telarana.js` copiado de Tech Trainer, árbol AWS → categorías → servicios coloreado por progreso, `?cat=`, teclado (flechas, Esc), enlace desde el catálogo, estilos en `styles.css`, aviso legal (Tech Trainer lee el progreso). Probado en Chrome sin ventana a 1300 y 520 px. |
| 2026-11-06 | **Cuenta Kopi opcional** (decisión del usuario, misma estrategia que Tech Trainer: login gestionado de Cognito con PKCE, App Client y authorizer propios en Kopi). `assets/cuenta.js`, `cuenta.html`, `pagina-cuenta.js`; `AwsDatos.avisarGuardado()` desde `guardarProgreso`, `simulacro.js` y el borrado de Mi progreso; catálogo y Mi progreso se repintan al sincronizar; unión de simulacros por intentos; aviso legal. Pendiente del bootstrap en AWS y de rellenar `CONFIG`. |
| 2026-11-07 | **Cuenta Kopi activada:** bootstrap `bootstrap-study-progress.ps1` ejecutado (reutiliza el dominio existente del User Pool, `eu-south-2yunp5zgur`, login gestionado v2) y `CONFIG` de `assets/cuenta.js` relleno. Falta la prueba con login real. |
| 2026-11-04 | Voz de Google como predeterminada de "Escuchar la guía" (igual que en Tech Trainer, petición del usuario); la elegida en el selector sigue mandando. Aviso legal actualizado. |
| 2026-11-04 | **Lectura en voz alta** en las 177 guías y la plantilla (`assets/lectura.js`, de Tech Trainer): Web Speech API, barra de control, `apuntes-aws.lectura`, diccionario `LEER` → `leer` en `data/siglas.json`, aviso legal (voces en línea). |
| 2026-09-25 | Plan creado. Decisiones iniciales: 3 certificaciones, GitHub Pages, CC BY-SA 4.0, nombre `aws-trainer`. |
| 2026-09-25 | Fase 0: repo renombrado, `.mcp.json`, guías verificadas (SAP-C02 se retira y SAP-C03 entra como certificación aparte), `servicios.json` (155), `categorias.json` (20), `certificaciones.json`, `data/fuentes/` y cola priorizada. |
| 2026-09-25 | Añadida la Fase 4 (juego de memoria con iconos oficiales de AWS); `data/asset-package/` en `.gitignore`. |
| 2026-09-25 | Fase 1 completada: portada con filtros, página "Próximamente", plantilla + quiz, aviso legal, licencia CC BY-SA 4.0, `CLAUDE.md`. Fase 4 revisada: tablero mínimo 6×6 y parejas por categoría con varias cartas posibles. |
| 2026-09-25 | Fase 2 iniciada: publicados los 12 servicios que usa Kopi, con sección "Así lo uso en Kopi" y 62 preguntas originales. MCP `aws-knowledge` usado por JSON-RPC desde la sesión (funciona sin autenticación); datos contrastados con la documentación actual (p. ej. carga asíncrona de Lambda de 1 MB, objetos de S3 de hasta ~50 TB, certificados de ACM de 198 días). |
| 2026-09-26 | Iconos oficiales de AWS en el catálogo: icono de servicio y de categoría en las tarjetas, icono de la categoría elegida en el filtro y en la cabecera de las páginas de servicio (y en la plantilla). Tareas 4.1–4.3 adelantadas; decisión de iconos, aviso legal y pie actualizados. |
| 2026-09-26 | Enlace a la documentación oficial en la cabecera de cada servicio (campo `documentacion`, 153 de 155 URLs comprobadas), estado "Finalizado" por progreso local en `localStorage` (barra de progreso en el quiz, insignia en la tarjeta, filtro "Solo finalizados") y modo Unión/Intersección en el filtro de certificaciones. |
| 2026-09-26 | Añadidas CLF-C02 (Cloud Practitioner) y DVA-C02 (Developer – Associate, se retira el 01/12/2026), más DVA-C03 como pendiente de guía: fuentes, dominios, 9 servicios nuevos (164), categoría "Habilitación de clientes", chips de las páginas publicadas regenerados. Tarea 0.10. |
| 2026-09-26 | Las certificaciones con la guía pendiente (SAP-C03, DVA-C03) dejan de aparecer en el filtro de certificaciones; siguen en las tarjetas. |
| 2026-09-26 | Publicados los 11 servicios pendientes de los 17 comunes a las cinco guías (EC2, VPC, RDS, Aurora, ElastiCache, ECS, EKS, KMS, Secrets Manager, CloudTrail, OpenSearch Service), con 99 preguntas originales. Datos contrastados con la documentación actual: Aurora hasta 256 TiB y Serverless v2 a 0 ACU, réplicas de RDS (15; 5 en Oracle/SQL Server; 3 en Db2), rotación de KMS de 90 a 2560 días, CloudTrail Lake cerrado a clientes nuevos desde el 31/05/2026, OpenSearch Serverless NextGen con escala a cero, ECS Managed Instances y EKS Auto Mode. |
| 2026-09-26 | Filtro "Usados en Kopi" en el catálogo (campo `kopi` en `servicios.json`, 12 servicios) y marca "Kopi" en sus tarjetas. |
| 2026-09-26 | Revisión de las 23 guías con las nuevas reglas de redacción: 270 siglas explicadas en las páginas y 202 en las preguntas, y 535 enlaces a otros servicios (a su guía o a "Próximamente"), con `scripts/revisar_texto.py` (idempotente). Insignia "Finalizado" sin el visto bueno. Botón "Exportar a Noria" en el quiz de cada servicio (un tema por servicio, enunciado y opciones, sin respuestas). |
| 2026-09-26 | Borrados de Conocimiento de Kopi los tópicos [B], [F] y [R] del tema "Amazon Web Services" (6 recursos) con `kopi-media-admin/documentation/scripts/delete-knowledge-subtopics-aws.ps1`; su contenido pasa aquí. Publicada la categoría Integración de aplicaciones completa (SQS, SNS, EventBridge, Step Functions, AppSync, Amazon MQ, AppFlow) y 4 de Computación (Fargate, EC2 Auto Scaling, AWS Auto Scaling, Elastic Beanstalk): 34 de 164. Pausado a petición del usuario; lo pendiente está en "Próximo paso". |
| 2026-09-26 | Siglas con tooltip en lugar de paréntesis: `<abbr class="sigla">` en todas las apariciones de las guías (script `revisar_texto.py`, idempotente) y en las preguntas al pintarlas (`quiz.js` + `data/siglas.json`); se quitaron las explicaciones entre paréntesis de 240 textos de preguntas. Tooltip en `assets/siglas.js`, ajustado a la ventana (sin desplazamiento horizontal a 375 px). |
| 2026-09-26 | Publicadas las 13 guías más mencionadas por las ya existentes: ELB, Redshift, EBS, Data Firehose, Athena, Systems Manager, Savings Plans, EFS, Kinesis Data Streams, CloudFormation, WAF, PrivateLink y Glue (47 de 164). Datos verificados: gp3 hasta 64 TiB/80 000 IOPS, cuatro tipos de Savings Plans (incluido Database), registros de Kinesis de hasta 10 MiB, Firehose con destino Iceberg. Arreglado el desbordamiento horizontal en móvil (fieldset del quiz y `.sigla-exp` dentro de tablas). |
| 2026-09-26 | Fase 4 ampliada con un segundo modo, "funciones": emparejar cada servicio (icono y nombre) con la frase que describe lo que hace. Nuevo campo `frase` en `servicios.json` (sin el nombre ni la sigla del servicio) y tareas 4.11–4.15. |
| 2026-09-26 | Decidido (para la próxima sesión) el campo `frase` en los 164 servicios con fila "En una frase:" en guías y "Próximamente", y como texto de las tarjetas del catálogo en lugar del resumen; tarea 4.11 ampliada. Sesión cerrada con 47 guías publicadas. |
| 2026-09-28 | Tarea 4.11 (primera parte): campo `frase` en los 164 servicios de `servicios.json` (60–90 caracteres, sin nombre, sigla ni id del servicio, distinguiendo vecinos como SQS/SNS, EBS/EFS, Athena/Redshift) y comprobador `scripts/revisar_frases.py`. Pendiente: mostrarla en guías, "Próximamente" y catálogo. |
| 2026-09-28 | Tarea 4.11 (segunda parte): fila "En una frase:" en las 47 guías (la inserta `revisar_texto.py` desde `servicios.json`, con siglas marcadas), en "Próximamente" y en la plantilla; las tarjetas del catálogo muestran la frase en lugar del resumen; 15 siglas nuevas en el glosario. Menú homologado con `kopi-web` y la web personal: "Sobre mí" primero y sin el botón "Ir a Kopi". |
| 2026-09-28 | Menú y pie homologados con `kopi-web` y la web personal: 24 px entre enlaces, 16 px de margen en móvil, enlace activo con `aria-current` (`nav.js`) y línea común "Kopi Tools · AWS Trainer · Sobre mí" al final del pie. El buscador del catálogo también busca en la frase ("cola" encuentra SQS), con las coincidencias por nombre primero. |
| 2026-10-02 | Fase 4: juego de memoria publicado (`memoria.html` + `assets/memoria.js`) con los modos categorías y funciones, panel de configuración (modo, certificación, tamaño, categorías, modo difícil) reflejado en la URL y recordado en `localStorage`, pantalla final con repaso y enlaces, mejores marcas, teclado (Tab, flechas, Intro) y `aria-label` por carta. Enlace "Memoria" en el menú de todas las páginas y botón en la portada; aviso legal actualizado. Probado en navegador a 1280 px y 375 px (sin desplazamiento horizontal). Tareas 4.4–4.10 y 4.12–4.15. |
| 2026-10-02 | Fase 2: publicadas 5 guías de Administración y gobernanza (Organizations, Config, Control Tower, Trusted Advisor y Proton), con 38 preguntas originales (52 de 164). Datos contrastados con la documentación actual: Proton termina su soporte el 07/10/2026 (cerrado a clientes nuevos desde el 07/10/2025; alternativas: Git sync de CloudFormation, CodePipeline + CodeBuild, GitHub Actions, Harmonix); Organizations con 10 SCP por raíz, OU o cuenta, 5 niveles de OU, RCP y políticas declarativas; Control Tower con controles preventivos (SCP/RCP), de detección (Config) y proactivos (hooks) y la landing zone 4.0 sin OU de seguridad obligatoria; Config con grabación continua o diaria; Trusted Advisor con seis categorías y los planes nuevos (Business Support+, Enterprise, Unified Operations; Developer, Business y Enterprise On-Ramp se retiran el 01/01/2027). |
| 2026-10-02 | Fase 2: categoría Administración y gobernanza completa con 12 guías más (AppConfig, CDK, CLI, Compute Optimizer, Health Dashboard, License Manager, Managed Grafana, Managed Service for Prometheus, Management Console, Service Catalog, Service Quotas y Well-Architected Tool) y 81 preguntas originales (64 de 164). Avisos: AppRegistry de Service Catalog sin clientes nuevos desde el 30/07/2026 y myApplications de la consola sin aplicaciones nuevas. Datos contrastados: Compute Optimizer analiza 14 días (93 con métricas mejoradas, de pago), retención de Prometheus de 150 días ampliable a 3 años, API de AWS Health solo con Business Support+ o superior, plantilla de cuotas con hasta 10 aumentos, precedencia de credenciales de la CLI. Service Quotas no tiene icono propio y usa el de su categoría. |
| 2026-10-02 | Fase 2: categoría Computación completa con 7 guías más (App Runner, Batch, Lightsail, Outposts, Serverless Application Repository, VMware Cloud on AWS y Wavelength) y 41 preguntas originales (71 de 164). Avisos: App Runner sin clientes nuevos desde el 30/04/2026 (alternativa: ECS Express Mode), servidores Outposts de 1U y 2U fuera de venta, VMware Cloud on AWS contratado con Broadcom desde el 30/04/2024 (alternativa de AWS: Amazon EVS). Siglas nuevas en el glosario: 5G, RDP y LAMP. VMware Cloud on AWS no tiene icono propio y usa el de su categoría. |
| 2026-10-02 | Fase 2: cola "Prioridad 1" completa con 20 guías más (Budgets, Cost Explorer, S3 Glacier, Data Exchange, EMR, Lake Formation, Quick, DocumentDB, Neptune, Artifact, Comprehend, Lex, Polly, Rekognition, SageMaker AI, Textract, Transcribe, Translate, Inspector y Macie) y 126 preguntas originales, todas con al menos una pregunta de AIF-C01 (91 de 164). Avisos: Amazon Quick es el nombre actual de QuickSight (ahora Quick Sight, dentro de Quick); el servicio Amazon Glacier de bóvedas no admite clientes nuevos desde el 07/11/2025; Comprehend (modelado de temas, detección de eventos y seguridad de prompts) y Rekognition (vídeo en streaming y análisis masivo de imágenes) cerraron funciones a clientes nuevos el 30/04/2026. 13 siglas nuevas en el glosario (SSML, SOC, BAA, HIPAA, HDFS, RDF, SBOM, CIS, SPICE, SaaS, MLOps, GraphRAG, E/S). |
| 2026-10-02 | Fase 2: categoría Seguridad, identidad y cumplimiento completa con 12 guías más (Audit Manager, CloudHSM, Detective, Directory Service, Firewall Manager, GuardDuty, IAM Identity Center, Network Firewall, RAM, Security Hub, Shield y STS) y 74 preguntas originales (103 de 164). Avisos: Audit Manager sin clientes nuevos desde el 30/04/2026 (alternativa: paquetes de conformidad de AWS Config), Simple AD sin clientes nuevos, y Security Hub dividido en Security Hub CSPM (lo que describen los exámenes) y el nuevo Security Hub de exposiciones. Además: 14 preguntas de CLF-C02 y DVA-C02 añadidas a IAM, Cognito, ACM y CloudWatch (ACM pasa de 4 a 6), sección "Comparativa" añadida a CloudFormation y Systems Manager, y 6 siglas nuevas (SCIM, NIST, RADIUS, OCSF, CSPM, SRT). |
| 2026-10-03 | Fase 2: 34 preguntas originales de CLF-C02, DVA-C02 y AIF-C01 para los servicios de Kopi que no las tenían: API Gateway (+5), Lambda (+6), DynamoDB (+7, una de AIF), S3 (+5), CloudFront (+5, una de AIF), Route 53 (+4) y SES (+2, solo CLF: no está en DVA). Bedrock no necesitaba ninguna (solo está en AIF-C01). Datos contrastados: memoria de Lambda de 128 a 10 240 MB con CPU proporcional (1769 MB = 1 vCPU), respuesta parcial de lote con ReportBatchItemFailures, LSI solo al crear la tabla, carga multiparte desde 100 MB, S3 Bucket Keys (hasta 99 % menos de llamadas a KMS), transferencia gratuita de orígenes de AWS a CloudFront, cuota de API Gateway de 10 000 RPS por cuenta y región. Posición de la respuesta correcta repartida entre A–D (`quiz.js` no baraja las opciones). |
| 2026-10-03 | Fase 2: 20 guías de SAP-C02 con 109 preguntas originales (123 de 164), en tres commits. Redes: Transit Gateway, Direct Connect, Site-to-Site VPN, Global Accelerator y Client VPN. Migración: DMS, SCT, Application Migration Service, Application Discovery Service, Migration Hub, DataSync, Snow Family y Transfer Family. Almacenamiento y DR: Storage Gateway, FSx, Backup y Elastic Disaster Recovery. Otros: CodePipeline, CodeDeploy y Cost and Usage Report. Avisos: Migration Hub, Application Discovery Service y Snowball Edge (toda Snow Family; Snowcone y Snowmobile ya retirados) sin clientes nuevos desde el 07/11/2025 (alternativas: AWS Transform; DataSync, Data Transfer Terminal y Outposts); Application Migration Service renombrado a **AWS Transform MGN** en junio de 2026 (nombre nuevo en `servicios.json` y el anterior como alias, como se hizo con Quick); FSx File Gateway sin clientes nuevos desde el 28/10/2024. Datos contrastados: Transit Gateway hasta 100 Gbps por adjunto de VPC y AZ; Direct Connect dedicado de 1/10/100/400 Gbps y alojado de 50 Mbps a 25 Gbps, MACsec en 10/100/400 Gbps, SLA del 99,99 % con máxima resiliencia; túneles VPN de 1,25 Gbps (5 Gbps los de gran ancho de banda, con Transit Gateway o Cloud WAN); MGN con 2160 horas gratis por servidor; DRS con RPO de segundos y RTO de 5–20 min; CUR 2.0 en Data Exports con esquema fijo. 34 siglas nuevas en el glosario (BGP, ECMP, IPsec, MACsec, VIF, CDC, AS2, iSCSI, NTFS, FOCUS…), aplicadas también a CloudFront, EC2 y VPC. |
| 2026-10-03 | Fase 2: cola "Prioridad 2" completa con 8 guías más (MSK, Keyspaces, ECR, Amplify, Device Farm, X-Ray, Elastic Transcoder y Kinesis Video Streams) y 42 preguntas originales (131 de 164). Avisos: Elastic Transcoder retirado el 13/11/2025 (sustituto: AWS Elemental MediaConvert; su `documentacion` en `servicios.json` apunta al anuncio de retirada) y SDK y demonio de X-Ray en mantenimiento desde el 25/02/2026 (instrumentar con OpenTelemetry/ADOT; el servicio X-Ray sigue soportado). Datos contrastados: filas de Keyspaces de hasta 1 MB; retención de Kinesis Video Streams 0 por defecto; brokers Standard y Express de MSK. 7 siglas nuevas (ADOT, HLS, IVS, MPEG-DASH, OCI, SASL/SCRAM, WebRTC). |
| 2026-10-03 | **Fase 2 completa: 164 de 164.** 33 guías más con 165 preguntas originales, en cinco commits: CodeBuild, CodeArtifact, CodeGuru, WorkSpaces, WorkSpaces Applications (antes AppStream 2.0), WorkSpaces Secure Browser, Pinpoint y Managed Blockchain; los 8 de IoT (Core, Greengrass, SiteWise, Device Defender, Device Management, Events, 1-Click, Things Graph); Kendra, Personalize, Fraud Detector, Timestream y Managed Service for Apache Flink; AgentCore, Nova, Strands Agents, Kiro, AWS Transform y Glue DataBrew; Amazon Q, CloudShell, Connect, Marketplace, Migration Evaluator y Support. Estados contrastados: **retirados** IoT Events (tras el aviso de mayo de 2025), IoT 1-Click y IoT Things Graph (2022, hacia IoT TwinMaker); **fin de soporte** de Pinpoint el 30/10/2026 (canales en End User Messaging), Greengrass V1 el 07/10/2026, Managed Blockchain el 29/09/2027 (sin clientes nuevos desde el 29/10/2026), plugins de IDE de Q Developer el 30/04/2027 (hacia Kiro) y planes Developer, Business y Enterprise On-Ramp el 01/01/2027; **sin clientes nuevos** CodeGuru Reviewer, Fraud Detector, SiteWise Monitor (07/11/2025) y Timestream for LiveAnalytics (20/06/2025); Fleet Hub retirado el 18/10/2025; **renombrado** AppStream 2.0 a WorkSpaces Applications (nombre nuevo y alias). El generador reparte ya la posición de la respuesta correcta. 21 siglas nuevas (VDI, DCV, MCP, LoRaWAN, OPC UA, KPU, SFT, TCO…). Comprobado en navegador: las 164 guías sin desbordamiento a 375 px, con todas sus preguntas, frase e icono. |
| 2026-10-06 | Tarea 4.11 cerrada (**Fase 4 completa**): revisión a mano de las 164 frases por categoría y entre categorías. 22 reescritas para que no valgan para otro servicio: Cognito (clientes) frente a IAM Identity Center (empleados); Amazon Q frente a AWS Transform (Q ya no "moderniza código"); Kinesis Data Streams frente a MSK; Proton frente a Service Catalog; RDS (sin MySQL) frente a Aurora; SES, Pinpoint y SNS (correo, campañas, pub/sub); Management Console, CLI y CloudShell (clics, equipo local, navegador); App Runner frente a Elastic Beanstalk; Artifact frente a Audit Manager; Storage Gateway frente a DataSync; IoT Events frente a Device Defender; y se quitan pistas o nombres de otras cartas en Firewall Manager (WAF, Shield), ECS (Fargate) y Managed Service for Prometheus (PromQL). Revisadas sin cambios las parejas clásicas (SQS/SNS/EventBridge, EBS/EFS/FSx, Athena/Redshift/EMR, CloudTrail/Config/CloudWatch, GuardDuty/Detective/Security Hub, KMS/CloudHSM, Bedrock/Nova…). Filas "En una frase:" de las 22 guías regeneradas con `revisar_texto.py`. |
| 2026-10-06 | Quinta pregunta original para `appflow` (clave de KMS administrada por el cliente), `glue` (CSV a Parquet particionado para abaratar Athena) y `savings-plans` (compromiso hora a hora: exceso bajo demanda y lo no usado se pierde), todas de SAA-C03 y con la respuesta correcta fuera de la A. Ya ningún servicio baja del mínimo de 5 de `CLAUDE.md` (1044 preguntas). |
| 2026-10-06 | **Fase 3 completa** (salvo la 3.6, aplazada por el usuario). Componente común `assets/preguntas.js` (tipos única, múltiple, **ordenar** y **emparejar**; etiqueta ⚠ "Pregunta difícil" con `"dificil": true`; aciertos y **falladas** en el progreso) usado por `quiz.js`, el **simulacro** (`simulacro.html`: reparto por peso de dominio, tres duraciones con el tiempo del examen real, marcar para revisar, corrección y resultado por dominio, historial) y el **repaso de falladas**; página **Mi progreso** (`progreso.html`, noindex). Menú con "Simulacro" y "Mi progreso" en las 169 páginas; botón "Simulacro" en las tarjetas de certificación; duración de cada examen en `certificaciones.json` (`minutos`); campo `dominios` en 15 preguntas compartidas SAA/SAP; dos preguntas de AIF-C01 de los tipos nuevos (`sagemaker-ai-009`, `bedrock-007`). `sitemap.xml` (168 URL, `scripts/generar_sitemap.py`) y `robots.txt` en el repo `arquitechthor.github.io`. Aviso legal (privacidad) actualizado. Las URL largas de las fuentes ya no desbordan en móvil. Probado en Chrome a 1280 px y en iframes de 375 px (sin desplazamiento horizontal). Nueva **Fase 5**: profundización para SAP-C02 (pedido del usuario). |
| 2026-10-06 | Simulacro: la introducción aclara que las preguntas son originales y no del examen real (también en el repaso), y se añade una ficha de la certificación elegida con su descripción (campo nuevo `descripcion` en `certificaciones.json`), el formato del examen oficial y los dominios que evalúa con su peso. |
| 2026-10-08 | **Servicios clave** (pedido por el usuario): campo `clave` en `servicios.json`, tarjeta resaltada (borde degradado y chip ★) y filtro "★ Servicios clave" (`clave=1`) en el catálogo, aviso en la cabecera de la guía escrito por `revisar_texto.py` (que además avisa si falta la sección "A fondo" o hay menos de 2 preguntas difíciles), sección opcional en la plantilla y reglas en `CLAUDE.md`. Primeros servicios clave: **VPC** (IPAM y solapes, VPC compartidas, Transit Gateway con salida e inspección centralizadas y modo appliance, MTU, endpoints a escala, DNS híbrido, tabla de decisión de conectividad) y **Organizations** (evaluación SCP + RCP + IAM, listas de permitidos y excepciones, perímetro de datos, estructura de OU, delegación, fusiones y adquisiciones), con 5 preguntas difíciles de SAP-C02 cada uno (`vpc-010`…`014`, `organizations-010`…`014`, incluida una de emparejar). Siglas nuevas: IPAM, MTU, ABAC. Cuotas comprobadas con la documentación actual. |
| 2026-10-08 | Avisos con fecha vencidos pasados a pasado: `proton` (retirado el 07/10/2026: aviso, meta description, `resumen`, trampas y la pregunta sobre el fin de soporte) e `iot-greengrass` (V1 sin soporte desde el 07/10/2026: aviso, trampas y su pregunta). Quedan Pinpoint (30/10/2026), Managed Blockchain (29/10/2026) y Support (01/01/2027). |
| 2026-10-08 | **S3 pasa a servicio clave** (pedido por el usuario): sección "A fondo" (rendimiento por prefijo y errores 503, acceso entre cuentas y propiedad de objetos, access points y Access Grants, perímetro de datos con Block Public Access de organización, RCP, SCP y endpoints, KMS a gran volumen y Bucket Keys, qué replica y qué no, Replication Time Control, replicación en los dos sentidos y Multi-Region Access Points, Storage Lens, objetos de menos de 128 KB, Batch Operations, cierre de S3 Object Lambda, tabla de decisión) y 5 preguntas difíciles de SAP-C02 (`s3-012`…`016`, una de emparejar). 1061 preguntas. |
| 2026-10-08 | **Lambda pasa a servicio clave** (pedido por el usuario): sección "A fondo" (velocidad de escalado por función y concurrencia reservada/aprovisionada, proteger la base de datos con concurrencia máxima y RDS Proxy, aislamiento por inquilino, SQS/Kinesis a gran volumen con modo aprovisionado, tiempo de visibilidad, fallos parciales e idempotencia, ENI Hyperplane y claves `lambda:VpcIds`, límite de 15 minutos y la excepción de 90 de Lambda Managed Instances (09/2026), durable functions frente a Step Functions, response streaming de 200 MB, CodeDeploy, AppConfig, invocación entre cuentas, code signing, coste y Managed Instances, tabla de decisión) y 5 preguntas difíciles de SAP-C02 (`lambda-013`…`017`, una de emparejar). Sigla nueva: ENI. 1066 preguntas. |
| 2026-10-11 | **Juegos** (pedido por el usuario): el modo funciones sale de `memoria.html` y pasa a ser el juego **Empareja** (`empareja.html` + `assets/empareja.js`: dos columnas a la vista, botón "Empezar" que arranca el tiempo, acierto = parejas / intentos, repaso de fallos al final). Menú desplegable **"Juegos"** (Memoria, Empareja, Clasificación) en las 173 páginas y la plantilla, con submenú dentro del panel en móvil. **Clasificación** (`clasificacion.html` + `assets/clasificacion.js`, noindex) y módulo común `assets/juegos.js`: top 10 por juego, tamaño y modo difícil, 7 niveles comunes, nombre pedido al entrar en el top 10, en `localStorage` `apuntes-aws.clasificacion`. Aviso legal (privacidad), portada (botón Empareja), `sitemap.xml` (+ `empareja.html`) y `CLAUDE.md` actualizados. Probado en navegador a escritorio y 375 px (sin desplazamiento horizontal). |
| 2026-10-12 | **Memoria: tabla de comparación 2×2** (pedido por el usuario) en el marcador pegado: fila 1 la primera carta volteada (servicio y categoría), fila 2 la segunda; categorías en verde/rojo según sean pareja. En modo difícil los nombres salen al voltear la segunda carta. Sin probar en navegador (extensión de Chrome no conectada). |
| 2026-10-12 | **Fase 6: más juegos** (pedida por el usuario): cinco propuestas guardadas con sus tareas: ¿Quién soy? (6.A), Arquitecto (6.B), Supervivencia, Clasificador y Siglas. Orden elegido por el usuario: primero 6.A y después 6.B. |
| 2026-10-13 | **Arquitecto** (Fase 6.B, pedido por el usuario antes que ¿Quién soy?): `arquitecto.html` + `assets/arquitecto.js` + `data/escenarios.json` con 13 escenarios originales (CLF, SAA, DVA, SAP y AIF) y su validador `scripts/revisar_escenarios.py`. Sin puntos ni clasificación; botón **?** por hueco con la categoría; comprobación con explicación por hueco y "Ver la solución"; arrastrar o tocar hueco y ficha; diagrama en rejilla con flechas SVG y lista de pasos en móvil. Menú "Juegos" en las 173 páginas y la plantilla, botón en la portada, aviso legal (privacidad e iconos), `sitemap.xml` y `CLAUDE.md`. Probado en navegador a escritorio y 375 px (sin desplazamiento horizontal ni flechas que crucen nodos). |
| 2026-10-13 | **Arquitecto: solución en PDF A4** (tarea 6.9, pedida por el usuario): `assets/arquitecto-pdf.js` con jsPDF 2.5.2 en local (`assets/vendor/`), botón solo en escenarios resueltos, topes de tamaño en `revisar_escenarios.py`. Revisados a ojo los PDF de los 13 escenarios (todos con la letra al 100 %) y tres escenarios de prueba con todo en el tope (caben al 80-85 %). README, aviso legal y `CLAUDE.md` actualizados. |
| 2026-10-13 | **Escenario SignMad** (pedido por el usuario): inspirado en la arquitectura actual de Xigmad (web estática con Route 53, ACM, CloudFront con función de rutas y S3 privado con OAC; despliegue con CodeCommit, EventBridge, CodeBuild y CloudWatch Logs), con el nombre cambiado y sin identificadores reales. 14 escenarios. `AAAA` (tipo de registro DNS) añadido a las excepciones de siglas del validador. Probado en navegador (sin flechas que crucen nodos) y su PDF cabe al 100 %. |
| 2026-10-13 | **Logo nuevo** (pedido por el usuario): nube azul con cuerno de neón sobre fondo oscuro. Recorte cuadrado de la imagen del usuario regenerando `assets/logo.png` (256), `favicon-192.png`, `apple-touch-icon.png` (180) y `favicon-32.png` con los mismos nombres, así que menú, pie, favicons y PDF de Arquitecto lo usan sin tocar el HTML. |
| 2026-10-16 | **Logo cambiado otra vez** (pedido por el usuario): nube de neón azul y morada con cuerno sobre fondo de código binario (`aws-trainer.png`, 1254 px, ya cuadrada). Regenerados `assets/logo.png` (256), `favicon-192.png`, `apple-touch-icon.png` (180) y `favicon-32.png` con los mismos nombres; sin cambios en el HTML. |
| 2026-10-16 | **IAM, servicio clave** (pedido por el usuario): `"clave": true`, sección "A fondo: temas avanzados" (evaluación de una petición paso a paso, rol frente a política de recurso entre cuentas y *confused deputy*, ABAC con etiquetas de sesión, delegación sin escalada con límites de permisos e `iam:PassRole`, tabla de cuotas y organización sin credenciales permanentes: raíz centralizado con `sts:AssumeRoot`, Roles Anywhere, OIDC, Pod Identity y Access Analyzer) y 5 preguntas difíciles de SAP-C02 (iam-012 a iam-016, una por dominio y dos de complejidad organizativa). Datos contrastados con la documentación actual. Python 3.12 instalado en el equipo (winget, usuario) para `revisar_texto.py`. Probado en navegador (16 preguntas, 5 difíciles, aviso de la cabecera, sin desplazamiento horizontal a 375 px). Tarea 5.2: `iam` hecho. |
| 2026-10-28 | **Tarea 0.9: guías SAP-C03 y DVA-C03** (pedido por el usuario, que también pidió quitar las que se retiran): `certificaciones.json` sin SAP-C02 ni DVA-C02 y con SAP-C03 y DVA-C03 vigentes (dominios, examen, `examenDesde`); `data/fuentes/SAP-C03.txt` y `DVA-C03.txt` (las de C02 se borran; quedan en git); `servicios.json` con el alcance nuevo y 19 servicios nuevos en `pendiente` (Prioridad 6); preguntas migradas: 207 a SAP-C03 en cinco dominios, las de DVA a DVA-C03 y 170 sin certificación por estar su servicio fuera de alcance; escenarios de Arquitecto, chips y meta description de las guías, avisos de las guías que citaban SAP-C02, enlaces a los "Próximamente" nuevos (`revisar_texto.py --escribir`), `sitemap.xml`, README y `CLAUDE.md`. Nota "Examen disponible a partir del…" en la tarjeta y en la ficha del simulacro. |
| 2026-10-28 | **Servicios fuera de los exámenes** (pedido por el usuario): siguen en el sitio salvo los retirados o integrados en otro servicio. Borrados `iot-1-click`, `iot-events`, `iot-things-graph`, `proton`, `pinpoint` y `managed-blockchain` (página, preguntas, icono y entrada; ninguna otra página los enlazaba) y la categoría Blockchain (20 categorías, 177 servicios). `sitemap.xml` regenerado. |
| 2026-10-28 | **Prioridad 6: 4 guías nuevas** (pedidas por el usuario): VPC Lattice, Fault Injection Service y Application Auto Scaling (SAP-C03, 7 preguntas cada una, 2 difíciles en Lattice y 1 en FIS y en Application Auto Scaling) y SAM (DVA-C03, 8 preguntas). Datos contrastados con la documentación actual; icono de su categoría (sin paquete de iconos en este equipo). Enlaces "Próximamente" reapuntados (`--publicado`), `sitemap.xml` (168 URL). La "CLI de SAM" se redacta como "herramienta de línea de comandos `sam`" para que `revisar_texto.py` no la enlace a AWS CLI. Probado en navegador a 375 px (sin desplazamiento horizontal, cuestionarios cargados, sin errores en consola). Pendiente de decisión del usuario: pasar a SAA-C03 las 48 preguntas sin certificación de servicios que siguen en SAA. |
| 2026-10-28 | **Preguntas sin certificación repartidas** (pedido por el usuario): 83 preguntas de servicios que salieron de SAP o DVA pasan a las guías vigentes que incluyen su servicio, si el tema encaja (SAA +48, CLF +63, AIF +12, DVA +5; con `dominios` cuando van a varias). Criterio: AIF solo para preguntas de IA y ML o de gobernanza de datos (Macie), no para las de operaciones (Trusted Advisor, Well-Architected Tool). La dificultad no se usó como filtro: el usuario indica que las preguntas reales de SAA y SAP-C02 son mucho más difíciles que las de este sitio, y se revisará más adelante. Quedan 57 sin certificación (11 servicios fuera de todos los exámenes). |
| 2026-10-28 | **Prioridad 6: 4 guías más** (pedidas por el usuario): Resilience Hub, MemoryDB y Cloud WAN (SAP-C03, 6 preguntas cada una, una difícil en Resilience Hub y otra en Cloud WAN) y Private CA (DVA-C03, 6 preguntas). Siglas nuevas en el glosario: CRL, CSR, OCSP, PKI y SOP. El usuario confirma que las 57 preguntas de los 11 servicios fuera de todos los exámenes se quedan en sus guías, sin certificación, por si una certificación futura las incluye. |
| 2026-10-28 | **Prioridad 6: 5 guías más** (pedidas por el usuario): Security Lake (6 preguntas), Verified Access (5), Verified Permissions (5), Local Zones (5) y Reserved Instances (6), todas de SAP-C03, con una pregunta difícil en cada una de las tres primeras. Sigla nueva en el glosario: SIEM. Quedan 6 de 19. |
| 2026-10-28 | **Prioridad 6 completa** (pedido por el usuario): últimas 6 guías, todas de SAP-C03: Clean Rooms, Cost Categories, Data Lifecycle Manager, CodeCommit (sin aviso: volvió a disponibilidad general el 25/11/2025), Distro for OpenTelemetry y Data Transfer Terminal, con 5 preguntas cada una y una difícil en las seis. Sigla FIS añadida al glosario (faltaba en las guías de Fault Injection Service y Resilience Hub, ya corregidas). 177 de 177 servicios publicados; `sitemap.xml` con 183 URL. |
| 2026-10-29 | **Audio y "Números interesantes" en S3** (pedido por el usuario): audio de NotebookLM antes de "Qué es", campo `audio` en `servicios.json` con chip 🎧 y filtro "🎧 Con audio" (`audio=1`) en "Destacados", y sección "Números interesantes" con seis fichas (durabilidad, disponibilidad, 50 TB, 5 GB por subida, 3.500/5.500 peticiones por prefijo, 10.000 buckets), contrastadas con la documentación de AWS. Nota sobre audios generados con IA en el aviso legal. Probado en navegador (filtro, chip, reproducción del audio, una columna sin desplazamiento horizontal a 375 px). |
| 2026-10-29 | **Audio de S3 recomprimido** (pedido por el usuario): de AAC estéreo a 257 kbps (51,4 MB) a AAC mono a 64 kbps con `+faststart` (13,4 MB, misma duración), con ffmpeg instalado vía winget. Norma de formato para los audios nuevos anotada en "Estado actual". |
| 2026-11-12 | **Tarea 5.1** (pedida por el usuario): criterio de "pregunta difícil" documentado en `CLAUDE.md` (sección "Hard questions and the SAP-C03 deep dive"); la sección "A fondo" de Fase 5 es la misma `a-fondo` de los servicios clave (plantilla y `PLAN.md` alineados). Revisadas a mano las 265 preguntas de SAP-C03 sin marcar: 15 pasan a `"dificil": true` (54 de 304 en total). Las demás no cumplen el criterio (distractores descartables o nivel de Associate). |
| 2026-11-12 | **Comandos de ejemplo en CodeArtifact** (pedido por el usuario, que también usa el sitio para aprender los servicios de su trabajo): sección opcional nueva `id="comandos"` tras "Conceptos clave" con `login` (npm, pip, twine; duración del token, `--dry-run`, permiso `sts:GetServiceBearerToken` en la política de la identidad), token y punto de enlace para Maven/Gradle con `settings.xml`, e instalar y publicar. Datos contrastados con la documentación actual (3 fuentes nuevas) y una trampa de examen más. Estilo `.doc pre` (desplazamiento dentro del bloque); plantilla, `CLAUDE.md` y estructura fija actualizados. Probado en navegador a escritorio y 375 px (sin desplazamiento horizontal de la página, cuestionario cargado). |
| 2026-11-12 | **Bedrock, servicio clave, y cola práctica** (pedidos por el usuario): `"clave": true` en Bedrock, sección "A fondo: temas avanzados" (cuotas, reserva de `max_tokens` y consumo de los tokens de salida, perfiles geográficos y global con sus permisos y el choque con las SCP de regiones, guardrails obligatorios con `bedrock:GuardrailIdentifier`, guardrail de cuenta y política de Bedrock de Organizations, perfiles de inferencia de aplicación para repartir costes, registro de invocaciones, puntos de enlace, tabla de almacenes vectoriales, metadatos para filtrar por usuario y tabla de opciones de consumo), 4 trampas nuevas y 5 preguntas difíciles de SAP-C03 (bedrock-008 a 012, una por dominio). Secciones "Comandos de ejemplo" en Bedrock (`converse`, perfiles, `retrieve-and-generate`), IAM Identity Center (`configure sso`, `sso-session`, perfiles, `sso login`, `export-credentials`) y STS (`get-caller-identity`, `assume-role` exportando variables, perfil con `role_arn`, `decode-authorization-message`). Cola 5.A reordenada según el trabajo del usuario. Datos contrastados con la documentación actual; probado en navegador a 375 px (sin desplazamiento horizontal, cuestionarios cargados, 5 etiquetas ⚠ en Bedrock, sin errores). |
| 2026-11-13 | **Así lo uso en Prompt Quest y Kopi Chess** (pedido por el usuario, junto con las páginas "Aprendizajes de" de arquitechthor.github.io): secciones opcionales nuevas `id="prompt-quest"` y `id="kopi-chess"` (código público, con enlaces a los ficheros en GitHub y al caso de estudio en `arquitechthor.github.io/aprendizajes/`), justo después de "Así lo uso en Kopi" o, si no la hay, antes de "Trampas de examen". Prompt Quest en Bedrock, SQS, Lambda, DynamoDB, S3, CloudFront, EventBridge, CDK y Secrets Manager; Kopi Chess en DynamoDB y API Gateway. Cada "Así lo uso en Kopi" enlaza además a "Aprendizajes de Kopi Tools". `revisar_texto.py --escribir` aplicado a las 10 guías. |
| 2026-11-19 | **Propuestas de SAP-C03 1–4** (pedidas por el usuario): `scripts/revisar_preguntas.py` (sesgo de la opción más larga, enunciados cortos en difíciles, difíciles por dominio frente al simulacro); 53 difíciles reescritas; 51 difíciles nuevas (cola 5.A completa con sus secciones "A fondo", y 11 de costes, resiliencia y operaciones); tareas 5.2 y 5.4 hechas; tres escenarios de Arquitecto de SAP-C03 (`inspeccion-centralizada`, `perimetro-datos`, `activo-activo`); 11 siglas nuevas. Comprobado en Chrome: diagramas sin cruces, las ocho guías a 1200 y 375 px sin desplazamiento horizontal y el simulacro completo de solo difíciles con 75 preguntas. AIF-C01: propuesta de "Conceptos" con Tech Trainer, pendiente de confirmar. |
| 2026-11-20 | **Simulacro con preguntas de Tech Trainer** (paso 4 del plan conjunto de AIF-C01, pedido por el usuario): `data/spider.json` (raíz de Tech Trainer y sus 16 temas con preguntas de AIF-C01) y `simulacro.js` las carga en solo lectura junto a las propias, marcadas con `externo`: no se guardan en `apuntes-aws.progreso` (el repaso de falladas no las trae y el botón solo sale si hay falladas propias), la corrección lleva la etiqueta "Tech Trainer" y enlaza a su ficha, y el texto de disponibles dice cuántas son de allí. AIF-C01 pasa de 98 a 244 preguntas (IA generativa de 5 a 44). Glosario: LLM, RLHF, BLEU, ROUGE, RMSE, CNN y RNN (solo `siglas.json`, sin tocar guías). Aviso legal (sección 4) y `CLAUDE.md`. Probado con un DOM simulado en Node (pool de AIF-C01 y SAA-C03 sin cambios); sin probar en navegador. En local, sirviendo solo este repo, las preguntas de Tech Trainer no cargan: servir la carpeta padre. |
| 2026-11-20 | **Conceptos › AIF-C01** (paso 5 del plan conjunto, pedido por el usuario): página `conceptos-aif-c01.html` con las 16 fichas de Tech Trainer que cubren la AIF-C01 en cuatro bloques (fundamentos, IA generativa, aplicaciones e IA responsable, definidos en `guias` de `data/spider.json`), con nombre, frase y número de preguntas leídos de Tech Trainer por `scripts/generar_conceptos.py` (falla si un tema no está publicado o etiquetado o falta en una de las dos listas; marca las siglas). Accesos al simulacro de AIF-C01, al catálogo filtrado y a la guía oficial, y cómo encaja con Bedrock, SageMaker AI y AgentCore. Menú nuevo "Conceptos ▾" (AIF-C01) entre Catálogo y Juegos en las 189 páginas y la plantilla; estilos `.conceptos-*`; `sitemap.xml` (184 URL); `CLAUDE.md`. Comprobado con Chrome sin interfaz sobre el fichero local: el menú cabe a 770 y 1050 px, las tarjetas se ven bien y a 375 px no hay desplazamiento horizontal. |
