import { getArtistById } from "./artists";
import type { CategoryId, EventStatus, TokadaEvent } from "./types";
import { FALLBACK_TIME_ZONE, isSameDay } from "@/lib/time";

/**
 * ═══ LA CAPA DE DATOS ═══
 *
 * Esta es la única puerta entre "de dónde salen los eventos" y el resto de la
 * app. Hoy los eventos son un array de mentiras; mañana serán un `select` a
 * Supabase. Cuando llegue ese día se reescribe ESTE archivo y ni un solo
 * componente se entera, porque todos reciben `TokadaEvent`, no filas de base
 * de datos.
 *
 * Por eso no conectamos Supabase todavía: el modelo sigue cambiando cada día
 * (ayer nació el precio dinámico, hoy nacieron los cuatro tiempos). Cambiar
 * una línea de este archivo es gratis; cambiar una tabla con datos adentro
 * cuesta una migración.
 */

/**
 * La "fila cruda". Fíjate en `startsInMinutes`: es relativo a ahora.
 *
 * En la base de datos real esto será una columna `timestamptz` con una fecha
 * absoluta. Aquí es relativo por una razón de maqueta: así SIEMPRE hay algo en
 * vivo y algo empezando hoy, sin tener que editar fechas a mano cada mañana.
 * La conversión a fecha absoluta pasa abajo, en `toEvent`.
 */
interface EventSeed {
  id: string;
  slug: string;
  title: string;
  artistId: string;
  categoryId: CategoryId;
  /** Minutos desde ahora. Negativo = ya empezó. */
  startsInMinutes: number;
  plannedMinutes: number;
  basePriceCents: number;
  seatsTotal: number;
  seatsLeft: number;
  awaited: boolean;
}

/**
 * 17 eventos repartidos A PROPÓSITO de forma desigual:
 *
 *   Música   11  ← el gancho, tiene de todo
 *   Teatro    2  ← sin nada "hoy"
 *   Danza     2  ← sin nada en vivo
 *   Comedia   2  ← sin nada "más esperado"
 *
 * No copié los mismos datos a las cuatro categorías justamente para que, al
 * picar Teatro, veas HOY el problema del arranque en frío (filas vacías) en
 * vez de descubrirlo el día del lanzamiento. Cada categoría ejercita un hueco
 * distinto de la portada.
 *
 * Y entre los que están en vivo hay casos raros adrede: uno que ya pasó de la
 * mitad (venta cerrada), uno con la sala llena y uno con 4 lugares.
 */
