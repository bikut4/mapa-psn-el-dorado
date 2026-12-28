# Guía del proyecto — Mapa PSN El Dorado

Léeme antes de tocar nada. Esta guía existe para que cada cambio cueste lo menos posible:
**no hay que explorar el proyecto otra vez ni leer el archivo grande**.

## Qué es

Consultor de restricciones entre posiciones de estacionamiento (PSN) del aeropuerto El Dorado
(SKBO/BOG), para OPAIN. Es **una sola página web sin dependencias ni servidor**: `index.html` se
abre con doble clic y funciona sin internet (salvo la capa satélite y el botón de datos recientes).

- **Entrega:** se publica aquí, en `main`. El usuario prefiere que los cambios se suban al
  repositorio; además se le manda el archivo suelto cuando lo pide ("dame el HTML para local").
- **Idioma:** todo en español, de Colombia, sin tecnicismos innecesarios. El usuario trabaja en la
  operación del aeropuerto, no programa.

## La raíz solo lleva al menú

- `index.html` de la raíz **redirige** a `https://bikut4.github.io/mapa-psn-el-dorado-ocupacion/`, donde vive el único
  menú principal (con tiempo real e instalar). No vuelvas a poner aquí una copia del menú: se separan.
- La v1 completa se arma en **`mapa/index.html`** (`tools/build.py` y las pruebas apuntan ahí).

## Hay dos versiones

- **v1** (`src/`, `data/`, `mapa/index.html`): la que se usa en la operación. Todo lo de abajo es de ella.
- **v2** (`v2/`): la reconstrucción en TypeScript, con el mapa en canvas y el cálculo en un hilo
  aparte. Núcleo terminado y con paridad verificada; faltan por portar los editores, la ocupación
  ADS-B y la importación de datos. Léela en `v2/LEEME.md`. **No mezcles las dos**: un cambio de
  reglas o de datos se hace en `data/` y se copia a `v2/datos/`.

## La aplicación de solo restricciones se fue de aquí

- Vive en **su propio repositorio**, `bikut4/restricciones-psn-el-dorado`, y **se trabaja en otro
  chat**. Ya no hay copia en esta carpeta: si hay que cambiarla, se clona ese repositorio.
  Lleva sus propios datos fuente y su exportador.
- Lo único compartido es la tabla de reglas: un cambio de reglas hay que hacerlo en los dos lados.
- **`python3 -I tools/exportar.py`** copia los datos de la v1 a la v2
  aplicando las posiciones que el usuario guardó dentro del archivo (`data/emb.json`). **Córrelo
  siempre** después de tocar `data/reglas.json` o `data/geo_mapa.json`, o las PSN del mapa real
  quedan donde estaban antes de que él las acomodara (127 de ellas).

## Clave de edición

- `src/clave.js` es **copia idéntica** de la de `bikut4/mapa-psn-el-dorado-ocupacion`, y va también dentro de
  `swing-gate/index.html`. **La clave nunca se escribe en el repositorio** (es público): solo su huella, que cambia
  `tools/clave.py` de allá. Lo protegido: `src/js/24-clave.js` (v1) y el final de `swing-gate/index.html`.

## Reglas de trabajo (así se ahorra)

1. **No leas `mapa/index.html`.** Es un archivo **generado** de 600 KB. Está en el repositorio solo
   porque es lo que se publica y se descarga.
2. **Edita en `src/`**, que está partido en piezas pequeñas (ver el mapa de abajo). Para encontrar
   algo: `grep -n "texto" src/js/*.js src/styles.css src/body.html`.
3. **Edita con la herramienta de edición**, no con scripts de parches. (En sesiones viejas se usaban
   `patchNN.py`; ya no hacen falta y cuestan el triple.)
4. **Arma y prueba** con dos comandos:
   ```
   python3 -I tools/build.py     # src/ + data/ -> index.html
   python3 -I tools/test.py      # humo en teléfono, horizontal y computador
   ```
5. **Publica** con uno:
   ```
   bash tools/release.sh "Mensaje corto en una línea"
   ```
   (arma, prueba, hace commit y push; si la prueba falla, no publica)
6. **No toques `data/*.json` a mano** salvo que el cambio sea de datos. Son grandes y se inyectan en
   el armado; abrirlos gasta contexto para nada.

## Estructura

