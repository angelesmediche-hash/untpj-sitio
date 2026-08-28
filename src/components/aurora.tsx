import { cn } from "@/lib/utils";

/**
 * Fondo de gradiente vivo: capas radiales desenfocadas que se desplazan lento.
 * Inspirado en el hero editorial de referencia, con paleta institucional.
 */
export function Aurora({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-ink", className)}>
      <span className="aurora-blob aurora-blob-1" />
      <span className="aurora-blob aurora-blob-2" />
      <span className="aurora-blob aurora-blob-3" />
      <span className="aurora-blob aurora-blob-4" />
      <span className="absolute inset-0 aurora-grain" />
    </div>
  );
}
