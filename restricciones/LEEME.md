# Restricciones PSN · El Dorado

Responde una sola pregunta, y la responde bien: **si pongo un avión aquí, ¿qué otras posiciones
quedo sin poder usar?** Y la pregunta al revés, que es la que uno se hace parado en la plataforma:
**¿quién me deja sin este puesto?**

No tiene ocupación, ni línea del tiempo, ni análisis de capacidad. Para eso está la otra
aplicación. Esta es solo el consultor de restricciones, y por eso abre en un segundo y pesa 169 KB.

## Qué hace

- **El mapa real** del aeropuerto, con foto satelital, y el **esquema** ordenado. 137 posiciones.
- **Tocas una posición** y te dice qué admite, de qué tipo es, qué puerta tiene, y:
  - **Al ocuparla**: qué posiciones se cierran y cuáles quedan limitadas, con el motivo de cada una.
  - **Al revés**: qué posiciones, al ocuparse, la dejan a ella sin uso.
- **Eliges un avión** (por tipo o por categoría) y el mapa marca con un aro verde dónde cabe, atenúa
  donde no, y te dice en cuántas de las 137 entra. Las restricciones se recalculan con ese avión.
- Puedes elegir **varias posiciones a la vez** para ver el efecto combinado.
- Se instala en el celular y **funciona sin señal**.

## Las dos entregas

| | Qué es |
|---|---|
| `dist/index.html` | Un solo archivo de 169 KB. Doble clic y funciona, sin instalar nada |
| `dist/app/` | La misma aplicación publicable: se instala en el celular y guarda el satélite para abrir sin red |

## Cómo está hecha

TypeScript, sin librerías, sin servidor. El mapa es un **lienzo (canvas)**, no 7.000 elementos en
el documento. Las 150 reglas se compilan **una vez** a tablas de enteros con un índice por posición
de origen y otro por posición afectada; consultar cuesta microsegundos.

```
src/nucleo/   sin pantalla
  10-tipos      categorías, tipos de dato, efectos
  20-red        las 137 posiciones y las 150 reglas en tablas, en los dos sentidos
src/ui/
  10-estado     qué se está mirando
  20-siluetas   cada tipo de avión, dibujado una vez como Path2D
  30-lienzo     el mapa: capas, cámara, capa fija, recorte de lo que no se ve
  40-gestos     arrastrar, pellizcar, rueda, toque
  50-fondo      el satélite, en su propia capa, bajado completo al abrir
  90-app        la interfaz
datos/        reglas, geometría del mapa real, esquema y siluetas
herramientas/ armar.mjs · probar.py
```

Dos comandos:

```
node herramientas/armar.mjs                 # compila y arma las dos entregas
python3 -I herramientas/probar.py --shot    # humo en tres pantallas + medición
```

## Lo medido

| | |
|---|---|
| Abrir (con el satélite completo bajado) | **0,7 – 1,1 s** |
| Arrastrar el mapa, procesador frenado 4× | **16,7 ms por cuadro**, el tope de la pantalla |
| Tamaño del archivo suelto | **169 KB** |

El motor de reglas es el mismo que el de la aplicación grande, verificado contra el original con
21.235 comparaciones (137 posiciones × 6 categorías + 137 × 149 modelos) sin una sola diferencia.

## De dónde salen los datos

- `datos/reglas.json`: las 137 posiciones con su categoría mínima y máxima, y las 150 reglas de
  restricción. Es la misma tabla que usa la aplicación grande.
- `datos/geo_mapa.json`: proyección, calles de rodaje, edificios y plataformas, de OpenStreetMap,
  corregidos a mano. De referencia, no cartografía oficial.
- La foto satelital viene de Esri (World Imagery) y se baja al abrir.

No es la asignación real de OPAIN: sirve para consultar y planear, no para operar.

## Si cambian las reglas

Se edita `datos/reglas.json` y se vuelve a armar. La aplicación grande
(`mapa-psn-el-dorado`) usa el mismo archivo: conviene cambiarlo en un solo lado y copiarlo.
