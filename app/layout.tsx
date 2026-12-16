import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import DemoBanner from "@/app/components/DemoBanner";

/* Una sola fuente. Cada tipografía extra es peso que el visitante
   descarga antes de ver nada, y no vamos a usar monoespaciada. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tokada — eventos en vivo con tu avatar 2D",
  description:
    "Conciertos, teatro, danza y comedia en vivo. Entras con tu avatar 2D, te mueves por la sala y hablas con quien tengas cerca. Solo en vivo: no hay repeticiones.",
};

/**
 * El esqueleto de TODAS las páginas: barra de arriba, contenido, footer.
 *
 * `LayoutProps<"/">` lo genera Next solo (en `.next/dev/types`), no hay
 * que importarlo. Es la forma nueva de tipar layouts en Next 16.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        <DemoBanner />
        <Navbar />
        {/* `flex-1` empuja el footer hasta abajo aunque la página sea corta. */}
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
