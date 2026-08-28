import { Link } from "@tanstack/react-router";
import { navegacion, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 pb-32 pt-20 lg:px-8">
        <p className="font-display text-[22vw] leading-[0.78] tracking-[-0.03em] lg:text-[16vw]">
          {site.siglas}
        </p>

        <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-3">
          <div>
            <p className="eyebrow text-muted-foreground">El sindicato</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.nombre}. Representación de las personas trabajadoras del Poder Judicial
              Federal, en camino hacia los poderes judiciales locales.
            </p>
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Secciones</p>
            <ul className="mt-4 space-y-2.5">
              {navegacion.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-underline text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-muted-foreground">Contacto</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>{site.correo}</li>
              <li>{site.telefono}</li>
              <li>{site.direccion}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.siglas}. Todos los derechos reservados.
          </p>
          <p>Aviso de privacidad · Transparencia sindical</p>
        </div>
      </div>
    </footer>
  );
}
