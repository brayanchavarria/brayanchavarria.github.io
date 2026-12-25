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
| IMG-107 | *(reutilizar)* `cover.webp` | `public/images/experiences/susi-2026/` | 04 Participación - SUSI 2026 (P11) | Misma portada de la experiencia SUSI (IMG-010) | Opcional | No duplicar el archivo | Disponible (IMG-010 aprobada) |
| IMG-108 | `about-future.webp` | `public/images/profile/` | 05 Hacia dónde quiero ir (F1-F5) | Brayan en una actividad de enseñanza, voluntariado o comunidad que represente la proyección | Opcional | Menores y participantes: no publicar sin autorización | Pendiente de selección |

> Los bloques 02c «Todo suma» y 06 «Frase de cierre» se diseñan solo con tipografía; no requieren fotografía.

### Sitio - `public/images/site/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-003 | `og-image.jpg` | `public/images/site/` | Vista previa al compartir en redes (1200×630, JPG por compatibilidad) | Recomendada | Pendiente (se puede diseñar con la identidad Forest Editorial y tu retrato aprobado) |

### Experiencias - `public/images/experiences/`

| ID | Archivo | Carpeta | Uso | Obligatoria | Estado |
|---|---|---|---|---|---|
| IMG-010 | `cover.webp` | `public/images/experiences/susi-2026/` | Portada SUSI 2026: yo con el certificado de finalización frente a una estantería de libros (recorte horizontal 3:2 de `cover.jpeg`) | Sí | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-131 | `certificate.webp` | `public/images/experiences/susi-2026/` | Certificado oficial de finalización: «Study of the U.S. Institute for Student Leaders on Civic Engagement at the Institute for Training and Development», 3 de julio al 7 de agosto de 2026 | Sí | Aprobada para publicar (certificado oficial y permiso confirmados por Brayan, 2026-12-25) |
| IMG-132 | `amherst-college-01.webp` | `public/images/experiences/susi-2026/` | Yo junto al letrero de Amherst College | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-133 | `umass-amherst-01.webp` | `public/images/experiences/susi-2026/` | Letrero de University of Massachusetts Amherst | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-134 | `harvard-01.webp` | `public/images/experiences/susi-2026/` | Yo sentado frente a un edificio de ladrillo, con sudadera de Harvard | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-135 | `harvard-02.webp` | `public/images/experiences/susi-2026/` | Yo de espaldas frente a una placa conmemorativa en una biblioteca | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-136 | `harvard-03.webp` | `public/images/experiences/susi-2026/` | Edificio de ladrillo del campus | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-137 | `mit-01.webp` | `public/images/experiences/susi-2026/` | Cúpula del MIT vista desde el césped | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-138 | `mit-02.webp` | `public/images/experiences/susi-2026/` | Yo en un vestíbulo de mármol del MIT | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-139 | `mit-03.webp` | `public/images/experiences/susi-2026/` | Columnas del MIT vistas desde abajo | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-140 | `mount-holyoke-01.webp` | `public/images/experiences/susi-2026/` | Yo en la entrada de un edificio de ladrillo de Mount Holyoke | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-141 | `mount-holyoke-02.webp` | `public/images/experiences/susi-2026/` | Edificio con torre del campus de Mount Holyoke | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-142 | `training-01.webp` | `public/images/experiences/susi-2026/` | Sesión en el aula: «Modelo de negocio: Empresa social» | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-143 | `training-02.webp` | `public/images/experiences/susi-2026/` | Sesión en el aula sobre Paulo Freire | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-144 | `training-03.webp` | `public/images/experiences/susi-2026/` | Sesión en el aula: «El poder del lenguaje» | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-145 | `training-04.webp` | `public/images/experiences/susi-2026/` | Yo sentado ante una mesa con mi nombre (llegó como `departure`; la ubicación de la foto es Massachusetts, no la salida) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-146 | `john-jay-college-01.webp` | `public/images/experiences/susi-2026/` | Yo sentado junto a una estatua en el vestíbulo de John Jay College | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-147 | `john-jay-college-02.webp` | `public/images/experiences/susi-2026/` | Grupo frente al edificio de John Jay College | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-148 | `new-york-01.webp` | `public/images/experiences/susi-2026/` | Yo en una calle de Chinatown de noche | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-149 | `new-york-02.webp` | `public/images/experiences/susi-2026/` | Yo junto al esqueleto de un dinosaurio en un museo (Museo de Historia Natural, Nueva York) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-150 | `new-york-03.webp` | `public/images/experiences/susi-2026/` | Yo en el puente de Brooklyn | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-151 | `new-york-04.webp` | `public/images/experiences/susi-2026/` | Yo en una calle con banderas de Estados Unidos (llegó como `foto brayan`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-152 | `msu-denver-01.webp` | `public/images/experiences/susi-2026/` | Edificio de MSU Denver | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-153 | `msu-denver-02.webp` | `public/images/experiences/susi-2026/` | Pantallas con una presentación en una sala de MSU Denver | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-154 | `denver-01.webp` | `public/images/experiences/susi-2026/` | Yo de espaldas con los brazos abiertos frente a las montañas (vertical) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-155 | `denver-02.webp` | `public/images/experiences/susi-2026/` | Yo en un balcón con vista a la ciudad | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-156 | `denver-03.webp` | `public/images/experiences/susi-2026/` | Misma escena de las montañas en horizontal (llegó como `IMG_6795`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-157 | `denver-04.webp` | `public/images/experiences/susi-2026/` | Yo en el salón rojo del Capitolio de Colorado (llegó como `IMG_5195`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-158 | `denver-05.webp` | `public/images/experiences/susi-2026/` | Grupo en una escalinata con el cartel «Colorado Day August 1st» (llegó como `IMG_5320`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-159 | `denver-06.webp` | `public/images/experiences/susi-2026/` | Selfi en Red Rocks, Colorado (llegó como `IMG_6306`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-160 | `oas-01.webp` | `public/images/experiences/susi-2026/` | Fachada del edificio de la OEA | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-161 | `oas-02.webp` | `public/images/experiences/susi-2026/` | Manos del grupo con sus pasaportes en círculo (solo portadas) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-163 | `washington-02.webp` | `public/images/experiences/susi-2026/` | Cúpula del Capitolio con el cartel «250 years» | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-164 | `closing-01.webp` | `public/images/experiences/susi-2026/` | Yo recibiendo el certificado junto a cuatro personas | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-165 | `closing-02.webp` | `public/images/experiences/susi-2026/` | Grupo completo con los certificados | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-166 | `not-bread-alone-01.webp` | `public/images/experiences/susi-2026/` | Con tres compañeras sosteniendo masa en la cocina de Not Bread Alone | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-167 | `not-bread-alone-02.webp` | `public/images/experiences/susi-2026/` | Cuadros con el nombre «Not Bread Alone» en la pared | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-168 | `lorraines-soup-kitchen-01.webp` | `public/images/experiences/susi-2026/` | Selfi con tres personas en la cocina de Lorraine’s | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-169 | `lorraines-soup-kitchen-02.webp` | `public/images/experiences/susi-2026/` | Letrero de Lorraine’s con un retrato | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-170 | `lorraines-soup-kitchen-03.webp` | `public/images/experiences/susi-2026/` | Selfi en la despensa de Lorraine’s Soup Kitchen (llegó como `IMG_5664`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-171 | `daniels-park-01.webp` | `public/images/experiences/susi-2026/` | Yo cargando una roca en Daniels Park | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-172 | `daniels-park-02.webp` | `public/images/experiences/susi-2026/` | Yo junto a la cerca del área de los bisontes | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-173 | `daniels-park-03.webp` | `public/images/experiences/susi-2026/` | Bisontes en Daniels Park | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-174 | `daniels-park-04.webp` | `public/images/experiences/susi-2026/` | Selfi con el grupo en el terreno de trabajo | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-175 | `daniels-park-05.webp` | `public/images/experiences/susi-2026/` | Selfi en la camioneta con el grupo (llegó como `IMG_5714`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-176 | `daniels-park-06.webp` | `public/images/experiences/susi-2026/` | Selfi junto a la cerca con un monocular (llegó como `IMG_5811`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-177 | `session-01.webp` | `public/images/experiences/susi-2026/` | Panel de cinco personas en una mesa | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-178 | `session-02.webp` | `public/images/experiences/susi-2026/` | Auditorio durante una sesión (llegó como `IMG_4714`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-180 | `group-01.webp` | `public/images/experiences/susi-2026/` | Foto grupal frente a una casa | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-181 | `group-02.webp` | `public/images/experiences/susi-2026/` | Brindis con bebidas y comida (solo manos) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-182 | `group-03.webp` | `public/images/experiences/susi-2026/` | Comida compartida en una cocina | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-183 | `group-04.webp` | `public/images/experiences/susi-2026/` | Grupo frente a una ventana con la bandera de Honduras (llegó como `session-02`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-184 | `group-05.webp` | `public/images/experiences/susi-2026/` | Foto grupal en un salón (llegó como `session-03`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-185 | `group-06.webp` | `public/images/experiences/susi-2026/` | Grupo al aire libre con sombreros (llegó como `IMG_5613`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-186 | `cultural-01.webp` | `public/images/experiences/susi-2026/` | Presentación de El Salvador: con compañeros y la mesa «Welcome to El Salvador» | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-187 | `cultural-02.webp` | `public/images/experiences/susi-2026/` | Yo con sombrero frente a la mesa de El Salvador | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-188 | `cultural-03.webp` | `public/images/experiences/susi-2026/` | Mesa decorada de la presentación cultural, sin personas | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-189 | `cultural-04.webp` | `public/images/experiences/susi-2026/` | Foto grupal con trajes típicos al aire libre (llegó con nombre aleatorio) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-190 | `cultural-05.webp` | `public/images/experiences/susi-2026/` | Foto grupal con trajes típicos frente a una casa (llegó con nombre aleatorio) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-191 | `el-salvador-flag.webp` | `public/images/experiences/susi-2026/` | Yo con la bandera de El Salvador | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-192 | `friends-01.webp` | `public/images/experiences/susi-2026/` | Con compañeros en la montaña | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-193 | `friends-02.webp` | `public/images/experiences/susi-2026/` | Con compañeros en la montaña (otra toma) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-194 | `friends-03.webp` | `public/images/experiences/susi-2026/` | Dinámica grupal en círculo bajo un techo de madera | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-195 | `friends-04.webp` | `public/images/experiences/susi-2026/` | Con compañeros en un edificio | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-196 | `friends-05.webp` | `public/images/experiences/susi-2026/` | Selfi con compañeros en la calle (llegó como `IMG_3570`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-197 | `friends-06.webp` | `public/images/experiences/susi-2026/` | Con cuatro compañeros, vestidos de gala (llegó como `IMG_9262`) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-198 | `facilitators-01.webp` | `public/images/experiences/susi-2026/` | Yo con una facilitadora o anfitriona | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-199 | `badge.webp` | `public/images/experiences/susi-2026/` | Termo, gafete y materiales del programa con mi nombre | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-200 | `host-family-01.webp` | `public/images/experiences/susi-2026/` | Selfi con la familia anfitriona y compañeros | Opcional | Aprobada para publicar (permiso verificado: autorización de la familia por correo electrónico, confirmado por Brayan, 2026-12-25) |
| IMG-201 | `host-family-02.webp` | `public/images/experiences/susi-2026/` | Con la familia anfitriona frente a la casa | Opcional | Aprobada para publicar (permiso verificado: autorización de la familia por correo electrónico, confirmado por Brayan, 2026-12-25) |
| IMG-203 | `washington-01.webp` | `public/images/experiences/susi-2026/` | Selfi con seis compañeros junto al agua, con el Monumento a Washington al fondo | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-204 | `departure.webp` | `public/images/experiences/susi-2026/` | Salida hacia Estados Unidos: con cuatro compañeros y la bandera de El Salvador en el aeropuerto | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-205 | `return.webp` | `public/images/experiences/susi-2026/` | Regreso a nuestros países: selfi de despedida en el aeropuerto (volteada para que se lean las camisetas) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-206 | `amherst-college-02.webp` | `public/images/experiences/susi-2026/` | Edificio con torre de reloj en Amherst College (recortada para quitar la placa de un vehículo) | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
| IMG-207 | `amherst-college-03.webp` | `public/images/experiences/susi-2026/` | Farol con el estandarte de Amherst College en el campus | Opcional | Aprobada para publicar (confirmado por Brayan, 2026-12-25) |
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
| IMG-071 | `presentation.webp` | `public/images/research/mental-health-sesori-2025/` | Equipo de investigación con el póster y el diploma en el CIE-UGB (correos del póster difuminados) | Opcional | Aprobada para publicar (permisos confirmados por Brayan, 2026-12-25) |
| IMG-072 | `poster.webp` | `public/images/research/mental-health-sesori-2025/` | Archivo digital del póster (si es publicable y los coautores lo autorizan) | Opcional | Pendiente de selección |
| IMG-073 | `award.webp` | `public/images/research/mental-health-sesori-2025/` | Brayan con el diploma de segundo lugar, categoría Ciencias de la Salud (CIE-UGB, 18 de junio de 2025) | Opcional | Aprobada para publicar (permisos confirmados por Brayan, 2026-12-25) |
| IMG-074 | `gallery-01.webp` | `public/images/research/mental-health-sesori-2025/` | Grupo de cinco personas en el CIE-UGB, con el diploma de segundo lugar | Opcional | Aprobada para publicar (permisos confirmados por Brayan, 2026-12-25) |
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

> Fotos de SUSI 2026: la autoría es un dato interno (confirmada por Brayan, 2026-12-25). No es necesario mostrar crédito de autoría en la página.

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
| IMG-010 | `cover.webp` | `experiences/susi-2026/` | Yo con el certificado de finalización frente a una estantería de libros | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan | No | Sonrío con mi certificado de SUSI 2026 en las manos, frente a una estantería de libros. | Pendiente (traducción) | Aprobada para publicar |
| IMG-131 | `certificate.webp` | `experiences/susi-2026/` | Certificado oficial de finalización: «Study of the U.S. Institute for Student Leaders on Civic Engagement at the Institute for Training and Development», 3 de julio al 7 de agosto de 2026 | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Mi certificado de finalización del Study of the U.S. Institute for Student Leaders on Civic Engagement, del 3 de julio al 7 de agosto de 2026. | Pendiente (traducción) | Aprobada para publicar |
| IMG-132 | `amherst-college-01.webp` | `experiences/susi-2026/` | Yo junto al letrero de Amherst College | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De pie junto al letrero de Amherst College en un día soleado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-133 | `umass-amherst-01.webp` | `experiences/susi-2026/` | Letrero de University of Massachusetts Amherst | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Letrero de la Universidad de Massachusetts en Amherst, rodeado de árboles. | Pendiente (traducción) | Aprobada para publicar |
| IMG-134 | `harvard-01.webp` | `experiences/susi-2026/` | Yo sentado frente a un edificio de ladrillo, con sudadera de Harvard | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Sentado en un muro de ladrillo en Harvard, con una sudadera de la universidad. | Pendiente (traducción) | Aprobada para publicar |
| IMG-135 | `harvard-02.webp` | `experiences/susi-2026/` | Yo de espaldas frente a una placa conmemorativa en una biblioteca | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De espaldas, leo la placa dedicada a Harry Elkins Widener en una biblioteca de Harvard. | Pendiente (traducción) | Aprobada para publicar |
| IMG-136 | `harvard-03.webp` | `experiences/susi-2026/` | Edificio de ladrillo del campus | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Edificio de ladrillo rojo de Harvard bajo un cielo nublado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-137 | `mit-01.webp` | `experiences/susi-2026/` | Cúpula del MIT vista desde el césped | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | La gran cúpula del MIT vista desde el césped del campus. | Pendiente (traducción) | Aprobada para publicar |
| IMG-138 | `mit-02.webp` | `experiences/susi-2026/` | Yo en un vestíbulo de mármol del MIT | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De pie en un vestíbulo de mármol del MIT, bajo una gran lámpara de techo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-139 | `mit-03.webp` | `experiences/susi-2026/` | Columnas del MIT vistas desde abajo | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Columnas de un edificio del MIT vistas desde abajo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-140 | `mount-holyoke-01.webp` | `experiences/susi-2026/` | Yo en la entrada de un edificio de ladrillo de Mount Holyoke | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De pie en la entrada de Skinner Hall, en Mount Holyoke College. | Pendiente (traducción) | Aprobada para publicar |
| IMG-141 | `mount-holyoke-02.webp` | `experiences/susi-2026/` | Edificio con torre del campus de Mount Holyoke | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Edificio de piedra con torre de reloj en Mount Holyoke College. | Pendiente (traducción) | Aprobada para publicar |
| IMG-142 | `training-01.webp` | `experiences/susi-2026/` | Sesión en el aula: «Modelo de negocio: Empresa social» | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Sesión sobre el modelo de negocio de una empresa social. | Pendiente (traducción) | Aprobada para publicar |
| IMG-143 | `training-02.webp` | `experiences/susi-2026/` | Sesión en el aula sobre Paulo Freire | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Sesión sobre Paulo Freire y la educación. | Pendiente (traducción) | Aprobada para publicar |
| IMG-144 | `training-03.webp` | `experiences/susi-2026/` | Sesión en el aula: «El poder del lenguaje» | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Sesión sobre el poder del lenguaje en la participación cívica. | Pendiente (traducción) | Aprobada para publicar |
| IMG-145 | `training-04.webp` | `experiences/susi-2026/` | Yo sentado ante una mesa con mi nombre (llegó como `departure`; la ubicación de la foto es Massachusetts, no la salida) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Sentado a la mesa con la tarjeta que lleva mi nombre y el de El Salvador. | Pendiente (traducción) | Aprobada para publicar |
| IMG-146 | `john-jay-college-01.webp` | `experiences/susi-2026/` | Yo sentado junto a una estatua en el vestíbulo de John Jay College | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Sentado junto a una estatua de bronce en John Jay College of Criminal Justice. | Pendiente (traducción) | Aprobada para publicar |
| IMG-147 | `john-jay-college-02.webp` | `experiences/susi-2026/` | Grupo frente al edificio de John Jay College | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Foto de nuestro grupo en el césped frente a John Jay College of Criminal Justice. | Pendiente (traducción) | Aprobada para publicar |
| IMG-148 | `new-york-01.webp` | `experiences/susi-2026/` | Yo en una calle de Chinatown de noche | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De noche en una calle de Nueva York con faroles, luces y letreros en chino. | Pendiente (traducción) | Aprobada para publicar |
| IMG-149 | `new-york-02.webp` | `experiences/susi-2026/` | Yo junto al esqueleto de un dinosaurio en un museo (Museo de Historia Natural, Nueva York) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Junto al esqueleto de un dinosaurio en el Museo de Historia Natural de Nueva York. | Pendiente (traducción) | Aprobada para publicar |
| IMG-150 | `new-york-03.webp` | `experiences/susi-2026/` | Yo en el puente de Brooklyn | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | En el puente de Brooklyn, con los rascacielos de Nueva York al fondo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-151 | `new-york-04.webp` | `experiences/susi-2026/` | Yo en una calle con banderas de Estados Unidos (llegó como `foto brayan`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | En una calle adoquinada de Nueva York, bajo tres banderas de Estados Unidos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-152 | `msu-denver-01.webp` | `experiences/susi-2026/` | Edificio de MSU Denver | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Edificio con el nombre de MSU Denver. | Pendiente (traducción) | Aprobada para publicar |
| IMG-153 | `msu-denver-02.webp` | `experiences/susi-2026/` | Pantallas con una presentación en una sala de MSU Denver | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Pantallas con la presentación de una sesión a la que asistí en MSU Denver. | Pendiente (traducción) | Aprobada para publicar |
| IMG-154 | `denver-01.webp` | `experiences/susi-2026/` | Yo de espaldas con los brazos abiertos frente a las montañas (vertical) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | De espaldas y con los brazos abiertos, frente a las montañas de Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-155 | `denver-02.webp` | `experiences/susi-2026/` | Yo en un balcón con vista a la ciudad | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | En un balcón con vista a la ciudad de Denver, con la bandera de Estados Unidos al fondo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-156 | `denver-03.webp` | `experiences/susi-2026/` | Misma escena de las montañas en horizontal (llegó como `IMG_6795`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Con los brazos abiertos frente a las cumbres y los pinos de Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-157 | `denver-04.webp` | `experiences/susi-2026/` | Yo en el salón rojo del Capitolio de Colorado (llegó como `IMG_5195`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | En el salón rojo del Capitolio de Colorado, junto a las butacas de la galería. | Pendiente (traducción) | Aprobada para publicar |
| IMG-158 | `denver-05.webp` | `experiences/susi-2026/` | Grupo en una escalinata con el cartel «Colorado Day August 1st» (llegó como `IMG_5320`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con el grupo en una escalinata de mármol, bajo un cartel que celebra el Día de Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-159 | `denver-06.webp` | `experiences/susi-2026/` | Selfi en Red Rocks, Colorado (llegó como `IMG_6306`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Selfi en Red Rocks, Colorado, con las formaciones de roca rojiza al fondo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-160 | `oas-01.webp` | `experiences/susi-2026/` | Fachada del edificio de la OEA | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Fachada de la Organización de los Estados Americanos en Washington, D. C. | Pendiente (traducción) | Aprobada para publicar |
| IMG-161 | `oas-02.webp` | `experiences/susi-2026/` | Manos del grupo con sus pasaportes en círculo (solo portadas) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | No (solo manos) | No | Juntamos nuestros pasaportes en círculo, una muestra de los distintos países del grupo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-163 | `washington-02.webp` | `experiences/susi-2026/` | Cúpula del Capitolio con el cartel «250 years» | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Cúpula del Capitolio de Estados Unidos sobre un cartel de los 250 años de la nación. | Pendiente (traducción) | Aprobada para publicar |
| IMG-164 | `closing-01.webp` | `experiences/susi-2026/` | Yo recibiendo el certificado junto a cuatro personas | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con mi certificado en las manos, junto a cuatro personas en la entrega de certificados. | Pendiente (traducción) | Aprobada para publicar |
| IMG-165 | `closing-02.webp` | `experiences/susi-2026/` | Grupo completo con los certificados | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Todo el grupo con sus certificados al cierre del programa en Washington, D. C. | Pendiente (traducción) | Aprobada para publicar |
| IMG-166 | `not-bread-alone-01.webp` | `experiences/susi-2026/` | Con tres compañeras sosteniendo masa en la cocina de Not Bread Alone | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con tres integrantes del grupo en la cocina de Not Bread Alone, sosteniendo una masa entre todos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-167 | `not-bread-alone-02.webp` | `experiences/susi-2026/` | Cuadros con el nombre «Not Bread Alone» en la pared | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Mural de cuadros con el nombre de Not Bread Alone. | Pendiente (traducción) | Aprobada para publicar |
| IMG-168 | `lorraines-soup-kitchen-01.webp` | `experiences/susi-2026/` | Selfi con tres personas en la cocina de Lorraine’s | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con tres personas en la cocina de Lorraine’s Soup Kitchen durante el servicio comunitario. | Pendiente (traducción) | Aprobada para publicar |
| IMG-169 | `lorraines-soup-kitchen-02.webp` | `experiences/susi-2026/` | Letrero de Lorraine’s con un retrato | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Sol amarillo pintado en la pared de Lorraine’s Soup Kitchen, con un retrato en el centro. | Pendiente (traducción) | Aprobada para publicar |
| IMG-170 | `lorraines-soup-kitchen-03.webp` | `experiences/susi-2026/` | Selfi en la despensa de Lorraine’s Soup Kitchen (llegó como `IMG_5664`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Selfi en la despensa de Lorraine’s Soup Kitchen, entre estantes con alimentos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-171 | `daniels-park-01.webp` | `experiences/susi-2026/` | Yo cargando una roca en Daniels Park | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Cargando una roca con guantes de trabajo en Daniels Park, Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-172 | `daniels-park-02.webp` | `experiences/susi-2026/` | Yo junto a la cerca del área de los bisontes | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Señalando el pastizal de los bisontes junto a la cerca de Daniels Park. | Pendiente (traducción) | Aprobada para publicar |
| IMG-173 | `daniels-park-03.webp` | `experiences/susi-2026/` | Bisontes en Daniels Park | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Bisontes en el pastizal seco de Daniels Park. | Pendiente (traducción) | Aprobada para publicar |
| IMG-174 | `daniels-park-04.webp` | `experiences/susi-2026/` | Selfi con el grupo en el terreno de trabajo | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con el grupo junto a un conjunto de rocas en Daniels Park. | Pendiente (traducción) | Aprobada para publicar |
| IMG-175 | `daniels-park-05.webp` | `experiences/susi-2026/` | Selfi en la camioneta con el grupo (llegó como `IMG_5714`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con el grupo dentro de la camioneta, en nuestra jornada en Daniels Park. | Pendiente (traducción) | Aprobada para publicar |
| IMG-176 | `daniels-park-06.webp` | `experiences/susi-2026/` | Selfi junto a la cerca con un monocular (llegó como `IMG_5811`) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Selfi junto a la cerca de alambre, con el pastizal de Daniels Park detrás. | Pendiente (traducción) | Aprobada para publicar |
| IMG-177 | `session-01.webp` | `experiences/susi-2026/` | Panel de cinco personas en una mesa | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con cuatro integrantes del grupo, sentados a la mesa durante una sesión del programa. | Pendiente (traducción) | Aprobada para publicar |
| IMG-178 | `session-02.webp` | `experiences/susi-2026/` | Auditorio durante una sesión (llegó como `IMG_4714`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Auditorio visto desde mi asiento durante una presentación. | Pendiente (traducción) | Aprobada para publicar |
| IMG-180 | `group-01.webp` | `experiences/susi-2026/` | Foto grupal frente a una casa | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con el grupo de ITD frente a un edificio de madera gris. | Pendiente (traducción) | Aprobada para publicar |
| IMG-181 | `group-02.webp` | `experiences/susi-2026/` | Brindis con bebidas y comida (solo manos) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | No (solo manos) | No | Brindamos con bebidas espumosas sobre una mesa con comida compartida. | Pendiente (traducción) | Aprobada para publicar |
| IMG-182 | `group-03.webp` | `experiences/susi-2026/` | Comida compartida en una cocina | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Compartiendo la comida con mis compañeros alrededor de la mesa de la cocina. | Pendiente (traducción) | Aprobada para publicar |
| IMG-183 | `group-04.webp` | `experiences/susi-2026/` | Grupo frente a una ventana con la bandera de Honduras (llegó como `session-02`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con el grupo en un balcón, junto a la bandera de Honduras. | Pendiente (traducción) | Aprobada para publicar |
| IMG-184 | `group-05.webp` | `experiences/susi-2026/` | Foto grupal en un salón (llegó como `session-03`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con el grupo en un salón de grandes ventanas. | Pendiente (traducción) | Aprobada para publicar |
| IMG-185 | `group-06.webp` | `experiences/susi-2026/` | Grupo al aire libre con sombreros (llegó como `IMG_5613`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con varios compañeros al aire libre, algunos con sombrero y ropa típica. | Pendiente (traducción) | Aprobada para publicar |
| IMG-186 | `cultural-01.webp` | `experiences/susi-2026/` | Presentación de El Salvador: con compañeros y la mesa «Welcome to El Salvador» | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con mis compañeros de El Salvador en nuestra mesa cultural, entre banderas, trajes típicos y productos del país. | Pendiente (traducción) | Aprobada para publicar |
| IMG-187 | `cultural-02.webp` | `experiences/susi-2026/` | Yo con sombrero frente a la mesa de El Salvador | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Con sombrero y camiseta de El Salvador, junto a la mesa que presentó a mi país. | Pendiente (traducción) | Aprobada para publicar |
| IMG-188 | `cultural-03.webp` | `experiences/susi-2026/` | Mesa decorada de la presentación cultural, sin personas | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Nuestra mesa cultural de El Salvador, decorada con banderas, artesanías y un sombrero. | Pendiente (traducción) | Aprobada para publicar |
| IMG-189 | `cultural-04.webp` | `experiences/susi-2026/` | Foto grupal con trajes típicos al aire libre (llegó con nombre aleatorio) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con el grupo al aire libre, vestidos con trajes típicos de nuestros países. | Pendiente (traducción) | Aprobada para publicar |
| IMG-190 | `cultural-05.webp` | `experiences/susi-2026/` | Foto grupal con trajes típicos frente a una casa (llegó con nombre aleatorio) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Foto grupal con trajes típicos en la entrada de una casa amarilla. | Pendiente (traducción) | Aprobada para publicar |
| IMG-191 | `el-salvador-flag.webp` | `experiences/susi-2026/` | Yo con la bandera de El Salvador | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Sosteniendo la bandera de El Salvador. | Pendiente (traducción) | Aprobada para publicar |
| IMG-192 | `friends-01.webp` | `experiences/susi-2026/` | Con compañeros en la montaña | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Celebrando con mis compañeros en las montañas de Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-193 | `friends-02.webp` | `experiences/susi-2026/` | Con compañeros en la montaña (otra toma) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Posando con mis compañeros en las montañas de Colorado. | Pendiente (traducción) | Aprobada para publicar |
| IMG-194 | `friends-03.webp` | `experiences/susi-2026/` | Dinámica grupal en círculo bajo un techo de madera | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Nuestro grupo en círculo, con los brazos entrelazados, durante una dinámica al aire libre. | Pendiente (traducción) | Aprobada para publicar |
| IMG-195 | `friends-04.webp` | `experiences/susi-2026/` | Con compañeros en un edificio | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con seis compañeros, muy juntos para la foto durante una de nuestras salidas. | Pendiente (traducción) | Aprobada para publicar |
| IMG-196 | `friends-05.webp` | `experiences/susi-2026/` | Selfi con compañeros en la calle (llegó como `IMG_3570`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con mis compañeros en una calle arbolada. | Pendiente (traducción) | Aprobada para publicar |
| IMG-197 | `friends-06.webp` | `experiences/susi-2026/` | Con cuatro compañeros, vestidos de gala (llegó como `IMG_9262`) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con cuatro compañeros, vestidos de manera formal. | Pendiente (traducción) | Aprobada para publicar |
| IMG-198 | `facilitators-01.webp` | `experiences/susi-2026/` | Yo con una facilitadora o anfitriona | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con una de las personas que nos acompañó en las sesiones del programa. | Pendiente (traducción) | Aprobada para publicar |
| IMG-199 | `badge.webp` | `experiences/susi-2026/` | Termo, gafete y materiales del programa con mi nombre | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Mis materiales del programa: termo de ITD, libreta, gafete y un ejemplar de la Constitución de los Estados Unidos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-200 | `host-family-01.webp` | `experiences/susi-2026/` | Selfi con la familia anfitriona y compañeros | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con mi familia anfitriona y otros compañeros en el porche de su casa. | Pendiente (traducción) | Aprobada para publicar |
| IMG-201 | `host-family-02.webp` | `experiences/susi-2026/` | Con la familia anfitriona frente a la casa | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con mi familia anfitriona y sus perros frente a la casa. | Pendiente (traducción) | Aprobada para publicar |
| IMG-203 | `washington-01.webp` | `experiences/susi-2026/` | Selfi con seis compañeros junto al agua, con el Monumento a Washington al fondo | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi con seis compañeros junto al agua, con el Monumento a Washington al fondo. | Pendiente (traducción) | Aprobada para publicar |
| IMG-204 | `departure.webp` | `experiences/susi-2026/` | Salida hacia Estados Unidos: con cuatro compañeros y la bandera de El Salvador en el aeropuerto | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Con cuatro compañeros en el aeropuerto, sosteniendo la bandera de El Salvador antes de viajar a Estados Unidos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-205 | `return.webp` | `experiences/susi-2026/` | Regreso a nuestros países: selfi de despedida en el aeropuerto (volteada para que se lean las camisetas) | Brayan Chavarría (archivo personal) | Autorizada por las personas que aparecen (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | Por confirmar | Selfi de despedida con mis compañeros en el aeropuerto, antes de volver a nuestros países. | Pendiente (traducción) | Aprobada para publicar |
| IMG-206 | `amherst-college-02.webp` | `experiences/susi-2026/` | Edificio con torre de reloj en Amherst College (recortada para quitar la placa de un vehículo) | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Edificio de Amherst College con columnas blancas y torre de reloj. | Pendiente (traducción) | Aprobada para publicar |
| IMG-207 | `amherst-college-03.webp` | `experiences/susi-2026/` | Farol con el estandarte de Amherst College en el campus | Brayan Chavarría (archivo personal) | Uso autorizado (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan si aparece | No | Estandarte morado de Amherst College en un farol del campus. | Pendiente (traducción) | Aprobada para publicar |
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
| IMG-071 | `presentation.webp` | `research/mental-health-sesori-2025/` | Equipo de investigación con el póster y el diploma en el CIE-UGB (correos del póster difuminados) | Por confirmar | Autorizada por las personas y la universidad (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | No | Con mi equipo de investigación, junto a nuestro póster y el diploma de segundo lugar en el CIE-UGB. | Pendiente (traducción) | Aprobada para publicar |
| IMG-073 | `award.webp` | `research/mental-health-sesori-2025/` | Brayan con el diploma de segundo lugar, categoría Ciencias de la Salud (CIE-UGB, 18 de junio de 2025) | Por confirmar | Autorizada por las personas y la universidad (confirmado por Brayan, 2026-12-25) | No, aparte de Brayan | No | Sonrío con el diploma de segundo lugar del Concurso de Investigación Estudiantil (CIE-UGB) en las manos. | Pendiente (traducción) | Aprobada para publicar |
| IMG-074 | `gallery-01.webp` | `research/mental-health-sesori-2025/` | Grupo de cinco personas en el CIE-UGB, con el diploma de segundo lugar | Por confirmar | Autorizada por las personas y la universidad (confirmado por Brayan, 2026-12-25) | Sí (con autorización) | No | Con mi equipo en el 4.º Concurso de Investigación Estudiantil (CIE-UGB), con el diploma de segundo lugar. | Pendiente (traducción) | Aprobada para publicar |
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
