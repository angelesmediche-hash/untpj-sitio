import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { perfiles } from "@/data/site";

export const Route = createFileRoute("/talento")({
  head: () => ({
    meta: [
      { title: "Directorio de talento joven | UNTPJ" },
      {
        name: "description",
        content:
          "Perfiles de personas jóvenes del Poder Judicial con sus certificaciones y materias acreditadas.",
      },
      { property: "og:title", content: "Directorio de talento joven | UNTPJ" },
      {
        property: "og:description",
        content: "Perfiles jóvenes del Poder Judicial con certificaciones verificables.",
      },
    ],
  }),
  component: TalentoPage,
});

function TalentoPage() {
  return (
    <>
      <PageHero
        eyebrow="Talento"
        titulo="Perfiles jóvenes, certificaciones a la vista"
        descripcion="Un directorio público donde cada persona afiliada muestra su trayectoria y las materias en que está certificada. Mérito visible, no recomendación."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {perfiles.map((p) => (
            <article key={p.nombre} className="bg-card p-7">
              <h2 className="text-lg leading-snug">{p.nombre}</h2>
              <p className="mt-1 text-sm text-primary">{p.puesto}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {p.sede} · {p.edad} años
              </p>
              <ul className="mt-5 space-y-2">
                {p.certificaciones.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
          El registro de perfiles se abrirá para todas las personas afiliadas en la siguiente
          etapa del sitio, junto con la verificación en línea de constancias.
        </p>
      </section>
    </>
  );
}
