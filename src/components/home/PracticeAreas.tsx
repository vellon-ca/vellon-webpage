import Link from "next/link";
import { verticals } from "@/lib/site";
import { Stagger, StaggerItem } from "../Reveal";
import { SectionHead } from "../SectionHead";

export function PracticeAreas() {
  return (
    <section id="practice" className="mx-auto max-w-[77.5rem] px-5 pt-28 sm:px-8 md:pt-32">
      <SectionHead
        label="Practice areas"
        title="Four places the work happens."
        body="Where Vellon builds, from the tools one person uses every day to the systems that run whole institutions."
      />
      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {verticals.map((v) => (
          <StaggerItem key={v.slug} className="h-full">
            <Link
              href={`/${v.slug}`}
              className="tile-link flex h-full min-h-[15rem] flex-col gap-3 rounded-[22px] border border-rule p-7 transition-colors hover:border-rule-2 hover:bg-surface"
            >
              <span className="text-[0.8125rem] font-semibold text-accent">{v.index}</span>
              <span className="display text-[1.375rem] tracking-[-0.02em]">{v.name}</span>
              <span className="text-[0.9375rem] leading-relaxed text-fg-2">{v.blurb}</span>
              <span aria-hidden className="tile-arrow mt-auto text-lg text-fg-3">
                &rarr;
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
