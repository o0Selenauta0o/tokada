import Link from "next/link";
import Cover from "@/app/components/Cover";
import LocalTime from "@/app/components/LocalTime";
import SectionHeader from "@/app/components/SectionHeader";
import { formatPrice } from "@/app/data/pricing";
import type { TokadaEvent } from "@/app/data/types";

/**
 * "Lo más esperado": los eventos grandes, a días o meses de distancia, para
 * los que la gente aparta entrada con tiempo.
 *
 * Es el único carrusel VERTICAL de la portada. Nota que aquí sí se muestra el
 * precio: quien reserva con un mes de anticipación está decidiendo si gasta,
 * no si le interesa.
 */
export default function MostAwaited({
  events,
}: {
  events: TokadaEvent[];
}) {
  if (events.length === 0) return null;

  return (
    <section>
      <SectionHeader title="Lo más esperado" hint="(Aparta tu entrada)" />

      <div className="relative rounded-xl border border-line">
        <ul className="no-scrollbar max-h-[22rem] divide-y divide-line overflow-y-auto">
          {events.map((event) => (
            <li key={event.id}>
              <Link
                href={`/eventos/${event.slug}`}
                className="flex gap-3 p-3 transition hover:bg-raised"
              >
                <Cover
                  name={event.artist.name}
                  className="h-16 w-28 shrink-0 rounded-md"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-ink">
                    {event.title}
                  </h3>
                  <LocalTime
                    iso={event.startsAt}
                    className="mt-0.5 block text-xs text-ink-muted"
                  />
                  <p className="mt-0.5 text-xs font-semibold text-ink">
                    {formatPrice(event.basePriceCents)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* La flechita de tu boceto: avisa que la lista sigue hacia abajo.
            Sin ella, con la barra de scroll escondida, nadie adivina. */}
        {events.length > 3 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center rounded-b-xl bg-gradient-to-t from-surface to-transparent pb-1 pt-6 text-ink-muted"
          >
            ▾
          </div>
        ) : null}
      </div>
    </section>
  );
}
