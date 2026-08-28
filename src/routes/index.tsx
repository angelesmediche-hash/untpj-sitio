import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";
import { Aurora } from "@/components/aurora";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { actividades, cifras, directiva, perfiles, promociones, site } from "@/data/site";
import asamblea from "@/assets/evento-asamblea.jpg";
import foro from "@/assets/evento-foro.jpg";
import capacitacionImg from "@/assets/evento-capacitacion.jpg";
import talentoImg from "@/assets/talento-joven.jpg";
import hero from "@/assets/hero-justicia.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UNTPJ — Sindicato del Poder Judicial en México" },
      {
        name: "description",
        content:
          "Sindicato de trabajadoras y trabajadores del Poder Judicial: defensa jurídica, capacitación certificada, convenios y transparencia.",
      },
      { property: "og:title", content: "UNTPJ — Sindicato del Poder Judicial en México" },
      {
        property: "og:description",
        content:
          "Defensa jurídica, capacitación certificada, convenios y cuentas públicas para el personal del Poder Judicial.",
      },
    ],
  }),
  component: Index,
});

const temas = [
  { n: "01", label: "Promociones", to: "/promociones", img: asamblea },
  { n: "02", label: "Capacitación", to: "/capacitacion", img: capacitacionImg },
  { n: "03", label: "Directiva", to: "/directiva", img: foro },
  { n: "04", label: "Eventos", to: "/eventos", img: asamblea },
  { n: "05", label: "Talento", to: "/talento", img: talentoImg },
  { n: "06", label: "Afiliación", to: "/afiliacion", img: hero },
] as const;

