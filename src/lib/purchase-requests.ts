import { z } from "zod";

const name = z.string().trim().min(2, "Scrie numele tău.").max(100, "Numele este prea lung.");
const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s().-]{6,20}$/, "Scrie un număr de telefon valid.");
const email = z.union([z.literal(""), z.email("Adresa de email nu pare corectă.")]);
// Hidden field: people leave it empty, bots fill it in.
const trap = z.string().max(200);

/** Shared by the form and the server: what a visitor must fill in to request an instrument. */
export const purchaseRequestSchema = z.object({
  slug: z.string().min(1).max(120),
  name,
  phone,
  email,
  message: z.string().trim().max(1000, "Mesajul este prea lung."),
  trap,
});

/** A card order with delivery. Card details are checked in the browser only and never sent. */
export const cardOrderSchema = z.object({
  slug: z.string().min(1).max(120),
  name,
  phone,
  email,
  address: z
    .string()
    .trim()
    .min(10, "Scrie adresa completă de livrare.")
    .max(300, "Adresa este prea lungă."),
  trap,
});

export type PurchaseRequestInput = z.infer<typeof purchaseRequestSchema>;
export type CardOrderInput = z.infer<typeof cardOrderSchema>;

function passesLuhn(digits: string): boolean {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i]);
    if (double) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    double = !double;
  }
  return sum % 10 === 0;
}

/** Returns the first problem with the card details, or null when they look valid. */
export function cardProblem(
  card: { number: string; expiry: string; cvc: string },
  now: Date,
): string | null {
  const digits = card.number.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(digits) || !passesLuhn(digits)) return "Numărul cardului nu este valid.";

  const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(card.expiry.trim());
  const month = Number(match?.[1]);
  const year = 2000 + Number(match?.[2]);
  if (!match || month < 1 || month > 12) return "Scrie data expirării ca LL/AA.";
  // A card is valid through the last day of its expiry month.
  if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) {
    return "Cardul este expirat.";
  }

  if (!/^\d{3,4}$/.test(card.cvc.trim())) return "Codul CVC are 3 sau 4 cifre.";
  return null;
}
