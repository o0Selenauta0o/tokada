import { Children, type ReactNode } from "react";
import SectionHeader from "@/app/components/SectionHeader";

type CarouselRowProps = {
  title: string;
  hint?: string;
  exploreHref?: string;
  children: ReactNode;
};

/**
 * La fila que se desliza de lado. ESTE es el componente que se repite:
 * "Hoy en Tokada", "Artistas" y "Puede interesarte" son todos este mismo
 * archivo con distinto título y distintos hijos dentro.
 *
 * Dos decisiones que vale la pena entender:
 *
 * 1. NO hay librería de carrusel. `overflow-x-auto` + `snap-x` es CSS puro:
 *    el navegador ya sabe deslizar con el dedo, con la rueda del ratón y con
 *    el teclado, y respeta la accesibilidad sin que hagamos nada. Una
 *    librería serían ~30 KB de JavaScript para el visitante a cambio de unas
 *    flechitas. Cuando de verdad hagan falta las flechas, se agregan encima.
 *
 * 2. Si no hay nada que mostrar, la fila NO se dibuja. Es la regla del
 *    arranque en frío: dos filas llenas se ven mucho mejor que cinco filas
 *    con un hueco. Y vive aquí, en un solo lugar, para que ninguna sección
 *    se pueda olvidar de cumplirla.
 */
export default function CarouselRow({
  title,
  hint,
  exploreHref,
  children,
}: CarouselRowProps) {
  if (Children.count(children) === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <SectionHeader title={title} hint={hint} exploreHref={exploreHref} />
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {Children.map(children, (child) => (
          <li className="w-[220px] shrink-0 snap-start md:w-[260px]">{child}</li>
        ))}
      </ul>
    </section>
  );
}
