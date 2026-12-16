import Link from "next/link";

type SectionHeaderProps = {
  title: string;
  /** El paréntesis chiquito del boceto: "(Aparta tu entrada)". */
  hint?: string;
  /** Si se pasa, aparece el botón "Explorar" de la derecha. */
  exploreHref?: string;
};

/** El encabezado que llevan todas las secciones de la portada. */
export default function SectionHeader({
  title,
  hint,
  exploreHref,
}: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <h2 className="text-lg font-semibold text-ink md:text-xl">
        {title}
        {hint ? (
          <span className="ml-2 text-xs font-normal text-ink-muted">
            {hint}
          </span>
        ) : null}
      </h2>

      {exploreHref ? (
        <Link
          href={exploreHref}
          className="shrink-0 rounded-md border border-line px-3 py-1.5 text-xs text-ink-muted transition hover:border-accent hover:text-ink"
        >
          Explorar →
        </Link>
      ) : null}
    </div>
  );
}
