import Link from "next/link";

/**
 * La barra de arriba: se queda pegada mientras bajas y deja ver la página
 * por detrás.
 *
 * `sticky top-0` (no `fixed`): sticky sigue ocupando su lugar en el flujo, así
 * que el contenido no se esconde debajo y no hay que compensar con un margen
 * a mano. `z-50` para que pase por encima de las tarjetas.
 *
 * El `backdrop-blur-md` no es capricho: semitransparente SIN desenfoque se ve
 * sucio en cuanto pasa una tarjeta por detrás y el texto deja de leerse. El
 * desenfoque es lo que hace que se vea caro.
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bar/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:gap-5 md:px-8">
        {/* Todavía no hay menú. Lleva a "próximamente" en vez de no hacer
            nada: un botón muerto le resta credibilidad a todo lo demás. */}
        <Link
          href="/proximamente"
          aria-label="Menú"
          className="rounded-md p-2 text-ink transition hover:bg-raised"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </Link>

        <Link href="/" className="flex shrink-0 items-center gap-2">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="text-ink"
          >
            <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" />
            <path d="M12 7.5 16.5 10v4L12 16.5 7.5 14v-4z" fill="currentColor" />
          </svg>
          <span className="text-xl font-semibold tracking-[0.2em] md:text-2xl">
            TOKADA
          </span>
        </Link>

        {/* El buscador todavía no busca: manda a "próximamente" con lo escrito
            en la URL. Cuando exista /buscar, se cambia el `action` y ya. */}
        <form
          action="/proximamente"
          role="search"
          className="relative ml-auto hidden w-full max-w-md md:block"
        >
          <input
            type="search"
            name="q"
            aria-label="Buscar eventos o artistas"
            placeholder="Busca un artista o un evento"
            className="w-full rounded-full border border-line bg-raised/70 py-2 pl-4 pr-10 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
          <Link
            href="/proximamente"
            className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-surface transition hover:opacity-90"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/proximamente"
            className="hidden rounded-md px-3 py-2 text-sm text-ink-muted transition hover:text-ink sm:block"
          >
            Registrarse
          </Link>
        </div>
      </div>
    </header>
  );
}
