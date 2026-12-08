# Simuladores de AION 2

Simuladores gratuitos en español para practicar mecánicas de Expediciones, Mazmorras y Santuarios de AION 2. Proyecto de la comunidad hecho por Zinckon (La Academia Shugo).

Web: https://ludra-zinckon.pages.dev

## Mapa del sitio

- `index.html` → `/` portada
- `expedicion.html` → `/expedicion` (en desarrollo)
- `mazmorras.html` → `/mazmorras` (en desarrollo)
- `santuario.html` → `/santuario`
  - `ludra.html` → `/ludra` Forja Abismal: Ludra
    - `ludra-draupnir.html`, `ludra-urugugu.html`, `ludra-zikel.html`, `ludra-bingo.html`, `ludra-deus.html`, `ludra-orbes.html`, `ludra-completa.html`
  - `purificatorio.html` → `/purificatorio` Purificatorio de Erosión (en desarrollo)
- `style.css`: estilos compartidos
- `academia-shugo.webp`: imagen de La Academia Shugo de la portada
- `zikel.html`, `urugugu.html`: redirigen a las direcciones nuevas

## Agregar un simulador

En la página de la mecánica, reemplazá la sección `<section class="sim-stage" id="sim">` por el juego.
Cada cambio que se sube a GitHub se publica solo en Cloudflare Pages.

## Idiomas

La web está en 8 idiomas (ES, PR, EN, FR, IT, KR, CH, TW). Los textos están en `i18n.js`: cada elemento traducible tiene `data-i18n="clave"`, y cada clave existe en los 8 idiomas. Al entrar por primera vez se usa el idioma del navegador; la elección del visitante queda guardada. Las banderas (`flag-*.svg`) son del proyecto flag-icons (licencia MIT).
