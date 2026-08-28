import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, GraduationCap, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { actividades } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/capacitacion")({
  head: () => ({
    meta: [
      { title: "Capacitación: cursos, foros y certificaciones | UNTPJ" },
      {
        name: "description",
        content:
          "Programa de cursos, clases, foros y certificaciones verificables para personas trabajadoras del Poder Judicial.",
      },
      { property: "og:title", content: "Capacitación | UNTPJ" },
      {
        property: "og:description",
        content: "Cursos, foros y certificaciones verificables publicados por el sindicato.",
      },
    ],
  }),
  component: CapacitacionPage,
});

const filtros = ["Todos", "Curso", "Foro", "Clase", "Certificación"] as const;

function CapacitacionPage() {
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>("Todos");
  const lista = actividades.filter((a) => filtro === "Todos" || a.tipo === filtro);

  return (
    <>
      <PageHero
        eyebrow="Formación continua"
        titulo="Capacitación que sí cuenta en tu carrera judicial"
        descripcion="Programa impartido por el sindicato con personas instructoras afiliadas. Las certificaciones incluyen evaluación y constancia verificable."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFiltro(f)}
              className={cn(
                "border px-4 py-2 text-sm transition-colors",
                filtro === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2">
          {lista.map((a) => (
            <article key={a.titulo} className="flex flex-col bg-card p-8">
              <div className="flex items-center gap-3">
                <span className="eyebrow text-primary">{a.tipo}</span>
                <span className="h-px w-6 bg-border" />
                <span className="text-xs text-muted-foreground">{a.modalidad}</span>
              </div>
              <h2 className="mt-4 text-2xl leading-snug">{a.titulo}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {a.resumen}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-2 border-t border-border pt-5 text-sm text-muted-foreground sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {a.fecha}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {a.duracion}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  {a.modalidad}
                </div>
              </dl>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                Imparte: {a.imparte}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
