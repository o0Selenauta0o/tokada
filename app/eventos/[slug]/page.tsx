import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/app/components/Cover";
import LocalTime from "@/app/components/LocalTime";
import { getEventBySlug } from "@/app/data/events";
import {
  currentPriceCents,
  discountPercent,
  endsAt,
  formatPrice,
  joinBlockedReason,
} from "@/app/data/pricing";

/**
 * Adelanto de la pantalla del evento.
 *
 * Todavía no es la pantalla completa (falta el artista, la descripción, el
 * mapa de la sala...), pero sí trae lo que pediste: cuando alguien entra desde
 * un evento que YA EMPEZÓ, lo primero que lee es por qué el precio bajó y qué
 * se está perdiendo. Esa explicación es la diferencia entre "qué buena oferta"
 * y "esto huele raro".
 */
export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const now = new Date();
  const event = getEventBySlug(slug, now);

  if (!event) notFound();

  const blocked = joinBlockedReason(event, now);
  const price = currentPriceCents(event, now);
  const discount = discountPercent(event, now);
  const isLive = event.status === "live";
  const finishesAt = endsAt(event);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-8">
      <Link href="/" className="text-xs text-ink-muted hover:text-ink">
        ← Volver
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Cover
            name={event.artist.name}
            className="aspect-video w-full rounded-xl"
          />
          <h1 className="mt-5 text-2xl font-semibold text-ink md:text-3xl">
            {event.title}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {event.artist.name} · {event.artist.tagline}
          </p>
          <p className="mt-4 text-sm text-ink-muted">
            {isLive ? "Empezó a las " : "Empieza el "}
            <LocalTime iso={event.startsAt} mode={isLive ? "time" : "dayAndTime"} />
            {finishesAt ? (
              <>
                {" · termina a las "}
                <LocalTime iso={finishesAt} mode="time" />
              </>
            ) : null}
          </p>
        </div>

        <aside className="h-fit rounded-xl border border-line bg-raised p-6">
          {isLive ? (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-surface">
              EN VIVO
            </p>
          ) : null}

          <p className="text-3xl font-bold text-ink">{formatPrice(price)}</p>

          {discount > 0 ? (
            <p className="mt-1 text-xs text-ink-muted">
              Antes {formatPrice(event.basePriceCents)} · −{discount}%
            </p>
          ) : null}

          {isLive && discount > 0 ? (
            <p className="mt-4 rounded-lg border border-line p-3 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">Este evento ya empezó.</strong> El
              precio baja porque vas a entrar cuando ya lleva {discount}% de su
              duración, así que no vas a ver el show completo. Cuando haya
              pasado la mitad, la venta se cierra.
            </p>
          ) : null}

          {!isLive ? (
            <p className="mt-4 rounded-lg border border-line p-3 text-xs leading-relaxed text-ink-muted">
              Compras el evento completo. Si esperas a que empiece para pagar
              menos, te arriesgas a que ya no queden lugares: la sala es de{" "}
              {event.seatsTotal} personas.
            </p>
          ) : null}

          <p className="mt-4 text-xs text-ink-muted">
            Quedan {event.seatsLeft} de {event.seatsTotal} lugares
          </p>

          {blocked ? (
            <p className="mt-5 rounded-md border border-line px-4 py-3 text-center text-sm text-ink-muted">
              {blocked === "sala-llena"
                ? "Sala llena"
                : blocked === "muy-tarde"
                  ? "Ya no se puede entrar: queda menos de la mitad del show"
                  : "Este evento terminó"}
            </p>
          ) : (
            <Link
              href="/proximamente"
              className="mt-5 block rounded-md bg-accent px-4 py-3 text-center text-sm font-semibold text-surface transition hover:opacity-90"
            >
              {isLive ? "Alcanzar mi lugar" : "Apartar mi lugar"}
            </Link>
          )}
        </aside>
      </div>
    </main>
  );
}