```
src/head.html        <head> y metadatos
src/styles.css       todo el CSS (una hoja)
src/body.html        el marcado: mapa SVG, barra superior, menús, hoja inferior, modales
src/js/NN-nombre.js  el código, en orden de carga (se concatenan por nombre)
src/tail.html        cierre
data/*.json          datos que se incrustan donde el código dice /*@nombre@*/
tools/build.py       arma index.html
tools/test.py        prueba de humo
tools/release.sh     arma + prueba + commit + push
tools/split.py       partió el archivo original (no hay que volver a usarlo)
```

El armado es literal: `head + <style> + styles.css + </style> + body + <script> + js + </script> + tail`,
y cada `/*@nombre@*/` se reemplaza por `data/nombre.json`.

## Dónde está cada cosa

| Archivo | Qué contiene |
|---|---|
| `01-datos.js` | Copia de seguridad entre dispositivos (`CKEYS`, `PRISTINE`), y los datos incrustados: `DATA` (posiciones y reglas), `SCENARIOS`, `EMB` |
| `02-aeronaves.js` | Siluetas en planta por tipo (`ACFT`, `avSymbol`), envergaduras (`ENVERG`, `ENV_STD`), tamaño por categoría, escala propia por posición (`PSZ`) |
| `03-layout.js` | Esquema: coordenadas de cada PSN, zonas y edificios (`baseLayout`, `BASE_ZONES`, `BASE_BLDS`) |
| `04-reglas.js` | Motor de restricciones: `appliesRule`, `computeAffectedFor`, `computeAllAffected`, `catAsumida`, `fits`, `verdictLines` |
| `05-mapa.js` | Construcción y dibujo del mapa: `buildMap`, `renderMap`, `tamNodo`, `sizeNode`, barra de selección, escenarios de máxima ocupación |
| `06-camara.js` | Cámara y gestos: `applyCam`, `camBox`, `goTo`, `fitAll`, `focusSel` |
| `07-hoja.js` | Hoja inferior (dock): pestañas Restricciones / Mi avión / Datos, modo oscuro |
| `08-buscador.js` | Buscador, sugerencias, filtros por zona y categoría (`FZONES`), tablas de aerolíneas (`BOG_AIRLINES`) |
| `09-sectores.js` | Selector de sectores con varios a la vez (`setSectores`, `SECTOR_PSN`), aviso inicial y guía |
| `10-mapa-real.js` | Mapa real: proyección (`GEO`), capas, teselas satélite, calles de rodaje, visibilidad de controles del HUD y las **tres pestañas** (`MODOS`, `setModo`: restr / ocu / linea) |
| `11-editor-reglas.js` | Editor de restricciones: listas, formulario, guardar reglas |
| `12-editor-posiciones.js` | Editor de posiciones: mover, rotar, tamaño del avión (`mvSizeAplica`), `POS` |
| `13-sugeridas.js` | Posiciones sugeridas por prioridad (`PREFU`, `prefUsuario`, `psnSugerida`) y descarga de la versión editada |
| `14-e15-formas.js` | E15 unificada, sombras, editor de calles y edificios, aviso de versión entre dispositivos |
| `15-lista-psn.js` | Lista de PSN y vista aislada (`focusPsn`) |
| `16-ocupacion.js` | Ocupación estimada con datos públicos: `OCU`, pintado en el mapa, histórico `HIST`, análisis `AN` |
| `17-asignacion.js` | Criterios de asignación: `asignar`, `costoPsn`, muelles por aerolínea, anticipación 40/90 min |
| `18-salidas.js` | Ejemplo de banco de salidas (`SAL`), cruce de salas, puertas de T2 |
| `19-tarjeta-psn.js` | Tarjeta flotante al elegir una PSN en computador; apertura de los paneles de Ocupación (`openOcuPanel`) y de la Línea del tiempo (`openLinPanel`) |
| `20-linea-tiempo.js` | Línea del tiempo (`LIN`): fuente medida (ADS-B) y operación del día (`OPER`), apariencia (`AP`), tamaños (`TAM`) |
| `21-init.js` | Encuadre inicial |
| `22-periodo.js` | Periodo a la medida: `periodoDatos` (arma la ocupación de N días, es también el motor de la semana), análisis completo (`analizaPeriodo`, `renderPeriodo`), curva de ocupación contra demanda, y las tres vías para traer datos: banco de pruebas, archivo propio (CSV/JSON) y OpenSky |

