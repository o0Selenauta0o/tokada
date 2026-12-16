import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "¿Qué es Tokada?",
  description:
    "Eventos en vivo donde entras con un avatar 2D, te mueves por la sala y hablas con quien tengas cerca.",
};

const STEPS = [
  {
    title: "1 · Compras tu lugar",
    text: "Cada sala es de 50 personas. Cuando se llena, se abre otra: nunca estás en una multitud anónima.",
  },
  {
    title: "2 · Entras con tu avatar",
    text: "Un muñequito 2D que te representa. Te mueves por la sala con el teclado, como en un videojuego.",
  },
  {
    title: "3 · Hablas con quien tengas cerca",
    text: "La voz funciona por proximidad: si te acercas a alguien, lo escuchas más fuerte. Como en un bar de verdad.",
  },
  {
    title: "4 · Es en vivo, y solo en vivo",
    text: "No hay repeticiones. Si no estás, te lo perdiste — y por eso lo que pasa ahí adentro vale.",
  },
];

/** Página de apoyo. Todavía es texto plano: las imágenes y el video llegan
 *  cuando exista la sala de verdad y haya algo que enseñar. */
export default function WhatIsTokadaPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="text-3xl font-semibold text-ink md:text-4xl">
        ¿Qué es Tokada?
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        Un concierto en línea normalmente es una ventana con un video y un chat
        que corre demasiado rápido. Tokada es lo otro: una sala chica donde te
        ves, te mueves y te escuchas con la gente que está contigo.
      </p>

      <ol className="mt-10 space-y-6">
        {STEPS.map((step) => (
          <li key={step.title}>
            <h2 className="text-sm font-semibold text-ink">{step.title}</h2>
            <p className="mt-1 text-sm text-ink-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
        >
          Ver qué hay hoy
        </Link>
        <Link
          href="/publica"
          className="rounded-md border border-line px-5 py-3 text-sm text-ink-muted transition hover:border-accent hover:text-ink"
        >
          Soy artista
        </Link>
      </div>
    </main>
  );
}
