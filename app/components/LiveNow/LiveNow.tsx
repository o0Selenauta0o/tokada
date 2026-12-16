import Link from "next/link";
import Countdown from "@/app/components/Countdown";
import Cover from "@/app/components/Cover";
import LocalTime from "@/app/components/LocalTime";
import SectionHeader from "@/app/components/SectionHeader";
import {
  currentPriceCents,
  discountPercent,
  endsAt,
  formatPrice,
  joinBlockedReason,
} from "@/app/data/pricing";
import type { TokadaEvent } from "@/app/data/types";
import { formatRemaining } from "@/lib/time";

type LiveNowProps = {
  live: TokadaEvent[];
  /** El siguiente que va a empezar, para cuando no hay nada en vivo. */
  next?: TokadaEvent;
  now: Date;
};

const BLOCKED_LABEL = {
  "sala-llena": "Sala llena",
  "muy-tarde": "Ya no se puede entrar",
  termino: "Terminó",
} as const;

/**
 * El bloque "En Vivo ahora". Tiene tres caras, y las tres importan:
 *
 *  1. Hay alguien tocando → la tarjeta grande con el precio de ahorita.
 *  2. No hay nadie, pero hay uno programado → cuenta regresiva y "apartar
 *     lugar". Esto es lo que NO hay que disimular: el hueco se convierte en
 *     una cita, no en un muñeco que tapa el vacío.
 *  3. No hay absolutamente nada → ahora sí, el muñequito.
 */
export default function LiveNow({ live, next, now }: LiveNowProps) {
  const featured = live[0];
  const others = live.slice(1);

  return (
    <section>
      <SectionHeader title="En Vivo ahora" />

      {featured ? (
        <>
          <LiveCard event={featured} now={now} />

          {/* Los demás en vivo, en chiquito. Nada de flechas que no
              funcionan: si hay tres, se ven los tres. */}
          {others.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((event) => (
                <li key={event.id}>
                  <Link
                    href={`/eventos/${event.slug}`}
                    className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted transition hover:border-accent hover:text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {event.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ) : next ? (
        <NextUpCard event={next} now={now} />
      ) : (
        <EmptyStage />
      )}
    </section>
  );
}

function LiveCard({ event, now }: { event: TokadaEvent; now: Date }) {
  const blocked = joinBlockedReason(event, now);
  const price = currentPriceCents(event, now);
  const discount = discountPercent(event, now);
  const finishesAt = endsAt(event);

  return (
    <Link
      href={`/eventos/${event.slug}`}
      className="group relative block overflow-hidden rounded-xl border border-line transition hover:border-accent"
    >
      <Cover name={event.artist.name} className="aspect-video w-full border-0" />

      <span className="absolute right-0 top-0 rounded-bl-xl bg-accent px-3 py-1 text-xs font-bold text-surface">
        LIVE
      </span>

      {/* El degradado es lo que hace que el texto se lea encima de cualquier
          portada, clara u oscura. Sin él, la mitad de las fotos rompen el
          diseño. */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-bar via-bar/85 to-transparent p-4 pt-12">
        <div>
          <h3 className="text-base font-semibold text-ink">{event.title}</h3>
          <p className="mt-1 text-xs text-ink-muted">
            Empezó a las{" "}
            <LocalTime iso={event.actualStartAt ?? event.startsAt} mode="time" />
            {finishesAt ? (
              <>
                {" · "}Termina a las <LocalTime iso={finishesAt} mode="time" />
              </>
            ) : null}
          </p>
        </div>

        <div className="text-right">
          {blocked ? (
            <p className="text-sm font-semibold text-ink-muted">
              {BLOCKED_LABEL[blocked]}
            </p>
          ) : (
            <>
              <p className="text-xs text-ink-muted">
                Quedan {event.seatsLeft} lugares
              </p>
              <p className="text-sm text-ink">
                Alcanza tu lugar por{" "}
                <span className="font-bold">{formatPrice(price)}</span>
              </p>
              {discount > 0 ? (
                <p className="text-[11px] text-ink-muted">
                  −{discount}% porque ya empezó
                </p>
              ) : null}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

function NextUpCard({ event, now }: { event: TokadaEvent; now: Date }) {
  return (
    <div className="rounded-xl border border-line bg-raised p-6">
      <p className="text-xs uppercase tracking-widest text-ink-muted">
        Ahorita no hay nadie tocando
      </p>

      <h3 className="mt-3 text-lg font-semibold text-ink">{event.title}</h3>
      <p className="mt-1 text-sm text-ink-muted">
        {event.artist.name} · <LocalTime iso={event.startsAt} />
      </p>

      <p className="mt-4 text-sm text-ink">
        Empieza en{" "}
        <Countdown
          targetIso={event.startsAt}
          initialLabel={formatRemaining(event.startsAt, now)}
          className="font-bold"
        />
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link
          href={`/eventos/${event.slug}`}
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-surface transition hover:opacity-90"
        >
          Apartar lugar
        </Link>
        <Link
          href="/proximamente"
          className="rounded-md border border-line px-4 py-2 text-sm text-ink-muted transition hover:border-accent hover:text-ink"
        >
          Avísame
        </Link>
        <span className="text-xs text-ink-muted">
          Quedan {event.seatsLeft} de {event.seatsTotal}
        </span>
      </div>
    </div>
  );
}

/** Cuando de plano no hay nada programado en esta categoría. */
function EmptyStage() {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-line bg-raised/40 p-10 text-center">
      <svg
        width="72"
        height="72"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
        className="text-ink-muted"
      >
        <circle cx="24" cy="10" r="5" />
        <path d="M24 15v14M24 20l-8-4M24 20l8-4M24 29l-6 10M24 29l6 10" />
        <path d="M36 8c2 2 2 5 0 7" opacity="0.5" />
        <path d="M12 8c-2 2-2 5 0 7" opacity="0.5" />
      </svg>
      <p className="mt-4 text-sm text-ink">
        El escenario está vacío… por ahora
      </p>
      <p className="mt-1 text-xs text-ink-muted">
        En esta categoría todavía no hay nada programado.
      </p>
    </div>
  );
}
