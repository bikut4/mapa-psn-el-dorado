# v2 · la aplicación reconstruida

Misma herramienta, hecha de otra manera. La v1 (`/src`, `/data`, `index.html`) **sigue funcionando
y es la que se usa**; esta carpeta es el núcleo nuevo, con paridad verificada contra ella.

## Qué cambió de fondo

| | v1 | v2 |
|---|---|---|
| Lenguaje | JavaScript suelto | **TypeScript** (el compilador atrapa los errores antes de publicar) |
| Mapa | 6.900 elementos SVG en el documento | **un lienzo (canvas)**: se dibuja, no se construye |
| Reglas | recorrer 150 reglas comparando textos | **tablas de enteros con índice por posición** |
| Cálculo pesado | en la misma página, congelándola | **hilo aparte** (Web Worker), con respaldo en la página |
| Entrega | un archivo HTML | **un archivo + app instalable** con service worker |
| Pruebas | humo en tres pantallas | humo + **paridad del motor** + medición de cuadros |

## Todo se baja al abrir

Hay una **pantalla de carga** que trae de una vez lo que antes se iba pidiendo mientras uno usaba
la aplicación. Tarda uno o dos segundos más al abrir y a cambio después no se espera nada:

- La **foto satelital de todo el aeropuerto**, en cinco niveles de acercamiento (del 13 al 17).
  Son unas **220 imágenes**; el máximo detalle solo se baja donde hay posiciones, no sobre los
  potreros. Moverse por el mapa después **no pide una sola imagen más**.
- Las **siluetas de los 81 tipos de avión**, convertidas antes de empezar.
- La **operación de la semana ya armada**, con los **336 pasos de la línea del tiempo resueltos**:
  mover la barra no calcula nada (120 pasos en 9,5 ms).
- Hay un botón para **entrar antes de tiempo**; lo que falte del satélite se sigue bajando por detrás.

En la versión instalable el service worker **guarda también las imágenes del satélite**, así que
la segunda vez abre sin red.

## La versión de celular

Se rehízo pensando primero en el teléfono:

- **Una sola barra arriba** (56 px): menú, buscador, cambio de vista y línea del tiempo. Antes la
  barra con sus casillas se comía un quinto de la pantalla.
- Las capas, el tamaño de los aviones y los accesos viven en una **hoja que sube desde abajo**.
- La **barra del tiempo va sobre el mapa**, no dentro del panel: se recorre el día viendo la
  plataforma. Trae atrás, reproducir, adelante, ir al momento más lleno y cerrar, con botones de
  44 px. Con el teclado: flechas y barra espaciadora.
- El panel del periodo es una hoja de 86 % de alto con tirador; el botón «Recorrerlo en el mapa»
  la cierra y abre la barra del tiempo.
- En la línea del tiempo, **una posición cerrada por restricción ya no se dibuja como avión**: se
  marca el puesto con un círculo rojo, porque ahí no hay nadie. Lo ocupado resalta.
- En computador hay una **leyenda de colores** fija en la parte de arriba.

Medido en pantalla de teléfono (390×844, doble densidad) con el procesador frenado **8 veces**:
arrastrar da **16,7 ms por cuadro** (60 por segundo) de cerca, a media distancia y de lejos, y
reproducir la línea del tiempo también.

## Lo medido

| | v1 | v2 |
|---|---|---|
| Consultar restricciones (274.000 consultas) | 640 ms | **9 ms** · 71 veces más rápido |
| Armar 7 días de operación | ~2,5 s | **22–35 ms** |
| Armar 30 días (15.277 estancias) | no se podía | **340 ms** con el procesador frenado 4×, y en la app va en el hilo aparte |
| Arrancar | 1,13 s (procesador frenado 4×) | **21–29 ms** |
| Arrastrar el mapa real (procesador frenado 4×) | 66 ms por cuadro (17 ms tras la v75) | **16,7 ms** a cualquier acercamiento, que es el tope de la pantalla |
| Recorrer la línea del tiempo | recalculaba cada paso | **0,08 ms por paso** (vienen resueltos) |
| Imágenes pedidas mientras se usa el mapa | las que hicieran falta | **ninguna** |
| Tamaño | 660 KB | **267 KB** |

Paridad del motor: **21.235 comparaciones** (137 posiciones × 6 categorías + 137 × 149 modelos)
contra el motor de la v1, **cero diferencias**.

