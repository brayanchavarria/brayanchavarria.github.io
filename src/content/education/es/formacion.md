---
# Página «Formación». Cada elemento es un bloque de las listas `main` o `programs`.
# Obligatorio: name. Lo demás aparece en la página solo cuando está lleno:
#   institution: "..."
#   period: { start: "AAAA-MM", end: "AAAA-MM" }   # sin end si sigue en curso
#   text: "..."                                    # una o dos frases
#   logo: "/images/education/{nombre}-logo.webp"
#   diploma: { src: "/images/education/{nombre}-diploma.webp", alt: "..." }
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
  - name: "Bachillerato Técnico Administrativo Contable"   # nombre tomado del CV
    institution: "Instituto Nacional de Sesori"
  - name: "Programa Oportunidades"
    institution: "Fundación Gloria Kriete"
programs:
  - name: "Global Citizens Challenge"   # falta la institución que lo organiza
approval:
  textApproved: false
  factsVerified: false
  imagesApproved: false
---
