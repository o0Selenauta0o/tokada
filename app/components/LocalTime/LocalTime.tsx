"use client";

import { useSyncExternalStore } from "react";
import {
  FALLBACK_TIME_ZONE,
  formatDay,
  formatDayAndTime,
  formatTime,
} from "@/lib/time";

type Mode = "dayAndTime" | "day" | "time";

type LocalTimeProps = {
  /** La fecha en UTC, como sale de la base. */
  iso: string;
  mode?: Mode;
  className?: string;
};

/* La zona horaria no cambia mientras la página está abierta, así que no hay a
   qué suscribirse: `subscribe` devuelve una función de baja que no hace nada.
   Van fuera del componente para que su referencia sea siempre la misma; si se
   crearan en cada render, React entraría en un bucle infinito. */
const subscribe = () => () => {};
const getClientTimeZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone || FALLBACK_TIME_ZONE;
const getServerTimeZone = () => FALLBACK_TIME_ZONE;

/**
 * Pinta una hora en la zona horaria DE QUIEN MIRA.
 *
 * El problema: el servidor arma el HTML sin saber dónde está el visitante, así
 * que usa la zona de respaldo (CDMX). Si el navegador pintara de inmediato la
 * hora local, los dos HTML no coincidirían y React tiraría el famoso error de
 * "hydration mismatch".
 *
 * La solución: `useSyncExternalStore`, que existe para exactamente esto —
 * recibe DOS lecturas, una para el servidor y otra para el cliente. React usa
 * la del servidor para el HTML y para el primer render del navegador (así la
 * hidratación calza) y en cuanto termina, vuelve a pintar con la del cliente.
 *
 * Es el patrón para cualquier cosa que solo el navegador sabe: hora, idioma,
 * tamaño de pantalla, localStorage.
 */
export default function LocalTime({
  iso,
  mode = "dayAndTime",
  className,
}: LocalTimeProps) {
  const timeZone = useSyncExternalStore(
    subscribe,
    getClientTimeZone,
    getServerTimeZone,
  );

  const text =
    mode === "time"
      ? formatTime(iso, timeZone)
      : mode === "day"
        ? formatDay(iso, timeZone)
        : formatDayAndTime(iso, timeZone);

  // <time> con `dateTime` no es adorno: es lo que le dice a Google y a los
  // lectores de pantalla que ese texto es una fecha, y cuál exactamente.
  return (
    <time dateTime={iso} className={className}>
      {text}
    </time>
  );
}
