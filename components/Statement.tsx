import Reveal from "./Reveal";

export default function Statement() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-32 md:py-44" aria-label="What Founders Game is">
      <Reveal>
        <p className="text-3xl leading-snug md:text-5xl md:leading-tight">
          We host poker nights for people in tech.
        </p>
      </Reveal>
    </section>
  );
}