CSS: `src/styles.css` está en orden histórico; las secciones nuevas están marcadas
`/* ===== vNN: ... ===== */`. Las variables que controlan la apariencia están en `:root`:
`--ui-fs` (letra), `--panel-op` (transparencia **solo de los menús**), `--panel-w`, `--panel-vh`,
`--lin-h` (alto de la curva), `--lin-fs`.

## Decisiones ya tomadas (no hay que volver a preguntarlas)

- **Criterios de asignación**: posición ya vista con esa aerolínea → sugeridas configuradas (manda
  la de mayor prioridad libre) → muelle por aerolínea (AV, P5 y VB en el sur/muelle D; LA en el
  norte/muelle C) → contacto antes que remotas → menor cierre de vecinas (`costoPsn`, pesa más
  cerrar posiciones grandes) → ajuste de tamaño.
- **Carga**: a las posiciones E; si la aeronave es categoría C o menor, a E18–E28.
- **Ocupación por salida**: la PSN se ocupa 40 min antes del despegue (categoría C o menor) y
  90 min antes (mayor).
- **Colores de asignación**: café = criterio propio, azul claro = asumida por la sala, verde azulado
  = confirmada por ADS-B. Contacto en azul, remotas en morado, cerrada en rojo, elegida en verde,
  ✓ verde = cabe el avión elegido.
- **Tamaño de los iconos**: por categoría OACI (B 22, C 35, D 48, E 62, F 78 m); se puede cambiar a
  envergadura real en Capas → Apariencia. Sin avión elegido, cada posición se dibuja con **la mayor
  categoría que admite**; una categoría o un modelo que la posición no admite **no** cambia el
  tamaño y se avisa con un mensaje (`avisoNoCabe`, `avisoSelNoCabe` en `05-mapa.js`).
- **Sala ↔ PSN**: tabla oficial que entregó el usuario, en `PSN_SALA` / `SALA_PSN`. Las puertas G y
  H de Terminal 2 se reparten a F1–F10 por orden (eso **no** es oficial, está advertido en pantalla).
- **Espigón norte** empieza en la 11, no en la 13.

## Datos

| Archivo | Qué es | Cómo se renueva |
|---|---|---|
| `data/reglas.json` | Posiciones, categorías y las 150 reglas de restricción | A mano o desde el editor de la aplicación |
| `data/geo_mapa.json` | Proyección, calles, edificios y plataformas del mapa real | `tools/build_geo.py`, `tools/osm_net.py` |
| `data/ocupacion_emb.json` | Foto de ocupación (ADS-B + tablero) | `tools/build_ocu2.py` con red |
| `data/historico_emb.json` | Movimientos por hora de 19 h | `tools/hist.py` |
| `data/analisis_emb.json` | Análisis de capacidad | `tools/analisis.py` |
| `data/salidas_emb.json` | Banco de salidas con puerta real | leído de tableros públicos |
| `data/operacion_emb.json` | Banco de pruebas: 446 salidas del día con rotación | `tools/genoper.py` |

**Límites conocidos de las fuentes**: Flightradar24 prohíbe la extracción automatizada (no se usa);
`eldorado.aero` tiene control antibot y no se resuelven captchas; OpenSky solo entrega ventanas que
terminan en el momento de la consulta (máximo ~18 h) y limita por frecuencia; el contenedor de
trabajo suele no tener salida a esos servicios, así que los datos se traen con las herramientas web
o se dejan como están.

## Rendimiento (v75)

- **El tamaño del lienzo se mide una vez** (`vw()`/`vh()` en `06-camara.js`). No vuelvas a leer
  `svg.clientWidth` dentro de un gesto: obliga a recalcular la página entera (12 ms por cuadro).
  Si algo cambia el tamaño del lienzo, llama `window.__vInval()`.
- Los movimientos se agrupan con `camPinta()` (un `applyCam` por cuadro). No llames `applyCam`
  directamente desde `pointermove`.
- Mientras hay gesto, `document.body` lleva la clase `moviendo`, y con `fluido` (capa opcional)
  también se ocultan los rótulos de las PSN. Los textos son un tercio del costo de dibujar.
- **El fondo satelital está fuera del SVG**, en `#tileLayer` (HTML), y se mueve con una sola
  transformación (`window.__tileCam`). No lo devuelvas a `<image>` dentro del SVG.
