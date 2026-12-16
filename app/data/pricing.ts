import type { TokadaEvent } from "./types";

/**
 * LA REGLA DEL PRECIO (decidida el 2026-09-21)
 *
 * El artista dice cuánto va a durar su show. Mientras toca:
 *   · el precio baja en proporción a lo que el que llega ya se perdió;
 *   · cuando queda menos de la MITAD, se cierra la venta.
 *
 * El porqué del corte: entrar a los últimos diez minutos no es una
 * experiencia, es una decepción — y la decepción se la cobra el artista en
 * forma de mala reseña.
 *
 * El porqué del descuento: pagar completo por medio show se siente estafa.
 *
 * Y el porqué de enseñar la regla en pantalla: quien compró temprano y pagó
 * más SE VA A ENTERAR. Si la regla está a la vista ("pagas menos porque te
 * perdiste media función, y te arriesgas a que ya no haya lugar"), se lee
 * como algo justo. Escondida, se lee como abuso.
 */
export const JOIN_CUTOFF = 0.5;

/** Qué fracción del show ya se perdió quien llegara ahora. 0 = nada, 1 = todo. */
export function elapsedFraction(event: TokadaEvent, now: Date): number {
  if (!event.actualStartAt) return 0;

  const startedAt = new Date(event.actualStartAt).getTime();
  const totalMs = event.plannedMinutes * 60_000;
  const elapsedMs = now.getTime() - startedAt;

  return Math.min(Math.max(elapsedMs / totalMs, 0), 1);
}

/** A qué hora se supone que termina. Sale de la hora real + lo que dijo durar. */
export function endsAt(event: TokadaEvent): string | undefined {
  const start = event.actualStartAt ?? event.startsAt;
  return new Date(
    new Date(start).getTime() + event.plannedMinutes * 60_000,
  ).toISOString();
}

/** Lo que cuesta AHORA entrar. Para uno que no ha empezado, el precio de lista. */
export function currentPriceCents(event: TokadaEvent, now: Date): number {
  const remaining = 1 - elapsedFraction(event, now);
  // Redondeado a pesos enteros: un boleto de $127.43 se ve a desconfianza.
  return Math.round((event.basePriceCents * remaining) / 100) * 100;
}

/** Cuánto por ciento se está descontando ahora mismo (0 si no hay descuento). */
export function discountPercent(event: TokadaEvent, now: Date): number {
  return Math.round(elapsedFraction(event, now) * 100);
}

/**
 * ¿Todavía se puede entrar? Tres razones para decir que no, y conviene
 * distinguirlas porque en pantalla se dicen distinto.
 */
export type JoinBlockedReason = "sala-llena" | "muy-tarde" | "termino" | null;

export function joinBlockedReason(
  event: TokadaEvent,
  now: Date,
): JoinBlockedReason {
  if (event.status === "ended") return "termino";
  if (event.seatsLeft <= 0) return "sala-llena";
  if (event.status === "live" && elapsedFraction(event, now) >= JOIN_CUTOFF) {
    return "muy-tarde";
  }
  return null;
}

export function canStillJoin(event: TokadaEvent, now: Date): boolean {
  return joinBlockedReason(event, now) === null;
}

/** 18000 → "$180". El dinero se guarda en centavos y se divide solo aquí. */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
