# Mapa de posiciones (PSN) · Aeropuerto El Dorado (SKBO)

Herramienta de consulta de **restricciones entre posiciones de estacionamiento de aeronaves** del
Aeropuerto Internacional El Dorado, Bogotá. Es un **único archivo HTML** que funciona sin conexión:
se abre con doble clic en el computador o en el celular, sin instalar nada.

👉 La aplicación es [`index.html`](index.html).

## Cómo se trabaja este repositorio

`index.html` es un **archivo armado**: no se edita a mano. El código vive partido en `src/`
(hoja de estilos, marcado y 21 piezas de JavaScript) y los datos grandes en `data/`.

```
python3 -I tools/build.py        # arma index.html desde src/ y data/
python3 -I tools/test.py         # prueba de humo en teléfono, horizontal y computador
bash tools/release.sh "mensaje"  # arma, prueba, commit y push
```

En `CLAUDE.md` está la guía completa: qué hay en cada archivo, las decisiones ya tomadas
(criterios de asignación, colores, tamaños, tabla de salas) y los límites de cada fuente de datos.

## Dos pestañas

La aplicación se divide en dos espacios de trabajo, con un conmutador arriba:

- **⚠ Restricciones**: el mapa, la lista de PSN, los filtros y el editor de reglas. Se eligen y se
  quitan posiciones a mano tocándolas, y se ve qué bloquea cada una.
- **🛩 Ocupación**: la ocupación tomada de datos públicos (ADS-B, tablero, asignación sugerida,
  análisis y perfil por hora) junto con los escenarios de máxima ocupación.

Cada pestaña muestra solo sus controles; los sectores del aeropuerto están en una única lista
desplegable.

## Qué hace

- **Mapa real** del aeropuerto con las 137 posiciones en sus coordenadas oficiales (AIP), sobre fondo
  satelital o de calles, con pistas, calles de rodaje y edificios.
- **Restricciones**: al tocar una posición muestra qué posiciones vecinas quedan cerradas o con
  límite de tamaño, en lenguaje claro.
- **Lista de PSN**: lista por sector; al elegir una, el mapa deja a la vista solo esa y las que
  restringe.
- **Mi avión**: eliges tamaño (B–F) o modelo y el resultado se recalcula.
- **Sala y datos**: sala de embarque asociada, si es remota, tipo de vuelo, tamaños admitidos.
- **Máx. ocupación**: escenarios de capacidad máxima.
- **Filtros** por aerolínea, sector, tipo de posición y aeronave.
- **Editores**: restricciones (reglas y límites por posición), ubicación de las posiciones, y
  calles de rodaje y edificios.
- **Guardar y descargar**: genera una copia del HTML con todos tus cambios incrustados, para
  pasarla a otro dispositivo o compartirla.
- **Ocupación estimada**: cruza la señal ADS-B pública de las aeronaves en tierra con el tablero de
  vuelos para mostrar qué posiciones parecen ocupadas ahora. Es una estimación, no la asignación
  real de OPAIN.
- **En computador**: al elegir una posición sale un globo sobre ella con los tamaños de avión que
  admite; al elegir uno, muestra las tres aeronaves de ese tamaño con más operación en El Dorado,
  listas para elegir con un clic. Se desactiva en «Capas → Controles en pantalla».
- **Horizontal**: con el teléfono acostado los controles se van al costado derecho. El botón ◉ los
  oculta todos para despejar el mapa, y en «Capas» se elige cuáles se ven.
- Modo claro y oscuro.

## Cómo se guardan los cambios

Lo que editas se guarda en el navegador donde lo abres. El botón 💾 descarga un HTML nuevo con tus
cambios dentro; al abrirlo en otro dispositivo, esos cambios viajan con el archivo. Si el
dispositivo tiene cambios más nuevos, el mapa avisa y te deja elegir cuál versión usar.

## De dónde salen los datos

