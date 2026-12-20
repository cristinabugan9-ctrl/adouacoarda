import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { purchaseRequestSchema } from "@/lib/purchase-requests";
import { submitPurchaseRequest } from "@/lib/purchase-requests.functions";

const fieldClass =
  "mt-1.5 w-full border-2 font-normal normal-case tracking-normal border-ink bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
const labelClass = "block text-xs font-semibold uppercase tracking-[0.18em] text-foreground";

export function PurchaseRequestForm({ slug, instrumentName }: { slug: string; instrumentName: string }) {
  const submit = useServerFn(submitPurchaseRequest);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const mutation = useMutation({ mutationFn: submit });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const parsed = purchaseRequestSchema.safeParse({
      slug,
      name: read("name"),
      phone: read("phone"),
      email: read("email").trim(),
      message: read("message"),
      trap: read("website"),
    });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Verifică datele completate.");
      return;
    }
    setFieldError(null);
    mutation.mutate({ data: parsed.data });
  }

  if (sent) {
    return (
      <div className="border-2 border-ink bg-card p-6" role="status">
        <p className="flex items-center gap-2 font-display text-2xl font-bold text-foreground">
          <Check className="size-6 shrink-0 text-primary" aria-hidden />
          Cererea a fost trimisă
        </p>
        <p className="mt-2 text-base text-muted-foreground">
          Am primit cererea ta pentru {instrumentName}. Te contactăm la numărul lăsat.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border-2 border-ink bg-card p-6">
      <h2 className="text-2xl font-bold text-foreground">Vreau acest instrument</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Lasă-ne datele tale și te contactăm ca să stabilim detaliile.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Nume
          <input name="name" type="text" autoComplete="name" required className={fieldClass} />
        </label>
        <label className={labelClass}>
          Telefon
          <input name="phone" type="tel" autoComplete="tel" required className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Email (opțional)
          <input name="email" type="email" autoComplete="email" className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Mesaj (opțional)
          <textarea name="message" rows={3} className={fieldClass} />
        </label>
        <div className="hidden" aria-hidden>
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {fieldError ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
          {fieldError}
        </p>
      ) : null}
      {failed && !fieldError ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
          Cererea nu a putut fi trimisă. Încearcă din nou.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex w-full items-center justify-center border-2 border-ink bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60 sm:w-auto"
      >
        {mutation.isPending ? "Se trimite…" : "Trimite cererea"}
      </button>
    </form>
  );
}
