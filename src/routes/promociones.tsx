import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { NewsletterForm } from "@/components/newsletter-form";
import { Reveal } from "@/components/reveal";
import { promociones } from "@/data/site";

export const Route = createFileRoute("/promociones")({
  head: () => ({
    meta: [
      { title: "Promociones y convenios | UNTPJ" },
      {
        name: "description",
        content:
          "Convenios, descuentos y servicios vigentes para las personas afiliadas al sindicato del Poder Judicial.",
      },
      { property: "og:title", content: "Promociones y convenios | UNTPJ" },
      {
        property: "og:description",
        content: "Convenios de salud, educación y servicios con tarifa preferente para afiliados.",
      },
    ],
  }),
  component: PromocionesPage,
});

function PromocionesPage() {
  return (
    <>
      <PageHero
        eyebrow="Beneficios"
        titulo="Promociones vigentes para quienes sostienen la justicia"
        descripcion="Cada convenio se negocia de forma colectiva y se publica con sus condiciones completas. Si un beneficio no está aquí, no está vigente."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <ul className="border-t border-border">
          {promociones.map((p, i) => (
            <Reveal as="li" key={p.titulo} delay={i * 80}>
              <article className="grid gap-4 border-b border-border py-10 md:grid-cols-[auto_1fr_1.2fr] md:items-start md:gap-10">
                <span className="text-[11px] tabular-nums text-muted-foreground">
                  .0{i + 1}
                </span>
                <div>
                  <p className="eyebrow text-primary">{p.etiqueta}</p>
                  <h2 className="mt-3 text-3xl leading-snug lg:text-4xl">{p.titulo}</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.resumen}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20 text-center">
          <p className="eyebrow text-primary">Boletín</p>
          <h2 className="mt-4 text-3xl lg:text-5xl">Recibe cada promoción en tu correo</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Un envío mensual con nuevos convenios, convocatorias de capacitación y eventos.
          </p>
          <div className="mt-7 flex justify-center">
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
