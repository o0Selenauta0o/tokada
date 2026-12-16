"use client";

import { useEffect, useState } from "react";
import { formatRemaining } from "@/lib/time";

type CountdownProps = {
  targetIso: string;
  /**
   * Lo que ya calculó el servidor. Sirve para que el primer render del
   * navegador diga exactamente lo mismo que el HTML que llegó (ver la
   * explicación larga en LocalTime).
   */
  initialLabel: string;
  className?: string;
};

/** "3 h 20 min", y se va actualizando solo. */
export default function Countdown({
  targetIso,
  initialLabel,
  className,
}: CountdownProps) {
  const [label, setLabel] = useState(initialLabel);

  useEffect(() => {
    // Cada 30 s basta: mostramos minutos, no segundos. Un intervalo de 1 s
    // haría trabajar al navegador 30 veces más para pintar lo mismo.
    //
    // Y nada de llamar al primer `tick()` aquí mismo: cambiar el estado en el
    // cuerpo de un efecto provoca un segundo render en cascada (React lo marca
    // como error desde la versión 19). No hace falta, porque el primer valor
    // ya viene calculado del servidor en `initialLabel`.
    const id = setInterval(
      () => setLabel(formatRemaining(targetIso, new Date())),
      30_000,
    );
    return () => clearInterval(id);
  }, [targetIso]);

  return <span className={className}>{label}</span>;
}
