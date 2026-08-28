import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { directiva } from "@/data/site";

export const Route = createFileRoute("/directiva")({
  head: () => ({
    meta: [
      { title: "Cuerpo directivo | UNTPJ" },
      {
        name: "description",
        content:
          "Conoce a las personas que integran el comité ejecutivo del sindicato: cargos, adscripción y trayectoria.",
      },
      { property: "og:title", content: "Cuerpo directivo | UNTPJ" },
      {
        property: "og:description",
        content: "Comité ejecutivo del sindicato: cargos, adscripción y trayectoria.",
      },
    ],
  }),
  component: DirectivaPage,
});

function DirectivaPage() {
  return (
    <>
      <PageHero
        eyebrow="Gobernanza"
        titulo="Quién responde por cada decisión"
        descripcion="Comité ejecutivo electo en asamblea. Cada cartera publica un informe semestral de actividades y del uso de las cuotas."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {directiva.map((p) => (
            <article key={p.nombre} className="bg-card p-8">
              <span className="flex h-14 w-14 items-center justify-center bg-ink font-display text-lg text-ink-foreground">
                {p.iniciales}
              </span>
              <h2 className="mt-5 text-xl leading-snug">{p.nombre}</h2>
              <p className="mt-1 text-sm font-medium text-primary">{p.cargo}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {p.adscripcion}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.semblanza}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
