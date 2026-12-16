/**
 * Todo lo que tenga que ver con horas pasa por aquí.
 *
 * Regla de oro de una app de eventos: las fechas se GUARDAN en UTC y se
 * MUESTRAN en la zona horaria de quien mira. "Empieza a las 21:00" no
 * significa lo mismo en CDMX que en Madrid, y equivocarse en esto es el
 * bug más caro y más común del rubro (gente que llega una hora tarde a
 * algo que no se puede repetir).
 *
 * El servidor no sabe dónde está el visitante, así que pinta la hora con
 * esta zona de respaldo y el componente <LocalTime> la corrige en el
 * navegador. Ver app/components/LocalTime.
 */
export const FALLBACK_TIME_ZONE = "America/Mexico_City";

/** "vie, 26 sept" */
export function formatDay(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone,
  }).format(new Date(iso));
}

/** "21:00" */
export function formatTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(new Date(iso));
}

/** "vie, 26 sept · 21:00" */
export function formatDayAndTime(iso: string, timeZone: string): string {
  return `${formatDay(iso, timeZone)} · ${formatTime(iso, timeZone)}`;
}

/**
 * ¿Las dos fechas caen el mismo día *en esa zona horaria*?
 *
 * El truco del `en-CA` es que ese formato da "2026-09-21", o sea año-mes-día
 * ya convertido a la zona que le pidas. Comparar dos textos así es mucho más
 * seguro que restar horas a mano.
 */
export function isSameDay(a: Date, b: Date, timeZone: string): boolean {
  const format = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  });
  return format.format(a) === format.format(b);
}

/**
 * Cuánto falta, en palabras: "45 min", "3 h 20 min", "4 días".
 * El que llama le pone el "empieza en" adelante.
 */
export function formatRemaining(targetIso: string, now: Date): string {
  const ms = new Date(targetIso).getTime() - now.getTime();
  if (ms <= 0) return "ya empezó";

  const minutes = Math.floor(ms / 60_000);
  if (minutes < 1) return "menos de 1 min";
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    const restMinutes = minutes % 60;
    return restMinutes === 0 ? `${hours} h` : `${hours} h ${restMinutes} min`;
  }

  const days = Math.floor(hours / 24);
  return days === 1 ? "1 día" : `${days} días`;
}
