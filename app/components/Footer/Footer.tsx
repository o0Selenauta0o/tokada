import Link from "next/link";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

/* Los textos "Bla bla bla" del boceto, convertidos en los enlaces que de
   verdad va a necesitar el sitio. Todavía casi todos apuntan a la misma
   página de "próximamente": no hay nada malo en eso mientras el visitante
   entienda que existe pero aún no está. */
const COLUMNS: FooterColumn[] = [
  {
    title: "Tokada",
    links: [
      { label: "¿Qué es Tokada?", href: "/que-es" },
      { label: "Cómo funciona una sala", href: "/que-es" },
      { label: "Preguntas frecuentes", href: "/proximamente" },
    ],
  },
  {
    title: "Para artistas",
    links: [
      { label: "Publica tu evento", href: "/publica" },
      { label: "Cuánto ganas", href: "/publica" },
      { label: "Guía del creador", href: "/proximamente" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Términos", href: "/proximamente" },
      { label: "Privacidad", href: "/proximamente" },
      { label: "Contacto", href: "/proximamente" },
    ],
  },
];

const SOCIAL = [
  { label: "Instagram", href: "/proximamente" },
  { label: "Facebook", href: "/proximamente" },
  { label: "X", href: "/proximamente" },
  { label: "Discord", href: "/proximamente" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-bar">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[repeat(3,1fr)_auto] md:px-8">
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold text-ink">{column.title}</h3>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex items-start gap-3">
          {SOCIAL.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              className="grid h-9 w-9 place-items-center rounded-md border border-line text-ink-muted transition hover:border-accent hover:text-ink"
            >
              {/* Sin logos de marca todavía: la inicial cumple y no nos mete
                  en problemas de uso de marca registrada. */}
              <span className="text-xs font-semibold">{social.label[0]}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-ink-muted md:px-8">
          © {new Date().getFullYear()} Tokada · Solo en vivo. No hay
          repeticiones.
        </p>
      </div>
    </footer>
  );
}
