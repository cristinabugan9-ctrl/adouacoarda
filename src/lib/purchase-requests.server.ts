import { notifyOwner } from "@lovable.dev/email-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { formatPrice, getInstrument } from "./instruments";

type Submission = {
  slug: string;
  name: string;
  phone: string;
  email: string;
  trap: string;
  message?: string;
  address?: string;
  paymentMethod: "request" | "card";
};

/** Stores one request or card order, then emails the project owner about it. */
export async function storePurchaseRequest(input: Submission): Promise<{ ok: boolean }> {
  const instrument = getInstrument(input.slug);
  if (!instrument) return { ok: false };

  const id = crypto.randomUUID();
  const email = input.email === "" ? null : input.email;
  const message = input.message ? input.message : null;
  const address = input.address ? input.address : null;

  const { error } = await supabaseAdmin.from("purchase_requests").insert({
    id,
    instrument_slug: instrument.slug,
    instrument_name: instrument.name,
    customer_name: input.name,
    phone: input.phone,
    email,
    message,
    payment_method: input.paymentMethod,
    delivery_address: address,
  });
  if (error) {
    console.error("purchase request not stored", error.message);
    return { ok: false };
  }
  if (input.trap) return { ok: true }; // a bot: stored, not emailed

  const isCard = input.paymentMethod === "card";
  await notifyOwner(
    {
      subject: isCard
        ? `Comandă cu cardul (plată simulată) pentru ${instrument.name}`
        : `Cerere nouă pentru ${instrument.name}`,
      text: [
        `Instrument: ${instrument.name} (${formatPrice(instrument.priceLei)})`,
        `Nume: ${input.name}`,
        `Telefon: ${input.phone}`,
        `Email: ${email ?? "—"}`,
        ...(isCard ? [`Adresă de livrare: ${address ?? "—"}`, "Plată cu cardul simulată: nu s-a încasat nicio sumă."] : []),
        "",
        ...(isCard ? [] : [message ?? "(fără mesaj)"]),
      ].join("\n"),
      ...(email ? { replyTo: email } : {}),
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `purchase-request-${id}` },
  );
  return { ok: true };
}
