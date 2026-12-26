# Content Gaps - Información pendiente por sección

Lista de lo que falta para redactar cada sección. Se basa en `CONTENT_INVENTORY.md`; los datos allí mencionados se consideran **sin verificar** hasta que Brayan los confirme.

Marcar `[x]` cuando el dato esté confirmado y registrado en el archivo de contenido correspondiente.

---

## 0. Decisiones técnicas y de proyecto

- [x] Repositorio confirmado: `brayanchavarria/brayanchavarria.github.io` (renombrado el 2026-12-24).
- [x] Sin Tailwind CSS: CSS propio con variables (decisión del 2026-12-24).
- [x] Sin MDX: Markdown puro (decisión del 2026-12-24).
- [x] Sección «Experiencias internacionales» renombrada a **«Trayectoria destacada»** (2026-12-24): agrupará SUSI 2026, la Feria Interuniversitaria Internacional Expociencia 2025 en la UPNFM (Honduras) y futuras participaciones. Ver `ARCHITECTURE.md` y `CONTENT_INVENTORY.md`.
- [x] Ubicación de «Trayectoria destacada» (2026-12-24): tercera sección de la navegación principal, después de *Sobre mí*; en la barra superior puede mostrarse como «Trayectoria». Ver `ARCHITECTURE.md`.
- [x] Menú superior (2026-12-25): Inicio, Sobre mí, Formación, Trayectoria, Investigación, Proyectos, Blog y Contacto.
- [x] Base de la página «Formación» creada en borrador (2026-12-25): cuatro formaciones con página propia y lista de programas, en `src/content/education/es/`.
- [ ] «Formación»: fechas exactas, logos o diplomas (con permiso) y descripción para buscadores.
- [x] «Formación»: Instituto Nacional de Sesori completo, con texto y fotos IMG-211 a IMG-214 (2026-12-25). El diploma de bachiller usa otro nombre: «Bachiller Técnico Vocacional Comercial, Opción Contaduría».
- [x] «Formación»: Programa Oportunidades completo, con texto, enlace externo y fotos IMG-215 a IMG-220 (2026-12-25).
- [ ] «Formación»: confirmar el permiso de las personas de la galería de Programa Oportunidades (IMG-216 a IMG-220) y de las fotos IMG-212 e IMG-213 del Instituto, antes del push.
- [ ] «Formación»: institución de Global Citizens Challenge.
- [ ] Confirmar descriptor de marca definitivo (actual provisional: *Technology · Research · Creativity · Leadership*).
- [ ] Aprobar slugs provisionales (ver `NAMING_CONVENTIONS.md` §2).

## 1. Inicio

- [x] Fotografía principal (IMG-001): retrato sin fondo recibido el 2026-12-25.
- [x] Segunda fotografía (IMG-208) para el círculo del bloque verde: recibida el 2026-12-25.
- [x] Datos del bloque verde: 21 años, 7.º ciclo en la UGB, trayectoria 2023-2027 (Brayan, 2026-12-25).
- [ ] Frase de presentación / titular (redactada o aprobada por Brayan).
- [ ] Qué experiencias, proyectos e investigaciones destacar (`featured`).
- [x] Textos de la banda arena y de las tres tarjetas: definidos por Brayan el 2026-12-25, en `src/i18n/ui.ts`.
- [x] SUSI 2026, UPNFM 2025 y los dos estudios publicados (2026-12-25). Los enlaces de «Sobre mí» funcionan en el sitio construido.
- [x] Datos públicos para «Contacto» (2026-12-25): correo, LinkedIn y CV. Sin teléfono, dirección exacta ni DUI.

## 2. Sobre mí

