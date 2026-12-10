import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/* The opening of a section: label and heading on the left, a short paragraph
   on the right, bottoms aligned. One shape for every section on the site. */
export function SectionHead({
  label,
  title,
  body,
  as: Heading = "h2",
}: {
  label: string;
  title: ReactNode;
  body?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="grid items-end gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div>
        <p className="label">{label}</p>
        <Heading className={`display mt-4 text-balance ${Heading === "h1" ? "h-page" : "h-section"}`}>{title}</Heading>
      </div>
      {body ? <p className="lede max-w-[46ch] text-pretty">{body}</p> : null}
    </Reveal>
  );
}