| Dato | Fuente |
|---|---|
| Coordenadas de las 137 posiciones, umbrales de pista, anchos de calles de rodaje, puntos SPOT | [AIP Colombia, AD 2 SKBO](https://www.aerocivil.gov.co/servicios-a-la-navegacion/servicio-de-informacion-aeronautica-ais) (Aerocivil) |
| Trazado de las calles de rodaje y contorno de los edificios | [OpenStreetMap](https://www.openstreetmap.org/) © colaboradores de OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/) |
| Sala de embarque de cada posición de contacto (`data/salas_psn.json`) | Tabla operativa aportada por el usuario |
| Posiciones de contacto / remotas / swing gate | Plan Operativo OPAIN v2.0 (oct. 2025), MSER-6.0-11-021 |
| Reglas de restricción entre posiciones | Consultor PSN V15 / AMS6 |
| Aeronaves en tierra y aterrizajes en SKBO | [OpenSky Network](https://opensky-network.org/) · ADS-B abierto |
| Tipo de aeronave, matrícula y operador | [ADSBdb](https://api.adsbdb.com/) |
| Puerta, hora y estado de cada vuelo | [Tablero público de OPAIN](https://eldorado.aero/vuelos/salidas) (lectura manual) |
| Fondo satelital y de calles | Esri World Imagery · OpenStreetMap (se descargan al vuelo; sin internet se ven las formas dibujadas) |

La geometría de OSM se comparó con las 122 posiciones que OSM también tiene: desfase mediano de 5 m,
escala 1,006 y rotación 0,04°; ese desfase quedó corregido.

### Precisiones

- Las posiciones **63–68 y G4–G9** no tienen coordenadas en el AIP: están estimadas y en el mapa
  salen marcadas como «ubic. aprox.».
- La **orientación** de cada aeronave es una estimación; el AIP no la publica.
- Al Terminal T1 se le quitaron las pasarelas de abordaje del contorno y se ortogonalizaron las
  paredes (desviación mediana de 0,9 m respecto al contorno real).
- Los **puntos SPOT** vienen de una lectura automática del PDF del AIP; conviene verificarlos antes
  de depender de ellos. Están apagados por defecto.

## Ocupación estimada

`data/ocupacion.json` guarda la última foto. La aplicación la trae incrustada y, con conexión,
busca una más reciente en este mismo repositorio, así que basta recargar para ver la última.

Cómo se arma cada dato:

- **Posición real**: la API abierta de OpenSky da las aeronaves en tierra con su latitud y longitud;
  cada una se asigna a la PSN más cercana si queda a menos de 45 m del centro. Las que van a más de
  7 km/h se marcan como en rodaje, no como estacionadas.
- **Puertas**: el tablero público de OPAIN da la puerta (A, B, C, D, G, H), que es la numeración de
  cara al pasajero, no la de las PSN.
- **Aterrizajes recientes**: la API de OpenSky devuelve los vuelos que aterrizaron en SKBO en una
  ventana de tiempo (30 min, 1 h o 2 h). Si la aeronave sigue transmitiendo, se sabe en qué posición
  quedó; si apagó el transpondedor, se lista como «sin posición».
- **Tipo de aeronave**: ADSBdb da tipo, matrícula y operador a partir del código Mode-S, y de ahí
  sale la categoría (B a F) con la que se calculan las restricciones. No se usa Flightradar24:
  sus términos no permiten la extracción automática de datos.
- **Cruce avión ↔ vuelo ↔ banda**: el indicativo ADS-B se traduce al número de vuelo (AVA/AVR→AV,
  ARE→LA, EFY→VE, JEC→JA, RPB→P5, NSE→9R…) y se busca en el tablero de llegadas de OPAIN. De ahí
  sale la **banda de equipaje**, que indica si la llegada fue nacional, internacional o de
  Terminal 2. El tablero de llegadas **no publica la sala**, así que la banda acota el sector, no
  la posición.
- **Tabla banda ↔ PSN**: cuando un avión con posición confirmada por ADS-B corresponde a un vuelo
  con banda conocida, queda registrado ese par. Con esa tabla, un avión que ya apagó el
  transpondedor recibe una PSN **probable**. La tabla crece con cada foto.
- **Pares puerta ↔ PSN**: cuando una aeronave vista por ADS-B sobre una posición corresponde a un
  vuelo del tablero, queda confirmado un par. Esa tabla crece con cada foto nueva.

Dos límites que conviene tener presentes: las aeronaves con el transpondedor apagado no aparecen,
así que el conteo es un **mínimo**; y eldorado.aero tiene control antibot, por lo que el tablero se
lee a mano y no se puede automatizar.

## Ocupación por hora

`data/historico.json` guarda el perfil horario: llegadas, salidas y aeronaves en tierra por hora,
con las horas de mayor ocupación destacadas y seleccionables en la aplicación.

El acceso anónimo a OpenSky solo entrega ventanas que **terminan en el momento de la consulta**, con
un máximo de unas **18 horas**; cualquier consulta a un día anterior responde 403. Por eso no hay
días completos previos: el histórico se acumula con cada foto que se publique aquí.

## Asignación sugerida de llegadas

A partir de los vuelos de la ventana elegida, reparte cada llegada en una posición:

1. Los que tienen posición confirmada por ADS-B quedan fijos.
2. Las **salidas** ocupan su posición desde **40 min antes** de la hora de despegue si son de tamaño
   C o menor, y desde **90 min antes** si son de tamaño mayor, hasta que el tablero las dé como
   despegadas (una demora mantiene la posición ocupada).
3. Los vuelos con **sala conocida** toman la posición que corresponde a esa sala, según la tabla
   real de `data/salas_psn.json`. Cuando una sala sirve a dos posiciones (B2 → 28 y 29, A10 → 48 y
   49, D15B → 80 y 81, A1 → 34 y 35…) se elige la que esté libre y menos restrinja.
4. El resto va, en orden: a las posiciones donde ya se vio a esa aerolínea, luego a las de su zona
   habitual (`data/ocupacion.json` guarda lo observado y el mapa trae las zonas típicas de cada
   compañía), **llenando contacto antes que remotas**. Entre las candidatas gana la que **restringe
   menos posiciones grandes**: cerrar una posición de categoría F pesa ocho veces más que cerrar
   una pequeña. En vuelos nacionales, **Avianca y Wingo van al muelle D** (71–89) y **LATAM al
   muelle C** (11–24).
5. Los vuelos de carga van a posiciones E; los de **categoría C o menor, a E18–E28**.
4. Antes de ocupar una posición se comprueba que admita ese tamaño y que no esté cerrada por otra
   ya asignada, usando las mismas reglas de restricción del mapa.

En el mapa cada posición asignada se pinta según de dónde sale: **turquesa** si la confirma ADS-B,
**azul claro** si la posición se asume de la sala, **café** si la decidió este criterio. Un apartado
aparte deja ver solo las posiciones asignadas y las que esas restringen.

Es una propuesta, no la asignación real: OPAIN decide con criterios que no son públicos.

## Análisis de ocupación

`data/analisis.json` cruza las reglas de restricción con el histórico de ocupación y responde tres
preguntas: cuánta capacidad hay por tamaño de avión, cuánto cuesta ocupar cada posición y cómo es
el ciclo del día.

Lo que sale del cruce, con los datos del 14 de diciembre de 2026:

- Con flota tamaño C (A320, B737, que es casi toda la observada) **las restricciones apenas
  muerden**: de 116 posiciones aptas se pueden ocupar 115 a la vez repartiendo bien.
- El cuello de botella son los aviones grandes: solo **42 posiciones admiten tamaño E** y **5
  admiten F**.
- **74 de las 137** posiciones no cierran ninguna vecina al ocuparlas con un tamaño C. En promedio
  cada posición ocupada cierra 0,67 vecinas.
- Las más costosas son las **E15**, que se excluyen entre sí, y la **38**, que cierra tres vecinas.

## Estructura del repositorio

```
index.html        La aplicación completa (un solo archivo, sin dependencias)
data/
  geo.json        Proyección del mapa y posiciones del AIP
  net.json        Calles de rodaje y edificios ya convertidos al mapa
  stands.csv      Coordenadas de las posiciones, tal como las publica el AIP
  osm_raw.txt     Geometría de OpenStreetMap en formato compacto
  ocupacion.json  Última foto de ocupación estimada
  historico.json  Perfil de ocupación por hora
  analisis.json   Capacidad, costo por posición y ciclo del día
tools/            Scripts de Python que generan data/ a partir de las fuentes
```

## Aviso

Herramienta de apoyo. **No reemplaza** el Plan Operativo de OPAIN, el AIP ni las instrucciones de
la autoridad aeroportuaria. Verifica siempre contra la documentación oficial vigente.
