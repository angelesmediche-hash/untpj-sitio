import { useEffect, useId, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type MenuItem = { label: string; to: string };
type MenuGroup = MenuItem & { items?: MenuItem[] };

const navigation: MenuGroup[] = [
  {
    label: "El Sindicato",
    to: "/directiva",
    items: [
      { label: "Quiénes somos", to: "/directiva" },
      { label: "Nuestra representación", to: "/directiva" },
      { label: "Contacto", to: "/contacto" },
    ],
  },
  {
    label: "Tus Derechos",
    to: "/contacto",
    items: [
      { label: "Asesoría laboral", to: "/contacto" },
      { label: "Defensa y orientación", to: "/contacto" },
      { label: "Preguntas frecuentes", to: "/contacto" },
    ],
  },
  {
    label: "Beneficios",
    to: "/promociones",
    items: [
      { label: "Promociones y convenios", to: "/promociones" },
      { label: "Descuentos", to: "/promociones" },
      { label: "Talento y oportunidades", to: "/talento" },
    ],
  },
  {
    label: "Apoyo al Trabajador",
    to: "/contacto",
    items: [
      { label: "Atención y orientación", to: "/contacto" },
      { label: "Acompañamiento jurídico", to: "/contacto" },
      { label: "Canales de contacto", to: "/contacto" },
    ],
  },
  { label: "Capacitación", to: "/capacitacion" },
  { label: "Noticias", to: "/" },
  { label: "Eventos", to: "/eventos" },
];

function NavLink({ item, onNavigate }: { item: MenuItem; onNavigate?: () => void }) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className="block rounded-sm px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:bg-accent focus-visible:outline-none"
    >
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const mobileMenuId = useId();

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 text-foreground shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between gap-5 px-5 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="Inicio UNTPJ">
          <span className="grid h-9 w-9 place-items-center bg-primary font-display text-lg leading-none text-primary-foreground transition-transform duration-300 group-hover:-rotate-3">
            U
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl tracking-tight">{site.siglas}</span>
            <span className="mt-1 hidden text-[8px] font-medium uppercase tracking-[0.17em] text-muted-foreground sm:block">
              Poder Judicial
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navegación principal">
          {navigation.map((item) =>
            item.items ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenGroup(item.label)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                <button
                  type="button"
                  aria-expanded={openGroup === item.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenGroup((current) => (current === item.label ? null : item.label))
                  }
                  className={cn(
                    "inline-flex items-center gap-1 rounded-sm px-2.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    openGroup === item.label && "bg-accent text-primary",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      openGroup === item.label && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={cn(
                    "absolute left-0 top-full w-60 border border-border bg-card p-2 shadow-xl transition-all duration-150",
                    openGroup === item.label
                      ? "visible translate-y-1 opacity-100"
                      : "invisible -translate-y-1 opacity-0",
                  )}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpenGroup(null)}
                    className="mb-1 block border-b border-border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-primary"
                  >
                    Ver {item.label}
                  </Link>
                  {item.items.map((subItem) => (
                    <NavLink
                      key={subItem.label}
                      item={subItem}
                      onNavigate={() => setOpenGroup(null)}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-sm px-2.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:bg-accent hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            to="/afiliacion"
            className="ml-2 bg-primary px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Afíliate
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 border border-border px-3 text-[11px] font-medium uppercase tracking-[0.12em] xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />} Menú
        </button>
      </div>

      <div id={mobileMenuId} className={cn("xl:hidden", mobileOpen ? "block" : "hidden")}>
        <nav
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 py-5"
          aria-label="Navegación móvil"
        >
          <div className="mx-auto max-w-xl divide-y divide-border">
            {navigation.map((item) =>
              item.items ? (
                <details key={item.label} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-medium">
                    {item.label}
                    <ChevronDown
                      className="h-4 w-4 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-3 pl-2">
                    <NavLink
                      item={{ label: `Ver ${item.label}`, to: item.to }}
                      onNavigate={() => setMobileOpen(false)}
                    />
                    {item.items.map((subItem) => (
                      <NavLink
                        key={subItem.label}
                        item={subItem}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-sm font-medium"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              to="/afiliacion"
              onClick={() => setMobileOpen(false)}
              className="mt-5 block bg-primary px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground"
            >
              Afíliate
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
