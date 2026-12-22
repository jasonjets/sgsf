import Image from "next/image";
import Link from "next/link";
import { Sunburst, Wordmark } from "@/components/brand/sunburst";
import { NewsletterForm } from "@/components/forms/forms";
import { footerGroups, legalNav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[var(--brand-petrol-deep)] text-white/80">
      <Sunburst className="pointer-events-none absolute -right-24 -bottom-24 size-96 opacity-[0.06]" showLabel={false} title="" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-block rounded-2xl bg-white px-5 py-3">
              <Wordmark className="h-16" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.description}</p>
            <div className="mt-6 max-w-sm rounded-2xl bg-white p-5 text-foreground">
              <p className="font-semibold">Get SGSF’s news, updates, and events</p>
              <div className="mt-3">
                <NewsletterForm />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerGroups.map((g) => (
              <div key={g.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-white uppercase">{g.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                          {l.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={l.href} className="hover:text-white hover:underline">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-white uppercase">Contact</p>
              <div className="mt-4 grid gap-6 text-sm sm:grid-cols-3">
                <address className="not-italic">
                  <span className="block font-semibold text-white">Mailing Address</span>
                  <span className="block">{site.name}</span>
                  {site.mailingAddress.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <address className="not-italic">
                  <span className="block font-semibold text-white">Office Location</span>
                  <span className="block">{site.name}</span>
                  {site.officeAddress.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <div>
                  <p>
                    <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                      {site.email}
                    </a>
                    {site.phone && (
                      <>
                        <br />
                        <a href={`tel:${site.phone}`} className="hover:text-white hover:underline">
                          {site.phone}
                        </a>
                      </>
                    )}
                  </p>
                  <ul className="mt-4 flex gap-3" aria-label="SGSF on social media">
                    {site.social.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/25"
                        >
                          <Image src={s.icon} alt="" width={20} height={20} unoptimized className="size-5 object-contain" />
                          <span className="sr-only">
                            {s.label} (opens in a new tab)
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-white/80">
              {site.name} is a Registered 501(c)(3){site.ein ? ` · Tax ID: ${site.ein}` : ""}
            </p>
            <p>
              © {year} {site.name}. Gifts are tax-deductible as allowed by law.
            </p>
          </div>
          <ul className="flex gap-4">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
