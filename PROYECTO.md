# Mapa PSN El Dorado — contexto del proyecto

Sube este archivo al conocimiento del proyecto en Claude. Cualquier chat nuevo del proyecto
arranca sabiendo todo esto y no hay que volver a explicarlo.

## Qué es

Herramienta de consulta de **restricciones entre posiciones de estacionamiento (PSN)** del
aeropuerto El Dorado (SKBO/BOG), para la operación de OPAIN. Es **una sola página web**, sin
servidor ni dependencias: se abre con doble clic y funciona sin internet, salvo la capa satélite
y el botón de datos recientes.

- **Repositorio:** `bikut4/mapa-psn-el-dorado`, rama `main`. Lo que se publica es `index.html`.
- **Entrega:** los cambios se suben al repositorio; además se manda el archivo suelto cuando se pide.
- **Idioma:** español de Colombia, sin tecnicismos. El usuario trabaja en la operación, no programa.

## Cómo está hecho (para no volver a explorarlo)

`index.html` es un **archivo armado**, no se edita a mano. En el repositorio:

```
src/styles.css        toda la hoja de estilos
src/body.html         el marcado (mapa SVG, barra, menús, hoja inferior)
src/js/NN-nombre.js   21 piezas de código, en orden de carga
data/*.json           los datos grandes, que se incrustan al armar
tools/build.py        arma index.html          → python3 -I tools/build.py
tools/test.py         prueba en 3 tamaños      → python3 -I tools/test.py
tools/release.sh      arma, prueba y publica   → bash tools/release.sh "mensaje"
CLAUDE.md             la guía completa: qué hay en cada archivo y por qué
```

**Regla de oro para que cada cambio cueste poco:** leer `CLAUDE.md`, buscar con `grep` en `src/`,
editar la pieza que toca y publicar con `release.sh`. Nunca abrir `index.html` (600 KB generados).

## Qué hace hoy

- **Restricciones**: 137 posiciones y 150 reglas; al elegir una PSN muestra qué cierra, qué limita
  y qué obliga a mover, con editor de reglas, de límites por posición y de posiciones sugeridas
  por prioridad.
- **Mapa real y esquema**: coordenadas del AIP sobre satélite, calles de rodaje y edificios
  calcados, o el esquema ordenado por muelles. Siluetas de aeronave por tipo, a escala.
- **Ocupación**: foto actual con datos públicos (ADS-B + tablero), asignación sugerida de llegadas
  con criterios propios, banco de salidas con cruce de salas, análisis de capacidad y por hora.
- **Línea del tiempo**: tres fuentes — medido (18 h de ADS-B), operación del día (543 salidas con
  rotaciones) y semana completa (7 días, 336 pasos, con carga).
- **Apariencia**: tres pestañas, densidad, tamaño de letra, transparencia de menús, tamaños de la
  línea del tiempo; todo se recuerda y viaja en la versión descargada.

## Decisiones ya tomadas

- **Criterios de asignación**: posición ya vista con esa aerolínea → sugeridas configuradas →
  muelle por aerolínea (AV, P5 y VB en el D; LA en el C) → contacto antes que remotas → menor
  cierre de vecinas → ajuste de tamaño.
- **Carga**: a la plataforma E; categoría C o menor, a E18–E28.
- **Ocupación por salida**: 40 min antes del despegue (categoría C o menor), 90 min (mayor).
- **Colores**: contacto azul, remota morada, cerrada roja, elegida verde; asignación café (criterio),
  azul claro (sala) y verde azulado (ADS-B).
- **Tamaños**: por categoría OACI (B 22, C 35, D 48, E 62, F 78 m). Sin avión elegido, cada posición
  se dibuja con la mayor categoría que admite; lo que no cabe no cambia el tamaño y avisa.
- **Sala ↔ PSN**: tabla oficial del usuario. Las puertas G y H de T2 se reparten a F1–F10 por orden
  (no es oficial, está advertido en pantalla).

## De dónde salen los datos y qué no se puede

- **Sí**: OpenSky (posiciones reales, ventanas que terminan en el momento de la consulta, máx. ~18 h),
  tableros públicos leídos página a página (dan puerta y carga), tablero de OPAIN, OSM para la
  geometría.
- **No**: Flightradar24 prohíbe la extracción automatizada; `eldorado.aero` tiene control antibot y
  no se resuelven captchas.
- **Lo que falta para tener la semana real**: una exportación del AODB/FIDS de OPAIN, o un archivo
  de Flightradar24 descargado por el usuario, o una API de horarios de pago (AeroDataBox, AeroAPI,
  Cirium, OAG). Con cualquiera de esas, la semana deja de ser banco de pruebas y pasa a ser real.

## Hilos de trabajo

En `HILOS.md` del repositorio están los hilos sugeridos con el texto listo para pegar como primer
mensaje de cada chat: operación real con datos de OPAIN, publicación en línea e instalable, reglas
y límites, análisis de capacidad, asignación y sugeridas, y apariencia en campo. Cada hilo toca
piezas distintas de `src/` y publica con `tools/release.sh`, así no se pisan.

## Ideas pendientes

- Publicar en GitHub Pages (Settings → Pages → `main` / root) para abrirlo desde un enlace.
- Captura automática del tablero público varias veces al día para construir la semana real.
- Tabla de salas de Terminal 2 (puertas G y H) cuando OPAIN la facilite.
- Regla para mandar aviación general a remotas.