- [x] Biografía extendida en español - recibida el 2026-12-18, guardada en `src/content/profile/es/sobre-mi.md` (borrador).
- [x] Aprobación final del texto (`approval.textApproved`) - Brayan, 2026-12-25.
- [x] Biografía breve (`shortBio`) - recibida el 2026-12-24, en el frontmatter de `sobre-mi.md`.
- [x] Descripción SEO (`seoDescription`) - recibida el 2026-12-24, en el frontmatter de `sobre-mi.md`.
- [x] Mención del Lic. Héctor Argueta - aprobada por Brayan el 2026-12-24.
- [x] ESIT - se muestra la sigla: «Escuela Superior de Innovación y Tecnología (ESIT)» (2026-12-24).
- [x] Párrafo de investigación - redacción aprobada con la expresión «proyectos de investigación» (2026-12-24).
- [ ] Decidir si se muestran fechas en la página (año de ingreso a la UGB, año de bachillerato); el texto actual no las incluye y no es obligatorio.
- [ ] Aprobar la propuesta visual (`docs/about-page-plan.md`), en especial el orden de bloques y las citas destacadas.
- [ ] Formación UGB: nombre oficial de la carrera, año de inicio, estado actual (en curso / ciclo / egresado).
- [ ] Formación en ciberseguridad: nombre oficial, institución, modalidad y fechas.
- [ ] Otras formaciones o certificaciones que quieras incluir (nombre, institución, fecha).
- [ ] Idiomas y nivel, si deseas mostrarlos.
- [ ] Habilidades técnicas y creativas que quieras listar (solo las que puedas respaldar).
- [x] Fotografía de «Sobre mí» (IMG-002): se reutiliza el retrato IMG-001 (2026-12-25).

## 3. Experiencias

### Trayectoria destacada - Feria Interuniversitaria Internacional Expociencia 2025 (UPNFM, Honduras)
- [x] Relación con EXPOCIENCIA 2025: **mismo evento** que la participación en la UPNFM (confirmado por Brayan, 2026-12-24).
- [x] Nombre oficial del evento: «Feria Interuniversitaria Internacional Expociencia 2025», tal como figura en el diploma (decidido por Brayan, 2026-12-24). Reemplaza el nombre usado antes en los textos.
- [x] Fechas: 23 al 27 de septiembre de 2025.
- [x] Tipo de participación: representación de la Universidad Gerardo Barrios y de El Salvador; presentación del proyecto de investigación sobre salud mental en el distrito de Sesori.
- [x] Texto descriptivo recibido - borrador en `src/content/experiences/es/upnfm-2025.md`.
- [x] Evidencia documental recibida (2026-12-24): diploma de participación otorgado por la UPNFM (Facultad de Ciencias de la Educación), fechado en Tegucigalpa el 25 de septiembre de 2025. Se publica en la galería (IMG-113): Brayan confirmó que tienen permiso para publicarlo.
- [x] Nombre de la universidad: **«Universidad Pedagógica Nacional Francisco Morazán»** (confirmado por Brayan, 2026-12-24). Corregido en los textos de UPNFM 2025 y de la investigación.
- [x] Estudio presentado: «Diagnóstico del estado de salud mental y preferencias de acceso a la información de los habitantes del distrito de Sesori, municipio San Miguel Norte» (confirmado, 2026-12-24).
- [x] Ciudad: Tegucigalpa, Honduras.
- [x] Aprobación del texto para publicar (Brayan, 2026-12-25).
- [x] Fotografías recibidas (2026-12-24): IMG-110 portada, IMG-111 con el póster, IMG-112 galería.
- [x] Autoría y permiso de las fotos: tomadas por Brayan con su celular; publicación autorizada (confirmado, 2026-12-24).
- [x] Texto alternativo en español de las tres fotos, en primera persona (redactado por encargo de Brayan, 2026-12-24); descripciones: IMG-110 ceremonia de clausura, IMG-112 visita técnica en la Universidad Nacional Autónoma de Honduras.
- [x] Visita técnica: Universidad Nacional Autónoma de Honduras (UNAH), confirmado por Brayan (2026-12-24).

