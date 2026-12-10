"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Vertical } from "@/lib/site";
import { ease } from "./Reveal";

export function VerticalHero({ vertical }: { vertical: Vertical }) {
  const still = useReducedMotion();
  const rise = (delay = 0, y = 16) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: still ? { duration: 0 } : { duration: 0.9, delay, ease },
  });

  return (
    <section className="mx-auto max-w-[77.5rem] px-5 pt-32 sm:px-8 md:pt-40">
      <motion.p {...rise(0, 0)} className="label">
        <span className="text-accent">{vertical.index}</span> · Vellon for {vertical.name}
      </motion.p>
      <div className="mt-5 grid items-end gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
        <motion.h1 {...rise(0.05)} className="display h-page max-w-[16ch] text-balance">
          {vertical.tagline}
        </motion.h1>
        <motion.div {...rise(0.15, 12)}>
          <p className="lede max-w-[44ch] text-pretty">{vertical.description}</p>
          <Link href="/contact" className="btn btn-dark mt-7">
            Talk to us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
