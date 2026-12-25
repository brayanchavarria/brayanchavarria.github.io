# Image Manifest - Registro de fotografías

Registro único de todas las imágenes del portafolio. Ninguna imagen se publica sin una fila completa y aprobada aquí.

Convenciones de nombre y formato: ver `NAMING_CONVENTIONS.md`.

> Las fotografías listadas abajo son **espacios reservados**, no imágenes existentes. Brayan selecciona cada fotografía; la cantidad de imágenes de galería es orientativa y puede reducirse o ampliarse.

## Estados

`Pendiente de selección` → `Seleccionada` → `Optimizada` → `Permiso verificado` → `Aprobada para publicar` → `Publicada` · (`No publicar`)

## Campos de registro

| Campo | Descripción |
|---|---|
| ID | Identificador interno (`IMG-###`) |
| Archivo | Nombre exacto del archivo |
| Carpeta | Ruta dentro de `public/images/` |
| Uso | Página o sección donde aparecerá |
| Descripción | Qué debe mostrar (lo define Brayan) |
| Autoría | Quién tomó la fotografía |
| Permiso | Propia / autorizada por… / pendiente |
| Personas identificables | No / Sí (con autorización) / Sí (sin autorización → no publicar) |
| Menores | No / Sí → no publicar salvo autorización formal |
| Alt ES / Alt EN | Texto alternativo en ambos idiomas |
| Estado | Ver estados arriba |

---

## 1. Lista de imágenes pendientes

### Perfil - `public/images/profile/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-001 | `brayan-portrait.webp` | `public/images/profile/` | Inicio (foto principal) | Sí | Pendiente de selección |
| IMG-002 | `brayan-about.webp` | `public/images/profile/` | Página *Sobre mí* | Recomendada | Pendiente de selección |

### Página «Sobre mí» - `public/images/profile/`

Fotografías que podrían acompañar la biografía (`src/content/profile/es/sobre-mi.md`), según la propuesta de `docs/about-page-plan.md`. **Solo se usarán si existe una fotografía real que encaje**; si no existe, el bloque funciona solo con texto.

| ID | Archivo | Carpeta | Bloque / párrafo | Qué podría mostrar | Obligatoria | Precauciones | Estado |
|---|---|---|---|---|---|---|---|
| IMG-002 | `brayan-about.webp` | `public/images/profile/` | 00 Introducción (P1) | Retrato de Brayan, distinto al de inicio si es posible | Sí | - | Pendiente de selección |
| IMG-101 | `about-school.webp` | `public/images/profile/` | 01 Origen y formación (P2) | Etapa escolar o graduación de bachillerato | Opcional | Compañeros identificables o menores en la foto | Pendiente de selección |
| IMG-102 | `about-oportunidades.webp` | `public/images/profile/` | 01 Programa Oportunidades (P3) | Brayan en actividad del Programa Oportunidades / FGK | Opcional | Permiso de la Fundación para uso de su marca o eventos | Pendiente de selección |
| IMG-103 | `about-growth.webp` | `public/images/profile/` | 02 Evolución personal (P4-P5) | Brayan participando o hablando en una actividad (proyecto, curso, voluntariado u organización) | Opcional | Terceros identificables | Pendiente de selección |
| IMG-104 | `about-sesori.webp` | `public/images/profile/` | 02b Raíces: Sesori (P6-P7) | Paisaje o lugar de Sesori (formato horizontal amplio, ≥ 2000 px de ancho) | Recomendada | Evitar casas o personas identificables; no mostrar a la familia sin su acuerdo | Pendiente de selección |
| IMG-105 | `about-technology.webp` | `public/images/profile/` | 03 Intereses tecnológicos (P9) | Brayan trabajando con equipo, código, redes o diseño | Opcional | Pantallas sin datos privados ni credenciales | Pendiente de selección |
| IMG-106 | `about-research.webp` | `public/images/profile/` | 04 Investigación (P10) | Exposición o trabajo de investigación | Opcional | Reutilizar `research/{slug}/presentation.webp` si ya existe; no mostrar datos de participantes | Pendiente de selección |
| IMG-107 | *(reutilizar)* `cover.webp` | `public/images/experiences/susi-2026/` | 04 Participación - SUSI 2026 (P11) | Misma portada de la experiencia SUSI (IMG-010) | Opcional | No duplicar el archivo | Depende de IMG-010 |
| IMG-108 | `about-future.webp` | `public/images/profile/` | 05 Hacia dónde quiero ir (F1-F5) | Brayan en una actividad de enseñanza, voluntariado o comunidad que represente la proyección | Opcional | Menores y participantes: no publicar sin autorización | Pendiente de selección |

