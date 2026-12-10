import { values } from "@/lib/site";
import { Stagger, StaggerItem } from "../Reveal";
import { SectionHead } from "../SectionHead";

export function Values() {
  return (
    <section className="mx-auto max-w-[77.5rem] px-5 pt-28 sm:px-8 md:pt-32">
      <SectionHead
        label="Values"
        title="We think in decades, not quarters."
        body="Software that people organise their working day around has to still be there in ten years. That shapes what we build, and what we don't."
      />
      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((v) => (
          <StaggerItem key={v.name} className="h-full">
            <div className="h-full rounded-[22px] bg-surface p-7">
              <h3 className="display text-[1.25rem] tracking-[-0.02em]">{v.name}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fg-2">{v.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