const EVENT_SEEDS: EventSeed[] = [
  // ─── Música · en vivo ahora ───────────────────────────────────────────
  {
    id: "e1",
    slug: "lunar-drive-multiforo",
    title: "Lunar Drive en el Multiforo",
    artistId: "a1",
    categoryId: "musica",
    startsInMinutes: -18,
    plannedMinutes: 90,
    basePriceCents: 18000,
    seatsTotal: 50,
    seatsLeft: 12,
    awaited: false,
  },
  {
    id: "e2",
    slug: "sofia-quintero-acustica",
    title: "Sofía Quintero — Sesión acústica",
    artistId: "a2",
    categoryId: "musica",
    startsInMinutes: -25,
    plannedMinutes: 60,
    basePriceCents: 12000,
    seatsTotal: 50,
    seatsLeft: 7,
    awaited: false,
  },
  {
    // Ya va en el 66%: la venta se cierra sola por la regla de la mitad.
    id: "e3",
    slug: "kx9-set-de-cierre",
    title: "KX-9 — Set de cierre",
    artistId: "a4",
    categoryId: "musica",
    startsInMinutes: -50,
    plannedMinutes: 75,
    basePriceCents: 15000,
    seatsTotal: 50,
    seatsLeft: 30,
    awaited: false,
  },

  // ─── Música · lo más esperado ─────────────────────────────────────────
  {
    id: "e4",
    slug: "bajo-el-puente-10-anios",
    title: "Bajo el Puente — 10 años de cumbia",
    artistId: "a3",
    categoryId: "musica",
    startsInMinutes: 60 * 24 * 3,
    plannedMinutes: 120,
    basePriceCents: 25000,
    seatsTotal: 50,
    seatsLeft: 31,
    awaited: true,
  },
  {
    id: "e5",
    slug: "marisol-vega-noche-de-banda",
    title: "Marisol Vega — Noche de banda",
    artistId: "a5",
    categoryId: "musica",
    startsInMinutes: 60 * 24 * 14,
    plannedMinutes: 110,
    basePriceCents: 30000,
    seatsTotal: 50,
    seatsLeft: 44,
    awaited: true,
  },
  {
    id: "e6",
    slug: "lunar-drive-disco-nuevo",
    title: "Lunar Drive — Disco nuevo en vivo",
    artistId: "a1",
    categoryId: "musica",
    startsInMinutes: 60 * 24 * 30,
    plannedMinutes: 100,
    basePriceCents: 28000,
    seatsTotal: 50,
    seatsLeft: 50,
    awaited: true,
  },
  {
    id: "e7",
    slug: "kx9-maraton-electronico",
    title: "KX-9 — Maratón electrónico",
    artistId: "a4",
    categoryId: "musica",
    startsInMinutes: 60 * 24 * 60,
    plannedMinutes: 180,
    basePriceCents: 35000,
    seatsTotal: 50,
    seatsLeft: 12,
    awaited: true,
  },

  // ─── Música · empiezan hoy ────────────────────────────────────────────
  {
    id: "e8",
    slug: "sofia-quintero-preguntas",
    title: "Sofía Quintero — Canciones y preguntas",
    artistId: "a2",
    categoryId: "musica",
    startsInMinutes: 75,
    plannedMinutes: 60,
    basePriceCents: 9000,
    seatsTotal: 50,
    seatsLeft: 22,
    awaited: false,
  },
  {
    id: "e9",
    slug: "bajo-el-puente-tocada-de-barrio",
    title: "Bajo el Puente — Tocada de barrio",
    artistId: "a3",
    categoryId: "musica",
    startsInMinutes: 180,
    plannedMinutes: 90,
    basePriceCents: 11000,
    seatsTotal: 50,
    seatsLeft: 3,
    awaited: false,
  },
  {
    // Sala llena: no se puede entrar aunque falte para que empiece.
    id: "e10",
    slug: "marisol-vega-ensayo-abierto",
    title: "Marisol Vega — Ensayo abierto",
    artistId: "a5",
    categoryId: "musica",
    startsInMinutes: 260,
    plannedMinutes: 45,
    basePriceCents: 6000,
    seatsTotal: 50,
    seatsLeft: 0,
    awaited: false,
  },
  {
    id: "e11",
    slug: "lunar-drive-acustico-medianoche",
    title: "Lunar Drive — Acústico de medianoche",
    artistId: "a1",
    categoryId: "musica",
    startsInMinutes: 390,
    plannedMinutes: 60,
    basePriceCents: 14000,
    seatsTotal: 50,
    seatsLeft: 19,
    awaited: false,
  },

  // ─── Teatro (sin nada "hoy") ──────────────────────────────────────────
  {
    id: "e12",
    slug: "telon-rojo-ultima-funcion",
    title: "Telón Rojo — La última función",
    artistId: "a6",
    categoryId: "teatro",
    startsInMinutes: -10,
    plannedMinutes: 100,
    basePriceCents: 20000,
    seatsTotal: 50,
    seatsLeft: 4,
    awaited: false,
  },
  {
    id: "e13",
    slug: "telon-rojo-casa-vacia",
    title: "Telón Rojo — Estreno: Casa vacía",
    artistId: "a6",
    categoryId: "teatro",
    startsInMinutes: 60 * 24 * 7,
    plannedMinutes: 110,
    basePriceCents: 22000,
    seatsTotal: 50,
    seatsLeft: 38,
    awaited: true,
  },

  // ─── Danza (sin nada en vivo) ─────────────────────────────────────────
  {
    id: "e14",
    slug: "colectivo-raiz-cuerpos-en-transito",
    title: "Colectivo Raíz — Cuerpos en tránsito",
    artistId: "a7",
    categoryId: "danza",
    startsInMinutes: 60 * 24 * 21,
    plannedMinutes: 70,
    basePriceCents: 18000,
    seatsTotal: 50,
    seatsLeft: 27,
    awaited: true,
  },
  {
    id: "e15",
    slug: "colectivo-raiz-clase-abierta",
    title: "Colectivo Raíz — Clase abierta",
    artistId: "a7",
    categoryId: "danza",
    startsInMinutes: 300,
    plannedMinutes: 60,
    basePriceCents: 8000,
    seatsTotal: 50,
    seatsLeft: 15,
    awaited: false,
  },

  // ─── Comedia (sin nada "más esperado") ────────────────────────────────
  {
    id: "e16",
    slug: "chava-mendez-microfono-abierto",
    title: "Chava Méndez — Micrófono abierto",
    artistId: "a8",
    categoryId: "comedia",
    startsInMinutes: -20,
    plannedMinutes: 60,
    basePriceCents: 10000,
    seatsTotal: 50,
    seatsLeft: 0,
    awaited: false,
  },
  {
    id: "e17",
    slug: "chava-mendez-material-nuevo",
    title: "Chava Méndez — Material nuevo",
    artistId: "a8",
    categoryId: "comedia",
    startsInMinutes: 420,
    plannedMinutes: 75,
    basePriceCents: 13000,
    seatsTotal: 50,
    seatsLeft: 9,
    awaited: false,
  },
];

