import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const schema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Escribe tu correo electrónico" })
    .email({ message: "El correo no es válido" })
    .max(255, { message: "El correo es demasiado largo" }),
});

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ email });
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Revisa tu correo");
      return;
    }
    setEmail("");
    toast.success("Registro recibido", {
      description: "Te avisaremos de promociones y eventos en cuanto se publiquen.",
    });
  };

  const dark = tone === "dark";

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu.correo@pjf.gob.mx"
        maxLength={255}
        aria-label="Correo electrónico"
        className={
          dark
            ? "h-11 flex-1 border border-ink-foreground/25 bg-transparent px-4 text-sm text-ink-foreground placeholder:text-ink-foreground/45 focus:border-primary focus:outline-none"
            : "h-11 flex-1 border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        }
      />
      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Suscribirme
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
