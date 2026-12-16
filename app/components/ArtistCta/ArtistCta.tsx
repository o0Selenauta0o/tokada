import Link from "next/link";

const REASONS = [
  {
    title: "Tu propia sala",
    text: "Salas de 50 personas que se van llenando en orden. Nadie se pierde entre 5 000 anónimos.",
  },
  {
    title: "Te escuchan de verdad",
    text: "El público habla por voz según la distancia, como en un bar. Y te pueden mandar regalos mientras tocas.",
  },
  {
    title: "Solo en vivo",
    text: "No hay repeticiones. Lo que pasa esa noche, pasó esa noche, y eso es justo lo que la hace valer.",
  },
];

/**
 * La franja del artista, en el hueco que quedaba vacío antes del footer.
 *
 * Va abajo a propósito: el artista es un visitante raro pero muy motivado —
 * ese sí baja hasta el final. El curioso que no entendió qué es esto se habría
 * ido mucho antes, y por eso su botón está hasta arriba.
 */
export default function ArtistCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <div className="rounded-2xl border border-line bg-raised p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-ink md:text-3xl">
          ¿Tocas, actúas, bailas o haces reír?
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-muted">
          Publica tu evento en Tokada y cobra por entrar. Tú pones la hora, la
          duración y el precio; nosotros ponemos la sala y el público.
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title}>
              <h3 className="text-sm font-semibold text-ink">{reason.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{reason.text}</p>
            </li>
          ))}
        </ul>

        <Link
          href="/publica"
          className="mt-8 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
        >
          Publica tu evento
        </Link>
      </div>
    </section>
  );
}
