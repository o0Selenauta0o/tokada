import Link from "next/link";
import { CATEGORIES } from "@/app/data/categories";
import type { CategoryId } from "@/app/data/types";

/**
 * La barra de categorías. Y aquí va una de las ideas más útiles de todo el
 * proyecto:
 *
 * Son ENLACES, no botones con `onClick`.
 *
 * Un botón con estado de React tendría que ser un componente de cliente,
 * guardaría la categoría en memoria y esa elección se perdería al recargar,
 * no se podría compartir por WhatsApp y Google nunca vería la página de
 * Teatro. Con enlaces, la categoría vive en la URL (`/?categoria=teatro`):
 * se comparte, se guarda en favoritos, funciona el botón "atrás" del
 * navegador y todo esto sigue siendo HTML hecho en el servidor. Cero
 * JavaScript enviado al visitante.
 *
 * Quien lee la URL es `app/page.tsx`, y de ahí baja por props. Este
 * componente solo recibe cuál está activa.
 */
export default function CategoryBar({ active }: { active: CategoryId }) {
  return (
    <nav aria-label="Categorías" className="border-y border-line bg-bar/40">
      <ul className="no-scrollbar mx-auto flex max-w-7xl gap-3 overflow-x-auto px-4 py-4 md:px-8">
        {CATEGORIES.map((category) => {
          const isActive = category.id === active;
          return (
            <li key={category.id}>
              <Link
                href={`/portada-en-codigo?categoria=${category.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`block shrink-0 rounded-lg px-6 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-accent text-surface"
                    : "bg-raised text-ink-muted hover:text-ink"
                }`}
              >
                {category.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
