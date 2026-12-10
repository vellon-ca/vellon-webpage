import Link from "next/link";
import { dispatchDemoUrl, products } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "../Reveal";
import { PhoneFrame, SHOTS } from "../Frames";
import { SectionHead } from "../SectionHead";

/* Vellon's products, one block each. Today there is one. */
export function Products() {
  return (
    <section id="products" className="mx-auto max-w-[77.5rem] px-5 pt-28 sm:px-8 md:pt-32">
      {products.map((p) => (
        <div key={p.name}>
          <SectionHead label="Products" title={p.name} body={`${p.line} ${p.summary}`} />

          <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
            <Stagger className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {p.parts.map((part) => (
                <StaggerItem key={part.name} className="h-full">
                  <a
                    href={part.href}
                    className="tile-link flex h-full min-h-[13rem] flex-col gap-2.5 rounded-[22px] bg-surface p-7"
                  >
                    <span className="text-[0.8125rem] text-fg-3">{part.who}</span>
                    <span className="display text-[1.5rem] leading-tight">{part.name}</span>
                    <span className="text-[0.9375rem] leading-relaxed text-fg-2">{part.body}</span>
                    <span className="mt-auto pt-2 text-sm font-semibold text-accent">
                      Learn more <span className="tile-arrow inline-block">&rarr;</span>
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>

            {/* The two apps, side by side, in a dark tile */}
            <Reveal className="flex items-end justify-center gap-4 overflow-hidden rounded-[22px] bg-ink px-6 pt-8">
              <PhoneFrame {...SHOTS.passenger} className="-mb-10 w-[44%] max-w-[10rem]" />
              <PhoneFrame {...SHOTS.driver} className="-mb-16 w-[44%] max-w-[10rem]" />
            </Reveal>
          </div>

          <Reveal className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-[22px] bg-ink px-7 py-7 text-white sm:px-8">
            <div className="flex flex-col gap-1.5">
              <span className="display text-[1.25rem] tracking-[-0.02em]">Run a taxi company?</span>
              <span className="text-[0.9375rem] text-ink-2">See the board, both apps and payments on a call with us.</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={dispatchDemoUrl} className="btn btn-accent">
                Book a demo
              </a>
              <a href={p.url} className="btn btn-outline-dark">
                Visit dispatch.vellon.ca
              </a>
            </div>
          </Reveal>
        </div>
      ))}
      <p className="mt-5 text-sm text-fg-3">
        More Vellon products are in development.{" "}
        <Link href="/contact" className="link-draw text-fg-2 hover:text-fg">
          Tell us what you need
        </Link>
        .
      </p>
    </section>
  );
}
