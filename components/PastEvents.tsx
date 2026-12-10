import Collage, { type CollageTile } from "./Collage";
import Reveal from "./Reveal";

type PastEvent = {
  title: string;
  tiles: CollageTile[];
};

// Each layout tiles a 12×12 square exactly: every cell belongs to one photo.
const EVENTS: PastEvent[] = [
  {
    title: "SF Game 1",
    tiles: [
      { src: "/events/sf-game-1/01.jpg", alt: "The room at SF Game 1, with tables in play", col: [1, 8], row: [1, 5] },
      { src: "/events/sf-game-1/08.jpg", alt: "A full table seen from above", col: [8, 13], row: [1, 9], tall: true },
      { src: "/events/sf-game-1/02.jpg", alt: "Players laughing at the table", col: [1, 5], row: [5, 8] },
      { src: "/events/sf-game-1/03.jpg", alt: "Cards face up on the felt mid-hand", col: [5, 8], row: [5, 8], focus: "40% center" },
      { src: "/events/sf-game-1/09.jpg", alt: "A dealer shuffling the deck", col: [1, 4], row: [8, 13], tall: true },
      { src: "/events/sf-game-1/07.jpg", alt: "A full table, with one player standing behind", col: [4, 8], row: [8, 11] },
      { src: "/events/sf-game-1/05.jpg", alt: "A tray of chips and a deck on the felt", col: [4, 8], row: [11, 13] },
      { src: "/events/sf-game-1/10.jpg", alt: "San Francisco under low cloud", col: [8, 13], row: [9, 11], focus: "center 70%" },
      { src: "/events/sf-game-1/06.jpg", alt: "Players leaning in over a hand", col: [8, 10], row: [11, 13], focus: "30% center" },
      { src: "/events/sf-game-1/04.jpg", alt: "Two players facing each other across the table", col: [10, 13], row: [11, 13] },
    ],
  },
  {
    title: "NY Game 1",
    tiles: [
      { src: "/events/ny-game-1/01.jpg", alt: "Players at the table in an office at night", col: [1, 9], row: [1, 6] },
      { src: "/events/ny-game-1/06.jpg", alt: "The Midtown skyline", col: [9, 13], row: [1, 8], tall: true },
      { src: "/events/ny-game-1/02.jpg", alt: "Chips and cards spread across green felt", col: [1, 5], row: [6, 9] },
      { src: "/events/ny-game-1/08.jpg", alt: "A stack of red chips beside two cards", col: [5, 9], row: [6, 13], tall: true },
      { src: "/events/ny-game-1/05.jpg", alt: "The table seen from across the room", col: [9, 13], row: [8, 13], tall: true },
      { src: "/events/ny-game-1/07.jpg", alt: "Looking down on a street between towers", col: [1, 3], row: [9, 13], tall: true },
      { src: "/events/ny-game-1/04.jpg", alt: "A chip case with two decks of cards", col: [3, 5], row: [9, 11], focus: "40% center" },
      { src: "/events/ny-game-1/03.jpg", alt: "Rooftops and water towers in Midtown", col: [3, 5], row: [11, 13] },
    ],
  },
];

export default function PastEvents() {
  return (
    <section aria-labelledby="past-events-heading" className="mx-auto max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
      <Reveal>
        <h2 id="past-events-heading" className="text-2xl leading-snug md:text-4xl md:leading-tight">
          Past events
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-12 md:mt-10 lg:grid-cols-2 lg:gap-8">
        {EVENTS.map((event, i) => (
          <Reveal key={event.title} delay={i * 0.12}>
            <article aria-label={event.title}>
              <h3 className="mb-3 text-lg font-medium md:text-xl">{event.title}</h3>
              <Collage tiles={event.tiles} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
