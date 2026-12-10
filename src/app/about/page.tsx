import type { Metadata } from "next";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Values } from "@/components/home/Values";
import { CTA } from "@/components/CTA";
import { facts, products } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vellon builds operational software for the organisations that keep things moving. Its first product is Vellon Dispatch, taxi dispatch software for fleets.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  {
    index: "01",
    title: "Most software is built for one room",
    body: "One market, one user, one problem. That is a reasonable way to start a company and a poor way to build infrastructure. The systems people actually depend on have to work in rooms their authors never visited.",
  },
  {
    index: "02",
    title: "Reliability is the product",
    body: "A dispatcher at six in the morning does not care which model is underneath. They care that the screen loads, the record is right, and the thing they clicked yesterday still works today. Everything else is downstream of that.",
  },
  {
    index: "03",
    title: "Permanence over relevance",
    body: "We are building a company meant to outlast the technologies it was founded on. That means shipping less, changing carefully, and treating every migration as something a real business has to live through.",
  },
];

export default function AboutPage() {
  const dispatch = products[0];
  return (
    <>
      <section className="mx-auto max-w-[77.5rem] px-5 pt-32 sm:px-8 md:pt-40">
        <Reveal>
          <p className="label">Company</p>
          <h1 className="display h-page mt-5 max-w-[14ch] text-balance">A company built to be depended on.</h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-8 md:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] md:gap-12">
          <div>
            <p className="lede max-w-[56ch] text-pretty">
              Vellon builds the software that turns complex operations into simple, intelligent
              systems. We build AI-native software for the people and organisations doing the work
              that matters, from everyday tools to the systems that run entire institutions.
            </p>
            <p className="lede mt-5 max-w-[56ch] text-pretty">
              Our first product is{" "}
              <a href={dispatch.url} className="font-semibold text-fg underline decoration-rule-2 underline-offset-4 hover:text-accent">
                {dispatch.name}
              </a>
              , taxi dispatch software for fleets: the board, the passenger app and the driver app in
              one system.
            </p>
          </div>
          <dl className="grid content-start gap-2">
            {facts.map((f) => (
              <div key={f.term} className="rounded-[16px] bg-surface px-5 py-4">
                <dt className="text-[0.8125rem] text-fg-3">{f.term}</dt>
                <dd className="mt-1 text-[0.9375rem] font-medium">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section id="mission" className="mx-auto max-w-[77.5rem] scroll-mt-24 px-5 pt-24 sm:px-8 md:pt-28">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-[28px] bg-ink p-8 text-white sm:p-12">
            <p className="label !text-ink-2">Mission</p>
            <p className="mt-5 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.24] tracking-[-0.02em] text-pretty">
              To build technology the world can rely on, across every sector, every border, and
              every generation.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[28px] bg-surface p-8 sm:p-12">
            <p className="label">Vision</p>
            <p className="mt-5 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.24] tracking-[-0.02em] text-pretty">
              A future where Vellon is woven into how the world operates: not just used, but
              depended upon.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[77.5rem] px-5 pt-28 sm:px-8 md:pt-32">
        <Reveal>
          <p className="label">What we believe</p>
          <h2 className="display h-section mt-4 max-w-[18ch] text-balance">The world is at an inflection point.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {beliefs.map((b) => (
            <StaggerItem key={b.index} className="h-full">
              <div className="h-full rounded-[22px] border border-rule p-7">
                <span className="text-[0.8125rem] font-semibold text-accent">{b.index}</span>
                <h3 className="display mt-3 text-[1.375rem] leading-tight tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{b.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Values />
      <CTA />
    </>
  );
}