- Los nombres de sector cachean el rectángulo de cada zona y su propio ancho; si mueves posiciones
  desde código, sube `window.__zrVer`.
- Para medir: `python3 -I tools/perf_geo.py 4` (costo por cuadro), `tools/perf_capas.py` (qué capa
  cuesta) y `tools/perf_exp.py` (probar candidatos).

## Rendimiento (v73)

- Los datos se incrustan como `JSON.parse('…')` (lo hace `tools/build.py`); **`emb` es la excepción**
  y sigue siendo literal porque «Guardar y descargar» reescribe ese bloque entre `/*EMB*/` y
  `/*EMB_END*/`.
- `computeAllAffected` y `getSelectedRestrictionMap` están memorizados por firma de la selección;
  si tocas las reglas desde código, sube `RULES_VER` para que olviden lo guardado.
- El arranque va en dos tiempos (`21-init.js`): primero `render()` y después, en el cuadro
  siguiente, `setGeo(...)`. No lo juntes otra vez.
- La línea del tiempo coalesce los pasos con `requestAnimationFrame`; no llames `linIr` en bucle
  desde un evento de entrada.
- Para medir: Playwright con `Emulation.setCPUThrottlingRate` 4x u 8x simula bien un teléfono.

## Cosas que conviene saber

- Los ajustes del usuario viven en `localStorage` y viajan en la versión descargada: reglas
  (`psn_v29_rules`), posiciones (`psn_v30_pos`), calles y edificios (`psn_v31_*`), sugeridas
  (`psn_v68_pref`), apariencia (`psn_v62_ap`), tamaños de la línea (`psn_v55_tam`), pestaña
  (`psn_v48_modo`). Si agregas un ajuste que deba viajar, súmalo a `CKEYS` en `01-datos.js`.
- Varias variables globales se declaran con `let`/`const` cerca del final (por ejemplo `POS`, `AP`,
  `PREFU`). Si una función que corre **al cargar** las usa, hay que protegerla con una variable
  `var` auxiliar (como `PSZ` o `APTAM`) o con `try/catch`: `typeof` no sirve para `let` sin inicializar.
- **Una estancia tiene que durar al menos un paso.** Si `i1<=i0`, el barrido de eventos libera la
  posición antes de ocuparla y queda tomada para siempre: el pico bajaba día a día sin motivo.
- `catOf` devuelve `null` para un modelo desconocido (antes reventaba, y eso tumbaba la
  importación de archivos con tipos que el mapa no conoce).
- Una aeronave que se queda más de 4 h se parquea donde quepa, incluidas la plataforma de carga y
  mantenimiento (quinto parámetro `largo` de `operPsn`). Sin eso el modelo saturaba de noche.
- `renderMap` está envuelto varias veces (ocupación, sectores, E15). Lo que dependa del tamaño o del
  icono de un nodo debe correr **después** de esas envolturas.
- Cuando cambies algo visual, revisa teléfono (390×800), horizontal (880×420) y computador
  (1440×900): `python3 -I tools/test.py --shot` deja capturas en `tools/_shot_*.png`.
- El `CHANGELOG.md` se escribe en español y en la misma frase que entendería el usuario.

## Estilo visual (v96)

- `index.html` (menú) y `swing-gate/index.html` llevan dentro una **copia idéntica** de `src/estilo.js` de
  `bikut4/mapa-psn-el-dorado-ocupacion`: la paleta, la letra y los tamaños se eligen en el menú de inicio de
  ese repositorio (mismo localStorage, clave `psn_v96_estilo`). En Swing gate solo queda el botón claro /
  oscuro; «Personalizar la vista» ya no trae tema, letra ni colores (los colores del plano se eligen en el
  menú de inicio y se guardan en `swingPerso.pal`). Las variables `--bg`, `--card`, `--ink`, `--mut`,
  `--line` apuntan a las del manual al final del archivo. Si cambias `estilo.js`, cámbialo en los tres.

## Swing gate en 3D

- La ventana **3D** de `swing-gate/index.html` carga `swing-gate/sg3d.js` solo al abrirla. Ese archivo es **generado**
  (three.js incluido): no se lee ni se edita. El código está en `swing-gate/src3d/`: `geo.js` (medidas en metros, puertas,
  recorridos y salas), `flujo.js` (dónde va cada pasajero a cada hora, sin guardar estado), `escena.js` (edificio y
  aviones), `gente.js` (personas) y `main.js` (cámara, controles y textos). Se arma con `bash tools/build3d.sh`.
