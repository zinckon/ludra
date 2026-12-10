# Simuladores de AION 2

Simuladores gratuitos en español para practicar mecánicas de Expediciones, Mazmorras y Santuarios de AION 2. Proyecto de la comunidad hecho por Zinckon (La Academia Shugo).

Web: https://ludra-zinckon.pages.dev

## Mapa del sitio

- `index.html` → `/` portada
- `expedicion.html` → `/expedicion` (en desarrollo)
- `mazmorras.html` → `/mazmorras` (en desarrollo)
- `santuario.html` → `/santuario`
  - `ludra.html` → `/ludra` Forja Abismal: Ludra
    - `ludra-urugugu.html` (Draupnir + Urugugu + Orbes), `ludra-zikel.html` (Zikel Completo), `ludra-bingo.html`, `ludra-completa.html`
    - `ludra-draupnir.html`, `ludra-orbes.html`, `ludra-deus.html`: redirigen (mecánicas agrupadas o quitadas)
  - `purificatorio.html` → `/purificatorio` Purificatorio de Erosión (en desarrollo)
- `style.css`: estilos compartidos
- `academia-shugo.webp`: imagen de La Academia Shugo de la portada
- `sim-zikel.html`: simulador de Zikel (se muestra dentro de `/ludra-zikel`)
- `zikel.html`, `urugugu.html`: redirigen a las direcciones nuevas

## Agregar un simulador

1. Subí el HTML del simulador como `sim-<jefe>.html`.
2. En `build.py`, agregalo a `SIMS` (ej. `"urugugu": "sim-urugugu.html"`) y regenerá las páginas. Cada vez que actualices un simulador, regenerá las páginas: la dirección lleva una huella del archivo para que nadie vea una versión vieja guardada.
   La página de la mecánica lo muestra embebido, con pantalla completa, y la tarjeta pasa a "Jugar →".
3. El idioma elegido en la web se pasa al simulador (claves `zk2_lang`, `uru_lang` y `bingo_lang` en localStorage; si un simulador nuevo usa otra, sumala en `i18n.js`).
Cada cambio que se sube a GitHub se publica solo en Cloudflare Pages.

## Idiomas

La web está en 8 idiomas (ES, PT, EN, FR, IT, KR, ZH, TW). Los textos están en `i18n.js`: cada elemento traducible tiene `data-i18n="clave"`, y cada clave existe en los 8 idiomas. Al entrar por primera vez se usa el idioma del navegador; la elección del visitante queda guardada. Las banderas (`flag-*.svg`) son del proyecto flag-icons (licencia MIT).
