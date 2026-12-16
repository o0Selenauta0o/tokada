import { initials } from "@/lib/text";

type CoverProps = {
  /** De quién son las iniciales que se ven mientras no hay foto. */
  name: string;
  /** Clases de tamaño/forma que pone quien lo usa: aspecto, redondeo, ancho. */
  className?: string;
};

/**
 * El hueco de la imagen.
 *
 * Todavía no hay fotos de nada, pero un rectángulo gris idéntico repetido 15
 * veces hace imposible juzgar la maqueta. Con las iniciales del artista, cada
 * tarjeta se distingue y el ojo puede evaluar el diseño de verdad.
 *
 * Cuando existan las portadas, esto se vuelve un `next/image` y las 5 partes
 * de la portada que lo usan se arreglan de un solo golpe.
 */
export default function Cover({ name, className = "" }: CoverProps) {
  return (
    <div
      aria-hidden="true"
      className={`grid place-items-center border border-line bg-raised text-ink-muted ${className}`}
    >
      <span className="text-sm font-semibold tracking-widest opacity-60">
        {initials(name)}
      </span>
    </div>
  );
}
