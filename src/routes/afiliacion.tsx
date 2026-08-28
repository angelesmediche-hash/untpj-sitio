import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { beneficios, requisitos } from "@/data/site";

export const Route = createFileRoute("/afiliacion")({
  head: () => ({
    meta: [
      { title: "Afiliación: requisitos y solicitud | UNTPJ" },
      {
        name: "description",
        content:
          "Requisitos, beneficios y solicitud en línea para afiliarte al sindicato de trabajadores del Poder Judicial.",
      },
      { property: "og:title", content: "Afiliación | UNTPJ" },
      {
        property: "og:description",
        content: "Requisitos, beneficios y solicitud en línea para afiliarte al sindicato.",
      },
    ],
  }),
  component: AfiliacionPage,
});

const schema = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre completo").max(100),
  email: z.string().trim().email("Correo no válido").max(255),
  telefono: z.string().trim().min(10, "Teléfono a 10 dígitos").max(20),
  adscripcion: z.string().trim().min(2, "Indica tu órgano de adscripción").max(120),
  puesto: z.string().trim().min(2, "Indica tu puesto o categoría").max(120),
  mensaje: z.string().trim().max(600, "Máximo 600 caracteres"),
});

const inicial = { nombre: "", email: "", telefono: "", adscripcion: "", puesto: "", mensaje: "" };

function AfiliacionPage() {
  const [form, setForm] = useState(inicial);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setForm(inicial);
    toast.success("Solicitud registrada", {
      description: "La Secretaría de Organización te contactará para validar tus documentos.",
    });
  };

  const field =
    "h-11 w-full border border-border bg-card px-4 text-sm focus:border-primary focus:outline-none";

  return (
    <>
      <PageHero
        eyebrow="Afiliación"
        titulo="Afiliarte toma cinco minutos; la representación dura toda tu carrera"
        descripcion="Abierto a personas trabajadoras del Poder Judicial Federal y, progresivamente, de los poderes judiciales locales."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="rule-red text-3xl">Requisitos</h2>
            <ul className="mt-6 space-y-3">
              {requisitos.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="rule-red text-3xl">Lo que recibes</h2>
            <ul className="mt-6 space-y-3">
              {beneficios.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-3">
          {[
            ["01", "Envía tu solicitud", "Con el formulario de esta página."],
            ["02", "Validación de documentos", "Revisamos nombramiento e identificación."],
            ["03", "Alta y credencial", "Recibes tu número de afiliación y accesos."],
          ].map(([n, t, d]) => (
            <div key={n} className="bg-card p-8">
              <span className="font-display text-3xl text-primary">{n}</span>
              <h3 className="mt-3 text-lg">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border border-border bg-sand p-8 lg:p-12">
          <h2 className="text-3xl">Solicitud de afiliación</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tus datos se usan únicamente para el trámite de afiliación.
          </p>
          <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm" htmlFor="nombre">
                Nombre completo
              </label>
              <input
                id="nombre"
                className={field}
                maxLength={100}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm" htmlFor="email">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                className={field}
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm" htmlFor="telefono">
                Teléfono
              </label>
              <input
                id="telefono"
                className={field}
                maxLength={20}
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm" htmlFor="adscripcion">
                Órgano de adscripción
              </label>
              <input
                id="adscripcion"
                className={field}
                maxLength={120}
                value={form.adscripcion}
                onChange={(e) => setForm({ ...form, adscripcion: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm" htmlFor="puesto">
                Puesto o categoría
              </label>
              <input
                id="puesto"
                className={field}
                maxLength={120}
                value={form.puesto}
                onChange={(e) => setForm({ ...form, puesto: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm" htmlFor="mensaje">
                Comentarios (opcional)
              </label>
              <textarea
                id="mensaje"
                rows={4}
                maxLength={600}
                className="w-full border border-border bg-card p-4 text-sm focus:border-primary focus:outline-none"
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="h-11 bg-primary px-8 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:col-span-2 sm:w-fit"
            >
              Enviar solicitud
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
