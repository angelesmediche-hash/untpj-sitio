import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import asamblea from "@/assets/evento-asamblea.jpg";
import capacitacionImg from "@/assets/evento-capacitacion.jpg";
import foro from "@/assets/evento-foro.jpg";
import talento from "@/assets/talento-joven.jpg";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos y galería | UNTPJ" },
      {
        name: "description",
        content:
          "Asambleas, foros, cursos y encuentros del sindicato del Poder Judicial, documentados en imágenes.",
      },
      { property: "og:title", content: "Eventos y galería | UNTPJ" },
      {
        property: "og:description",
        content: "Asambleas, foros y encuentros del sindicato, documentados en imágenes.",
      },
    ],
  }),
  component: EventosPage,
});

const galeria = [
  {
    src: asamblea,
    titulo: "Asamblea nacional ordinaria",
    fecha: "Marzo 2026 · Ciudad de México",
    texto: "Rendición de cuentas del ejercicio anterior y aprobación del plan de capacitación.",
  },
  {
    src: foro,
    titulo: "Foro: reforma judicial y derechos laborales",
    fecha: "Febrero 2026 · Guadalajara",
    texto: "Cuatro panelistas y más de 300 asistentes de nueve circuitos.",
  },
  {
    src: capacitacionImg,
    titulo: "Taller de redacción de acuerdos",
    fecha: "Enero 2026 · Monterrey",
    texto: "Primera generación del programa de técnica jurídica aplicada.",
  },
  {
    src: talento,
    titulo: "Encuentro de personas jóvenes del Poder Judicial",
    fecha: "Noviembre 2025 · Mérida",
    texto: "Presentación del directorio de talento y sus certificaciones.",
  },
];

function EventosPage() {
  return (
    <>
      <PageHero
        eyebrow="Galería"
        titulo="Lo que hacemos, con fecha y con rostro"
        descripcion="Documentamos cada asamblea, foro y taller. La memoria gráfica es parte de la rendición de cuentas."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-10 sm:grid-cols-2">
          {galeria.map((e) => (
            <figure key={e.titulo}>
              <img
                src={e.src}
                alt={e.titulo}
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="mt-4">
                <p className="eyebrow text-primary">{e.fecha}</p>
                <h2 className="mt-2 text-xl">{e.titulo}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{e.texto}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
