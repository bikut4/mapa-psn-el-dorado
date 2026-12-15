/* Núcleo · tipos y constantes.
   Sin DOM: este archivo también se compila dentro del hilo de cálculo. */

/** Las cinco categorías OACI que usa El Dorado, en orden de tamaño. */
const CATS = ['B', 'C', 'D', 'E', 'F'] as const;
type Cat = (typeof CATS)[number];

/** Índice numérico de la categoría: B=0 … F=4.  −1 si no es una categoría. */
const catIdx = (c: string | null | undefined): number =>
  c === 'B' ? 0 : c === 'C' ? 1 : c === 'D' ? 2 : c === 'E' ? 3 : c === 'F' ? 4 : -1;

/** Datos crudos tal como vienen de `datos/reglas.json`. */
interface PosicionCruda {
  min: string;
  max: string;
  groups?: string[];
  physical?: string;
  gate?: string;
}
interface ReglaCruda {
  source: string;
  target: string;
  condition: string;
  effect: string;
}
interface DatosCrudos {
  positions: Record<string, PosicionCruda>;
  rules: ReglaCruda[];
  models: Record<string, string[]>;
}

/** Qué le pasa a una posición vecina cuando la de origen está ocupada. */
const enum Efecto {
  Ninguno = 0,
  /** Queda cerrada: no se puede usar. */
  Cerrada = 1,
  /** Se puede usar, pero hasta cierto tamaño (`maxCat`). */
  Limitada = 2,
  /** Se puede usar, pero sin ciertos modelos o grupos. */
  SinModelos = 3,
  /** Restricción de movimiento o remolque: la posición sirve, salir de ella no. */
  Movimiento = 4,
  /** Se cierra solo si el avión de la posición de origen es de cierto grupo. */
  CerradaCondicional = 5,
}

/** Una afectación ya resuelta, lista para mostrar. */
interface Afectacion {
  /** Posición afectada. */
  psn: number;
  efecto: Efecto;
  /** Para `Limitada`: índice de categoría máxima. */
  maxCat: number;
  /** Posición que la causa. */
  origen: number;
  /** Regla que la causa, para poder explicarla. */
  regla: number;
}

/** Cuántas palabras de 32 bits hace falta para un conjunto de n posiciones. */
const palabras = (n: number): number => (n + 31) >> 5;
