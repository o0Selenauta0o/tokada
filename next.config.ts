import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La portada del escaparate es el diseño v3 (una página estática en public/landing/).
  // La portada hecha en código con Next.js sigue viva en /portada-en-codigo.
  // Es redirección y no reescritura: la página v3 carga sus componentes con rutas
  // relativas, y con la dirección «/» los buscaría en la raíz.
  async redirects() {
    return [{ source: "/", destination: "/landing/portada.dc.html", permanent: false }];
  },
};

export default nextConfig;