## Cómo está organizado

```
src/nucleo/   sin pantalla, compila igual en la página y en el hilo
  10-tipos      categorías, tipos de dato, efectos
  20-red        las 137 posiciones y las 150 reglas compiladas a tablas
  25-flota      qué avión opera cada vuelo
  30-operacion  de una lista de vuelos a la ocupación de la plataforma
  40-analisis   picos, sectores, tamaños, cuellos de botella
src/ui/       la pantalla
  10-estado     qué se está mirando
  20-siluetas   cada tipo de avión, dibujado una vez como Path2D
  30-lienzo     el mapa: capas, cámara, recorte de lo que no se ve
  40-gestos     arrastrar, pellizcar, rueda, toque
  50-fondo      el satélite, en su propia capa
  90-app        el armado y los paneles
src/hilo/     el calculador que corre aparte
datos/        los mismos datos de la v1
herramientas/ armar.mjs · probar.py · paridad.mjs
dist/         lo que se entrega
```

## Los tres comandos

```
node herramientas/armar.mjs      # compila y arma las dos entregas
python3 -I herramientas/probar.py --shot   # humo en tres pantallas + medición
node herramientas/paridad.mjs    # el motor nuevo contra el de la v1
```

## Qué ya hace

Mapa real y esquema, satélite, cámara y gestos, selección de posiciones con sus restricciones
explicadas, buscador por número, capas, periodo de fechas a la medida con su curva de ocupación
contra demanda, análisis completo (pico, sectores, tamaños, bloqueo por restricciones, posiciones
nunca usadas) y línea del tiempo recorriendo el periodo con el mapa pintándose.

## Qué falta portar de la v1

En este orden, que es el de utilidad:

1. Editor de restricciones y de posiciones, con lo que el usuario ya tenga guardado.
2. Ocupación medida por ADS-B, aterrizajes recientes y asignación de llegadas.
3. Importar archivo propio (CSV/JSON del AODB) y traer de OpenSky.
4. Posiciones sugeridas por prioridad.
5. Sectores, filtros y la tarjeta de posición en computador.
6. Guardar y descargar con el estado incrustado.
7. Escenarios de máxima ocupación y la E15 unificada.

Mientras tanto, **la v1 es la que se usa en la operación**.

## Decisiones que conviene no deshacer

- El núcleo **no toca el DOM**: así el mismo código corre en el hilo aparte.
- Las reglas se compilan **una vez** a tablas; nada de comparar textos en caliente.
- Una estancia dura **al menos un paso**, o el barrido libera la posición antes de ocuparla.
- Se arma **un día antes y otro después** del periodo y se descartan.
- El recorte y la transformación del fondo van en **elementos distintos**: si el mismo elemento
  recorta y se escala, el recorte se escala con él y el satélite se encoge a una esquina.
- **Se dibuja todo en un solo lienzo, en cada cuadro.** Medido con el procesador frenado ocho
  veces, el mapa entero cuesta 2 a 4 ms. Guardar las capas quietas en una lámina aparte para
  pegarla corrida costaba 83 ms por cuadro: mucho peor. No lo vuelvas a intentar sin medir.
- **Mientras se arrastra se baja la densidad del lienzo** y al soltar se devuelve la nitidez.
  En una pantalla de doble densidad son cuatro veces menos píxeles por cuadro, y eso es lo que
  decide si el movimiento va a 60 o a 30 por segundo.
- Las posiciones del mapa real salen de `geo_mapa.json` **más lo que el usuario guardó en la v1**
  (`data/emb.json`): se aplican con `python3 -I tools/exportar.py`. Sin eso, 127 posiciones
  quedan donde estaban antes de acomodarlas.
- La **E15** se dibuja como una sola, con la variante que admite el avión o la que esté ocupada.
- Las teselas **viven en memoria pero se cuelgan en la página solo si se ven**: 200 imágenes
  colgadas obligan al navegador a mantener una capa enorme.
- Mientras se arrastra **no se escriben los rótulos**: el texto es lo más caro de dibujar.
- La respuesta del hilo **siempre lleva el número de la petición**, o la página se queda esperando.
- Al abrir desde el disco el navegador no deja crear el hilo: el archivo suelto lleva el mismo
  calculador adentro y lo corre en la página. La versión instalable sí usa el hilo.
