import { Aurora } from "@/components/aurora";
import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  titulo,
  descripcion,
}: {
  eyebrow: string;
  titulo: string;
  descripcion: string;
}) {
  return (
    <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden text-ink-foreground">
      <Aurora />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32 lg:px-8 lg:pb-28 lg:pt-40">
        <Reveal>
          <p className="eyebrow text-ink-foreground/70">{eyebrow}</p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-5 max-w-4xl text-[2.7rem] leading-[0.98] sm:text-6xl lg:text-[5rem]">
            {titulo}
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-foreground/65">
            {descripcion}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
