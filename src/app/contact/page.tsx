import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { dispatchDemoUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Vellon. Tell us who you are and what you're working on — we read every message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[77.5rem] px-5 pb-28 pt-32 sm:px-8 md:pb-32 md:pt-40">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="label">Contact</p>
          <h1 className="display h-page mt-5 max-w-[13ch] text-balance">
            Let&rsquo;s build something worth relying on.
          </h1>
          <p className="lede mt-7 max-w-[38ch] text-pretty">
            Tell us who you are and what you&rsquo;re working on. Every message reaches a person.
          </p>

          <dl className="mt-10 grid max-w-sm gap-2">
            <div className="rounded-[16px] bg-surface px-5 py-4">
              <dt className="text-[0.8125rem] text-fg-3">Email</dt>
              <dd className="mt-1">
                <a href="mailto:hello@vellon.ca" className="text-[0.9375rem] font-medium hover:text-accent">
                  hello@vellon.ca
                </a>
              </dd>
            </div>
            <div className="rounded-[16px] bg-surface px-5 py-4">
              <dt className="text-[0.8125rem] text-fg-3">Based in</dt>
              <dd className="mt-1 text-[0.9375rem] font-medium">Canada</dd>
            </div>
          </dl>

          <p className="mt-8 max-w-[38ch] text-[0.9375rem] leading-relaxed text-fg-2">
            Running a taxi company?{" "}
            <a href={dispatchDemoUrl} className="font-semibold text-accent hover:underline">
              Book a Vellon Dispatch demo
            </a>
            .
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
