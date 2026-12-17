import ArtistCard from "@/app/components/ArtistCard";
import ArtistCta from "@/app/components/ArtistCta";
import CarouselRow from "@/app/components/CarouselRow";
import CategoryBar from "@/app/components/CategoryBar";
import EventCard from "@/app/components/EventCard";
import Hero from "@/app/components/Hero";
import LiveNow from "@/app/components/LiveNow";
import MostAwaited from "@/app/components/MostAwaited";
import { getArtistsByCategory } from "@/app/data/artists";
import { parseCategory } from "@/app/data/categories";
import {
  getLiveNow,
  getMostAwaited,
  getNextLive,
  getRecommended,
  getStartingToday,
} from "@/app/data/events";

/**
 * La portada.
 *
 * Es un Server Component: todo lo de aquí se ejecuta en el servidor y al
 * navegador solo le llega HTML. Los únicos pedazos que llevan JavaScript son
 * <LocalTime> y <Countdown>, porque necesitan saber cosas del navegador.
 *
 * Y esta página es EL ÚNICO lugar de la app que lee la URL. De aquí para
 * abajo todo viaja por props: ningún componente vuelve a mirar `searchParams`
 * ni a preguntar qué hora es. Eso los vuelve tontos, predecibles y fáciles de
 * reutilizar — que es exactamente lo que queremos de un componente.
 *
 * `PageProps<"/portada-en-codigo">` lo genera Next solo; `searchParams` es una Promise desde
 * Next 15, por eso lleva `await`.
 */
export default async function HomePage({ searchParams }: PageProps<"/portada-en-codigo">) {
  const params = await searchParams;
  const category = parseCategory(params.categoria);

  // Un solo reloj para toda la página (ver el comentario en EventCard).
  const now = new Date();

  const awaited = getMostAwaited(category, now);
  const live = getLiveNow(category, now);
  const nextLive = getNextLive(category, now);
  const today = getStartingToday(category, now);
  const recommended = getRecommended(category, now);
  const artists = getArtistsByCategory(category);

  return (
    <main>
      <Hero />

      <CategoryBar active={category} />

      {/* Las dos columnas de arriba: lo lejano y grande a la izquierda, lo que
          está pasando ahorita a la derecha. En móvil se apilan. */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 lg:grid-cols-2">
        <MostAwaited events={awaited} />
        <LiveNow live={live} next={nextLive} now={now} />
      </div>

      <CarouselRow title="Hoy en Tokada" exploreHref="/proximamente">
        {today.map((event) => (
          <EventCard key={event.id} event={event} now={now} showPrice />
        ))}
      </CarouselRow>

      <CarouselRow title="Artistas" exploreHref="/proximamente">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </CarouselRow>

      <CarouselRow title="Puede interesarte" exploreHref="/proximamente">
        {recommended.map((event) => (
          <EventCard key={event.id} event={event} now={now} showPrice />
        ))}
      </CarouselRow>

      <ArtistCta />
    </main>
  );
}