> Los bloques 02c «Todo suma» y 06 «Frase de cierre» se diseñan solo con tipografía; no requieren fotografía.

### Sitio - `public/images/site/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-003 | `og-image.jpg` | `public/images/site/` | Vista previa al compartir en redes (1200×630, JPG por compatibilidad) | Recomendada | Pendiente (se puede diseñar con la identidad Forest Editorial y tu retrato aprobado) |

### Experiencias - `public/images/experiences/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-010 | `cover.webp` | `public/images/experiences/susi-2026/` | Portada SUSI 2026 | Sí | Pendiente de selección |
| IMG-131 | `amherst-college.webp` | `public/images/experiences/susi-2026/` | Amherst College (Massachusetts) | Opcional | Pendiente de selección |
| IMG-132 | `umass-amherst.webp` | `public/images/experiences/susi-2026/` | University of Massachusetts Amherst (Massachusetts) | Opcional | Pendiente de selección |
| IMG-133 | `harvard.webp` | `public/images/experiences/susi-2026/` | Harvard University (Massachusetts) | Opcional | Pendiente de selección |
| IMG-134 | `mit.webp` | `public/images/experiences/susi-2026/` | Massachusetts Institute of Technology, MIT (Massachusetts) | Opcional | Pendiente de selección |
| IMG-135 | `mount-holyoke.webp` | `public/images/experiences/susi-2026/` | Mount Holyoke College (Massachusetts) | Opcional | Pendiente de selección |
| IMG-136 | `john-jay-college.webp` | `public/images/experiences/susi-2026/` | John Jay College of Criminal Justice (Nueva York) | Opcional | Pendiente de selección |
| IMG-137 | `msu-denver.webp` | `public/images/experiences/susi-2026/` | Metropolitan State University of Denver (Colorado) | Opcional | Pendiente de selección |
| IMG-138 | `daniels-park.webp` | `public/images/experiences/susi-2026/` | Daniels Park: servicio y restauración del hábitat (Colorado) | Opcional | Pendiente de selección |
| IMG-139 | `oas.webp` | `public/images/experiences/susi-2026/` | Organización de los Estados Americanos, OEA (Washington, D. C.) | Opcional | Pendiente de selección |
| IMG-140 | `not-bread-alone.webp` | `public/images/experiences/susi-2026/` | Servicio comunitario en Not Bread Alone (Amherst) | Opcional | Pendiente de selección |
| IMG-141 | `lorraines-soup-kitchen.webp` | `public/images/experiences/susi-2026/` | Servicio comunitario en Lorraine’s Soup Kitchen (Chicopee) | Opcional | Pendiente de selección |
| IMG-142 | `group-01.webp` | `public/images/experiences/susi-2026/` | Intercambio cultural y convivencia del grupo ITD | Opcional | Pendiente de selección |
| IMG-143 | `host-family.webp` | `public/images/experiences/susi-2026/` | Familia anfitriona | Opcional | Pendiente de selección. **Requiere permiso expreso de la familia** antes de publicar |
| IMG-020 | `cover.webp` | `public/images/experiences/aiesec/` | Portada AIESEC | Sí | Pendiente de selección |
| IMG-021 | `gallery-01.webp` … `gallery-03.webp` | `public/images/experiences/aiesec/` | Galería AIESEC | Opcional | Pendiente de selección |
| IMG-030 | `cover.webp` | `public/images/experiences/programa-oportunidades-fgk/` | Portada Programa Oportunidades / FGK | Sí | Pendiente de selección |
| IMG-031 | `gallery-01.webp` … `gallery-03.webp` | `public/images/experiences/programa-oportunidades-fgk/` | Galería | Opcional | Pendiente de selección |
| IMG-040 | `cover.webp` | `public/images/experiences/aflatoun/` | Portada Aflatoun | Sí | Pendiente de selección |
| IMG-041 | `activity-01.webp` … `activity-03.webp` | `public/images/experiences/aflatoun/` | Actividades (revisar menores) | Opcional | Pendiente de selección |
| IMG-050 | `cover.webp` | `public/images/experiences/save-the-children/` | Portada Save the Children | Sí | Pendiente de selección |
| IMG-051 | `activity-01.webp` … `activity-03.webp` | `public/images/experiences/save-the-children/` | Actividades (revisar menores) | Opcional | Pendiente de selección |
| IMG-060 | `cover.webp` | `public/images/experiences/semillero-ugb/` | Portada Semillero UGB | Sí | Pendiente de selección |
| IMG-061 | `gallery-01.webp` … `gallery-03.webp` | `public/images/experiences/semillero-ugb/` | Galería | Opcional | Pendiente de selección |
| IMG-110 | `cover.webp` | `public/images/experiences/upnfm-2025/` | Portada UPNFM 2025: ceremonia de clausura de la feria (banderas de la UGB y de El Salvador) | Sí | Aprobada para publicar (fotos propias de Brayan; alt en español listo) |
| IMG-111 | `presentation.webp` | `public/images/experiences/upnfm-2025/` | Brayan con el póster de la investigación (reutilizada como portada de la investigación) | Opcional | Aprobada para publicar (fotos propias de Brayan; alt en español listo) |
| IMG-112 | `gallery-01.webp` | `public/images/experiences/upnfm-2025/` | Visita técnica en la Universidad Nacional Autónoma de Honduras (banderas de El Salvador y Guatemala) | Opcional | Aprobada para publicar (fotos propias de Brayan; alt en español listo) |
| IMG-113 | `diploma.webp` | `public/images/experiences/upnfm-2025/` | Diploma de participación de la UPNFM (Feria Interuniversitaria Internacional Expociencia 2025) | Opcional | Aprobada para publicar (publicación autorizada por la UPNFM según Brayan) |

