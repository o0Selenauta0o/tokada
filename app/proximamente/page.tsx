import Link from "next/link";

/**
 * El "todavía no". Todos los enlaces de la portada que aún no tienen pantalla
 * (menú, sesión, buscador, "Explorar") terminan aquí.
 *
 * ¿Por qué no dejarlos sin hacer nada? Porque un botón que no responde se lee
 * como una app rota; uno que dice "existe, pero aún no" se lee como una app
 * joven. Y a nosotros nos sirve de lista de pendientes visible.
 */
export default function ComingSoonPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
      <p className="text-xs uppercase tracking-widest text-ink-muted">
        Próximamente
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-ink">
        Esta parte todavía no existe
      </h1>
      <p className="mt-4 text-sm text-ink-muted">
        Tokada se está construyendo por pantallas. Esta es una de las que
        siguen.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-md bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
      >
        Volver a la portada
      </Link>
    </main>
  );
}
