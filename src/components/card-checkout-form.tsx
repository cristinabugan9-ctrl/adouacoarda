import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, CreditCard } from "lucide-react";
import { cardOrderSchema, cardProblem } from "@/lib/purchase-requests";
import { submitCardOrder } from "@/lib/purchase-requests.functions";

const fieldClass =
  "mt-1.5 w-full border-2 border-ink bg-background px-3 py-2.5 text-base font-normal normal-case tracking-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
const labelClass = "block text-xs font-semibold uppercase tracking-[0.18em] text-foreground";

function groupCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(.{4})(?=.)/g, "$1 ");
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

export function CardCheckoutForm({
  slug,
  instrumentName,
  priceLabel,
}: {
  slug: string;
  instrumentName: string;
  priceLabel: string;
}) {
  const submit = useServerFn(submitCardOrder);
  const mutation = useMutation({ mutationFn: submit });
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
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
    const parsed = cardOrderSchema.safeParse({
      slug,
      name: read("name"),
      phone: read("phone"),
      email: read("email").trim(),
      address: read("address"),
      trap: read("website"),
    });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Verifică datele completate.");
      return;
    }
    // Card details are checked here and go no further: nothing about the card is sent or stored.
    const problem = cardProblem({ number: cardNumber, expiry, cvc: read("cvc") }, new Date());
    if (problem) {
      setFieldError(problem);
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
          Comanda a fost înregistrată
        </p>
        <p className="mt-2 text-base text-muted-foreground">
          Am înregistrat comanda ta pentru {instrumentName}. Fiind un site demonstrativ, plata a
          fost simulată și nu s-a retras nicio sumă de pe card.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border-2 border-ink bg-card p-6">
      <p className="border-2 border-ink bg-accent px-4 py-3 text-sm text-accent-foreground">
        <strong>Site demonstrativ.</strong> Plata este simulată: nu se retrag bani, iar datele
        cardului nu sunt trimise sau salvate nicăieri. Poți folosi cardul de test 4242 4242 4242
        4242.
      </p>

      <h2 className="mt-6 text-2xl font-bold text-foreground">Livrare</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
          Adresa de livrare
          <textarea
            name="address"
            rows={2}
            autoComplete="street-address"
            required
            className={fieldClass}
          />
        </label>
        <div className="hidden" aria-hidden>
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <h2 className="mt-8 flex items-center gap-2 text-2xl font-bold text-foreground">
        <CreditCard className="size-6 shrink-0" aria-hidden />
        Card
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <label className={`${labelClass} col-span-2`}>
          Număr card
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="4242 4242 4242 4242"
            value={cardNumber}
            onChange={(event) => setCardNumber(groupCardNumber(event.target.value))}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          Expiră (LL/AA)
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="12/30"
            value={expiry}
            onChange={(event) => setExpiry(formatExpiry(event.target.value))}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          CVC
          <input
            name="cvc"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="123"
            className={fieldClass}
          />
        </label>
      </div>

      {fieldError ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
          {fieldError}
        </p>
      ) : null}
      {failed && !fieldError ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
          Comanda nu a putut fi înregistrată. Încearcă din nou.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex w-full items-center justify-center border-2 border-ink bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
      >
        {mutation.isPending ? "Se procesează…" : `Plătește ${priceLabel}`}
      </button>
    </form>
  );
}
