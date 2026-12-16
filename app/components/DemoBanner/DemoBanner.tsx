import Link from "next/link";

/**
 * Aviso fijo de que esto es una demo de portafolio. Los artistas y los
 * eventos son inventados: sin este aviso, un nombre que coincida con el de
 * una persona real parecería un show suyo que no existe.
 */
export default function DemoBanner() {
  return (
    <div className="border-b border-line bg-raised px-4 py-2 text-center text-sm text-ink-muted">
      Demo de portafolio: los artistas, los eventos y los precios son
      inventados y no se vende nada.{" "}
      <Link href="/maquetas" className="font-semibold text-ink underline">
        Ver las 14 pantallas diseñadas →
      </Link>
    </div>
  );
}
