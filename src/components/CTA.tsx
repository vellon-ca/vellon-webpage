import Link from "next/link";
import { products } from "@/lib/site";
import { Reveal } from "./Reveal";

/* The closing pair on every page: the taxi fleet goes to Vellon Dispatch,
   everyone else gets in touch. `title`/`body` retitle the second tile, so a
   practice-area page can end on its own ask. */
export function CTA({
  title = "Anything else",
  body = "Partnerships, press or a problem worth solving. Tell us what you're working on; every message reaches a person.",
}: {
  title?: string;
  body?: string;
}) {
  const dispatch = products[0];
  return (
    <section className="mx-auto max-w-[77.5rem] px-5 py-28 sm:px-8 md:py-32">
      <Reveal className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col items-start gap-3.5 rounded-[28px] bg-surface p-8 sm:p-10">
          <h2 className="display text-[1.75rem] leading-[1.1] tracking-[-0.03em]">Running a taxi fleet?</h2>
          <p className="text-base leading-relaxed text-fg-2 text-pretty">
            {dispatch.name} has its own site, with the board, both apps, pricing and a demo booking.
          </p>
          <a href={dispatch.url} className="btn btn-accent mt-2">
            Go to {dispatch.name}
          </a>
        </div>
        <div className="flex flex-col items-start gap-3.5 rounded-[28px] border border-rule p-8 sm:p-10">
          <h2 className="display text-[1.75rem] leading-[1.1] tracking-[-0.03em] text-balance">{title}</h2>
          <p className="text-base leading-relaxed text-fg-2 text-pretty">{body}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/contact" className="btn btn-dark">
              Get in touch
            </Link>
            <a href="mailto:hello@vellon.ca" className="link-draw text-sm text-fg-2 hover:text-fg">
              hello@vellon.ca
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
