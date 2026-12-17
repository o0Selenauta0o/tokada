import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tokada — las pantallas diseñadas",
  description:
    "Las 14 maquetas interactivas del recorrido de Tokada: del asistente que compra su boleto a la sala 3D, y del artista que crea su evento a la transmisión.",
};

type Screen = { file: string; code: string; name: string; what: string };

// Cada maqueta es una página HTML suelta en `public/maquetas/`, con un control
// arriba («MAQUETA ▸») para recorrer sus estados. Se enlazan con <a> y no con
// <Link>: no son rutas de la app, son archivos estáticos.
const AUDIENCE: Screen[] = [
  { file: "a7-la-sala", code: "A7", name: "La sala", what: "La sala 3D con three.js: avatares en pixel art, voz por cercanía, chat, solicitudes para platicar y el artista en el escenario. Se camina con el teclado, tocando el piso o dejando el dedo apretado." },
  { file: "a2-entrar", code: "A2", name: "Entrar", what: "Crear cuenta o iniciar sesión sin contraseña, con un código por correo." },
  { file: "a3-el-evento", code: "A3", name: "El evento", what: "El show: artista, fecha, lugares y el precio de hoy, con por qué bajó." },
  { file: "a4-pagar", code: "A4", name: "Pagar", what: "El resumen con IVA, el pago y el boleto." },
  { file: "a5-tu-avatar", code: "A5", name: "Tu avatar", what: "Crear tu avatar: color de piel, playera, short o pantalón." },
  { file: "a6-espera", code: "A6", name: "Espera", what: "La antesala: cuenta regresiva y probar el micrófono antes de entrar." },
  { file: "a8-se-acabo", code: "A8", name: "Se acabó", what: "El cierre: seguir al artista y sus próximas fechas, o el reembolso si se cortó." },
  { file: "a9-ayuda", code: "A9", name: "Ayuda", what: "Las preguntas frecuentes, en una sola página." },
];
const ARTIST: Screen[] = [
  { file: "r0-tras-bambalinas", code: "R0", name: "Tras bambalinas", what: "Cómo funciona para el artista: precio, reparto, depósito, cuándo cobra y qué pasa si algo falla." },
  { file: "r1-registro-de-artista", code: "R1", name: "Registro de artista", what: "El alta gratis y la cuenta de cobros (la identidad la verifica la pasarela de pago)." },
  { file: "r2-crear-evento", code: "R2", name: "Crear evento", what: "El evento y su precio, con cuánto gana por boleto y el reparto a la vista." },
  { file: "r3-su-panel", code: "R3", name: "Su panel", what: "Sus eventos, los boletos vendidos y los lugares que quedan." },
  { file: "r4-transmitir", code: "R4", name: "Transmitir", what: "Empezar y terminar el show, ver que la transmisión está sana y ver la sala." },
  { file: "r5-despues-del-show", code: "R5", name: "Después del show", what: "Cuánto ganó y cuándo le llega." },
];

function List({ title, items }: { title: string; items: Screen[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((s) => (
          <li key={s.file}>
            <a
              href={`/maquetas/${s.file}.html`}
              className="block h-full rounded-xl border border-line bg-raised p-4 transition hover:border-ink-muted"
            >
              <span className="font-mono text-xs text-ink-muted">{s.code}</span>
              <span className="mt-1 block font-semibold text-ink">{s.name}</span>
              <span className="mt-1 block text-sm text-ink-muted">{s.what}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** La galería del escaparate: el diseño del recorrido completo, pantalla por pantalla. */
export default function ScreensPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 md:px-8">
      <h1 className="text-3xl font-semibold text-ink md:text-4xl">Las pantallas diseñadas</h1>
      <p className="mt-4 text-base text-ink-muted">
        Tokada es una app de conciertos en vivo donde el público entra con un avatar, se
        mueve por una sala y platica con quien tiene cerca. Estas son las maquetas
        interactivas de todo el recorrido. Cada una tiene arriba un control «MAQUETA ▸»
        para ver sus estados, y un modo claro y uno oscuro. Están hechas para verse en
        computadora y en celular.
      </p>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-ink">La portada</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li>
            <a href="/" className="block h-full rounded-xl border border-line bg-raised p-4 transition hover:border-ink-muted">
              <span className="font-mono text-xs text-ink-muted">v3</span>
              <span className="mt-1 block font-semibold text-ink">La portada (diseño)</span>
              <span className="mt-1 block text-sm text-ink-muted">La versión vigente: qué es Tokada, los shows de hoy y una sala de prueba.</span>
            </a>
          </li>
          <li>
            <a href="/portada-en-codigo" className="block h-full rounded-xl border border-line bg-raised p-4 transition hover:border-ink-muted">
              <span className="font-mono text-xs text-ink-muted">Next.js</span>
              <span className="mt-1 block font-semibold text-ink">La portada en código</span>
              <span className="mt-1 block text-sm text-ink-muted">La primera versión, construida con Next.js 16, React 19 y Tailwind v4, con datos de ejemplo.</span>
            </a>
          </li>
        </ul>
      </section>
      <List title="El público" items={AUDIENCE} />
      <List title="El artista" items={ARTIST} />
    </main>
  );
}
