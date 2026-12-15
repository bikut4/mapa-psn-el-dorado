# Hilos de trabajo

Cada uno es un chat aparte dentro del proyecto. Copia el texto del hilo que quieras abrir y
pégalo como primer mensaje: ya trae el contexto necesario y no se pisa con los demás, porque
todos trabajan sobre el mismo repositorio y cada uno toca piezas distintas de `src/`.

**Antes de empezar cualquiera**: el chat debe adjuntar el repositorio `bikut4/mapa-psn-el-dorado`
y leer `CLAUDE.md`. Está dicho en las instrucciones del proyecto, así que suele bastar con pegar
el texto del hilo.

---

## 1. Operación real con datos de OPAIN
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Te voy a adjuntar una exportación del AODB/FIDS con
> los vuelos de la última semana. Reemplaza el banco de pruebas (`data/operacion_emb.json` y la
> semana que se arma en `src/js/20-linea-tiempo.js`) por esa operación real: hora programada y
> real, posición asignada, sala, tipo de aeronave y carga. Deja marcado en pantalla que ya no es
> estimación. Publica con `tools/release.sh`.

**Toca:** `tools/genoper.py`, `data/operacion_emb.json`, `src/js/20-linea-tiempo.js`.

## 2. Publicación en línea y app instalable
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Activa GitHub Pages y deja la aplicación instalable
> en celular y computador: manifiesto, iconos, pantalla completa y que funcione sin internet.
> Comprueba que la capa satélite siga sirviendo cuando hay conexión.

**Toca:** `src/head.html`, archivos nuevos del manifiesto, ajustes del repositorio.

## 3. Reglas y límites por posición
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Revisemos las 150 reglas de restricción contra el
> plan operativo: te voy a ir diciendo correcciones. Cambia `data/reglas.json` y mejora el editor
> si hace falta.

**Toca:** `data/reglas.json`, `src/js/11-editor-reglas.js`, `src/js/04-reglas.js`.

## 4. Análisis de capacidad
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Quiero un apartado nuevo de capacidad: cuántas
> aeronaves de cada categoría caben a la vez según distintos criterios, qué posiciones son el
> cuello de botella y qué pasaría si se cambiara una regla.

**Toca:** `src/js/16-ocupacion.js`, `src/js/05-mapa.js`, apartados nuevos en `src/body.html`.

## 5. Asignación y sugeridas
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Afinemos los criterios de asignación y las
> posiciones sugeridas: quiero poder definir reglas por franja horaria y por operación (carga,
> puente aéreo, internacional).

**Toca:** `src/js/17-asignacion.js`, `src/js/13-sugeridas.js`.

## 6. Apariencia y uso en campo
> Trabaja sobre `bikut4/mapa-psn-el-dorado`. Ajustes de uso en plataforma: tamaños, contraste con
> sol, modo de una sola mano y lo que se vea incómodo en el celular.

**Toca:** `src/styles.css`, `src/body.html`, `src/js/10-mapa-real.js`.

---

## Cómo no pisarse entre hilos

- Cada hilo publica con `bash tools/release.sh "mensaje"`, que arma, prueba y sube. Si otro hilo
  publicó antes, basta con hacer `git pull --rebase` y volver a publicar.
- Si dos hilos tienen que tocar la misma pieza, mejor hacerlo en el mismo chat.
- El `CHANGELOG.md` deja el rastro de qué hizo cada uno.