/** Fila cruda → lo que entienden los componentes. Aquí se calcula el estado. */
function toEvent(seed: EventSeed, now: Date): TokadaEvent {
  const startsAtMs = now.getTime() + seed.startsInMinutes * 60_000;
  const endsAtMs = startsAtMs + seed.plannedMinutes * 60_000;

  let status: EventStatus = "scheduled";
  if (now.getTime() >= endsAtMs) status = "ended";
  else if (now.getTime() >= startsAtMs) status = "live";

  const startsAt = new Date(startsAtMs).toISOString();

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    artist: getArtistById(seed.artistId),
    categoryId: seed.categoryId,
    startsAt,
    plannedMinutes: seed.plannedMinutes,
    // En la maqueta un show empieza puntual. En la vida real esta columna la
    // escribe el artista al darle "empezar".
    actualStartAt: status === "scheduled" ? undefined : startsAt,
    basePriceCents: seed.basePriceCents,
    seatsTotal: seed.seatsTotal,
    seatsLeft: seed.seatsLeft,
    status,
    awaited: seed.awaited,
  };
}

function allEvents(categoryId: CategoryId, now: Date): TokadaEvent[] {
  return EVENT_SEEDS.filter((seed) => seed.categoryId === categoryId).map(
    (seed) => toEvent(seed, now),
  );
}

const byStartDate = (a: TokadaEvent, b: TokadaEvent) =>
  new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();

/**
 * Lo que está pasando AHORA MISMO, del que acaba de empezar al que ya va
 * avanzado.
 *
 * El orden importa más de lo que parece: el primero de la lista es el que se
 * lleva la tarjeta grande, y el que arrancó hace rato es justo el que menos
 * conviene enseñar — es más caro de disfrutar (te perdiste media hora) y
 * puede tener la venta ya cerrada por la regla de la mitad.
 */
export function getLiveNow(categoryId: CategoryId, now: Date): TokadaEvent[] {
  return allEvents(categoryId, now)
    .filter((event) => event.status === "live")
    .sort((a, b) => byStartDate(b, a));
}

/** El siguiente que va a empezar. Es lo que llena el hueco cuando no hay nadie
 *  en vivo: en vez de disimular, se enseña la cuenta regresiva. */
export function getNextLive(
  categoryId: CategoryId,
  now: Date,
): TokadaEvent | undefined {
  return allEvents(categoryId, now)
    .filter((event) => event.status === "scheduled")
    .sort(byStartDate)[0];
}

/** Los grandes, los que se anuncian con semanas y la gente aparta entrada. */
export function getMostAwaited(
  categoryId: CategoryId,
  now: Date,
): TokadaEvent[] {
  return allEvents(categoryId, now)
    .filter((event) => event.awaited && event.status === "scheduled")
    .sort(byStartDate);
}

/** "Hoy en Tokada": los que empiezan hoy mismo y todavía no arrancan. */
export function getStartingToday(
  categoryId: CategoryId,
  now: Date,
): TokadaEvent[] {
  return allEvents(categoryId, now)
    .filter(
      (event) =>
        event.status === "scheduled" &&
        isSameDay(new Date(event.startsAt), now, FALLBACK_TIME_ZONE),
    )
    .sort(byStartDate);
}

/**
 * "Puede interesarte".
 *
 * Seamos honestos: sin cuentas ni historial, una recomendación de verdad no
 * existe. Por ahora es la cartelera ordenada por los que se están llenando
 * ("quedan 3 lugares" mueve más que cualquier algoritmo), y puede repetir
 * eventos que ya salieron arriba — los sitios reales hacen exactamente eso.
 *
 * El día que haya usuarios, se cambia ESTA función y la portada no se toca.
 */
export function getRecommended(
  categoryId: CategoryId,
  now: Date,
): TokadaEvent[] {
  return allEvents(categoryId, now)
    .filter((event) => event.status === "scheduled" && event.seatsLeft > 0)
    .sort((a, b) => a.seatsLeft / a.seatsTotal - b.seatsLeft / b.seatsTotal);
}

/** Para la pantalla de un evento (de momento, un adelanto muy simple). */
export function getEventBySlug(
  slug: string,
  now: Date,
): TokadaEvent | undefined {
  const seed = EVENT_SEEDS.find((candidate) => candidate.slug === slug);
  return seed ? toEvent(seed, now) : undefined;
}
