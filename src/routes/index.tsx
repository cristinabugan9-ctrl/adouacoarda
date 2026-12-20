import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company } from "@/lib/company";
import { formatPrice, instruments, SHOP_NAME } from "@/lib/instruments";

const TITLE = `${SHOP_NAME} — instrumente muzicale second-hand`;
const DESCRIPTION =
  "Chitare, basuri și ukulele folosite, fotografiate așa cum sunt și descrise cinstit. Vezi instrumentele disponibile acum.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const heroTilt = ["-rotate-3 translate-y-6", "z-10 -translate-y-2", "rotate-3 translate-y-10"];

function Index() {
  return (
    <>
      <section className="overflow-hidden border-b-2 border-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:py-20">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Instrumente second-hand
            </p>
            <h1 className="mt-5 text-5xl font-black leading-[0.95] text-foreground sm:text-7xl">
              Au mai cântat. <em className="text-primary">Mai pot</em> o dată.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Chitare, basuri și ukulele care își caută următorul om. Fiecare e fotografiat exact așa
              cum este, cu tot cu zgârieturi.
            </p>
            <Link
              to="/"
              hash="instrumente"
              className="mt-9 inline-flex items-center gap-3 border-2 border-ink bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground shadow-poster transition-transform hover:-translate-y-0.5"
            >
              Vezi instrumentele
              <ArrowDown className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 pb-10 sm:gap-5">
            {instruments.map((instrument, index) => (
              <Link
                key={instrument.slug}
                to="/instrumente/$slug"
                params={{ slug: instrument.slug }}
                aria-label={instrument.name}
                className={`block border-2 border-ink bg-card transition-transform hover:scale-[1.03] ${heroTilt[index] ?? ""}`}
              >
                <img
                  src={instrument.image.url}
                  alt={instrument.image.alt}
                  width={instrument.image.width}
                  height={instrument.image.height}
                  {...(index === 1 ? { fetchPriority: "high" as const } : {})}
                  className="aspect-[2/3] w-full object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="instrumente" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
          <h2 className="text-4xl font-black text-foreground sm:text-5xl">Disponibile acum</h2>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {instruments.length} instrumente
          </p>
        </div>

        <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {instruments.map((instrument) => (
            <li key={instrument.slug}>
              <Link
                to="/instrumente/$slug"
                params={{ slug: instrument.slug }}
                className="group block"
              >
                <div className="overflow-hidden border-2 border-ink bg-card transition-shadow group-hover:shadow-poster">
                  <img
                    src={instrument.image.url}
                    alt={instrument.image.alt}
                    width={instrument.image.width}
                    height={instrument.image.height}
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover"
                  />
                </div>
                <p className="mt-3 border-l-2 border-primary pl-3 text-sm italic leading-relaxed text-muted-foreground">
                  {instrument.editNote}
                </p>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      {instrument.kind}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold leading-tight text-foreground">
                      {instrument.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{instrument.condition}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 size-6 shrink-0 text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
                <p className="mt-3 font-display text-2xl font-black text-foreground">
                  {formatPrice(instrument.priceLei)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 border-ink bg-accent text-accent-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3 lg:py-20">
          {[
            {
              title: "Poze reale",
              text: "Ce vezi în fotografie este chiar instrumentul pe care îl primești, nu o poză de catalog.",
            },
            {
              title: "Stare spusă pe față",
              text: "Fiecare ciupitură și fiecare urmă de folosire este trecută în descriere.",
            },
            {
              title: "A doua viață",
              text: "Un instrument folosit sună la fel de bine și costă mai puțin decât unul nou.",
            },
          ].map((item, index) => (
            <div key={item.title}>
              <p className="font-display text-5xl font-black italic text-primary">0{index + 1}</p>
              <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>
              <p className="mt-2 text-base opacity-85">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="despre-noi" className="scroll-mt-6 border-t-2 border-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <h2 className="text-4xl font-black text-foreground sm:text-5xl">Despre noi</h2>
          <p className="mt-6 max-w-2xl border-l-2 border-primary pl-4 text-lg leading-relaxed text-foreground">
            {company.students}
          </p>
        </div>
      </section>
    </>
  );
}
