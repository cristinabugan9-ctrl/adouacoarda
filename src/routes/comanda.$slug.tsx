import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CardCheckoutForm } from "@/components/card-checkout-form";
import { formatPrice, getInstrument, SHOP_NAME } from "@/lib/instruments";

export const Route = createFileRoute("/comanda/$slug")({
  loader: ({ params }) => {
    const instrument = getInstrument(params.slug);
    if (!instrument) throw notFound();
    return instrument;
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `Plată cu cardul: ${loaderData.name} — ${SHOP_NAME}`
      : `Plată cu cardul — ${SHOP_NAME}`;
    const description = "Comandă instrumentul cu livrare și plătește cu cardul.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: CheckoutPage,
  notFoundComponent: CheckoutNotFound,
  errorComponent: CheckoutError,
});

function CheckoutPage() {
  const instrument = Route.useLoaderData();
  const price = formatPrice(instrument.priceLei);

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
      <Link
        to="/instrumente/$slug"
        params={{ slug: instrument.slug }}
        className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-foreground underline-offset-8 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Înapoi la instrument
      </Link>
      <h1 className="mt-6 text-4xl font-black text-foreground sm:text-5xl">Plată cu cardul</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-12">
        <aside className="self-start border-2 border-ink bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Comanda ta</p>
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <img
              src={instrument.image.url}
              alt={instrument.image.alt}
              width={instrument.image.width}
              height={instrument.image.height}
              className="aspect-[2/3] w-24 shrink-0 border-2 border-ink object-cover"
            />
            <div className="min-w-0">
              <p className="font-display text-xl font-bold leading-tight text-foreground">
                {instrument.name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{instrument.condition}</p>
            </div>
          </div>
          <div className="mt-5 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4">
            <span className="text-sm uppercase tracking-[0.16em] text-muted-foreground">Total</span>
            <span className="font-display text-3xl font-black text-foreground">{price}</span>
          </div>
        </aside>

        <CardCheckoutForm
          key={instrument.slug}
          slug={instrument.slug}
          instrumentName={instrument.name}
          priceLabel={price}
        />
      </div>
    </div>
  );
}

function CheckoutNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl font-black text-foreground">Instrumentul nu mai este aici</h1>
      <p className="mt-3 text-muted-foreground">Poate s-a vândut sau adresa este greșită.</p>
      <Link to="/" className="mt-8 inline-block font-semibold text-primary underline underline-offset-8">
        Toate instrumentele
      </Link>
    </div>
  );
}

function CheckoutError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl font-black text-foreground">Pagina nu s-a încărcat</h1>
      <p className="mt-3 text-muted-foreground">Încearcă din nou peste câteva momente.</p>
      <Link to="/" className="mt-8 inline-block font-semibold text-primary underline underline-offset-8">
        Toate instrumentele
      </Link>
    </div>
  );
}
