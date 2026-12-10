import Link from "next/link";
import { linkedInUrl, products, verticals } from "@/lib/site";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import { Logo } from "@/components/Logo";

const company = [
  { label: "About", href: "/about" },
  { label: "Mission", href: "/about#mission" },
  { label: "Contact", href: "/contact" },
  { label: "Sign in", href: "/signin" },
];

const linkClass = "link-draw text-[0.9375rem] text-fg-2 transition-colors hover:text-fg";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[77.5rem] px-5 sm:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 md:py-16 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[30ch] text-[0.9375rem] leading-relaxed text-fg-2">
              Intelligent software for how the world works. Based in Canada.
            </p>
          </div>

          <div>
            <h2 className="text-[0.8125rem] font-semibold text-fg-3">Products</h2>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.url}>
                  <a href={p.url} className={linkClass}>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.8125rem] font-semibold text-fg-3">Practice</h2>
            <ul className="mt-4 space-y-2.5">
              {verticals.map((v) => (
                <li key={v.slug}>
                  <Link href={`/${v.slug}`} className={linkClass}>
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.8125rem] font-semibold text-fg-3">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className={linkClass}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-rule py-6 text-[0.8125rem] text-fg-3 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Vellon Inc. All rights reserved.</p>
          {/* App-store review looks for a privacy policy reachable from the
              site, so it lives in the legal line on every page. */}
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="https://dispatch.vellon.ca/privacy" className="link-draw transition-colors hover:text-fg">
              Privacy
            </a>
            <a href="https://dispatch.vellon.ca/terms" className="link-draw transition-colors hover:text-fg">
              Terms
            </a>
            <a href="mailto:hello@vellon.ca" className="link-draw transition-colors hover:text-fg">
              hello@vellon.ca
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vellon on LinkedIn"
              className="grid h-6 w-6 place-items-center transition-colors hover:text-fg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
