import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import PastEvents from "@/components/PastEvents";
import Subscribe from "@/components/Subscribe";

export default function Home() {
  return (
    <main>
      <Hero />
      <Statement />
      <PastEvents />
      <Subscribe />
    </main>
  );
}