- El 3D no calcula puertas ni recorridos: los pide a la página con el objeto `api` (bloque «ventana 3D» de `index.html`).
  Una puerta nueva o una regla nueva se cambia en la página; en `geo.js` solo va su lugar.
- **Personas y canino**: `swing-gate/sg3d-gente.js` (**generado**, 4,3 MB, se carga junto con `sg3d.js`). Lo arma
  `src3d/gente_arma.py` con datos libres CC0: MakeHuman (paquete npm `ara3d-data` 1.4.0, solo sus datos) y un perro de Quaternius
  (repositorio `mintdotgg/free-low-poly-models`). `gente.js` los dibuja repetidos; las poses las dobla la tarjeta gráfica (28
  poses: 0–11 camina, 12–23 con maleta, 24 de pie, 25 con celular, 26–27 sentado). `avion.js`: aviones y equipos de plataforma.
- **Plataforma y edificio por fuera** (pedido del usuario: igual al modelo 3D general, «Simulación 3D» de `mapa-psn-el-dorado-ocupacion`):
  `mundo.js` trae de allá las formas (`52b-sim-mundo.js`: `avion3d`, `EQ`; un solo material, el acabado va en cada punto) y `Equipos`
  las repite; `plataforma.js` = señalero, guías de ala, equipos y tractor según la hora (`api.avion` da `llega`, `sale`, `emb`);
  `suelo.js` = losas, líneas, muro de servicio, mástiles; `cascara.js` = fachada, cubierta, puentes cerrados y resto de T1.
  `transparencia()` en `main.js`: con la cámara adentro todo es sólido; desde afuera manda la barra (`trans`), también para los
  pisos del 8.70 (`E.ponPisos`). `sen` = señalero en `gente_arma.py` (poses 28–32, `pal` = manos para las paletas); se rehace solo
  él con `gente_arma.py <assets> - ../sg3d-gente.js sen`.
- **Caminar** (pedido del usuario): `caminar.js` = por dónde se pisa (lista `S` de suelos con altura) y con qué se choca (`E.muros`,
  que `escena.js` anota solo al armar los niveles, más las puertas cerradas); `andar.js` = controles, cámara, textos, recorrido del
  pasajero y conversación; `ruta.js` = camino más corto (red de puntos cada 0,5 m) y flechas del piso; `turno.js` = tareas del
  inspector: pone en «nunca» la hora de lo que falta en `F.eq`, así los pasajeros esperan, y al salir rearma el plan (`F.k=''`). Lo que
  se hace caminando es práctica. Si cambias rampas, puentes o escaleras en `escena.js`, cambia también `S`. Siendo inspector se esconde
  el equipo simulado: solo hay un inspector. En pantallas táctiles entra en pantalla completa.
- **Minimapa al caminar**: `mapa.js` (copia **idéntica** en `src/terminal/3d/` de `mapa-psn-el-dorado-ocupacion`; trae su propio CSS) dibuja
  `E.muros` y los suelos `E.pisosM` (los anota `caminar.js`); lo propio de este edificio (rótulos, niveles, baños) va en `mapa_datos.js`.
- **Bloque central** (`interior.js`): baños, ascensores, escaleras, cuartos y tiendas amoblados, leídos de los dos planos. `BANOS` = a dónde
  lleva el botón Baño, `SERV` = puertas de personal (`f` = 1 en el 8.70), `TIENDAS`, `LUGARES` = nombre de cada sitio al caminar. En el 8.70,
  baños 45–62 = internacional y 65–82 = nacional. Nombres de tiendas: directorio de eldorado.aero, muelles B y C; el local de cada una es
  supuesto. `PPU` en `geo.js` = puertas de los puentes (D = 4.70, E = 8.70); abren con el vuelo (`puente()` en `main.js`): las abre la
  aerolínea (confirmado). El inspector pasa libremente por **todas** las puertas (`abre()` en `andar.js`, `M.libre`).
