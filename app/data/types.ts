/**
 * Los tipos que la VISTA entiende.
 *
 * Igual que en Luxe-Estate, hay dos mundos separados a propósito:
 *
 *   EventSeed  (en events.ts)  → lo que "viene de la base": crudo, relativo,
 *                                con ids sueltos. Mañana será una fila de
 *                                Postgres y este archivo no se entera.
 *   TokadaEvent (aquí)         → lo que reciben los componentes: fechas
 *                                absolutas, artista ya resuelto, estado ya
 *                                calculado.
 *
 * La traducción de uno a otro vive en app/data/events.ts. Esa frontera es la
 * que hace que conectar Supabase después cambie UN archivo y ningún componente.
 */

/** Las cuatro categorías del MVP. Musical es el gancho; el resto va creciendo. */
export type CategoryId = "musica" | "teatro" | "danza" | "comedia";

export interface Category {
  id: CategoryId;
  /** Como se lee en la barra: "Música". */
  name: string;
}

export interface Artist {
  id: string;
  /** Parte legible de la URL: /artistas/lunar-drive */
  slug: string;
  name: string;
  /** Qué hace, en dos palabras: "Rock alternativo", "Stand-up". */
  tagline: string;
  categoryId: CategoryId;
}

/**
 * En qué momento de su vida está el evento.
 * - scheduled: anunciado, todavía no arranca
 * - live: está pasando AHORA
 * - ended: se acabó (y como no hay repeticiones, ya no se puede ver)
 */
export type EventStatus = "scheduled" | "live" | "ended";

export interface TokadaEvent {
  id: string;
  /** /eventos/lunar-drive-multiforo */
  slug: string;
  title: string;
  artist: Artist;
  categoryId: CategoryId;

  /**
   * Cuándo empieza, en ISO 8601 y SIEMPRE en UTC (termina en "Z").
   * Se convierte a la hora del visitante hasta el momento de pintarlo.
   */
  startsAt: string;

  /**
   * Cuánto dice el artista que va a durar. De aquí salen las dos reglas que
   * decidimos: el descuento por entrar tarde y el corte de venta a la mitad.
   * El artista puede estirarlo un poco en vivo.
   */
  plannedMinutes: number;

  /**
   * Cuándo arrancó de verdad. Solo existe si ya empezó, y no tiene por qué
   * coincidir con `startsAt`: los shows empiezan tarde.
   */
  actualStartAt?: string;

  /**
   * Precio de lista EN CENTAVOS. Nunca guardes dinero con decimales: 0.1 + 0.2
   * en JavaScript no da 0.3, y un centavo perdido por boleto es un problema
   * contable real. Se guarda entero y se divide solo al mostrarlo.
   */
  basePriceCents: number;

  /** Capacidad de la sala. En el MVP son salas de 50. */
  seatsTotal: number;
  seatsLeft: number;

  status: EventStatus;

  /**
   * true = de los grandes, los que se anuncian con semanas de anticipación y
   * la gente aparta su entrada. Es lo que llena "Lo más esperado".
   */
  awaited: boolean;
}

/**
 * PENDIENTE (cuando exista el boleto de verdad):
 *
 *   interface Ticket {
 *     eventId: string;
 *     userId: string;
 *     pricePaidCents: number;  // ← lo que pagó ESTA persona, no el evento
 *     boughtAt: string;
 *   }
 *
 * El precio tiene que vivir en el boleto, no en el evento: si Ana pagó $200 y
 * Beto entró a mitad del show por $120, la base necesita saberlo para el
 * reembolso, la factura y el corte del artista.
 */
