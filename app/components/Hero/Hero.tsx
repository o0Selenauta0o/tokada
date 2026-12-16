import Link from "next/link";

/** Los lemas del boceto. Dos tonos por línea: el verbo apagado, el resultado
 *  encendido. Es un truco viejo y barato para que un bloque de texto tenga
 *  ritmo sin meter seis tamaños de letra distintos. */
const CLAIMS = [
  { lead: "Vive", rest: "el Momento" },
  { lead: "Conecta", rest: "con Otros" },
  { lead: "Crea", rest: "Comunidad" },
  { lead: "Expresa", rest: "quien eres" },
  { lead: "Comparte", rest: "la Experiencia" },
  { lead: "Descubre", rest: "y Explora" },
];

/**
 * El hero está partido por audiencia, tal como lo decidiste:
 *
 *   Izquierda → el ARTISTA ("publica tu evento").
 *   Derecha   → el CURIOSO ("¿qué es Tokada?"), pegado justo debajo del texto
 *               que describe la experiencia, que es donde nace la duda.
 *
 * El resto de la portada (los eventos) ya le habla al público, así que el
 * artista no vuelve a tener protagonismo hasta la franja de antes del footer.
 */
export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <h1 className="text-3xl font-semibold leading-tight text-ink md:text-4xl">
          Conecta con más artistas…
          <br />
          <span className="text-ink-muted">O con más público ;)</span>
        </h1>

        <p className="mt-6 text-sm uppercase tracking-widest text-ink-muted">
          ¿Tocas, actúas, bailas?
        </p>

        <Link
          href="/publica"
          className="mt-3 inline-flex items-center gap-2 rounded-md border border-accent px-5 py-3 text-sm font-medium text-ink transition hover:bg-accent hover:text-surface"
        >
          Publica tu evento
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="rounded-xl border border-line bg-raised p-8 text-center md:p-10">
        <ul className="space-y-1.5 text-lg md:text-xl">
          {CLAIMS.map((claim) => (
            <li key={claim.lead}>
              <span className="text-ink-muted">{claim.lead} </span>
              <span className="text-ink">{claim.rest}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-ink-muted">
          Todo desde tu propio avatar 2D de bolsillo
        </p>

        <Link
          href="/que-es"
          className="mt-6 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
        >
          ¿Qué es Tokada?
        </Link>
      </div>
    </section>
  );
}