### Investigación - `public/images/research/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-070 | *(reutilizar)* `presentation.webp` | `public/images/experiences/upnfm-2025/` | Portada de la investigación: se reutiliza IMG-111, sin duplicar | Sí | Depende de IMG-111 |
| IMG-071 | `presentation.webp` | `public/images/research/mental-health-sesori-2025/` | Otra exposición del estudio (p. ej. CIE-UGB), si existe | Opcional | Pendiente de selección |
| IMG-072 | `poster.webp` | `public/images/research/mental-health-sesori-2025/` | Archivo digital del póster (si es publicable y los coautores lo autorizan) | Opcional | Pendiente de selección |
| IMG-073 | `award.webp` | `public/images/research/mental-health-sesori-2025/` | Reconocimiento (solo si se confirma) | Opcional | Pendiente de selección |
| IMG-080 | `cover.webp` | `public/images/research/psychology-study-2026/` | Portada investigación 2026 | Sí | Pendiente de selección |
| IMG-081 | `presentation.webp` | `public/images/research/psychology-study-2026/` | Exposición del estudio | Opcional | Pendiente de selección |
| IMG-082 | `poster.webp` | `public/images/research/psychology-study-2026/` | Póster académico | Opcional | Pendiente de selección |
| IMG-083 | `award.webp` | `public/images/research/psychology-study-2026/` | Reconocimiento (solo si se confirma) | Opcional | Pendiente de selección |

### Proyectos - `public/images/projects/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-090 | `cover.webp` | `public/images/projects/chibi-animation/` | Portada del proyecto de animación (en evaluación) | Sí, si se publica | Pendiente de selección |
| IMG-091 | `screenshot-01.webp` … `screenshot-04.webp` | `public/images/projects/chibi-animation/` | Fotogramas / capturas | Opcional | Pendiente de selección |

> Otros proyectos (programación, redes, ciberseguridad, diseño gráfico): se crearán sus carpetas cuando confirmes cuáles se incluirán.

### Blog - `public/images/blog/`

Sin imágenes previstas hasta definir los primeros artículos. Cada artículo usará `public/images/blog/{slug}/cover.webp`.

---

## 2. Registro detallado (completar al seleccionar cada foto)

