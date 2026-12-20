import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, CreditCard } from "lucide-react";
import { PurchaseRequestForm } from "@/components/purchase-request-form";
import { formatPrice, getInstrument, SHOP_NAME } from "@/lib/instruments";

export const Route = createFileRoute("/instrumente/$slug")({
  loader: ({ params }) => {
    const instrument = getInstrument(params.slug);
    if (!instrument) throw notFound();
    return instrument;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Instrument — ${SHOP_NAME}` }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} — ${SHOP_NAME}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: InstrumentPage,
  notFoundComponent: InstrumentNotFound,
  errorComponent: InstrumentError,
});

function BackLink() {
  return (
    <Link
      to="/"
      hash="instrumente"
      className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-foreground underline-offset-8 hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Toate instrumentele
    </Link>
  );
}

function InstrumentPage() {
  const instrument = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
      <BackLink />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <figure className="min-w-0 self-start">
          <div className="border-2 border-ink bg-card shadow-poster">
            <img
              src={instrument.image.url}
              alt={instrument.image.alt}
              width={instrument.image.width}
              height={instrument.image.height}
              fetchPriority="high"
              className="aspect-[2/3] w-full object-cover"
            />
          </div>
          <figcaption className="mt-6 border-l-2 border-primary pl-3 text-sm italic leading-relaxed text-muted-foreground">
            {instrument.editNote}
          </figcaption>
        </figure>

        <div className="min-w-0 lg:pt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            {instrument.kind} · {instrument.brand}
          </p>
          <h1 className="mt-4 text-4xl font-black leading-none text-foreground sm:text-6xl">
            {instrument.name}
          </h1>
          <p className="mt-5 text-xl text-muted-foreground">{instrument.tagline}</p>
          <p className="mt-8 font-display text-5xl font-black text-foreground">
            {formatPrice(instrument.priceLei)}
          </p>

          <p className="mt-8 text-base leading-relaxed text-foreground">{instrument.description}</p>

          <div className="mt-8 border-2 border-ink bg-accent p-5 text-accent-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">Stare</p>
            <p className="mt-1 font-display text-2xl font-bold">{instrument.condition}</p>
            <p className="mt-2 text-sm">{instrument.conditionNote}</p>
          </div>

          <dl className="mt-8 divide-y divide-border border-y-2 border-ink">
            {instrument.specs.map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="text-sm uppercase tracking-[0.16em] text-muted-foreground">
                  {spec.label}
                </dt>
                <dd className="text-right text-base font-semibold text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-2 border-ink bg-ink p-6 text-ink-foreground">
            <h2 className="text-2xl font-bold">Nu poți veni la magazin?</h2>
            <p className="mt-1 text-sm opacity-85">
              Comandă cu livrare și plătește cu cardul.
            </p>
            <Link
              to="/comanda/$slug"
              params={{ slug: instrument.slug }}
              className="mt-5 inline-flex items-center gap-2 border-2 border-ink-foreground bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <CreditCard className="size-4" aria-hidden />
              Plătește cu cardul
            </Link>
          </div>

          <div className="mt-6">
            <PurchaseRequestForm
              key={instrument.slug}
              slug={instrument.slug}
              instrumentName={instrument.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function InstrumentNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl font-black text-foreground">Instrumentul nu mai este aici</h1>
      <p className="mt-3 text-muted-foreground">
        Poate s-a vândut sau adresa este greșită.
      </p>
      <div className="mt-8 flex justify-center">
        <BackLink />
      </div>
    </div>
  );
}

function InstrumentError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl font-black text-foreground">Pagina nu s-a încărcat</h1>
      <p className="mt-3 text-muted-foreground">Încearcă din nou peste câteva momente.</p>
      <div className="mt-8 flex justify-center">
        <BackLink />
      </div>
    </div>
  );
}
