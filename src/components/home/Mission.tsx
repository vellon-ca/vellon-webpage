import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../Reveal";

/* The statement over a photo (Unsplash, chosen by Victor for the dispatch
   site, 2026-11-16). */
export function Mission() {
  return (
    <section id="mission" className="mx-auto max-w-[77.5rem] px-5 pt-28 sm:px-8 md:pt-32">
      <Reveal className="relative flex min-h-[28rem] items-end overflow-hidden rounded-[28px] bg-ink">
        <Image
          src="/media/night-city.jpg"
          alt=""
          fill
          sizes="(min-width: 1240px) 1180px, 100vw"
          className="object-cover opacity-45"
        />
        <div className="relative max-w-[54rem] p-8 sm:p-14">
          <p className="label !text-ink-2">Why Vellon</p>
          <p className="mt-5 text-[clamp(1.5rem,2.8vw,2.375rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-white text-pretty">
            The company that matters most over the next century won&rsquo;t be the one with the
            cleverest technology. It will be the one whose software the world quietly runs on.
          </p>
          <Link href="/about" className="btn btn-light mt-8">
            About Vellon
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