| ID | Archivo | Carpeta | Descripción | Autoría | Permiso | Personas identificables | Menores | Alt ES | Alt EN | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| IMG-001 | `brayan-portrait.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-002 | `brayan-about.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-101 | `about-school.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-102 | `about-oportunidades.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-103 | `about-growth.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-104 | `about-sesori.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-105 | `about-technology.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-106 | `about-research.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-108 | `about-future.webp` | `profile/` | | | | | | | | Pendiente de selección |
| IMG-010 | `cover.webp` | `experiences/susi-2026/` | | | | | | | | Pendiente de selección |
| IMG-020 | `cover.webp` | `experiences/aiesec/` | | | | | | | | Pendiente de selección |
| IMG-030 | `cover.webp` | `experiences/programa-oportunidades-fgk/` | | | | | | | | Pendiente de selección |
| IMG-040 | `cover.webp` | `experiences/aflatoun/` | | | | | | | | Pendiente de selección |
| IMG-050 | `cover.webp` | `experiences/save-the-children/` | | | | | | | | Pendiente de selección |
| IMG-060 | `cover.webp` | `experiences/semillero-ugb/` | | | | | | | | Pendiente de selección |
| IMG-110 | `cover.webp` | `experiences/upnfm-2025/` | Ceremonia de clausura de la feria: grupo en el escenario con banderas de la UGB y de El Salvador | Brayan Chavarría (celular) | Propia; personas del grupo y coautores con autorización (confirmado por Brayan, 2026-12-24) | Sí (grupo de unas 15 personas) | Por confirmar | Con compañeros y docentes en el escenario de la ceremonia de clausura de la feria, sosteniendo las banderas de la Universidad Gerardo Barrios y de El Salvador. | Pendiente (traducción) | Aprobada para publicar |
| IMG-111 | `presentation.webp` | `experiences/upnfm-2025/` | Brayan sosteniendo el póster de la investigación frente a un edificio | Brayan Chavarría (celular) | Propia; personas del grupo y coautores con autorización (confirmado por Brayan, 2026-12-24) | Sí (Brayan; nombres de coautores legibles en el póster) | No | Sostengo el póster de nuestra investigación sobre salud mental en el distrito de Sesori. | Pendiente (traducción) | Aprobada para publicar |
| IMG-112 | `gallery-01.webp` | `experiences/upnfm-2025/` | Visita técnica (Universidad Nacional Autónoma de Honduras): grupo en las gradas de un estadio con banderas de El Salvador y Guatemala | Brayan Chavarría (celular) | Propia; personas del grupo y coautores con autorización (confirmado por Brayan, 2026-12-24) | Sí (grupo de unas 15 personas) | Por confirmar | Con estudiantes y docentes en las gradas del estadio durante la visita técnica a la Universidad Nacional Autónoma de Honduras, con las banderas de El Salvador y Guatemala. | Pendiente (traducción) | Aprobada para publicar |
| IMG-113 | `diploma.webp` | `experiences/upnfm-2025/` | Diploma de participación, fechado en Tegucigalpa el 25 de septiembre de 2025 | UPNFM (documento); digitalización aportada por Brayan | Publicación autorizada (confirmado por Brayan, 2026-12-24) | Contiene firmas y sellos oficiales | No | Diploma de participación que me otorgó la Universidad Pedagógica Nacional Francisco Morazán en la Feria Interuniversitaria Internacional Expociencia 2025. | Pendiente (traducción) | Aprobada para publicar |
| IMG-070 | (reutiliza IMG-111) | `experiences/upnfm-2025/` | Ver IMG-111 | | | | | | | Depende de IMG-111 |
| IMG-080 | `cover.webp` | `research/psychology-study-2026/` | | | | | | | | Pendiente de selección |
| IMG-090 | `cover.webp` | `projects/chibi-animation/` | | | | | | | | Pendiente de selección |

Añadir una fila por cada imagen de galería cuando se seleccione.

## 3. Lista de verificación antes de subir una imagen

- [ ] Nombre y carpeta según `NAMING_CONVENTIONS.md`
- [ ] WebP optimizado, ancho y peso dentro de lo recomendado
- [ ] Metadatos EXIF/GPS eliminados
- [ ] Autoría y permiso registrados
- [ ] Sin menores ni terceros identificables sin autorización
- [ ] Alt en español y en inglés
- [ ] Original en alta resolución respaldado fuera del repositorio
