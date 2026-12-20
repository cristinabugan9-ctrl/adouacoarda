import { Link } from "@tanstack/react-router";
import { company } from "@/lib/company";
import { SHOP_NAME } from "@/lib/instruments";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 py-4 sm:px-8">
        <Link to="/" className="font-display text-2xl font-black italic tracking-tight text-foreground">
          {SHOP_NAME}
        </Link>
        <nav aria-label="Principal" className="flex gap-6">
          {[
            { hash: "instrumente", label: "Instrumente" },
            { hash: "despre-noi", label: "Despre noi" },
          ].map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground underline-offset-8 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const headingClass = "text-xs font-semibold uppercase tracking-[0.2em] opacity-70";
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="min-w-0">
          <p className="font-display text-2xl font-black italic">{SHOP_NAME}</p>
          <p className="mt-3 max-w-xs text-sm opacity-80">{company.about}</p>
        </div>
        <div className="min-w-0">
          <h2 className={headingClass}>Contact</h2>
          <address className="mt-3 space-y-1 text-sm not-italic">
            {company.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2">Tel: {company.phone}</p>
            <p className="break-words">{company.email}</p>
          </address>
        </div>
        <div className="min-w-0">
          <h2 className={headingClass}>Program</h2>
          <div className="mt-3 space-y-1 text-sm">
            {company.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <h2 className={headingClass}>Date firmă</h2>
          <div className="mt-3 space-y-1 text-sm">
            <p>{company.legalName}</p>
            {company.registration.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-ink-foreground/20">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs opacity-70 sm:px-8">
          Site demonstrativ: firma, prețurile și plățile sunt fictive.
        </p>
      </div>
    </footer>
  );
}
