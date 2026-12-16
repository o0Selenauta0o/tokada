import type { Artist, CategoryId } from "./types";

/**
 * Artistas inventados. Cada uno pertenece a una categoría porque un grupo de
 * rock no monta una obra de teatro: cuando el visitante filtra por Danza,
 * la fila de artistas tiene que enseñarle bailarines.
 */
export const ARTISTS: Artist[] = [
  {
    id: "a1",
    slug: "lunar-drive",
    name: "Lunar Drive",
    tagline: "Rock alternativo",
    categoryId: "musica",
  },
  {
    id: "a2",
    slug: "sofia-quintero",
    name: "Sofía Quintero",
    tagline: "Cantautora",
    categoryId: "musica",
  },
  {
    id: "a3",
    slug: "bajo-el-puente",
    name: "Bajo el Puente",
    tagline: "Cumbia",
    categoryId: "musica",
  },
  {
    id: "a4",
    slug: "kx-nueve",
    name: "KX-9",
    tagline: "Electrónica",
    categoryId: "musica",
  },
  {
    id: "a5",
    slug: "marisol-vega",
    name: "Marisol Vega",
    tagline: "Banda",
    categoryId: "musica",
  },
  {
    id: "a6",
    slug: "telon-rojo",
    name: "Compañía Telón Rojo",
    tagline: "Teatro independiente",
    categoryId: "teatro",
  },
  {
    id: "a7",
    slug: "colectivo-raiz",
    name: "Colectivo Raíz",
    tagline: "Danza contemporánea",
    categoryId: "danza",
  },
  {
    id: "a8",
    slug: "chava-mendez",
    name: "Chava Méndez",
    tagline: "Stand-up",
    categoryId: "comedia",
  },
];

/** Búsqueda por id. Si un evento apunta a un artista que no existe, reviéntalo
 *  aquí y no dentro de un componente: los errores se atrapan en la frontera. */
export function getArtistById(id: string): Artist {
  const artist = ARTISTS.find((candidate) => candidate.id === id);
  if (!artist) throw new Error(`No existe el artista "${id}"`);
  return artist;
}

export function getArtistsByCategory(categoryId: CategoryId): Artist[] {
  return ARTISTS.filter((artist) => artist.categoryId === categoryId);
}
