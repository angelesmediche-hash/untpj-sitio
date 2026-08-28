import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { site } from "@/data/site";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | UNTPJ" },
      {
        name: "description",
        content:
          "Escríbenos: asesoría jurídica, convenios, capacitación o representación en tu centro de trabajo.",
      },
      { property: "og:title", content: "Contacto | UNTPJ" },
      {
        property: "og:description",
        content: "Canales de contacto del sindicato del Poder Judicial.",
      },
    ],
  }),
  component: ContactoPage,
});

const schema = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre").max(100, "Nombre demasiado largo"),
  email: z.string().trim().email("Correo no válido").max(255),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más").max(1000, "Máximo 1000 caracteres"),
});

function ContactoPage() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0]?.message ?? "Revisa los datos");
      return;
    }
    setForm({ nombre: "", email: "", mensaje: "" });
    toast.success("Mensaje enviado", { description: "Te responderemos en días hábiles." });
  };

  const field = "h-11 w-full border border-border bg-card px-4 text-sm focus:border-primary focus:outline-none";

  return (
    <>
      <PageHero
        eyebrow="Contacto"
        titulo="Hablemos"
        descripcion="Asesoría jurídica, convenios, capacitación o representación en tu centro de trabajo."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:py-24">
        <div>
          <h2 className="rule-red text-3xl">Canales directos</h2>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
              {site.correo}
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
              {site.telefono}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
              {site.direccion}
            </li>
          </ul>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Atención de lunes a viernes de 9:00 a 18:00 h. Para asuntos urgentes de defensa
            laboral, indícalo en el asunto del mensaje.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 border border-border bg-sand p-8">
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
            <label className="mb-1.5 block text-sm" htmlFor="mensaje">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              rows={6}
              maxLength={1000}
              className="w-full border border-border bg-card p-4 text-sm focus:border-primary focus:outline-none"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            />
          </div>
          <button
            type="submit"
            className="h-11 w-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Enviar mensaje
          </button>
        </form>
      </section>
    </>
  );
}