- **Sitios que se revisan** (`sitios.js`, pedido del usuario): baños, cuartos y tiendas de cada sala (`SALAS`), pasillo (`PASILLO`) y de la ronda
  del bloque central antes del primer vuelo (`BLOQUE`, `rondaBloque()` en la página, procesos con `bloque` y `nodos:[]`).
  La ronda **se repite con cada esterilización** de una sala del 8.70 (decisión del usuario): `tras` = la sala que va primero; sin los
  baños, que van con la sala, y cede el turno en `equipo.js` si atrasaría a otra tarea.
- **Copia en «Interior de la terminal»**: `src/terminal/3d/` de `mapa-psn-el-dorado-ocupacion` parte de este `src3d/`. Un cambio de reglas en
  `equipo.js`, `sitios.js`, `revision.js` o en `procesos()` de la página se repite allá (`bash tools/terminal3d.sh` antes de `build.py`). Si mueves una pared,
  revisa que el recorrido no la atraviese.
- **Variedad de los pasajeros** (`flujo.js`): grupos (`junto`), paso y lado que varían, pausas (`pau`) y paseos por la sala o al baño
  (`ps`). Todo sale de la semilla de cada persona: a la misma hora, siempre la misma escena.
- **Esterilización** (ventana `est`, `pintaEst`): `procesos()` = `cambiosSala()` + `cambiosTramo()` (pasillos que cambian de tipo).
  **Un solo inspector, con seguridad, hace todos los cambios de puertas** (decisión del usuario; no poner inspectores por puerta):
  `src3d/equipo.js` ordena su día (tareas con desde / plazo, `J` = cambios de puerta con su hora real `h`, `R` = procesos) y
  `Flujos.cambios()` dice qué puertas y cuándo. La puerta se ve abierta según `eq.abierta`, no según `rutear`; los pasajeros
  esperan con `habil()`. El mismo modelo (`#v3`) se pasa de ventana y `V3.modo('est')` esconde pasajeros y aviones.
- **Cambio de sala**: `cambiosSala()` en la página dice cuándo; `src3d/revision.js` mueve al inspector, seguridad, guía y
  canino, y la hora en que la sala queda lista retrasa la entrada del vuelo siguiente (`Flujos.lista`).
- **Regla de la punta** (del usuario, en `rutear0`): mientras aborda la 19 o la 20, B6 cerrada, sin rutas alternas (también B7
  para la 20 y B8 para la 19) y sin desembarques por T, P o L0. Antes de abordar (`abordaIni`, mitad del tiempo de sala:
  supuesto) los pasajeros solo ocupan la sala y se puede desembarcar.
- **Puertas de la sala C7/B7**: `puntaSala(t)` en la página dice la configuración y cuál está abierta (A = 19, B = 20; cada una
  abre solo con su vuelo, decisión del usuario). En `geo.js`: `PSALA` (puertas), `PORTAL` (portales de vidrio
  dentro de la sala). En el pasillo de la punta solo existen B6 y B7: no poner otras puertas entre ellas. `EMER8` = puertas de emergencia. La C8 y la C9 nacional piden también A22 y A17
  (`reglaEsc`, confirmado por el usuario); el 3D las abre unos minutos antes, cuando llegan los primeros pasajeros. `acomoda()` en `main.js` separa los rótulos que se montan.
- **Vuelos simulados** (`STL`, clave `swingSimTl`): `entrarSim()` cambia `st.acc` por la secuencia y guarda los del día en
  `SIMU`; mientras `SIMU` exista no se guarda nada en `swingSemana3`. Quien cambie de día debe llamar `salirSim(true)`.
- Supuestos escritos en pantalla: 150 y 240 pasajeros por avión, paso de 72 m/min, rampas de ida y vuelta y camino del
  filtro a cada sala del 8.70.
- Acabados tomados de las fotos de «Aeropuerto Internacional El Dorado» en architectural.hunterdouglas.com.co (solo como
  referencia: las fotos no se copian al repositorio).

## Textos editables (v129)

- `swing-gate/index.html` lleva en el `<head>` una **copia idéntica** de `src/textos.js` de `bikut4/mapa-psn-el-dorado-ocupacion`
  (`TXT`): cambia los textos al mostrarlos según lo guardado en el editor de ese repositorio (`textos/`). La guía pasa por
  `TXT.paso('swing',…)`. Después de cambiar esta página, cópiala allá a `src/vendor/swing-gate.html` y ármalo: de ahí salen
  la lista de textos y la copia que se ve en tiempo real.
