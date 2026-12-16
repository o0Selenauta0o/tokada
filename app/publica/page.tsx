import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publica tu evento en Tokada",
  description:
    "Pon la hora, la duración y el precio. Tokada pone la sala y el público.",
};

export default function PublishPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <h1 className="text-3xl font-semibold text-ink md:text-4xl">
        Publica tu evento
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        Tú decides la fecha, cuánto vas a tocar y cuánto cuesta entrar. Nosotros
        abrimos las salas, cobramos los boletos y te los liquidamos.
      </p>

      <div className="mt-10 rounded-xl border border-line bg-raised p-6">
        <h2 className="text-sm font-semibold text-ink">
          Cómo funciona el precio
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Mientras tocas, quien llegue tarde paga menos, en proporción a lo que
          se perdió. Cuando ya pasó la mitad de tu show, la venta se cierra sola:
          nadie entra a los últimos diez minutos y se va con mala impresión.
        </p>
      </div>

      <p className="mt-10 text-sm text-ink-muted">
        El formulario para publicar todavía no existe — es de las siguientes
        pantallas que vamos a construir.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
      >
        Volver a la portada
      </Link>
    </main>
  );
}
