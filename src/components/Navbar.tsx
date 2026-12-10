"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    /* The open menu is a child of the header, so the header's z-index is the
       one that counts against the page; it goes up while the menu is open. */
    <header
      className={`fixed inset-x-0 top-0 transition-colors duration-300 ${
        open ? "z-[80]" : "z-50"
      } ${scrolled || open ? "border-b border-rule bg-bg/95 backdrop-blur" : "border-b border-transparent bg-bg"}`}
    >
      <div className="mx-auto flex h-[72px] max-w-[77.5rem] items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.875rem] font-medium transition-colors hover:text-fg ${
                i === 0 ? "text-fg" : "text-fg-2"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/signin" className="px-2 py-2.5 text-[0.875rem] font-medium text-fg-2 transition-colors hover:text-fg">
            Sign in
          </Link>
          <Link href="/contact" className="btn btn-dark !px-5 !text-[0.875rem]">
            Get in touch
          </Link>
        </div>

        {/* Phone and tablet toggle */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-[70] grid h-11 w-11 place-items-center text-fg lg:hidden"
        >
          <span className="block space-y-[5px]">
            <span className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            /* dvh, not vh: on a phone `inset-0` resolves against the tall
               viewport, which puts the bottom of the sheet under the browser
               toolbar. It scrolls too, for short screens. */
            className="fixed inset-x-0 top-0 z-[60] h-[100dvh] overflow-y-auto overscroll-contain bg-bg px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[5.5rem] lg:hidden"
          >
            <ul>
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.4 }}
                  className="border-b border-rule"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="display block py-4 text-[1.75rem] text-fg"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-dark">
                Get in touch
              </Link>
              <Link href="/signin" onClick={() => setOpen(false)} className="btn btn-outline">
                Sign in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