### SUSI 2026 (parte de «Trayectoria destacada»)
- [x] Borrador extenso recibido (2026-12-24): `src/content/experiences/es/susi-2026.md` (`draft: true`, `highlight: true`).
- [x] Programa e instituto: SUSI for Student Leaders, Institute for Training and Development (ITD).
- [x] Fechas: 3 de julio al 7 de agosto de 2026.
- [x] Temática: Participación Ciudadana.
- [x] Lista de lugares e instituciones revisada por Brayan (tabla de la sección 16 del borrador).
- [x] Aprendizajes generales (secciones 14, 15 y 18 del borrador).
- [x] `description` breve para tarjetas y buscadores (texto de Brayan, 2026-12-25).
- [x] Certificado oficial (IMG-131): confirma el nombre oficial «Study of the U.S. Institute for Student Leaders on Civic Engagement at the Institute for Training and Development» y las fechas. Datos marcados como verificados y publicación autorizada (Brayan, 2026-12-25).
- [x] Fotografías recibidas (2026-12-25): 75 imágenes en uso, en WebP y sin metadatos (IMG-010 e IMG-131 a IMG-207; IMG-162, IMG-179 e IMG-202 retiradas por decisión de Brayan).
- [x] Familia anfitriona: autorización por correo electrónico para IMG-200 e IMG-201 (confirmado por Brayan, 2026-12-25).
- [x] Lugares confirmados: Capitolio de Colorado (IMG-157), Red Rocks (IMG-159) y Museo de Historia Natural de Nueva York (IMG-149).
- [x] Selección cerrada (2026-12-25): se conserva `session-01`; `service-01` pasó a `lorraines-soup-kitchen-03`; de UMass Amherst solo se usa la foto del letrero.
- [x] Permisos: Brayan confirmó la autorización de las personas que aparecen en todas las fotos en uso (2026-12-25).
- [x] Fotos enlazadas en su sección, con textos alternativos en primera persona.
- [x] Autoría de las fotos: Brayan Chavarría (archivo personal); dato interno, sin crédito visible en la página (2026-12-25).
- [ ] Traducción de los textos alternativos al inglés.
- [ ] Detalles opcionales para ampliar el texto (antes en la sección 19 del borrador):
  - [ ] Nombre oficial de cada actividad académica, conferencia, taller y debate.
  - [ ] Facilitadores, docentes y conferencistas.
  - [ ] Sede principal del programa y fechas de estancia en cada lugar.
  - [ ] Cronología completa del recorrido.
  - [ ] Otros lugares visitados (museos, instituciones, espacios culturales).
  - [ ] Actividades concretas en Not Bread Alone.
  - [ ] Actividades concretas en Lorraine’s Soup Kitchen.
  - [ ] Tareas en Daniels Park (restauración del hábitat).
  - [ ] Familia anfitriona: datos solo si se desea publicar y hay autorización.
  - [ ] Compañeros y personas mencionadas, con su consentimiento.
  - [ ] Actividades culturales y presentaciones de cada país.
  - [ ] Momentos personales especialmente significativos.
  - [ ] Aprendizajes específicos de las sesiones de Participación Ciudadana.
  - [ ] Reconocimientos, certificados y materiales recibidos al finalizar.
- [x] Sección 19 retirada del texto público (2026-12-25).

### AIESEC
- [ ] Nombre oficial de cada rol, comité/sede y periodo.
- [ ] Responsabilidades confirmadas.
- [ ] Resultados verificables (si existen).
- [ ] Fotografías (IMG-020, IMG-021).

### Programa Oportunidades / FGK
- [ ] Nombre oficial del programa y de la organización.
- [ ] Tu vinculación (beneficiario, participante, voluntario, etc.) y periodo.
- [ ] Qué contenido es publicable.
- [ ] Fotografías (IMG-030, IMG-031).

### Aflatoun
- [ ] Rol y periodos (se mencionaron 2024 y 2025 - confirmar).
- [ ] Actividades realizadas.
- [ ] Alcance (se mencionaron cuatro instituciones públicas - confirmar si se publica el número y los nombres).
- [ ] Fotografías sin menores identificables o con autorización (IMG-040, IMG-041).

### Save the Children
- [ ] Nombre del programa, rol y fechas (se mencionaron cuatro meses y ocho estudiantes - confirmar).
- [ ] Tareas realizadas.
- [ ] Permiso de la organización para mencionarla y publicar imágenes.
- [ ] Fotografías (IMG-050, IMG-051).

### Semillero UGB
- [ ] Nombre oficial, periodo y funciones.
- [ ] Proyectos asociados (enlazar con Investigación).
- [ ] Fotografías (IMG-060, IMG-061).

## 4. Investigación

