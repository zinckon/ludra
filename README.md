# LUDRA

Simuladores gratuitos en español para practicar mecánicas de jefes de AION 2. Proyecto de la comunidad hecho por Zinckon.

## Estructura

- `index.html`: página principal con todos los simuladores
- `zikel.html`: Ludra: Zikel Mecánica (se abre en `/zikel`)
- `urugugu.html`: Ludra: Urugugu Mecánica (se abre en `/urugugu`)
- `style.css`: estilos compartidos

## Agregar un simulador nuevo

1. Copiá `zikel.html` con el nombre del jefe (por ejemplo `nuevo-jefe.html`).
2. Cambiá el título y reemplazá la sección `#sim` por el juego.
3. Agregá una tarjeta en `index.html` que apunte a `/nuevo-jefe`.

Cada cambio que se sube a GitHub se publica solo en Cloudflare Pages.