function Index() {
  return (
    <>
      {/* Hero pantalla completa */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden text-ink-foreground">
        <Aurora />

        <div className="relative px-5 pt-24 lg:px-8 lg:pt-28">
          <h2 className="text-center font-display text-[19vw] leading-[0.8] tracking-[-0.02em] lg:text-[15vw]">
            {site.siglas}
          </h2>
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <p className="hidden text-[10px] uppercase tracking-[0.28em] text-ink-foreground/70 lg:block">
            Hola y bienvenida ·
          </p>
          <h1 className="mx-auto max-w-3xl text-center text-[2.2rem] leading-[1.05] sm:text-5xl lg:text-6xl">
            Defendemos a quienes sostienen la justicia en México
          </h1>
          <p className="hidden text-right text-[10px] uppercase tracking-[0.28em] text-ink-foreground/70 lg:block">
            · Somos {site.siglas}
          </p>
        </div>

        <div className="relative flex flex-col items-center gap-4 pb-28 lg:pb-32">
          <a
            href="#promociones"
            className="scroll-hint font-display text-lg text-ink-foreground underline underline-offset-8"
          >
            Desliza para descubrir
          </a>
        </div>
      </section>

      <Marquee
        items={[
          "Defensa jurídica",
          "Capacitación certificada",
          "Convenios colectivos",
          "Transparencia",
          "Talento joven",
        ]}
      />

      {/* Promociones destacadas */}
      <section id="promociones" className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <p className="eyebrow text-muted-foreground">Beneficios del momento</p>
          <Link
            to="/promociones"
            className="group inline-flex items-center gap-3 rounded-full border border-ink px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-ink-foreground"
          >
            Ver todas
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {promociones.slice(0, 3).map((p, i) => (
            <Reveal as="article" key={p.titulo} delay={i * 120} className="group">
              <div className="overflow-hidden">
                <img
                  src={[asamblea, capacitacionImg, foro][i]}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <p className="mt-5 eyebrow text-primary">{p.etiqueta}</p>
              <h3 className="mt-3 text-2xl leading-snug">{p.titulo}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.resumen}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cifras sobre fondo tinta */}
      <section className="relative isolate overflow-hidden border-y border-border text-ink-foreground">
        <Aurora />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-12 px-5 py-20 lg:grid-cols-4 lg:px-8 lg:py-24">
          {cifras.map((c, i) => (
            <Reveal key={c.etiqueta} delay={i * 100}>
              <p className="font-display text-5xl lg:text-6xl">{c.valor}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-ink-foreground/65">
                {c.etiqueta}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Temas / secciones */}
      <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Explora el sindicato</p>
        </Reveal>
        <ul className="mt-10 border-t border-border">
          {temas.map((t, i) => (
            <Reveal as="li" key={t.label} delay={i * 60}>
              <Link
                to={t.to}
                className="group relative flex items-center justify-between gap-6 border-b border-border py-7"
              >
                <span className="flex items-baseline gap-6">
                  <span className="text-[11px] tabular-nums text-muted-foreground">.{t.n}</span>
                  <span className="font-display text-3xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 lg:text-5xl">
                    {t.label}
                  </span>
                </span>
                <img
                  src={t.img}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={400}
                  height={300}
                  className="pointer-events-none absolute right-32 top-1/2 hidden h-24 w-36 -translate-y-1/2 scale-95 object-cover opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 lg:block"
                />
                <ArrowUpRight className="h-6 w-6 shrink-0 text-muted-foreground transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Capacitación */}
      <section className="border-y border-border bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl text-4xl leading-tight lg:text-6xl">
              Cursos, foros y certificaciones verificables
            </h2>
            <Link
              to="/capacitacion"
              className="link-underline text-sm font-medium text-primary"
            >
              Programa completo
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {actividades.slice(0, 3).map((a, i) => (
              <Reveal as="article" key={a.titulo} delay={i * 120} className="flex flex-col">
                <div className="flex items-center gap-3 text-xs">
                  <span className="eyebrow text-primary">{a.tipo}</span>
                  <span className="text-muted-foreground">{a.modalidad}</span>
                </div>
                <h3 className="mt-4 text-2xl leading-snug">{a.titulo}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {a.resumen}
                </p>
                <p className="mt-6 border-t border-border pt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {a.fecha} · {a.duracion}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Directiva */}
      <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-4xl leading-tight lg:text-6xl">
            Cada cartera tiene nombre y responsabilidad
          </h2>
          <Link to="/directiva" className="link-underline text-sm font-medium text-primary">
            Conoce al comité
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {directiva.slice(0, 3).map((p, i) => (
            <Reveal as="article" key={p.nombre} delay={i * 120}>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink font-display text-lg text-ink-foreground">
                {p.iniciales}
              </span>
              <h3 className="mt-5 text-2xl leading-snug">{p.nombre}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{p.cargo}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.semblanza}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Talento joven */}
      <section className="border-y border-border bg-sand">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8 lg:py-32">
          <Reveal className="overflow-hidden">
            <img
              src={talentoImg}
              alt="Personas jóvenes trabajadoras del Poder Judicial"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow text-primary">Talento joven</p>
              <h2 className="mt-4 text-4xl leading-tight lg:text-6xl">
                Mérito visible, no recomendación
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                Publicamos perfiles de personas jóvenes afiliadas con las materias y procedimientos
                en que están certificadas, para que la trayectoria hable por sí sola.
              </p>
            </Reveal>
            <ul className="mt-10 divide-y divide-border border-y border-border">
              {perfiles.slice(0, 4).map((p, i) => (
                <Reveal as="li" key={p.nombre} delay={i * 80} className="py-4">
                  <p className="text-sm font-medium">{p.nombre}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {p.puesto} · {p.sede}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-primary">
                    <BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {p.certificaciones.length} certificaciones
                  </p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={200}>
              <Link
                to="/talento"
                className="link-underline mt-8 inline-block text-sm font-medium text-primary"
              >
                Ver directorio
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Boletín */}
      <section className="relative isolate overflow-hidden text-ink-foreground">
        <Aurora />
        <div className="relative mx-auto max-w-3xl px-5 py-28 text-center lg:px-8 lg:py-36">
          <Reveal>
            <p className="eyebrow text-ink-foreground/60">Boletín</p>
            <h2 className="mt-5 text-4xl leading-tight lg:text-6xl">
              Promociones y eventos, una vez al mes
            </h2>
            <p className="mt-5 text-sm text-ink-foreground/65">
              Sin spam. Sólo convocatorias, convenios nuevos y fechas de capacitación.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-9 flex justify-center">
            <NewsletterForm tone="dark" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
