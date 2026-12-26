# Propuesta visual - Página «Sobre mí» (Forest Editorial)

Estado: **propuesta, sin implementar**. Fuente del texto: `src/content/profile/es/sobre-mi.md`.
Nada de este plan añade, elimina ni reescribe contenido: solo define cómo se presenta el texto original.

> Los colores de este documento son los de la paleta anterior. La vigente está en `BRAND_GUIDELINES.md` (cambio del 2026-12-25).

## 1. Principios

- **Página editorial**, no tarjeta: columna de lectura cómoda (~65 caracteres, máx. ~680 px) alternada con bandas a todo el ancho, fotografías y citas destacadas.
- **Jerarquía clara:** etiqueta de sección numerada (estilo técnico) → título → texto.
- **Fotografía real** en puntos clave del relato; nunca fotos de stock.
- **Detalle tecnológico discreto:** líneas finas, numeración tipo `01 -`, una cuadrícula sutil de fondo en la cabecera.
- **El texto de Brayan se respeta íntegro**; las citas destacadas repiten frases ya presentes, no las sustituyen.

## 2. Mapa de bloques

Los párrafos se numeran según su orden en `sobre-mi.md` (P1-P12 en la primera parte; F1-F5 en «Hacia dónde quiero ir»).

| # | Bloque | Texto | Tratamiento visual | Fondo | Foto |
|---|---|---|---|---|---|
| 00 | **Introducción y fotografía** | P1 | Dos columnas: etiqueta «Sobre mí», nombre como título grande y P1 como párrafo de entrada de mayor tamaño. Retrato a la derecha con un marco desplazado en Muted Sand. Debajo, una línea de datos tomados del propio texto: *Sesori, El Salvador · Universidad Gerardo Barrios · Escuela Superior de Innovación y Tecnología*. | Ivory, cuadrícula sutil | IMG-002 retrato |
| 01 | **Origen y formación** | P2, P3 | P2 en columna de lectura. P3 (Programa Oportunidades, promoción 2023) como **hito destacado**: marcador «2023» sobre una línea vertical en Sage Green. Cita destacada sugerida: *«crecer va mucho más allá de obtener buenas notas»* (P2). | Ivory | IMG-101 etapa escolar / IMG-102 Programa Oportunidades |
| 02 | **Evolución personal** | P4, P5 | Texto con foto lateral de actividades. Cita destacada sugerida (P5): *«veía liderazgo en mí, aunque todavía estaba escondido»*. | Ivory | IMG-103 participación en actividades |
| 02b | **Raíces: Sesori** | P6, P7 | Banda a todo el ancho con foto de paisaje de Sesori, texto Ivory sobre Forest Green. Es el bloque más emotivo: pausa visual en el relato. | Forest Green | IMG-104 Sesori |
| 02c | **«Todo suma»** | P8 | Declaración tipográfica grande «Todo suma», subrayado Muted Sand, P8 debajo. Funciona como bisagra entre la historia personal y los intereses. | Ivory | - |
| 03 | **Intereses tecnológicos** | P9 | P9 en columna de lectura, acompañado de etiquetas con las áreas citadas literalmente: programación, desarrollo web y full-stack, diseño, hardware, inteligencia artificial, ciberseguridad. **Sin** barras de nivel ni porcentajes (no es un panel de desarrollador). | Ivory | IMG-105 opcional (trabajo técnico) |
| 04 | **Investigación y participación** | P10, P11, P12 | P10 y P11 a dos columnas en escritorio. A continuación, tarjetas pequeñas que **enlazan** a Investigación, AIESEC, Semillero UGB y SUSI 2026 (solo cuando esas páginas existan). P12 cierra el bloque a ancho de lectura. | Ivory con línea superior Sage | IMG-106 investigación, IMG-107 SUSI (reutilizada) |
| 05 | **Proyección futura** - «Hacia dónde quiero ir» | F1-F5 | Se conserva el título original como H2. La idea de la iniciativa STEM (F2-F3) se destaca con borde izquierdo Sage; las habilidades citadas en F3 (comunicación efectiva, expresión de ideas, oratoria, liderazgo, confianza personal) pueden mostrarse como lista tipográfica. | Ivory → transición a Forest | IMG-108 opcional |
| 06 | **Frase personal de cierre** | Frase + párrafo final | Banda a todo el ancho: frase en tipografía serif grande, Ivory sobre Forest Green, comillas en Muted Sand. El párrafo final debajo, más pequeño. | Forest Green | - |

### Orden del texto

La lista de bloques sigue el **orden original** del texto. P6-P7 (Sesori) aparecen después de la evolución personal, como en el escrito, y se presentan como un bloque propio (02b) dentro del arco «origen → evolución».

*Alternativa (requiere aprobación de Brayan):* mover P6-P7 al bloque 01 para agrupar todo lo relativo al origen. No se recomienda por ahora: el texto conecta Sesori con la reflexión de P7 y con «todo suma», y el orden original tiene sentido narrativo.

## 3. Sistema visual

| Elemento | Propuesta |
|---|---|
| Títulos | Serif editorial (p. ej. *Fraunces* o *Source Serif 4*) - por confirmar |
| Texto | Sans legible (p. ej. *Inter* o *Source Sans 3*), 18-20 px en escritorio, interlineado ~1.7 |
| Etiquetas técnicas | Monoespaciada (p. ej. *IBM Plex Mono*), mayúsculas pequeñas, Sage Green |
| Fuentes | Alojadas en el propio sitio (sin dependencia de servicios externos) |
| Citas destacadas | Serif cursiva, Forest Green, línea Muted Sand |
| Separadores | Líneas de 1 px Sage Green; numeración `01 -`, `02 -` |
| Fotos | Esquinas rectas o radio mínimo; pie de foto opcional en mono pequeño |

### Uso de la paleta y contraste

- **Charcoal `#252B2A` sobre Ivory `#F4F2EA`** → texto principal (alto contraste).
- **Ivory sobre Forest Green `#173B35`** → bandas de Sesori y de cierre (alto contraste).
- **Sage Green `#6F8F83`** → líneas, etiquetas y estados interactivos; no para párrafos largos sobre Ivory (contraste insuficiente para texto pequeño - verificar con herramienta en la implementación).
- **Muted Sand `#D6C7A1`** → marcos, subrayados y comillas decorativas; nunca como color de texto sobre Ivory.

## 4. Comportamiento

- **Móvil:** una sola columna; retrato encima del texto de introducción; las citas destacadas se mantienen a ancho completo.
- **Movimiento:** aparición suave de bloques al desplazarse; desactivada con `prefers-reduced-motion`.
- **Navegación interna opcional:** índice lateral fijo en escritorio con los bloques 01-06.
- **Accesibilidad:** encabezados semánticos (H1 único, H2 por bloque), alt en todas las fotos, foco visible en enlaces.

## 5. Implementación futura (nota técnica)

`sobre-mi.md` es la fuente única del texto. Para dividirlo en bloques visuales se usará **Markdown puro con marcadores invisibles** (comentarios HTML como `<!-- bloque: origen -->`) que el diseño usa para separar secciones. Sin MDX ni dependencias adicionales (decisión del 2026-12-24; ver `ARCHITECTURE.md`).

Los marcadores todavía no se han añadido al texto; se incorporarán en la etapa de implementación, sin modificar el contenido.
