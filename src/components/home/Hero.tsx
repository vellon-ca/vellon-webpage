"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { DEMO_CAPTION, products } from "@/lib/site";
import { ScreenFrame, SHOTS } from "../Frames";
import { ease } from "../Reveal";

/* Split hero (chosen 2026-12-10): the company on the left, its first product
   on the right. People search "Vellon Dispatch", so the product is named in
   the first screen, not one click away. */
export function Hero() {
  const still = useReducedMotion();
  const rise = (delay = 0, y = 16) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: still ? { duration: 0 } : { duration: 0.9, delay, ease },
  });
  const dispatch = products[0];

  return (
    <section className="mx-auto max-w-[77.5rem] px-5 pt-32 sm:px-8 md:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <motion.p {...rise(0, 0)} className="label">
            Vellon Inc. · Canada
          </motion.p>
          <motion.h1 {...rise(0.05)} className="display h-hero mt-5 text-balance">
            Intelligent software for how the world works.
          </motion.h1>
          <motion.p {...rise(0.15, 12)} className="lede mt-7 max-w-[44ch] text-pretty">
            Vellon builds AI-native software for people, organisations and institutions, turning
            complex work into systems that are simpler, more capable, and built to adapt.
          </motion.p>
          <motion.div {...rise(0.25, 10)} className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-dark">
              Get in touch
            </Link>
            <Link href="/about" className="btn btn-outline">
              Our mission
            </Link>
          </motion.div>
        </div>

        <motion.a
          {...rise(0.2, 20)}
          href={dispatch.url}
          className="tile-link flex flex-col gap-6 rounded-[28px] bg-surface p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-rule-2 bg-white px-2.5 py-1 text-xs font-semibold text-fg-2">
              Our first product
            </span>
            <span className="text-sm font-semibold text-accent">
              dispatch.vellon.ca <span className="tile-arrow inline-block">&rarr;</span>
            </span>
          </div>
          <ScreenFrame {...SHOTS.board} priority />
          <div className="flex flex-col gap-2">
            <h2 className="display text-[1.875rem]">{dispatch.name}</h2>
            <p className="text-base leading-relaxed text-fg-2 text-pretty">{dispatch.summary}</p>
          </div>
          <span className="text-xs text-fg-3">{DEMO_CAPTION}</span>
        </motion.a>
      </div>
    </section>
  );
}
