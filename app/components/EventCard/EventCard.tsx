import Link from "next/link";
import Cover from "@/app/components/Cover";
import LocalTime from "@/app/components/LocalTime";
import { currentPriceCents, formatPrice } from "@/app/data/pricing";
import type { TokadaEvent } from "@/app/data/types";

type EventCardProps = {
  event: TokadaEvent;
  /**
   * La hora la manda la página, no la calcula la tarjeta.
   *
   * Si cada tarjeta llamara a `new Date()` por su cuenta, quince tarjetas
   * tendrían quince "ahoras" distintos y una podría decir "faltan 2 min"
   * mientras la de al lado ya dice "en vivo". Un solo reloj por página.
   */
  now: Date;
  showPrice?: boolean;
};

export default function EventCard({
  event,
  now,
  showPrice = false,
}: EventCardProps) {
  const soldOut = event.seatsLeft <= 0;

  return (
    <Link href={`/eventos/${event.slug}`} className="group block">
      <Cover
        name={event.artist.name}
        className="aspect-video w-full rounded-lg transition group-hover:border-accent"
      />

      <h3 className="mt-2 line-clamp-2 text-sm font-medium text-ink">
        {event.title}
      </h3>

      <LocalTime
        iso={event.startsAt}
        className="mt-0.5 block text-xs text-ink-muted"
      />

      {showPrice ? (
        <p className="mt-1 text-xs">
          <span className="font-semibold text-ink">
            {formatPrice(currentPriceCents(event, now))}
          </span>
          {soldOut ? (
            <span className="ml-2 text-ink-muted">Sala llena</span>
          ) : event.seatsLeft <= 5 ? (
            // Los últimos lugares se avisan; los 40 restantes no le importan
            // a nadie. La urgencia solo funciona si es verdad.
            <span className="ml-2 text-ink-muted">
              Quedan {event.seatsLeft}
            </span>
          ) : null}
        </p>
      ) : null}
    </Link>
  );
}
