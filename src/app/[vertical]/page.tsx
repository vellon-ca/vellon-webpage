import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { verticals } from "@/lib/site";
import { VerticalHero } from "@/components/VerticalHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTA } from "@/components/CTA";

export const dynamicParams = false;

export function generateStaticParams() {
  return verticals.map((v) => ({ vertical: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ vertical: string }>;
}): Promise<Metadata> {
  const { vertical: slug } = await params;
  const v = verticals.find((x) => x.slug === slug);
  if (!v) return {};
  return {
    title: `Vellon for ${v.name}`,
    description: v.description,
    alternates: { canonical: `/${v.slug}` },
  };
}

export default async function VerticalPage({
  params,
}: {
  params: Promise<{ vertical: string }>;
}) {
  const { vertical: slug } = await params;
  const v = verticals.find((x) => x.slug === slug);
  if (!v) notFound();

  const others = verticals.filter((x) => x.slug !== v.slug);

  return (
    <>
      <VerticalHero vertical={v} />

      <section className="mx-auto max-w-[77.5rem] px-5 pt-20 sm:px-8 md:pt-24">
        <Reveal>
          <p className="label">What we deliver</p>
        </Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
          {v.features.map((f, i) => (
            <StaggerItem key={f.title} className="h-full">
              <div className="h-full rounded-[22px] bg-surface p-7">
                <span className="text-[0.8125rem] font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="display mt-3 text-[1.375rem] tracking-[-0.02em]">{f.title}</h2>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-2">{f.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto max-w-[77.5rem] px-5 pt-20 sm:px-8 md:pt-24">
        <Reveal>
          <p className="label">Other practice areas</p>
        </Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((other) => (
            <StaggerItem key={other.slug} className="h-full">
              <Link
                href={`/${other.slug}`}
                className="tile-link flex h-full flex-col gap-2.5 rounded-[22px] border border-rule p-7 transition-colors hover:border-rule-2 hover:bg-surface"
              >
                <span className="text-[0.8125rem] font-semibold text-accent">{other.index}</span>
                <span className="display text-[1.25rem] tracking-[-0.02em]">Vellon for {other.name}</span>
                <span className="text-[0.9375rem] leading-relaxed text-fg-2">{other.blurb}</span>
                <span aria-hidden className="tile-arrow mt-auto pt-2 text-lg text-fg-3">
                  &rarr;
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CTA
        title={`Bring Vellon to ${v.slug === "individuals" ? "your day" : "your organisation"}.`}
        body={v.blurb}
      />
    </>
  );
}