### Investigación 2025 - Salud mental en Sesori (`mental-health-sesori-2025`)
- [x] Título - recibido el 2026-12-24. Borrador: `src/content/research/es/mental-health-sesori-2025.md`.
- [x] Título oficial: «Diagnóstico del estado de salud mental y preferencias de acceso a la información de los habitantes del distrito de Sesori, municipio San Miguel Norte» (confirmado por Brayan, 2026-12-24; el póster usa una forma abreviada).
- [x] Periodo: enero - junio de 2025.
- [x] Metodología e instrumento: cuantitativo, exploratorio y descriptivo; cuestionarios estructurados digitales y presenciales.
- [x] Muestra: 390 participantes (población adulta del distrito de Sesori).
- [x] Presentaciones: CIE-UGB (nacional) y Feria Interuniversitaria Internacional Expociencia 2025, UPNFM, Tegucigalpa (internacional).
- [x] Autores (con consentimiento, confirmado por Brayan): Esmeralda Isabel Cruz Roldán, Edgar Arnoldo Campillo Orellana, Francisca del Carmen Bonilla Argueta y Brayan Audiel Chavarría Romero; docente: Laura Noemí Chavarría de Cócar.
- [x] Asesora: maestra Laura Noemí Chavarría de Cócar. Nombre de Brayan en la lista de autores: «Brayan Audiel Chavarría Romero» (2026-12-24).
- [x] Rol de Brayan: uno de los autores (2026-12-24).
- [x] Resultados cuantitativos autorizados (2026-12-25): cuatro síntomas y cuatro barreras, tomados del brochure.
- [x] Reconocimiento: segundo lugar, categoría Ciencias de la Salud, 4.º Concurso de Investigación Estudiantil (CIE-UGB), 18 de junio de 2025. Evidencia: diploma en IMG-073.
- [x] Datos de la entrada confirmados como correctos (Brayan, 2026-12-25).
- [x] Fotografías del CIE-UGB recibidas y aprobadas: IMG-071, IMG-073 e IMG-074 (2026-12-25).
- [ ] Vínculo con el Semillero de Investigación UGB.
- [x] Mención a los casos de suicidio: se mantiene como está (decidido por Brayan, 2026-12-25).
- [x] Documento publicable (2026-12-25): brochure en PDF. La investigación completa no se publica.
- [x] Código QR del brochure: abre el póster del estudio y se queda (comprobado por Brayan, 2026-12-25).
- [x] Portada: se reutiliza la foto con el póster (IMG-111).

### Investigación 2026 - Apoyo psicológico en Sesori (`psychology-support-sesori-2026`)
- [x] Título, periodo (febrero - junio de 2026), metodología, muestra (277), resultados y brochure (2026-12-25).
- [x] Autores: los cinco integrantes del brochure (2026-12-25).
- [x] Consentimiento de los cuatro coautores para publicar sus nombres (confirmado por Brayan, 2026-12-25).
- [ ] Asesor, si lo hubo.
- [x] Texto aprobado (2026-12-25).
- [ ] Actualizar el CV con las fechas de las páginas (decidido por Brayan, 2026-12-25): estudio de 2025, enero a junio; estudio de 2026, febrero a junio.
- [x] Reconocimiento: Mención Honorífica, modalidad de póster, Expociencia Estudiantil 2026 (UGB, 16 de junio de 2026). Evidencia: diploma (IMG-083).
- [x] Presentación ante el jurado: individual, a cargo de Brayan (2026-12-25).
- [x] Fotografías recibidas (2026-12-25): IMG-080 a IMG-083. Correos del póster difuminados.
- [x] Permiso de la persona del jurado que aparece de perfil en IMG-081 (confirmado por Brayan, 2026-12-25).
- [x] Muestreo: «aleatorio simple», decidido por Brayan (2026-12-25). El póster dice «por conveniencia».

## 5. Proyectos

- [ ] Lista de proyectos a incluir (programación, redes, ciberseguridad, diseño gráfico, animación 3D/Blender, comunicación visual).
- Para **cada** proyecto:
  - [ ] Nombre, objetivo y contexto (personal, curso, institución).
  - [ ] Contribución individual (si fue en equipo).
  - [ ] Herramientas usadas.
  - [ ] Resultado.
  - [ ] Capturas, enlaces (repositorio, demo, video) y permisos.
- [ ] Animación chibi (en evaluación): decidir si se publica, nombre del proyecto, curso/contexto, tu aporte, herramientas, permisos de coautores. Nota: al estar inspirada en una obra con derechos de terceros, conviene usar solo material original propio.

## 6. Blog

- [ ] Decidir si el blog se lanza con el sitio o después.
- [ ] Primeros temas y artículos (redactados por Brayan).

## 7. Contacto

- [x] Correo público: brayanchavarriaromero@gmail.com (2026-12-25).
- [x] URL de LinkedIn: la del CV, linkedin.com/in/brayanchavarria (2026-12-25).
- [ ] GitHub: no se muestra por ahora, hasta que haya proyectos que enseñar (decisión de Brayan, 2026-12-25).
- [ ] Otras redes que quieras mostrar.
- [x] CV público en español: `public/documents/cv/brayan-chavarria-cv-es.pdf` (2026-12-25). Revisado: sin dirección exacta, teléfono ni DUI.
- [ ] CV público en inglés.

## 8. Traducción al inglés

- [ ] Se traducirá cada sección después de aprobar el texto en español.
- [ ] Definir quién revisa la traducción final.
