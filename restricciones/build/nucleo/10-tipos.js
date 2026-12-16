"use strict";
/* Núcleo · tipos y constantes.
   Sin DOM: este archivo también se compila dentro del hilo de cálculo. */
/** Las cinco categorías OACI que usa El Dorado, en orden de tamaño. */
const CATS = ['B', 'C', 'D', 'E', 'F'];
/** Índice numérico de la categoría: B=0 … F=4.  −1 si no es una categoría. */
const catIdx = (c) => c === 'B' ? 0 : c === 'C' ? 1 : c === 'D' ? 2 : c === 'E' ? 3 : c === 'F' ? 4 : -1;
/** Cuántas palabras de 32 bits hace falta para un conjunto de n posiciones. */
const palabras = (n) => (n + 31) >> 5;
