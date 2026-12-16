# Qué tiene la v1 y qué le falta a la v2

Comparación función por función entre la aplicación original (`src/`, `index.html`, la que se usa
en la operación) y la reconstrucción (`v2/`). Sirve de lista de pendientes: cuando algo se porte,
se marca aquí.

Estado: ✅ hecho · 🟡 parcial · ❌ falta

## Lo esencial para consultar restricciones

| Qué | v1 | v2 | Nota |
|---|---|---|---|
| Motor de restricciones | ✅ | ✅ | Verificado con 21.235 comparaciones, sin diferencias. 71× más rápido |
| Mapa real con satélite y esquema | ✅ | ✅ | En lienzo, no en SVG |
| Tocar una posición y ver qué cierra | ✅ | ✅ | |
| La pregunta al revés: quién me deja sin este puesto | ✅ | ✅ | |
| Ficha de la posición (tipo, rango, puerta) | ✅ | ✅ | |
| Elegir avión por modelo o categoría | ✅ | ✅ | Aro verde donde cabe, atenuado donde no |
| Aviso cuando el avión no cabe en lo elegido | ✅ | ✅ | |
| E15: elegir cuál de las cinco variantes | ✅ | ✅ | Cuadro con lo que deja sin uso cada una |
| Elegir varias posiciones | ✅ | ✅ | Casilla en el menú; de a una por defecto |
| Acercar, alejar, ver todo, centrar lo elegido | ✅ | ✅ | |
| Cómo se usa (guía) | ✅ | ✅ | Versión corta |
| Buscador de posiciones | ✅ | ✅ | |
| Capas del mapa | ✅ | ✅ | |

## Lo que todavía no está en la v2

| Qué | Dónde está en la v1 | Falta |
|---|---|---|
| **Buscar aerolíneas y filtrar por zona o categoría** | `08-buscador.js` | ❌ La v2 solo busca posiciones |
| **Pestaña «Sala y datos»** de la posición | `07-hoja.js`, `PSN_SALA` | ❌ Qué sala y qué puerta sirve cada PSN |
| **Selector de sectores** (varios a la vez, aislar un muelle) | `09-sectores.js` | ❌ |
| **Lista de posiciones y vista aislada** | `15-lista-psn.js` | ❌ |
| **Tarjeta flotante de la PSN en computador** | `19-tarjeta-psn.js` | 🟡 Lo hace la hoja de abajo |
| **Editor de restricciones** | `11-editor-reglas.js` | ❌ Agregar, cambiar y borrar reglas |
| **Editor de posiciones** (mover, rotar, tamaño) | `12-editor-posiciones.js` | ❌ Es como el usuario acomodó las 127 |
| **Editor de calles y edificios** | `14-e15-formas.js` | ❌ |
| **Guardar y descargar la versión con los cambios** | `13-sugeridas.js` | ❌ Sin esto los editores no sirven de nada |
| **Posiciones sugeridas por prioridad** | `13-sugeridas.js`, `PREFU` | ❌ |
| **Criterios de asignación** (muelles, contacto antes que remota) | `17-asignacion.js` | 🟡 El motor los usa para simular; no hay pantalla |
| **Banco de salidas y cruce de salas** | `18-salidas.js` | ❌ |
| **Ocupación medida con ADS-B y el histórico** | `16-ocupacion.js` | ❌ La v2 simula a partir de la operación |
| **Escenarios de máxima ocupación** | `05-mapa.js`, `SCENARIOS` | ❌ |
| **Traer datos de un archivo propio (CSV/JSON)** | `22-periodo.js` | ❌ |
| **Traer datos de OpenSky** | `22-periodo.js` | ❌ |
| **Ajustes de apariencia** (letra, transparencia, tamaños) | `20-linea-tiempo.js`, `AP`/`TAM` | ❌ |
| **Modo oscuro a mano** | `07-hoja.js` | 🟡 La v2 sigue al sistema, sin botón |
| **Copia de los ajustes entre dispositivos** | `01-datos.js`, `CKEYS` | ❌ |

## Avisos (los mensajes que salen abajo)

La v1 tiene unos sesenta. La v2 ya tiene el mecanismo (`avisar()` en `v2/src/ui/90-app.ts`) y los
que importan para consultar restricciones:

- El avión elegido no cabe en la posición que se tocó.
- El avión elegido no cabe en varias de las ya elegidas.
- La posición está restringida por otra que ya está elegida (no se deja elegir).
- No hay nada elegido para centrar.

Los demás avisos de la v1 son de funciones que la v2 todavía no tiene (editores, importación de
archivos, OpenSky, sectores, banco de salidas). Se portan junto con su función, no antes.

## Cómo se usa esta lista

Al portar algo: se marca ✅ aquí, se anota en `CHANGELOG.md` y se corre
`node v2/herramientas/armar.mjs` y `python3 -I v2/herramientas/probar.py`.
