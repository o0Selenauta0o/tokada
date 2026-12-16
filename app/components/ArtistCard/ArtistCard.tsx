import Link from "next/link";
import Cover from "@/app/components/Cover";
import type { Artist } from "@/app/data/types";

/** El círculo de la fila "Artistas". Misma fila, otra tarjeta. */
export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link
      href="/proximamente"
      className="group flex flex-col items-center text-center"
    >
      <Cover
        name={artist.name}
        className="aspect-square w-full rounded-full transition group-hover:border-accent"
      />
      <h3 className="mt-2 text-sm font-medium text-ink">{artist.name}</h3>
      <p className="text-xs text-ink-muted">{artist.tagline}</p>
    </Link>
  );
}
