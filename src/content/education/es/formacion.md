---
# Página «Formación». Cada elemento es un bloque de las listas `main` o `programs`.
# Obligatorio: name. Lo demás aparece en la página solo cuando está lleno:
#   institution: "..."
#   period: { start: "AAAA-MM", end: "AAAA-MM" }   # sin end si sigue en curso
#   highlight: "..."                               # reconocimiento breve
#   text: "..."                                    # *cursiva* entre asteriscos
#   logo: "/images/education/{nombre}-logo.webp"
#   cover: { src: "/images/education/{nombre}/cover.webp", alt: "..." }   # foto principal o diploma
#   gallery: lista de fotos con src y alt, igual que cover
title: "Formación"
description: ""           # para buscadores; pendiente de Brayan
category: "education"
draft: true               # faltan fechas e imágenes
lang: "es"
translationKey: "formacion"
main:
  - name: "Ingeniería en Sistemas y Redes Informáticas"
    institution: "Universidad Gerardo Barrios (UGB)"
  - name: "Ciberseguridad"
    institution: "Escuela Superior de Innovación y Tecnología (ESIT)"
  - name: "Bachillerato Técnico Administrativo Contable"   # confirmado por Brayan (2026-12-25)
    institution: "Instituto Nacional de Sesori"
    period: { start: "2021", end: "2023" }
    highlight: "Primer lugar de la promoción (3.er año)"
    text: "Cursar el bachillerato en el Instituto Nacional de Sesori fue una etapa muy positiva que me dio bases sólidas en contabilidad, organización y administración. Más allá de lo académico, esta experiencia me permitió dar el salto hacia nuevas oportunidades de formación desde esa etapa: ingresar al Programa Oportunidades de Fundación Gloria Kriete y cursar dos programas de inglés, *Inglés para un Futuro Mejor* y un curso impartido por la UNIVO con apoyo de INSAFORP (institución ya desaparecida). Cerrar el tercer año como primer lugar de la promoción fue el resultado de ese esfuerzo constante."
    cover:
      src: "/images/education/instituto-nacional-sesori/cover.webp"
      alt: "Con toga y birrete azules, sostengo mi diploma de bachiller y el de primer lugar en rendimiento académico."
    gallery:
      - src: "/images/education/instituto-nacional-sesori/award.webp"
        alt: "Recibo el diploma de primer lugar en rendimiento académico durante la ceremonia de graduación."
      - src: "/images/education/instituto-nacional-sesori/gallery-01.webp"
        alt: "Camino con toga y birrete durante la ceremonia de graduación."
      - src: "/images/education/instituto-nacional-sesori/group.webp"
        alt: "Con mi grupo de bachillerato el día de la graduación en el Instituto Nacional de Sesori."
  - name: "Programa Oportunidades"
    institution: "Fundación Gloria Kriete"
programs:
  - name: "Global Citizens Challenge"   # falta la institución que lo organiza
approval:
  textApproved: false
  factsVerified: false
  imagesApproved: false
---
