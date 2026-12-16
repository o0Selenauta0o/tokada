import type { Category, CategoryId } from "./types";

/** El orden de aquí es el orden de la barra de categorías. */
export const CATEGORIES: Category[] = [
  { id: "musica", name: "Música" },
  { id: "teatro", name: "Teatro" },
  { id: "danza", name: "Danza" },
  { id: "comedia", name: "Comedia" },
];

/** Con qué se abre la portada. La música es el gancho del proyecto. */
export const DEFAULT_CATEGORY: CategoryId = "musica";

/**
 * Convierte lo que venga en la URL (`/?categoria=teatro`) en una categoría
 * de verdad.
 *
 * Esto es más importante de lo que parece: `searchParams` es texto que
 * escribe CUALQUIERA en la barra del navegador. Si llega `?categoria=<script>`
 * o `?categoria=banana`, aquí muere y el resto de la app solo trabaja con los
 * cuatro valores válidos. Validar en la frontera, confiar adentro.
 */
export function parseCategory(
  value: string | string[] | undefined,
): CategoryId {
  const raw = Array.isArray(value) ? value[0] : value;
  const found = CATEGORIES.find((category) => category.id === raw);
  return found ? found.id : DEFAULT_CATEGORY;
}
